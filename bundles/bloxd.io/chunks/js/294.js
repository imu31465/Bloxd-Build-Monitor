export const id = 294;
export const ids = [294];
export const modules = {
  42534: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => As,
      j: () => vs,
      n: () => Fs
    });
    var Ts = fs(42320),
      ws = fs(40759),
      Ds = fs(42466),
      Ks = fs(42373);
    class ls {
      get bZ() {
        return this._isDisposed
      }
      constructor(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ls = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vs = arguments.length > 7 ? arguments[7] : void 0,
          Us = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ks.e)(), ss && ss.Rm ? this._engine = ss.Rm().tO() : this._engine = ss, this._updatable = fs, this._instanced = ls, this._divisor = vs || 1, this._label = Us, Qs instanceof Ts.b ? (this._data = null, this._buffer = Qs) : (this._data = Qs, this._buffer = null), this.byteStride = Fs ? ws : ws * Float32Array.BYTES_PER_ELEMENT, Ds || this.create()
      }
      createVertexBuffer(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ks = arguments.length > 6 ? arguments[6] : void 0;
        const ls = Ds ? Qs : Qs * Float32Array.BYTES_PER_ELEMENT,
          vs = Ts ? Ds ? Ts : Ts * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new Fs(this._engine, this, ss, this._updatable, !0, vs, void 0 === ws ? this._instanced : ws, ls, fs, void 0, void 0, !0, this._divisor || Ks)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        !ss && this._buffer || (ss = ss || this._data, ss && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss), this._data = ss) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(ss, this._label), this._data = ss) : this._buffer = this._engine.createVertexBuffer(ss, void 0, this._label)))
      }
      _rebuild() {
        if (this._data) this._buffer = null, this.create(this._data);
        else {
          if (!this._buffer) return;
          if (this._buffer.gH > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.gH, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.gH, void 0, this._label));
          ws.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ss) {
        this.create(ss)
      }
      updateDirectly(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, Ts ? Qs : Qs * Float32Array.BYTES_PER_ELEMENT, fs ? fs * this.byteStride : void 0), this._data = 0 === Qs && void 0 === fs ? ss : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class Fs {
      get bZ() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ss) {
        const Qs = 0 != ss;
        this._instanceDivisor = ss, Qs !== this._instanced && (this._instanced = Qs, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ss = this.getData();
        return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ss, Qs, fs, Ts, ws, Ks, Hs, as, Bs, Os) {
        let As, Ms = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          ys = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          es = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          ns = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ss, "object" === typeof Ts && null !== Ts ? (As = Ts.updatable ?? !1, ws = Ts.postponeInternalCreation, Ks = Ts.stride, Hs = Ts.instanced, as = Ts.offset, Bs = Ts.size, Os = Ts.type, Ms = Ts.normalized ?? !1, ys = Ts.useBytes ?? !1, es = Ts.divisor ?? 1, ns = Ts.takeBufferOwnership ?? !1, this._label = Ts.label) : As = !!Ts, Qs instanceof ls ? (this._buffer = Qs, this._ownsBuffer = ns) : (this._buffer = new ls(ss, Qs, As, Ks, ws, Hs, ys, es, this._label), this._ownsBuffer = !0), this.uniqueId = Fs._Counter++, this._kind = fs, void 0 === Os) {
          const ss = this.getData();
          this.type = ss ? Us(ss) : Fs.FLOAT
        } else this.type = Os;
        const Ns = (0, Ds.p)(this.type);
        ys ? (this._size = Bs || (Ks ? Ks / Ns : vs(fs)), this.byteStride = Ks || this._buffer.byteStride || this._size * Ns, this.byteOffset = as || 0) : (this._size = Bs || Ks || vs(fs), this.byteStride = Ks ? Ks * Ns : this._buffer.byteStride || this._size * Ns, this.byteOffset = (as || 0) * Ns), this.normalized = Ms, this._instanced = void 0 !== Hs && Hs, this._instanceDivisor = Hs ? es : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ss) {
        switch (ss) {
          case Fs.BYTE:
            return 0;
          case Fs.UNSIGNED_BYTE:
            return 1;
          case Fs.SHORT:
            return 2;
          case Fs.UNSIGNED_SHORT:
            return 3;
          case Fs.INT:
            return 4;
          case Fs.UNSIGNED_INT:
            return 5;
          case Fs.FLOAT:
            return 6;
          case Fs.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ss}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (Fs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ss, Qs) {
        const fs = this.getData();
        return fs ? (0, Ds.o)(fs, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, Qs) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Ds.p)(this.type)
      }
      Bws() {
        return this.byteOffset / (0, Ds.p)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Ds.p)(this.type) : this._size
      }
      getIsInstanced() {
        return this._instanced
      }
      getInstanceDivisor() {
        return this._instanceDivisor
      }
      create(ss) {
        this._buffer.create(ss), this._alignBuffer()
      }
      update(ss) {
        this._buffer.update(ss), this._alignBuffer()
      }
      updateDirectly(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ss, Qs, void 0, fs), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ss, Qs) {
        (0, Ds.j)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, fs) => {
          for (let Ts = 0; Ts < this._size; Ts++) Qs(ss[Ts], fs + Ts)
        }))
      }
      _alignBuffer() {}
    }

    function vs(ss) {
      switch (ss) {
        case Fs.UVKind:
        case Fs.UV2Kind:
        case Fs.UV3Kind:
        case Fs.UV4Kind:
        case Fs.UV5Kind:
        case Fs.UV6Kind:
          return 2;
        case Fs.NormalKind:
        case Fs.PositionKind:
          return 3;
        case Fs.ColorKind:
        case Fs.ColorInstanceKind:
        case Fs.MatricesIndicesKind:
        case Fs.MatricesIndicesExtraKind:
        case Fs.MatricesWeightsKind:
        case Fs.MatricesWeightsExtraKind:
        case Fs.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ss + "'")
      }
    }

    function Us(ss) {
      return ss instanceof Int8Array ? Fs.BYTE : ss instanceof Uint8Array ? Fs.UNSIGNED_BYTE : ss instanceof Int16Array ? Fs.SHORT : ss instanceof Uint16Array ? Fs.UNSIGNED_SHORT : ss instanceof Int32Array ? Fs.INT : ss instanceof Uint32Array ? Fs.UNSIGNED_INT : Fs.FLOAT
    }

    function Hs(ss) {
      return (0, Ds.p)(ss)
    }

    function as(ss, Qs, fs, Ts, ws, Ks, ls, Fs) {
      (0, Ds.j)(ss, Qs, fs, Ts, ws, Ks, ls, ((ss, Qs) => {
        for (let fs = 0; fs < Ts; fs++) Fs(ss[fs], Qs + fs)
      }))
    }

    function Bs(ss, Qs, fs, Ts, ws, Ks, ls, Fs) {
      return (0, Ds.o)(ss, Qs, fs, Ts, ws, Ks, ls, Fs)
    }
    Fs._Counter = 0, Fs.BYTE = 5120, Fs.UNSIGNED_BYTE = 5121, Fs.SHORT = 5122, Fs.UNSIGNED_SHORT = 5123, Fs.INT = 5124, Fs.UNSIGNED_INT = 5125, Fs.FLOAT = 5126, Fs.HALF_FLOAT = 5131, Fs.PositionKind = "position", Fs.NormalKind = "normal", Fs.TangentKind = "tangent", Fs.UVKind = "uv", Fs.UV2Kind = "uv2", Fs.UV3Kind = "uv3", Fs.UV4Kind = "uv4", Fs.UV5Kind = "uv5", Fs.UV6Kind = "uv6", Fs.ColorKind = "color", Fs.ColorInstanceKind = "instanceColor", Fs.MatricesIndicesKind = "matricesIndices", Fs.MatricesWeightsKind = "matricesWeights", Fs.MatricesIndicesExtraKind = "matricesIndicesExtra", Fs.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Os = !1;

    function As() {
      Os || (Os = !0, Fs.DeduceStride = vs, Fs.GetDataType = Us, Fs.GetTypeByteLength = Hs, Fs.ForEach = as, Fs.GetFloatData = Bs)
    }
  },
  42320: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.gH = 0, this.is32Bits = !1, this.uniqueId = Ts._Counter++
      }
    }
    Ts._Counter = 0
  },
  42529: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(39049),
      ws = fs(42534);
    class Ds {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || Qs && !this.pickedMesh.isVerticesDataPresent(ws.n.NormalKind)) return null;
        let fs, Ds = this.pickedMesh.BDs();
        0 === Ds?.length && (Ds = null);
        const Ks = Ts.i.rO[0],
          ls = Ts.i.rO[1],
          Fs = Ts.i.rO[2];
        if (Qs) {
          const ss = this.pickedMesh.getVerticesData(ws.n.NormalKind);
          let Qs = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId], Ks) : Ks.WQs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            vs = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId + 1], ls) : ls.WQs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            Us = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId + 2], Fs) : Fs.WQs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
          Qs = Qs.scale(this.bu), vs = vs.scale(this.bv), Us = Us.scale(1 - this.bu - this.bv), fs = new Ts.m(Qs.x + vs.x + Us.x, Qs.y + vs.y + Us.y, Qs.z + vs.z + Us.z)
        } else {
          const ss = this.pickedMesh.getVerticesData(ws.n.PositionKind),
            Qs = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId], Ks) : Ks.WQs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            vs = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId + 1], ls) : ls.WQs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            Us = Ds ? Ts.m.FromArrayToRef(ss, 3 * Ds[3 * this.faceId + 2], Fs) : Fs.WQs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
            Hs = Qs.subtract(vs),
            as = Us.subtract(vs);
          fs = Ts.m.Cross(Hs, as)
        }
        const vs = (ss, Qs) => {
          if (-1 !== this.thinInstanceIndex) {
            const fs = ss._thinInstanceDataStorage.matrixData,
              ws = this.thinInstanceIndex << 4;
            if (fs && fs.length > ws) {
              const ss = Ts.i.Matrix[0];
              Ts.c.FromArrayToRef(fs, ws, ss), Ts.m.TransformNormalToRef(Qs, ss, Qs)
            }
          }
          let fs = ss.getWorldMatrix();
          ss.nonUniformScaling && (Ts.i.Matrix[0].RJ(fs), fs = Ts.i.Matrix[0], fs.setTranslationFromFloats(0, 0, 0), fs.invert(), fs.transposeToRef(Ts.i.Matrix[1]), fs = Ts.i.Matrix[1]), Ts.m.TransformNormalToRef(Qs, fs, Qs)
        };
        if (ss && vs(this.pickedMesh, fs), this.ray) {
          const Qs = Ts.i.rO[0].RJ(fs);
          ss || vs(this.pickedMesh, Qs), Ts.m.Dot(Qs, this.ray.direction) > 0 && fs.negateInPlace()
        }
        return fs.normalize(), fs
      }
      getTextureCoordinates() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws.n.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
        const Qs = this.pickedMesh.BDs();
        if (!Qs) return null;
        const fs = this.pickedMesh.getVerticesData(ss);
        if (!fs) return null;
        let Ds = Ts.k.FromArray(fs, 2 * Qs[3 * this.faceId]),
          Ks = Ts.k.FromArray(fs, 2 * Qs[3 * this.faceId + 1]),
          ls = Ts.k.FromArray(fs, 2 * Qs[3 * this.faceId + 2]);
        return Ds = Ds.scale(this.bu), Ks = Ks.scale(this.bv), ls = ls.scale(1 - this.bu - this.bv), new Ts.k(Ds.x + Ks.x + ls.x, Ds.y + Ks.y + ls.y)
      }
    }
  },
  42373: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(42244);
    let ws = !1;

    function Ds() {
      ws || (ws = !0, Ts.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, Qs) {
        let fs;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), fs = ss.is32Bits ? Qs instanceof Uint32Array ? Qs : new Uint32Array(Qs) : Qs instanceof Uint16Array ? Qs : new Uint16Array(Qs), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, fs, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, Ts.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, Qs, fs, Ts) {
        this.bindArrayBuffer(ss), void 0 === fs && (fs = 0);
        const ws = Qs.byteLength || Qs.length;
        void 0 === Ts || Ts >= ws && 0 === fs ? Qs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, fs, new Float32Array(Qs)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, fs, Qs) : Qs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, fs, new Float32Array(Qs).subarray(0, Ts / 4)) : (Qs = ArrayBuffer.isView(Qs) ? new Uint8Array(Qs.buffer, Qs.byteOffset, Ts) : new Uint8Array(Qs, 0, Ts), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, fs, Qs)), this._resetVertexBufferBinding()
      })
    }
  },
  42334: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = Qs, !ss && (ss = Qs.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
        this.set(ss)
      }
      setUsage() {}
      set(ss) {
        this._webGLTexture = ss
      }
      reset() {
        this._webGLTexture = null, this._MSAARenderBuffers = null
      }
      addMSAARenderBuffer(ss) {
        this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ss)
      }
      releaseMSAARenderBuffers() {
        if (this._MSAARenderBuffers) {
          for (const ss of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ss);
          this._MSAARenderBuffers = null
        }
      }
      getMSAARenderBuffer() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._MSAARenderBuffers?.[ss] ?? null
      }
      release() {
        this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
      }
    }
  },
  42294: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => es
    });
    var Ts = fs(39081),
      ws = fs(42252),
      Ds = fs(39074),
      Ks = fs(40759),
      ls = fs(39066),
      Fs = fs(42301);
    class vs {
      constructor() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ss && this.reset()
      }
      get isDirty() {
        return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
      }
      get zOffset() {
        return this._zOffset
      }
      set zOffset(ss) {
        this._zOffset !== ss && (this._zOffset = ss, this._isZOffsetDirty = !0)
      }
      get zOffsetUnits() {
        return this._zOffsetUnits
      }
      set zOffsetUnits(ss) {
        this._zOffsetUnits !== ss && (this._zOffsetUnits = ss, this._isZOffsetDirty = !0)
      }
      get cullFace() {
        return this._cullFace
      }
      set cullFace(ss) {
        this._cullFace !== ss && (this._cullFace = ss, this._isCullFaceDirty = !0)
      }
      get cull() {
        return this._cull
      }
      set cull(ss) {
        this._cull !== ss && (this._cull = ss, this._isCullDirty = !0)
      }
      get depthFunc() {
        return this._depthFunc
      }
      set depthFunc(ss) {
        this._depthFunc !== ss && (this._depthFunc = ss, this._isDepthFuncDirty = !0)
      }
      get depthMask() {
        return this._depthMask
      }
      set depthMask(ss) {
        this._depthMask !== ss && (this._depthMask = ss, this._isDepthMaskDirty = !0)
      }
      get depthTest() {
        return this._depthTest
      }
      set depthTest(ss) {
        this._depthTest !== ss && (this._depthTest = ss, this._isDepthTestDirty = !0)
      }
      get frontFace() {
        return this._frontFace
      }
      set frontFace(ss) {
        this._frontFace !== ss && (this._frontFace = ss, this._isFrontFaceDirty = !0)
      }
      reset() {
        this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !0, this._isFrontFaceDirty = !1
      }
      apply(ss) {
        this.isDirty && (this._isCullDirty && (this.cull ? ss.enable(ss.CULL_FACE) : ss.disable(ss.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (ss.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (ss.depthMask(this.depthMask), this._isDepthMaskDirty = !1), this._isDepthTestDirty && (this.depthTest ? ss.enable(ss.DEPTH_TEST) : ss.disable(ss.DEPTH_TEST), this._isDepthTestDirty = !1), this._isDepthFuncDirty && (ss.depthFunc(this.depthFunc), this._isDepthFuncDirty = !1), this._isZOffsetDirty && (this.zOffset || this.zOffsetUnits ? (ss.enable(ss.POLYGON_OFFSET_FILL), ss.polygonOffset(this.zOffset, this.zOffsetUnits)) : ss.disable(ss.POLYGON_OFFSET_FILL), this._isZOffsetDirty = !1), this._isFrontFaceDirty && (ss.frontFace(this.frontFace), this._isFrontFaceDirty = !1))
      }
    }
    class Us {
      get isDirty() {
        return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
      }
      get func() {
        return this._func
      }
      set func(ss) {
        this._func !== ss && (this._func = ss, this._isStencilFuncDirty = !0)
      }
      get backFunc() {
        return this._func
      }
      set backFunc(ss) {
        this._backFunc !== ss && (this._backFunc = ss, this._isStencilFuncDirty = !0)
      }
      get funcRef() {
        return this._funcRef
      }
      set funcRef(ss) {
        this._funcRef !== ss && (this._funcRef = ss, this._isStencilFuncDirty = !0)
      }
      get funcMask() {
        return this._funcMask
      }
      set funcMask(ss) {
        this._funcMask !== ss && (this._funcMask = ss, this._isStencilFuncDirty = !0)
      }
      get opStencilFail() {
        return this._opStencilFail
      }
      set opStencilFail(ss) {
        this._opStencilFail !== ss && (this._opStencilFail = ss, this._isStencilOpDirty = !0)
      }
      get opDepthFail() {
        return this._opDepthFail
      }
      set opDepthFail(ss) {
        this._opDepthFail !== ss && (this._opDepthFail = ss, this._isStencilOpDirty = !0)
      }
      get opStencilDepthPass() {
        return this._opStencilDepthPass
      }
      set opStencilDepthPass(ss) {
        this._opStencilDepthPass !== ss && (this._opStencilDepthPass = ss, this._isStencilOpDirty = !0)
      }
      get backOpStencilFail() {
        return this._backOpStencilFail
      }
      set backOpStencilFail(ss) {
        this._backOpStencilFail !== ss && (this._backOpStencilFail = ss, this._isStencilOpDirty = !0)
      }
      get backOpDepthFail() {
        return this._backOpDepthFail
      }
      set backOpDepthFail(ss) {
        this._backOpDepthFail !== ss && (this._backOpDepthFail = ss, this._isStencilOpDirty = !0)
      }
      get backOpStencilDepthPass() {
        return this._backOpStencilDepthPass
      }
      set backOpStencilDepthPass(ss) {
        this._backOpStencilDepthPass !== ss && (this._backOpStencilDepthPass = ss, this._isStencilOpDirty = !0)
      }
      get mask() {
        return this._mask
      }
      set mask(ss) {
        this._mask !== ss && (this._mask = ss, this._isStencilMaskDirty = !0)
      }
      get enabled() {
        return this._enabled
      }
      set enabled(ss) {
        this._enabled !== ss && (this._enabled = ss, this._isStencilTestDirty = !0)
      }
      constructor() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, ss && this.reset()
      }
      reset() {
        this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
      }
      apply(ss) {
        if (!ss) return;
        const Qs = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = Qs ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Qs ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Qs ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Qs ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = Qs ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = Qs ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = Qs ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = Qs ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = Qs ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = Qs ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = Qs ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = Qs ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ss.enable(ss.STENCIL_TEST) : ss.disable(ss.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ss.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ss.stencilFuncSeparate(ss.FRONT, this.func, this.funcRef, this.funcMask), ss.stencilFuncSeparate(ss.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ss.stencilOpSeparate(ss.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ss.stencilOpSeparate(ss.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Hs {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Hs.ALWAYS, this.opStencilFail = Hs.KEEP, this.opDepthFail = Hs.KEEP, this.opStencilDepthPass = Hs.REPLACE, this.backFunc = Hs.ALWAYS, this.backOpStencilFail = Hs.KEEP, this.backOpDepthFail = Hs.KEEP, this.backOpStencilDepthPass = Hs.REPLACE
      }
      get stencilFunc() {
        return this.func
      }
      set stencilFunc(ss) {
        this.func = ss
      }
      get stencilBackFunc() {
        return this.backFunc
      }
      set stencilBackFunc(ss) {
        this.backFunc = ss
      }
      get stencilFuncRef() {
        return this.funcRef
      }
      set stencilFuncRef(ss) {
        this.funcRef = ss
      }
      get stencilFuncMask() {
        return this.funcMask
      }
      set stencilFuncMask(ss) {
        this.funcMask = ss
      }
      get stencilOpStencilFail() {
        return this.opStencilFail
      }
      set stencilOpStencilFail(ss) {
        this.opStencilFail = ss
      }
      get stencilOpDepthFail() {
        return this.opDepthFail
      }
      set stencilOpDepthFail(ss) {
        this.opDepthFail = ss
      }
      get stencilOpStencilDepthPass() {
        return this.opStencilDepthPass
      }
      set stencilOpStencilDepthPass(ss) {
        this.opStencilDepthPass = ss
      }
      get stencilBackOpStencilFail() {
        return this.backOpStencilFail
      }
      set stencilBackOpStencilFail(ss) {
        this.backOpStencilFail = ss
      }
      get stencilBackOpDepthFail() {
        return this.backOpDepthFail
      }
      set stencilBackOpDepthFail(ss) {
        this.backOpDepthFail = ss
      }
      get stencilBackOpStencilDepthPass() {
        return this.backOpStencilDepthPass
      }
      set stencilBackOpStencilDepthPass(ss) {
        this.backOpStencilDepthPass = ss
      }
      get stencilMask() {
        return this.mask
      }
      set stencilMask(ss) {
        this.mask = ss
      }
      get stencilTest() {
        return this.enabled
      }
      set stencilTest(ss) {
        this.enabled = ss
      }
    }
    Hs.ALWAYS = 519, Hs.KEEP = 7680, Hs.REPLACE = 7681;
    var as = fs(42306),
      Bs = fs(42282),
      Os = fs(42234),
      As = fs(42271),
      Ms = fs(42277);

    function ys(ss, Qs) {
      if (Qs) {
        const {
          requestAnimationFrame: fs
        } = Qs;
        if ("function" === typeof fs) return fs(ss)
      }
      if ((0, As.k)()) {
        const {
          requestAnimationFrame: fs
        } = Qs || window;
        if ("function" === typeof fs) return fs(ss)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
      return setTimeout(ss, 16)
    }
    class es {
      get frameId() {
        return this._frameId
      }
      get isWebGPU() {
        return this._isWebGPU
      }
      _getShaderProcessor(ss) {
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
      get UDs() {
        return this._useReverseDepthBuffer
      }
      set UDs(ss) {
        ss !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = ss, this._depthCullingState.depthFunc = ss ? 518 : 515)
      }
      setColorWrite(ss) {
        ss !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = ss)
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
      _getGlobalDefines(ss) {
        if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.UDs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ss = "";
          return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.UDs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
        }
      }
      _rebuildInternalTextures() {
        const ss = this._internalTexturesCache.slice();
        for (const Qs of ss) Qs._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ss = this._renderTargetWrapperCache.slice();
        for (const Qs of ss) Qs.textures?.some((ss => 15 === ss.source)) || Qs._rebuild()
      }
      _rebuildEffects() {
        for (const ss in this._compiledEffects) {
          const Qs = this._compiledEffects[ss];
          Qs._pipelineContext = null, Qs._prepareEffect()
        }
        ws.c.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Ks.e.Warn(this.name + " context successfully restored."), this.dO.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ss) {
        setTimeout((() => {
          this._clearEmptyResources();
          const Qs = this._depthCullingState.depthTest,
            fs = this._depthCullingState.depthFunc,
            Ts = this._depthCullingState.depthMask,
            ws = this._stencilState.stencilTest;
          ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = Qs, this._depthCullingState.depthFunc = fs, this._depthCullingState.depthMask = Ts, this._stencilState.stencilTest = ws, this._flagContextRestored()
        }), 0)
      }
      get bZ() {
        return this._isDisposed
      }
      get snapshotRendering() {
        return !1
      }
      set snapshotRendering(ss) {}
      get snapshotRenderingMode() {
        return 0
      }
      set snapshotRenderingMode(ss) {}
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
          const ss = new Uint8Array(4),
            Qs = [ss, ss, ss, ss, ss, ss];
          this._emptyCubeTexture = this.createRawCubeTexture(Qs, 1, 5, 0, !1, !1, 1)
        }
        return this._emptyCubeTexture
      }
      set framebufferDimensionsObject(ss) {
        this._framebufferDimensionsObject = ss
      }
      get activeRenderLoops() {
        return this._activeRenderLoops
      }
      stopRenderLoop(ss) {
        if (!ss) return this._activeRenderLoops.length = 0, void this._cancelFrame();
        const Qs = this._activeRenderLoops.indexOf(ss);
        Qs >= 0 && (this._activeRenderLoops.splice(Qs, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ss
            } = this.customAnimationFrameRequester;
            ss && ss(this.customAnimationFrameRequester.uO), delete this.customAnimationFrameRequester.uO
          }
        } else if (0 !== this._frameHandler) {
          const ss = this._frameHandler;
          if (this._frameHandler = 0, (0, As.k)()) {
            const {
              cancelAnimationFrame: Qs
            } = this.getHostWindow() || window;
            if ("function" === typeof Qs) return Qs(ss)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
          return clearTimeout(ss)
        }
      }
      WC() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      NH() {
        this._frameId++, this.onEndFrameObservable.notifyObservers(this)
      }
      get maxFPS() {
        return this._maxFPS
      }
      set maxFPS(ss) {
        this._maxFPS = ss, void 0 !== ss && (this._minFrameTime = ss <= 0 ? Number.MAX_VALUE : 1e3 / ss)
      }
      _isOverFrameTime(ss) {
        if (!ss || void 0 === this._maxFPS) return !1;
        const Qs = ss - this._lastFrameTime;
        return this._lastFrameTime = ss, this._renderAccumulator += Qs, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ss) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ss)) {
          let ss = !0;
          (this.bZ || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.WC(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.NH())
        }
      }
      _renderLoop(ss) {
        this._processFrame(ss), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
      }
      _renderFrame() {
        for (let ss = 0; ss < this._activeRenderLoops.length; ss++) {
          (0, this._activeRenderLoops[ss])()
        }
      }
      _renderViews() {
        return !1
      }
      _queueNewFrame(ss, Qs) {
        return ys(ss, Qs)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.uO = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.uO) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
      }
      runRenderLoop(ss) {
        -1 === this._activeRenderLoops.indexOf(ss) && (this._activeRenderLoops.push(ss), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
      }
      getDepthBuffer() {
        return this._depthCullingState.depthTest
      }
      setDepthBuffer(ss) {
        this._depthCullingState.depthTest = ss
      }
      setZOffset(ss) {
        this._depthCullingState.zOffset = this.UDs ? -ss : ss
      }
      getZOffset() {
        const ss = this._depthCullingState.zOffset;
        return this.UDs ? -ss : ss
      }
      setZOffsetUnits(ss) {
        this._depthCullingState.zOffsetUnits = this.UDs ? -ss : ss
      }
      getZOffsetUnits() {
        const ss = this._depthCullingState.zOffsetUnits;
        return this.UDs ? -ss : ss
      }
      getHostWindow() {
        return (0, As.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
      }
      get compatibilityMode() {
        return this._compatibilityMode
      }
      set compatibilityMode(ss) {
        this._compatibilityMode = !0
      }
      _rebuildTextures() {
        for (const ss of this.scenes) ss._rebuildTextures();
        for (const ss of this._virtualScenes) ss._rebuildTextures()
      }
      _releaseRenderTargetWrapper(ss) {
        const Qs = this._renderTargetWrapperCache.indexOf(ss); - 1 !== Qs && this._renderTargetWrapperCache.splice(Qs, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ss, Qs, fs) {
        const Ts = Qs || this.getRenderWidth(),
          ws = fs || this.getRenderHeight(),
          Ds = ss.x || 0,
          Ks = ss.y || 0;
        this._cachedViewport = ss, this._viewport(Ds * Ts, Ks * ws, Ts * ss.width, ws * ss.height)
      }
      createCanvasImage() {
        return document.createElement("img")
      }
      createCanvasPath2D(ss) {
        return new Path2D(ss)
      }
      get description() {
        let ss = this.name + this.version;
        return this._caps.parallelShaderCompile && (ss += " - Parallel shader compilation"), ss
      }
      _createTextureBase(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          ls = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          vs = arguments.length > 7 ? arguments[7] : void 0,
          Us = arguments.length > 8 ? arguments[8] : void 0,
          Hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          as = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Bs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          As = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Ms = arguments.length > 13 ? arguments[13] : void 0,
          ys = arguments.length > 14 ? arguments[14] : void 0,
          ns = arguments.length > 15 ? arguments[15] : void 0;
        const Ns = "data:" === (ss = ss || "").substring(0, 5),
          cs = "blob:" === ss.substring(0, 5),
          Gs = Ns && -1 !== ss.indexOf(";base64,"),
          Cs = as || new Os.c(this, 1);
        Cs !== as && (Cs.label = ss.substring(0, 60));
        const ks = ss;
        !this._transformTextureUrl || Gs || as || Hs || (ss = this._transformTextureUrl(ss)), ks !== ss && (Cs._originalUrl = ks);
        const hs = ss.lastIndexOf(".");
        let Zs = As || (hs > -1 ? ss.substring(hs).toLowerCase() : "");
        Zs.indexOf("?") > -1 && (Zs = Zs.split("?")[0]);
        const Ls = es.GetCompatibleTextureLoader(Zs, Ms);
        Ts && Ts.addPendingData(Cs), Cs.url = ss, Cs.generateMipMaps = !Qs, Cs.samplingMode = ws, Cs.invertY = fs, Cs._useSRGBBuffer = this._getUseSRGBBuffer(!!ns, Qs), this._doNotHandleContextLost || (Cs._buffer = Hs);
        let ds = null;
        ls && !as && (ds = Cs.onLoadedObservable.add(ls)), as || this._internalTexturesCache.push(Cs);
        const ts = (fs, as) => {
          Ts && Ts.removePendingData(Cs), ss === ks ? (ds && Cs.onLoadedObservable.remove(ds), Ds.c.UseFallbackTexture && ss !== Ds.c.FallbackTexture && this._createTextureBase(Ds.c.FallbackTexture, Qs, Cs.invertY, Ts, ws, null, Fs, vs, Us, Hs, Cs), fs = (fs || "Unknown error") + (Ds.c.UseFallbackTexture ? " - Fallback texture was used" : ""), Cs.onErrorObservable.notifyObservers({
            message: fs,
            exception: as
          }), Fs && Fs(fs, as)) : (Ks.e.Warn(`Failed to load ${ss}, falling back to ${ks}`), this._createTextureBase(ks, Qs, Cs.invertY, Ts, ws, ls, Fs, vs, Us, Hs, Cs, Bs, As, Ms, ys, ns))
        };
        if (Ls) {
          const Qs = async ss => {
            (await Ls).loadData(ss, Cs, ((ss, Qs, fs, Ds, Ks, ls) => {
              ls ? ts("TextureLoader failed to load data") : vs(Cs, Zs, Ts, {
                width: ss,
                height: Qs
              }, Cs.invertY, !fs, Ds, (() => (Ks(), !1)), ws)
            }), ys)
          };
          if (Hs) {
            const ss = async ss => {
              try {
                await Qs(ss)
              } catch (fs) {
                ts("Failed to parse texture data", fs)
              }
            };
            Hs instanceof ArrayBuffer ? ss(new Uint8Array(Hs)) : ArrayBuffer.isView(Hs) ? ss(Hs) : Fs && Fs("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ss, (async ss => {
            try {
              await Qs(new Uint8Array(ss))
            } catch (fs) {
              ts("Failed to parse texture data", fs)
            }
          }), void 0, Ts ? Ts.offlineProvider : void 0, !0, ((ss, Qs) => {
            ts("Unable to load " + (ss && ss.responseURL, Qs))
          }))
        } else {
          const fs = ss => {
            cs && !this._doNotHandleContextLost && (Cs._buffer = ss), vs(Cs, Zs, Ts, ss, Cs.invertY, Qs, !1, Us, ws)
          };
          !Ns || Gs ? Hs && ("string" === typeof Hs.decoding || Hs.close) ? fs(Hs) : es._FileToolsLoadImage(ss || "", fs, ts, Ts ? Ts.offlineProvider : null, Ms, Cs.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Hs || Hs instanceof ArrayBuffer || ArrayBuffer.isView(Hs) || Hs instanceof Blob ? es._FileToolsLoadImage(Hs, fs, ts, Ts ? Ts.offlineProvider : null, Ms, Cs.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Hs && fs(Hs)
        }
        return Cs
      }
      _rebuildBuffers() {
        for (const ss of this._uniformBuffers) ss._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, As.f)() ? document : null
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
        for (const ss in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, ss) && (this._boundTexturesCache[ss] = null);
        this._currentTextureChannel = -1
      }
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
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
      setHardwareScalingLevel(ss) {
        this._hardwareScalingLevel = ss, this.resize()
      }
      getHardwareScalingLevel() {
        return this._hardwareScalingLevel
      }
      get doNotHandleContextLost() {
        return this._doNotHandleContextLost
      }
      set doNotHandleContextLost(ss) {
        this._doNotHandleContextLost = ss
      }
      get isStencilEnable() {
        return this._isStencilEnable
      }
      getCreationOptions() {
        return this._creationOptions
      }
      constructor(ss, Qs, fs) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new vs, this._stencilStateComposer = new Us, this._stencilState = new Hs, this._alphaState = new as.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new Ts.e, this.onCanvasFocusObservable = new Ts.e, this.onNewSceneAddedObservable = new Ts.e, this.onResizeObservable = new Ts.e, this.onCanvasPointerOutObservable = new Ts.e, this.onEffectErrorObservable = new Ts.e, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new Ts.e, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ss => this._renderLoop(ss), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new Ts.e, this.onAfterShaderCompilationObservable = new Ts.e, this.onBeginFrameObservable = new Ts.e, this.onEndFrameObservable = new Ts.e, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new Ts.e, this.dO = new Ts.e, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.sV = new Ts.e, this.onReleaseEffectsObservable = new Ts.e, Ds.c.Instances.push(this), this.startTime = Fs.d.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, ls.c.SetMatrixPrecision(!!Qs.useLargeWorldRendering || !!Qs.useHighPrecisionMatrix), (0, As.g)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), Qs.antialias = ss ?? Qs.antialias, Qs.deterministicLockstep = Qs.deterministicLockstep ?? !1, Qs.lockstepMaxSteps = Qs.lockstepMaxSteps ?? 4, Qs.timeStep = Qs.timeStep ?? 1 / 60, Qs.stencil = Qs.stencil ?? !0, this._audioContext = Qs.audioEngineOptions?.audioContext ?? null, this._audioDestination = Qs.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = Qs.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!Qs.doNotHandleContextLost, this._isStencilEnable = !!Qs.stencil, this.useExactSrgbConversions = Qs.useExactSrgbConversions ?? !1, this.canvasTabIndex = Qs.canvasTabIndex ?? this.canvasTabIndex;
        const ws = (0, As.k)() && window.devicePixelRatio || 1,
          Ks = Qs.limitDeviceRatio || ws;
        fs = fs || Qs.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = fs, this._hardwareScalingLevel = fs ? 1 / Math.min(Ks, ws) : 1, this._lastDevicePixelRatio = ws, this._creationOptions = Qs
      }
      resize() {
        let ss, Qs, fs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ss = (0, As.k)() && window.devicePixelRatio || 1,
            Qs = this._lastDevicePixelRatio / ss;
          this._lastDevicePixelRatio = ss, this._hardwareScalingLevel *= Qs
        }
        if ((0, As.k)() && (0, As.f)())
          if (this._renderingCanvas) {
            const fs = this._renderingCanvas.getBoundingClientRect?.();
            ss = this._renderingCanvas.clientWidth || fs?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, Qs = this._renderingCanvas.clientHeight || fs?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ss = window.innerWidth, Qs = window.innerHeight;
        else ss = this._renderingCanvas ? this._renderingCanvas.width : 100, Qs = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ss / this._hardwareScalingLevel, Qs / this._hardwareScalingLevel, fs)
      }
      setSize(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ss |= 0, Qs |= 0, !fs && this._renderingCanvas.width === ss && this._renderingCanvas.height === Qs) return !1;
        if (this._renderingCanvas.width = ss, this._renderingCanvas.height = Qs, this.scenes) {
          for (let ss = 0; ss < this.scenes.length; ss++) {
            const Qs = this.scenes[ss];
            for (let ss = 0; ss < Qs.cameras.length; ss++) {
              Qs.cameras[ss]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs) {
        throw (0, Bs.i)("engine.rawTexture")
      }
      createRawCubeTexture(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        throw (0, Bs.i)("engine.rawTexture")
      }
      createRawTexture3D(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        throw (0, Bs.i)("engine.rawTexture")
      }
      createRawTexture2DArray(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs) {
        throw (0, Bs.i)("engine.rawTexture")
      }
      _sharedInit(ss) {
        this._renderingCanvas = ss
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ss = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ss.indexOf("Mobile") || -1 !== ss.indexOf("Mac") && (0, As.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, As.k)() && window.addEventListener("resize", this._checkForMobile))
      }
      createVideoElement(ss) {
        return document.createElement("video")
      }
      _reportDrawCall() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        this._drawCalls?.addCount(ss, !1)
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
      _createImageBitmapFromSource(ss, Qs) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ss, Qs) {
        return createImageBitmap(ss, Qs)
      }
      resizeImageBitmap(ss, Qs, fs) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ss) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ss, Qs) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ss, Qs);
        const fs = document.createElement("canvas");
        return fs.width = ss, fs.height = Qs, fs
      }
      createCanvas(ss, Qs) {
        return es._CreateCanvas(ss, Qs)
      }
      static _FileToolsLoadImage(ss, Qs, fs, Ts, ws, Ds, Ks) {
        if (!Ms.b.loadImage) throw (0, Bs.i)("FileTools");
        return Ms.b.loadImage(ss, Qs, fs, Ts, ws, Ds, Ks)
      }
      _loadFile(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = (0, Ms.i)(ss, Qs, fs, Ts, ws, Ds);
        return this._activeRequests.push(Ks), Ks.onCompleteObservable.add((() => {
          const ss = this._activeRequests.indexOf(Ks); - 1 !== ss && this._activeRequests.splice(ss, 1)
        })), Ks
      }
      static _FileToolsLoadFile(ss, Qs, fs, Ts, ws, Ds) {
        if (Ms.b.loadFile) return Ms.b.loadFile(ss, Qs, fs, Ts, ws, Ds);
        throw (0, Bs.i)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), ws.c.ResetCache();
        for (const Qs of this._activeRequests) Qs.abort();
        this._boundRenderFunction = null, this.sV.notifyObservers(this), this.sV.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, As.k)() && window.removeEventListener("resize", this._checkForMobile);
        const ss = Ds.c.Instances.indexOf(this);
        ss >= 0 && Ds.c.Instances.splice(ss, 1), Ds.c.Instances.length || (Ds.c.OnEnginesDisposedObservable.notifyObservers(this), Ds.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ss) {
        throw (0, Bs.i)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ss, Qs) {
        for (let fs = 0; fs < Ds.c.Instances.length; fs++) {
          const Ts = Ds.c.Instances[fs];
          for (let fs = 0; fs < Ts.scenes.length; fs++) Ts.scenes[fs].markAllMaterialsAsDirty(ss, Qs)
        }
      }
      static GetCompatibleTextureLoader(ss, Qs) {
        return null
      }
    }
    es._RenderPassIdCounter = 0, es._RescalePostProcessFactory = null, es.CollisionsEpsilon = .001, es.QueueNewFrame = ys
  },
  42261: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.ShadersRepository : Ts.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.ShadersStore : Ts.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Ts.IncludesShadersStore : Ts.IncludesShadersStoreWGSL
      }
    }
    Ts.ShadersRepository = "src/Shaders/", Ts.ShadersStore = {}, Ts.IncludesShadersStore = {}, Ts.ShadersRepositoryWGSL = "src/ShadersWGSL/", Ts.ShadersStoreWGSL = {}, Ts.IncludesShadersStoreWGSL = {}
  },
  42274: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => ns,
      j: () => Os,
      l: () => Bs,
      o: () => As,
      q: () => es,
      s: () => Hs,
      w: () => vs,
      z: () => Us,
      A: () => Fs,
      C: () => ls
    });
    class Ts {
      constructor() {
        this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
      }
      get isAsync() {
        return this.isParallelCompiled
      }
      get isReady() {
        return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
      }
      _handlesSpectorRebuildCallback(ss) {
        ss && this.program && ss(this.program)
      }
      setEngine(ss) {
        this.engine = ss
      }
      _fillEffectInformation(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = this.engine;
        if (Fs.supportsUniformBuffers)
          for (const Us in Qs) ss.bindUniformBlock(Us, Qs[Us]);
        let vs;
        for (this.engine.getUniforms(this, fs).forEach(((ss, Qs) => {
            Ts[fs[Qs]] = ss
          })), this._uniforms = Ts, vs = 0; vs < ws.length; vs++) {
          null == ss.getUniform(ws[vs]) && (ws.splice(vs, 1), vs--)
        }
        ws.forEach(((ss, Qs) => {
          Ds[ss] = Qs
        }));
        for (const Us of Fs.getAttributes(this, Ks)) ls.push(Us)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ss, Qs) {
        const fs = this._valueCache[ss],
          Ts = Qs.updateFlag;
        if (void 0 !== fs && fs === Ts) return !1;
        const ws = Qs.aDs();
        let Ds = this._matrixValueCache[ss];
        if (void 0 !== fs && null !== fs && void 0 !== Ds) {
          let Qs = !0;
          for (let ss = 15; ss >= 0; ss--)
            if (Ds[ss] !== ws[ss]) {
              Qs = !1;
              break
            } if (Qs) return this._valueCache[ss] = Ts, !1
        }
        return void 0 === Ds && (Ds = this._matrixValueCache[ss] = new Float32Array(16)), Ds.set(ws), this._valueCache[ss] = Ts, !0
      }
      _cacheFloat2(ss, Qs, fs) {
        let Ts = this._valueCache[ss];
        if (!Ts || 2 !== Ts.length) return Ts = [Qs, fs], this._valueCache[ss] = Ts, !0;
        let ws = !1;
        return Ts[0] !== Qs && (Ts[0] = Qs, ws = !0), Ts[1] !== fs && (Ts[1] = fs, ws = !0), ws
      }
      _cacheFloat3(ss, Qs, fs, Ts) {
        let ws = this._valueCache[ss];
        if (!ws || 3 !== ws.length) return ws = [Qs, fs, Ts], this._valueCache[ss] = ws, !0;
        let Ds = !1;
        return ws[0] !== Qs && (ws[0] = Qs, Ds = !0), ws[1] !== fs && (ws[1] = fs, Ds = !0), ws[2] !== Ts && (ws[2] = Ts, Ds = !0), Ds
      }
      _cacheFloat4(ss, Qs, fs, Ts, ws) {
        let Ds = this._valueCache[ss];
        if (!Ds || 4 !== Ds.length) return Ds = [Qs, fs, Ts, ws], this._valueCache[ss] = Ds, !0;
        let Ks = !1;
        return Ds[0] !== Qs && (Ds[0] = Qs, Ks = !0), Ds[1] !== fs && (Ds[1] = fs, Ks = !0), Ds[2] !== Ts && (Ds[2] = Ts, Ks = !0), Ds[3] !== ws && (Ds[3] = ws, Ks = !0), Ks
      }
      setInt(ss, Qs) {
        const fs = this._valueCache[ss];
        void 0 !== fs && fs === Qs || this.engine.setInt(this._uniforms[ss], Qs) && (this._valueCache[ss] = Qs)
      }
      setInt2(ss, Qs, fs) {
        this._cacheFloat2(ss, Qs, fs) && (this.engine.setInt2(this._uniforms[ss], Qs, fs) || (this._valueCache[ss] = null))
      }
      setInt3(ss, Qs, fs, Ts) {
        this._cacheFloat3(ss, Qs, fs, Ts) && (this.engine.setInt3(this._uniforms[ss], Qs, fs, Ts) || (this._valueCache[ss] = null))
      }
      setInt4(ss, Qs, fs, Ts, ws) {
        this._cacheFloat4(ss, Qs, fs, Ts, ws) && (this.engine.setInt4(this._uniforms[ss], Qs, fs, Ts, ws) || (this._valueCache[ss] = null))
      }
      setIntArray(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setIntArray(this._uniforms[ss], Qs)
      }
      setIntArray2(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setIntArray2(this._uniforms[ss], Qs)
      }
      setIntArray3(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setIntArray3(this._uniforms[ss], Qs)
      }
      setIntArray4(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setIntArray4(this._uniforms[ss], Qs)
      }
      setUInt(ss, Qs) {
        const fs = this._valueCache[ss];
        void 0 !== fs && fs === Qs || this.engine.setUInt(this._uniforms[ss], Qs) && (this._valueCache[ss] = Qs)
      }
      setUInt2(ss, Qs, fs) {
        this._cacheFloat2(ss, Qs, fs) && (this.engine.setUInt2(this._uniforms[ss], Qs, fs) || (this._valueCache[ss] = null))
      }
      setUInt3(ss, Qs, fs, Ts) {
        this._cacheFloat3(ss, Qs, fs, Ts) && (this.engine.setUInt3(this._uniforms[ss], Qs, fs, Ts) || (this._valueCache[ss] = null))
      }
      setUInt4(ss, Qs, fs, Ts, ws) {
        this._cacheFloat4(ss, Qs, fs, Ts, ws) && (this.engine.setUInt4(this._uniforms[ss], Qs, fs, Ts, ws) || (this._valueCache[ss] = null))
      }
      setUIntArray(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setUIntArray(this._uniforms[ss], Qs)
      }
      setUIntArray2(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setUIntArray2(this._uniforms[ss], Qs)
      }
      setUIntArray3(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setUIntArray3(this._uniforms[ss], Qs)
      }
      setUIntArray4(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setUIntArray4(this._uniforms[ss], Qs)
      }
      setArray(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setArray(this._uniforms[ss], Qs)
      }
      setArray2(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setArray2(this._uniforms[ss], Qs)
      }
      setArray3(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setArray3(this._uniforms[ss], Qs)
      }
      setArray4(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setArray4(this._uniforms[ss], Qs)
      }
      setMatrices(ss, Qs) {
        Qs && (this._valueCache[ss] = null, this.engine.setMatrices(this._uniforms[ss], Qs))
      }
      setMatrix(ss, Qs) {
        this._cacheMatrix(ss, Qs) && (this.engine.setMatrices(this._uniforms[ss], Qs.aDs()) || (this._valueCache[ss] = null))
      }
      setMatrix3x3(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setMatrix3x3(this._uniforms[ss], Qs)
      }
      setMatrix2x2(ss, Qs) {
        this._valueCache[ss] = null, this.engine.setMatrix2x2(this._uniforms[ss], Qs)
      }
      setFloat(ss, Qs) {
        const fs = this._valueCache[ss];
        void 0 !== fs && fs === Qs || this.engine.setFloat(this._uniforms[ss], Qs) && (this._valueCache[ss] = Qs)
      }
      setVector2(ss, Qs) {
        this._cacheFloat2(ss, Qs.x, Qs.y) && (this.engine.setFloat2(this._uniforms[ss], Qs.x, Qs.y) || (this._valueCache[ss] = null))
      }
      setFloat2(ss, Qs, fs) {
        this._cacheFloat2(ss, Qs, fs) && (this.engine.setFloat2(this._uniforms[ss], Qs, fs) || (this._valueCache[ss] = null))
      }
      setVector3(ss, Qs) {
        this._cacheFloat3(ss, Qs.x, Qs.y, Qs.z) && (this.engine.setFloat3(this._uniforms[ss], Qs.x, Qs.y, Qs.z) || (this._valueCache[ss] = null))
      }
      setFloat3(ss, Qs, fs, Ts) {
        this._cacheFloat3(ss, Qs, fs, Ts) && (this.engine.setFloat3(this._uniforms[ss], Qs, fs, Ts) || (this._valueCache[ss] = null))
      }
      setVector4(ss, Qs) {
        this._cacheFloat4(ss, Qs.x, Qs.y, Qs.z, Qs.w) && (this.engine.setFloat4(this._uniforms[ss], Qs.x, Qs.y, Qs.z, Qs.w) || (this._valueCache[ss] = null))
      }
      setQuaternion(ss, Qs) {
        this._cacheFloat4(ss, Qs.x, Qs.y, Qs.z, Qs.w) && (this.engine.setFloat4(this._uniforms[ss], Qs.x, Qs.y, Qs.z, Qs.w) || (this._valueCache[ss] = null))
      }
      setFloat4(ss, Qs, fs, Ts, ws) {
        this._cacheFloat4(ss, Qs, fs, Ts, ws) && (this.engine.setFloat4(this._uniforms[ss], Qs, fs, Ts, ws) || (this._valueCache[ss] = null))
      }
      setColor3(ss, Qs) {
        this._cacheFloat3(ss, Qs.r, Qs.g, Qs.b) && (this.engine.setFloat3(this._uniforms[ss], Qs.r, Qs.g, Qs.b) || (this._valueCache[ss] = null))
      }
      setColor4(ss, Qs, fs) {
        this._cacheFloat4(ss, Qs.r, Qs.g, Qs.b, fs) && (this.engine.setFloat4(this._uniforms[ss], Qs.r, Qs.g, Qs.b, fs) || (this._valueCache[ss] = null))
      }
      setDirectColor4(ss, Qs) {
        this._cacheFloat4(ss, Qs.r, Qs.g, Qs.b, Qs.a) && (this.engine.setFloat4(this._uniforms[ss], Qs.r, Qs.g, Qs.b, Qs.a) || (this._valueCache[ss] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var ws = fs(42277);
    const Ds = new WeakMap,
      Ks = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function ls(ss) {
      let Qs = Ds.get(ss);
      if (!Qs) {
        if (!ss) return Ks;
        Qs = {
          _webGLVersion: ss.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ss,
          parallelShaderCompile: ss.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Ds.set(ss, Qs)
      }
      return Qs
    }

    function Fs(ss) {
      Ds.delete(ss)
    }

    function vs(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = ls(Ts);
      Ds || (Ds = Ks._createShaderProgramInjection ?? as);
      return Ds(ss, ys(Qs, "vertex", Ts, Ks._contextWasLost), ys(fs, "fragment", Ts, Ks._contextWasLost), Ts, ws, Ks.validateShaderPrograms)
    }

    function Us(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ks = arguments.length > 6 ? arguments[6] : void 0;
      const Fs = ls(ws);
      Ks || (Ks = Fs._createShaderProgramInjection ?? as);
      const vs = Fs._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Ks(ss, Ms(Qs, "vertex", Ts, vs, ws, Fs._contextWasLost), Ms(fs, "fragment", Ts, vs, ws, Fs._contextWasLost), ws, Ds, Fs.validateShaderPrograms)
    }

    function Hs(ss, Qs) {
      const fs = new Ts,
        ws = ls(ss);
      return ws.parallelShaderCompile && !ws.disableParallelShaderCompile && (fs.isParallelCompiled = !0), fs.context = ws._context, fs
    }

    function as(ss, Qs, fs, Ts) {
      let ws = arguments.length > 5 ? arguments[5] : void 0;
      const Ds = Ts.createProgram();
      if (ss.program = Ds, !Ds) throw new Error("Unable to create program");
      return Ts.attachShader(Ds, Qs), Ts.attachShader(Ds, fs), Ts.linkProgram(Ds), ss.context = Ts, ss.vertexShader = Qs, ss.fragmentShader = fs, ss.isParallelCompiled || Os(ss, Ts, ws), Ds
    }

    function Bs(ss, Qs, fs) {
      const Ts = ss;
      if (Ts._isDisposed) return !1;
      const ws = ls(Qs);
      return !!(ws && ws.parallelShaderCompile && ws.parallelShaderCompile.COMPLETION_STATUS_KHR && Ts.program && Qs.getProgramParameter(Ts.program, ws.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Os(Ts, Qs, fs), !0)
    }

    function Os(ss, Qs, fs) {
      const Ts = ss.context,
        ws = ss.vertexShader,
        Ds = ss.fragmentShader,
        Ks = ss.program;
      if (!Ts.getProgramParameter(Ks, Ts.LINK_STATUS)) {
        if (!Qs.getShaderParameter(ws, Qs.COMPILE_STATUS)) {
          const fs = Qs.getShaderInfoLog(ws);
          if (fs) throw ss.vertexCompilationError = fs, new Error("VERTEX SHADER " + fs)
        }
        if (!Qs.getShaderParameter(Ds, Qs.COMPILE_STATUS)) {
          const fs = Qs.getShaderInfoLog(Ds);
          if (fs) throw ss.fragmentCompilationError = fs, new Error("FRAGMENT SHADER " + fs)
        }
        const fs = Ts.getProgramInfoLog(Ks);
        if (fs) throw ss.programLinkError = fs, new Error(fs)
      }
      if (fs) {
        Ts.validateProgram(Ks);
        if (!Ts.getProgramParameter(Ks, Ts.VALIDATE_STATUS)) {
          const Qs = Ts.getProgramInfoLog(Ks);
          if (Qs) throw ss.programValidationError = Qs, new Error(Qs)
        }
      }
      Ts.deleteShader(ws), Ts.deleteShader(Ds), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
    }

    function As(ss, Qs, fs, Ts, ws, Ds, Ks, Fs, Hs) {
      let as = arguments.length > 10 ? arguments[10] : void 0,
        Bs = arguments.length > 11 ? arguments[11] : void 0,
        Os = arguments.length > 12 ? arguments[12] : void 0;
      const As = ls(ss.context);
      Bs || (Bs = As.createRawShaderProgramInjection ?? vs), Os || (Os = As.createShaderProgramInjection ?? Us);
      const Ms = ss;
      Ms.program = Ts ? Bs(Ms, Qs, fs, Ms.context, Hs) : Os(Ms, Qs, fs, Fs, Ms.context, Hs), Ms.program.__SPECTOR_rebuildProgram = Ks, as()
    }

    function Ms(ss, Qs, fs, Ts, Ds, Ks) {
      return ys((0, ws.d)(ss, fs, Ts), Qs, Ds, Ks)
    }

    function ys(ss, Qs, fs, Ts) {
      const ws = fs.createShader("vertex" === Qs ? fs.VERTEX_SHADER : fs.FRAGMENT_SHADER);
      if (!ws) {
        let ss, ws = fs.NO_ERROR;
        for (;
          (ss = fs.getError()) !== fs.NO_ERROR;) ws = ss;
        throw new Error(`Something went wrong while creating a gl ${Qs} shader object. gl error=${ws}, gl isContextLost=${fs.isContextLost()}, _contextWasLost=${Ts}`)
      }
      return fs.shaderSource(ws, ss), fs.compileShader(ws), ws
    }

    function es(ss, Qs) {
      Qs.useProgram(ss)
    }

    function ns(ss, Qs) {
      const fs = ss;
      if (!fs.isParallelCompiled) return void Qs(ss);
      const Ts = fs.onCompiled;
      fs.onCompiled = () => {
        Ts?.(), Qs(ss)
      }
    }
  },
  42244: (ss, Qs, fs) => {
    fs.d(Qs, {
      ThinEngine: () => cs
    });
    var Ts = fs(42252),
      ws = fs(42274),
      Ds = fs(42294),
      Ks = fs(42313),
      ls = fs(40759),
      Fs = fs(42271);
    class vs {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ss, Qs, fs, Ts, ws) {
        if (ws.drawBuffersExtensionDisabled) {
          const Qs = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ss = ss.replace(Qs, "")
        }
        return ss
      }
    }
    const Us = /(flat\s)?\s*varying\s*.*/;
    class Hs {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ss) {
        return ss.replace("attribute", "in")
      }
      varyingCheck(ss, Qs) {
        return Us.test(ss)
      }
      varyingProcessor(ss, Qs) {
        return ss.replace("varying", Qs ? "in" : "out")
      }
      postProcessor(ss, Qs, fs) {
        const Ts = -1 !== ss.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ss = (ss = ss.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), fs) {
          const fs = -1 !== ss.search(/layout *\(location *= *0\) *out/g),
            ws = -1 !== Qs.indexOf("#define DUAL_SOURCE_BLENDING"),
            Ds = ws ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          ws && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (Ts || fs ? "" : Ds) + "void main(")
        } else {
          Qs.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ss = "invariant gl_Position;\n" + ss);
          if (-1 !== Qs.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ss
        }
        return ss
      }
    }
    var as = fs(42315),
      Bs = fs(42326),
      Os = fs(42334),
      As = fs(42234),
      Ms = fs(42277),
      ys = fs(42268),
      es = fs(42341),
      ns = fs(42306);
    class Ns {}
    class cs extends Ds.c {
      get name() {
        return this._name
      }
      set name(ss) {
        this._name = ss
      }
      get version() {
        return this._webGLVersion
      }
      static get ShadersRepository() {
        return Ts.c.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Ts.c.ShadersRepository = ss
      }
      get supportsUniformBuffers() {
        return this.DA > 1 && !this.disableUniformBuffers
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
      constructor(ss, Qs, fs, Ts) {
        if (fs = fs || {}, super(Qs ?? fs.antialias, fs, Ts), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ss) return;
        let Ds;
        if (ss.getContext) {
          if (Ds = ss, void 0 === fs.preserveDrawingBuffer && (fs.preserveDrawingBuffer = !1), void 0 === fs.xrCompatible && (fs.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ss = navigator.userAgent;
            for (const Qs of cs.ExceptionList) {
              const Ts = Qs.key,
                ws = Qs.targets;
              if (new RegExp(Ts).test(ss)) {
                if (Qs.capture && Qs.captureConstraint) {
                  const fs = Qs.capture,
                    Ts = Qs.captureConstraint,
                    ws = new RegExp(fs).exec(ss);
                  if (ws && ws.length > 0) {
                    if (parseInt(ws[ws.length - 1]) >= Ts) continue
                  }
                }
                for (const ss of ws) switch (ss) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    fs.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, ws.A)(this._gl)
            } : (this._onContextLost = ss => {
              ss.preventDefault(), this._contextWasLost = !0, (0, ws.A)(this._gl), ls.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Ds.addEventListener("webglcontextrestored", this._onContextRestored, !1), fs.powerPreference = fs.powerPreference || "high-performance"), Ds.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (fs.xrCompatible = !1), !fs.disableWebGL2Support) try {
            this._gl = Ds.getContext("webgl2", fs) || Ds.getContext("experimental-webgl2", fs), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (Us) {}
          if (!this._gl) {
            if (!Ds) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Ds.getContext("webgl", fs) || Ds.getContext("experimental-webgl", fs)
            } catch (Us) {
              throw new Error("WebGL not supported", {
                cause: Us
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ss, Ds = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const Qs = this._gl.getContextAttributes();
          Qs && (fs.stencil = Qs.stencil)
        }
        this._sharedInit(Ds), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== fs.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = fs.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let ws = 0; ws < this._caps.maxVertexAttribs; ws++) this._currentBufferPointers[ws] = new Ns;
        this._shaderProcessor = this.DA > 1 ? new Hs : new vs;
        const Ks = `Babylon.js v${cs.Version}`;
        ls.e.Log(Ks + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Ks);
        const Fs = (0, ws.C)(this._gl);
        Fs.validateShaderPrograms = this.validateShaderPrograms, Fs.parallelShaderCompile = this._caps.parallelShaderCompile
      }
      _clearEmptyResources() {
        this._dummyFramebuffer = null, super._clearEmptyResources()
      }
      _getShaderProcessingContext(ss) {
        return null
      }
      areAllEffectsReady() {
        for (const ss in this._compiledEffects) {
          if (!this._compiledEffects[ss].isReady()) return !1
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
        const ss = this._gl.getExtension("WEBGL_debug_renderer_info");
        null != ss && (this._glRenderer = this._gl.getParameter(ss.UNMASKED_RENDERER_WEBGL), this._glVendor = this._gl.getParameter(ss.UNMASKED_VENDOR_WEBGL)), this._glVendor || (this._glVendor = this._gl.getParameter(this._gl.VENDOR) || "Unknown vendor"), this._glRenderer || (this._glRenderer = this._gl.getParameter(this._gl.RENDERER) || "Unknown renderer"), 36193 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 36193), 34842 !== this._gl.RGBA16F && (this._gl.RGBA16F = 34842), 34836 !== this._gl.RGBA32F && (this._gl.RGBA32F = 34836), 35056 !== this._gl.DEPTH24_STENCIL8 && (this._gl.DEPTH24_STENCIL8 = 35056), this._caps.timerQuery && (1 === this._webGLVersion && (this._gl.getQuery = this._caps.timerQuery.getQueryEXT.bind(this._caps.timerQuery)), this._caps.canUseTimestampForTimerQuery = (this._gl.getQuery(this._caps.timerQuery.TIMESTAMP_EXT, this._caps.timerQuery.QUERY_COUNTER_BITS_EXT) ?? 0) > 0), this._caps.maxAnisotropy = this._caps.textureAnisotropicFilterExtension ? this._gl.getParameter(this._caps.textureAnisotropicFilterExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0, this._caps.textureFloatLinearFiltering = !(!this._caps.textureFloat || !this._gl.getExtension("OES_texture_float_linear")), this._caps.textureFloatRender = !(!this._caps.textureFloat || !this._canRenderToFloatFramebuffer()), this._caps.textureHalfFloatLinearFiltering = !!(this._webGLVersion > 1 || this._caps.textureHalfFloat && this._gl.getExtension("OES_texture_half_float_linear")), this._caps.textureNorm16 && (this._gl.R16_EXT = 33322, this._gl.RG16_EXT = 33324, this._gl.RGB16_EXT = 32852, this._gl.RGBA16_EXT = 32859, this._gl.R16_SNORM_EXT = 36760, this._gl.RG16_SNORM_EXT = 36761, this._gl.RGB16_SNORM_EXT = 36762, this._gl.RGBA16_SNORM_EXT = 36763);
        const Qs = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!Qs, this._alphaState = new ns.c(this._caps.blendParametersPerTarget), Qs && (this._gl.blendEquationSeparateIndexed = Qs.blendEquationSeparateiOES.bind(Qs), this._gl.blendEquationIndexed = Qs.blendEquationiOES.bind(Qs), this._gl.blendFuncSeparateIndexed = Qs.blendFuncSeparateiOES.bind(Qs), this._gl.blendFuncIndexed = Qs.blendFunciOES.bind(Qs), this._gl.colorMaskIndexed = Qs.colorMaskiOES.bind(Qs), this._gl.disableIndexed = Qs.disableiOES.bind(Qs), this._gl.enableIndexed = Qs.enableiOES.bind(Qs)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ss = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ss) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ss.drawBuffersWEBGL.bind(ss), this._caps.maxDrawBuffers = this._gl.getParameter(ss.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let Qs = 0; Qs < 16; Qs++) this._gl["COLOR_ATTACHMENT" + Qs + "_WEBGL"] = ss["COLOR_ATTACHMENT" + Qs + "_WEBGL"]
          }
        }
        if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
        else {
          const ss = this._gl.getExtension("WEBGL_depth_texture");
          null != ss && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = ss.UNSIGNED_INT_24_8_WEBGL)
        }
        if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
        else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
        else {
          const ss = this._gl.getExtension("OES_vertex_array_object");
          null != ss && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = ss.createVertexArrayOES.bind(ss), this._gl.bindVertexArray = ss.bindVertexArrayOES.bind(ss), this._gl.deleteVertexArray = ss.deleteVertexArrayOES.bind(ss))
        }
        if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
        else {
          const ss = this._gl.getExtension("ANGLE_instanced_arrays");
          null != ss ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = ss.drawArraysInstancedANGLE.bind(ss), this._gl.drawElementsInstanced = ss.drawElementsInstancedANGLE.bind(ss), this._gl.vertexAttribDivisor = ss.vertexAttribDivisorANGLE.bind(ss)) : this._caps.instancedArrays = !1
        }
        if (this._gl.getShaderPrecisionFormat) {
          const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
            Qs = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ss && Qs && (this._caps.highPrecisionShaderSupported = 0 !== ss.precision && 0 !== Qs.precision, this._caps.shaderFloatPrecision = Math.min(ss.precision, Qs.precision)), !this._shouldUseHighPrecisionShader) {
            const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              Qs = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ss && Qs && (this._caps.shaderFloatPrecision = Math.min(ss.precision, Qs.precision))
          }
          this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
        }
        if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
        else {
          const ss = this._gl.getExtension("EXT_blend_minmax");
          null != ss && (this._caps.blendMinMax = !0, this._gl.MAX = ss.MAX_EXT, this._gl.MIN = ss.MIN_EXT)
        }
        if (!this._caps.supportSRGBBuffers) {
          if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
            SRGB: WebGL2RenderingContext.SRGB,
            SRGB8: WebGL2RenderingContext.SRGB8,
            SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
          };
          else {
            const ss = this._gl.getExtension("EXT_sRGB");
            null != ss && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
              SRGB: ss.SRGB_EXT,
              SRGB8: ss.SRGB_ALPHA_EXT,
              SRGB8_ALPHA8: ss.SRGB_ALPHA_EXT
            })
          }
          if (this._creationOptions) {
            const ss = this._creationOptions.forceSRGBBufferSupportState;
            void 0 !== ss && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && ss)
          }
        }
        this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
        for (let fs = 0; fs < this._maxSimultaneousTextures; fs++) this._nextFreeTextureSlots.push(fs);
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
      get DA() {
        return this._webGLVersion
      }
      getClassName() {
        return "ThinEngine"
      }
      _prepareWorkingCanvas() {
        if (this._workingCanvas) return;
        this._workingCanvas = this.createCanvas(1, 1);
        const ss = this._workingCanvas.getContext("2d");
        ss && (this._workingContext = ss)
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
        const ss = this.getGlInfo();
        return ss && ss.renderer ? ss.renderer : ""
      }
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
      }
      clear(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ds = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Ds;
        let Ks = 0;
        if (Qs && ss) {
          let Qs = !0;
          if (this._currentRenderTarget) {
            const fs = this._currentRenderTarget.texture?.format;
            if (void 0 !== fs && (0, es.f)(fs)) {
              const fs = this._currentRenderTarget.texture?.type;
              void 0 !== fs && (0, es.i)(fs) ? (cs._TempClearColorUint32[0] = 255 * ss.r, cs._TempClearColorUint32[1] = 255 * ss.g, cs._TempClearColorUint32[2] = 255 * ss.b, cs._TempClearColorUint32[3] = 255 * ss.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, cs._TempClearColorUint32), Qs = !1) : (cs._TempClearColorInt32[0] = 255 * ss.r, cs._TempClearColorInt32[1] = 255 * ss.g, cs._TempClearColorInt32[2] = 255 * ss.b, cs._TempClearColorInt32[3] = 255 * ss.a, this._gl.clearBufferiv(this._gl.COLOR, 0, cs._TempClearColorInt32), Qs = !1)
            }
          }
          Qs && (this._gl.clearColor(ss.r, ss.g, ss.b, void 0 !== ss.a ? ss.a : 1), Ks |= this._gl.COLOR_BUFFER_BIT)
        }
        fs && (this.UDs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Ks |= this._gl.DEPTH_BUFFER_BIT), Ts && (this._gl.clearStencil(ws), Ks |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Ks)
      }
      _clearColorAttachment(ss, Qs, fs, Ts) {
        if ((0, es.f)(fs)) {
          const fs = (0, es.i)(Ts),
            ws = fs ? cs._TempClearColorUint32 : cs._TempClearColorInt32;
          return ws[0] = Qs.r, ws[1] = Qs.g, ws[2] = Qs.b, ws[3] = Qs.a, void(fs ? this._gl.clearBufferuiv(this._gl.COLOR, ss, ws) : this._gl.clearBufferiv(this._gl.COLOR, ss, ws))
        }
        cs._TempClearColorFloat32[0] = Qs.r, cs._TempClearColorFloat32[1] = Qs.g, cs._TempClearColorFloat32[2] = Qs.b, cs._TempClearColorFloat32[3] = Qs.a, this._gl.clearBufferfv(this._gl.COLOR, ss, cs._TempClearColorFloat32)
      }
      _viewport(ss, Qs, fs, Ts) {
        ss === this._viewportCached.x && Qs === this._viewportCached.y && fs === this._viewportCached.z && Ts === this._viewportCached.w || (this._viewportCached.x = ss, this._viewportCached.y = Qs, this._viewportCached.z = fs, this._viewportCached.w = Ts, this._gl.viewport(ss, Qs, fs, Ts))
      }
      NH() {
        super.NH(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Fs = ss;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, es.f)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Fs._framebuffer);
        const vs = this._gl;
        ss.isMulti || (ss.is2DArray || ss.is3D ? (vs.framebufferTextureLayer(vs.FRAMEBUFFER, vs.COLOR_ATTACHMENT0, ss.texture._hardwareTexture?.underlyingResource, Ds, Ks), Fs._currentLOD = Ds) : ss.isCube ? vs.framebufferTexture2D(vs.FRAMEBUFFER, vs.COLOR_ATTACHMENT0, vs.TEXTURE_CUBE_MAP_POSITIVE_X + Qs, ss.texture._hardwareTexture?.underlyingResource, Ds) : Fs._currentLOD !== Ds && (vs.framebufferTexture2D(vs.FRAMEBUFFER, vs.COLOR_ATTACHMENT0, vs.TEXTURE_2D, ss.texture._hardwareTexture?.underlyingResource, Ds), Fs._currentLOD = Ds));
        const Us = ss._depthStencilTexture;
        if (Us) {
          ss.is3D && (ss.texture.width === Us.width && ss.texture.height === Us.height && ss.texture.depth === Us.depth || ls.e.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const fs = ss._depthStencilTextureWithStencil ? vs.DEPTH_STENCIL_ATTACHMENT : vs.DEPTH_ATTACHMENT;
          ss.is2DArray || ss.is3D ? vs.framebufferTextureLayer(vs.FRAMEBUFFER, fs, Us._hardwareTexture?.underlyingResource, Ds, Ks) : ss.isCube ? vs.framebufferTexture2D(vs.FRAMEBUFFER, fs, vs.TEXTURE_CUBE_MAP_POSITIVE_X + Qs, Us._hardwareTexture?.underlyingResource, Ds) : vs.framebufferTexture2D(vs.FRAMEBUFFER, fs, vs.TEXTURE_2D, Us._hardwareTexture?.underlyingResource, Ds)
        }
        Fs._MSAAFramebuffer && this._bindUnboundFramebuffer(Fs._MSAAFramebuffer), this._cachedViewport && !ws ? this.setViewport(this._cachedViewport, fs, Ts) : (fs || (fs = ss.width, Ds && (fs /= Math.pow(2, Ds))), Ts || (Ts = ss.height, Ds && (Ts /= Math.pow(2, Ds))), this._viewport(0, 0, fs, Ts)), this.wipeCaches()
      }
      setStateCullFaceType(ss, Qs) {
        const fs = this.cullBackFaces ?? ss ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== fs || Qs) && (this._depthCullingState.cullFace = fs)
      }
      setState(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ss || fs) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(ws, fs), this.setZOffset(Qs), this.setZOffsetUnits(Ks);
        const ls = Ts ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== ls || fs) && (this._depthCullingState.frontFace = ls), this._stencilStateComposer.stencilMaterial = Ds
      }
      _resolveAndGenerateMipMapsFramebuffer(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss.disableAutomaticMSAAResolve || (ss.isMulti ? this.resolveMultiFramebuffer(ss) : this.resolveFramebuffer(ss)), Qs || (ss.isMulti ? this.generateMipMapsMultiFramebuffer(ss) : this.generateMipMapsFramebuffer(ss))
      }
      _bindUnboundFramebuffer(ss) {
        this._currentFramebuffer !== ss && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ss), this._currentFramebuffer = ss)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ss) {
        const Qs = this._getTextureTarget(ss);
        this._bindTextureDirectly(Qs, ss, !0), this._gl.generateMipmap(Qs), this._bindTextureDirectly(Qs, null)
      }
      unBindFramebuffer(ss, Qs, fs) {
        const Ts = ss;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ss, Qs), fs && (Ts._MSAAFramebuffer && this._bindUnboundFramebuffer(Ts._framebuffer), fs()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ss) {
        ss.isMulti || !ss.texture?.generateMipMaps || ss.isCube || this.generateMipmaps(ss.texture)
      }
      resolveFramebuffer(ss) {
        const Qs = ss,
          fs = this._gl;
        if (!Qs._MSAAFramebuffer || Qs.isMulti) return;
        let Ts = Qs.resolveMSAAColors ? fs.COLOR_BUFFER_BIT : 0;
        Ts |= Qs._generateDepthBuffer && Qs.resolveMSAADepth ? fs.DEPTH_BUFFER_BIT : 0, Ts |= Qs._generateStencilBuffer && Qs.resolveMSAAStencil ? fs.STENCIL_BUFFER_BIT : 0, fs.bindFramebuffer(fs.READ_FRAMEBUFFER, Qs._MSAAFramebuffer), fs.bindFramebuffer(fs.DRAW_FRAMEBUFFER, Qs._framebuffer), fs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, Ts, fs.NEAREST)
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
      createVertexBuffer(ss, Qs, fs) {
        return this._createVertexBuffer(ss, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ss, Qs) {
        const fs = this._gl.createBuffer();
        if (!fs) throw new Error("Unable to create vertex buffer");
        const Ts = new as.d(fs);
        return this.bindArrayBuffer(Ts), "number" !== typeof ss ? ss instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ss), Qs), Ts.gH = 4 * ss.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, Qs), Ts.gH = ss.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ss), Qs), Ts.gH = ss), this._resetVertexBufferBinding(), Ts.references = 1, Ts
      }
      createDynamicVertexBuffer(ss, Qs) {
        return this._createVertexBuffer(ss, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ss, Qs, fs) {
        const Ts = this._gl.createBuffer(),
          ws = new as.d(Ts);
        if (!Ts) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(ws);
        const Ds = this._normalizeIndexData(ss);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ds, Qs ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), ws.references = 1, ws.is32Bits = 4 === Ds.BYTES_PER_ELEMENT, ws
      }
      _normalizeIndexData(ss) {
        if (2 === ss.BYTES_PER_ELEMENT) return ss;
        if (this._caps.uintIndices) {
          if (ss instanceof Uint32Array) return ss;
          for (let Qs = 0; Qs < ss.length; Qs++)
            if (ss[Qs] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }
        return new Uint16Array(ss)
      }
      bindArrayBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ss, Qs, fs) {
        const Ts = ss.program,
          ws = this._gl.getUniformBlockIndex(Ts, Qs);
        this._gl.uniformBlockBinding(Ts, ws, fs)
      }
      bindIndexBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ss, Qs) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[Qs] !== ss) && (this._gl.bindBuffer(Qs, ss ? ss.underlyingResource : null), this._currentBoundBuffer[Qs] = ss)
      }
      updateArrayBuffer(ss) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ss)
      }
      _vertexAttribPointer(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = this._currentBufferPointers[Qs];
        if (!ls) return;
        let Fs = !1;
        ls.active ? (ls.buffer !== ss && (ls.buffer = ss, Fs = !0), ls.size !== fs && (ls.size = fs, Fs = !0), ls.type !== Ts && (ls.type = Ts, Fs = !0), ls.normalized !== ws && (ls.normalized = ws, Fs = !0), ls.stride !== Ds && (ls.stride = Ds, Fs = !0), ls.offset !== Ks && (ls.offset = Ks, Fs = !0)) : (Fs = !0, ls.active = !0, ls.index = Qs, ls.size = fs, ls.type = Ts, ls.normalized = ws, ls.stride = Ds, ls.offset = Ks, ls.buffer = ss), (Fs || this._vaoRecordInProgress) && (this.bindArrayBuffer(ss), Ts === this._gl.UNSIGNED_INT || Ts === this._gl.INT ? this._gl.vertexAttribIPointer(Qs, fs, Ts, Ds, Ks) : this._gl.vertexAttribPointer(Qs, fs, Ts, ws, Ds, Ks))
      }
      _bindIndexBufferWithCache(ss) {
        null != ss && this._cachedIndexBuffer !== ss && (this._cachedIndexBuffer = ss, this.bindIndexBuffer(ss), this._uintIndicesCurrentlySet = ss.is32Bits)
      }
      _bindVertexBuffersAttributes(ss, Qs, fs) {
        const Ts = Qs.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let ws = 0; ws < Ts.length; ws++) {
          const Ds = Qs.getAttributeLocation(ws);
          if (Ds >= 0) {
            const Qs = Ts[ws];
            let Ks = null;
            if (fs && (Ks = fs[Qs]), Ks || (Ks = ss[Qs]), !Ks) continue;
            this._gl.enableVertexAttribArray(Ds), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Ds] = !0);
            const ls = Ks.getBuffer();
            ls && (this._vertexAttribPointer(ls, Ds, Ks.getSize(), Ks.type, Ks.normalized, Ks.byteStride, Ks.byteOffset), Ks.getIsInstanced() && (this._gl.vertexAttribDivisor(Ds, Ks.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Ds), this._currentInstanceBuffers.push(ls))))
          }
        }
      }
      recordVertexArrayObject(ss, Qs, fs, Ts) {
        const ws = this._gl.createVertexArray();
        if (!ws) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(ws), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, fs, Ts), this.bindIndexBuffer(Qs), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), ws
      }
      bindVertexArrayObject(ss, Qs) {
        this._cachedVertexArrayObject !== ss && (this._cachedVertexArrayObject = ss, this._gl.bindVertexArray(ss), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Qs && Qs.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ss, Qs, fs, Ts, ws) {
        if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== ws) {
          this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = ws;
          const Qs = ws.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Ds = 0;
          for (let Ks = 0; Ks < Qs; Ks++)
            if (Ks < fs.length) {
              const Qs = ws.getAttributeLocation(Ks);
              Qs >= 0 && (this._gl.enableVertexAttribArray(Qs), this._vertexAttribArraysEnabled[Qs] = !0, this._vertexAttribPointer(ss, Qs, fs[Ks], this._gl.FLOAT, !1, Ts, Ds)), Ds += 4 * fs[Ks]
            }
        }
        this._bindIndexBufferWithCache(Qs)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ss, Qs, fs, Ts) {
        this._cachedVertexBuffers === ss && this._cachedEffectForVertexBuffers === fs || (this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = fs, this._bindVertexBuffersAttributes(ss, fs, Ts)), this._bindIndexBufferWithCache(Qs)
      }
      unbindInstanceAttributes() {
        let ss;
        for (let Qs = 0, fs = this._currentInstanceLocations.length; Qs < fs; Qs++) {
          const fs = this._currentInstanceBuffers[Qs];
          ss != fs && fs.references && (ss = fs, this.bindArrayBuffer(fs));
          const Ts = this._currentInstanceLocations[Qs];
          this._gl.vertexAttribDivisor(Ts, 0)
        }
        this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
      }
      releaseVertexArrayObject(ss) {
        this._gl.deleteVertexArray(ss)
      }
      _releaseBuffer(ss) {
        return ss.references--, 0 === ss.references && (this._deleteBuffer(ss), !0)
      }
      _deleteBuffer(ss) {
        this._gl.deleteBuffer(ss.underlyingResource)
      }
      updateAndBindInstancesBuffer(ss, Qs, fs) {
        if (this.bindArrayBuffer(ss), Qs && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Qs), void 0 !== fs[0].index) this.bindInstancesBuffer(ss, fs, !0);
        else
          for (let Ts = 0; Ts < 4; Ts++) {
            const Qs = fs[Ts];
            this._vertexAttribArraysEnabled[Qs] || (this._gl.enableVertexAttribArray(Qs), this._vertexAttribArraysEnabled[Qs] = !0), this._vertexAttribPointer(ss, Qs, 4, this._gl.FLOAT, !1, 64, 16 * Ts), this._gl.vertexAttribDivisor(Qs, 1), this._currentInstanceLocations.push(Qs), this._currentInstanceBuffers.push(ss)
          }
      }
      bindInstancesBuffer(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ss);
        let Ts = 0;
        if (fs)
          for (let ws = 0; ws < Qs.length; ws++) {
            Ts += 4 * Qs[ws].attributeSize
          }
        for (let ws = 0; ws < Qs.length; ws++) {
          const fs = Qs[ws];
          void 0 === fs.index && (fs.index = this._currentEffect.getAttributeLocationByName(fs.attributeName)), fs.index < 0 || (this._vertexAttribArraysEnabled[fs.index] || (this._gl.enableVertexAttribArray(fs.index), this._vertexAttribArraysEnabled[fs.index] = !0), this._vertexAttribPointer(ss, fs.index, fs.attributeSize, fs.attributeType || this._gl.FLOAT, fs.normalized || !1, Ts, fs.offset), this._gl.vertexAttribDivisor(fs.index, void 0 === fs.divisor ? 1 : fs.divisor), this._currentInstanceLocations.push(fs.index), this._currentInstanceBuffers.push(ss))
        }
      }
      disableInstanceAttributeByName(ss) {
        if (!this._currentEffect) return;
        const Qs = this._currentEffect.getAttributeLocationByName(ss);
        this.disableInstanceAttribute(Qs)
      }
      disableInstanceAttribute(ss) {
        let Qs, fs = !1;
        for (; - 1 !== (Qs = this._currentInstanceLocations.indexOf(ss));) this._currentInstanceLocations.splice(Qs, 1), this._currentInstanceBuffers.splice(Qs, 1), fs = !0;
        fs && (this._gl.vertexAttribDivisor(ss, 0), this.disableAttributeByIndex(ss))
      }
      disableAttributeByIndex(ss) {
        this._gl.disableVertexAttribArray(ss), this._vertexAttribArraysEnabled[ss] = !1, this._currentBufferPointers[ss].active = !1
      }
      draw(ss, Qs, fs, Ts) {
        this.drawElementsType(ss ? 0 : 1, Qs, fs, Ts)
      }
      drawPointClouds(ss, Qs, fs) {
        this.drawArraysType(2, ss, Qs, fs)
      }
      drawUnIndexed(ss, Qs, fs, Ts) {
        this.drawArraysType(ss ? 0 : 1, Qs, fs, Ts)
      }
      drawElementsType(ss, Qs, fs, Ts) {
        this.applyStates(), this._reportDrawCall();
        const ws = this._drawMode(ss),
          Ds = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Ks = this._uintIndicesCurrentlySet ? 4 : 2;
        Ts ? this._gl.drawElementsInstanced(ws, fs, Ds, Qs * Ks, Ts) : this._gl.drawElements(ws, fs, Ds, Qs * Ks)
      }
      drawArraysType(ss, Qs, fs, Ts) {
        this.applyStates(), this._reportDrawCall();
        const ws = this._drawMode(ss);
        Ts ? this._gl.drawArraysInstanced(ws, Qs, fs, Ts) : this._gl.drawArrays(ws, Qs, fs)
      }
      _drawMode(ss) {
        switch (ss) {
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
      _releaseEffect(ss) {
        this._compiledEffects[ss._key] && delete this._compiledEffects[ss._key];
        const Qs = ss.getPipelineContext();
        Qs && this._deletePipelineContext(Qs)
      }
      _deletePipelineContext(ss) {
        const Qs = ss;
        Qs && Qs.program && (Qs.program.__SPECTOR_rebuildProgram = null, (0, ys.m)(Qs), this._gl && (this._currentProgram === Qs.program && this._setProgram(null), this._gl.deleteProgram(Qs.program)))
      }
      _getGlobalDefines(ss) {
        return (0, Ms.h)(ss, this.isNDCHalfZRange, this.UDs, this.useExactSrgbConversions)
      }
      createEffect(ss, Qs, fs, Ds, Ks, ls, Fs, vs, Us) {
        let Hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          as = arguments.length > 10 ? arguments[10] : void 0;
        const Bs = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
          Os = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
          As = this._getGlobalDefines(),
          Ms = void 0 !== Qs.attributes;
        let ys = Ks ?? Qs.defines ?? "";
        As && (ys += As);
        const es = Bs + "+" + Os + "@" + ys;
        if (this._compiledEffects[es]) {
          const ss = this._compiledEffects[es];
          return Fs && ss.isReady() && Fs(ss), ss._refCount++, ss
        }
        this._gl && (0, ws.C)(this._gl);
        const ns = new Ts.c(ss, Qs, Ms ? this : fs, Ds, this, Ks, ls, Fs, vs, Us, es, Qs.shaderLanguage ?? Hs, Qs.extraInitializationsAsync ?? as);
        return this._compiledEffects[es] = ns, ns
      }
      _getShaderSource(ss) {
        return this._gl.getShaderSource(ss)
      }
      createRawShaderProgram(ss, Qs, fs, Ts) {
        let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ks = (0, ws.C)(this._gl);
        return Ks._contextWasLost = this._contextWasLost, Ks.validateShaderPrograms = this.validateShaderPrograms, (0, ws.w)(ss, Qs, fs, Ts || this._gl, Ds)
      }
      createShaderProgram(ss, Qs, fs, Ts, Ds) {
        let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const ls = (0, ws.C)(this._gl);
        return ls._contextWasLost = this._contextWasLost, ls.validateShaderPrograms = this.validateShaderPrograms, (0, ws.z)(ss, Qs, fs, Ts, Ds || this._gl, Ks)
      }
      inlineShaderCode(ss) {
        return ss
      }
      createPipelineContext(ss) {
        if (this._gl) {
          (0, ws.C)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const Qs = (0, ws.s)(this._gl, ss);
        return Qs.engine = this, Qs
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ss) {
        return (0, ws.j)(ss, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ss, Qs, fs, Ts, Ds, Ks, ls, Fs, vs, Us, Hs) {
        const as = (0, ws.C)(this._gl);
        return as._contextWasLost = this._contextWasLost, as.validateShaderPrograms = this.validateShaderPrograms, as._createShaderProgramInjection = this._createShaderProgram.bind(this), as.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), as.createShaderProgramInjection = this.createShaderProgram.bind(this), as.loadFileInjection = this._loadFile.bind(this), (0, ws.o)(ss, Qs, fs, Ts, Ds, Ks, ls, Fs, vs, Us, Hs)
      }
      _createShaderProgram(ss, Qs, fs, Ts) {
        let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, ws.d)(ss, Qs, fs, Ts, Ds)
      }
      _isRenderingStateCompiled(ss) {
        return !this._isDisposed && (0, ws.l)(ss, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ss, Qs) {
        (0, ws.h)(ss, Qs)
      }
      getUniforms(ss, Qs) {
        const fs = new Array,
          Ts = ss;
        for (let ws = 0; ws < Qs.length; ws++) fs.push(this._gl.getUniformLocation(Ts.program, Qs[ws]));
        return fs
      }
      getAttributes(ss, Qs) {
        const fs = [],
          Ts = ss;
        for (let Ds = 0; Ds < Qs.length; Ds++) try {
          fs.push(this._gl.getAttribLocation(Ts.program, Qs[Ds]))
        } catch (ws) {
          fs.push(-1)
        }
        return fs
      }
      enableEffect(ss) {
        (ss = null !== ss && (0, Ks.d)(ss) ? ss.effect : ss) && ss !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ss), this._currentEffect = ss, ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setInt(ss, Qs) {
        return !!ss && (this._gl.uniform1i(ss, Qs), !0)
      }
      setInt2(ss, Qs, fs) {
        return !!ss && (this._gl.uniform2i(ss, Qs, fs), !0)
      }
      setInt3(ss, Qs, fs, Ts) {
        return !!ss && (this._gl.uniform3i(ss, Qs, fs, Ts), !0)
      }
      setInt4(ss, Qs, fs, Ts, ws) {
        return !!ss && (this._gl.uniform4i(ss, Qs, fs, Ts, ws), !0)
      }
      setIntArray(ss, Qs) {
        return !!ss && (this._gl.uniform1iv(ss, Qs), !0)
      }
      setIntArray2(ss, Qs) {
        return !(!ss || Qs.length % 2 !== 0) && (this._gl.uniform2iv(ss, Qs), !0)
      }
      setIntArray3(ss, Qs) {
        return !(!ss || Qs.length % 3 !== 0) && (this._gl.uniform3iv(ss, Qs), !0)
      }
      setIntArray4(ss, Qs) {
        return !(!ss || Qs.length % 4 !== 0) && (this._gl.uniform4iv(ss, Qs), !0)
      }
      setUInt(ss, Qs) {
        return !!ss && (this._gl.uniform1ui(ss, Qs), !0)
      }
      setUInt2(ss, Qs, fs) {
        return !!ss && (this._gl.uniform2ui(ss, Qs, fs), !0)
      }
      setUInt3(ss, Qs, fs, Ts) {
        return !!ss && (this._gl.uniform3ui(ss, Qs, fs, Ts), !0)
      }
      setUInt4(ss, Qs, fs, Ts, ws) {
        return !!ss && (this._gl.uniform4ui(ss, Qs, fs, Ts, ws), !0)
      }
      setUIntArray(ss, Qs) {
        return !!ss && (this._gl.uniform1uiv(ss, Qs), !0)
      }
      setUIntArray2(ss, Qs) {
        return !(!ss || Qs.length % 2 !== 0) && (this._gl.uniform2uiv(ss, Qs), !0)
      }
      setUIntArray3(ss, Qs) {
        return !(!ss || Qs.length % 3 !== 0) && (this._gl.uniform3uiv(ss, Qs), !0)
      }
      setUIntArray4(ss, Qs) {
        return !(!ss || Qs.length % 4 !== 0) && (this._gl.uniform4uiv(ss, Qs), !0)
      }
      setArray(ss, Qs) {
        return !!ss && (!(Qs.length < 1) && (this._gl.uniform1fv(ss, Qs), !0))
      }
      setArray2(ss, Qs) {
        return !(!ss || Qs.length % 2 !== 0) && (this._gl.uniform2fv(ss, Qs), !0)
      }
      setArray3(ss, Qs) {
        return !(!ss || Qs.length % 3 !== 0) && (this._gl.uniform3fv(ss, Qs), !0)
      }
      setArray4(ss, Qs) {
        return !(!ss || Qs.length % 4 !== 0) && (this._gl.uniform4fv(ss, Qs), !0)
      }
      setMatrices(ss, Qs) {
        return !!ss && (this._gl.uniformMatrix4fv(ss, !1, Qs), !0)
      }
      setMatrix3x3(ss, Qs) {
        return !!ss && (this._gl.uniformMatrix3fv(ss, !1, Qs), !0)
      }
      setMatrix2x2(ss, Qs) {
        return !!ss && (this._gl.uniformMatrix2fv(ss, !1, Qs), !0)
      }
      setFloat(ss, Qs) {
        return !!ss && (this._gl.uniform1f(ss, Qs), !0)
      }
      setFloat2(ss, Qs, fs) {
        return !!ss && (this._gl.uniform2f(ss, Qs, fs), !0)
      }
      setFloat3(ss, Qs, fs, Ts) {
        return !!ss && (this._gl.uniform3f(ss, Qs, fs, Ts), !0)
      }
      setFloat4(ss, Qs, fs, Ts, ws) {
        return !!ss && (this._gl.uniform4f(ss, Qs, fs, Ts, ws), !0)
      }
      _applyColorWriteState() {
        if (this._colorWriteChanged) {
          this._colorWriteChanged = !1;
          const ss = this._colorWrite;
          this._gl.colorMask(ss, ss, ss, ss)
        }
      }
      applyStates() {
        this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._applyColorWriteState()
      }
      wipeCaches(ss) {
        this.preventCacheWipeBetweenFrames && !ss || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), ss && (this._currentProgram = null, this.resetTextureCache(), this._stencilStateComposer.reset(), this._depthCullingState.reset(), this._depthCullingState.depthFunc = this._gl.LEQUAL, this._alphaState.reset(), this._resetAlphaMode(), this._colorWrite = !0, this._colorWriteChanged = !0, this._unpackFlipYCached = null, this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), this._gl.pixelStorei(this._gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), this._mustWipeVertexAttributes = !0, this.unbindAllAttributes()), this._resetVertexBufferBinding(), this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null, this.bindIndexBuffer(null))
      }
      _getSamplingParameters(ss, Qs) {
        const fs = this._gl;
        let Ts = fs.NEAREST,
          ws = fs.NEAREST,
          Ds = !1;
        switch (ss) {
          case 11:
            Ts = fs.LINEAR, ws = Qs ? fs.LINEAR_MIPMAP_NEAREST : fs.LINEAR;
            break;
          case 3:
            Ts = fs.LINEAR, Ds = !0, ws = Qs ? fs.LINEAR_MIPMAP_LINEAR : fs.LINEAR;
            break;
          case 8:
            Ds = !0, Ts = fs.NEAREST, ws = Qs ? fs.NEAREST_MIPMAP_LINEAR : fs.NEAREST;
            break;
          case 4:
            Ts = fs.NEAREST, ws = Qs ? fs.NEAREST_MIPMAP_NEAREST : fs.NEAREST;
            break;
          case 5:
            Ts = fs.NEAREST, ws = Qs ? fs.LINEAR_MIPMAP_NEAREST : fs.LINEAR;
            break;
          case 6:
            Ds = !0, Ts = fs.NEAREST, ws = Qs ? fs.LINEAR_MIPMAP_LINEAR : fs.LINEAR;
            break;
          case 7:
            Ts = fs.NEAREST, ws = fs.LINEAR;
            break;
          case 1:
            Ts = fs.NEAREST, ws = fs.NEAREST;
            break;
          case 9:
            Ts = fs.LINEAR, ws = Qs ? fs.NEAREST_MIPMAP_NEAREST : fs.NEAREST;
            break;
          case 10:
            Ds = !0, Ts = fs.LINEAR, ws = Qs ? fs.NEAREST_MIPMAP_LINEAR : fs.NEAREST;
            break;
          case 2:
            Ts = fs.LINEAR, ws = fs.LINEAR;
            break;
          case 12:
            Ts = fs.LINEAR, ws = fs.NEAREST
        }
        return {
          min: ws,
          mag: Ts,
          hasMipMaps: Ds
        }
      }
      _createTexture() {
        const ss = this._gl.createTexture();
        if (!ss) throw new Error("Unable to create texture");
        return ss
      }
      _createHardwareTexture() {
        return new Os.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(ss, Qs) {
        let fs, Ts, ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ds = !1,
          Ks = 0,
          Fs = 3,
          vs = 5,
          Us = !1,
          Hs = 1,
          as = !1,
          Bs = 0,
          Os = !1;
        void 0 !== Qs && "object" === typeof Qs ? (fs = !!Qs.generateMipMaps, Ds = !!Qs.createMipMaps, Ks = void 0 === Qs.type ? 0 : Qs.type, Fs = void 0 === Qs.samplingMode ? 3 : Qs.samplingMode, vs = void 0 === Qs.format ? 5 : Qs.format, Us = void 0 !== Qs.useSRGBBuffer && Qs.useSRGBBuffer, Hs = Qs.samples ?? 1, Ts = Qs.label, as = !!Qs.createMSAATexture, Bs = Qs.comparisonFunction || 0, Os = !!Qs.isCube) : fs = !!Qs, Us && (Us = this._caps.supportSRGBBuffers && (this.DA > 1 || this.isWebGPU)), (1 !== Ks || this._caps.textureFloatLinearFiltering) && (2 !== Ks || this._caps.textureHalfFloatLinearFiltering) || (Fs = 1), 1 !== Ks || this._caps.textureFloat || (Ks = 0, ls.e.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Ms = (0, es.d)(vs),
          ys = (0, es.c)(vs),
          ns = this._gl,
          Ns = new As.c(this, ws),
          cs = ss.width || ss,
          Gs = ss.height || ss,
          Cs = ss.depth || 0,
          ks = ss.layers || 0,
          hs = this._getSamplingParameters(Fs, (fs || Ds) && !Ms),
          Zs = 0 !== ks ? ns.TEXTURE_2D_ARRAY : 0 !== Cs ? ns.TEXTURE_3D : Os ? ns.TEXTURE_CUBE_MAP : ns.TEXTURE_2D,
          Ls = Ms ? this._getInternalFormatFromDepthTextureFormat(vs, !0, ys) : this._getRGBABufferInternalSizedFormat(Ks, vs, Us),
          ds = Ms ? ys ? ns.DEPTH_STENCIL : ns.DEPTH_COMPONENT : this._getInternalFormat(vs),
          ts = Ms ? this._getWebGLTextureTypeFromDepthTextureFormat(vs) : this._getWebGLTextureType(Ks);
        if (this._bindTextureDirectly(Zs, Ns), 0 !== ks) Ns.is2DArray = !0, ns.texImage3D(Zs, 0, Ls, cs, Gs, ks, 0, ds, ts, null);
        else if (0 !== Cs) Ns.is3D = !0, ns.texImage3D(Zs, 0, Ls, cs, Gs, Cs, 0, ds, ts, null);
        else if (Os) {
          Ns.isCube = !0;
          for (let ss = 0; ss < 6; ss++) ns.texImage2D(ns.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, Ls, cs, Gs, 0, ds, ts, null)
        } else ns.texImage2D(Zs, 0, Ls, cs, Gs, 0, ds, ts, null);
        if (ns.texParameteri(Zs, ns.TEXTURE_MAG_FILTER, hs.mag), ns.texParameteri(Zs, ns.TEXTURE_MIN_FILTER, hs.min), ns.texParameteri(Zs, ns.TEXTURE_WRAP_S, ns.CLAMP_TO_EDGE), ns.texParameteri(Zs, ns.TEXTURE_WRAP_T, ns.CLAMP_TO_EDGE), Ms && this.DA > 1 && (0 === Bs ? (ns.texParameteri(Zs, ns.TEXTURE_COMPARE_FUNC, 515), ns.texParameteri(Zs, ns.TEXTURE_COMPARE_MODE, ns.NONE)) : (ns.texParameteri(Zs, ns.TEXTURE_COMPARE_FUNC, Bs), ns.texParameteri(Zs, ns.TEXTURE_COMPARE_MODE, ns.COMPARE_REF_TO_TEXTURE))), (fs || Ds) && this._gl.generateMipmap(Zs), this._bindTextureDirectly(Zs, null), Ns._useSRGBBuffer = Us, Ns.baseWidth = cs, Ns.baseHeight = Gs, Ns.width = cs, Ns.height = Gs, Ns.depth = ks || Cs, Ns.isReady = !0, Ns.samples = Hs, Ns.generateMipMaps = fs, Ns.samplingMode = Fs, Ns.type = Ks, Ns.format = vs, Ns.label = Ts, Ns.comparisonFunction = Bs, this._internalTexturesCache.push(Ns), as) {
          let ss;
          if (ss = (0, es.d)(Ns.format) ? this._setupFramebufferDepthAttachments((0, es.c)(Ns.format), 19 !== Ns.format, Ns.width, Ns.height, Hs, Ns.format, !0) : this._createRenderBuffer(Ns.width, Ns.height, Hs, -1, this._getRGBABufferInternalSizedFormat(Ns.type, Ns.format, Ns._useSRGBBuffer), -1), !ss) throw new Error("Unable to create render buffer");
          Ns._autoMSAAManagement = !0;
          let Qs = Ns._hardwareTexture;
          Qs || (Qs = Ns._hardwareTexture = this._createHardwareTexture()), Qs.addMSAARenderBuffer(ss)
        }
        return Ns
      }
      _getUseSRGBBuffer(ss, Qs) {
        return ss && this._caps.supportSRGBBuffers && (this.DA > 1 || Qs)
      }
      createTexture(ss, Qs, fs, Ts) {
        var ws = this;
        let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Fs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Hs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          as = arguments.length > 11 ? arguments[11] : void 0,
          Bs = arguments.length > 12 ? arguments[12] : void 0,
          Os = arguments.length > 13 ? arguments[13] : void 0,
          Ms = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ss, Qs, fs, Ts, Ds, Ks, ls, (function() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          return ws._prepareWebGLTexture(...Qs, Us)
        }), ((ss, Qs, fs, ws, Ds, Ks) => {
          const ls = this._gl,
            Fs = fs.width === ss && fs.height === Qs;
          Ds._creationFlags = Os ?? 0;
          const vs = this._getTexImageParametersForCreateTexture(Ds.format, Ds._useSRGBBuffer);
          if (Fs) return ls.texImage2D(ls.TEXTURE_2D, 0, vs.internalFormat, vs.format, vs.type, fs), !1;
          const Us = this._caps.maxTextureSize;
          if (fs.width > Us || fs.height > Us || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ss, this._workingCanvas.height = Qs, this._workingContext.drawImage(fs, 0, 0, fs.width, fs.height, 0, 0, ss, Qs), ls.texImage2D(ls.TEXTURE_2D, 0, vs.internalFormat, vs.format, vs.type, this._workingCanvas), Ds.width = ss, Ds.height = Qs, !1);
          {
            const ss = new As.c(this, 2);
            this._bindTextureDirectly(ls.TEXTURE_2D, ss, !0), ls.texImage2D(ls.TEXTURE_2D, 0, vs.internalFormat, vs.format, vs.type, fs), this._rescaleTexture(ss, Ds, Ts, vs.format, (() => {
              this._releaseTexture(ss), this._bindTextureDirectly(ls.TEXTURE_2D, Ds, !0), Ks()
            }))
          }
          return !0
        }), Fs, vs, Us, Hs, as, Bs, Ms)
      }
      _getTexImageParametersForCreateTexture(ss, Qs) {
        let fs, Ts;
        return 1 === this.DA ? (fs = this._getInternalFormat(ss, Qs), Ts = fs) : (fs = this._getInternalFormat(ss, !1), Ts = this._getRGBABufferInternalSizedFormat(0, ss, Qs)), {
          internalFormat: Ts,
          format: fs,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ss, Qs, fs, Ts, ws) {}
      _unpackFlipY(ss) {
        this._unpackFlipYCached !== ss && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ss ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ss))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ss) {
        return ss.isCube ? this._gl.TEXTURE_CUBE_MAP : ss.is3D ? this._gl.TEXTURE_3D : ss.is2DArray || ss.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this._getTextureTarget(Qs),
          ws = this._getSamplingParameters(ss, Qs.useMipMaps || fs);
        this._setTextureParameterInteger(Ts, this._gl.TEXTURE_MAG_FILTER, ws.mag, Qs), this._setTextureParameterInteger(Ts, this._gl.TEXTURE_MIN_FILTER, ws.min), fs && ws.hasMipMaps && (Qs.generateMipMaps = !0, this._gl.generateMipmap(Ts)), this._bindTextureDirectly(Ts, null), Qs.samplingMode = ss
      }
      updateTextureDimensions(ss, Qs, fs) {}
      updateTextureWrappingMode(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ws = this._getTextureTarget(ss);
        null !== Qs && (this._setTextureParameterInteger(ws, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Qs), ss), ss._cachedWrapU = Qs), null !== fs && (this._setTextureParameterInteger(ws, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(fs), ss), ss._cachedWrapV = fs), (ss.is2DArray || ss.is3D) && null !== Ts && (this._setTextureParameterInteger(ws, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Ts), ss), ss._cachedWrapR = Ts), this._bindTextureDirectly(ws, null)
      }
      _uploadCompressedDataToTextureDirectly(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const ls = this._gl;
        let Fs = ls.TEXTURE_2D;
        if (ss.isCube && (Fs = ls.TEXTURE_CUBE_MAP_POSITIVE_X + Ds), ss._useSRGBBuffer) switch (Qs) {
          case 37492:
          case 36196:
            this._caps.etc2 ? Qs = ls.COMPRESSED_SRGB8_ETC2 : ss._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? Qs = ls.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ss._useSRGBBuffer = !1;
            break;
          case 36492:
            Qs = ls.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            Qs = ls.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? Qs = ls.COMPRESSED_SRGB_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? Qs = ls.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? Qs = ls.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ss._useSRGBBuffer = !1;
            break;
          default:
            ss._useSRGBBuffer = !1
        }
        if (ss.generateMipMaps) {
          const Ds = ss._hardwareTexture;
          Ds.memoryAllocated || (ls.texStorage2D(ss.isCube ? ls.TEXTURE_CUBE_MAP : ls.TEXTURE_2D, Math.floor(Math.log2(Math.max(fs, Ts))) + 1, Qs, ss.width, ss.height), Ds.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Fs, Ks, 0, 0, fs, Ts, Qs, ws)
        } else this._gl.compressedTexImage2D(Fs, Ks, Qs, fs, Ts, 0, ws)
      }
      _uploadDataToTextureDirectly(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ks = this._gl,
          ls = this._getWebGLTextureType(ss.type),
          Fs = this._getInternalFormat(ss.format),
          vs = void 0 === ws ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(ws, ss._useSRGBBuffer);
        this._unpackFlipY(ss.invertY);
        let Us = Ks.TEXTURE_2D;
        ss.isCube && (Us = Ks.TEXTURE_CUBE_MAP_POSITIVE_X + fs);
        const Hs = Math.round(Math.log(ss.width) * Math.LOG2E),
          as = Math.round(Math.log(ss.height) * Math.LOG2E),
          Bs = Ds ? ss.width : Math.pow(2, Math.max(Hs - Ts, 0)),
          Os = Ds ? ss.height : Math.pow(2, Math.max(as - Ts, 0));
        Ks.texImage2D(Us, Ts, vs, Bs, Os, 0, Fs, ls, Qs)
      }
      updateTextureData(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vs = this._gl,
          Us = this._getWebGLTextureType(ss.type),
          Hs = this._getInternalFormat(ss.format);
        this._unpackFlipY(ss.invertY);
        let as = vs.TEXTURE_2D,
          Bs = vs.TEXTURE_2D;
        ss.isCube && (Bs = vs.TEXTURE_CUBE_MAP_POSITIVE_X + Ks, as = vs.TEXTURE_CUBE_MAP), this._bindTextureDirectly(as, ss, !0), vs.texSubImage2D(Bs, ls, fs, Ts, ws, Ds, Hs, Us, Qs), Fs && this._gl.generateMipmap(Bs), this._bindTextureDirectly(as, null)
      }
      _uploadArrayBufferViewToTexture(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ws = this._gl,
          Ds = ss.isCube ? ws.TEXTURE_CUBE_MAP : ws.TEXTURE_2D;
        this._bindTextureDirectly(Ds, ss, !0), this._uploadDataToTextureDirectly(ss, Qs, fs, Ts), this._bindTextureDirectly(Ds, null, !0)
      }
      _prepareWebGLTextureContinuation(ss, Qs, fs, Ts, ws) {
        const Ds = this._gl;
        if (!Ds) return;
        const Ks = this._getSamplingParameters(ws, !fs);
        Ds.texParameteri(Ds.TEXTURE_2D, Ds.TEXTURE_MAG_FILTER, Ks.mag), Ds.texParameteri(Ds.TEXTURE_2D, Ds.TEXTURE_MIN_FILTER, Ks.min), fs || Ts || Ds.generateMipmap(Ds.TEXTURE_2D), this._bindTextureDirectly(Ds.TEXTURE_2D, null), Qs && Qs.removePendingData(ss), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        const Us = this.getCaps().maxTextureSize,
          Hs = Math.min(Us, this.needPOTTextures ? (0, Bs.e)(Ts.width, Us) : Ts.width),
          as = Math.min(Us, this.needPOTTextures ? (0, Bs.e)(Ts.height, Us) : Ts.height),
          Os = this._gl;
        Os && (ss._hardwareTexture ? (this._bindTextureDirectly(Os.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === ws || !!ws), ss.baseWidth = Ts.width, ss.baseHeight = Ts.height, ss.width = Hs, ss.height = as, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format = -1 !== ss.format ? ss.format : vs ?? (".jpg" !== Qs || ss._useSRGBBuffer ? 5 : 4), ls(Hs, as, Ts, Qs, ss, (() => {
          this._prepareWebGLTextureContinuation(ss, fs, Ds, Ks, Fs)
        })) || this._prepareWebGLTextureContinuation(ss, fs, Ds, Ks, Fs)) : fs && fs.removePendingData(ss))
      }
      _getInternalFormatFromDepthTextureFormat(ss, Qs, fs) {
        const Ts = this._gl;
        if (!Qs) return Ts.STENCIL_INDEX8;
        let ws = fs ? Ts.DEPTH_STENCIL : Ts.DEPTH_COMPONENT;
        return this.DA > 1 ? 15 === ss ? ws = Ts.DEPTH_COMPONENT16 : 16 === ss ? ws = Ts.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? ws = fs ? Ts.DEPTH24_STENCIL8 : Ts.DEPTH_COMPONENT24 : 14 === ss ? ws = Ts.DEPTH_COMPONENT32F : 18 === ss && (ws = fs ? Ts.DEPTH32F_STENCIL8 : Ts.DEPTH_COMPONENT32F) : ws = Ts.DEPTH_COMPONENT16, ws
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ss) {
        const Qs = this._gl;
        let fs = Qs.UNSIGNED_INT;
        return 15 === ss ? fs = Qs.UNSIGNED_SHORT : 17 === ss || 13 === ss ? fs = Qs.UNSIGNED_INT_24_8 : 14 === ss ? fs = Qs.FLOAT : 18 === ss ? fs = Qs.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ss && (fs = Qs.UNSIGNED_BYTE), fs
      }
      _setupFramebufferDepthAttachments(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ls = this._gl;
        Ds = Ds ?? (ss ? 13 : 14);
        const Fs = this._getInternalFormatFromDepthTextureFormat(Ds, Qs, ss);
        return ss && Qs ? this._createRenderBuffer(fs, Ts, ws, ls.DEPTH_STENCIL, Fs, Ks ? -1 : ls.DEPTH_STENCIL_ATTACHMENT) : Qs ? this._createRenderBuffer(fs, Ts, ws, Fs, Fs, Ks ? -1 : ls.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(fs, Ts, ws, Fs, Fs, Ks ? -1 : ls.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const ls = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(ls, ss, Qs, fs, Ts, ws, Ds, Ks)
      }
      _updateRenderBuffer(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const Fs = this._gl;
        return Fs.bindRenderbuffer(Fs.RENDERBUFFER, ss), Ts > 1 && Fs.renderbufferStorageMultisample ? Fs.renderbufferStorageMultisample(Fs.RENDERBUFFER, Ts, Ds, Qs, fs) : Fs.renderbufferStorage(Fs.RENDERBUFFER, ws, Qs, fs), -1 !== Ks && Fs.framebufferRenderbuffer(Fs.FRAMEBUFFER, Ks, Fs.RENDERBUFFER, ss), ls && Fs.bindRenderbuffer(Fs.RENDERBUFFER, null), ss
      }
      _releaseTexture(ss) {
        this._deleteTexture(ss._hardwareTexture), this.unbindAllTextures();
        const Qs = this._internalTexturesCache.indexOf(ss); - 1 !== Qs && this._internalTexturesCache.splice(Qs, 1), ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._irradianceTexture && ss._irradianceTexture.dispose()
      }
      _deleteTexture(ss) {
        ss?.release()
      }
      _setProgram(ss) {
        this._currentProgram !== ss && ((0, ws.q)(ss, this._gl), this._currentProgram = ss)
      }
      bindSamplers(ss) {
        const Qs = ss.getPipelineContext();
        this._setProgram(Qs.program);
        const fs = ss.getSamplers();
        for (let Ts = 0; Ts < fs.length; Ts++) {
          const Qs = ss.getUniform(fs[Ts]);
          Qs && (this._boundUniforms[Ts] = Qs)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ws = !1;
        const Ds = Qs && Qs._associatedChannel > -1;
        fs && Ds && (this._activeChannel = Qs._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== Qs || Ts) {
          if (this._activateCurrentTexture(), Qs && Qs.isMultiview) throw ls.e.Error(["_bindTextureDirectly called with a multiview texture!", ss, Qs]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ss, Qs?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = Qs, Qs && (Qs._associatedChannel = this._activeChannel)
        } else fs && (ws = !0, this._activateCurrentTexture());
        return Ds && !fs && this._bindSamplerUniformToChannel(Qs._associatedChannel, this._activeChannel), ws
      }
      _bindTexture(ss, Qs, fs) {
        if (void 0 === ss) return;
        Qs && (Qs._associatedChannel = ss), this._activeChannel = ss;
        const Ts = Qs ? this._getTextureTarget(Qs) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(Ts, Qs)
      }
      unbindAllTextures() {
        for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.DA > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ss, Qs, fs, Ts) {
        void 0 !== ss && (Qs && (this._boundUniforms[ss] = Qs), this._setTexture(ss, fs))
      }
      _bindSamplerUniformToChannel(ss, Qs) {
        const fs = this._boundUniforms[ss];
        fs && fs._currentState !== Qs && (this._gl.uniform1i(fs, Qs), fs._currentState = Qs)
      }
      _getTextureWrapMode(ss) {
        switch (ss) {
          case 1:
            return this._gl.REPEAT;
          case 0:
            return this._gl.CLAMP_TO_EDGE;
          case 2:
            return this._gl.MIRRORED_REPEAT
        }
        return this._gl.REPEAT
      }
      _setTexture(ss, Qs) {
        let fs, Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Qs) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.DA > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (Qs.video) {
          this._activeChannel = ss;
          const fs = Qs.getInternalTexture();
          fs && (fs._associatedChannel = ss), Qs.update()
        } else if (4 === Qs.delayLoadState) return Qs.delayLoad(), !1;
        fs = ws ? Qs.depthStencilTexture : Qs.isReady() ? Qs.getInternalTexture() : Qs.isCube ? this.emptyCubeTexture : Qs.is3D ? this.emptyTexture3D : Qs.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !Ts && fs && (fs._associatedChannel = ss);
        let Ds = !0;
        this._boundTexturesCache[ss] === fs && (Ts || this._bindSamplerUniformToChannel(fs._associatedChannel, ss), Ds = !1), this._activeChannel = ss;
        const Ks = this._getTextureTarget(fs);
        if (Ds && this._bindTextureDirectly(Ks, fs, Ts), fs && !fs.isMultiview) {
          if (fs.isCube && fs._cachedCoordinatesMode !== Qs.coordinatesMode) {
            fs._cachedCoordinatesMode = Qs.coordinatesMode;
            const ss = 3 !== Qs.coordinatesMode && 5 !== Qs.coordinatesMode ? 1 : 0;
            Qs.wrapU = ss, Qs.wrapV = ss
          }
          fs._cachedWrapU !== Qs.wrapU && (fs._cachedWrapU = Qs.wrapU, this._setTextureParameterInteger(Ks, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(Qs.wrapU), fs)), fs._cachedWrapV !== Qs.wrapV && (fs._cachedWrapV = Qs.wrapV, this._setTextureParameterInteger(Ks, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(Qs.wrapV), fs)), fs.is3D && fs._cachedWrapR !== Qs.wrapR && (fs._cachedWrapR = Qs.wrapR, this._setTextureParameterInteger(Ks, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(Qs.wrapR), fs)), this._setAnisotropicLevel(Ks, fs, Qs.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ss, Qs, fs, Ts) {
        if (void 0 !== ss && Qs) {
          this._textureUnits && this._textureUnits.length === fs.length || (this._textureUnits = new Int32Array(fs.length));
          for (let Qs = 0; Qs < fs.length; Qs++) {
            const Ts = fs[Qs].getInternalTexture();
            Ts ? (this._textureUnits[Qs] = ss + Qs, Ts._associatedChannel = ss + Qs) : this._textureUnits[Qs] = -1
          }
          this._gl.uniform1iv(Qs, this._textureUnits);
          for (let ss = 0; ss < fs.length; ss++) this._setTexture(this._textureUnits[ss], fs[ss], !0)
        }
      }
      _setAnisotropicLevel(ss, Qs, fs) {
        const Ts = this._caps.textureAnisotropicFilterExtension;
        11 !== Qs.samplingMode && 3 !== Qs.samplingMode && 2 !== Qs.samplingMode && (fs = 1), Ts && Qs._cachedAnisotropicFilteringLevel !== fs && (this._setTextureParameterFloat(ss, Ts.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(fs, this._caps.maxAnisotropy), Qs), Qs._cachedAnisotropicFilteringLevel = fs)
      }
      _setTextureParameterFloat(ss, Qs, fs, Ts) {
        this._bindTextureDirectly(ss, Ts, !0, !0), this._gl.texParameterf(ss, Qs, fs)
      }
      _setTextureParameterInteger(ss, Qs, fs, Ts) {
        Ts && this._bindTextureDirectly(ss, Ts, !0, !0), this._gl.texParameteri(ss, Qs, fs)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ss = 0; ss < this._caps.maxVertexAttribs; ss++) this.disableAttributeByIndex(ss)
        } else
          for (let ss = 0, Qs = this._vertexAttribArraysEnabled.length; ss < Qs; ss++) ss >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ss] || this.disableAttributeByIndex(ss)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, Fs.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, ws.A)(this._gl)
      }
      attachContextLostEvent(ss) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextlost", ss, !1)
      }
      attachContextRestoredEvent(ss) {
        this._renderingCanvas && this._renderingCanvas.addEventListener("webglcontextrestored", ss, !1)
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
      _canRenderToFramebuffer(ss) {
        const Qs = this._gl;
        for (; Qs.getError() !== Qs.NO_ERROR;);
        let fs = !0;
        const Ts = Qs.createTexture();
        Qs.bindTexture(Qs.TEXTURE_2D, Ts), Qs.texImage2D(Qs.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ss), 1, 1, 0, Qs.RGBA, this._getWebGLTextureType(ss), null), Qs.texParameteri(Qs.TEXTURE_2D, Qs.TEXTURE_MIN_FILTER, Qs.NEAREST), Qs.texParameteri(Qs.TEXTURE_2D, Qs.TEXTURE_MAG_FILTER, Qs.NEAREST);
        const ws = Qs.createFramebuffer();
        Qs.bindFramebuffer(Qs.FRAMEBUFFER, ws), Qs.framebufferTexture2D(Qs.FRAMEBUFFER, Qs.COLOR_ATTACHMENT0, Qs.TEXTURE_2D, Ts, 0);
        const Ds = Qs.checkFramebufferStatus(Qs.FRAMEBUFFER);
        if (fs = fs && Ds === Qs.FRAMEBUFFER_COMPLETE, fs = fs && Qs.getError() === Qs.NO_ERROR, fs && (Qs.clear(Qs.COLOR_BUFFER_BIT), fs = fs && Qs.getError() === Qs.NO_ERROR), fs) {
          Qs.bindFramebuffer(Qs.FRAMEBUFFER, null);
          const ss = Qs.RGBA,
            Ts = Qs.UNSIGNED_BYTE,
            ws = new Uint8Array(4);
          Qs.readPixels(0, 0, 1, 1, ss, Ts, ws), fs = fs && Qs.getError() === Qs.NO_ERROR
        }
        for (Qs.deleteTexture(Ts), Qs.deleteFramebuffer(ws), Qs.bindFramebuffer(Qs.FRAMEBUFFER, null); !fs && Qs.getError() !== Qs.NO_ERROR;);
        return fs
      }
      _getWebGLTextureType(ss) {
        if (1 === this._webGLVersion) {
          switch (ss) {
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
        switch (ss) {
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
      _getInternalFormat(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = Qs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ss) {
          case 0:
            fs = this._gl.ALPHA;
            break;
          case 1:
            fs = this._gl.LUMINANCE;
            break;
          case 2:
            fs = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            fs = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            fs = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            fs = Qs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            fs = Qs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ss) {
          case 8:
            fs = this._gl.RED_INTEGER;
            break;
          case 9:
            fs = this._gl.RG_INTEGER;
            break;
          case 10:
            fs = this._gl.RGB_INTEGER;
            break;
          case 11:
            fs = this._gl.RGBA_INTEGER
        }
        return fs
      }
      _getRGBABufferInternalSizedFormat(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== Qs) switch (Qs) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return fs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ss) {
          case 3:
            switch (Qs) {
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
            switch (Qs) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return fs ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return fs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (Qs) {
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
            switch (Qs) {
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
            switch (Qs) {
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
            switch (Qs) {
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
            switch (Qs) {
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
            switch (Qs) {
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
            switch (Qs) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return fs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const Fs = ws ? 4 : 3,
          vs = ws ? this._gl.RGBA : this._gl.RGB,
          Us = fs * Ts * Fs;
        if (Ks) {
          if (Ks.length < Us) return ls.e.Error(`Data buffer is too small to store the read pixels (${Ks.length} should be more than ${Us})`), Promise.resolve(Ks)
        } else Ks = new Uint8Array(Us);
        return Ds && this.flushFramebuffer(), this._gl.readPixels(ss, Qs, fs, Ts, vs, this._gl.UNSIGNED_BYTE, Ks), Promise.resolve(Ks)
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
          const ss = Ds.c._CreateCanvas(1, 1),
            Qs = ss.getContext("webgl") || ss.getContext("experimental-webgl");
          this._IsSupported = null != Qs && !!globalThis.WebGLRenderingContext
        } catch (ss) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ss = Ds.c._CreateCanvas(1, 1),
            Qs = ss.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ss.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !Qs
        } catch (ss) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    cs._TempClearColorUint32 = new Uint32Array(4), cs._TempClearColorInt32 = new Int32Array(4), cs._TempClearColorFloat32 = new Float32Array(4), cs.ExceptionList = [{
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
    }], cs._ConcatenateShader = Ms.d, cs._IsSupported = null, cs._HasMajorPerformanceCaveat = null
  },
  42575: (ss, Qs, fs) => {
    var Ts;
    fs.d(Qs, {
        c: () => ws
      }),
      function(ss) {
        ss[ss.PointerMove = 0] = "PointerMove", ss[ss.PointerDown = 1] = "PointerDown", ss[ss.PointerUp = 2] = "PointerUp"
      }(Ts || (Ts = {}));
    class ws {}
    ws.DOM_DELTA_PIXEL = 0, ws.DOM_DELTA_LINE = 1, ws.DOM_DELTA_PAGE = 2
  },
  42573: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      d: () => Ds,
      g: () => ws
    });
    class Ts {}
    Ts.KEYDOWN = 1, Ts.KEYUP = 2;
    class ws {
      constructor(ss, Qs) {
        this.type = ss, this.event = Qs
      }
    }
    class Ds extends ws {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ss) {
        this.skipOnKeyboardObservable = ss
      }
      constructor(ss, Qs) {
        super(ss, Qs), this.type = ss, this.event = Qs, this.skipOnKeyboardObservable = !1
      }
    }
  },
  42568: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      c: () => Ks,
      d: () => ls
    });
    var Ts = fs(39049);
    class ws {}
    ws.POINTERDOWN = 1, ws.POINTERUP = 2, ws.POINTERMOVE = 4, ws.POINTERWHEEL = 8, ws.POINTERPICK = 16, ws.POINTERTAP = 32, ws.POINTERDOUBLETAP = 64;
    class Ds {
      constructor(ss, Qs) {
        this.type = ss, this.event = Qs
      }
    }
    class Ks extends Ds {
      constructor(ss, Qs, fs, ws) {
        super(ss, Qs), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new Ts.k(fs, ws)
      }
    }
    class ls extends Ds {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ss, Qs), this._pickInfo = fs, this._inputManager = Ts
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  42582: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {
      static CompareLightsPriority(ss, Qs) {
        return ss.shadowEnabled !== Qs.shadowEnabled ? (Qs.shadowEnabled ? 1 : 0) - (ss.shadowEnabled ? 1 : 0) : Qs.renderPriority - ss.renderPriority
      }
    }
    Ts.FALLOFF_DEFAULT = 0, Ts.FALLOFF_PHYSICAL = 1, Ts.FALLOFF_GLTF = 2, Ts.FALLOFF_STANDARD = 3, Ts.LIGHTMAP_DEFAULT = 0, Ts.LIGHTMAP_SPECULAR = 1, Ts.LIGHTMAP_SHADOWSONLY = 2, Ts.INTENSITYMODE_AUTOMATIC = 0, Ts.INTENSITYMODE_LUMINOUSPOWER = 1, Ts.INTENSITYMODE_LUMINOUSINTENSITY = 2, Ts.INTENSITYMODE_ILLUMINANCE = 3, Ts.INTENSITYMODE_LUMINANCE = 4, Ts.LIGHTTYPEID_POINTLIGHT = 0, Ts.LIGHTTYPEID_DIRECTIONALLIGHT = 1, Ts.LIGHTTYPEID_SPOTLIGHT = 2, Ts.LIGHTTYPEID_HEMISPHERICLIGHT = 3, Ts.LIGHTTYPEID_RECT_AREALIGHT = 4, Ts.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  42234: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts, ws = fs(39081),
      Ds = fs(42238);
    ! function(ss) {
      ss[ss.Unknown = 0] = "Unknown", ss[ss.Url = 1] = "Url", ss[ss.Temp = 2] = "Temp", ss[ss.Raw = 3] = "Raw", ss[ss.Dynamic = 4] = "Dynamic", ss[ss.RenderTarget = 5] = "RenderTarget", ss[ss.MultiRenderTarget = 6] = "MultiRenderTarget", ss[ss.Cube = 7] = "Cube", ss[ss.CubeRaw = 8] = "CubeRaw", ss[ss.CubePrefiltered = 9] = "CubePrefiltered", ss[ss.Raw3D = 10] = "Raw3D", ss[ss.Raw2DArray = 11] = "Raw2DArray", ss[ss.DepthStencil = 12] = "DepthStencil", ss[ss.CubeRawRGBD = 13] = "CubeRawRGBD", ss[ss.Depth = 14] = "Depth", ss[ss.External = 15] = "External"
    }(Ts || (Ts = {}));
    class Ks extends Ds.b {
      get useMipMaps() {
        return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
      }
      set useMipMaps(ss) {
        this._useMipMaps = ss
      }
      get uniqueId() {
        return this._uniqueId
      }
      _setUniqueId(ss) {
        this._uniqueId = ss
      }
      tO() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new ws.e, this.onErrorObservable = new ws.e, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ss, this._source = Qs, this._uniqueId = Ks._Counter++, fs || (this._hardwareTexture = ss._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ss, Qs, fs), this.width = ss, this.height = Qs, this.depth = fs, this.baseWidth = ss, this.baseHeight = Qs, this.baseDepth = fs, this._size = ss * Qs * fs
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ss = this.onRebuildCallback(this),
            Qs = Qs => {
              Qs._swapAndDie(this, !1), this.isReady = ss.isReady
            };
          return void(ss.isAsync ? ss.proxy.then(Qs) : Qs(ss.proxy))
        }
        let ss;
        switch (this.source) {
          case 2:
          case 12:
          case 14:
          case 15:
            break;
          case 1:
            return void(ss = this._engine.createTexture(this._originalUrl ?? this.url, !this.generateMipMaps, this.invertY, null, this.samplingMode, (ss => {
              ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this._buffer, void 0, this.format, this._extension, void 0, void 0, void 0, this._useSRGBBuffer));
          case 3:
            if (ss = this._engine.createRawTexture(this._bufferView, this.baseWidth, this.baseHeight, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this._useSRGBBuffer, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const Qs = this._bufferViewArray[ss];
                Qs && this._engine.updateRawTexture(this, Qs, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ss)
              }
            this.isReady = !0;
            break;
          case 10:
            ss = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ss = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const Qs = this._bufferViewArray[ss];
                Qs && this._engine.updateRawTexture2DArray(this, Qs, this.format, this.invertY, this._compression, this.type, ss)
              }
            this.isReady = !0;
            break;
          case 4:
            ss = this._engine.createDynamicTexture(this.baseWidth, this.baseHeight, this.generateMipMaps, this.samplingMode), ss._swapAndDie(this, !1), this._dynamicTextureSource && this._engine.updateDynamicTexture(this, this._dynamicTextureSource, this.invertY, this._premulAlpha, this.format, !0);
            break;
          case 7:
            return void(ss = this._engine.createCubeTexture(this.url, null, this._files, !this.generateMipMaps, (() => {
              ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, !1, 0, 0, null, void 0, this._useSRGBBuffer, ArrayBuffer.isView(this._buffer) ? this._buffer : null));
          case 8:
            ss = this._engine.createRawCubeTexture(this._bufferViewArray, this.width, this._originalFormat ?? this.format, this.type, this.generateMipMaps, this.invertY, this.samplingMode, this._compression), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 13:
            return;
          case 9:
            return ss = this._engine.createPrefilteredCubeTexture(this.url, null, this._lodGenerationScale, this._lodGenerationOffset, (ss => {
              ss && ss._swapAndDie(this, !1), this.isReady = !0
            }), null, this.format, this._extension, void 0, ArrayBuffer.isView(this._buffer) ? this._buffer : null), void(ss._sphericalPolynomial = this._sphericalPolynomial)
        }
      }
      _swapAndDie(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ss._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ss._hardwareTexture = this._hardwareTexture, ss._setUniqueId(Ks._Counter++), Qs && (ss._isRGBD = this._isRGBD), this._lodTextureHigh && (ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ss._irradianceTexture && ss._irradianceTexture.dispose(), ss._irradianceTexture = this._irradianceTexture);
        const fs = this._engine.getLoadedTexturesCache();
        let Ts = fs.indexOf(this); - 1 !== Ts && fs.splice(Ts, 1), Ts = fs.indexOf(ss), -1 === Ts && fs.push(ss)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Ks._Counter = 0
  },
  42341: (ss, Qs, fs) => {
    function Ts(ss) {
      return 13 === ss || 14 === ss || 15 === ss || 16 === ss || 17 === ss || 18 === ss || 19 === ss
    }

    function ws(ss) {
      return 8 === ss || 9 === ss || 10 === ss || 11 === ss
    }

    function Ds(ss) {
      return 0 === ss || 5 === ss || 7 === ss || 11 === ss
    }

    function Ks(ss) {
      return 13 === ss || 17 === ss || 18 === ss || 19 === ss
    }
    fs.d(Qs, {
      c: () => Ks,
      d: () => Ts,
      f: () => ws,
      i: () => Ds
    })
  },
  42238: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {
      get wrapU() {
        return this._cachedWrapU
      }
      set wrapU(ss) {
        this._cachedWrapU = ss
      }
      get wrapV() {
        return this._cachedWrapV
      }
      set wrapV(ss) {
        this._cachedWrapV = ss
      }
      get wrapR() {
        return this._cachedWrapR
      }
      set wrapR(ss) {
        this._cachedWrapR = ss
      }
      get anisotropicFilteringLevel() {
        return this._cachedAnisotropicFilteringLevel
      }
      set anisotropicFilteringLevel(ss) {
        this._cachedAnisotropicFilteringLevel = ss
      }
      get comparisonFunction() {
        return this._comparisonFunction
      }
      set comparisonFunction(ss) {
        this._comparisonFunction = ss
      }
      get useMipMaps() {
        return this._useMipMaps
      }
      set useMipMaps(ss) {
        this._useMipMaps = ss
      }
      constructor() {
        this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
      }
      setParameters() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ss, this._cachedWrapV = Qs, this._cachedWrapR = fs, this._cachedAnisotropicFilteringLevel = Ts, this.samplingMode = ws, this._comparisonFunction = Ds, this
      }
      compareSampler(ss) {
        return this._cachedWrapU === ss._cachedWrapU && this._cachedWrapV === ss._cachedWrapV && this._cachedWrapR === ss._cachedWrapR && this._cachedAnisotropicFilteringLevel === ss._cachedAnisotropicFilteringLevel && this.samplingMode === ss.samplingMode && this._comparisonFunction === ss._comparisonFunction && this._useMipMaps === ss._useMipMaps
      }
    }
  },
  42511: (ss, Qs, fs) => {
    function Ts(ss) {
      ss.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  42313: (ss, Qs, fs) => {
    function Ts(ss) {
      return void 0 === ss.getPipelineContext
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  42714: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42290);
    class ws {
      static GetEffect(ss) {
        return void 0 === ss.getPipelineContext ? ss.effect : ss
      }
      constructor(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ss.createDrawContext(), Qs && (this.materialContext = ss.createMaterialContext())
      }
      setEffect(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        fs || this.effect === ss || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ss, void 0 !== Qs && (this.defines = Qs), fs && this.drawContext?.reset()
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const Qs = this.effect;
          ss ? Qs.dispose() : Ts.c.SetImmediate((() => {
            Qs.tO().onEndFrameObservable.addOnce((() => {
              Qs.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  42268: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs,
      f: () => Bs,
      i: () => vs,
      m: () => Us
    });
    var Ts = fs(42271),
      ws = fs(42274),
      Ds = fs(42261),
      Ks = fs(40759),
      ls = fs(42287),
      Fs = fs(42277);

    function vs(ss, Qs) {
      return (0, ws.C)(Qs).cachedPipelines[ss]
    }

    function Us(ss) {
      const Qs = ss._name,
        fs = ss.context;
      if (Qs && fs) {
        const ss = (0, ws.C)(fs),
          Ts = ss.cachedPipelines[Qs];
        Ts?.dispose(), delete ss.cachedPipelines[Qs]
      }
    }

    function Hs(ss, Qs, fs, ws, Ds, Ks, Fs) {
      let vs, Us;
      const Hs = (0, Ts.k)() ? Ks?.getHostDocument() : null;
      vs = "string" === typeof Qs ? Qs : "string" === typeof Qs.vertexSource ? "source:" + Qs.vertexSource : "string" === typeof Qs.vertexElement ? Hs?.getElementById(Qs.vertexElement) || Qs.vertexElement : Qs.vertex || Qs, Us = "string" === typeof Qs ? Qs : "string" === typeof Qs.fragmentSource ? "source:" + Qs.fragmentSource : "string" === typeof Qs.fragmentElement ? Hs?.getElementById(Qs.fragmentElement) || Qs.fragmentElement : Qs.fragment || Qs;
      const Bs = [void 0, void 0],
        Os = () => {
          if (Bs[0] && Bs[1]) {
            const [Ts, vs] = Bs;
            (0, ls.g)(ss), (0, ls.n)(Ts, ss, ((Ts, Us) => {
              Fs && (Fs._vertexSourceCodeBeforeMigration = Us), fs && (Ts = fs("vertex", Ts)), ss.isFragment = !0, (0, ls.n)(vs, ss, ((Ks, vs) => {
                Fs && (Fs._fragmentSourceCodeBeforeMigration = vs), fs && (Ks = fs("fragment", Ks));
                const Us = (0, ls.d)(Ts, Ks, ss);
                ss = null;
                const Hs = function(ss, Qs, fs, Ts) {
                  if (fs) {
                    return {
                      vertexSourceCode: (1 === Ts ? "//" : "") + "#define SHADER_NAME vertex:" + (fs.vertexElement || fs.vertex || fs.spectorName || fs) + "\n" + ss,
                      fragmentSourceCode: (1 === Ts ? "//" : "") + "#define SHADER_NAME fragment:" + (fs.fragmentElement || fs.fragment || fs.spectorName || fs) + "\n" + Qs
                    }
                  }
                  return {
                    vertexSourceCode: ss,
                    fragmentSourceCode: Qs
                  }
                }(Us.vertexCode, Us.fragmentCode, Qs, Ds);
                ws?.(Hs.vertexSourceCode, Hs.fragmentSourceCode)
              }), Ks)
            }), Ks)
          }
        };
      as(vs, "Vertex", "", (ss => {
        Fs && (Fs._rawVertexSourceCode = ss), Bs[0] = ss, Os()
      }), Ds), as(Us, "Fragment", "Pixel", (ss => {
        Fs && (Fs._rawFragmentSourceCode = ss), Bs[1] = ss, Os()
      }), Ds)
    }

    function as(ss, Qs, fs, ws, Ks, ls) {
      if ("undefined" !== typeof HTMLElement && ss instanceof HTMLElement) {
        return void ws((0, Ts.d)(ss))
      }
      if ("source:" === ss.substring(0, 7)) return void ws(ss.substring(7));
      if ("base64:" === ss.substring(0, 7)) {
        return void ws(window.atob(ss.substring(7)))
      }
      const vs = Ds.d.GetShadersStore(Ks);
      if (vs[ss + Qs + "Shader"]) return void ws(vs[ss + Qs + "Shader"]);
      if (fs && vs[ss + fs + "Shader"]) return void ws(vs[ss + fs + "Shader"]);
      let Us;
      if (Us = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : Ds.d.GetShadersRepository(Ks) + ss, !(ls = ls || Fs.i)) throw new Error("loadFileInjection is not defined");
      ls(Us + "." + Qs.toLowerCase() + ".fx", ws)
    }
    const Bs = (ss, Qs, fs, Ts) => {
      try {
        const Ds = ss.context ? (0, ws.C)(ss.context) : null;
        Ds && (Ds.disableParallelShaderCompile = ss.disableParallelCompilation);
        const Ks = ss.existingPipelineContext || Qs(ss.shaderProcessingContext);
        return Ks._name = ss.name, ss.name && Ds && (Ds.cachedPipelines[ss.name] = Ks), fs(Ks, ss.vertex, ss.fragment, !!ss.createAsRaw, "", "", ss.rebuildRebind, ss.defines, ss.transformFeedbackVaryings, "", (() => {
          Ts(Ks, (() => {
            ss.onRenderingStateCompiled?.(Ks)
          }))
        })), Ks
      } catch (Ds) {
        throw Ks.e.Error("Error compiling effect"), Ds
      }
    }
  },
  42252: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs
    });
    var Ts = fs(39081),
      ws = fs(40759),
      Ds = fs(42261),
      Ks = fs(42268),
      ls = fs(42290);
    class Fs {
      static get ShadersRepository() {
        return Ds.d.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Ds.d.ShadersRepository = ss
      }
      get bZ() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new Ts.e), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ds = arguments.length > 4 ? arguments[4] : void 0,
          ls = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          vs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Us = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          as = arguments.length > 9 ? arguments[9] : void 0,
          Bs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Os = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          As = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new Ts.e, this.onErrorObservable = new Ts.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ss, this._key = Bs;
        const Ms = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let ys;
        if (Qs.attributes) {
          const ss = Qs;
          if (this._engine = fs, this._attributesNames = ss.attributes, this._uniformsNames = ss.uniformsNames.concat(ss.samplers), this._samplerList = ss.samplers.slice(), this.defines = ss.defines, this.onError = ss.onError, this.onCompiled = ss.onCompiled, this._fallbacks = ss.fallbacks, this._indexParameters = ss.indexParameters, this._transformFeedbackVaryings = ss.transformFeedbackVaryings || null, this._multiTarget = !!ss.multiTarget, this._shaderLanguage = ss.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ss.disableParallelShaderCompilation, ss.uniformBuffersNames) {
            this._uniformBuffersNamesList = ss.uniformBuffersNames.slice();
            for (let Qs = 0; Qs < ss.uniformBuffersNames.length; Qs++) this._uniformBuffersNames[ss.uniformBuffersNames[Qs]] = Qs
          }
          this._processFinalCode = ss.processFinalCode ?? null, this._processCodeAfterIncludes = ss.processCodeAfterIncludes ?? void 0, As = ss.extraInitializationsAsync, ys = ss.existingPipelineContext
        } else this._engine = Ds, this.defines = null == ls ? "" : ls, this._uniformsNames = fs.concat(ws), this._samplerList = ws ? ws.slice() : [], this._attributesNames = Qs, this._uniformBuffersNamesList = [], this._shaderLanguage = Os, this.onError = Hs, this.onCompiled = Us, this._indexParameters = as, this._fallbacks = vs;
        "WEBGL2" === this._engine.shaderPlatformName && (ys = (0, Ks.i)(Ms, this._engine._gl) ?? ys), this._attributeLocationByName = {}, this.uniqueId = Fs._UniqueIdSeed++, ys ? (this._pipelineContext = ys, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, As).catch((ss => {
          const Qs = ss?.message ?? String(ss),
            fs = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${Qs}`);
          ss && "string" === typeof ss.stack && (fs.stack = `${fs.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(fs)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.bZ || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        Ts && await Ts(), this._processingContext = fs || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const ws = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ss ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Ds.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Ds.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          UDs: this._engine.UDs,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Ks.b)(ws, this.name, this._processFinalCode, ((ss, fs) => {
          this._vertexSourceCode = ss, this._fragmentSourceCode = fs, this._prepareEffect(Qs)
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
        return !!this._engine.bZ || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      tO() {
        return this._engine
      }
      getPipelineContext() {
        return this._pipelineContext
      }
      getAttributesNames() {
        return this._attributesNames
      }
      getAttributeLocation(ss) {
        return this._attributes[ss]
      }
      getAttributeLocationByName(ss) {
        return this._attributeLocationByName[ss]
      }
      getAttributesCount() {
        return this._attributes.length
      }
      getUniformIndex(ss) {
        return this._uniformsNames.indexOf(ss)
      }
      getUniform(ss) {
        return this._uniforms[ss]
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
        return await new Promise((ss => {
          this.executeWhenCompiled(ss)
        }))
      }
      executeWhenCompiled(ss) {
        this.isReady() ? ss(this) : (this.onCompileObservable.add((Qs => {
          ss(Qs)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ss) {
        (0, ls.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (Qs => {
          this._processCompilationErrors(Qs, ss)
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
            UDs: this._engine.UDs,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ss, Qs, fs, Ts) {
        this._isReady = !1, this._vertexSourceCodeOverride = ss, this._fragmentSourceCodeOverride = Qs, this.onError = (ss, Qs) => {
          Ts && Ts(Qs)
        }, this.onCompiled = () => {
          const ss = this.tO().scenes;
          if (ss)
            for (let Qs = 0; Qs < ss.length; Qs++) ss[Qs].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(fs)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ss) {
        if (this._pipelineContext = ss, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let Qs = 0; Qs < this._attributesNames.length; Qs++) {
            const ss = this._attributesNames[Qs];
            this._attributeLocationByName[ss] = this._attributes[Qs]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), Fs.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = this._pipelineContext;
        this._isReady = !1;
        try {
          const fs = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            Ts = fs ? null : this.defines,
            ws = fs ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Ds = fs ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            ls = this._engine;
          this._pipelineContext = (0, Ks.f)({
            existingPipelineContext: ss ? Qs : null,
            vertex: ws,
            fragment: Ds,
            context: "WEBGL2" === ls.shaderPlatformName || "WEBGL1" === ls.shaderPlatformName ? ls._gl : void 0,
            rebuildRebind: (ss, Qs, fs, Ts) => this._rebuildProgram(ss, Qs, fs, Ts),
            defines: Ts,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: fs,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: fs => {
              Qs && !ss && this._engine._deletePipelineContext(Qs), fs && this._onRenderingStateCompiled(fs)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(Qs)
        } catch (fs) {
          this._processCompilationErrors(fs, Qs)
        }
      }
      _getShaderCodeAndErrorLine(ss, Qs, fs) {
        const Ts = fs ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let ws = null;
        if (Qs && ss) {
          const Ds = Qs.match(Ts);
          if (Ds && 2 === Ds.length) {
            const Qs = parseInt(Ds[1]),
              Ts = ss.split("\n", -1);
            Ts.length >= Qs && (ws = `Offending line [${Qs}] in ${fs?"fragment":"vertex"} code: ${Ts[Qs-1]}`)
          }
        }
        return [ss, ws]
      }
      _processCompilationErrors(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ss?.stack ? ss.stack : ss?.message ?? String(ss);
        const fs = this._attributesNames,
          Ts = this._fallbacks;
        if (ws.e.Error("Unable to compile effect:"), ws.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), ws.e.Error(`Attributes: ${fs.join(" ")}`), ws.e.Error("Defines:\n" + this.defines), Fs.LogShaderCodeOnCompilationError) {
          let ss, Qs = null,
            fs = null;
          this._pipelineContext?._getVertexShaderCode() && ([ss, Qs] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (ws.e.Error("Vertex code:"), ws.e.Error(ss))), this._pipelineContext?._getFragmentShaderCode() && ([ss, fs] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ss && (ws.e.Error("Fragment code:"), ws.e.Error(ss))), Qs && ws.e.Error(Qs), fs && ws.e.Error(fs)
        }
        ws.e.Error("Error: " + this._compilationError);
        const Ds = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        Qs && (this._pipelineContext = Qs, this._isReady = !0, Ds()), Ts ? (this._pipelineContext = null, Ts.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, ws.e.Error("Trying next fallback."), this.defines = Ts.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Ds(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, Qs || Ds())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ss, Qs) {
        this._engine._bindTexture(this._samplers[ss], Qs, ss)
      }
      setTexture(ss, Qs) {
        this._engine.setTexture(this._samplers[ss], this._uniforms[ss], Qs, ss)
      }
      setTextureArray(ss, Qs) {
        const fs = ss + "Ex";
        if (-1 === this._samplerList.indexOf(fs + "0")) {
          const Ts = this._samplerList.indexOf(ss);
          for (let ss = 1; ss < Qs.length; ss++) {
            const Qs = fs + (ss - 1).toString();
            this._samplerList.splice(Ts + ss, 0, Qs)
          }
          let ws = 0;
          for (const ss of this._samplerList) this._samplers[ss] = ws, ws += 1
        }
        this._engine.setTextureArray(this._samplers[ss], this._uniforms[ss], Qs, ss)
      }
      bindUniformBuffer(ss, Qs) {
        const fs = this._uniformBuffersNames[Qs];
        void 0 === fs || Fs._BaseCache[fs] === ss && this._engine._features.useUBOBindingCache || (Fs._BaseCache[fs] = ss, this._engine.bindUniformBufferBase(ss, fs, Qs))
      }
      bindUniformBlock(ss, Qs) {
        this._engine.bindUniformBlock(this._pipelineContext, ss, Qs)
      }
      setInt(ss, Qs) {
        return this._pipelineContext.setInt(ss, Qs), this
      }
      setInt2(ss, Qs, fs) {
        return this._pipelineContext.setInt2(ss, Qs, fs), this
      }
      setInt3(ss, Qs, fs, Ts) {
        return this._pipelineContext.setInt3(ss, Qs, fs, Ts), this
      }
      setInt4(ss, Qs, fs, Ts, ws) {
        return this._pipelineContext.setInt4(ss, Qs, fs, Ts, ws), this
      }
      setIntArray(ss, Qs) {
        return this._pipelineContext.setIntArray(ss, Qs), this
      }
      setIntArray2(ss, Qs) {
        return this._pipelineContext.setIntArray2(ss, Qs), this
      }
      setIntArray3(ss, Qs) {
        return this._pipelineContext.setIntArray3(ss, Qs), this
      }
      setIntArray4(ss, Qs) {
        return this._pipelineContext.setIntArray4(ss, Qs), this
      }
      setUInt(ss, Qs) {
        return this._pipelineContext.setUInt(ss, Qs), this
      }
      setUInt2(ss, Qs, fs) {
        return this._pipelineContext.setUInt2(ss, Qs, fs), this
      }
      setUInt3(ss, Qs, fs, Ts) {
        return this._pipelineContext.setUInt3(ss, Qs, fs, Ts), this
      }
      setUInt4(ss, Qs, fs, Ts, ws) {
        return this._pipelineContext.setUInt4(ss, Qs, fs, Ts, ws), this
      }
      setUIntArray(ss, Qs) {
        return this._pipelineContext.setUIntArray(ss, Qs), this
      }
      setUIntArray2(ss, Qs) {
        return this._pipelineContext.setUIntArray2(ss, Qs), this
      }
      setUIntArray3(ss, Qs) {
        return this._pipelineContext.setUIntArray3(ss, Qs), this
      }
      setUIntArray4(ss, Qs) {
        return this._pipelineContext.setUIntArray4(ss, Qs), this
      }
      setFloatArray(ss, Qs) {
        return this._pipelineContext.setArray(ss, Qs), this
      }
      setFloatArray2(ss, Qs) {
        return this._pipelineContext.setArray2(ss, Qs), this
      }
      setFloatArray3(ss, Qs) {
        return this._pipelineContext.setArray3(ss, Qs), this
      }
      setFloatArray4(ss, Qs) {
        return this._pipelineContext.setArray4(ss, Qs), this
      }
      setArray(ss, Qs) {
        return this._pipelineContext.setArray(ss, Qs), this
      }
      setArray2(ss, Qs) {
        return this._pipelineContext.setArray2(ss, Qs), this
      }
      setArray3(ss, Qs) {
        return this._pipelineContext.setArray3(ss, Qs), this
      }
      setArray4(ss, Qs) {
        return this._pipelineContext.setArray4(ss, Qs), this
      }
      setMatrices(ss, Qs) {
        return this._pipelineContext.setMatrices(ss, Qs), this
      }
      setMatrix(ss, Qs) {
        return this._pipelineContext.setMatrix(ss, Qs), this
      }
      setMatrix3x3(ss, Qs) {
        return this._pipelineContext.setMatrix3x3(ss, Qs), this
      }
      setMatrix2x2(ss, Qs) {
        return this._pipelineContext.setMatrix2x2(ss, Qs), this
      }
      setFloat(ss, Qs) {
        return this._pipelineContext.setFloat(ss, Qs), this
      }
      setBool(ss, Qs) {
        return this._pipelineContext.setInt(ss, Qs ? 1 : 0), this
      }
      setVector2(ss, Qs) {
        return this._pipelineContext.setVector2(ss, Qs), this
      }
      setFloat2(ss, Qs, fs) {
        return this._pipelineContext.setFloat2(ss, Qs, fs), this
      }
      setVector3(ss, Qs) {
        return this._pipelineContext.setVector3(ss, Qs), this
      }
      setFloat3(ss, Qs, fs, Ts) {
        return this._pipelineContext.setFloat3(ss, Qs, fs, Ts), this
      }
      setVector4(ss, Qs) {
        return this._pipelineContext.setVector4(ss, Qs), this
      }
      setQuaternion(ss, Qs) {
        return this._pipelineContext.setQuaternion(ss, Qs), this
      }
      setFloat4(ss, Qs, fs, Ts, ws) {
        return this._pipelineContext.setFloat4(ss, Qs, fs, Ts, ws), this
      }
      setColor3(ss, Qs) {
        return this._pipelineContext.setColor3(ss, Qs), this
      }
      setColor4(ss, Qs, fs) {
        return this._pipelineContext.setColor4(ss, Qs, fs), this
      }
      setDirectColor4(ss, Qs) {
        return this._pipelineContext.setDirectColor4(ss, Qs), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (Fs.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Ks.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        Qs && (Ds.d.GetShadersStore(Ts)[`${ss}PixelShader`] = Qs), fs && (Ds.d.GetShadersStore(Ts)[`${ss}VertexShader`] = fs)
      }
      static ResetCache() {
        Fs._BaseCache = {}
      }
    }
    Fs.LogShaderCodeOnCompilationError = !0, Fs.PersistentMode = !1, Fs.AutomaticallyClearCodeCache = !1, Fs._UniqueIdSeed = 0, Fs._BaseCache = {}, Fs.ShadersStore = Ds.d.ShadersStore, Fs.IncludesShadersStore = Ds.d.IncludesShadersStore
  },
  42548: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us,
      h: () => Cs,
      l: () => Gs
    });
    var Ts = fs(42252),
      ws = fs(39049),
      Ds = fs(39093),
      Ks = fs(42523);
    const ls = new ws.c,
      Fs = new ws.c,
      vs = new ws.c,
      Us = {
        Rm: () => {},
        eyeAtCamera: !0
      };

    function Hs(ss, Qs, fs) {
      const Ts = fs.aDs(),
        ws = Qs.aDs();
      for (let Ds = 0; Ds < 16; Ds++) Ts[Ds] = ws[Ds];
      return Ts[12] -= ss.x, Ts[13] -= ss.y, Ts[14] -= ss.z, fs.markAsUpdated(), fs
    }

    function as(ss, Qs, fs) {
      return (0, Ds.j)(Qs, Fs), Hs(ss, Fs, vs), (0, Ds.j)(vs, fs), fs
    }

    function Bs(ss, Qs, fs) {
      if (!Us.eyeAtCamera) return as(ss, Qs, fs);
      const Ts = fs.aDs(),
        ws = Qs.aDs();
      for (let Ds = 0; Ds < 16; Ds++) Ts[Ds] = ws[Ds];
      return Ts[12] = 0, Ts[13] = 0, Ts[14] = 0, fs.markAsUpdated(), fs
    }

    function Os(ss, Qs, fs, Ts) {
      return (0, Ds.r)(Bs(ss, Qs, Ts), fs, Ts), Ts
    }

    function As(ss, Qs, fs, Ts) {
      return (0, Ds.j)(fs, Fs), (0, Ds.r)(Qs, Fs, vs), Hs(ss, vs, Fs), Bs(ss, fs, vs), (0, Ds.r)(Fs, vs, Ts), Ts
    }

    function Ms(ss, Qs, fs, Ts, ws, Ks) {
      return (0, Ds.j)(fs, Fs), (0, Ds.r)(Qs, Fs, vs), Hs(ss, vs, Fs), Os(ss, Ts, ws, vs), (0, Ds.r)(Fs, vs, Ks), Ks
    }

    function ys(ss, Qs) {
      const fs = Us.Rm();
      if (!fs || ls === Qs) return Qs;
      ls.updateFlag = Qs.updateFlag;
      const Ts = fs.floatingOriginOffset;
      switch (ss) {
        case "world":
          return Hs(Ts, Qs, ls);
        case "view":
          return Bs(Ts, Qs, ls);
        case "worldView":
          return As(Ts, Qs, fs.getViewMatrix(), ls);
        case "viewProjection":
          return Os(Ts, fs.getViewMatrix(), fs.getProjectionMatrix(), ls);
        case "worldViewProjection":
          return Ms(Ts, Qs, fs.getTransformMatrix(), fs.getViewMatrix(), fs.getProjectionMatrix(), ls);
        default:
          if (ss.startsWith("u_")) {
            const ws = ss.toLowerCase();
            if (ws.startsWith("u_worldviewprojection")) return Ms(Ts, Qs, fs.getTransformMatrix(), fs.getViewMatrix(), fs.getProjectionMatrix(), ls);
            if (ws.startsWith("u_viewprojection")) return Os(Ts, fs.getViewMatrix(), fs.getProjectionMatrix(), ls);
            if (ws.startsWith("u_worldview")) return As(Ts, Qs, fs.getViewMatrix(), ls);
            if (ws.startsWith("u_world")) return Hs(Ts, Qs, ls);
            if (ws.startsWith("u_view")) return Bs(Ts, Qs, ls)
          }
          return Qs
      }
    }
    const es = Ks.c,
      ns = Ts.c,
      Ns = es.prototype._updateMatrixForUniform,
      cs = Ts.c.prototype.setMatrix;

    function Gs() {
      Ts.c.prototype.setMatrix = cs, ns._setMatrixOverride = void 0, es.prototype._updateMatrixForUniform = Ns, es.prototype._updateMatrixForUniformOverride = void 0
    }

    function Cs() {
      ns.prototype._setMatrixOverride = cs, ns.prototype.setMatrix = function(ss, Qs) {
        return this._setMatrixOverride(ss, ys(ss, Qs)), this
      }, es.prototype._updateMatrixForUniformOverride = Ns, es.prototype._updateMatrixForUniform = function(ss, Qs) {
        this._updateMatrixForUniformOverride(ss, ys(ss, Qs))
      }
    }
  },
  42520: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws
    });
    var Ts = fs(42511);

    function ws(ss, Qs) {
      Qs.WHITEBALANCE && ss.push("whiteBalanceMatrix"), Qs.EXPOSURE && ss.push("exposureLinear"), Qs.CONTRAST && ss.push("contrast"), Qs.COLORGRADING && ss.push("colorTransformSettings"), (Qs.VIGNETTE || Qs.DITHER) && ss.push("vInverseScreenSize"), Qs.VIGNETTE && (ss.push("vignetteSettings1"), ss.push("vignetteSettings2")), Qs.COLORCURVES && (0, Ts.b)(ss), Qs.DITHER && ss.push("ditherIntensity")
    }

    function Ds(ss, Qs) {
      Qs.COLORGRADING && ss.push("txColorTransform")
    }
  },
  42504: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ds,
      g: () => us
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39081),
      Ks = fs(39168),
      ls = fs(39085),
      Fs = fs(39049);
    const vs = [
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
      Us = 1e6 / vs[vs.length - 1][0],
      Hs = 150;

    function as(ss, Qs) {
      const fs = Number.isNaN(ss) ? Us : Math.max(ss, Us),
        Ts = (0, ls.Clamp)(1e6 / fs, vs[0][0], vs[vs.length - 1][0]);
      let ws = 0,
        Ds = vs.length - 1;
      for (; Ds - ws > 1;) {
        const ss = ws + Ds >> 1;
        vs[ss][0] <= Ts ? ws = ss : Ds = ss
      }
      const Ks = ws,
        [as, Bs, Os, As] = vs[Ks],
        [Ms, ys, es, ns] = vs[Ks + 1],
        Ns = (Ts - as) / (Ms - as),
        cs = Fs.k.Lerp(new Fs.k(Bs, Os), new Fs.k(ys, es), Ns),
        Gs = Fs.k.Normalize(new Fs.k(1, As)),
        Cs = Fs.k.Normalize(new Fs.k(1, ns)),
        ks = Fs.k.Normalize(Fs.k.Lerp(Gs, Cs, Ns)),
        hs = (0, ls.Clamp)(Qs, -150, Hs);
      cs.MFs(ks.scale(hs / 3e3));
      const Zs = 2 * cs.x - 8 * cs.y + 4,
        Ls = 3 * cs.x / Zs,
        ds = 2 * cs.y / Zs;
      return new Fs.m(Ls / ds, 1, (1 - Ls - ds) / ds)
    }
    const Bs = Fs.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Os = Fs.c.Invert(Bs);

    function As(ss, Qs) {
      const fs = Qs > 0 ? ss / Qs : 10;
      return (0, ls.Clamp)(fs, .1, 10)
    }

    function Ms(ss, Qs) {
      const fs = Fs.m.TransformNormal(ss, Bs),
        Ts = Fs.m.TransformNormal(Qs, Bs),
        ws = Fs.c.FromArray([As(Ts.x, fs.x), 0, 0, 0, 0, As(Ts.y, fs.y), 0, 0, 0, 0, As(Ts.z, fs.z), 0, 0, 0, 0, 1]);
      return Bs.multiply(ws).multiply(Os)
    }
    const ys = new Fs.m(.95047, 1, 1.08883),
      es = Fs.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Ms(ys, as(6500, 0))),
      ns = Fs.c.Invert(es),
      Ns = Fs.m.TransformNormal(new Fs.m(1, 1, 1), es);
    var cs = fs(42422),
      Gs = fs(42511);
    let Cs = (() => {
      var ss;
      let Qs, fs, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms = [],
        ys = [],
        es = [],
        ns = [],
        Ns = [],
        Cs = [],
        ks = [],
        hs = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        zs = [],
        Ys = [];
      return ss = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Ks.e(0, 0, 0, 0), this._globalCurve = new Ks.e(0, 0, 0, 0), this._highlightsCurve = new Ks.e(0, 0, 0, 0), this._midtonesCurve = new Ks.e(0, 0, 0, 0), this._shadowsCurve = new Ks.e(0, 0, 0, 0), this._positiveCurve = new Ks.e(0, 0, 0, 0), this._negativeCurve = new Ks.e(0, 0, 0, 0), this._globalHue = (0, Ts.l)(this, Ms, 30), this._globalDensity = ((0, Ts.l)(this, ys), (0, Ts.l)(this, es, 0)), this._globalSaturation = ((0, Ts.l)(this, ns), (0, Ts.l)(this, Ns, 0)), this._globalExposure = ((0, Ts.l)(this, Cs), (0, Ts.l)(this, ks, 0)), this._highlightsHue = ((0, Ts.l)(this, hs), (0, Ts.l)(this, Zs, 30)), this._highlightsDensity = ((0, Ts.l)(this, Ls), (0, Ts.l)(this, ds, 0)), this._highlightsSaturation = ((0, Ts.l)(this, ts), (0, Ts.l)(this, rs, 0)), this._highlightsExposure = ((0, Ts.l)(this, us), (0, Ts.l)(this, Is, 0)), this._midtonesHue = ((0, Ts.l)(this, ps), (0, Ts.l)(this, xs, 30)), this._midtonesDensity = ((0, Ts.l)(this, qs), (0, Ts.l)(this, ms, 0)), this._midtonesSaturation = ((0, Ts.l)(this, is), (0, Ts.l)(this, Vs, 0)), this._midtonesExposure = ((0, Ts.l)(this, Es), (0, Ts.l)(this, zs, 0)), this._shadowsHue = ((0, Ts.l)(this, Ys), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
        }
        get globalHue() {
          return this._globalHue
        }
        set globalHue(ss) {
          this._globalHue = ss, this._dirty = !0
        }
        get globalDensity() {
          return this._globalDensity
        }
        set globalDensity(ss) {
          this._globalDensity = ss, this._dirty = !0
        }
        get globalSaturation() {
          return this._globalSaturation
        }
        set globalSaturation(ss) {
          this._globalSaturation = ss, this._dirty = !0
        }
        get globalExposure() {
          return this._globalExposure
        }
        set globalExposure(ss) {
          this._globalExposure = ss, this._dirty = !0
        }
        get highlightsHue() {
          return this._highlightsHue
        }
        set highlightsHue(ss) {
          this._highlightsHue = ss, this._dirty = !0
        }
        get highlightsDensity() {
          return this._highlightsDensity
        }
        set highlightsDensity(ss) {
          this._highlightsDensity = ss, this._dirty = !0
        }
        get highlightsSaturation() {
          return this._highlightsSaturation
        }
        set highlightsSaturation(ss) {
          this._highlightsSaturation = ss, this._dirty = !0
        }
        get highlightsExposure() {
          return this._highlightsExposure
        }
        set highlightsExposure(ss) {
          this._highlightsExposure = ss, this._dirty = !0
        }
        get midtonesHue() {
          return this._midtonesHue
        }
        set midtonesHue(ss) {
          this._midtonesHue = ss, this._dirty = !0
        }
        get midtonesDensity() {
          return this._midtonesDensity
        }
        set midtonesDensity(ss) {
          this._midtonesDensity = ss, this._dirty = !0
        }
        get midtonesSaturation() {
          return this._midtonesSaturation
        }
        set midtonesSaturation(ss) {
          this._midtonesSaturation = ss, this._dirty = !0
        }
        get midtonesExposure() {
          return this._midtonesExposure
        }
        set midtonesExposure(ss) {
          this._midtonesExposure = ss, this._dirty = !0
        }
        get shadowsHue() {
          return this._shadowsHue
        }
        set shadowsHue(ss) {
          this._shadowsHue = ss, this._dirty = !0
        }
        get shadowsDensity() {
          return this._shadowsDensity
        }
        set shadowsDensity(ss) {
          this._shadowsDensity = ss, this._dirty = !0
        }
        get shadowsSaturation() {
          return this._shadowsSaturation
        }
        set shadowsSaturation(ss) {
          this._shadowsSaturation = ss, this._dirty = !0
        }
        get shadowsExposure() {
          return this._shadowsExposure
        }
        set shadowsExposure(ss) {
          this._shadowsExposure = ss, this._dirty = !0
        }
        getClassName() {
          return "ColorCurves"
        }
        _getColorGradingDataToRef(Qs, fs, Ts, ws, Ds) {
          null != Qs && (Qs = ss._Clamp(Qs, 0, 360), fs = ss._Clamp(fs, -100, 100), Ts = ss._Clamp(Ts, -100, 100), ws = ss._Clamp(ws, -100, 100), fs = ss._ApplyColorGradingSliderNonlinear(fs), fs *= .5, ws = ss._ApplyColorGradingSliderNonlinear(ws), fs < 0 && (fs *= -1, Qs = (Qs + 180) % 360), ss._FromHSBToRef(Qs, fs, 50 + .25 * ws, Ds), Ds.scaleToRef(2, Ds), Ds.a = 1 + .01 * Ts)
        }
        static _ApplyColorGradingSliderNonlinear(ss) {
          ss /= 100;
          let Qs = Math.abs(ss);
          return Qs = Math.pow(Qs, 2), ss < 0 && (Qs *= -1), Qs *= 100, Qs
        }
        static _FromHSBToRef(Qs, fs, Ts, ws) {
          let Ds = ss._Clamp(Qs, 0, 360);
          const Ks = ss._Clamp(fs / 100, 0, 1),
            ls = ss._Clamp(Ts / 100, 0, 1);
          if (0 === Ks) ws.r = ls, ws.g = ls, ws.b = ls;
          else {
            Ds /= 60;
            const ss = Math.floor(Ds),
              Qs = Ds - ss,
              fs = ls * (1 - Ks),
              Ts = ls * (1 - Ks * Qs),
              Fs = ls * (1 - Ks * (1 - Qs));
            switch (ss) {
              case 0:
                ws.r = ls, ws.g = Fs, ws.b = fs;
                break;
              case 1:
                ws.r = Ts, ws.g = ls, ws.b = fs;
                break;
              case 2:
                ws.r = fs, ws.g = ls, ws.b = Fs;
                break;
              case 3:
                ws.r = fs, ws.g = Ts, ws.b = ls;
                break;
              case 4:
                ws.r = Fs, ws.g = fs, ws.b = ls;
                break;
              default:
                ws.r = ls, ws.g = fs, ws.b = Ts
            }
          }
          ws.a = 1
        }
        static _Clamp(ss, Qs, fs) {
          return Math.min(Math.max(ss, Qs), fs)
        }
        clone() {
          return cs.e.Clone((() => new ss), this)
        }
        serialize() {
          return cs.e.Serialize(this)
        }
        _bind(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ss && (ss.setFloat4(Qs, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ss.setFloat4(fs, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ss.setFloat4(Ts, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Ks = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Ds = [(0, ws.J)()], ls = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)()], Hs = [(0, ws.J)()], as = [(0, ws.J)()], Bs = [(0, ws.J)()], Os = [(0, ws.J)()], As = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalHue" in ss,
            get: ss => ss._globalHue,
            set: (ss, Qs) => {
              ss._globalHue = Qs
            }
          },
          metadata: Ks
        }, Ms, ys), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalDensity" in ss,
            get: ss => ss._globalDensity,
            set: (ss, Qs) => {
              ss._globalDensity = Qs
            }
          },
          metadata: Ks
        }, es, ns), (0, Ts.i)(null, null, Ds, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalSaturation" in ss,
            get: ss => ss._globalSaturation,
            set: (ss, Qs) => {
              ss._globalSaturation = Qs
            }
          },
          metadata: Ks
        }, Ns, Cs), (0, Ts.i)(null, null, ls, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalExposure" in ss,
            get: ss => ss._globalExposure,
            set: (ss, Qs) => {
              ss._globalExposure = Qs
            }
          },
          metadata: Ks
        }, ks, hs), (0, Ts.i)(null, null, Fs, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsHue" in ss,
            get: ss => ss._highlightsHue,
            set: (ss, Qs) => {
              ss._highlightsHue = Qs
            }
          },
          metadata: Ks
        }, Zs, Ls), (0, Ts.i)(null, null, vs, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsDensity" in ss,
            get: ss => ss._highlightsDensity,
            set: (ss, Qs) => {
              ss._highlightsDensity = Qs
            }
          },
          metadata: Ks
        }, ds, ts), (0, Ts.i)(null, null, Us, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsSaturation" in ss,
            get: ss => ss._highlightsSaturation,
            set: (ss, Qs) => {
              ss._highlightsSaturation = Qs
            }
          },
          metadata: Ks
        }, rs, us), (0, Ts.i)(null, null, Hs, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsExposure" in ss,
            get: ss => ss._highlightsExposure,
            set: (ss, Qs) => {
              ss._highlightsExposure = Qs
            }
          },
          metadata: Ks
        }, Is, ps), (0, Ts.i)(null, null, as, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesHue" in ss,
            get: ss => ss._midtonesHue,
            set: (ss, Qs) => {
              ss._midtonesHue = Qs
            }
          },
          metadata: Ks
        }, xs, qs), (0, Ts.i)(null, null, Bs, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesDensity" in ss,
            get: ss => ss._midtonesDensity,
            set: (ss, Qs) => {
              ss._midtonesDensity = Qs
            }
          },
          metadata: Ks
        }, ms, is), (0, Ts.i)(null, null, Os, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesSaturation" in ss,
            get: ss => ss._midtonesSaturation,
            set: (ss, Qs) => {
              ss._midtonesSaturation = Qs
            }
          },
          metadata: Ks
        }, Vs, Es), (0, Ts.i)(null, null, As, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesExposure" in ss,
            get: ss => ss._midtonesExposure,
            set: (ss, Qs) => {
              ss._midtonesExposure = Qs
            }
          },
          metadata: Ks
        }, zs, Ys), Ks && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ks
        })
      })(), ss.PrepareUniforms = Gs.b, ss
    })();

    function ks(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ss._bind(Qs, fs, Ts, ws)
    }
    var hs = fs(42326),
      Zs = fs(42520),
      Ls = fs(39095);
    let ds = (() => {
        var ss;
        let Qs, fs, vs, Bs, Os, As, ys, Gs, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Ws, Xs, Rs, Ps = [],
          os = [],
          Ss = [],
          sQ = [],
          QQ = [],
          fQ = [],
          TQ = [],
          wQ = [],
          DQ = [],
          KQ = [],
          lQ = [],
          FQ = [],
          vQ = [],
          UQ = [],
          HQ = [],
          aQ = [],
          BQ = [],
          OQ = [],
          AQ = [],
          MQ = [],
          yQ = [],
          eQ = [],
          nQ = [],
          NQ = [],
          cQ = [],
          GQ = [],
          jQ = [],
          CQ = [],
          kQ = [],
          hQ = [],
          ZQ = [],
          LQ = [],
          dQ = [],
          tQ = [],
          JQ = [],
          rQ = [],
          uQ = [],
          IQ = [],
          pQ = [],
          xQ = [],
          qQ = [],
          mQ = [],
          iQ = [],
          VQ = [],
          EQ = [],
          zQ = [],
          YQ = [],
          gQ = [],
          bQ = [],
          WQ = [],
          XQ = [],
          RQ = [],
          PQ = [],
          oQ = [],
          SQ = [],
          sf = [];
        return ss = class {
          constructor() {
            this.colorCurves = (0, Ts.l)(this, Ps, new Cs), this._colorCurvesEnabled = ((0, Ts.l)(this, os), (0, Ts.l)(this, Ss, !1)), this._colorGradingTexture = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, void 0)), this._colorGradingEnabled = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, !1)), this._colorGradingWithGreenDepth = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, !0)), this._colorGradingBGR = ((0, Ts.l)(this, KQ), (0, Ts.l)(this, lQ, !0)), this._exposure = ((0, Ts.l)(this, FQ), (0, Ts.l)(this, vQ, 1)), this._toneMappingEnabled = ((0, Ts.l)(this, UQ), (0, Ts.l)(this, HQ, !1)), this._toneMappingType = ((0, Ts.l)(this, aQ), (0, Ts.l)(this, BQ, ss.TONEMAPPING_STANDARD)), this._contrast = ((0, Ts.l)(this, OQ), (0, Ts.l)(this, AQ, 1)), this._whiteBalanceEnabled = ((0, Ts.l)(this, MQ), (0, Ts.l)(this, yQ, !1)), this._temperature = ((0, Ts.l)(this, eQ), (0, Ts.l)(this, nQ, 6500)), this._tint = ((0, Ts.l)(this, NQ), (0, Ts.l)(this, cQ, 0)), this._whiteBalanceMatrix = ((0, Ts.l)(this, GQ), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, Ts.l)(this, jQ, 0), this.vignetteCenterX = ((0, Ts.l)(this, CQ), (0, Ts.l)(this, kQ, 0)), this.vignetteCenterY = ((0, Ts.l)(this, hQ), (0, Ts.l)(this, ZQ, 0)), this.vignetteWeight = ((0, Ts.l)(this, LQ), (0, Ts.l)(this, dQ, 1.5)), this.vignetteColor = ((0, Ts.l)(this, tQ), (0, Ts.l)(this, JQ, new Ks.e(0, 0, 0, 0))), this.vignetteCameraFov = ((0, Ts.l)(this, rQ), (0, Ts.l)(this, uQ, .5)), this._vignetteBlendMode = ((0, Ts.l)(this, IQ), (0, Ts.l)(this, pQ, ss.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, Ts.l)(this, xQ), (0, Ts.l)(this, qQ, !1)), this._ditheringEnabled = ((0, Ts.l)(this, mQ), (0, Ts.l)(this, iQ, !1)), this._ditheringIntensity = ((0, Ts.l)(this, VQ), (0, Ts.l)(this, EQ, 1 / 255)), this._skipFinalColorClamp = ((0, Ts.l)(this, zQ), (0, Ts.l)(this, YQ, !1)), this._applyByPostProcess = ((0, Ts.l)(this, gQ), (0, Ts.l)(this, bQ, !1)), this._isEnabled = ((0, Ts.l)(this, WQ), (0, Ts.l)(this, XQ, !0)), this.outputTextureWidth = ((0, Ts.l)(this, RQ), (0, Ts.l)(this, PQ, 0)), this.outputTextureHeight = ((0, Ts.l)(this, oQ), (0, Ts.l)(this, SQ, 0)), this.onUpdateParameters = ((0, Ts.l)(this, sf), new Ds.e)
          }
          get colorCurvesEnabled() {
            return this._colorCurvesEnabled
          }
          set colorCurvesEnabled(ss) {
            this._colorCurvesEnabled !== ss && (this._colorCurvesEnabled = ss, this._updateParameters())
          }
          get colorGradingTexture() {
            return this._colorGradingTexture
          }
          set colorGradingTexture(ss) {
            this._colorGradingTexture !== ss && (this._colorGradingTexture = ss, this._updateParameters())
          }
          get colorGradingEnabled() {
            return this._colorGradingEnabled
          }
          set colorGradingEnabled(ss) {
            this._colorGradingEnabled !== ss && (this._colorGradingEnabled = ss, this._updateParameters())
          }
          get colorGradingWithGreenDepth() {
            return this._colorGradingWithGreenDepth
          }
          set colorGradingWithGreenDepth(ss) {
            this._colorGradingWithGreenDepth !== ss && (this._colorGradingWithGreenDepth = ss, this._updateParameters())
          }
          get colorGradingBGR() {
            return this._colorGradingBGR
          }
          set colorGradingBGR(ss) {
            this._colorGradingBGR !== ss && (this._colorGradingBGR = ss, this._updateParameters())
          }
          get exposure() {
            return this._exposure
          }
          set exposure(ss) {
            this._exposure !== ss && (this._exposure = ss, this._updateParameters())
          }
          get toneMappingEnabled() {
            return this._toneMappingEnabled
          }
          set toneMappingEnabled(ss) {
            this._toneMappingEnabled !== ss && (this._toneMappingEnabled = ss, this._updateParameters())
          }
          get toneMappingType() {
            return this._toneMappingType
          }
          set toneMappingType(ss) {
            this._toneMappingType !== ss && (this._toneMappingType = ss, this._updateParameters())
          }
          get contrast() {
            return this._contrast
          }
          set contrast(ss) {
            this._contrast !== ss && (this._contrast = ss, this._updateParameters())
          }
          get whiteBalanceEnabled() {
            return this._whiteBalanceEnabled
          }
          set whiteBalanceEnabled(ss) {
            this._whiteBalanceEnabled !== ss && (this._whiteBalanceEnabled = ss, this._updateParameters())
          }
          get temperature() {
            return this._temperature
          }
          set temperature(ss) {
            ss = Number.isNaN(ss) ? Us : Math.max(ss, Us), this._temperature !== ss && (this._temperature = ss, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ss) {
            ss = (0, ls.Clamp)(ss, -150, Hs), this._tint !== ss && (this._tint = ss, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ss, Qs) {
              const fs = Ms(as(ss, Qs), Ns),
                Ts = es.multiply(fs).multiply(ns);
              return Fs.c.GetAsMatrix3x3(Ts)
            }(this._temperature, this._tint)), this._whiteBalanceMatrix
          }
          get vignetteCentreY() {
            return this.vignetteCenterY
          }
          set vignetteCentreY(ss) {
            this.vignetteCenterY = ss
          }
          get vignetteCentreX() {
            return this.vignetteCenterX
          }
          set vignetteCentreX(ss) {
            this.vignetteCenterX = ss
          }
          get vignetteBlendMode() {
            return this._vignetteBlendMode
          }
          set vignetteBlendMode(ss) {
            this._vignetteBlendMode !== ss && (this._vignetteBlendMode = ss, this._updateParameters())
          }
          get vignetteEnabled() {
            return this._vignetteEnabled
          }
          set vignetteEnabled(ss) {
            this._vignetteEnabled !== ss && (this._vignetteEnabled = ss, this._updateParameters())
          }
          get ditheringEnabled() {
            return this._ditheringEnabled
          }
          set ditheringEnabled(ss) {
            this._ditheringEnabled !== ss && (this._ditheringEnabled = ss, this._updateParameters())
          }
          get ditheringIntensity() {
            return this._ditheringIntensity
          }
          set ditheringIntensity(ss) {
            this._ditheringIntensity !== ss && (this._ditheringIntensity = ss, this._updateParameters())
          }
          get skipFinalColorClamp() {
            return this._skipFinalColorClamp
          }
          set skipFinalColorClamp(ss) {
            this._skipFinalColorClamp !== ss && (this._skipFinalColorClamp = ss, this._updateParameters())
          }
          get applyByPostProcess() {
            return this._applyByPostProcess
          }
          set applyByPostProcess(ss) {
            this._applyByPostProcess !== ss && (this._applyByPostProcess = ss, this._updateParameters())
          }
          get isEnabled() {
            return this._isEnabled
          }
          set isEnabled(ss) {
            this._isEnabled !== ss && (this._isEnabled = ss, this._updateParameters())
          }
          _updateParameters() {
            this.onUpdateParameters.notifyObservers(this)
          }
          getClassName() {
            return "ImageProcessingConfiguration"
          }
          prepareDefines(Qs) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return Qs.WHITEBALANCE = !1, Qs.VIGNETTE = !1, Qs.TONEMAPPING = 0, Qs.CONTRAST = !1, Qs.EXPOSURE = !1, Qs.COLORCURVES = !1, Qs.COLORGRADING = !1, Qs.COLORGRADING3D = !1, Qs.DITHER = !1, Qs.IMAGEPROCESSING = !1, Qs.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(Qs.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (Qs.WHITEBALANCE = this._whiteBalanceEnabled, Qs.VIGNETTE = this.vignetteEnabled, Qs.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ss._VIGNETTEMODE_MULTIPLY, Qs.VIGNETTEBLENDMODEOPAQUE = !Qs.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ss.TONEMAPPING_KHR_PBR_NEUTRAL:
                Qs.TONEMAPPING = 3;
                break;
              case ss.TONEMAPPING_ACES:
                Qs.TONEMAPPING = 2;
                break;
              default:
                Qs.TONEMAPPING = 1
            } else Qs.TONEMAPPING = 0;
            Qs.CONTRAST = 1 !== this.contrast, Qs.EXPOSURE = 1 !== this.exposure, Qs.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, Qs.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, Qs.COLORGRADING ? Qs.COLORGRADING3D = this.colorGradingTexture.is3D : Qs.COLORGRADING3D = !1, Qs.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, Qs.SAMPLER3DBGRMAP = this.colorGradingBGR, Qs.DITHER = this._ditheringEnabled, Qs.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, Qs.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, Qs.IMAGEPROCESSING = Qs.WHITEBALANCE || Qs.VIGNETTE || !!Qs.TONEMAPPING || Qs.CONTRAST || Qs.EXPOSURE || Qs.COLORCURVES || Qs.COLORGRADING || Qs.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ss, Qs) {
            if (this._whiteBalanceEnabled && ss.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && ks(this.colorCurves, ss), this._vignetteEnabled || this._ditheringEnabled) {
              const fs = 1 / (this.outputTextureWidth || ss.tO().getRenderWidth()),
                Ts = 1 / (this.outputTextureHeight || ss.tO().getRenderHeight());
              if (ss.setFloat2("vInverseScreenSize", fs, Ts), this._ditheringEnabled && ss.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const ws = null != Qs ? Qs : Ts / fs;
                let Ds = Math.tan(.5 * this.vignetteCameraFov),
                  Ks = Ds * ws;
                const ls = Math.sqrt(Ks * Ds);
                Ks = (0, hs.h)(Ks, ls, this.vignetteStretch), Ds = (0, hs.h)(Ds, ls, this.vignetteStretch), ss.setFloat4("vignetteSettings1", Ks, Ds, -Ks * this.vignetteCenterX, -Ds * this.vignetteCenterY);
                const Fs = -2 * this.vignetteWeight;
                ss.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, Fs)
              }
            }
            if (ss.setFloat("exposureLinear", this.exposure), ss.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ss.setTexture("txColorTransform", this.colorGradingTexture);
              const Qs = this.colorGradingTexture.getSize().height;
              ss.setFloat4("colorTransformSettings", (Qs - 1) / Qs, .5 / Qs, Qs, this.colorGradingTexture.level)
            }
          }
          clone() {
            return cs.e.Clone((() => new ss), this)
          }
          serialize() {
            return cs.e.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Qs = [(0, ws.l)()], fs = [(0, ws.J)()], vs = [(0, ws.B)("colorGradingTexture")], Bs = [(0, ws.J)()], Os = [(0, ws.J)()], As = [(0, ws.J)()], ys = [(0, ws.J)()], Gs = [(0, ws.J)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], rs = [(0, ws.J)()], us = [(0, ws.J)()], Is = [(0, ws.J)()], ps = [(0, ws.J)()], xs = [(0, ws.J)()], qs = [(0, ws.J)()], ms = [(0, ws.q)()], is = [(0, ws.J)()], Vs = [(0, ws.J)()], Es = [(0, ws.J)()], zs = [(0, ws.J)()], Ys = [(0, ws.J)()], gs = [(0, ws.J)()], bs = [(0, ws.J)()], Ws = [(0, ws.J)()], Xs = [(0, ws.J)()], Rs = [(0, ws.J)()], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ss => "colorCurves" in ss,
              get: ss => ss.colorCurves,
              set: (ss, Qs) => {
                ss.colorCurves = Qs
              }
            },
            metadata: Ds
          }, Ps, os), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorCurvesEnabled" in ss,
              get: ss => ss._colorCurvesEnabled,
              set: (ss, Qs) => {
                ss._colorCurvesEnabled = Qs
              }
            },
            metadata: Ds
          }, Ss, sQ), (0, Ts.i)(null, null, vs, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingTexture" in ss,
              get: ss => ss._colorGradingTexture,
              set: (ss, Qs) => {
                ss._colorGradingTexture = Qs
              }
            },
            metadata: Ds
          }, QQ, fQ), (0, Ts.i)(null, null, Bs, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingEnabled" in ss,
              get: ss => ss._colorGradingEnabled,
              set: (ss, Qs) => {
                ss._colorGradingEnabled = Qs
              }
            },
            metadata: Ds
          }, TQ, wQ), (0, Ts.i)(null, null, Os, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingWithGreenDepth" in ss,
              get: ss => ss._colorGradingWithGreenDepth,
              set: (ss, Qs) => {
                ss._colorGradingWithGreenDepth = Qs
              }
            },
            metadata: Ds
          }, DQ, KQ), (0, Ts.i)(null, null, As, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingBGR" in ss,
              get: ss => ss._colorGradingBGR,
              set: (ss, Qs) => {
                ss._colorGradingBGR = Qs
              }
            },
            metadata: Ds
          }, lQ, FQ), (0, Ts.i)(null, null, ys, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ss => "_exposure" in ss,
              get: ss => ss._exposure,
              set: (ss, Qs) => {
                ss._exposure = Qs
              }
            },
            metadata: Ds
          }, vQ, UQ), (0, Ts.i)(null, null, Gs, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingEnabled" in ss,
              get: ss => ss._toneMappingEnabled,
              set: (ss, Qs) => {
                ss._toneMappingEnabled = Qs
              }
            },
            metadata: Ds
          }, HQ, aQ), (0, Ts.i)(null, null, Ls, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingType" in ss,
              get: ss => ss._toneMappingType,
              set: (ss, Qs) => {
                ss._toneMappingType = Qs
              }
            },
            metadata: Ds
          }, BQ, OQ), (0, Ts.i)(null, null, ds, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ss => "_contrast" in ss,
              get: ss => ss._contrast,
              set: (ss, Qs) => {
                ss._contrast = Qs
              }
            },
            metadata: Ds
          }, AQ, MQ), (0, Ts.i)(null, null, ts, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_whiteBalanceEnabled" in ss,
              get: ss => ss._whiteBalanceEnabled,
              set: (ss, Qs) => {
                ss._whiteBalanceEnabled = Qs
              }
            },
            metadata: Ds
          }, yQ, eQ), (0, Ts.i)(null, null, rs, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ss => "_temperature" in ss,
              get: ss => ss._temperature,
              set: (ss, Qs) => {
                ss._temperature = Qs
              }
            },
            metadata: Ds
          }, nQ, NQ), (0, Ts.i)(null, null, us, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ss => "_tint" in ss,
              get: ss => ss._tint,
              set: (ss, Qs) => {
                ss._tint = Qs
              }
            },
            metadata: Ds
          }, cQ, GQ), (0, Ts.i)(null, null, Is, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteStretch" in ss,
              get: ss => ss.vignetteStretch,
              set: (ss, Qs) => {
                ss.vignetteStretch = Qs
              }
            },
            metadata: Ds
          }, jQ, CQ), (0, Ts.i)(null, null, ps, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterX" in ss,
              get: ss => ss.vignetteCenterX,
              set: (ss, Qs) => {
                ss.vignetteCenterX = Qs
              }
            },
            metadata: Ds
          }, kQ, hQ), (0, Ts.i)(null, null, xs, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterY" in ss,
              get: ss => ss.vignetteCenterY,
              set: (ss, Qs) => {
                ss.vignetteCenterY = Qs
              }
            },
            metadata: Ds
          }, ZQ, LQ), (0, Ts.i)(null, null, qs, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteWeight" in ss,
              get: ss => ss.vignetteWeight,
              set: (ss, Qs) => {
                ss.vignetteWeight = Qs
              }
            },
            metadata: Ds
          }, dQ, tQ), (0, Ts.i)(null, null, ms, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteColor" in ss,
              get: ss => ss.vignetteColor,
              set: (ss, Qs) => {
                ss.vignetteColor = Qs
              }
            },
            metadata: Ds
          }, JQ, rQ), (0, Ts.i)(null, null, is, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCameraFov" in ss,
              get: ss => ss.vignetteCameraFov,
              set: (ss, Qs) => {
                ss.vignetteCameraFov = Qs
              }
            },
            metadata: Ds
          }, uQ, IQ), (0, Ts.i)(null, null, Vs, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteBlendMode" in ss,
              get: ss => ss._vignetteBlendMode,
              set: (ss, Qs) => {
                ss._vignetteBlendMode = Qs
              }
            },
            metadata: Ds
          }, pQ, xQ), (0, Ts.i)(null, null, Es, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteEnabled" in ss,
              get: ss => ss._vignetteEnabled,
              set: (ss, Qs) => {
                ss._vignetteEnabled = Qs
              }
            },
            metadata: Ds
          }, qQ, mQ), (0, Ts.i)(null, null, zs, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringEnabled" in ss,
              get: ss => ss._ditheringEnabled,
              set: (ss, Qs) => {
                ss._ditheringEnabled = Qs
              }
            },
            metadata: Ds
          }, iQ, VQ), (0, Ts.i)(null, null, Ys, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringIntensity" in ss,
              get: ss => ss._ditheringIntensity,
              set: (ss, Qs) => {
                ss._ditheringIntensity = Qs
              }
            },
            metadata: Ds
          }, EQ, zQ), (0, Ts.i)(null, null, gs, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ss => "_skipFinalColorClamp" in ss,
              get: ss => ss._skipFinalColorClamp,
              set: (ss, Qs) => {
                ss._skipFinalColorClamp = Qs
              }
            },
            metadata: Ds
          }, YQ, gQ), (0, Ts.i)(null, null, bs, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyByPostProcess" in ss,
              get: ss => ss._applyByPostProcess,
              set: (ss, Qs) => {
                ss._applyByPostProcess = Qs
              }
            },
            metadata: Ds
          }, bQ, WQ), (0, Ts.i)(null, null, Ws, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_isEnabled" in ss,
              get: ss => ss._isEnabled,
              set: (ss, Qs) => {
                ss._isEnabled = Qs
              }
            },
            metadata: Ds
          }, XQ, RQ), (0, Ts.i)(null, null, Xs, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureWidth" in ss,
              get: ss => ss.outputTextureWidth,
              set: (ss, Qs) => {
                ss.outputTextureWidth = Qs
              }
            },
            metadata: Ds
          }, PQ, oQ), (0, Ts.i)(null, null, Rs, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureHeight" in ss,
              get: ss => ss.outputTextureHeight,
              set: (ss, Qs) => {
                ss.outputTextureHeight = Qs
              }
            },
            metadata: Ds
          }, SQ, sf), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss.TONEMAPPING_STANDARD = 0, ss.TONEMAPPING_ACES = 1, ss.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ss.PrepareUniforms = Zs.i, ss.PrepareSamplers = Zs.e, ss._VIGNETTEMODE_MULTIPLY = 0, ss._VIGNETTEMODE_OPAQUE = 1, ss
      })(),
      ts = !1;

    function rs(ss) {
      const Qs = cs.e.Parse((() => new ds), ss, null, null);
      return void 0 !== ss.vignetteCentreX && (Qs.vignetteCenterX = ss.vignetteCentreX), void 0 !== ss.vignetteCentreY && (Qs.vignetteCenterY = ss.vignetteCentreY), Qs
    }

    function us() {
      ts || (ts = !0, ds.Parse = rs, cs.e._ImageProcessingConfigurationParser = rs, (0, Ls.h)("BABYLON.ImageProcessingConfiguration", ds))
    }
  },
  42523: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(40759),
      ws = fs(42490);
    class Ds {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ss, this._noUBO = !ss.supportsUniformBuffers || ws, this._dynamic = fs, this._name = Ts ?? "no-name", this._data = Qs || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Ds && this._engine._features.trackUbosInFrame || !0 === Ds) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.JQs = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.JQs = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
      _fillAlignment(ss) {
        let Qs;
        if (Qs = ss <= 2 ? ss : 4, this._uniformLocationPointer % Qs !== 0) {
          const ss = this._uniformLocationPointer;
          this._uniformLocationPointer += Qs - this._uniformLocationPointer % Qs;
          const fs = this._uniformLocationPointer - ss;
          for (let Qs = 0; Qs < fs; Qs++) this._data.push(0)
        }
      }
      addUniform(ss, Qs) {
        let fs, Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (Ts > 0 && "number" === typeof Qs && (this._uniformArraySizes[ss] = {
            strideSize: Qs,
            arraySize: Ts
          }), void 0 === this._uniformLocations[ss] && (this._uniformNames.push(ss), !this._noUBO)) {
          if (Ts > 0) {
            if (Qs instanceof Array) throw "addUniform should not be use with Array in UBO: " + ss;
            if (this._fillAlignment(4), 16 == Qs) Qs *= Ts;
            else {
              Qs = Qs * Ts + (4 - Qs) * Ts
            }
            fs = [];
            for (let ss = 0; ss < Qs; ss++) fs.push(0)
          } else {
            if (Qs instanceof Array) fs = Qs, Qs = fs.length;
            else {
              fs = [];
              for (let ss = 0; ss < Qs; ss++) fs.push(0)
            }
            this._fillAlignment(Qs)
          }
          this._uniformSizes[ss] = Qs, this._uniformLocations[ss] = this._uniformLocationPointer, this._uniformLocationPointer += Qs;
          for (let ss = 0; ss < Qs; ss++) this._data.push(fs[ss]);
          this._needSync = !0
        }
      }
      addMatrix(ss, Qs) {
        this.addUniform(ss, Array.prototype.slice.call(Qs.aDs()))
      }
      addFloat2(ss, Qs, fs) {
        const Ts = [Qs, fs];
        this.addUniform(ss, Ts)
      }
      addFloat3(ss, Qs, fs, Ts) {
        const ws = [Qs, fs, Ts];
        this.addUniform(ss, ws)
      }
      addColor3(ss, Qs) {
        const fs = [Qs.r, Qs.g, Qs.b];
        this.addUniform(ss, fs)
      }
      addColor4(ss, Qs, fs) {
        const Ts = [Qs.r, Qs.g, Qs.b, fs];
        this.addUniform(ss, Ts)
      }
      addVector3(ss, Qs) {
        const fs = [Qs.x, Qs.y, Qs.z];
        this.addUniform(ss, fs)
      }
      addMatrix3x3(ss) {
        this.addUniform(ss, 12)
      }
      addMatrix2x2(ss) {
        this.addUniform(ss, 8)
      }
      create() {
        this._noUBO || this._buffer || (this._fillAlignment(4), this._bufferData = new Float32Array(this._data), this._dataGeneration++, this._rebuild(), this._needSync = !0)
      }
      _getNamesDebug() {
        const ss = [];
        let Qs = 0;
        for (const fs in this._uniformLocations)
          if (ss.push(fs), 10 === ++Qs) break;
        return ss.join(",")
      }
      _rebuild() {
        !this._noUBO && this._bufferData && (this._dynamic ? this._buffer = this._engine.createDynamicUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()) : this._buffer = this._engine.createUniformBuffer(this._bufferData, this._name + "_UniformList:" + this._getNamesDebug()), this._trackUBOsInFrame && (this._buffers.push([this._buffer, this._engine._features.checkUbosContentBeforeUpload ? this._bufferData.slice() : void 0]), this._bufferIndex = this._buffers.length - 1, this._createBufferOnWrite = !1))
      }
      _rebuildAfterContextLost() {
        this._trackUBOsInFrame && (this._buffers = [], this._currentFrameId = 0, this._resetOwnerSlots()), this._rebuild()
      }
      _resetOwnerSlots() {
        if (this._ownerListsBySlot)
          for (const ss of this._ownerListsBySlot.values()) this._removeOwnerBacklink(ss);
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
      set name(ss) {
        this._name = ss
      }
      get currentEffect() {
        return this._currentEffect
      }
      _buffersEqual(ss, Qs) {
        for (let fs = 0; fs < ss.length; ++fs)
          if (ss[fs] !== Qs[fs]) return !1;
        return !0
      }
      _copyBuffer(ss, Qs) {
        for (let fs = 0; fs < ss.length; ++fs) Qs[fs] = ss[fs]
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
      _updateOwnerKeyed(ss) {
        if (this._noUBO || !this._trackUBOsInFrame) return void this.update();
        this._buffer || this.create(), this._checkNewFrame();
        let Qs = this._slotByOwner.get(ss);
        if (void 0 === Qs && (Qs = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ss, Qs), this._ownerCount++, ss._uniformBuffersWithOwnedSlot || (ss._uniformBuffersWithOwnedSlot = []), ss._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(Qs, ss._uniformBuffersWithOwnedSlot)), this._slotGeneration[Qs] === this._dataGeneration) return this._bufferIndex = Qs, this._buffer = this._buffers[Qs][0], this.bindUniformBuffer(), this._slotFrameId[Qs] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const fs = this._buffers[Qs][1];
        this._slotFrameId[Qs] === this._currentFrameId && fs && !this._buffersEqual(this._bufferData, fs) && (Qs = this._takeFreeSlot(!1)), this._bufferIndex = Qs, this._buffer = this._buffers[Qs][0], this.bindUniformBuffer();
        const Ts = this._buffers[Qs][1];
        Ts && this._buffersEqual(this._bufferData, Ts) || (Ts && this._copyBuffer(this._bufferData, Ts), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[Qs] = this._currentFrameId, this._slotGeneration[Qs] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ss) {
        for (let fs = 0; fs < this._freeSlots.length; ++fs) {
          const Qs = this._freeSlots[fs];
          if (this._slotFrameId[Qs] !== this._currentFrameId) return ss && (this._freeSlots[fs] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), Qs
        }
        this._rebuild();
        const Qs = this._buffers.length - 1;
        return ss || this._freeSlots.push(Qs), Qs
      }
      _releaseOwnerSlot(ss) {
        const Qs = this._slotByOwner?.get(ss);
        if (void 0 === Qs) return;
        this._slotByOwner.delete(ss);
        const fs = this._ownerListsBySlot.get(Qs);
        fs && (this._removeOwnerBacklink(fs), this._ownerListsBySlot.delete(Qs)), this._ownerCount--, this._freeSlots.push(Qs)
      }
      _removeOwnerBacklink(ss) {
        const Qs = ss.indexOf(this); - 1 !== Qs && (ss[Qs] = ss[ss.length - 1], ss.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ss, Qs, fs) {
        this._checkNewFrame();
        let ws = this._uniformLocations[ss];
        if (void 0 === ws) {
          if (this._buffer) return void Ts.e.Error("Cannot add an uniform after UBO has been created. uniformName=" + ss);
          this.addUniform(ss, fs), ws = this._uniformLocations[ss]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ss = 0; ss < fs; ss++) this._bufferData[ws + ss] = Qs[ss];
          this._dataGeneration++
        } else {
          let ss = !1;
          for (let Ts = 0; Ts < fs; Ts++)(16 === fs && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[ws + Ts] !== Math.fround(Qs[Ts])) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[ws + Ts] = Qs[Ts]);
          this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      updateUniformArray(ss, Qs, fs) {
        this._checkNewFrame();
        const Ds = this._uniformLocations[ss];
        if (void 0 === Ds) return void Ts.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Ks = this._uniformArraySizes[ss];
        if (this._dynamic) {
          for (let ss = 0; ss < fs; ss++) this._bufferData[Ds + ss] = Qs[ss];
          this._dataGeneration++
        } else {
          let ss = !1,
            Ts = 0,
            ls = 0;
          for (let Fs = 0; Fs < fs; Fs++)
            if (this._bufferData[Ds + 4 * ls + Ts] !== ws.k.FloatRound(Qs[Fs]) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Ds + 4 * ls + Ts] = Qs[Fs]), Ts++, Ts === Ks.strideSize) {
              for (; Ts < 4; Ts++) this._bufferData[Ds + 4 * ls + Ts] = 0;
              Ts = 0, ls++
            } this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      _cacheMatrix(ss, Qs) {
        this._checkNewFrame();
        const fs = this._valueCache[ss],
          Ts = Qs.updateFlag;
        return (void 0 === fs || fs !== Ts) && (this._valueCache[ss] = Ts, !0)
      }
      _updateMatrix3x3ForUniform(ss, Qs) {
        for (let fs = 0; fs < 3; fs++) Ds._TempBuffer[4 * fs] = Qs[3 * fs], Ds._TempBuffer[4 * fs + 1] = Qs[3 * fs + 1], Ds._TempBuffer[4 * fs + 2] = Qs[3 * fs + 2], Ds._TempBuffer[4 * fs + 3] = 0;
        this.updateUniform(ss, Ds._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ss, Qs) {
        this._currentEffect.setMatrix3x3(ss, Qs)
      }
      _updateMatrix2x2ForEffect(ss, Qs) {
        this._currentEffect.setMatrix2x2(ss, Qs)
      }
      _updateMatrix2x2ForUniform(ss, Qs) {
        for (let fs = 0; fs < 2; fs++) Ds._TempBuffer[4 * fs] = Qs[2 * fs], Ds._TempBuffer[4 * fs + 1] = Qs[2 * fs + 1], Ds._TempBuffer[4 * fs + 2] = 0, Ds._TempBuffer[4 * fs + 3] = 0;
        this.updateUniform(ss, Ds._TempBuffer, 8)
      }
      _updateFloatForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ss + fs, Qs)
      }
      _updateFloatForUniform(ss, Qs) {
        Ds._TempBuffer[0] = Qs, this.updateUniform(ss, Ds._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ss + Ts, Qs, fs)
      }
      _updateFloat2ForUniform(ss, Qs, fs) {
        Ds._TempBuffer[0] = Qs, Ds._TempBuffer[1] = fs, this.updateUniform(ss, Ds._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ss + ws, Qs, fs, Ts)
      }
      _updateFloat3ForUniform(ss, Qs, fs, Ts) {
        Ds._TempBuffer[0] = Qs, Ds._TempBuffer[1] = fs, Ds._TempBuffer[2] = Ts, this.updateUniform(ss, Ds._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ss + Ds, Qs, fs, Ts, ws)
      }
      _updateFloat4ForUniform(ss, Qs, fs, Ts, ws) {
        Ds._TempBuffer[0] = Qs, Ds._TempBuffer[1] = fs, Ds._TempBuffer[2] = Ts, Ds._TempBuffer[3] = ws, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ss]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ss + fs, Qs);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ss + fs, Qs);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ss + fs, Qs);
            break;
          default:
            this._currentEffect.setFloatArray(ss + fs, Qs)
        }
      }
      _updateFloatArrayForUniform(ss, Qs) {
        this.updateUniformArray(ss, Qs, Qs.length)
      }
      _updateArrayForEffect(ss, Qs) {
        this._currentEffect.setArray(ss, Qs)
      }
      _updateArrayForUniform(ss, Qs) {
        this.updateUniformArray(ss, Qs, Qs.length)
      }
      _updateIntArrayForEffect(ss, Qs) {
        this._currentEffect.setIntArray(ss, Qs)
      }
      _updateIntArrayForUniform(ss, Qs) {
        Ds._TempBufferInt32View.set(Qs), this.updateUniformArray(ss, Ds._TempBuffer, Qs.length)
      }
      _updateUIntArrayForEffect(ss, Qs) {
        this._currentEffect.setUIntArray(ss, Qs)
      }
      _updateUIntArrayForUniform(ss, Qs) {
        Ds._TempBufferUInt32View.set(Qs), this.updateUniformArray(ss, Ds._TempBuffer, Qs.length)
      }
      _updateMatrixForEffect(ss, Qs) {
        this._currentEffect.setMatrix(ss, Qs)
      }
      _updateMatrixForUniform(ss, Qs) {
        this._cacheMatrix(ss, Qs) && this.updateUniform(ss, Qs.aDs(), 16)
      }
      _updateMatricesForEffect(ss, Qs) {
        this._currentEffect.setMatrices(ss, Qs)
      }
      _updateMatricesForUniform(ss, Qs) {
        this.updateUniform(ss, Qs, Qs.length)
      }
      _updateVector3ForEffect(ss, Qs) {
        this._currentEffect.setVector3(ss, Qs)
      }
      _updateVector3ForUniform(ss, Qs) {
        Ds._TempBuffer[0] = Qs.x, Ds._TempBuffer[1] = Qs.y, Ds._TempBuffer[2] = Qs.z, this.updateUniform(ss, Ds._TempBuffer, 3)
      }
      _updateVector4ForEffect(ss, Qs) {
        this._currentEffect.setVector4(ss, Qs)
      }
      _updateVector4ForUniform(ss, Qs) {
        Ds._TempBuffer[0] = Qs.x, Ds._TempBuffer[1] = Qs.y, Ds._TempBuffer[2] = Qs.z, Ds._TempBuffer[3] = Qs.w, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      _updateColor3ForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ss + fs, Qs)
      }
      _updateColor3ForUniform(ss, Qs) {
        Ds._TempBuffer[0] = Qs.r, Ds._TempBuffer[1] = Qs.g, Ds._TempBuffer[2] = Qs.b, this.updateUniform(ss, Ds._TempBuffer, 3)
      }
      _updateColor4ForEffect(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ss + Ts, Qs, fs)
      }
      _updateDirectColor4ForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ss + fs, Qs)
      }
      _updateColor4ForUniform(ss, Qs, fs) {
        Ds._TempBuffer[0] = Qs.r, Ds._TempBuffer[1] = Qs.g, Ds._TempBuffer[2] = Qs.b, Ds._TempBuffer[3] = fs, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ss, Qs) {
        Ds._TempBuffer[0] = Qs.r, Ds._TempBuffer[1] = Qs.g, Ds._TempBuffer[2] = Qs.b, Ds._TempBuffer[3] = Qs.a, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      _updateIntForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ss + fs, Qs)
      }
      _updateIntForUniform(ss, Qs) {
        Ds._TempBufferInt32View[0] = Qs, this.updateUniform(ss, Ds._TempBuffer, 1)
      }
      _updateInt2ForEffect(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ss + Ts, Qs, fs)
      }
      _updateInt2ForUniform(ss, Qs, fs) {
        Ds._TempBufferInt32View[0] = Qs, Ds._TempBufferInt32View[1] = fs, this.updateUniform(ss, Ds._TempBuffer, 2)
      }
      _updateInt3ForEffect(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ss + ws, Qs, fs, Ts)
      }
      _updateInt3ForUniform(ss, Qs, fs, Ts) {
        Ds._TempBufferInt32View[0] = Qs, Ds._TempBufferInt32View[1] = fs, Ds._TempBufferInt32View[2] = Ts, this.updateUniform(ss, Ds._TempBuffer, 3)
      }
      _updateInt4ForEffect(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ss + Ds, Qs, fs, Ts, ws)
      }
      _updateInt4ForUniform(ss, Qs, fs, Ts, ws) {
        Ds._TempBufferInt32View[0] = Qs, Ds._TempBufferInt32View[1] = fs, Ds._TempBufferInt32View[2] = Ts, Ds._TempBufferInt32View[3] = ws, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      _updateUIntForEffect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ss + fs, Qs)
      }
      _updateUIntForUniform(ss, Qs) {
        Ds._TempBufferUInt32View[0] = Qs, this.updateUniform(ss, Ds._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ss + Ts, Qs, fs)
      }
      _updateUInt2ForUniform(ss, Qs, fs) {
        Ds._TempBufferUInt32View[0] = Qs, Ds._TempBufferUInt32View[1] = fs, this.updateUniform(ss, Ds._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ss + ws, Qs, fs, Ts)
      }
      _updateUInt3ForUniform(ss, Qs, fs, Ts) {
        Ds._TempBufferUInt32View[0] = Qs, Ds._TempBufferUInt32View[1] = fs, Ds._TempBufferUInt32View[2] = Ts, this.updateUniform(ss, Ds._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ss + Ds, Qs, fs, Ts, ws)
      }
      _updateUInt4ForUniform(ss, Qs, fs, Ts, ws) {
        Ds._TempBufferUInt32View[0] = Qs, Ds._TempBufferUInt32View[1] = fs, Ds._TempBufferUInt32View[2] = Ts, Ds._TempBufferUInt32View[3] = ws, this.updateUniform(ss, Ds._TempBuffer, 4)
      }
      setTexture(ss, Qs) {
        this._currentEffect.setTexture(ss, Qs)
      }
      setTextureArray(ss, Qs) {
        this._currentEffect.setTextureArray(ss, Qs)
      }
      bindTexture(ss, Qs) {
        this._currentEffect._bindTexture(ss, Qs)
      }
      updateUniformDirectly(ss, Qs) {
        this.updateUniform(ss, Qs, Qs.length), this.update()
      }
      bindToEffect(ss, Qs) {
        this._currentEffect = ss, this._currentEffectName = Qs
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ss) {
        if (!this._buffers) return this._buffer === ss;
        for (let Qs = 0; Qs < this._buffers.length; ++Qs) {
          if (this._buffers[Qs][0] === ss) return this._bufferIndex = Qs, this._buffer = ss, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[Qs][1] && (this._bufferData.set(this._buffers[Qs][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ss) {
        return void 0 !== this._uniformLocations[ss]
      }
      dispose() {
        if (this._noUBO) return;
        const ss = this._engine._uniformBuffers,
          Qs = ss.indexOf(this);
        if (-1 !== Qs && (ss[Qs] = ss[ss.length - 1], ss.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ss = 0; ss < this._buffers.length; ++ss) {
            const Qs = this._buffers[ss][0];
            this._engine._releaseBuffer(Qs)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Ds._MAX_UNIFORM_SIZE = 256, Ds._TempBuffer = new Float32Array(Ds._MAX_UNIFORM_SIZE), Ds._TempBufferInt32View = new Int32Array(Ds._TempBuffer.buffer), Ds._TempBufferUInt32View = new Uint32Array(Ds._TempBuffer.buffer)
  },
  42315: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42320);
    class ws extends Ts.b {
      constructor(ss) {
        super(), this._buffer = ss
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  42411: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      f: () => vs
    });
    const Ts = "__bjs_serializable__",
      ws = new WeakMap;

    function Ds(ss, Qs) {
      return Object.prototype.hasOwnProperty.call(ss, Qs)
    }
    const Ks = function() {
      let ss = Symbol.metadata;
      return ss || (ss = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ss
      })), ss
    }();

    function ls(ss) {
      return "function" === typeof ss ? ss : ss?.constructor
    }

    function Fs(ss) {
      if (!ss) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Ks)}) polyfill must run before decorated classes are evaluated.`);
      return Ds(ss, Ts) || (ss[Ts] = {}), ss[Ts]
    }

    function vs(ss) {
      const Qs = ls(ss),
        fs = Qs ? Qs[Ks] : void 0;
      if (!fs) return {};
      const Fs = ws.get(fs);
      if (Fs) return Fs;
      const vs = {},
        Us = [];
      let Hs = fs;
      for (; Hs;) Us.push(Hs), Hs = Object.getPrototypeOf(Hs);
      for (const ws of Us)
        if (Ds(ws, Ts)) {
          const ss = ws[Ts];
          for (const Qs in ss) vs[Qs] = ss[Qs]
        } return ws.set(fs, vs), vs
    }
  },
  42406: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => ls,
      D: () => Us,
      F: () => Hs,
      J: () => Ks,
      d: () => ns,
      h: () => Ds,
      i: () => es,
      l: () => Bs,
      p: () => Fs,
      q: () => Os,
      u: () => vs,
      x: () => Ms,
      y: () => as,
      z: () => As
    });
    var Ts = fs(42411);

    function ws(ss, Qs) {
      return (fs, ws) => {
        if (!ws.metadata) return;
        const Ds = String(ws.name),
          Ks = (0, Ts.c)(ws.metadata);
        Ks[Ds] || (Ks[Ds] = {
          type: ss,
          sourceName: Qs
        })
      }
    }

    function Ds(ss) {
      return function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (fs, Ts) => {
          const ws = Qs || "_" + String(Ts.name);
          return {
            init(ss) {
              return void 0 === ss && ws in this || (this[ws] = ss), ss
            },
            get() {
              return this[ws]
            },
            set(Qs) {
              "function" === typeof this[ws]?.equals && this[ws].equals(Qs) || this[ws] !== Qs && (this[ws] = Qs, this[ss]())
            }
          }
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ks(ss) {
      return ws(0, ss)
    }

    function ls(ss) {
      return ws(1, ss)
    }

    function Fs(ss) {
      return ws(2, ss)
    }

    function vs(ss) {
      return ws(3, ss)
    }

    function Us(ss) {
      return ws(4, ss)
    }

    function Hs(ss) {
      return ws(5, ss)
    }

    function as(ss) {
      return ws(6, ss)
    }

    function Bs(ss) {
      return ws(7, ss)
    }

    function Os(ss) {
      return ws(8, ss)
    }

    function As(ss) {
      return ws(10, ss)
    }

    function Ms(ss) {
      return ws(12, ss)
    }

    function ys(ss, Qs, fs) {
      const Ts = String(Qs.name);
      let ws = null;
      const Ds = function() {
        if (null === ws) {
          ws = ss, "undefined" !== typeof _native && _native[Ts] && (ws = fs(_native[Ts], ss));
          const Ks = this && (Qs.static ? this : Object.getPrototypeOf(this));
          Ks?.[Ts] === Ds && (Ks[Ts] = ws)
        }
        for (var Ks = arguments.length, ls = new Array(Ks), Fs = 0; Fs < Ks; Fs++) ls[Fs] = arguments[Fs];
        return ws.apply(this, ls)
      };
      return Ds
    }

    function es(ss, Qs) {
      return ys(ss, Qs, (ss => ss))
    }

    function ns(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (fs, Ts) => {
        const ws = Qs || "_" + String(Ts.name);
        return {
          get() {
            return this[ws]?.value
          },
          set(Qs) {
            "function" === typeof this[ws]?.value?.equals && this[ws].value.equals(Qs) || this[ws].value !== Qs && (this[ws].value = Qs, this[ss]())
          }
        }
      }
    }
    es.filter = function(ss) {
      return (Qs, fs) => ys(Qs, fs, ((Qs, fs) => function() {
        for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
        return ss(...ws) ? Qs(...ws) : fs.apply(this, ws)
      }))
    }
  },
  42422: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(42282),
      ws = fs(42425),
      Ds = fs(39168),
      Ks = fs(39049),
      ls = fs(42411);
    const Fs = function(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Ds = ss();
      ws.d && ws.d.HasTags(Qs) && ws.d.AddTagsTo(Ds, ws.d.GetTags(Qs, !0));
      const Ks = (0, ls.f)(Ds),
        Fs = {};
      for (const ws in Ks) {
        const ss = Ks[ws],
          ls = Qs[ws],
          Us = ss.type;
        if (void 0 !== ls && null !== ls && ("uniqueId" !== ws || vs.AllowLoadingUniqueId)) switch (Us) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof ls.slice ? Ds[ws] = ls.slice() : Ds[ws] = ls;
            break;
          case 1:
            Ts.cloneTexturesOnlyOnce && Fs[ls.uniqueId] ? Ds[ws] = Fs[ls.uniqueId] : (Ds[ws] = fs || ls.isRenderTarget ? ls : ls.clone(), Fs[ls.uniqueId] = Ds[ws]);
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
            Ds[ws] = fs ? ls : ls.clone()
        }
      }
      return Ds
    };
    class vs {
      static AppendSerializedAnimations(ss, Qs) {
        if (ss.animations) {
          Qs.animations = [];
          for (let fs = 0; fs < ss.animations.length; fs++) {
            const Ts = ss.animations[fs];
            Qs.animations.push(Ts.serialize())
          }
        }
      }
      static Serialize(ss, Qs) {
        Qs || (Qs = {}), ws.d && (Qs.tags = ws.d.GetTags(ss));
        const fs = (0, ls.f)(ss);
        for (const Ts in fs) {
          const ws = fs[Ts],
            Ds = ws.sourceName || Ts,
            Ks = ws.type,
            ls = ss[Ts];
          if (void 0 !== ls && null !== ls && ("uniqueId" !== Ts || vs.AllowLoadingUniqueId)) switch (Ks) {
            case 0:
              Array.isArray(ls) ? Qs[Ds] = ls.slice() : Qs[Ds] = ls;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              Qs[Ds] = ls.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              Qs[Ds] = ls.aDs();
              break;
            case 6:
            case 11:
              Qs[Ds] = ls.id
          }
        }
        return Qs
      }
      static ParseProperties(ss, Qs, fs, Ts) {
        Ts || (Ts = "");
        const ws = (0, ls.f)(Qs);
        for (const ls in ws) {
          const Fs = ws[ls],
            Us = ss[Fs.sourceName || ls],
            Hs = Fs.type;
          if (void 0 !== Us && null !== Us && ("uniqueId" !== ls || vs.AllowLoadingUniqueId)) {
            const ss = Qs;
            switch (Hs) {
              case 0:
                ss[ls] = Us;
                break;
              case 1:
                fs && (ss[ls] = vs._TextureParser(Us, fs, Ts));
                break;
              case 2:
                ss[ls] = Ds.d.FromArray(Us);
                break;
              case 3:
                ss[ls] = vs._FresnelParametersParser(Us);
                break;
              case 4:
                ss[ls] = Ks.k.FromArray(Us);
                break;
              case 5:
                ss[ls] = Ks.m.FromArray(Us);
                break;
              case 6:
                fs && (ss[ls] = fs.getLastMeshById(Us));
                break;
              case 7:
                ss[ls] = vs._ColorCurvesParser(Us);
                break;
              case 8:
                ss[ls] = Ds.e.FromArray(Us);
                break;
              case 9:
                ss[ls] = vs._ImageProcessingConfigurationParser(Us);
                break;
              case 10:
                ss[ls] = Ks.d.FromArray(Us);
                break;
              case 11:
                fs && (ss[ls] = fs.getCameraById(Us));
                break;
              case 12:
                ss[ls] = Ks.c.FromArray(Us);
                break;
              case 13:
                ss[ls] = Ks.n.FromArray(Us)
            }
          }
        }
      }
      static Parse(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ds = ss();
        return ws.d && ws.d.AddTagsTo(Ds, Qs.tags), vs.ParseProperties(Qs, Ds, fs, Ts), Ds
      }
      static Clone(ss, Qs) {
        return Fs(ss, Qs, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ss, Qs) {
        return Fs(ss, Qs, !0)
      }
    }
    vs.AllowLoadingUniqueId = !1, vs._ImageProcessingConfigurationParser = ss => {
      throw (0, Ts.i)("ImageProcessingConfiguration")
    }, vs._FresnelParametersParser = ss => {
      throw (0, Ts.i)("FresnelParameters")
    }, vs._ColorCurvesParser = ss => {
      throw (0, Ts.i)("ColorCurves")
    }, vs._TextureParser = (ss, Qs, fs) => {
      throw (0, Ts.i)("Texture")
    }
  },
  42350: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(42301);
    class ws {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = ws.Enabled, this._lastSecValueCount++
      }
      addCount(ss, Qs) {
        ws.Enabled && (this._current += ss, this._hasCurrentValue = !0, Qs && this._fetchResult())
      }
      beginMonitoring() {
        ws.Enabled && (this._startMonitoringTime = Ts.d.Now)
      }
      endMonitoring() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!ws.Enabled) return;
        ss && this.fetchNewFrame();
        const Qs = Ts.d.Now;
        this._current = Qs - this._startMonitoringTime, this._hasCurrentValue = !0, ss && this._fetchResult()
      }
      NH() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ss = Ts.d.Now;
        ss - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ss, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    ws.Enabled = !0
  },
  42498: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ts
    });
    class Ts {
      constructor(ss) {
        this.length = 0, this.data = new Array(ss), this._id = Ts._GlobalId++
      }
      push(ss) {
        this.data[this.length++] = ss, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ss) {
        for (let Qs = 0; Qs < this.length; Qs++) ss(this.data[Qs])
      }
      sort(ss) {
        this.data.sort(ss)
      }
      reset() {
        this.length = 0
      }
      dispose() {
        this.reset(), this.data && (this.data.length = 0)
      }
      concat(ss) {
        if (0 !== ss.length) {
          this.length + ss.length > this.data.length && (this.data.length = 2 * (this.length + ss.length));
          for (let Qs = 0; Qs < ss.length; Qs++) this.data[this.length++] = (ss.data || ss)[Qs]
        }
      }
      indexOf(ss) {
        const Qs = this.data.indexOf(ss);
        return Qs >= this.length ? -1 : Qs
      }
      contains(ss) {
        return -1 !== this.indexOf(ss)
      }
    }
    Ts._GlobalId = 0;
    class ws extends Ts {
      constructor() {
        super(...arguments), this._duplicateId = 0
      }
      push(ss) {
        super.push(ss), ss.__smartArrayFlags || (ss.__smartArrayFlags = {}), ss.__smartArrayFlags[this._id] = this._duplicateId
      }
      pushNoDuplicate(ss) {
        return (!ss.__smartArrayFlags || ss.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(ss), !0)
      }
      reset() {
        super.reset(), this._duplicateId++
      }
      concatWithNoDuplicate(ss) {
        if (0 !== ss.length) {
          this.length + ss.length > this.data.length && (this.data.length = 2 * (this.length + ss.length));
          for (let Qs = 0; Qs < ss.length; Qs++) {
            const fs = (ss.data || ss)[Qs];
            this.pushNoDuplicate(fs)
          }
        }
      }
    }
  },
  42425: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    class Ts {
      static Eval(ss, Qs) {
        return "true" === (ss = ss.match(/\([^()]*\)/g) ? ss.replace(/\([^()]*\)/g, (ss => (ss = ss.slice(1, ss.length - 1), Ts._HandleParenthesisContent(ss, Qs)))) : Ts._HandleParenthesisContent(ss, Qs)) || "false" !== ss && Ts.Eval(ss, Qs)
      }
      static _HandleParenthesisContent(ss, Qs) {
        let fs;
        Qs = Qs || (ss => "true" === ss);
        const ws = ss.split("||");
        for (const Ds in ws)
          if (Object.prototype.hasOwnProperty.call(ws, Ds)) {
            let ss = Ts._SimplifyNegation(ws[Ds].trim());
            const Ks = ss.split("&&");
            if (Ks.length > 1)
              for (let ws = 0; ws < Ks.length; ++ws) {
                const Ds = Ts._SimplifyNegation(Ks[ws].trim());
                if (fs = "true" !== Ds && "false" !== Ds ? "!" === Ds[0] ? !Qs(Ds.substring(1)) : Qs(Ds) : "true" === Ds, !fs) {
                  ss = "false";
                  break
                }
              }
            if (fs || "true" === ss) {
              fs = !0;
              break
            }
            fs = "true" !== ss && "false" !== ss ? "!" === ss[0] ? !Qs(ss.substring(1)) : Qs(ss) : "true" === ss
          } return fs ? "true" : "false"
      }
      static _SimplifyNegation(ss) {
        return "!true" === (ss = (ss = ss.replace(/^[\s!]+/, (ss => (ss = ss.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ss = "false" : "!false" === ss && (ss = "true"), ss
      }
    }
    class ws {
      static EnableFor(ss) {
        ss._tags = ss._tags || {}, ss.hasTags = () => ws.HasTags(ss), ss.addTags = Qs => ws.AddTagsTo(ss, Qs), ss.removeTags = Qs => ws.RemoveTagsFrom(ss, Qs), ss.matchesTagsQuery = Qs => ws.MatchesQuery(ss, Qs)
      }
      static DisableFor(ss) {
        delete ss._tags, delete ss.hasTags, delete ss.addTags, delete ss.removeTags, delete ss.matchesTagsQuery
      }
      static HasTags(ss) {
        if (!ss._tags) return !1;
        const Qs = ss._tags;
        for (const fs in Qs)
          if (Object.prototype.hasOwnProperty.call(Qs, fs)) return !0;
        return !1
      }
      static GetTags(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss._tags) return null;
        if (Qs) {
          const Qs = [];
          for (const fs in ss._tags) Object.prototype.hasOwnProperty.call(ss._tags, fs) && !0 === ss._tags[fs] && Qs.push(fs);
          return Qs.join(" ")
        }
        return ss._tags
      }
      static AddTagsTo(ss, Qs) {
        if (!Qs) return;
        if ("string" !== typeof Qs) return;
        const fs = Qs.split(" ");
        for (const Ts of fs) ws._AddTagTo(ss, Ts)
      }
      static _AddTagTo(ss, Qs) {
        "" !== (Qs = Qs.trim()) && "true" !== Qs && "false" !== Qs && (Qs.match(/[\s]/) || Qs.match(/^([!]|([|]|[&]){2})/) || (ws.EnableFor(ss), ss._tags[Qs] = !0))
      }
      static RemoveTagsFrom(ss, Qs) {
        if (!ws.HasTags(ss)) return;
        const fs = Qs.split(" ");
        for (const Ts in fs) ws._RemoveTagFrom(ss, fs[Ts])
      }
      static _RemoveTagFrom(ss, Qs) {
        delete ss._tags[Qs]
      }
      static MatchesQuery(ss, Qs) {
        return void 0 === Qs || ("" === Qs ? ws.HasTags(ss) : Ts.Eval(Qs, (Qs => ws.HasTags(ss) && ss._tags[Qs])))
      }
    }
  },
  42541: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(42534),
      ws = fs(39081);
    class Ds {
      constructor(ss) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new ws.e, this._scene = ss
      }
      _prepareBuffers() {
        if (this._vertexBuffers[Ts.n.PositionKind]) return;
        const ss = [];
        ss.push(1, 1), ss.push(-1, 1), ss.push(-1, -1), ss.push(1, -1), this._vertexBuffers[Ts.n.PositionKind] = new Ts.n(this._scene.tO(), ss, Ts.n.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ss = [];
        ss.push(0), ss.push(1), ss.push(2), ss.push(0), ss.push(2), ss.push(3), this._indexBuffer = this._scene.tO().createIndexBuffer(ss)
      }
      _getActivePostProcesses(ss) {
        const Qs = this._activePostProcesses;
        Qs.length = 0;
        for (let fs = 0; fs < ss.length; fs++) {
          const Ts = ss[fs];
          Ts && Qs.push(Ts)
        }
        return Qs
      }
      _rebuild() {
        const ss = this._vertexBuffers[Ts.n.PositionKind];
        ss && (ss._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const fs = this._scene.activeCamera;
        return !!fs && (Qs = Qs || this._getActivePostProcesses(fs._postProcesses), !(!Qs || 0 === Qs.length || !this._scene.postProcessesEnabled) && (Qs[0].activate(fs, ss, null !== Qs && void 0 !== Qs), !0))
      }
      directRender(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.length;
        const ls = this._scene.tO();
        for (let Fs = 0; Fs < Ks; Fs++) {
          Fs < ss.length - 1 ? ss[Fs + 1].activate(this._scene.activeCamera || this._scene, Qs?.texture) : (Qs ? ls.bindFramebuffer(Qs, Ts, void 0, void 0, fs, ws) : Ds || ls.restoreDefaultFramebuffer(), ls._debugInsertMarker?.(`post process ${ss[Fs].name} output`));
          const Ks = ss[Fs],
            vs = Ks.apply();
          vs && (Ks.onBeforeRenderObservable.notifyObservers(vs), this._prepareBuffers(), ls.bindBuffers(this._vertexBuffers, this._indexBuffer, vs), ls.drawElementsType(0, 0, 6), Ks.onAfterRenderObservable.notifyObservers(vs))
        }
        ls.setDepthBuffer(!0), ls.setDepthWrite(!0)
      }
      _finalizeFrame(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ds = this._scene.activeCamera;
        if (!Ds) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Ts = Ts || this._getActivePostProcesses(Ds._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Ks = this._scene.tO();
        for (let ls = 0, Fs = Ts.length; ls < Fs; ls++) {
          const vs = Ts[ls];
          if (ls < Fs - 1 ? vs._outputTexture = Ts[ls + 1].activate(Ds, Qs?.texture) : (Qs ? (Ks.bindFramebuffer(Qs, fs, void 0, void 0, ws), vs._outputTexture = Qs) : (Ks.restoreDefaultFramebuffer(), vs._outputTexture = null), Ks._debugInsertMarker?.(`post process ${Ts[ls].name} output`)), ss) break;
          const Us = vs.apply();
          Us && (vs.onBeforeRenderObservable.notifyObservers(Us), this._prepareBuffers(), Ks.bindBuffers(this._vertexBuffers, this._indexBuffer, Us), Ks.drawElementsType(0, 0, 6), vs.onAfterRenderObservable.notifyObservers(Us))
        }
        Ks.setDepthBuffer(!0), Ks.setDepthWrite(!0), Ks.setAlphaMode(0)
      }
      dispose() {
        const ss = this._vertexBuffers[Ts.n.PositionKind];
        ss && (ss.dispose(), this._vertexBuffers[Ts.n.PositionKind] = null), this._indexBuffer && (this._scene.tO()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  42555: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs
    });
    var Ts = fs(42498),
      ws = fs(39049);
    const Ds = [],
      Ks = [];
    let ls = !1;

    function Fs(ss, Qs) {
      for (; ss.length < Qs;) ss.push(void 0)
    }
    class vs {
      set opaqueSortCompareFn(ss) {
        this._opaqueSortCompareFn = ss || vs.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ss) {
        this._alphaTestSortCompareFn = ss || vs.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ss) {
        this._transparentSortCompareFn = ss || vs.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ss, this._opaqueSubMeshes = new Ts.g(256), this._transparentSubMeshes = new Ts.g(256), this._alphaTestSubMeshes = new Ts.g(256), this._depthOnlySubMeshes = new Ts.g(256), this._particleSystems = new Ts.g(256), this._spriteManagers = new Ts.g(256), this._empty = !0, this._edgesRenderers = new Ts.c(16), this.disableDepthPrePass = !1, this._scene = Qs, this.opaqueSortCompareFn = fs, this.alphaTestSortCompareFn = ws, this.transparentSortCompareFn = Ds
      }
      render(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ls = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fs = arguments.length > 8 ? arguments[8] : void 0;
        if (ss) return void ss(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const vs = this._scene.tO();
        ws && 0 !== this._depthOnlySubMeshes.length && (vs.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), vs.setColorWrite(!0)), Ds && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Ks && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const Us = vs.getStencilBuffer();
        if (vs.setStencilBuffer(!1), Qs && this._renderSprites(), fs && this._renderParticles(Ts), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), ls && (Fs || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (vs.setStencilBuffer(Us), Fs) Fs(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ss = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ss.length && this._renderTransparent(ss)
          } else this._renderTransparent(this._transparentSubMeshes);
          vs.setAlphaMode(0)
        }
        if (vs.setStencilBuffer(!1), Ds && this._edgesRenderers.length) {
          for (let ss = 0; ss < this._edgesRenderers.length; ss++) this._edgesRenderers.data[ss].render();
          vs.setAlphaMode(0)
        }
        vs.setStencilBuffer(Us)
      }
      _renderOpaqueSorted(ss) {
        vs._RenderSorted(ss, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ss) {
        vs._RenderSorted(ss, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ss) {
        vs._RenderSorted(ss, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ss, Qs, fs, Ts, Ds) {
        let Us, Hs = 0;
        const as = fs ? fs.globalPosition : vs._ZeroVector;
        if (Ts && Qs !== vs.PainterSortCompare)
          for (; Hs < ss.length; Hs++) Us = ss.data[Hs], Us._alphaIndex = Us.getMesh().alphaIndex, Us._distanceToCamera = ws.m.Distance(Us.XV().NFs.centerWorld, as);
        const Bs = ss.length;
        let Os = ss.data;
        const As = Bs !== Os.length && !ls;
        if (As) {
          for (ls = !0, Fs(Ks, Bs), Hs = 0; Hs < Bs; Hs++) Ks[Hs] = Os[Hs];
          Os = Ks
        } else Bs !== Os.length && (Os = Os.slice(0, Bs));
        try {
          Qs && vs._StableSort(Os, Bs, Qs), vs._DrawSorted(Os, Bs, Ts, Ds)
        } finally {
          As && (Ks.fill(void 0, 0, Bs), ls = !1)
        }
      }
      static _DrawSorted(ss, Qs, fs, Ts) {
        let ws;
        const Ds = ss[0].getMesh().Rm();
        for (let Ks = 0; Ks < Qs; Ks++) {
          if (ws = ss[Ks], Ds._activeMeshesFrozenButKeepClipping && !ws.isInFrustum(Ds._frustumPlanes)) continue;
          let Qs = !1;
          if (fs) {
            const ss = ws.pO();
            if (ss && ss.needDepthPrePass && !Ts) {
              Qs = !0;
              const fs = ss.Rm().tO();
              fs.setColorWrite(!1), fs.setAlphaMode(0), ws.render(!1), fs.setColorWrite(!0)
            }
          }
          const ls = ws._renderingMesh;
          !Qs && ls._renderRunFollower(ws, fs) || ws.render(fs)
        }
      }
      static _StableSort(ss, Qs, fs) {
        for (let Ts = 0; Ts < Qs; Ts += 16) {
          const ws = Math.min(Ts + 16, Qs);
          for (let Qs = Ts + 1; Qs < ws; Qs++) {
            const ws = ss[Qs];
            let Ds = Ts,
              Ks = Qs;
            for (; Ds < Ks;) {
              const Qs = Ds + Ks >>> 1;
              fs(ws, ss[Qs]) < 0 ? Ks = Qs : Ds = Qs + 1
            }
            for (let fs = Qs; fs > Ds; fs--) ss[fs] = ss[fs - 1];
            ss[Ds] = ws
          }
        }
        if (!(Qs <= 16)) {
          Fs(Ds, Qs);
          try {
            let Ts = ss,
              ws = Ds;
            for (let ss = 16; ss < Qs; ss *= 2) {
              for (let Ks = 0; Ks < Qs; Ks += 2 * ss) {
                const Ds = Math.min(Ks + ss, Qs),
                  ls = Math.min(Ks + 2 * ss, Qs);
                let Fs = Ks,
                  vs = Ds,
                  Us = Ks;
                if (Ds < ls && fs(Ts[Ds], Ts[Ds - 1]) < 0)
                  for (; Fs < Ds && vs < ls;) ws[Us++] = fs(Ts[vs], Ts[Fs]) < 0 ? Ts[vs++] : Ts[Fs++];
                for (; Fs < Ds;) ws[Us++] = Ts[Fs++];
                for (; vs < ls;) ws[Us++] = Ts[vs++]
              }
              const Ds = ws;
              ws = Ts, Ts = Ds
            }
            if (Ts !== ss)
              for (let fs = 0; fs < Qs; fs++) ss[fs] = Ts[fs]
          } finally {
            Ds.fill(void 0, 0, Qs)
          }
        }
      }
      static defaultTransparentSortCompare(ss, Qs) {
        return ss._alphaIndex > Qs._alphaIndex ? 1 : ss._alphaIndex < Qs._alphaIndex ? -1 : vs.backToFrontSortCompare(ss, Qs)
      }
      static backToFrontSortCompare(ss, Qs) {
        return ss._distanceToCamera < Qs._distanceToCamera ? 1 : ss._distanceToCamera > Qs._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ss, Qs) {
        return ss._distanceToCamera < Qs._distanceToCamera ? -1 : ss._distanceToCamera > Qs._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ss, Qs) {
        const fs = ss.getMesh(),
          Ts = Qs.getMesh();
        return fs.material && Ts.material ? fs.material.uniqueId - Ts.material.uniqueId : fs.uniqueId - Ts.uniqueId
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
      dispatch(ss, Qs, fs) {
        void 0 === Qs && (Qs = ss.getMesh()), void 0 === fs && (fs = ss.pO()), null !== fs && void 0 !== fs && (fs.needAlphaBlendingForMesh(Qs) ? this._transparentSubMeshes.push(ss) : fs.needAlphaTestingForMesh(Qs) ? (fs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._alphaTestSubMeshes.push(ss)) : (fs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._opaqueSubMeshes.push(ss)), Qs._renderingGroup = this, Qs._edgesRenderer && Qs.isEnabled() && Qs.isVisible && Qs._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(Qs._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ss) {
        this._spriteManagers.push(ss), this._empty = !1
      }
      dispatchParticles(ss) {
        this._particleSystems.push(ss), this._empty = !1
      }
      _renderParticles(ss) {
        if (0 === this._particleSystems.length) return;
        const Qs = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let fs = 0; fs < this._particleSystems.length; fs++) {
          const Ts = this._particleSystems.data[fs];
          if (0 === (Qs && Qs.layerMask & Ts.layerMask)) continue;
          const ws = Ts.emitter;
          ws.position && ss && -1 === ss.indexOf(ws) || this._scene._activeParticles.addCount(Ts.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ss = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let Qs = 0; Qs < this._spriteManagers.length; Qs++) {
          const fs = this._spriteManagers.data[Qs];
          0 !== (ss && ss.layerMask & fs.layerMask) && fs.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    vs._ZeroVector = ws.m.Zero()
  },
  42552: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(42555);
    class ws {}
    class Ds {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss;
        for (const Qs of this._renderingGroups) Qs.disableDepthPrePass = ss
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ss) {
        ss !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ss, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ss of this._scene.meshes)
          if (ss.Zk)
            for (const Qs of ss.Zk) Qs._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ss of this._scene.spriteManagers) ss._wasDispatched = !1;
        for (const ss of this._scene.Lk) ss._wasDispatched = !1
      }
      constructor(ss) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new ws, this._maintainStateBetweenFrames = !1, this._scene = ss;
        for (let Qs = Ds.MIN_RENDERINGGROUPS; Qs < Ds.MAX_RENDERINGGROUPS; Qs++) this._autoClearDepthStencil[Qs] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ss) {
        const Qs = ss || 0;
        return this._prepareRenderingGroup(Qs), this._renderingGroups[Qs]
      }
      _clearDepthStencilBuffer() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.tO().clear(null, !1, ss, Qs), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ls = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Fs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vs = arguments.length > 8 ? arguments[8] : void 0,
          Us = arguments.length > 9 ? arguments[9] : void 0;
        const Hs = this._renderingGroupInfo;
        Hs.qA = this._scene, Hs.camera = this._scene.activeCamera, Hs.renderingManager = this;
        const as = Us ?? this._scene.spriteManagers;
        if (as && Ts)
          for (let Ds = 0; Ds < as.length; Ds++) {
            const ss = as[Ds];
            this.dispatchSprites(ss)
          }
        for (let Bs = Ds.MIN_RENDERINGGROUPS; Bs < Ds.MAX_RENDERINGGROUPS; Bs++) {
          this._depthStencilBufferAlreadyCleaned = Bs === Ds.MIN_RENDERINGGROUPS;
          const Us = this._renderingGroups[Bs];
          if (!Us || Us._empty) continue;
          const as = 1 << Bs;
          if (Hs.renderingGroupId = Bs, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Hs, as), Ds.AUTOCLEAR) {
            const ss = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(Bs) : this._autoClearDepthStencil[Bs];
            ss && ss.autoClear && this._clearDepthStencilBuffer(ss.depth, ss.stencil)
          }
          for (let ss = 0, Qs = this._scene._beforeRenderingGroupDrawStage; ss < Qs.length; ss++) {
            Qs[ss].action(Bs)
          }
          Us.render(ss, Ts, fs, Qs, ws, Ks, ls, Fs, vs);
          for (let ss = 0, Qs = this._scene._afterRenderingGroupDrawStage; ss < Qs.length; ss++) {
            Qs[ss].action(Bs)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Hs, as)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Ds.MIN_RENDERINGGROUPS; ss < Ds.MAX_RENDERINGGROUPS; ss++) {
            const Qs = this._renderingGroups[ss];
            Qs && Qs.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Ds.MIN_RENDERINGGROUPS; ss < Ds.MAX_RENDERINGGROUPS; ss++) {
            const Qs = this._renderingGroups[ss];
            Qs && Qs.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ss = Ds.MIN_RENDERINGGROUPS; ss < Ds.MAX_RENDERINGGROUPS; ss++) {
          const Qs = this._renderingGroups[ss];
          Qs && Qs.dispose()
        }
      }
      _prepareRenderingGroup(ss) {
        void 0 === this._renderingGroups[ss] && (this._renderingGroups[ss] = new Ts.d(ss, this._scene, this._customOpaqueSortCompareFn[ss], this._customAlphaTestSortCompareFn[ss], this._customTransparentSortCompareFn[ss]), this._renderingGroups[ss].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchSprites(ss))
      }
      dispatchParticles(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchParticles(ss))
      }
      dispatch(ss, Qs, fs) {
        void 0 === Qs && (Qs = ss.getMesh()), this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(Qs.renderingGroupId).dispatch(ss, Qs, fs))
      }
      setRenderingOrder(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ss] = Qs, this._customAlphaTestSortCompareFn[ss] = fs, this._customTransparentSortCompareFn[ss] = Ts, this._renderingGroups[ss]) {
          const Qs = this._renderingGroups[ss];
          Qs.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ss], Qs.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ss], Qs.transparentSortCompareFn = this._customTransparentSortCompareFn[ss]
        }
      }
      setRenderingAutoClearDepthStencil(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ss] = {
          autoClear: Qs,
          depth: fs,
          stencil: Ts
        }
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._autoClearDepthStencil[ss]
      }
    }
    Ds.MAX_RENDERINGGROUPS = 4, Ds.MIN_RENDERINGGROUPS = 0, Ds.AUTOCLEAR = !0
  },
  42306: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor(ss) {
        this._supportBlendParametersPerTarget = ss, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled = 0, this._isAlphaBlendDirty = !1, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1, this.reset()
      }
      get isDirty() {
        return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
      }
      get alphaBlend() {
        return this._numTargetEnabled > 0
      }
      set alphaBlend(ss) {
        this.setAlphaBlend(ss)
      }
      setAlphaBlend(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[Qs] !== ss && (ss ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[Qs] = ss, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ss, Qs, fs, Ts) {
        this._blendConstants[0] === ss && this._blendConstants[1] === Qs && this._blendConstants[2] === fs && this._blendConstants[3] === Ts || (this._blendConstants[0] = ss, this._blendConstants[1] = Qs, this._blendConstants[2] = fs, this._blendConstants[3] = Ts, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ss, Qs, fs, Ts) {
        const ws = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[ws + 0] === ss && this._blendFunctionParameters[ws + 1] === Qs && this._blendFunctionParameters[ws + 2] === fs && this._blendFunctionParameters[ws + 3] === Ts || (this._blendFunctionParameters[ws + 0] = ss, this._blendFunctionParameters[ws + 1] = Qs, this._blendFunctionParameters[ws + 2] = fs, this._blendFunctionParameters[ws + 3] = Ts, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ss, Qs) {
        const fs = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[fs + 0] === ss && this._blendEquationParameters[fs + 1] === Qs || (this._blendEquationParameters[fs + 0] = ss, this._blendEquationParameters[fs + 1] = Qs, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== Qs && (this._numTargets = Qs, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== fs && (this._blendDisabledTargetsMask = fs, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ss.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === Qs || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (Qs > 1 && 0 !== fs && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & fs) ? ss.enable(ss.BLEND) : ss.disable(ss.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ss.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ss.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const Ts = ss;
        if (this._isAlphaBlendDirty) {
          for (let ws = 0; ws < Qs; ws++) {
            const Qs = ws < this._numTargetEnabled ? ws : 0;
            this._alphaBlend[Qs] && 0 === (fs & 1 << ws) ? Ts.enableIndexed(ss.BLEND, ws) : Ts.disableIndexed(ss.BLEND, ws)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ss = 0; ss < Qs; ss++) {
            const Qs = ss < this._numTargetEnabled ? 4 * ss : 0;
            Ts.blendFuncSeparateIndexed(ss, this._blendFunctionParameters[Qs + 0], this._blendFunctionParameters[Qs + 1], this._blendFunctionParameters[Qs + 2], this._blendFunctionParameters[Qs + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ss = 0; ss < Qs; ss++) {
            const Qs = ss < this._numTargetEnabled ? 2 * ss : 0;
            Ts.blendEquationSeparateIndexed(ss, this._blendEquationParameters[Qs + 0], this._blendEquationParameters[Qs + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ss, Qs) {
        let fs = 32774;
        switch (ss) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Qs);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Qs);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Qs);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, Qs);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, Qs);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, Qs);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, Qs);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, Qs);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, Qs);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, Qs);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qs);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, Qs);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, Qs);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, Qs);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, Qs);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, Qs);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qs), fs = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, Qs), fs = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, Qs);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, Qs)
        }
        this.setAlphaEquationParameters(fs, fs, Qs)
      }
    }
  },
  42577: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {}
    Ts._IsPickingAvailable = !1
  },
  42486: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vf,
      d: () => lf
    });
    var Ts = fs(42490),
      ws = fs(42290),
      Ds = fs(42301),
      Ks = fs(39081),
      ls = fs(42498);
    class Fs {
      constructor() {
        this._count = 0, this._data = {}
      }
      RJ(ss) {
        this.clear(), ss.forEach(((ss, Qs) => this.add(ss, Qs)))
      }
      get(ss) {
        const Qs = this._data[ss];
        if (void 0 !== Qs) return Qs
      }
      getOrAddWithFactory(ss, Qs) {
        let fs = this.get(ss);
        return void 0 !== fs || (fs = Qs(ss), fs && this.add(ss, fs)), fs
      }
      getOrAdd(ss, Qs) {
        const fs = this.get(ss);
        return void 0 !== fs ? fs : (this.add(ss, Qs), Qs)
      }
      contains(ss) {
        return void 0 !== this._data[ss]
      }
      add(ss, Qs) {
        return void 0 === this._data[ss] && (this._data[ss] = Qs, ++this._count, !0)
      }
      set(ss, Qs) {
        return void 0 !== this._data[ss] && (this._data[ss] = Qs, !0)
      }
      getAndRemove(ss) {
        const Qs = this.get(ss);
        return void 0 !== Qs ? (delete this._data[ss], --this._count, Qs) : null
      }
      remove(ss) {
        return !!this.contains(ss) && (delete this._data[ss], --this._count, !0)
      }
      clear() {
        this._data = {}, this._count = 0
      }
      get count() {
        return this._count
      }
      forEach(ss) {
        for (const Qs in this._data) {
          ss(Qs, this._data[Qs])
        }
      }
      first(ss) {
        for (const Qs in this._data) {
          const fs = ss(Qs, this._data[Qs]);
          if (fs) return fs
        }
        return null
      }
    }
    var vs = fs(42425),
      Us = fs(39049),
      Hs = fs(42504),
      as = fs(42523),
      Bs = fs(42529);
    class Os {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.source = ss, this.pointerX = Qs, this.pointerY = fs, this.meshUnderPointer = Ts, this.sourceEvent = ws, this.additionalData = Ds
      }
      static CreateNew(ss, Qs, fs) {
        const Ts = ss.Rm();
        return new Os(ss, Ts.pointerX, Ts.pointerY, Ts.meshUnderPointer || ss, Qs, fs)
      }
      static CreateNewFromSprite(ss, Qs, fs, Ts) {
        return new Os(ss, Qs.pointerX, Qs.pointerY, Qs.meshUnderPointer, fs, Ts)
      }
      static CreateNewFromScene(ss, Qs) {
        return new Os(null, ss.pointerX, ss.pointerY, ss.meshUnderPointer, Qs)
      }
      static CreateNewFromPrimitive(ss, Qs, fs, Ts) {
        return new Os(ss, Qs.x, Qs.y, null, fs, Ts)
      }
    }
    var As = fs(42541),
      Ms = fs(42548),
      ys = fs(42552),
      es = fs(42559),
      ns = fs(42271),
      Ns = fs(39074),
      cs = fs(42282),
      Gs = fs(42568);
    class Cs {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ss in Cs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Cs.Triggers, ss)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ss in Cs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Cs.Triggers, ss)) {
            const Qs = parseInt(ss);
            if (Qs >= 1 && Qs <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ss) {
        for (const Qs in Cs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Cs.Triggers, Qs)) {
            if (parseInt(Qs) === ss) return !0
          } return !1
      }
    }
    Cs.Triggers = {};
    var ks, hs, Zs, Ls, ds, ts, rs, us = fs(42573);
    ! function(ss) {
      ss[ss.Generic = 0] = "Generic", ss[ss.Keyboard = 1] = "Keyboard", ss[ss.Mouse = 2] = "Mouse", ss[ss.Touch = 3] = "Touch", ss[ss.DualShock = 4] = "DualShock", ss[ss.Xbox = 5] = "Xbox", ss[ss.Switch = 6] = "Switch", ss[ss.DualSense = 7] = "DualSense"
    }(ks || (ks = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.Move = 12] = "Move"
    }(hs || (hs = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.DeltaHorizontal = 10] = "DeltaHorizontal", ss[ss.DeltaVertical = 11] = "DeltaVertical"
    }(Zs || (Zs = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Share = 8] = "Share", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Ls || (Ls = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Create = 8] = "Create", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(ds || (ds = {})),
    function(ss) {
      ss[ss.A = 0] = "A", ss[ss.B = 1] = "B", ss[ss.X = 2] = "X", ss[ss.Y = 3] = "Y", ss[ss.LB = 4] = "LB", ss[ss.RB = 5] = "RB", ss[ss.LT = 6] = "LT", ss[ss.RT = 7] = "RT", ss[ss.Back = 8] = "Back", ss[ss.Start = 9] = "Start", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.LStickXAxis = 17] = "LStickXAxis", ss[ss.LStickYAxis = 18] = "LStickYAxis", ss[ss.RStickXAxis = 19] = "RStickXAxis", ss[ss.RStickYAxis = 20] = "RStickYAxis"
    }(ts || (ts = {})),
    function(ss) {
      ss[ss.B = 0] = "B", ss[ss.A = 1] = "A", ss[ss.Y = 2] = "Y", ss[ss.X = 3] = "X", ss[ss.L = 4] = "L", ss[ss.R = 5] = "R", ss[ss.ZL = 6] = "ZL", ss[ss.ZR = 7] = "ZR", ss[ss.Minus = 8] = "Minus", ss[ss.Plus = 9] = "Plus", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.Capture = 17] = "Capture", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(rs || (rs = {}));
    var Is = fs(42575);
    class ps {
      static CreateDeviceEvent(ss, Qs, fs, Ts, ws, Ds, Ks) {
        switch (ss) {
          case ks.Keyboard:
            return this._CreateKeyboardEvent(fs, Ts, ws, Ds);
          case ks.Mouse:
            if (fs === hs.MouseWheelX || fs === hs.MouseWheelY || fs === hs.MouseWheelZ) return this._CreateWheelEvent(ss, Qs, fs, Ts, ws, Ds);
          case ks.Touch:
            return this._CreatePointerEvent(ss, Qs, fs, Ts, ws, Ds, Ks);
          default:
            throw `Unable to generate event for device ${ks[ss]}`
        }
      }
      static _CreatePointerEvent(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = this._CreateMouseEvent(ss, Qs, fs, Ts, ws, Ds);
        ss === ks.Mouse ? (ls.deviceType = ks.Mouse, ls.pointerId = 1, ls.pointerType = "mouse") : (ls.deviceType = ks.Touch, ls.pointerId = Ks ?? Qs, ls.pointerType = "touch");
        let Fs = 0;
        return Fs += ws.pollInput(ss, Qs, hs.LeftClick), Fs += 2 * ws.pollInput(ss, Qs, hs.RightClick), Fs += 4 * ws.pollInput(ss, Qs, hs.MiddleClick), ls.buttons = Fs, fs === hs.Move ? ls.type = "pointermove" : fs >= hs.LeftClick && fs <= hs.RightClick && (ls.type = 1 === Ts ? "pointerdown" : "pointerup", ls.button = fs - 2), ls
      }
      static _CreateWheelEvent(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this._CreateMouseEvent(ss, Qs, fs, Ts, ws, Ds);
        switch (Ks.pointerId = 1, Ks.type = "wheel", Ks.deltaMode = Is.c.DOM_DELTA_PIXEL, Ks.deltaX = 0, Ks.deltaY = 0, Ks.deltaZ = 0, fs) {
          case hs.MouseWheelX:
            Ks.deltaX = Ts;
            break;
          case hs.MouseWheelY:
            Ks.deltaY = Ts;
            break;
          case hs.MouseWheelZ:
            Ks.deltaZ = Ts
        }
        return Ks
      }
      static _CreateMouseEvent(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this._CreateEvent(Ds),
          ls = ws.pollInput(ss, Qs, hs.Horizontal),
          Fs = ws.pollInput(ss, Qs, hs.Vertical);
        return Ds ? (Ks.movementX = 0, Ks.movementY = 0, Ks.offsetX = Ks.movementX - Ds.getBoundingClientRect().x, Ks.offsetY = Ks.movementY - Ds.getBoundingClientRect().y) : (Ks.movementX = ws.pollInput(ss, Qs, 10), Ks.movementY = ws.pollInput(ss, Qs, 11), Ks.offsetX = 0, Ks.offsetY = 0), this._CheckNonCharacterKeys(Ks, ws), Ks.clientX = ls, Ks.clientY = Fs, Ks.x = ls, Ks.y = Fs, Ks.deviceType = ss, Ks.deviceSlot = Qs, Ks.inputIndex = fs, Ks
      }
      static _CreateKeyboardEvent(ss, Qs, fs, Ts) {
        const ws = this._CreateEvent(Ts);
        return this._CheckNonCharacterKeys(ws, fs), ws.deviceType = ks.Keyboard, ws.deviceSlot = 0, ws.inputIndex = ss, ws.type = 1 === Qs ? "keydown" : "keyup", ws.key = String.fromCharCode(ss), ws.keyCode = ss, ws
      }
      static _CheckNonCharacterKeys(ss, Qs) {
        const fs = Qs.isDeviceAvailable(ks.Keyboard),
          Ts = fs && 1 === Qs.pollInput(ks.Keyboard, 0, 18),
          ws = fs && 1 === Qs.pollInput(ks.Keyboard, 0, 17),
          Ds = fs && (1 === Qs.pollInput(ks.Keyboard, 0, 91) || 1 === Qs.pollInput(ks.Keyboard, 0, 92) || 1 === Qs.pollInput(ks.Keyboard, 0, 93)),
          Ks = fs && 1 === Qs.pollInput(ks.Keyboard, 0, 16);
        ss.altKey = Ts, ss.ctrlKey = ws, ss.metaKey = Ds, ss.shiftKey = Ks
      }
      static _CreateEvent(ss) {
        const Qs = {
          preventDefault: () => {}
        };
        return Qs.target = ss, Qs
      }
    }
    class xs {
      constructor(ss, Qs, fs) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ss, Qs, ((ss, Qs, Ts, ws) => {
          const Ds = ps.CreateDeviceEvent(ss, Qs, Ts, ws, this);
          fs(ss, Qs, Ds)
        })) : this._createDummyNativeInput()
      }
      pollInput(ss, Qs, fs) {
        return this._nativeInput.pollInput(ss, Qs, fs)
      }
      isDeviceAvailable(ss) {
        return ss === ks.Mouse || ss === ks.Touch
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
    const qs = Object.keys(hs).length / 2;
    class ms {
      constructor(ss, Qs, fs, ws) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Ts.k.IsSafari(), this._usingMacOs = (0, ns.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ss => {}, this._keyboardUpEvent = ss => {}, this._keyboardBlurEvent = ss => {}, this._pointerMoveEvent = ss => {}, this._pointerDownEvent = ss => {}, this._pointerUpEvent = ss => {}, this._pointerCancelEvent = ss => {}, this._pointerCancelTouch = ss => {}, this._pointerLeaveEvent = ss => {}, this._pointerWheelEvent = ss => {}, this._pointerBlurEvent = ss => {}, this._pointerMacOsChromeOutEvent = ss => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, ns.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, ns.g)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ss => {}, this._gamepadDisconnectedEvent = ss => {}, this._eventPrefix = Ts.k.GetPointerPrefix(ss), this._engine = ss, this._onDeviceConnected = Qs, this._onDeviceDisconnected = fs, this._onInputChanged = ws, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ss, Qs, fs) {
        const ws = this._inputs[ss][Qs];
        if (!ws) throw `Unable to find device ${ks[ss]}`;
        ss >= ks.DualShock && ss <= ks.DualSense && this._updateDevice(ss, Qs, fs);
        const Ds = ws[fs];
        if (void 0 === Ds) throw `Unable to find input ${fs} for device ${ks[ss]} in slot ${Qs}`;
        return fs === hs.Move && Ts.k.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Ds
      }
      isDeviceAvailable(ss) {
        return void 0 !== this._inputs[ss]
      }
      dispose() {
        this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
      }
      _enableEvents() {
        const ss = this?._engine.getInputElement();
        if (ss && (!this._eventsAttached || this._elementToAttachTo !== ss)) {
          if (this._disableEvents(), this._inputs)
            for (const ss of this._inputs)
              if (ss)
                for (const Qs in ss) {
                  const fs = ss[+Qs];
                  if (fs)
                    for (let ss = 0; ss < fs.length; ss++) fs[ss] = 0
                }
          this._elementToAttachTo = ss, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsAttached = !0, this._checkForConnectedDevices()
        }
      }
      _disableEvents() {
        this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.removeEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.removeEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.removeEventListener(this._wheelEventName, this._pointerWheelEvent), this._usingMacOs && this._isUsingChromium && this._elementToAttachTo.removeEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent), window.removeEventListener("gamepadconnected", this._gamepadConnectedEvent), window.removeEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)), this._pointerInputClearObserver && this._engine.onEndFrameObservable.remove(this._pointerInputClearObserver), this._eventsAttached = !1
      }
      _checkForConnectedDevices() {
        if (navigator.getGamepads) {
          const ss = navigator.getGamepads();
          for (const Qs of ss) Qs && this._addGamePad(Qs)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(ks.Mouse, 0, 0, 0)
      }
      _addGamePad(ss) {
        const Qs = this._getGamepadDeviceType(ss.id),
          fs = ss.index;
        this._gamepads = this._gamepads || new Array(ss.index + 1), this._registerDevice(Qs, fs, ss.buttons.length + ss.axes.length), this._gamepads[fs] = Qs
      }
      _addPointerDevice(ss, Qs, fs, Ts) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ss, Qs, qs);
        const ws = this._inputs[ss][Qs];
        ws[0] = fs, ws[1] = Ts
      }
      _registerDevice(ss, Qs, fs) {
        if (void 0 === Qs) throw `Unable to register device ${ks[ss]} to undefined slot.`;
        if (this._inputs[ss] || (this._inputs[ss] = {}), !this._inputs[ss][Qs]) {
          const Ts = new Array(fs);
          Ts.fill(0), this._inputs[ss][Qs] = Ts, this._onDeviceConnected(ss, Qs)
        }
      }
      _unregisterDevice(ss, Qs) {
        this._inputs[ss][Qs] && (delete this._inputs[ss][Qs], this._onDeviceDisconnected(ss, Qs))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ks.Keyboard, 0, 255));
          const Qs = this._inputs[ks.Keyboard][0];
          if (Qs) {
            Qs[ss.keyCode] = 1;
            const fs = ss;
            fs.inputIndex = ss.keyCode, this._usingMacOs && ss.metaKey && "Meta" !== ss.key && (this._metaKeys.includes(ss.keyCode) || this._metaKeys.push(ss.keyCode)), this._onInputChanged(ks.Keyboard, 0, fs)
          }
        }, this._keyboardUpEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(ks.Keyboard, 0, 255));
          const Qs = this._inputs[ks.Keyboard][0];
          if (Qs) {
            Qs[ss.keyCode] = 0;
            const fs = ss;
            if (fs.inputIndex = ss.keyCode, this._usingMacOs && "Meta" === ss.key && this._metaKeys.length > 0) {
              for (const ss of this._metaKeys) {
                const fs = ps.CreateDeviceEvent(ks.Keyboard, 0, ss, 0, this, this._elementToAttachTo);
                Qs[ss] = 0, this._onInputChanged(ks.Keyboard, 0, fs)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(ks.Keyboard, 0, fs)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ss = this._inputs[ks.Keyboard][0];
            for (let Qs = 0; Qs < ss.length; Qs++)
              if (0 !== ss[Qs]) {
                ss[Qs] = 0;
                const fs = ps.CreateDeviceEvent(ks.Keyboard, 0, Qs, 0, this, this._elementToAttachTo);
                this._onInputChanged(ks.Keyboard, 0, fs)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, ns.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let Ts = 0; Ts < this._maxTouchPoints; Ts++) this._activeTouchIds[Ts] = -1;
        this._pointerMoveEvent = ss => {
          const Qs = this._getPointerType(ss);
          let fs = Qs === ks.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Qs === ks.Touch && -1 === fs) {
            if (0 === ss.buttons) return;
            const ws = this._activeTouchIds.indexOf(-1);
            if (!(ws >= 0)) return void Ts.k.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            fs = ws, this._activeTouchIds[ws] = ss.pointerId, this._onDeviceConnected(Qs, fs)
          }
          this._inputs[Qs] || (this._inputs[Qs] = {}), this._inputs[Qs][fs] || this._addPointerDevice(Qs, fs, ss.clientX, ss.clientY);
          const ws = this._inputs[Qs][fs];
          if (ws) {
            const Ts = ss;
            Ts.inputIndex = hs.Move, ws[hs.Horizontal] = ss.clientX, ws[hs.Vertical] = ss.clientY, Qs === ks.Touch && 0 === ws[hs.LeftClick] && (ws[hs.LeftClick] = 1), void 0 === ss.pointerId && (ss.pointerId = this._mouseId), this._onInputChanged(Qs, fs, Ts), this._usingSafari || -1 === ss.button || (Ts.inputIndex = ss.button + 2, ws[ss.button + 2] = ws[ss.button + 2] ? 0 : 1, this._onInputChanged(Qs, fs, Ts))
          }
        }, this._pointerDownEvent = ss => {
          const Qs = this._getPointerType(ss);
          let fs = Qs === ks.Mouse ? 0 : ss.pointerId;
          if (Qs === ks.Touch) {
            let Qs = this._activeTouchIds.indexOf(ss.pointerId);
            if (-1 === Qs && (Qs = this._activeTouchIds.indexOf(-1)), !(Qs >= 0)) return void Ts.k.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            fs = Qs, this._activeTouchIds[Qs] = ss.pointerId
          }
          this._inputs[Qs] || (this._inputs[Qs] = {}), this._inputs[Qs][fs] ? Qs === ks.Touch && this._onDeviceConnected(Qs, fs) : this._addPointerDevice(Qs, fs, ss.clientX, ss.clientY);
          const ws = this._inputs[Qs][fs];
          if (ws) {
            const Ts = ws[hs.Horizontal],
              Ks = ws[hs.Vertical];
            if (Qs === ks.Mouse) {
              if (void 0 === ss.pointerId && (ss.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Ds) {}
            } else if (ss.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ss.pointerId)
            } catch (Ds) {}
            ws[hs.Horizontal] = ss.clientX, ws[hs.Vertical] = ss.clientY, ws[ss.button + 2] = 1;
            const ls = ss;
            ls.inputIndex = ss.button + 2, this._onInputChanged(Qs, fs, ls), Ts === ss.clientX && Ks === ss.clientY || (ls.inputIndex = hs.Move, this._onInputChanged(Qs, fs, ls))
          }
        }, this._pointerUpEvent = ss => {
          const Qs = this._getPointerType(ss),
            fs = Qs === ks.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (Qs === ks.Touch) {
            if (-1 === fs) return;
            this._activeTouchIds[fs] = -1
          }
          const Ts = this._inputs[Qs]?.[fs];
          let ws = ss.button,
            Ds = Ts && 0 !== Ts[ws + 2];
          if (!Ds && this._isUsingFirefox && this._usingMacOs && Ts && (ws = 2 === ws ? 0 : 2, Ds = 0 !== Ts[ws + 2]), Ds) {
            const Ds = Ts[hs.Horizontal],
              Ks = Ts[hs.Vertical];
            Ts[hs.Horizontal] = ss.clientX, Ts[hs.Vertical] = ss.clientY, Ts[ws + 2] = 0;
            const ls = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), Ds === ss.clientX && Ks === ss.clientY || (ls.inputIndex = hs.Move, this._onInputChanged(Qs, fs, ls)), ls.inputIndex = ws + 2, Qs === ks.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ss.pointerId && this._elementToAttachTo.hasPointerCapture?.(ss.pointerId) && this._elementToAttachTo.releasePointerCapture(ss.pointerId), this._onInputChanged(Qs, fs, ls), Qs === ks.Touch && this._onDeviceDisconnected(Qs, fs)
          }
        }, this._pointerCancelTouch = ss => {
          const Qs = this._activeTouchIds.indexOf(ss);
          if (-1 === Qs) return;
          this._elementToAttachTo.hasPointerCapture?.(ss) && this._elementToAttachTo.releasePointerCapture(ss), this._inputs[ks.Touch][Qs][hs.LeftClick] = 0;
          const fs = ps.CreateDeviceEvent(ks.Touch, Qs, hs.LeftClick, 0, this, this._elementToAttachTo, ss);
          this._onInputChanged(ks.Touch, Qs, fs), this._activeTouchIds[Qs] = -1, this._onDeviceDisconnected(ks.Touch, Qs)
        }, this._pointerCancelEvent = ss => {
          if ("mouse" === ss.pointerType) {
            const ss = this._inputs[ks.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Qs = hs.LeftClick; Qs <= hs.BrowserForward; Qs++)
              if (1 === ss[Qs]) {
                ss[Qs] = 0;
                const fs = ps.CreateDeviceEvent(ks.Mouse, 0, Qs, 0, this, this._elementToAttachTo);
                this._onInputChanged(ks.Mouse, 0, fs)
              }
          } else this._pointerCancelTouch(ss.pointerId)
        }, this._pointerLeaveEvent = ss => {
          "pen" === ss.pointerType && this._pointerCancelTouch(ss.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ss = !1;
        const Qs = function() {};
        try {
          const fs = Object.defineProperty({}, "passive", {
            get: function() {
              ss = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", Qs, fs), this._elementToAttachTo.removeEventListener("test", Qs, fs)
        } catch (fs) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(ks.Mouse)) {
            const ss = this._inputs[ks.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let Qs = hs.LeftClick; Qs <= hs.BrowserForward; Qs++)
              if (1 === ss[Qs]) {
                ss[Qs] = 0;
                const fs = ps.CreateDeviceEvent(ks.Mouse, 0, Qs, 0, this, this._elementToAttachTo);
                this._onInputChanged(ks.Mouse, 0, fs)
              }
          }
          if (this.isDeviceAvailable(ks.Touch)) {
            const ss = this._inputs[ks.Touch];
            for (let Qs = 0; Qs < this._activeTouchIds.length; Qs++) {
              const fs = this._activeTouchIds[Qs];
              if (this._elementToAttachTo.hasPointerCapture?.(fs) && this._elementToAttachTo.releasePointerCapture(fs), -1 !== fs && 1 === ss[Qs]?.[hs.LeftClick]) {
                ss[Qs][hs.LeftClick] = 0;
                const Ts = ps.CreateDeviceEvent(ks.Touch, Qs, hs.LeftClick, 0, this, this._elementToAttachTo, fs);
                this._onInputChanged(ks.Touch, Qs, Ts), this._activeTouchIds[Qs] = -1, this._onDeviceDisconnected(ks.Touch, Qs)
              }
            }
          }
        }, this._pointerWheelEvent = ss => {
          const Qs = ks.Mouse;
          this._inputs[Qs] || (this._inputs[Qs] = []), this._inputs[Qs][0] || (this._pointerActive = !0, this._registerDevice(Qs, 0, qs));
          const fs = this._inputs[Qs][0];
          if (fs) {
            fs[hs.MouseWheelX] = ss.deltaX || 0, fs[hs.MouseWheelY] = ss.deltaY || ss.wheelDelta || 0, fs[hs.MouseWheelZ] = ss.deltaZ || 0;
            const Ts = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), 0 !== fs[hs.MouseWheelX] && (Ts.inputIndex = hs.MouseWheelX, this._onInputChanged(Qs, 0, Ts)), 0 !== fs[hs.MouseWheelY] && (Ts.inputIndex = hs.MouseWheelY, this._onInputChanged(Qs, 0, Ts)), 0 !== fs[hs.MouseWheelZ] && (Ts.inputIndex = hs.MouseWheelZ, this._onInputChanged(Qs, 0, Ts))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ss => {
          ss.buttons > 1 && this._pointerCancelEvent(ss)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ss && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(ks.Mouse)) {
            const ss = this._inputs[ks.Mouse][0];
            ss[hs.MouseWheelX] = 0, ss[hs.MouseWheelY] = 0, ss[hs.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ss => {
          this._addGamePad(ss.gamepad)
        }, this._gamepadDisconnectedEvent = ss => {
          if (this._gamepads) {
            const Qs = this._getGamepadDeviceType(ss.gamepad.id),
              fs = ss.gamepad.index;
            this._unregisterDevice(Qs, fs), delete this._gamepads[fs]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ss, Qs, fs) {
        const Ts = navigator.getGamepads()[Qs];
        if (Ts && ss === this._gamepads[Qs]) {
          const ws = this._inputs[ss][Qs];
          fs >= Ts.buttons.length ? ws[fs] = Ts.axes[fs - Ts.buttons.length].valueOf() : ws[fs] = Ts.buttons[fs].value
        }
      }
      _getGamepadDeviceType(ss) {
        return -1 !== ss.indexOf("054c") ? -1 !== ss.indexOf("0ce6") ? ks.DualSense : ks.DualShock : -1 !== ss.indexOf("Xbox One") || -1 !== ss.search("Xbox 360") || -1 !== ss.search("xinput") || -1 !== ss.indexOf("045e") && -1 === ss.indexOf("Surface Dock") ? ks.Xbox : -1 !== ss.indexOf("057e") ? ks.Switch : ks.Generic
      }
      _getPointerType(ss) {
        let Qs = ks.Mouse;
        return ("touch" === ss.pointerType || "pen" === ss.pointerType || ss.touches) && (Qs = ks.Touch), Qs
      }
    }
    class is {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = Qs, this.deviceSlot = fs, this.onInputChangedObservable = new Ks.e, this._deviceInputSystem = ss
      }
      getInput(ss) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ss)
      }
    }
    class Vs {
      constructor(ss) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ss => {
          for (let Qs = 0; Qs < this._devices.length; Qs++) {
            const fs = this._devices[Qs];
            for (const Ts in fs) {
              const fs = +Ts;
              ss._addDevice(new is(this._deviceInputSystem, Qs, fs))
            }
          }
          this._registeredManagers.push(ss)
        }, this.unregisterManager = ss => {
          const Qs = this._registeredManagers.indexOf(ss);
          Qs > -1 && this._registeredManagers.splice(Qs, 1)
        };
        const Qs = Object.keys(ks).length / 2;
        this._devices = new Array(Qs);
        const fs = (ss, Qs) => {
            this._devices[ss] || (this._devices[ss] = new Array), this._devices[ss][Qs] || (this._devices[ss][Qs] = Qs);
            for (const fs of this._registeredManagers) {
              const Ts = new is(this._deviceInputSystem, ss, Qs);
              fs._addDevice(Ts)
            }
          },
          Ts = (ss, Qs) => {
            this._devices[ss]?.[Qs] && delete this._devices[ss][Qs];
            for (const fs of this._registeredManagers) fs._removeDevice(ss, Qs)
          },
          ws = (ss, Qs, fs) => {
            if (fs)
              for (const Ts of this._registeredManagers) Ts._onInputChanged(ss, Qs, fs)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new xs(fs, Ts, ws) : this._deviceInputSystem = new ms(ss, fs, Ts, ws)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class Es {
      getDeviceSource(ss, Qs) {
        if (void 0 === Qs) {
          if (void 0 === this._firstDevice[ss]) return null;
          Qs = this._firstDevice[ss]
        }
        return this._devices[ss] && void 0 !== this._devices[ss][Qs] ? this._devices[ss][Qs] : null
      }
      getDeviceSources(ss) {
        return this._devices[ss] ? this._devices[ss].filter((ss => !!ss)) : []
      }
      constructor(ss) {
        const Qs = Object.keys(ks).length / 2;
        this._devices = new Array(Qs), this._firstDevice = new Array(Qs), this._engine = ss, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Vs(ss)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ks.e((ss => {
          for (const Qs of this._devices)
            if (Qs)
              for (const fs of Qs) fs && this.onDeviceConnectedObservable.notifyObserver(ss, fs)
        })), this.onDeviceDisconnectedObservable = new Ks.e, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ss.sV.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.sV.remove(this._onDisposeObserver)
      }
      _addDevice(ss) {
        this._devices[ss.deviceType] || (this._devices[ss.deviceType] = []), this._devices[ss.deviceType][ss.deviceSlot] || (this._devices[ss.deviceType][ss.deviceSlot] = ss, this._updateFirstDevices(ss.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ss)
      }
      _removeDevice(ss, Qs) {
        const fs = this._devices[ss]?.[Qs];
        this.onDeviceDisconnectedObservable.notifyObservers(fs), this._devices[ss]?.[Qs] && delete this._devices[ss][Qs], this._updateFirstDevices(ss)
      }
      _onInputChanged(ss, Qs, fs) {
        this._devices[ss]?.[Qs]?.onInputChangedObservable.notifyObservers(fs)
      }
      _updateFirstDevices(ss) {
        switch (ss) {
          case ks.Keyboard:
          case ks.Mouse:
            this._firstDevice[ss] = 0;
            break;
          case ks.Touch:
          case ks.DualSense:
          case ks.DualShock:
          case ks.Xbox:
          case ks.Switch:
          case ks.Generic: {
            delete this._firstDevice[ss];
            const Qs = this._devices[ss];
            if (Qs)
              for (let fs = 0; fs < Qs.length; fs++)
                if (Qs[fs]) {
                  this._firstDevice[ss] = fs;
                  break
                } break
          }
        }
      }
    }
    var zs = fs(42577);
    class Ys {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get Nl() {
        return this._doubleClick
      }
      get hasSwiped() {
        return this._hasSwiped
      }
      get ignore() {
        return this._ignore
      }
      set singleClick(ss) {
        this._singleClick = ss
      }
      set Nl(ss) {
        this._doubleClick = ss
      }
      set hasSwiped(ss) {
        this._hasSwiped = ss
      }
      set ignore(ss) {
        this._ignore = ss
      }
    }
    class gs {
      constructor(ss) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new Us.k(0, 0), this._previousStartingPointerPosition = new Us.k(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ss || Ns.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ss) {
        return this._meshUnderPointerId[ss] || null
      }
      get unTranslatedPointer() {
        return new Us.k(this._unTranslatedPointerX, this._unTranslatedPointerY)
      }
      get pointerX() {
        return this._pointerX
      }
      set pointerX(ss) {
        this._pointerX = ss
      }
      get pointerY() {
        return this._pointerY
      }
      set pointerY(ss) {
        this._pointerY = ss
      }
      _updatePointerPosition(ss) {
        const Qs = this._scene.tO().getInputElementClientRect();
        Qs && (this._pointerX = ss.clientX - Qs.left, this._pointerY = ss.clientY - Qs.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ss, Qs) {
        const fs = this._scene,
          Ts = fs.tO(),
          ws = Ts.getInputElement();
        ws && (ws.tabIndex = Ts.canvasTabIndex, fs.doNotHandleCursors || (ws.style.cursor = fs.defaultCursor)), this._setCursorAndPointerOverMesh(ss, Qs, fs);
        for (const ls of fs._pointerMoveStage) {
          ss = ss || this._pickMove(Qs);
          const fs = !!ss?.pickedMesh;
          ss = ls.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, fs, ws)
        }
        const Ds = Qs.inputIndex >= hs.MouseWheelX && Qs.inputIndex <= hs.MouseWheelZ ? Gs.b.POINTERWHEEL : Gs.b.POINTERMOVE;
        let Ks;
        fs.onPointerMove && (ss = ss || this._pickMove(Qs), fs.onPointerMove(Qs, ss, Ds)), ss ? (Ks = new Gs.d(Ds, Qs, ss), this._setRayOnPointerInfo(ss, Qs)) : (Ks = new Gs.d(Ds, Qs, null, this), this._movePointerInfo = Ks), fs.onPointerObservable.hasObservers() && fs.onPointerObservable.notifyObservers(Ks, Ds)
      }
      _setRayOnPointerInfo(ss, Qs) {
        const fs = this._scene;
        ss && zs.d._IsPickingAvailable && (ss.ray || (ss.ray = fs.createPickingRay(Qs.offsetX, Qs.offsetY, Us.c.Identity(), fs.activeCamera)))
      }
      _addCameraPointerObserver(ss, Qs) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ss, Qs)
      }
      _removeCameraPointerObserver(ss) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ss)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ss, Qs, fs) {
        const Ts = this._scene,
          ws = new Gs.c(fs, Qs, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ss && (ws.originalPickingInfo = ss, ws.ray = ss.ray, "xr-near" === Qs.pointerType && ss.originMesh && (ws.nearInteractionPickingInfo = ss)), Ts.onPrePointerObservable.notifyObservers(ws, fs), !!ws.skipOnPointerObservable
      }
      _pickMove(ss) {
        const Qs = this._scene,
          fs = Qs.aB(this._unTranslatedPointerX, this._unTranslatedPointerY, Qs.pointerMovePredicate, Qs.pointerMoveFastCheck, Qs.cameraToUseForPointers, Qs.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(fs, ss, Qs), fs
      }
      _updateMeshUnderPointer() {
        const ss = this._scene;
        if (!ss.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ss.skipPointerMovePicking || !ss.cameraToUseForPointers && !ss.activeCamera) return;
        this._ensurePointerMovePredicate();
        const Qs = this._pointerX,
          fs = this._pointerY,
          Ts = this._unTranslatedPointerX,
          ws = this._unTranslatedPointerY;
        for (const Ds of this._latestPointerMoveEvents.values()) this._pointerX = Ds.pointerX, this._pointerY = Ds.pointerY, this._unTranslatedPointerX = Ds.unTranslatedPointerX, this._unTranslatedPointerY = Ds.unTranslatedPointerY, this._pickMove(Ds.event);
        this._pointerX = Qs, this._pointerY = fs, this._unTranslatedPointerX = Ts, this._unTranslatedPointerY = ws
      }
      _ensurePointerMovePredicate() {
        const ss = this._scene;
        ss.pointerMovePredicate || (ss.pointerMovePredicate = Qs => (Qs._isPointerMovePickable ?? Qs.iA) && Qs.isVisible && Qs.isReady() && Qs.isEnabled() && (Qs.enablePointerMoveEvents || ss.constantlyUpdateMeshUnderPointer || null !== Qs._getActionManagerForTrigger()) && (!ss.cameraToUseForPointers || 0 !== (ss.cameraToUseForPointers.layerMask & Qs.layerMask)))
      }
      _setCursorAndPointerOverMesh(ss, Qs, fs) {
        const Ts = fs.tO().getInputElement();
        if (ss?.pickedMesh) {
          if (this.setPointerOverMesh(ss.pickedMesh, Qs.pointerId, ss, Qs), !fs.doNotHandleCursors && Ts && this._pointerOverMesh) {
            const ss = this._pointerOverMesh._getActionManagerForTrigger();
            ss && ss.hasPointerTriggers && (Ts.style.cursor = ss.hoverCursor || fs.hoverCursor)
          }
        } else this.setPointerOverMesh(null, Qs.pointerId, ss, Qs)
      }
      simulatePointerMove(ss, Qs) {
        const fs = new PointerEvent("pointermove", Qs);
        fs.inputIndex = hs.Move, this._checkPrePointerObservable(ss, fs, Gs.b.POINTERMOVE) || this._processPointerMove(ss, fs)
      }
      simulatePointerDown(ss, Qs) {
        const fs = new PointerEvent("pointerdown", Qs);
        fs.inputIndex = fs.button + 2, this._checkPrePointerObservable(ss, fs, Gs.b.POINTERDOWN) || this._processPointerDown(ss, fs)
      }
      _processPointerDown(ss, Qs) {
        const fs = this._scene;
        if (ss?.pickedMesh) {
          this._pickedDownMesh = ss.pickedMesh;
          const Ts = ss.pickedMesh._getActionManagerForTrigger();
          if (Ts) {
            if (Ts.hasPickTriggers) switch (Ts.processTrigger(5, new Os(ss.pickedMesh, fs.pointerX, fs.pointerY, ss.pickedMesh, Qs, ss)), Qs.button) {
              case 0:
                Ts.processTrigger(2, new Os(ss.pickedMesh, fs.pointerX, fs.pointerY, ss.pickedMesh, Qs, ss));
                break;
              case 1:
                Ts.processTrigger(4, new Os(ss.pickedMesh, fs.pointerX, fs.pointerY, ss.pickedMesh, Qs, ss));
                break;
              case 2:
                Ts.processTrigger(3, new Os(ss.pickedMesh, fs.pointerX, fs.pointerY, ss.pickedMesh, Qs, ss))
            }
            Ts.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ss = fs.aB(this._unTranslatedPointerX, this._unTranslatedPointerY, (ss => ss.iA && ss.isVisible && ss.isReady() && ss.actionManager && ss.actionManager.hasSpecificTrigger(8) && ss === this._pickedDownMesh), !1, fs.cameraToUseForPointers);
              ss?.pickedMesh && Ts && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > gs.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Ts.processTrigger(8, Os.CreateNew(ss.pickedMesh, Qs)))
            }), gs.LongPressDelay)
          }
        } else
          for (const Ds of fs._pointerDownStage) ss = Ds.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Qs, !1);
        let Ts;
        const ws = Gs.b.POINTERDOWN;
        ss ? (fs.onPointerDown && fs.onPointerDown(Qs, ss, ws), Ts = new Gs.d(ws, Qs, ss), this._setRayOnPointerInfo(ss, Qs)) : Ts = new Gs.d(ws, Qs, null, this), fs.onPointerObservable.hasObservers() && fs.onPointerObservable.notifyObservers(Ts, ws)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ss, Qs, fs) {
        const Ts = new PointerEvent("pointerup", Qs);
        Ts.inputIndex = hs.Move;
        const ws = new Ys;
        fs ? ws.Nl = !0 : ws.singleClick = !0, this._checkPrePointerObservable(ss, Ts, Gs.b.POINTERUP) || this._processPointerUp(ss, Ts, ws)
      }
      _processPointerUp(ss, Qs, fs) {
        const Ts = this._scene;
        if (ss?.pickedMesh) {
          if (this._pickedUpMesh = ss.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (Ts.onPointerPick && Ts.onPointerPick(Qs, ss), fs.singleClick && !fs.ignore && Ts.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const fs = Gs.b.POINTERPICK,
              ws = new Gs.d(fs, Qs, ss);
            this._setRayOnPointerInfo(ss, Qs), Ts.onPointerObservable.notifyObservers(ws, fs)
          }
          const ws = ss.pickedMesh._getActionManagerForTrigger();
          if (ws && !fs.ignore) {
            ws.processTrigger(7, Os.CreateNew(ss.pickedMesh, Qs, ss)), !fs.hasSwiped && fs.singleClick && ws.processTrigger(1, Os.CreateNew(ss.pickedMesh, Qs, ss));
            const Ts = ss.pickedMesh._getActionManagerForTrigger(6);
            fs.Nl && Ts && Ts.processTrigger(6, Os.CreateNew(ss.pickedMesh, Qs, ss))
          }
        } else if (!fs.ignore)
          for (const ws of Ts._pointerUpStage) ss = ws.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, Qs, fs.Nl);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ss = this._pickedDownMesh._getActionManagerForTrigger(16);
          ss && ss.processTrigger(16, Os.CreateNew(this._pickedDownMesh, Qs))
        }
        if (!fs.ignore) {
          const ws = new Gs.d(Gs.b.POINTERUP, Qs, ss);
          if (this._setRayOnPointerInfo(ss, Qs), Ts.onPointerObservable.notifyObservers(ws, Gs.b.POINTERUP), Ts.onPointerUp && Ts.onPointerUp(Qs, ss, Gs.b.POINTERUP), !fs.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let ws = 0;
            if (fs.singleClick ? ws = Gs.b.POINTERTAP : fs.Nl && (ws = Gs.b.POINTERDOUBLETAP), ws) {
              const fs = new Gs.d(ws, Qs, ss);
              Ts.onPointerObservable.hasObservers() && Ts.onPointerObservable.hasSpecificMask(ws) && Ts.onPointerObservable.notifyObservers(fs, ws)
            }
          }
        }
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._pointerCaptures[ss]
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ws = this._scene,
          Ds = ws.tO();
        Ts || (Ts = Ds.getInputElement()), this._alreadyAttached && this.detachControl(), Ts && (this._alreadyAttachedTo = Ts), this._deviceSourceManager = new Es(Ds), this._initActionManager = ss => {
          if (!this._meshPickProceed) {
            const Qs = ws.skipPointerUpPicking || 0 === ws._registeredActions && !this._checkForPicking() && !ws.onPointerUp ? null : ws.aB(this._unTranslatedPointerX, this._unTranslatedPointerY, ws.pointerUpPredicate, ws.pointerUpFastCheck, ws.cameraToUseForPointers, ws.pointerUpTrianglePredicate);
            this._currentPickResult = Qs, Qs && (ss = Qs.hit && Qs.pickedMesh ? Qs.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ss
        }, this._delayedSimpleClick = (ss, Qs, fs) => {
          if ((Date.now() - this._previousStartingPointerTime > gs.DoubleClickDelay && !this._doubleClickOccured || ss !== this._previousButtonPressed) && (this._doubleClickOccured = !1, Qs.singleClick = !0, Qs.ignore = !1, this._delayedClicks[ss])) {
            const Qs = this._delayedClicks[ss].evt,
              fs = Gs.b.POINTERTAP,
              Ts = new Gs.d(fs, Qs, this._currentPickResult);
            ws.onPointerObservable.hasObservers() && ws.onPointerObservable.hasSpecificMask(fs) && ws.onPointerObservable.notifyObservers(Ts, fs), this._delayedClicks[ss] = null
          }
        }, this._initClickEvent = (ss, Qs, fs, Ts) => {
          const ws = new Ys;
          this._currentPickResult = null;
          let Ds = null,
            Ks = ss.hasSpecificMask(Gs.b.POINTERPICK) || Qs.hasSpecificMask(Gs.b.POINTERPICK) || ss.hasSpecificMask(Gs.b.POINTERTAP) || Qs.hasSpecificMask(Gs.b.POINTERTAP) || ss.hasSpecificMask(Gs.b.POINTERDOUBLETAP) || Qs.hasSpecificMask(Gs.b.POINTERDOUBLETAP);
          !Ks && Cs && (Ds = this._initActionManager(Ds, ws), Ds && (Ks = Ds.hasPickTriggers));
          let ls = !1;
          if (Ks = Ks && !this._isMultiTouchGesture, Ks) {
            const Ks = fs.button;
            if (ws.hasSwiped = this._isPointerSwiping(), !ws.hasSwiped) {
              let Fs = !gs.ExclusiveDoubleClickMode;
              if (Fs || (Fs = !ss.hasSpecificMask(Gs.b.POINTERDOUBLETAP) && !Qs.hasSpecificMask(Gs.b.POINTERDOUBLETAP), Fs && !Cs.HasSpecificTrigger(6) && (Ds = this._initActionManager(Ds, ws), Ds && (Fs = !Ds.hasSpecificTrigger(6)))), Fs)(Date.now() - this._previousStartingPointerTime > gs.DoubleClickDelay || Ks !== this._previousButtonPressed) && (ws.singleClick = !0, Ts(ws, this._currentPickResult), ls = !0);
              else {
                const ss = {
                  evt: fs,
                  clickInfo: ws,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Ks, ws, Ts), gs.DoubleClickDelay)
                };
                this._delayedClicks[Ks] = ss
              }
              let vs = ss.hasSpecificMask(Gs.b.POINTERDOUBLETAP) || Qs.hasSpecificMask(Gs.b.POINTERDOUBLETAP);
              !vs && Cs.HasSpecificTrigger(6) && (Ds = this._initActionManager(Ds, ws), Ds && (vs = Ds.hasSpecificTrigger(6))), vs && (Ks === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < gs.DoubleClickDelay && !this._doubleClickOccured ? (ws.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ks, gs.ExclusiveDoubleClickMode ? (this._delayedClicks[Ks] && (clearTimeout(this._delayedClicks[Ks]?.timeoutId), this._delayedClicks[Ks] = null), Ts(ws, this._previousPickResult)) : Ts(ws, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, ws.Nl = !0, ws.ignore = !1, gs.ExclusiveDoubleClickMode && this._delayedClicks[Ks] && (clearTimeout(this._delayedClicks[Ks]?.timeoutId), this._delayedClicks[Ks] = null), Ts(ws, this._currentPickResult)), ls = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ks))
            }
          }
          ls || Ts(ws, this._currentPickResult)
        }, this._onPointerMove = ss => {
          if (this._updatePointerPosition(ss), this._latestPointerMoveEvents.set(ss.pointerId, {
              event: ss,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > gs.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > gs.DragMovementThreshold), Ds.isPointerLock && Ds._verifyPointerLock(), this._checkPrePointerObservable(null, ss, ss.inputIndex >= hs.MouseWheelX && ss.inputIndex <= hs.MouseWheelZ ? Gs.b.POINTERWHEEL : Gs.b.POINTERMOVE)) return;
          if (!ws.cameraToUseForPointers && !ws.activeCamera) return;
          if (ws.skipPointerMovePicking) return void this._processPointerMove(new Bs.c, ss);
          this._ensurePointerMovePredicate();
          const Qs = ws._registeredActions > 0 || ws.constantlyUpdateMeshUnderPointer ? this._pickMove(ss) : null;
          this._processPointerMove(Qs, ss)
        }, this._onPointerDown = ss => {
          const Qs = this._activePointerIds.indexOf(-1);
          if (-1 === Qs ? this._activePointerIds.push(ss.pointerId) : this._activePointerIds[Qs] = ss.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, gs.ExclusiveDoubleClickMode)
            for (let Ts = 0; Ts < this._delayedClicks.length; Ts++)
              if (this._delayedClicks[Ts])
                if (ss.button === Ts) clearTimeout(this._delayedClicks[Ts]?.timeoutId);
                else {
                  const ss = this._delayedClicks[Ts].clickInfo;
                  this._doubleClickOccured = !1, ss.singleClick = !0, ss.ignore = !1;
                  const Qs = this._delayedClicks[Ts].evt,
                    fs = Gs.b.POINTERTAP,
                    Ds = new Gs.d(fs, Qs, this._currentPickResult);
                  ws.onPointerObservable.hasObservers() && ws.onPointerObservable.hasSpecificMask(fs) && ws.onPointerObservable.notifyObservers(Ds, fs), this._delayedClicks[Ts] = null
                } if (this._updatePointerPosition(ss), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ss.button), ws.preventDefaultOnPointerDown && Ts && (ss.preventDefault(), Ts.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ss, Gs.b.POINTERDOWN)) return;
          if (!ws.cameraToUseForPointers && !ws.activeCamera) return;
          let fs;
          this._pointerCaptures[ss.pointerId] = !0, ws.pointerDownPredicate || (ws.pointerDownPredicate = ss => ss.iA && ss.isVisible && ss.isReady() && ss.isEnabled() && (!ws.cameraToUseForPointers || 0 !== (ws.cameraToUseForPointers.layerMask & ss.layerMask))), this._pickedDownMesh = null, fs = ws.skipPointerDownPicking || 0 === ws._registeredActions && !this._checkForPicking() && !ws.onPointerDown ? new Bs.c : ws.aB(this._unTranslatedPointerX, this._unTranslatedPointerY, ws.pointerDownPredicate, ws.pointerDownFastCheck, ws.cameraToUseForPointers, ws.pointerDownTrianglePredicate), this._processPointerDown(fs, ss)
        }, this._onPointerUp = ss => {
          const Qs = this._activePointerIds.indexOf(ss.pointerId); - 1 !== Qs && (this._activePointerIds[Qs] = -1, this._activePointerIdsCount--, "touch" === ss.pointerType && this._latestPointerMoveEvents.delete(ss.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ss), ws.preventDefaultOnPointerUp && Ts && (ss.preventDefault(), Ts.focus()), this._initClickEvent(ws.onPrePointerObservable, ws.onPointerObservable, ss, ((Qs, fs) => {
            if (ws.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !Qs.ignore)) {
              if (this._checkPrePointerObservable(null, ss, Gs.b.POINTERUP)) return this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1));
              Qs.hasSwiped || (Qs.singleClick && ws.onPrePointerObservable.hasSpecificMask(Gs.b.POINTERTAP) && this._checkPrePointerObservable(null, ss, Gs.b.POINTERTAP) && (this._skipPointerTap = !0), Qs.Nl && ws.onPrePointerObservable.hasSpecificMask(Gs.b.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ss, Gs.b.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ss.pointerId] ? (0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1), (ws.cameraToUseForPointers || ws.activeCamera) && (ws.pointerUpPredicate || (ws.pointerUpPredicate = ss => ss.iA && ss.isVisible && ss.isReady() && ss.isEnabled() && (!ws.cameraToUseForPointers || 0 !== (ws.cameraToUseForPointers.layerMask & ss.layerMask))), !this._meshPickProceed && (Cs && Cs.HasTriggers || this._checkForPicking() || ws.onPointerUp) && this._initActionManager(null, Qs), fs || (fs = this._currentPickResult), this._processPointerUp(fs, ss, Qs), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ss => {
          const Qs = us.c.KEYDOWN;
          if (ws.onPreKeyboardObservable.hasObservers()) {
            const fs = new us.d(Qs, ss);
            if (ws.onPreKeyboardObservable.notifyObservers(fs, Qs), fs.skipOnKeyboardObservable) return
          }
          if (ws.onKeyboardObservable.hasObservers()) {
            const fs = new us.g(Qs, ss);
            ws.onKeyboardObservable.notifyObservers(fs, Qs)
          }
          ws.actionManager && ws.actionManager.processTrigger(14, Os.CreateNewFromScene(ws, ss))
        }, this._onKeyUp = ss => {
          const Qs = us.c.KEYUP;
          if (ws.onPreKeyboardObservable.hasObservers()) {
            const fs = new us.d(Qs, ss);
            if (ws.onPreKeyboardObservable.notifyObservers(fs, Qs), fs.skipOnKeyboardObservable) return
          }
          if (ws.onKeyboardObservable.hasObservers()) {
            const fs = new us.g(Qs, ss);
            ws.onKeyboardObservable.notifyObservers(fs, Qs)
          }
          ws.actionManager && ws.actionManager.processTrigger(15, Os.CreateNewFromScene(ws, ss))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((Ts => {
          Ts.deviceType === ks.Mouse ? Ts.onInputChangedObservable.add((ws => {
            this._originMouseEvent = ws, ws.inputIndex === hs.LeftClick || ws.inputIndex === hs.MiddleClick || ws.inputIndex === hs.RightClick || ws.inputIndex === hs.BrowserBack || ws.inputIndex === hs.BrowserForward ? Qs && 1 === Ts.getInput(ws.inputIndex) ? this._onPointerDown(ws) : ss && 0 === Ts.getInput(ws.inputIndex) && this._onPointerUp(ws) : fs && (ws.inputIndex === hs.Move ? this._onPointerMove(ws) : ws.inputIndex !== hs.MouseWheelX && ws.inputIndex !== hs.MouseWheelY && ws.inputIndex !== hs.MouseWheelZ || this._onPointerMove(ws))
          })) : Ts.deviceType === ks.Touch ? Ts.onInputChangedObservable.add((ws => {
            ws.inputIndex === hs.LeftClick && (Qs && 1 === Ts.getInput(ws.inputIndex) ? (this._onPointerDown(ws), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ss && 0 === Ts.getInput(ws.inputIndex) && (this._onPointerUp(ws), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), fs && ws.inputIndex === hs.Move && this._onPointerMove(ws)
          })) : Ts.deviceType === ks.Keyboard && Ts.onInputChangedObservable.add((ss => {
            "keydown" === ss.type ? this._onKeyDown(ss) : "keyup" === ss.type && this._onKeyUp(ss)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[Qs] === ss && (!ss || !ss._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const ws = this._meshUnderPointerId[Qs];
        let Ds;
        ws && (Ds = ws._getActionManagerForTrigger(10), Ds && Ds.processTrigger(10, new Os(ws, this._pointerX, this._pointerY, ss, Ts, {
          pointerId: Qs
        }))), ss ? (this._meshUnderPointerId[Qs] = ss, this._pointerOverMesh = ss, Ds = ss._getActionManagerForTrigger(9), Ds && Ds.processTrigger(9, new Os(ss, this._pointerX, this._pointerY, ss, Ts, {
          pointerId: Qs,
          pickResult: fs
        }))) : (delete this._meshUnderPointerId[Qs], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ss,
          pointerId: Qs
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ss) {
        this._pointerOverMesh === ss && (this._pointerOverMesh = null), this._pickedDownMesh === ss && (this._pickedDownMesh = null), this._pickedUpMesh === ss && (this._pickedUpMesh = null);
        for (const Qs in this._meshUnderPointerId) this._meshUnderPointerId[Qs] === ss && delete this._meshUnderPointerId[Qs]
      }
    }
    gs.DragMovementThreshold = 10, gs.LongPressDelay = 500, gs.DoubleClickDelay = 300, gs.ExclusiveDoubleClickMode = !1;
    var bs = fs(42350),
      Ws = fs(39168),
      Xs = fs(39764);
    class Rs {
      static get UniqueId() {
        const ss = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ss
      }
    }
    Rs._UniqueIdCounter = 1;
    var Ps = fs(42441),
      os = fs(42582),
      Ss = fs(39060);
    class sQ {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var QQ, fQ, TQ, wQ, DQ, KQ, lQ, FQ, vQ, UQ, HQ, aQ, BQ, OQ, AQ, MQ, yQ, eQ, nQ, NQ, cQ, GQ, jQ, CQ, kQ, hQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, EQ, zQ, YQ, gQ, bQ, WQ, XQ, RQ, PQ, oQ, SQ, sf, Qf, ff = fs(40759),
      Tf = fs(39095);
    const wf = new Us.n,
      Df = new Us.n;
    var Kf;
    ! function(ss) {
      ss[ss.BackwardCompatible = 0] = "BackwardCompatible", ss[ss.Intermediate = 1] = "Intermediate", ss[ss.Aggressive = 2] = "Aggressive"
    }(Kf || (Kf = {}));
    class lf {
      static DefaultMaterialFactory(ss) {
        throw (0, cs.i)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, cs.i)("DefaultCollisionCoordinator")
      }
      get clearColor() {
        return this._clearColor
      }
      set clearColor(ss) {
        ss !== this._clearColor && (this._clearColor = ss, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      get performancePriority() {
        return this._performancePriority
      }
      set performancePriority(ss) {
        if (ss !== this._performancePriority) {
          switch (this._performancePriority = ss, ss) {
            case 0:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
              break;
            case 1:
              this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
              break;
            case 2:
              this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
          }
          this.onScenePerformancePriorityChangedObservable.notifyObservers(ss)
        }
      }
      set forceWireframe(ss) {
        this._forceWireframe !== ss && (this._forceWireframe = ss, this.markAllMaterialsAsDirty(16))
      }
      get forceWireframe() {
        return this._forceWireframe
      }
      set skipFrustumClipping(ss) {
        this._skipFrustumClipping !== ss && (this._skipFrustumClipping = ss)
      }
      get skipFrustumClipping() {
        return this._skipFrustumClipping
      }
      set forcePointsCloud(ss) {
        this._forcePointsCloud !== ss && (this._forcePointsCloud = ss, this.markAllMaterialsAsDirty(16))
      }
      get forcePointsCloud() {
        return this._forcePointsCloud
      }
      get environmentTexture() {
        return this._environmentTexture
      }
      set environmentTexture(ss) {
        this._environmentTexture !== ss && (this._environmentTexture = ss, this.onEnvironmentTextureChangedObservable.notifyObservers(ss), this.markAllMaterialsAsDirty(1))
      }
      getNodes() {
        let ss = [];
        ss = ss.concat(this.meshes), ss = ss.concat(this.lights), ss = ss.concat(this.cameras), ss = ss.concat(this.transformNodes);
        for (const Qs of this.skeletons) ss = ss.concat(Qs.bones);
        return ss
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ss) {
        this._animationPropertiesOverride = ss
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
      }
      set beforeRender(ss) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), ss && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(ss))
      }
      set afterRender(ss) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), ss && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(ss))
      }
      set beforeCameraRender(ss) {
        this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(ss)
      }
      set afterCameraRender(ss) {
        this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(ss)
      }
      get pointerDownPredicate() {
        return this._pointerPickingConfiguration.pointerDownPredicate
      }
      set pointerDownPredicate(ss) {
        this._pointerPickingConfiguration.pointerDownPredicate = ss
      }
      get pointerUpPredicate() {
        return this._pointerPickingConfiguration.pointerUpPredicate
      }
      set pointerUpPredicate(ss) {
        this._pointerPickingConfiguration.pointerUpPredicate = ss
      }
      get pointerMovePredicate() {
        return this._pointerPickingConfiguration.pointerMovePredicate
      }
      set pointerMovePredicate(ss) {
        this._pointerPickingConfiguration.pointerMovePredicate = ss
      }
      get pointerDownFastCheck() {
        return this._pointerPickingConfiguration.pointerDownFastCheck
      }
      set pointerDownFastCheck(ss) {
        this._pointerPickingConfiguration.pointerDownFastCheck = ss
      }
      get pointerUpFastCheck() {
        return this._pointerPickingConfiguration.pointerUpFastCheck
      }
      set pointerUpFastCheck(ss) {
        this._pointerPickingConfiguration.pointerUpFastCheck = ss
      }
      get pointerMoveFastCheck() {
        return this._pointerPickingConfiguration.pointerMoveFastCheck
      }
      set pointerMoveFastCheck(ss) {
        this._pointerPickingConfiguration.pointerMoveFastCheck = ss
      }
      get skipPointerMovePicking() {
        return this._pointerPickingConfiguration.skipPointerMovePicking
      }
      set skipPointerMovePicking(ss) {
        this._pointerPickingConfiguration.skipPointerMovePicking = ss
      }
      get skipPointerDownPicking() {
        return this._pointerPickingConfiguration.skipPointerDownPicking
      }
      set skipPointerDownPicking(ss) {
        this._pointerPickingConfiguration.skipPointerDownPicking = ss
      }
      get skipPointerUpPicking() {
        return this._pointerPickingConfiguration.skipPointerUpPicking
      }
      set skipPointerUpPicking(ss) {
        this._pointerPickingConfiguration.skipPointerUpPicking = ss
      }
      get unTranslatedPointer() {
        return this._inputManager.unTranslatedPointer
      }
      static get DragMovementThreshold() {
        return gs.DragMovementThreshold
      }
      static set DragMovementThreshold(ss) {
        gs.DragMovementThreshold = ss
      }
      static get LongPressDelay() {
        return gs.LongPressDelay
      }
      static set LongPressDelay(ss) {
        gs.LongPressDelay = ss
      }
      static get DoubleClickDelay() {
        return gs.DoubleClickDelay
      }
      static set DoubleClickDelay(ss) {
        gs.DoubleClickDelay = ss
      }
      static get ExclusiveDoubleClickMode() {
        return gs.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ss) {
        gs.ExclusiveDoubleClickMode = ss
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? Us.m.ZeroReadOnly
      }
      bindEyePosition(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this._eyePosition,
          ws = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Ds = this.floatingOriginOffset,
          Ks = wf.set(Ts.x, Ts.y, Ts.z, ws ? -1 : 1),
          ls = Ks.subtractFromFloatsToRef(Ds.x, Ds.y, Ds.z, 0, Df);
        return ss && (fs ? ss.setFloat3(Qs, ls.x, ls.y, ls.z) : ss.setVector4(Qs, ls)), Ks
      }
      finalizeSceneUbo() {
        const ss = this.getSceneUniformBuffer(),
          Qs = this.bindEyePosition(null),
          fs = this.floatingOriginOffset;
        return ss.updateFloat4("vEyePosition", Qs.x - fs.x, Qs.y - fs.y, Qs.z - fs.z, Qs.w), ss.update(), ss
      }
      set useRightHandedSystem(ss) {
        this._useRightHandedSystem !== ss && (this._useRightHandedSystem = ss, this.markAllMaterialsAsDirty(16))
      }
      get useRightHandedSystem() {
        return this._useRightHandedSystem
      }
      setStepId(ss) {
        this._currentStepId = ss
      }
      getStepId() {
        return this._currentStepId
      }
      getInternalStep() {
        return this._currentInternalStep
      }
      set fogEnabled(ss) {
        this._fogEnabled !== ss && (this._fogEnabled = ss, this.markAllMaterialsAsDirty(16))
      }
      get fogEnabled() {
        return this._fogEnabled
      }
      set fogMode(ss) {
        this._fogMode !== ss && (this._fogMode = ss, this.markAllMaterialsAsDirty(16))
      }
      get fogMode() {
        return this._fogMode
      }
      get prePass() {
        return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
      }
      set shadowsEnabled(ss) {
        this._shadowsEnabled !== ss && (this._shadowsEnabled = ss, this.markAllMaterialsAsDirty(2))
      }
      get shadowsEnabled() {
        return this._shadowsEnabled
      }
      set lightsEnabled(ss) {
        this._lightsEnabled !== ss && (this._lightsEnabled = ss, this.markAllMaterialsAsDirty(2))
      }
      get lightsEnabled() {
        return this._lightsEnabled
      }
      get activeCameras() {
        return this._activeCameras
      }
      set activeCameras(ss) {
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ss && (this._unObserveActiveCameras = (0, Ss.j)(ss, (() => {
          this.onActiveCamerasChanged.notifyObservers(this)
        }))), this._activeCameras = ss
      }
      get activeCamera() {
        return this._activeCamera
      }
      set activeCamera(ss) {
        ss !== this._activeCamera && (this._activeCamera = ss, this.onActiveCameraChanged.notifyObservers(this))
      }
      get _hasDefaultMaterial() {
        return lf.DefaultMaterialFactory !== lf._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = lf.DefaultMaterialFactory(this)), this._defaultMaterial
      }
      set defaultMaterial(ss) {
        this._defaultMaterial = ss
      }
      set texturesEnabled(ss) {
        this._texturesEnabled !== ss && (this._texturesEnabled = ss, this.markAllMaterialsAsDirty(1))
      }
      get texturesEnabled() {
        return this._texturesEnabled
      }
      get frameGraph() {
        return this._frameGraph
      }
      set frameGraph(ss) {
        if (this._frameGraph) return this._frameGraph = ss, void(ss || (this.customRenderFunction = this._currentCustomRenderFunction));
        this._frameGraph = ss, ss && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
      }
      set skeletonsEnabled(ss) {
        this._skeletonsEnabled !== ss && (this._skeletonsEnabled = ss, this.markAllMaterialsAsDirty(8))
      }
      get skeletonsEnabled() {
        return this._skeletonsEnabled
      }
      get collisionCoordinator() {
        return this._collisionCoordinator || (this._collisionCoordinator = lf.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
      }
      get renderingManager() {
        return this._renderingManager
      }
      get frustumPlanes() {
        return this._frustumPlanes
      }
      _registerTransientComponents() {
        if (this._transientComponents.length > 0) {
          for (const ss of this._transientComponents) ss.register();
          this._transientComponents.length = 0
        }
      }
      sDs(ss) {
        this._components.push(ss), this._transientComponents.push(ss);
        const Qs = ss;
        Qs.addFromContainer && Qs.serialize && this._serializableComponents.push(Qs)
      }
      _getComponent(ss) {
        for (const Qs of this._components)
          if (Qs.name === ss) return Qs;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ss, Qs) {
        this._inputManager = new gs(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ws.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ks.e, this.ambientColor = new Ws.d(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Ks.e, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.Lk = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.sV = new Ks.e, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Ks.e, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Ks.e, this.onAfterRenderCameraObservable = new Ks.e, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Ks.e, this.onAfterAnimationsObservable = new Ks.e, this.onBeforeDrawPhaseObservable = new Ks.e, this.onAfterDrawPhaseObservable = new Ks.e, this.onReadyObservable = new Ks.e, this.onBeforeCameraRenderObservable = new Ks.e, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Ks.e, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Ks.e, this.onAfterActiveMeshesEvaluationObservable = new Ks.e, this.onBeforeParticlesRenderingObservable = new Ks.e, this.onAfterParticlesRenderingObservable = new Ks.e, this.onDataLoadedObservable = new Ks.e, this.onNewCameraAddedObservable = new Ks.e, this.onCameraRemovedObservable = new Ks.e, this.onNewLightAddedObservable = new Ks.e, this.onLightRemovedObservable = new Ks.e, this.onNewGeometryAddedObservable = new Ks.e, this.onGeometryRemovedObservable = new Ks.e, this.onNewTransformNodeAddedObservable = new Ks.e, this.onTransformNodeRemovedObservable = new Ks.e, this.onNewMeshAddedObservable = new Ks.e, this.onMeshRemovedObservable = new Ks.e, this.onNewSkeletonAddedObservable = new Ks.e, this.onSkeletonRemovedObservable = new Ks.e, this.onNewParticleSystemAddedObservable = new Ks.e, this.onParticleSystemRemovedObservable = new Ks.e, this.onNewAnimationGroupAddedObservable = new Ks.e, this.onAnimationGroupRemovedObservable = new Ks.e, this.onNewMaterialAddedObservable = new Ks.e, this.onNewMultiMaterialAddedObservable = new Ks.e, this.onMaterialRemovedObservable = new Ks.e, this.onMultiMaterialRemovedObservable = new Ks.e, this.onNewTextureAddedObservable = new Ks.e, this.onTextureRemovedObservable = new Ks.e, this.onNewFrameGraphAddedObservable = new Ks.e, this.onFrameGraphRemovedObservable = new Ks.e, this.onNewObjectRendererAddedObservable = new Ks.e, this.onObjectRendererRemovedObservable = new Ks.e, this.onNewPostProcessAddedObservable = new Ks.e, this.onPostProcessRemovedObservable = new Ks.e, this.onNewEffectLayerAddedObservable = new Ks.e, this.onEffectLayerRemovedObservable = new Ks.e, this.onBeforeRenderTargetsRenderObservable = new Ks.e, this.onAfterRenderTargetsRenderObservable = new Ks.e, this.onBeforeStepObservable = new Ks.e, this.onAfterStepObservable = new Ks.e, this.onActiveCameraChanged = new Ks.e, this.onActiveCamerasChanged = new Ks.e, this.onBeforeRenderingGroupObservable = new Ks.e, this.onAfterRenderingGroupObservable = new Ks.e, this.onMeshImportedObservable = new Ks.e, this.onAnimationFileImportedObservable = new Ks.e, this.onEnvironmentTextureChangedObservable = new Ks.e, this.onMeshUnderPointerUpdatedObservable = new Ks.e, this._registeredForLateAnimationBindings = new ls.c(256), this._pointerPickingConfiguration = new sQ, this.onPrePointerObservable = new Ks.e, this.onPointerObservable = new Ks.e, this.onPreKeyboardObservable = new Ks.e, this.onKeyboardObservable = new Ks.e, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = lf.FOGMODE_NONE, this.fogColor = new Ws.d(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.RY = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new Us.m(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new ls.c(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new bs.b, this._activeIndices = new bs.b, this._activeParticles = new bs.b, this._activeBones = new bs.b, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new ls.g(256), this._processedMaterials = new ls.g(256), this._renderTargets = new ls.c(256), this._materialsRenderTargets = new ls.c(256), this._activeParticleSystems = new ls.g(256), this._activeSkeletons = new ls.c(32), this._softwareSkinnedMeshes = new ls.c(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = Us.c.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = es.f.Create(), this._beforeClearStage = es.f.Create(), this._beforeRenderTargetClearStage = es.f.Create(), this._gatherRenderTargetsStage = es.f.Create(), this._gatherActiveCameraRenderTargetsStage = es.f.Create(), this._isReadyForMeshStage = es.f.Create(), this._beforeEvaluateActiveMeshStage = es.f.Create(), this._evaluateSubMeshStage = es.f.Create(), this._preActiveMeshStage = es.f.Create(), this._cameraDrawRenderTargetStage = es.f.Create(), this._beforeCameraDrawStage = es.f.Create(), this._beforeRenderTargetDrawStage = es.f.Create(), this._beforeRenderingGroupDrawStage = es.f.Create(), this._beforeRenderingMeshStage = es.f.Create(), this._afterRenderingMeshStage = es.f.Create(), this._afterRenderingGroupDrawStage = es.f.Create(), this._afterCameraDrawStage = es.f.Create(), this._afterCameraPostProcessStage = es.f.Create(), this._afterRenderTargetDrawStage = es.f.Create(), this._afterRenderTargetPostProcessStage = es.f.Create(), this._afterRenderStage = es.f.Create(), this._pointerMoveStage = es.f.Create(), this._pointerDownStage = es.f.Create(), this._pointerUpStage = es.f.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Ks.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const fs = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...Qs
        };
        this.defaultCameraLayerMask = fs.defaultCameraLayerMask, this.defaultRenderableLayerMask = fs.defaultRenderableLayerMask, ss = this._engine = ss || Ns.c.LastCreatedEngine, fs.virtual ? ss._virtualScenes.push(this) : (Ns.c._LastCreatedScene = this, ss.scenes.push(this)), (ss.getCreationOptions().useLargeWorldRendering || Qs?.useFloatingOrigin) && ((0, Ms.h)(), this._floatingOriginScene = this, Ms.e.Rm = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new ys.b(this), As.d && (this.postProcessManager = new As.d(this)), (0, ns.k)() && this.attachControl(), this._createUbo(), Hs.d && (this._imageProcessingConfiguration = new Hs.d), this.setDefaultCandidateProviders(), fs.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = fs.useMaterialMeshMap, this.useClonedMeshMap = fs.useClonedMeshMap, Qs && Qs.virtual || ss.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ss) {
        return this._defaultSubMeshCandidates.data = ss.Zk, this._defaultSubMeshCandidates.length = ss.Zk.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ss => this._getDefaultSubMeshCandidates(ss), this.getIntersectingSubMeshCandidates = (ss, Qs) => this._getDefaultSubMeshCandidates(ss), this.getCollidingSubMeshCandidates = (ss, Qs) => this._getDefaultSubMeshCandidates(ss)
      }
      get meshUnderPointer() {
        return this._inputManager.meshUnderPointer
      }
      get pointerX() {
        return this._inputManager.pointerX
      }
      set pointerX(ss) {
        this._inputManager.pointerX = ss
      }
      get pointerY() {
        return this._inputManager.pointerY
      }
      set pointerY(ss) {
        this._inputManager.pointerY = ss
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
      isCachedMaterialInvalid(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== Qs || this._cachedMaterial !== ss || this._cachedVisibility !== fs
      }
      tO() {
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
      simulatePointerMove(ss, Qs) {
        return this._inputManager.simulatePointerMove(ss, Qs), this
      }
      simulatePointerDown(ss, Qs) {
        return this._inputManager.simulatePointerDown(ss, Qs), this
      }
      simulatePointerUp(ss, Qs, fs) {
        return this._inputManager.simulatePointerUp(ss, Qs, fs), this
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ss)
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ss, Qs, fs)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ss, Qs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const fs = this.tO(),
          Ts = fs.currentRenderPassId;
        fs.currentRenderPassId = this.activeCamera?.renderPassId ?? Ts;
        let ws = !0;
        for (this._pendingData.length > 0 && (ws = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && ws && (ws = this.depthPeelingRenderer.isReady()), Qs && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ss = 0; ss < this.meshes.length; ss++) {
          const Ts = this.meshes[ss];
          if (!Ts.Zk || 0 === Ts.Zk.length) continue;
          if (!Ts.isReady(!0)) {
            ws = !1;
            continue
          }
          const Ds = Ts.hasThinInstances || "InstancedMesh" === Ts.getClassName() || "InstancedLinesMesh" === Ts.getClassName() || fs.getCaps().instancedArrays && Ts.instances.length > 0;
          for (let ss = 0, Qs = this._isReadyForMeshStage; ss < Qs.length; ss++) {
            Qs[ss].action(Ts, Ds) || (ws = !1)
          }
          if (!Qs) continue;
          const Ks = Ts.material || this.defaultMaterial;
          if (Ks)
            if (Ks._storeEffectOnSubMeshes)
              for (const ss of Ts.Zk) {
                const Qs = ss.pO();
                Qs && Qs.hasRenderTargetTextures && null != Qs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Qs) && (this._processedMaterials.push(Qs), this._materialsRenderTargets.concatWithNoDuplicate(Qs.getRenderTargetTextures()))
              } else Ks.hasRenderTargetTextures && null != Ks.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ks) && (this._processedMaterials.push(Ks), this._materialsRenderTargets.concatWithNoDuplicate(Ks.getRenderTargetTextures()))
        }
        if (Qs) {
          for (ss = 0; ss < this._materialsRenderTargets.length; ++ss) {
            this._materialsRenderTargets.data[ss].isReadyForRendering() || (ws = !1)
          }
          for (ss = 0; ss < this.customRenderTargets.length; ++ss) {
            this.customRenderTargets[ss].isReadyForRendering() || (ws = !1)
          }
        }
        for (ss = 0; ss < this.geometries.length; ss++) {
          2 === this.geometries[ss].delayLoadState && (ws = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Ds of this.activeCameras) Ds.isReady(!0) || (ws = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (ws = !1));
        for (const Ds of this.Lk) Ds.isReady() || (ws = !1);
        if (this.proceduralTexturesEnabled)
          for (const Ds of this.proceduralTextures) Ds.isReady() || (ws = !1);
        if (this.layers)
          for (const Ds of this.layers) Ds.isReady() || (ws = !1);
        if (this.effectLayers)
          for (const Ds of this.effectLayers) Ds.isLayerReady() || (ws = !1);
        for (const Ds of this._isReadyChecks) Ds.isReady() || (ws = !1);
        return fs.areAllEffectsReady() || (ws = !1), fs.currentRenderPassId = Ts, ws
      }
      resetCachedMaterial() {
        this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
      }
      registerBeforeRender(ss) {
        this.onBeforeRenderObservable.add(ss)
      }
      unregisterBeforeRender(ss) {
        this.onBeforeRenderObservable.removeCallback(ss)
      }
      registerAfterRender(ss) {
        this.onAfterRenderObservable.add(ss)
      }
      unregisterAfterRender(ss) {
        this.onAfterRenderObservable.removeCallback(ss)
      }
      _executeOnceBeforeRender(ss) {
        const Qs = () => {
          ss(), setTimeout((() => {
            this.unregisterBeforeRender(Qs)
          }))
        };
        this.registerBeforeRender(Qs)
      }
      executeOnceBeforeRender(ss, Qs) {
        void 0 !== Qs ? setTimeout((() => {
          this._executeOnceBeforeRender(ss)
        }), Qs) : this._executeOnceBeforeRender(ss)
      }
      addPendingData(ss) {
        this._pendingData.push(ss)
      }
      removePendingData(ss) {
        const Qs = this.isLoading,
          fs = this._pendingData.indexOf(ss); - 1 !== fs && this._pendingData.splice(fs, 1), Qs && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
      }
      getWaitingItemsCount() {
        return this._pendingData.length
      }
      get isLoading() {
        return this._pendingData.length > 0
      }
      addIsReadyCheck(ss) {
        -1 === this._isReadyChecks.indexOf(ss) && this._isReadyChecks.push(ss)
      }
      removeIsReadyCheck(ss) {
        const Qs = this._isReadyChecks.indexOf(ss); - 1 !== Qs && this._isReadyChecks.splice(Qs, 1)
      }
      executeWhenReady(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ss), null === this._executeWhenReadyTimeoutId && this._checkIsReady(Qs)
      }
      async whenReadyAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((Qs => {
          this.executeWhenReady((() => {
            Qs()
          }), ss)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Ds.d.Now;
        else if (this.onReadyTimeoutDuration > 0 && Ds.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ss)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ss)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Ds.d.Now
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
      setTransformMatrix(ss, Qs, fs, Ts) {
        this._multiviewSceneUboIsActive = !!(fs && Ts && this._multiviewSceneUbo), this._viewUpdateFlag === ss.updateFlag && this._projectionUpdateFlag === Qs.updateFlag || (this._viewUpdateFlag = ss.updateFlag, this._projectionUpdateFlag = Qs.updateFlag, this._viewMatrix = ss, this._projectionMatrix = Qs, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new Us.c), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? Xs.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Xs.c.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(fs, Ts) : this._sceneUbo.useUbo && (this._sceneUbo.JQs("viewProjection", this._transformMatrix), this._sceneUbo.JQs("view", this._viewMatrix), this._sceneUbo.JQs("projection", this._projectionMatrix), this._sceneUbo.JQs("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ss, Qs) {
        const fs = "boolean" === typeof Qs ? Qs : Qs?.trackUBOsInFrame,
          Ts = new as.c(this._engine, void 0, !1, ss ?? "qA", void 0, fs);
        return Ts.addUniform("viewProjection", 16), Ts.addUniform("view", 16), Ts.addUniform("projection", 16), Ts.addUniform("vEyePosition", 4), Ts.addUniform("inverseProjection", 16), Ts
      }
      setSceneUniformBuffer(ss) {
        this._sceneUbo = ss, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : Us.m.ZeroReadOnly
      }
      getUniqueId() {
        return Rs.UniqueId
      }
      vDs(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ss), ss._resyncLightSources(), ss.parent || ss._addToSceneRootNodes(), ws.c.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ss)
          })), Qs)) {
          const Qs = ss.getChildMeshes();
          for (const ss of Qs) this.vDs(ss)
        }
      }
      cV(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this.meshes.indexOf(ss);
        if (-1 !== fs && (this.meshes.splice(fs, 1), ss.parent || ss._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ss), this.onMeshRemovedObservable.notifyObservers(ss), Qs) {
          const Qs = ss.getChildMeshes();
          for (const ss of Qs) this.cV(ss)
        }
        return fs
      }
      addTransformNode(ss) {
        this._blockEntityCollection || ss.Rm() === this && -1 !== ss._indexInSceneTransformNodesArray || (ss._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ss), ss.parent || ss._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ss))
      }
      removeTransformNode(ss) {
        const Qs = ss._indexInSceneTransformNodesArray;
        if (-1 !== Qs) {
          if (Qs !== this.transformNodes.length - 1) {
            const ss = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[Qs] = ss, ss._indexInSceneTransformNodesArray = Qs
          }
          ss._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ss.parent || ss._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ss), Qs
      }
      removeSkeleton(ss) {
        const Qs = this.skeletons.indexOf(ss);
        return -1 !== Qs && (this.skeletons.splice(Qs, 1), this.onSkeletonRemovedObservable.notifyObservers(ss), this._executeActiveContainerCleanup(this._activeSkeletons)), Qs
      }
      removeMorphTargetManager(ss) {
        const Qs = this.morphTargetManagers.indexOf(ss);
        return -1 !== Qs && this.morphTargetManagers.splice(Qs, 1), Qs
      }
      removeLight(ss) {
        const Qs = this.lights.indexOf(ss);
        if (-1 !== Qs) {
          for (const Qs of this.meshes) Qs._removeLightSource(ss, !1);
          this.lights.splice(Qs, 1), this.sortLightsByPriority(), ss.parent || ss._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ss)
        }
        return Qs
      }
      removeCamera(ss) {
        const Qs = this.cameras.indexOf(ss);
        if (-1 !== Qs && (this.cameras.splice(Qs, 1), ss.parent || ss._removeFromSceneRootNodes()), this.activeCameras) {
          const Qs = this.activeCameras.indexOf(ss); - 1 !== Qs && this.activeCameras.splice(Qs, 1)
        }
        return this.activeCamera === ss && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ss), Qs
      }
      removeParticleSystem(ss) {
        const Qs = this.Lk.indexOf(ss);
        return -1 !== Qs && (this.Lk.splice(Qs, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ss), Qs
      }
      removeAnimation(ss) {
        const Qs = this.animations.indexOf(ss);
        return -1 !== Qs && this.animations.splice(Qs, 1), Qs
      }
      stopAnimation(ss, Qs, fs) {}
      removeAnimationGroup(ss) {
        const Qs = this.animationGroups.indexOf(ss);
        return -1 !== Qs && this.animationGroups.splice(Qs, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ss), Qs
      }
      removeMultiMaterial(ss) {
        const Qs = this.multiMaterials.indexOf(ss);
        return -1 !== Qs && this.multiMaterials.splice(Qs, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ss), Qs
      }
      removeMaterial(ss) {
        const Qs = ss._indexInSceneMaterialArray;
        if (-1 !== Qs && Qs < this.materials.length) {
          if (Qs !== this.materials.length - 1) {
            const ss = this.materials[this.materials.length - 1];
            this.materials[Qs] = ss, ss._indexInSceneMaterialArray = Qs
          }
          ss._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ss), Qs
      }
      removeActionManager(ss) {
        const Qs = this.actionManagers.indexOf(ss);
        return -1 !== Qs && this.actionManagers.splice(Qs, 1), Qs
      }
      removeTexture(ss) {
        const Qs = this.textures.indexOf(ss);
        return -1 !== Qs && this.textures.splice(Qs, 1), this.onTextureRemovedObservable.notifyObservers(ss), Qs
      }
      removeFrameGraph(ss) {
        const Qs = this.frameGraphs.indexOf(ss);
        return -1 !== Qs && this.frameGraphs.splice(Qs, 1), this.onFrameGraphRemovedObservable.notifyObservers(ss), Qs
      }
      removeObjectRenderer(ss) {
        const Qs = this.objectRenderers.indexOf(ss);
        return -1 !== Qs && this.objectRenderers.splice(Qs, 1), this.onObjectRendererRemovedObservable.notifyObservers(ss), Qs
      }
      removePostProcess(ss) {
        const Qs = this.postProcesses.indexOf(ss);
        return -1 !== Qs && this.postProcesses.splice(Qs, 1), this.onPostProcessRemovedObservable.notifyObservers(ss), Qs
      }
      removeEffectLayer(ss) {
        const Qs = this.effectLayers.indexOf(ss);
        return -1 !== Qs && this.effectLayers.splice(Qs, 1), this.onEffectLayerRemovedObservable.notifyObservers(ss), Qs
      }
      addLight(ss) {
        if (!this._blockEntityCollection) {
          this.lights.push(ss), this.sortLightsByPriority(), ss.parent || ss._addToSceneRootNodes();
          for (const Qs of this.meshes) - 1 === Qs.lightSources.indexOf(ss) && (Qs.lightSources.push(ss), Qs._resyncLightSources());
          ws.c.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ss)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(os.b.CompareLightsPriority)
      }
      addCamera(ss) {
        this._blockEntityCollection || (this.cameras.push(ss), ws.c.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ss)
        })), ss.parent || ss._addToSceneRootNodes())
      }
      addSkeleton(ss) {
        this._blockEntityCollection || (this.skeletons.push(ss), ws.c.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ss)
        })))
      }
      addParticleSystem(ss) {
        this._blockEntityCollection || (this.Lk.push(ss), ws.c.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ss)
        })))
      }
      addAnimation(ss) {
        this._blockEntityCollection || this.animations.push(ss)
      }
      addAnimationGroup(ss) {
        this._blockEntityCollection || (this.animationGroups.push(ss), ws.c.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ss)
        })))
      }
      addMultiMaterial(ss) {
        this._blockEntityCollection || (this.multiMaterials.push(ss), ws.c.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMaterial(ss) {
        this._blockEntityCollection || ss.Rm() === this && -1 !== ss._indexInSceneMaterialArray || (ss._indexInSceneMaterialArray = this.materials.length, this.materials.push(ss), ws.c.SetImmediate((() => {
          this.onNewMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMorphTargetManager(ss) {
        this._blockEntityCollection || this.morphTargetManagers.push(ss)
      }
      addGeometry(ss) {
        this._blockEntityCollection || (this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = this.geometries.length), this.geometries.push(ss))
      }
      addActionManager(ss) {
        this.actionManagers.push(ss)
      }
      addTexture(ss) {
        this._blockEntityCollection || (this.textures.push(ss), this.onNewTextureAddedObservable.notifyObservers(ss))
      }
      addFrameGraph(ss) {
        this.frameGraphs.push(ss), ws.c.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ss)
        }))
      }
      addObjectRenderer(ss) {
        this.objectRenderers.push(ss), ws.c.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ss)
        }))
      }
      addPostProcess(ss) {
        this._blockEntityCollection || (this.postProcesses.push(ss), ws.c.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ss)
        })))
      }
      addEffectLayer(ss) {
        this._blockEntityCollection || (this.effectLayers.push(ss), ws.c.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ss)
        })))
      }
      switchActiveCamera(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ss, Qs && ss.attachControl())
      }
      setActiveCameraById(ss) {
        const Qs = this.getCameraById(ss);
        return Qs ? (this.activeCamera = Qs, Qs) : null
      }
      setActiveCameraByName(ss) {
        const Qs = this.getCameraByName(ss);
        return Qs ? (this.activeCamera = Qs, Qs) : null
      }
      getAnimationGroupByName(ss) {
        for (let Qs = 0; Qs < this.animationGroups.length; Qs++)
          if (this.animationGroups[Qs].name === ss) return this.animationGroups[Qs];
        return null
      }
      _getMaterial(ss, Qs) {
        for (let fs = 0; fs < this.materials.length; fs++) {
          const ss = this.materials[fs];
          if (Qs(ss)) return ss
        }
        if (ss)
          for (let fs = 0; fs < this.multiMaterials.length; fs++) {
            const ss = this.multiMaterials[fs];
            if (Qs(ss)) return ss
          }
        return null
      }
      getMaterialByUniqueID(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ss, Qs)
      }
      getMaterialByUniqueId(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qs, (Qs => Qs.uniqueId === ss))
      }
      getMaterialById(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qs, (Qs => Qs.id === ss))
      }
      getMaterialByName(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(Qs, (Qs => Qs.name === ss))
      }
      getLastMaterialById(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let fs = this.materials.length - 1; fs >= 0; fs--)
          if (this.materials[fs].id === ss) return this.materials[fs];
        if (Qs)
          for (let fs = this.multiMaterials.length - 1; fs >= 0; fs--)
            if (this.multiMaterials[fs].id === ss) return this.multiMaterials[fs];
        return null
      }
      getTextureByUniqueId(ss) {
        for (let Qs = 0; Qs < this.textures.length; Qs++)
          if (this.textures[Qs].uniqueId === ss) return this.textures[Qs];
        return null
      }
      getTextureByName(ss) {
        for (let Qs = 0; Qs < this.textures.length; Qs++)
          if (this.textures[Qs].name === ss) return this.textures[Qs];
        return null
      }
      getCameraById(ss) {
        for (let Qs = 0; Qs < this.cameras.length; Qs++)
          if (this.cameras[Qs].id === ss) return this.cameras[Qs];
        return null
      }
      getCameraByUniqueId(ss) {
        for (let Qs = 0; Qs < this.cameras.length; Qs++)
          if (this.cameras[Qs].uniqueId === ss) return this.cameras[Qs];
        return null
      }
      getCameraByName(ss) {
        for (let Qs = 0; Qs < this.cameras.length; Qs++)
          if (this.cameras[Qs].name === ss) return this.cameras[Qs];
        return null
      }
      getBoneById(ss) {
        for (let Qs = 0; Qs < this.skeletons.length; Qs++) {
          const fs = this.skeletons[Qs];
          for (let Qs = 0; Qs < fs.bones.length; Qs++)
            if (fs.bones[Qs].id === ss) return fs.bones[Qs]
        }
        return null
      }
      getBoneByName(ss) {
        for (let Qs = 0; Qs < this.skeletons.length; Qs++) {
          const fs = this.skeletons[Qs];
          for (let Qs = 0; Qs < fs.bones.length; Qs++)
            if (fs.bones[Qs].name === ss) return fs.bones[Qs]
        }
        return null
      }
      getLightByName(ss) {
        for (let Qs = 0; Qs < this.lights.length; Qs++)
          if (this.lights[Qs].name === ss) return this.lights[Qs];
        return null
      }
      getLightById(ss) {
        for (let Qs = 0; Qs < this.lights.length; Qs++)
          if (this.lights[Qs].id === ss) return this.lights[Qs];
        return null
      }
      getLightByUniqueId(ss) {
        for (let Qs = 0; Qs < this.lights.length; Qs++)
          if (this.lights[Qs].uniqueId === ss) return this.lights[Qs];
        return null
      }
      getParticleSystemById(ss) {
        for (let Qs = 0; Qs < this.Lk.length; Qs++)
          if (this.Lk[Qs].id === ss) return this.Lk[Qs];
        return null
      }
      getGeometryById(ss) {
        for (let Qs = 0; Qs < this.geometries.length; Qs++)
          if (this.geometries[Qs].id === ss) return this.geometries[Qs];
        return null
      }
      _getGeometryByUniqueId(ss) {
        if (this._geometriesByUniqueId) {
          const Qs = this._geometriesByUniqueId[ss];
          if (void 0 !== Qs) return this.geometries[Qs]
        } else
          for (let Qs = 0; Qs < this.geometries.length; Qs++)
            if (this.geometries[Qs].uniqueId === ss) return this.geometries[Qs];
        return null
      }
      getFrameGraphByName(ss) {
        for (let Qs = 0; Qs < this.frameGraphs.length; Qs++)
          if (this.frameGraphs[Qs].name === ss) return this.frameGraphs[Qs];
        return null
      }
      pushGeometry(ss, Qs) {
        return !(!Qs && this._getGeometryByUniqueId(ss.uniqueId)) && (this.addGeometry(ss), ws.c.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ss)
        })), !0)
      }
      removeGeometry(ss) {
        let Qs;
        if (this._geometriesByUniqueId) {
          if (Qs = this._geometriesByUniqueId[ss.uniqueId], void 0 === Qs) return !1
        } else if (Qs = this.geometries.indexOf(ss), Qs < 0) return !1;
        if (Qs !== this.geometries.length - 1) {
          const ss = this.geometries[this.geometries.length - 1];
          ss && (this.geometries[Qs] = ss, this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = Qs))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ss), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ss) {
        for (let Qs = 0; Qs < this.meshes.length; Qs++)
          if (this.meshes[Qs].id === ss) return this.meshes[Qs];
        return null
      }
      getMeshesById(ss) {
        return this.meshes.filter((function(Qs) {
          return Qs.id === ss
        }))
      }
      getTransformNodeById(ss) {
        for (let Qs = 0; Qs < this.transformNodes.length; Qs++)
          if (this.transformNodes[Qs].id === ss) return this.transformNodes[Qs];
        return null
      }
      getTransformNodeByUniqueId(ss) {
        for (let Qs = 0; Qs < this.transformNodes.length; Qs++)
          if (this.transformNodes[Qs].uniqueId === ss) return this.transformNodes[Qs];
        return null
      }
      getTransformNodesById(ss) {
        return this.transformNodes.filter((function(Qs) {
          return Qs.id === ss
        }))
      }
      getMeshByUniqueId(ss) {
        for (let Qs = 0; Qs < this.meshes.length; Qs++)
          if (this.meshes[Qs].uniqueId === ss) return this.meshes[Qs];
        return null
      }
      getLastMeshById(ss) {
        for (let Qs = this.meshes.length - 1; Qs >= 0; Qs--)
          if (this.meshes[Qs].id === ss) return this.meshes[Qs];
        return null
      }
      getLastTransformNodeById(ss) {
        for (let Qs = this.transformNodes.length - 1; Qs >= 0; Qs--)
          if (this.transformNodes[Qs].id === ss) return this.transformNodes[Qs];
        return null
      }
      getLastEntryById(ss) {
        let Qs;
        for (Qs = this.meshes.length - 1; Qs >= 0; Qs--)
          if (this.meshes[Qs].id === ss) return this.meshes[Qs];
        for (Qs = this.transformNodes.length - 1; Qs >= 0; Qs--)
          if (this.transformNodes[Qs].id === ss) return this.transformNodes[Qs];
        for (Qs = this.cameras.length - 1; Qs >= 0; Qs--)
          if (this.cameras[Qs].id === ss) return this.cameras[Qs];
        for (Qs = this.lights.length - 1; Qs >= 0; Qs--)
          if (this.lights[Qs].id === ss) return this.lights[Qs];
        for (Qs = this.skeletons.length - 1; Qs >= 0; Qs--) {
          const fs = this.skeletons[Qs];
          for (let Qs = fs.bones.length - 1; Qs >= 0; Qs--)
            if (fs.bones[Qs].id === ss) return fs.bones[Qs]
        }
        return null
      }
      getNodeById(ss) {
        const Qs = this.getMeshById(ss);
        if (Qs) return Qs;
        const fs = this.getTransformNodeById(ss);
        if (fs) return fs;
        const Ts = this.getLightById(ss);
        if (Ts) return Ts;
        const ws = this.getCameraById(ss);
        if (ws) return ws;
        const Ds = this.getBoneById(ss);
        return Ds || null
      }
      getNodeByName(ss) {
        const Qs = this.getMeshByName(ss);
        if (Qs) return Qs;
        const fs = this.getTransformNodeByName(ss);
        if (fs) return fs;
        const Ts = this.getLightByName(ss);
        if (Ts) return Ts;
        const ws = this.getCameraByName(ss);
        if (ws) return ws;
        const Ds = this.getBoneByName(ss);
        return Ds || null
      }
      getMeshByName(ss) {
        for (let Qs = 0; Qs < this.meshes.length; Qs++)
          if (this.meshes[Qs].name === ss) return this.meshes[Qs];
        return null
      }
      getTransformNodeByName(ss) {
        for (let Qs = 0; Qs < this.transformNodes.length; Qs++)
          if (this.transformNodes[Qs].name === ss) return this.transformNodes[Qs];
        return null
      }
      getLastSkeletonById(ss) {
        for (let Qs = this.skeletons.length - 1; Qs >= 0; Qs--)
          if (this.skeletons[Qs].id === ss) return this.skeletons[Qs];
        return null
      }
      getSkeletonByUniqueId(ss) {
        for (let Qs = 0; Qs < this.skeletons.length; Qs++)
          if (this.skeletons[Qs].uniqueId === ss) return this.skeletons[Qs];
        return null
      }
      getSkeletonById(ss) {
        for (let Qs = 0; Qs < this.skeletons.length; Qs++)
          if (this.skeletons[Qs].id === ss) return this.skeletons[Qs];
        return null
      }
      getSkeletonByName(ss) {
        for (let Qs = 0; Qs < this.skeletons.length; Qs++)
          if (this.skeletons[Qs].name === ss) return this.skeletons[Qs];
        return null
      }
      getMorphTargetManagerById(ss) {
        for (let Qs = 0; Qs < this.morphTargetManagers.length; Qs++)
          if (this.morphTargetManagers[Qs].uniqueId === ss) return this.morphTargetManagers[Qs];
        return null
      }
      getMorphTargetById(ss) {
        for (let Qs = 0; Qs < this.morphTargetManagers.length; ++Qs) {
          const fs = this.morphTargetManagers[Qs];
          for (let Qs = 0; Qs < fs.numTargets; ++Qs) {
            const Ts = fs.getTarget(Qs);
            if (Ts.id === ss) return Ts
          }
        }
        return null
      }
      getMorphTargetByName(ss) {
        for (let Qs = 0; Qs < this.morphTargetManagers.length; ++Qs) {
          const fs = this.morphTargetManagers[Qs];
          for (let Qs = 0; Qs < fs.numTargets; ++Qs) {
            const Ts = fs.getTarget(Qs);
            if (Ts.name === ss) return Ts
          }
        }
        return null
      }
      getPostProcessByName(ss) {
        for (let Qs = 0; Qs < this.postProcesses.length; ++Qs) {
          const fs = this.postProcesses[Qs];
          if (fs.name === ss) return fs
        }
        return null
      }
      isActiveMesh(ss) {
        return -1 !== this._activeMeshes.indexOf(ss)
      }
      get uid() {
        return this._uid || (this._uid = Ts.k.RandomId()), this._uid
      }
      addExternalData(ss, Qs) {
        return this._externalData || (this._externalData = new Fs), this._externalData.add(ss, Qs)
      }
      getExternalData(ss) {
        return this._externalData ? this._externalData.get(ss) : null
      }
      getOrAddExternalDataWithFactory(ss, Qs) {
        return this._externalData || (this._externalData = new Fs), this._externalData.getOrAddWithFactory(ss, Qs)
      }
      removeExternalData(ss) {
        return this._externalData.remove(ss)
      }
      _evaluateSubMesh(ss, Qs, fs, Ts) {
        if (Ts || ss.isInFrustum(this._frustumPlanes)) {
          for (let Ts = 0, ws = this._evaluateSubMeshStage; Ts < ws.length; Ts++) {
            ws[Ts].action(Qs, ss)
          }
          const fs = ss.pO();
          null !== fs && void 0 !== fs && (fs.hasRenderTargetTextures && null != fs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(fs) && (this._processedMaterials.push(fs), this._materialsRenderTargets.concatWithNoDuplicate(fs.getRenderTargetTextures())), this._renderingManager.dispatch(ss, Qs, fs))
        }
      }
      freeProcessedMaterials() {
        this._processedMaterials.dispose()
      }
      get blockfreeActiveMeshesAndRenderingGroups() {
        return this._preventFreeActiveMeshesAndRenderingGroups
      }
      set blockfreeActiveMeshesAndRenderingGroups(ss) {
        this._preventFreeActiveMeshesAndRenderingGroups !== ss && (ss && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ss)
      }
      freeActiveMeshes() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
          for (let ss = 0; ss < this.activeCameras.length; ss++) {
            const Qs = this.activeCameras[ss];
            Qs && Qs._activeMeshes && Qs._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ss = 0; ss < this.textures.length; ss++) {
            const Qs = this.textures[ss];
            Qs && Qs.renderList && Qs.freeRenderingGroups()
          }
      }
      _isInIntermediateRendering() {
        return this._intermediateRendering
      }
      _isInRenderingMeshEvaluation() {
        return this._renderingMeshEvaluationDepth > 0
      }
      freezeActiveMeshes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Ks = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ss of Ks) ss.objectRenderer._freezeActiveMeshes(Ts);
          return this._freezeActiveMeshesCancel = (0, ws.g)((() => {
            let ss = !0,
              Qs = !0;
            for (const fs of Ks) ss && (ss = fs.objectRenderer._isFrozen), Qs && (Qs = null !== fs.objectRenderer._freezeActiveMeshesCancel);
            if (ss) return !0;
            if (!Qs) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ds, this._skipEvaluateActiveMeshesCompletely = ss, Qs?.()
          }), ((ss, Qs) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), Qs) {
              const Qs = "Scene: Timeout while waiting for meshes to be frozen.";
              fs ? fs(Qs) : (ff.e.Error(Qs), ss && ff.e.Error(ss))
            } else {
              const Qs = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              fs ? fs(Qs) : (ff.e.Error(Qs), ss && (ff.e.Error(ss), ss.stack && ff.e.Error(ss.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Ds, this._skipEvaluateActiveMeshesCompletely = ss, Ts)
              for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
            Qs && Qs()
          } else fs && fs("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Qs = this.meshes[ss];
          Qs._internalAbstractMeshDataInfo && (Qs._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ss = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const Qs of ss) Qs.objectRenderer._unfreezeActiveMeshes()
        } else
          for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._unFreeze();
        return this._activeMeshesFrozen = !1, this
      }
      _executeActiveContainerCleanup(ss) {
        (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => ss.dispose()))
      }
      _evaluateActiveMeshes() {
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset()));
        if (this._activeMeshesFrozen && this._activeMeshes.length) {
          if (!this._skipEvaluateActiveMeshesCompletely) {
            const ss = this._activeMeshes.length;
            for (let Qs = 0; Qs < ss; Qs++) {
              this._activeMeshes.data[Qs].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ss = this._activeParticleSystems.length;
            for (let Qs = 0; Qs < ss; Qs++) this._activeParticleSystems.data[Qs].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let ws = 0, Ds = this._beforeEvaluateActiveMeshStage; ws < Ds.length; ws++) {
          Ds[ws].action()
        }
        const ss = this.getActiveMeshCandidates(),
          Qs = ss.length,
          fs = bs.b.Enabled,
          Ts = this.customLODSelector;
        for (let ws = 0; ws < Qs; ws++) {
          const Qs = ss.data[ws],
            Ds = !Ts && !Qs.wV && !Qs._internalMeshDataInfo?._LODLevels.length;
          let Ks, ls;
          if ((Ds || (Ks = Qs._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ks ? Ks[1] = -1 : (Ks = [Qs, -1], Qs._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ks))), !Qs.isBlocked) && (fs && this._totalVertices.addCount(Qs.getTotalVertices(), !1), Qs.isReady() && Qs.isEnabled() && !Qs.cH.hasAZeroComponent)) {
            if (Qs.computeWorldMatrix(), Qs.actionManager && Qs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Qs), Ds) ls = Qs;
            else if (ls = Ts ? Ts(Qs, this.activeCamera) : Qs.getLOD(this.activeCamera), Ks[0] = ls, Ks[1] = this._frameId, void 0 === ls || null === ls) continue;
            if (ls !== Qs && 0 !== ls.billboardMode && ls.computeWorldMatrix(), Qs._preActivate(), Qs.isVisible && Qs.visibility > 0 && 0 !== (Qs.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Qs.JO || Qs.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(Qs), this.activeCamera._activeMeshes.push(Qs), ls !== Qs && ls._activate(this._renderId, !1);
              for (let ss = 0, fs = this._preActiveMeshStage; ss < fs.length; ss++) {
                fs[ss].action(Qs)
              }
              Qs._activate(this._renderId, !1) && (Qs.wV ? Qs._internalAbstractMeshDataInfo._actAsRegularMesh && (ls = Qs) : ls._internalAbstractMeshDataInfo._onlyForInstances = !1, ls._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(Qs, ls)), Qs._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ss = 0; ss < this.Lk.length; ss++) {
            const Qs = this.Lk[ss];
            if (!Qs.isStarted() || !Qs.emitter) continue;
            const fs = Qs.emitter;
            fs.position && !fs.isEnabled() || (this._activeParticleSystems.push(Qs), Qs.animate(), this._renderingManager.dispatchParticles(Qs))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ss) {
        this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameGraph && ss.applySkeleton(ss.skeleton))
      }
      _activeMesh(ss, Qs) {
        this._prepareSkeleton(Qs);
        let fs = ss.EFs || ss.wV || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Qs.JO;
        if (Qs && Qs.Zk && Qs.Zk.length > 0) {
          const Ts = this.getActiveSubMeshCandidates(Qs),
            ws = Ts.length;
          fs = fs || 1 === ws;
          for (let Ds = 0; Ds < ws; Ds++) {
            const ws = Ts.data[Ds];
            this._evaluateSubMesh(ws, Qs, ss, fs)
          }
        }
      }
      updateTransformMatrix(ss) {
        const Qs = this.activeCamera;
        if (Qs)
          if (Qs._renderingMultiview) {
            const fs = Qs._rigCameras[0],
              Ts = Qs._rigCameras[1];
            this.setTransformMatrix(fs.getViewMatrix(), fs.getProjectionMatrix(ss), Ts.getViewMatrix(), Ts.getProjectionMatrix(ss))
          } else this.setTransformMatrix(Qs.getViewMatrix(), Qs.getProjectionMatrix(ss))
      }
      _bindFrameBuffer(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), Qs && this._clearFrameBuffer(ss)
      }
      _clearFrameBuffer(ss) {
        if (ss && ss._multiviewTexture);
        else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
          const Qs = ss.outputRenderTarget;
          Qs.onClearObservable.hasObservers() ? Qs.onClearObservable.notifyObservers(this._engine) : Qs.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(Qs.clearColor || this._clearColor, !Qs._cleared, !0, !0), Qs._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ss && ss._skipRendering) return;
        const ws = this._engine;
        if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
        if (ws.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && fs) {
          let Qs = !0;
          ss._renderingMultiview && ss.outputRenderTarget && (Qs = ss.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ss.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ss._renderingMultiview && ss.outputRenderTarget && (ss.outputRenderTarget.skipInitialClear = Qs)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ss.outputRenderTarget?.renderPassId ?? ss.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let Ts = 0; Ts < this._softwareSkinnedMeshes.length; Ts++) {
          const ss = this._softwareSkinnedMeshes.data[Ts];
          ss.applySkeleton(ss.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ss.customRenderTargets && ss.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ss.customRenderTargets), Qs && Qs.customRenderTargets && Qs.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(Qs.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let Ts = 0, ls = this._gatherActiveCameraRenderTargetsStage; Ts < ls.length; Ts++) {
          ls[Ts].action(this._renderTargets)
        }
        let Ds = !1;
        if (this.renderTargetsEnabled) {
          let ss;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            Ts.k.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const Qs = this.getBoundingBoxRenderer?.();
            for (let fs = 0; fs < this._renderTargets.length; fs++) {
              const Ts = this._renderTargets.data[fs];
              if (Ts._shouldRender()) {
                this._renderId++;
                const fs = Ts.activeCamera && Ts.activeCamera !== this.activeCamera;
                Qs && !ss && (ss = Qs.renderList.length > 0 ? Qs.renderList.data.slice() : [], ss.length = Qs.renderList.length), Ts.render(fs, this.dumpNextRenderTargets), Ds = !0
              }
            }
            Qs && ss && (Qs.renderList.data = ss, Qs.renderList.length = ss.length), Ts.k.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const Qs = this.getBoundingBoxRenderer?.();
            Qs && !ss && (ss = Qs.renderList.length > 0 ? Qs.renderList.data.slice() : [], ss.length = Qs.renderList.length);
            for (let ss = 0, fs = this._cameraDrawRenderTargetStage; ss < fs.length; ss++) {
              Ds = fs[ss].action(this.activeCamera) || Ds
            }
            Qs && ss && (Qs.renderList.data = ss, Qs.renderList.length = ss.length)
          }
          this._intermediateRendering = !1
        }
        Ds && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ss._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let Ts = 0, ls = this._beforeCameraDrawStage; Ts < ls.length; Ts++) {
          ls[Ts].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Ks = ws.snapshotRendering && 1 === ws.snapshotRenderingMode;
        Ks && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ks), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let Ts = 0, ls = this._afterCameraDrawStage; Ts < ls.length; Ts++) {
          ls[Ts].action(this.activeCamera)
        }
        if (this.postProcessManager && !ss._multiviewTexture) {
          const Qs = ss.outputRenderTarget ? ss.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ss.isIntermediate, Qs)
        }
        for (let Ts = 0, ls = this._afterCameraPostProcessStage; Ts < ls.length; Ts++) {
          ls[Ts].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, Qs), void this.onAfterRenderCameraObservable.notifyObservers(ss);
        if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ss);
          for (let Qs = 0; Qs < ss._rigCameras.length; Qs++) this._renderForCamera(ss._rigCameras[Qs], ss)
        }
        this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
      }
      _checkIntersections() {
        for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
          const Qs = this._meshesForIntersections.data[ss];
          if (Qs.actionManager)
            for (let ss = 0; Qs.actionManager && ss < Qs.actionManager.actions.length; ss++) {
              const fs = Qs.actionManager.actions[ss];
              if (12 === fs.trigger || 13 === fs.trigger) {
                const ss = fs.getTriggerParameter(),
                  Ts = ss.mesh ? ss.mesh : ss,
                  ws = Ts.pFs(Qs, ss.usePreciseIntersection),
                  Ds = Qs._intersectionsInProgress.indexOf(Ts);
                ws && -1 === Ds ? 12 === fs.trigger ? (fs._executeCurrent(Os.CreateNew(Qs, void 0, Ts)), Qs._intersectionsInProgress.push(Ts)) : 13 === fs.trigger && Qs._intersectionsInProgress.push(Ts) : !ws && Ds > -1 && (13 === fs.trigger && fs._executeCurrent(Os.CreateNew(Qs, void 0, Ts)), Qs.actionManager.hasSpecificTrigger(13, (ss => {
                  const Qs = ss.mesh ? ss.mesh : ss;
                  return Ts === Qs
                })) && 13 !== fs.trigger || Qs._intersectionsInProgress.splice(Ds, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ss) {}
      _animate(ss) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ss = Math.max(lf.MinDeltaTime, Math.min(this._engine.getDeltaTime(), lf.MaxDeltaTime)) + this._timeAccumulator;
          const Qs = this._engine.getTimeStep(),
            fs = 1e3 / Qs / 1e3;
          let Ts = 0;
          const ws = this._engine.getLockstepMaxSteps();
          let Ds = Math.floor(ss / Qs);
          for (Ds = Math.min(Ds, ws); ss > 0 && Ts < Ds;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Qs * fs, this._animate(Qs), this.onAfterAnimationsObservable.notifyObservers(this), this.RY && this._advancePhysicsEngineStep(Qs), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, Ts++, ss -= Qs;
          this._timeAccumulator = ss < 0 ? 0 : ss
        } else {
          const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(lf.MinDeltaTime, Math.min(this._engine.getDeltaTime(), lf.MaxDeltaTime));
          this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.RY && this._advancePhysicsEngineStep(ss)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ss) {
        if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
          for (let Qs = 0; Qs < ss.rigCameras.length; ++Qs) {
            const fs = ss.rigCameras[Qs].outputRenderTarget;
            fs && (fs._cleared = !1)
          }
      }
      resetDrawCache(ss) {
        if (this.meshes)
          for (const Qs of this.meshes) Qs.resetDrawCache(ss)
      }
      _renderWithFrameGraph() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ss)
          for (const fs of this.cameras)
            if (fs.update(), 0 !== fs.cameraRigMode)
              for (let ss = 0; ss < fs._rigCameras.length; ss++) fs._rigCameras[ss].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(Qs)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ss) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const Qs = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Ts.k.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ss = 0; ss < this._renderTargets.length; ss++) {
            const fs = this._renderTargets.data[ss],
              Ts = fs.activeCamera || Qs;
            this._renderRenderTarget(fs, Ts, !0, this.dumpNextRenderTargets)
          }
          Ts.k.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let fs = 0, Ts = this._beforeClearStage; fs < Ts.length; fs++) {
          Ts[fs].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const Qs = this.getActiveMeshCandidates(),
            fs = Qs.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ss = 0; ss < fs; ss++) {
                const fs = Qs.data[ss];
                fs._internalAbstractMeshDataInfo._wasActiveLastFrame && fs.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ss = this._activeParticleSystems.length;
              for (let Qs = 0; Qs < ss; Qs++) this._activeParticleSystems.data[Qs].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let Ts = 0; Ts < fs; Ts++) {
              const fs = Qs.data[Ts];
              fs._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, fs.isBlocked || (this._totalVertices.addCount(fs.getTotalVertices(), !1), fs.isReady() && fs.isEnabled() && !fs.cH.hasAZeroComponent && (fs.computeWorldMatrix(ss), fs.actionManager && fs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(fs)))
            }
            if (this.particlesEnabled)
              for (let ss = 0; ss < this.Lk.length; ss++) {
                const Qs = this.Lk[ss];
                if (!Qs.isStarted() || !Qs.emitter) continue;
                const fs = Qs.emitter;
                fs.position && !fs.isEnabled() || (this._activeParticleSystems.push(Qs), Qs.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ss._shouldRender()) {
          if (this._renderId++, this.activeCamera = Qs, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(fs, Ts)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.bZ) return;
        const fs = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ss, Qs)
        } finally {
          this._renderingMeshEvaluationDepth = fs
        }
      }
      _renderFrame(ss, Qs) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Ms.e.Rm = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const fs of this.activeCameras) this._checkCameraRenderTarget(fs);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), Qs || this.animate();
        for (let fs = 0, Ts = this._beforeCameraUpdateStage; fs < Ts.length; fs++) {
          Ts[fs].action()
        }
        if (ss)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let fs = 0; fs < this.activeCameras.length; fs++) {
              const ss = this.activeCameras[fs];
              if (ss.update(), 0 !== ss.cameraRigMode)
                for (let Qs = 0; Qs < ss._rigCameras.length; Qs++) ss._rigCameras[Qs].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let fs = 0; fs < this.activeCamera._rigCameras.length; fs++) this.activeCamera._rigCameras[fs].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, Qs);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ss = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            Ts.k.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let Qs = 0; Qs < this.customRenderTargets.length; Qs++) {
              const fs = this.customRenderTargets[Qs],
                Ts = fs.activeCamera || this.activeCamera;
              this._renderRenderTarget(fs, Ts, ss !== Ts, this.dumpNextRenderTargets)
            }
            Ts.k.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let Qs = 0, fs = this._beforeClearStage; Qs < fs.length; Qs++) {
            fs[Qs].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let Qs = 0, fs = this._gatherRenderTargetsStage; Qs < fs.length; Qs++) {
            fs[Qs].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let Qs = 0; Qs < this.activeCameras.length; Qs++) this._processSubCameras(this.activeCameras[Qs], Qs > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let fs = 0, Ts = this._afterRenderStage; fs < Ts.length; fs++) {
          Ts[fs].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ss = 0; ss < this._toBeDisposed.length; ss++) {
            const Qs = this._toBeDisposed[ss];
            Qs && Qs.dispose()
          }
          this._toBeDisposed.length = 0
        }
        this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
      }
      freezeMaterials() {
        for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].freeze()
      }
      unfreezeMaterials() {
        for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].unfreeze()
      }
      dispose() {
        if (this.bZ) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, cs.d)(this.stopAllAnimations)) {
          for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ss = this._activeRequests.slice();
        for (const Ds of ss) Ds.abort();
        this._activeRequests.length = 0;
        try {
          this.sV.notifyObservers(this)
        } catch (ws) {
          ff.e.Error("An error occurred while calling onDisposeObservable!", ws)
        }
        this.detachControl();
        const Qs = this._engine.getInputElement?.();
        if (Qs)
          for (let Ds = 0; Ds < this.cameras.length; Ds++) this.cameras[Ds].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ss => ss.dispose(!0))), this._disposeList(this.transformNodes, (ss => ss.dispose(!0)));
        const fs = this.cameras;
        this._disposeList(fs), this._disposeList(this.Lk), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let Ts = this._engine.scenes.indexOf(this);
        if (Ts > -1 && this._engine.scenes.splice(Ts, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Ms.l)(), Ns.c._LastCreatedScene === this) {
          Ns.c._LastCreatedScene = null;
          let ss = Ns.c.Instances.length - 1;
          for (; ss >= 0;) {
            const Qs = Ns.c.Instances[ss];
            if (Qs.scenes.length > 0) {
              Ns.c._LastCreatedScene = Qs.scenes[this._engine.scenes.length - 1];
              break
            }
            ss--
          }
        }
        Ts = this._engine._virtualScenes.indexOf(this), Ts > -1 && this._engine._virtualScenes.splice(Ts, 1), this._engine.wipeCaches(!0), this.sV.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ss, Qs) {
        const fs = ss.slice(0);
        Qs = Qs ?? (ss => ss.dispose());
        for (const Ts of fs) Qs(Ts);
        ss.length = 0
      }
      get bZ() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const Qs = this.meshes[ss].geometry;
          Qs && Qs.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ss of this.textures) {
          ss._buffer && (ss._buffer = null)
        }
      }
      getWorldExtends(ss) {
        const Qs = new Us.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          fs = new Us.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ss = ss || (() => !0);
        const Ts = this.meshes.filter(ss);
        for (const ws of Ts) {
          if (ws.computeWorldMatrix(!0), !ws.Zk || 0 === ws.Zk.length || ws.infiniteDistance) continue;
          const ss = ws.XV(),
            Ts = ss.boundingBox.minimumWorld,
            Ds = ss.boundingBox.maximumWorld;
          Us.m.CheckExtends(Ts, Qs, fs), Us.m.CheckExtends(Ds, Qs, fs)
        }
        return Qs.x === Number.MAX_VALUE ? {
          min: Us.m.Zero(),
          max: Us.m.Zero()
        } : {
          min: Qs,
          max: fs
        }
      }
      createPickingRay(ss, Qs, fs, Ts) {
        throw (0, cs.i)("Ray")
      }
      createPickingRayToRef(ss, Qs, fs, Ts, ws) {
        throw (0, cs.i)("Ray")
      }
      createPickingRayInCameraSpace(ss, Qs, fs) {
        throw (0, cs.i)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ss, Qs, fs, Ts) {
        throw (0, cs.i)("Ray")
      }
      aB(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = (0, cs.i)("Ray", !0);
        return Ks && ff.e.Warn(Ks), new Bs.c
      }
      pickWithBoundingInfo(ss, Qs, fs, Ts, ws) {
        const Ds = (0, cs.i)("Ray", !0);
        return Ds && ff.e.Warn(Ds), new Bs.c
      }
      pickWithRay(ss, Qs, fs, Ts) {
        throw (0, cs.i)("Ray")
      }
      multiPick(ss, Qs, fs, Ts, ws) {
        throw (0, cs.i)("Ray")
      }
      multiPickWithRay(ss, Qs, fs) {
        throw (0, cs.i)("Ray")
      }
      setPointerOverMesh(ss, Qs, fs) {
        this._inputManager.setPointerOverMesh(ss, Qs, fs)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ss of this.geometries) ss._rebuild();
        for (const ss of this.meshes) ss._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ss of this._components) ss.rebuild();
        for (const ss of this.Lk) ss.rebuild();
        if (this.spriteManagers)
          for (const ss of this.spriteManagers) ss.rebuild()
      }
      _rebuildTextures() {
        for (const ss of this.textures) ss._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ss, Qs, fs) {
        if (void 0 === Qs) return ss;
        const Ts = [];
        for (const ws in ss) {
          const Ds = ss[ws];
          vs.d && vs.d.MatchesQuery(Ds, Qs) && (!fs || fs(Ds)) && Ts.push(Ds)
        }
        return Ts
      }
      getMeshesByTags(ss, Qs) {
        return this._getByTags(this.meshes, ss, Qs)
      }
      getCamerasByTags(ss, Qs) {
        return this._getByTags(this.cameras, ss, Qs)
      }
      getLightsByTags(ss, Qs) {
        return this._getByTags(this.lights, ss, Qs)
      }
      getMaterialByTags(ss, Qs) {
        return this._getByTags(this.materials, ss, Qs).concat(this._getByTags(this.multiMaterials, ss, Qs))
      }
      getTransformNodesByTags(ss, Qs) {
        return this._getByTags(this.transformNodes, ss, Qs)
      }
      setRenderingOrder(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, Qs, fs, Ts)
      }
      setRenderingAutoClearDepthStencil(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, Qs, fs, Ts)
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._renderingManager.getAutoClearDepthStencilSetup(ss)
      }
      _forceBlockMaterialDirtyMechanism(ss) {
        this._blockMaterialDirtyMechanism = ss
      }
      get blockMaterialDirtyMechanism() {
        return this._blockMaterialDirtyMechanism
      }
      set blockMaterialDirtyMechanism(ss) {
        this._blockMaterialDirtyMechanism !== ss && (this._blockMaterialDirtyMechanism = ss, ss || this.markAllMaterialsAsDirty(127))
      }
      markAllMaterialsAsDirty(ss, Qs) {
        if (!this._blockMaterialDirtyMechanism)
          for (const fs of this.materials) Qs && !Qs(fs) || fs.VTs(ss)
      }
      _loadFile(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = (0, Ps.h)(ss, Qs, fs, Ts ? this.offlineProvider : void 0, ws, Ds, Ks);
        return this._activeRequests.push(ls), ls.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), ls
      }
      async _loadFileAsync(ss, Qs, fs, Ts, ws) {
        return await new Promise(((Ds, Ks) => {
          this._loadFile(ss, (ss => {
            Ds(ss)
          }), Qs, fs, Ts, ((ss, Qs) => {
            Ks(Qs)
          }), ws)
        }))
      }
      async _loadDelayedFileAsync(ss, Qs, fs) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const Ts = `${ss}|${Qs?"binary":"string"}`;
        let ws = this._delayedFileRequests.get(Ts);
        if (!ws) {
          ws = Qs ? this._loadFileAsync(ss, void 0, fs, !0) : this._loadFileAsync(ss, void 0, fs, !1);
          const Ds = ws;
          (async () => {
            try {
              await Ds
            } catch {}
            this._delayedFileRequests?.delete(Ts)
          })(), this._delayedFileRequests.set(Ts, ws)
        }
        return await ws
      }
      _requestFile(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = (0, Ps.s)(ss, Qs, fs, Ts ? this.offlineProvider : void 0, ws, Ds, Ks);
        return this._activeRequests.push(ls), ls.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), ls
      }
      async _requestFileAsync(ss, Qs, fs, Ts, ws) {
        return await new Promise(((Ds, Ks) => {
          this._requestFile(ss, (ss => {
            Ds(ss)
          }), Qs, fs, Ts, (ss => {
            Ks(ss)
          }), ws)
        }))
      }
      _readFile(ss, Qs, fs, Ts, ws) {
        const Ds = (0, Ps.k)(ss, Qs, fs, Ts, ws);
        return this._activeRequests.push(Ds), Ds.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Ds
      }
      async _readFileAsync(ss, Qs, fs) {
        return await new Promise(((Ts, ws) => {
          this._readFile(ss, (ss => {
            Ts(ss)
          }), Qs, fs, (ss => {
            ws(ss)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, cs.i)("performanceViewerSceneExtension")
      }
      setActiveCameraByID(ss) {
        return this.setActiveCameraById(ss)
      }
      getMaterialByID(ss) {
        return this.getMaterialById(ss)
      }
      getLastMaterialByID(ss) {
        return this.getLastMaterialById(ss)
      }
      getTextureByUniqueID(ss) {
        return this.getTextureByUniqueId(ss)
      }
      getCameraByID(ss) {
        return this.getCameraById(ss)
      }
      getCameraByUniqueID(ss) {
        return this.getCameraByUniqueId(ss)
      }
      getBoneByID(ss) {
        return this.getBoneById(ss)
      }
      getLightByID(ss) {
        return this.getLightById(ss)
      }
      getLightByUniqueID(ss) {
        return this.getLightByUniqueId(ss)
      }
      getParticleSystemByID(ss) {
        return this.getParticleSystemById(ss)
      }
      getGeometryByID(ss) {
        return this.getGeometryById(ss)
      }
      getMeshByID(ss) {
        return this.getMeshById(ss)
      }
      getMeshByUniqueID(ss) {
        return this.getMeshByUniqueId(ss)
      }
      getLastMeshByID(ss) {
        return this.getLastMeshById(ss)
      }
      getMeshesByID(ss) {
        return this.getMeshesById(ss)
      }
      getTransformNodeByID(ss) {
        return this.getTransformNodeById(ss)
      }
      getTransformNodeByUniqueID(ss) {
        return this.getTransformNodeByUniqueId(ss)
      }
      getTransformNodesByID(ss) {
        return this.getTransformNodesById(ss)
      }
      getNodeByID(ss) {
        return this.getNodeById(ss)
      }
      getLastEntryByID(ss) {
        return this.getLastEntryById(ss)
      }
      getLastSkeletonByID(ss) {
        return this.getLastSkeletonById(ss)
      }
    }
    lf.FOGMODE_NONE = 0, lf.FOGMODE_EXP = 1, lf.FOGMODE_EXP2 = 2, lf.FOGMODE_LINEAR = 3, lf.MinDeltaTime = 1, lf.MaxDeltaTime = 1e3, lf._OriginalDefaultMaterialFactory = lf.DefaultMaterialFactory;
    let Ff = !1;

    function vf() {
      Ff || (Ff = !0, (0, Tf.h)("BABYLON.Scene", lf))
    }(QQ = lf.prototype).sortActiveAnimatables ?? (QQ.sortActiveAnimatables = (0, cs.h)("Scene", "sortActiveAnimatables")), (fQ = lf.prototype).beginWeightedAnimation ?? (fQ.beginWeightedAnimation = (0, cs.h)("Scene", "beginWeightedAnimation")), (TQ = lf.prototype).beginAnimation ?? (TQ.beginAnimation = (0, cs.h)("Scene", "beginAnimation")), (wQ = lf.prototype).beginHierarchyAnimation ?? (wQ.beginHierarchyAnimation = (0, cs.h)("Scene", "beginHierarchyAnimation")), (DQ = lf.prototype).beginDirectAnimation ?? (DQ.beginDirectAnimation = (0, cs.h)("Scene", "beginDirectAnimation")), (KQ = lf.prototype).beginDirectHierarchyAnimation ?? (KQ.beginDirectHierarchyAnimation = (0, cs.h)("Scene", "beginDirectHierarchyAnimation")), (lQ = lf.prototype).getAnimatableByTarget ?? (lQ.getAnimatableByTarget = (0, cs.h)("Scene", "getAnimatableByTarget")), (FQ = lf.prototype).getAllAnimatablesByTarget ?? (FQ.getAllAnimatablesByTarget = (0, cs.h)("Scene", "getAllAnimatablesByTarget")), (vQ = lf.prototype).stopAllAnimations ?? (vQ.stopAllAnimations = (0, cs.h)("Scene", "stopAllAnimations")), (UQ = lf.prototype).getSoundByName ?? (UQ.getSoundByName = (0, cs.h)("Scene", "getSoundByName")), (HQ = lf.prototype).createOrUpdateSelectionOctree ?? (HQ.createOrUpdateSelectionOctree = (0, cs.h)("Scene", "createOrUpdateSelectionOctree")), (aQ = lf.prototype).createDefaultLight ?? (aQ.createDefaultLight = (0, cs.h)("Scene", "createDefaultLight")), (BQ = lf.prototype).createDefaultCamera ?? (BQ.createDefaultCamera = (0, cs.h)("Scene", "createDefaultCamera")), (OQ = lf.prototype).createDefaultCameraOrLight ?? (OQ.createDefaultCameraOrLight = (0, cs.h)("Scene", "createDefaultCameraOrLight")), (AQ = lf.prototype).createDefaultSkybox ?? (AQ.createDefaultSkybox = (0, cs.h)("Scene", "createDefaultSkybox")), (MQ = lf.prototype).createDefaultEnvironment ?? (MQ.createDefaultEnvironment = (0, cs.h)("Scene", "createDefaultEnvironment")), (yQ = lf.prototype).createDefaultVRExperience ?? (yQ.createDefaultVRExperience = (0, cs.h)("Scene", "createDefaultVRExperience")), (eQ = lf.prototype).createDefaultXRExperienceAsync ?? (eQ.createDefaultXRExperienceAsync = (0, cs.h)("Scene", "createDefaultXRExperienceAsync")), (nQ = lf.prototype).getGlowLayerByName ?? (nQ.getGlowLayerByName = (0, cs.h)("Scene", "getGlowLayerByName")), (NQ = lf.prototype).getHighlightLayerByName ?? (NQ.getHighlightLayerByName = (0, cs.h)("Scene", "getHighlightLayerByName")), (cQ = lf.prototype).getSelectionOutlineLayerByName ?? (cQ.getSelectionOutlineLayerByName = (0, cs.h)("Scene", "getSelectionOutlineLayerByName")), (GQ = lf.prototype).removeLensFlareSystem ?? (GQ.removeLensFlareSystem = (0, cs.h)("Scene", "removeLensFlareSystem")), (jQ = lf.prototype).addLensFlareSystem ?? (jQ.addLensFlareSystem = (0, cs.h)("Scene", "addLensFlareSystem")), (CQ = lf.prototype).getLensFlareSystemByName ?? (CQ.getLensFlareSystemByName = (0, cs.h)("Scene", "getLensFlareSystemByName")), (kQ = lf.prototype).getLensFlareSystemByID ?? (kQ.getLensFlareSystemByID = (0, cs.h)("Scene", "getLensFlareSystemByID")), (hQ = lf.prototype).getLensFlareSystemById ?? (hQ.getLensFlareSystemById = (0, cs.h)("Scene", "getLensFlareSystemById")), (ZQ = lf.prototype).getPhysicsEngine ?? (ZQ.getPhysicsEngine = (0, cs.h)("Scene", "getPhysicsEngine")), (LQ = lf.prototype).enablePhysics ?? (LQ.enablePhysics = (0, cs.h)("Scene", "enablePhysics")), (dQ = lf.prototype).disablePhysicsEngine ?? (dQ.disablePhysicsEngine = (0, cs.h)("Scene", "disablePhysicsEngine")), (tQ = lf.prototype).isPhysicsEnabled ?? (tQ.isPhysicsEnabled = (0, cs.h)("Scene", "isPhysicsEnabled")), (JQ = lf.prototype).deleteCompoundImpostor ?? (JQ.deleteCompoundImpostor = (0, cs.h)("Scene", "deleteCompoundImpostor")), (rQ = lf.prototype).removeReflectionProbe ?? (rQ.removeReflectionProbe = (0, cs.h)("Scene", "removeReflectionProbe")), (uQ = lf.prototype).addReflectionProbe ?? (uQ.addReflectionProbe = (0, cs.h)("Scene", "addReflectionProbe")), (IQ = lf.prototype).getBoundingBoxRenderer ?? (IQ.getBoundingBoxRenderer = (0, cs.h)("Scene", "getBoundingBoxRenderer")), (pQ = lf.prototype).enableDepthRenderer ?? (pQ.enableDepthRenderer = (0, cs.h)("Scene", "enableDepthRenderer")), (xQ = lf.prototype).disableDepthRenderer ?? (xQ.disableDepthRenderer = (0, cs.h)("Scene", "disableDepthRenderer")), (qQ = lf.prototype).enableFluidRenderer ?? (qQ.enableFluidRenderer = (0, cs.h)("Scene", "enableFluidRenderer")), (mQ = lf.prototype).disableFluidRenderer ?? (mQ.disableFluidRenderer = (0, cs.h)("Scene", "disableFluidRenderer")), (iQ = lf.prototype).enableGeometryBufferRenderer ?? (iQ.enableGeometryBufferRenderer = (0, cs.h)("Scene", "enableGeometryBufferRenderer")), (VQ = lf.prototype).disableGeometryBufferRenderer ?? (VQ.disableGeometryBufferRenderer = (0, cs.h)("Scene", "disableGeometryBufferRenderer")), (EQ = lf.prototype).enableIblCdfGenerator ?? (EQ.enableIblCdfGenerator = (0, cs.h)("Scene", "enableIblCdfGenerator")), (zQ = lf.prototype).disableIblCdfGenerator ?? (zQ.disableIblCdfGenerator = (0, cs.h)("Scene", "disableIblCdfGenerator")), (YQ = lf.prototype).getOutlineRenderer ?? (YQ.getOutlineRenderer = (0, cs.h)("Scene", "getOutlineRenderer")), (gQ = lf.prototype).enablePrePassRenderer ?? (gQ.enablePrePassRenderer = (0, cs.h)("Scene", "enablePrePassRenderer")), (bQ = lf.prototype).disablePrePassRenderer ?? (bQ.disablePrePassRenderer = (0, cs.h)("Scene", "disablePrePassRenderer")), (WQ = lf.prototype).enableSubSurfaceForPrePass ?? (WQ.enableSubSurfaceForPrePass = (0, cs.h)("Scene", "enableSubSurfaceForPrePass")), (XQ = lf.prototype).disableSubSurfaceForPrePass ?? (XQ.disableSubSurfaceForPrePass = (0, cs.h)("Scene", "disableSubSurfaceForPrePass")), (RQ = lf.prototype).pickSprite ?? (RQ.pickSprite = (0, cs.h)("Scene", "pickSprite")), (PQ = lf.prototype).pickSpriteWithRay ?? (PQ.pickSpriteWithRay = (0, cs.h)("Scene", "pickSpriteWithRay")), (oQ = lf.prototype).multiPickSprite ?? (oQ.multiPickSprite = (0, cs.h)("Scene", "multiPickSprite")), (SQ = lf.prototype).multiPickSpriteWithRay ?? (SQ.multiPickSpriteWithRay = (0, cs.h)("Scene", "multiPickSpriteWithRay")), (sf = lf.prototype).setPointerOverSprite ?? (sf.setPointerOverSprite = (0, cs.h)("Scene", "setPointerOverSprite")), (Qf = lf.prototype).getPointerOverSprite ?? (Qf.getPointerOverSprite = (0, cs.h)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(lf.prototype, "mainSoundTrack") || Object.defineProperty(lf.prototype, "mainSoundTrack", (0, cs.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(lf.prototype, "soundTracks") || Object.defineProperty(lf.prototype, "soundTracks", (0, cs.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(lf.prototype, "audioEnabled") || Object.defineProperty(lf.prototype, "audioEnabled", (0, cs.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(lf.prototype, "headphone") || Object.defineProperty(lf.prototype, "headphone", (0, cs.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(lf.prototype, "audioListenerPositionProvider") || Object.defineProperty(lf.prototype, "audioListenerPositionProvider", (0, cs.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(lf.prototype, "audioListenerRotationProvider") || Object.defineProperty(lf.prototype, "audioListenerRotationProvider", (0, cs.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(lf.prototype, "audioPositioningRefreshRate") || Object.defineProperty(lf.prototype, "audioPositioningRefreshRate", (0, cs.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(lf.prototype, "selectionOctree") || Object.defineProperty(lf.prototype, "selectionOctree", (0, cs.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(lf.prototype, "debugLayer") || Object.defineProperty(lf.prototype, "debugLayer", (0, cs.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(lf.prototype, "gamepadManager") || Object.defineProperty(lf.prototype, "gamepadManager", (0, cs.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(lf.prototype, "simplificationQueue") || Object.defineProperty(lf.prototype, "simplificationQueue", (0, cs.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(lf.prototype, "onBeforePhysicsObservable") || Object.defineProperty(lf.prototype, "onBeforePhysicsObservable", (0, cs.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(lf.prototype, "onAfterPhysicsObservable") || Object.defineProperty(lf.prototype, "onAfterPhysicsObservable", (0, cs.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(lf.prototype, "reflectionProbes") || Object.defineProperty(lf.prototype, "reflectionProbes", (0, cs.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(lf.prototype, "forceShowBoundingBoxes") || Object.defineProperty(lf.prototype, "forceShowBoundingBoxes", (0, cs.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(lf.prototype, "depthPeelingRenderer") || Object.defineProperty(lf.prototype, "depthPeelingRenderer", (0, cs.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(lf.prototype, "useOrderIndependentTransparency") || Object.defineProperty(lf.prototype, "useOrderIndependentTransparency", (0, cs.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(lf.prototype, "fluidRenderer") || Object.defineProperty(lf.prototype, "fluidRenderer", (0, cs.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(lf.prototype, "geometryBufferRenderer") || Object.defineProperty(lf.prototype, "geometryBufferRenderer", (0, cs.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(lf.prototype, "iblCdfGenerator") || Object.defineProperty(lf.prototype, "iblCdfGenerator", (0, cs.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(lf.prototype, "prePassRenderer") || Object.defineProperty(lf.prototype, "prePassRenderer", (0, cs.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(lf.prototype, "subSurfaceConfiguration") || Object.defineProperty(lf.prototype, "subSurfaceConfiguration", (0, cs.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(lf.prototype, "spriteManagers") || Object.defineProperty(lf.prototype, "spriteManagers", (0, cs.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(lf.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(lf.prototype, "onBeforeSpritesRenderingObservable", (0, cs.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(lf.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(lf.prototype, "onAfterSpritesRenderingObservable", (0, cs.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  42559: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      f: () => ws
    });
    class Ts {}
    Ts.NAME_EFFECTLAYER = "EffectLayer", Ts.NAME_LAYER = "Layer", Ts.NAME_LENSFLARESYSTEM = "LensFlareSystem", Ts.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Ts.NAME_PARTICLESYSTEM = "ParticleSystem", Ts.NAME_GAMEPAD = "Gamepad", Ts.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", Ts.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", Ts.NAME_PREPASSRENDERER = "PrePassRenderer", Ts.NAME_DEPTHRENDERER = "DepthRenderer", Ts.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", Ts.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", Ts.NAME_SPRITE = "Sprite", Ts.NAME_SUBSURFACE = "SubSurface", Ts.NAME_OUTLINERENDERER = "Outline", Ts.NAME_PROCEDURALTEXTURE = "ProceduralTexture", Ts.NAME_SHADOWGENERATOR = "ShadowGenerator", Ts.NAME_OCTREE = "lFs", Ts.NAME_PHYSICSENGINE = "PhysicsEngine", Ts.NAME_AUDIO = "Audio", Ts.NAME_FLUIDRENDERER = "FluidRenderer", Ts.NAME_IBLCDFGENERATOR = "iblCDFGenerator", Ts.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", Ts.STEP_ISREADYFORMESH_EFFECTLAYER = 0, Ts.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, Ts.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, Ts.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, Ts.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, Ts.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, Ts.STEP_BEFORECAMERADRAW_PREPASS = 0, Ts.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, Ts.STEP_BEFORECAMERADRAW_LAYER = 2, Ts.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, Ts.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, Ts.STEP_BEFORERENDERINGMESH_PREPASS = 0, Ts.STEP_BEFORERENDERINGMESH_OUTLINE = 1, Ts.STEP_AFTERRENDERINGMESH_PREPASS = 0, Ts.STEP_AFTERRENDERINGMESH_OUTLINE = 1, Ts.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, Ts.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, Ts.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, Ts.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, Ts.STEP_BEFORECLEAR_PREPASS = 1, Ts.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, Ts.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, Ts.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, Ts.STEP_AFTERCAMERADRAW_PREPASS = 0, Ts.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, Ts.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, Ts.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, Ts.STEP_AFTERCAMERADRAW_LAYER = 4, Ts.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, Ts.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, Ts.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, Ts.STEP_AFTERRENDER_AUDIO = 0, Ts.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, Ts.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, Ts.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, Ts.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, Ts.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, Ts.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, Ts.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, Ts.STEP_POINTERMOVE_SPRITE = 0, Ts.STEP_POINTERDOWN_SPRITE = 0, Ts.STEP_POINTERUP_SPRITE = 0;
    class ws extends Array {
      constructor(ss) {
        super(...ss)
      }
      static Create() {
        return Object.create(ws.prototype)
      }
      registerStep(ss, Qs, fs) {
        let Ts, ws = 0;
        for (; ws < this.length; ws++) {
          if (Ts = this[ws].index, ss < Ts) break
        }
        this.splice(ws, 0, {
          index: ss,
          component: Qs,
          action: fs.bind(Qs)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  42400: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      h: () => ls,
      i: () => Ts,
      l: () => ws,
      o: () => Ds
    });

    function Ts(ss, Qs, fs, Ts, ws, Ds) {
      function Ks(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var ls, Fs = Ts.kind, vs = "getter" === Fs ? "get" : "setter" === Fs ? "set" : "value", Us = !Qs && ss ? Ts.static ? ss : ss.prototype : null, Hs = Qs || (Us ? Object.getOwnPropertyDescriptor(Us, Ts.name) : {}), as = !1, Bs = fs.length - 1; Bs >= 0; Bs--) {
        var Os = {};
        for (var As in Ts) Os[As] = "access" === As ? {} : Ts[As];
        for (var As in Ts.access) Os.access[As] = Ts.access[As];
        Os.addInitializer = function(ss) {
          if (as) throw new TypeError("Cannot add initializers after decoration has completed");
          Ds.push(Ks(ss || null))
        };
        var Ms = (0, fs[Bs])("accessor" === Fs ? {
          get: Hs.get,
          set: Hs.set
        } : Hs[vs], Os);
        if ("accessor" === Fs) {
          if (void 0 === Ms) continue;
          if (null === Ms || "object" !== typeof Ms) throw new TypeError("Object expected");
          (ls = Ks(Ms.get)) && (Hs.get = ls), (ls = Ks(Ms.set)) && (Hs.set = ls), (ls = Ks(Ms.init)) && ws.unshift(ls)
        } else(ls = Ks(Ms)) && ("field" === Fs ? ws.unshift(ls) : Hs[vs] = ls)
      }
      Us && Object.defineProperty(Us, Ts.name, Hs), as = !0
    }

    function ws(ss, Qs, fs) {
      for (var Ts = arguments.length > 2, ws = 0; ws < Qs.length; ws++) fs = Ts ? Qs[ws].call(ss, fs) : Qs[ws].call(ss);
      return Ts ? fs : void 0
    }

    function Ds(ss, Qs, fs) {
      return "symbol" === typeof Qs && (Qs = Qs.description ? "[".concat(Qs.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: fs ? "".concat(fs, " ", Qs) : Qs
      })
    }
    Object.create;
    Object.create;

    function Ks(ss, Qs, fs, Ts) {
      if ("a" === fs && !Ts) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Qs ? ss !== Qs || !Ts : !Qs.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === fs ? Ts : "a" === fs ? Ts.call(ss) : Ts ? Ts.value : Qs.get(ss)
    }

    function ls(ss, Qs, fs, Ts, ws) {
      if ("m" === Ts) throw new TypeError("Private method is not writable");
      if ("a" === Ts && !ws) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Qs ? ss !== Qs || !ws : !Qs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Ts ? ws.call(ss, fs) : ws ? ws.value = fs : Qs.set(ss, fs), fs
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);