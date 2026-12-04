export const id = 314;
export const ids = [314];
export const modules = {
  43867: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      d: () => Vs,
      h: () => Es,
      l: () => rs
    });
    var fs = xs(43648),
      Bs = xs(42004),
      Gs = xs(43784),
      Ys = xs(43690);
    class Xs {
      get vy() {
        return this._isDisposed
      }
      constructor(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Es = arguments.length > 7 ? arguments[7] : void 0,
          qs = arguments.length > 8 ? arguments[8] : void 0;
        this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ys.b)(), ss && ss.x_ ? this._engine = ss.x_().IK() : this._engine = ss, this._updatable = xs, this._instanced = Xs, this._divisor = Es || 1, this._label = qs, ds instanceof fs.e ? (this._data = null, this._buffer = ds) : (this._data = ds, this._buffer = null), this.byteStride = rs ? Bs : Bs * Float32Array.BYTES_PER_ELEMENT, Gs || this.create()
      }
      createVertexBuffer(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ys = arguments.length > 6 ? arguments[6] : void 0;
        const Xs = Gs ? ds : ds * Float32Array.BYTES_PER_ELEMENT,
          Es = fs ? Gs ? fs : fs * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
        return new rs(this._engine, this, ss, this._updatable, !0, Es, void 0 === Bs ? this._instanced : Bs, Xs, xs, void 0, void 0, !0, this._divisor || Ys)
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
          if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
          Bs.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
        }
      }
      update(ss) {
        this.create(ss)
      }
      updateDirectly(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, fs ? ds : ds * Float32Array.BYTES_PER_ELEMENT, xs ? xs * this.byteStride : void 0), this._data = 0 === ds && void 0 === xs ? ss : null)
      }
      _increaseReferences() {
        this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
      }
      dispose() {
        this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
      }
    }
    class rs {
      get vy() {
        return this._isDisposed
      }
      get instanceDivisor() {
        return this._instanceDivisor
      }
      set instanceDivisor(ss) {
        const ds = 0 != ss;
        this._instanceDivisor = ss, ds !== this._instanced && (this._instanced = ds, this._computeHashCode())
      }
      get _maxVerticesCount() {
        const ss = this.getData();
        return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
      }
      constructor(ss, ds, xs, fs, Bs, Ys, Ns, Ks, ws, Ls) {
        let Vs, Fs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          is = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
          Os = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
          ps = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
        if (this._isDisposed = !1, this.engine = ss, "object" === typeof fs && null !== fs ? (Vs = fs.updatable ?? !1, Bs = fs.postponeInternalCreation, Ys = fs.stride, Ns = fs.instanced, Ks = fs.offset, ws = fs.size, Ls = fs.type, Fs = fs.normalized ?? !1, is = fs.useBytes ?? !1, Os = fs.divisor ?? 1, ps = fs.takeBufferOwnership ?? !1, this._label = fs.label) : Vs = !!fs, ds instanceof Xs ? (this._buffer = ds, this._ownsBuffer = ps) : (this._buffer = new Xs(ss, ds, Vs, Ys, Bs, Ns, is, Os, this._label), this._ownsBuffer = !0), this.uniqueId = rs._Counter++, this._kind = xs, void 0 === Ls) {
          const ss = this.getData();
          this.type = ss ? qs(ss) : rs.FLOAT
        } else this.type = Ls;
        const us = (0, Gs.s)(this.type);
        is ? (this._size = ws || (Ys ? Ys / us : Es(xs)), this.byteStride = Ys || this._buffer.byteStride || this._size * us, this.byteOffset = Ks || 0) : (this._size = ws || Ys || Es(xs), this.byteStride = Ys ? Ys * us : this._buffer.byteStride || this._size * us, this.byteOffset = (Ks || 0) * us), this.normalized = Fs, this._instanced = void 0 !== Ns && Ns, this._instanceDivisor = Ns ? Os : 0, this._alignBuffer(), this._computeHashCode()
      }
      static _GetTypeHashIndex(ss) {
        switch (ss) {
          case rs.BYTE:
            return 0;
          case rs.UNSIGNED_BYTE:
            return 1;
          case rs.SHORT:
            return 2;
          case rs.UNSIGNED_SHORT:
            return 3;
          case rs.INT:
            return 4;
          case rs.UNSIGNED_INT:
            return 5;
          case rs.FLOAT:
            return 6;
          case rs.HALF_FLOAT:
            return 7;
          default:
            throw new Error(`Invalid vertex buffer type '${ss}'`)
        }
      }
      _computeHashCode() {
        this.hashCode = (rs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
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
      getFloatData(ss, ds) {
        const xs = this.getData();
        return xs ? (0, Gs.r)(xs, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, ds) : null
      }
      getBuffer() {
        return this._buffer.getBuffer()
      }
      getWrapperBuffer() {
        return this._buffer
      }
      getStrideSize() {
        return this.byteStride / (0, Gs.s)(this.type)
      }
      pBs() {
        return this.byteOffset / (0, Gs.s)(this.type)
      }
      getSize() {
        return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Gs.s)(this.type) : this._size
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
      updateDirectly(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._buffer.updateDirectly(ss, ds, void 0, xs), this._alignBuffer()
      }
      dispose() {
        this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
      }
      forEach(ss, ds) {
        (0, Gs.l)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, xs) => {
          for (let fs = 0; fs < this._size; fs++) ds(ss[fs], xs + fs)
        }))
      }
      _alignBuffer() {}
    }

    function Es(ss) {
      switch (ss) {
        case rs.UVKind:
        case rs.UV2Kind:
        case rs.UV3Kind:
        case rs.UV4Kind:
        case rs.UV5Kind:
        case rs.UV6Kind:
          return 2;
        case rs.NormalKind:
        case rs.PositionKind:
          return 3;
        case rs.ColorKind:
        case rs.ColorInstanceKind:
        case rs.MatricesIndicesKind:
        case rs.MatricesIndicesExtraKind:
        case rs.MatricesWeightsKind:
        case rs.MatricesWeightsExtraKind:
        case rs.TangentKind:
          return 4;
        default:
          throw new Error("Invalid kind '" + ss + "'")
      }
    }

    function qs(ss) {
      return ss instanceof Int8Array ? rs.BYTE : ss instanceof Uint8Array ? rs.UNSIGNED_BYTE : ss instanceof Int16Array ? rs.SHORT : ss instanceof Uint16Array ? rs.UNSIGNED_SHORT : ss instanceof Int32Array ? rs.INT : ss instanceof Uint32Array ? rs.UNSIGNED_INT : rs.FLOAT
    }

    function Ns(ss) {
      return (0, Gs.s)(ss)
    }

    function Ks(ss, ds, xs, fs, Bs, Ys, Xs, rs) {
      (0, Gs.l)(ss, ds, xs, fs, Bs, Ys, Xs, ((ss, ds) => {
        for (let xs = 0; xs < fs; xs++) rs(ss[xs], ds + xs)
      }))
    }

    function ws(ss, ds, xs, fs, Bs, Ys, Xs, rs) {
      return (0, Gs.r)(ss, ds, xs, fs, Bs, Ys, Xs, rs)
    }
    rs._Counter = 0, rs.BYTE = 5120, rs.UNSIGNED_BYTE = 5121, rs.SHORT = 5122, rs.UNSIGNED_SHORT = 5123, rs.INT = 5124, rs.UNSIGNED_INT = 5125, rs.FLOAT = 5126, rs.HALF_FLOAT = 5131, rs.PositionKind = "position", rs.NormalKind = "normal", rs.TangentKind = "tangent", rs.UVKind = "uv", rs.UV2Kind = "uv2", rs.UV3Kind = "uv3", rs.UV4Kind = "uv4", rs.UV5Kind = "uv5", rs.UV6Kind = "uv6", rs.ColorKind = "color", rs.ColorInstanceKind = "instanceColor", rs.MatricesIndicesKind = "matricesIndices", rs.MatricesWeightsKind = "matricesWeights", rs.MatricesIndicesExtraKind = "matricesIndicesExtra", rs.MatricesWeightsExtraKind = "matricesWeightsExtra";
    let Ls = !1;

    function Vs() {
      Ls || (Ls = !0, rs.DeduceStride = Es, rs.GetDataType = qs, rs.GetTypeByteLength = Ns, rs.ForEach = Ks, rs.GetFloatData = ws)
    }
  },
  43648: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      get underlyingResource() {
        return null
      }
      constructor() {
        this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = fs._Counter++
      }
    }
    fs._Counter = 0
  },
  43862: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(40273),
      Bs = xs(43867);
    class Gs {
      constructor() {
        this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this.aimTransform = null, this.gripTransform = null
      }
      getNormal() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!this.pickedMesh || ds && !this.pickedMesh.isVerticesDataPresent(Bs.l.NormalKind)) return null;
        let xs, Gs = this.pickedMesh.HGs();
        0 === Gs?.length && (Gs = null);
        const Ys = fs.k.kK[0],
          Xs = fs.k.kK[1],
          rs = fs.k.kK[2];
        if (ds) {
          const ss = this.pickedMesh.getVerticesData(Bs.l.NormalKind);
          let ds = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId], Ys) : Ys.Bfs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            Es = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId + 1], Xs) : Xs.Bfs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            qs = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId + 2], rs) : rs.Bfs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]);
          ds = ds.scale(this.bu), Es = Es.scale(this.bv), qs = qs.scale(1 - this.bu - this.bv), xs = new fs.o(ds.x + Es.x + qs.x, ds.y + Es.y + qs.y, ds.z + Es.z + qs.z)
        } else {
          const ss = this.pickedMesh.getVerticesData(Bs.l.PositionKind),
            ds = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId], Ys) : Ys.Bfs(ss[3 * this.faceId * 3], ss[3 * this.faceId * 3 + 1], ss[3 * this.faceId * 3 + 2]),
            Es = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId + 1], Xs) : Xs.Bfs(ss[3 * (3 * this.faceId + 1)], ss[3 * (3 * this.faceId + 1) + 1], ss[3 * (3 * this.faceId + 1) + 2]),
            qs = Gs ? fs.o.FromArrayToRef(ss, 3 * Gs[3 * this.faceId + 2], rs) : rs.Bfs(ss[3 * (3 * this.faceId + 2)], ss[3 * (3 * this.faceId + 2) + 1], ss[3 * (3 * this.faceId + 2) + 2]),
            Ns = ds.subtract(Es),
            Ks = qs.subtract(Es);
          xs = fs.o.Cross(Ns, Ks)
        }
        const Es = (ss, ds) => {
          if (-1 !== this.thinInstanceIndex) {
            const xs = ss._thinInstanceDataStorage.matrixData,
              Bs = this.thinInstanceIndex << 4;
            if (xs && xs.length > Bs) {
              const ss = fs.k.Matrix[0];
              fs.d.FromArrayToRef(xs, Bs, ss), fs.o.TransformNormalToRef(ds, ss, ds)
            }
          }
          let xs = ss.getWorldMatrix();
          ss.nonUniformScaling && (fs.k.Matrix[0].Xk(xs), xs = fs.k.Matrix[0], xs.setTranslationFromFloats(0, 0, 0), xs.invert(), xs.transposeToRef(fs.k.Matrix[1]), xs = fs.k.Matrix[1]), fs.o.TransformNormalToRef(ds, xs, ds)
        };
        if (ss && Es(this.pickedMesh, xs), this.ray) {
          const ds = fs.k.kK[0].Xk(xs);
          ss || Es(this.pickedMesh, ds), fs.o.Dot(ds, this.ray.direction) > 0 && xs.negateInPlace()
        }
        return xs.normalize(), xs
      }
      getTextureCoordinates() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bs.l.UVKind;
        if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
        const ds = this.pickedMesh.HGs();
        if (!ds) return null;
        const xs = this.pickedMesh.getVerticesData(ss);
        if (!xs) return null;
        let Gs = fs.m.FromArray(xs, 2 * ds[3 * this.faceId]),
          Ys = fs.m.FromArray(xs, 2 * ds[3 * this.faceId + 1]),
          Xs = fs.m.FromArray(xs, 2 * ds[3 * this.faceId + 2]);
        return Gs = Gs.scale(this.bu), Ys = Ys.scale(this.bv), Xs = Xs.scale(1 - this.bu - this.bv), new fs.m(Gs.x + Ys.x + Xs.x, Gs.y + Ys.y + Xs.y)
      }
    }
  },
  43690: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(43569);
    let Bs = !1;

    function Gs() {
      Bs || (Bs = !0, fs.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, ds) {
        let xs;
        this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), xs = ss.is32Bits ? ds instanceof Uint32Array ? ds : new Uint32Array(ds) : ds instanceof Uint16Array ? ds : new Uint16Array(ds), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, xs, this._gl.DYNAMIC_DRAW), this._resetIndexBufferBinding()
      }, fs.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, ds, xs, fs) {
        this.bindArrayBuffer(ss), void 0 === xs && (xs = 0);
        const Bs = ds.byteLength || ds.length;
        void 0 === fs || fs >= Bs && 0 === xs ? ds instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, xs, new Float32Array(ds)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, xs, ds) : ds instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, xs, new Float32Array(ds).subarray(0, fs / 4)) : (ds = ArrayBuffer.isView(ds) ? new Uint8Array(ds.buffer, ds.byteOffset, fs) : new Uint8Array(ds, 0, fs), this._gl.bufferSubData(this._gl.ARRAY_BUFFER, xs, ds)), this._resetVertexBufferBinding()
      })
    }
  },
  43659: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    class fs {
      get underlyingResource() {
        return this._webGLTexture
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 ? arguments[1] : void 0;
        if (this._MSAARenderBuffers = null, this._context = ds, !ss && (ss = ds.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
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
  43623: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Os
    });
    var fs = xs(40298),
      Bs = xs(43576),
      Gs = xs(40293),
      Ys = xs(42004),
      Xs = xs(40288),
      rs = xs(43625);
    class Es {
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
    class qs {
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
        const ds = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
        this.enabled = ds ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = ds ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = ds ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = ds ? this.stencilMaterial.funcRef : this.stencilGlobal.funcRef, this.funcMask = ds ? this.stencilMaterial.funcMask : this.stencilGlobal.funcMask, this.opStencilFail = ds ? this.stencilMaterial.opStencilFail : this.stencilGlobal.opStencilFail, this.opDepthFail = ds ? this.stencilMaterial.opDepthFail : this.stencilGlobal.opDepthFail, this.opStencilDepthPass = ds ? this.stencilMaterial.opStencilDepthPass : this.stencilGlobal.opStencilDepthPass, this.backOpStencilFail = ds ? this.stencilMaterial.backOpStencilFail : this.stencilGlobal.backOpStencilFail, this.backOpDepthFail = ds ? this.stencilMaterial.backOpDepthFail : this.stencilGlobal.backOpDepthFail, this.backOpStencilDepthPass = ds ? this.stencilMaterial.backOpStencilDepthPass : this.stencilGlobal.backOpStencilDepthPass, this.mask = ds ? this.stencilMaterial.mask : this.stencilGlobal.mask, this.isDirty && (this._isStencilTestDirty && (this.enabled ? ss.enable(ss.STENCIL_TEST) : ss.disable(ss.STENCIL_TEST), this._isStencilTestDirty = !1), this._isStencilMaskDirty && (ss.stencilMask(this.mask), this._isStencilMaskDirty = !1), this._isStencilFuncDirty && (ss.stencilFuncSeparate(ss.FRONT, this.func, this.funcRef, this.funcMask), ss.stencilFuncSeparate(ss.BACK, this.backFunc, this.funcRef, this.funcMask), this._isStencilFuncDirty = !1), this._isStencilOpDirty && (ss.stencilOpSeparate(ss.FRONT, this.opStencilFail, this.opDepthFail, this.opStencilDepthPass), ss.stencilOpSeparate(ss.BACK, this.backOpStencilFail, this.backOpDepthFail, this.backOpStencilDepthPass), this._isStencilOpDirty = !1))
      }
    }
    class Ns {
      constructor() {
        this.reset()
      }
      reset() {
        this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Ns.ALWAYS, this.opStencilFail = Ns.KEEP, this.opDepthFail = Ns.KEEP, this.opStencilDepthPass = Ns.REPLACE, this.backFunc = Ns.ALWAYS, this.backOpStencilFail = Ns.KEEP, this.backOpDepthFail = Ns.KEEP, this.backOpStencilDepthPass = Ns.REPLACE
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
    Ns.ALWAYS = 519, Ns.KEEP = 7680, Ns.REPLACE = 7681;
    var Ks = xs(43629),
      ws = xs(43610),
      Ls = xs(43560),
      Vs = xs(43592),
      Fs = xs(43603);

    function is(ss, ds) {
      if (ds) {
        const {
          requestAnimationFrame: xs
        } = ds;
        if ("function" === typeof xs) return xs(ss)
      }
      if ((0, Vs.i)()) {
        const {
          requestAnimationFrame: xs
        } = ds || window;
        if ("function" === typeof xs) return xs(ss)
      } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
      return setTimeout(ss, 16)
    }
    class Os {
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
      get bGs() {
        return this._useReverseDepthBuffer
      }
      set bGs(ss) {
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
        if (ss) return this.isNDCHalfZRange ? ss.IS_NDC_HALF_ZRANGE = "" : delete ss.IS_NDC_HALF_ZRANGE, this.bGs ? ss.USE_REVERSE_DEPTHBUFFER = "" : delete ss.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? ss.USE_EXACT_SRGB_CONVERSIONS = "" : delete ss.USE_EXACT_SRGB_CONVERSIONS);
        {
          let ss = "";
          return this.isNDCHalfZRange && (ss += "#define IS_NDC_HALF_ZRANGE"), this.bGs && (ss && (ss += "\n"), ss += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ss && (ss += "\n"), ss += "#define USE_EXACT_SRGB_CONVERSIONS"), ss
        }
      }
      _rebuildInternalTextures() {
        const ss = this._internalTexturesCache.slice();
        for (const ds of ss) ds._rebuild()
      }
      _rebuildRenderTargetWrappers() {
        const ss = this._renderTargetWrapperCache.slice();
        for (const ds of ss) ds.textures?.some((ss => 15 === ss.source)) || ds._rebuild()
      }
      _rebuildEffects() {
        for (const ss in this._compiledEffects) {
          const ds = this._compiledEffects[ss];
          ds._pipelineContext = null, ds._prepareEffect()
        }
        Bs.e.ResetCache()
      }
      _rebuildGraphicsResources() {
        this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
      }
      _flagContextRestored() {
        Ys.d.Warn(this.name + " context successfully restored."), this.mK.notifyObservers(this), this._contextWasLost = !1
      }
      _restoreEngineAfterContextLost(ss) {
        setTimeout((() => {
          this._clearEmptyResources();
          const ds = this._depthCullingState.depthTest,
            xs = this._depthCullingState.depthFunc,
            fs = this._depthCullingState.depthMask,
            Bs = this._stencilState.stencilTest;
          ss(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = ds, this._depthCullingState.depthFunc = xs, this._depthCullingState.depthMask = fs, this._stencilState.stencilTest = Bs, this._flagContextRestored()
        }), 0)
      }
      get vy() {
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
            ds = [ss, ss, ss, ss, ss, ss];
          this._emptyCubeTexture = this.createRawCubeTexture(ds, 1, 5, 0, !1, !1, 1)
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
        const ds = this._activeRenderLoops.indexOf(ss);
        ds >= 0 && (this._activeRenderLoops.splice(ds, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
      }
      _cancelFrame() {
        if (this.customAnimationFrameRequester) {
          if (0 !== this._frameHandler) {
            this._frameHandler = 0;
            const {
              cancelAnimationFrame: ss
            } = this.customAnimationFrameRequester;
            ss && ss(this.customAnimationFrameRequester.PK), delete this.customAnimationFrameRequester.PK
          }
        } else if (0 !== this._frameHandler) {
          const ss = this._frameHandler;
          if (this._frameHandler = 0, (0, Vs.i)()) {
            const {
              cancelAnimationFrame: ds
            } = this.getHostWindow() || window;
            if ("function" === typeof ds) return ds(ss)
          } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
          return clearTimeout(ss)
        }
      }
      lH() {
        this.onBeginFrameObservable.notifyObservers(this)
      }
      TE() {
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
        const ds = ss - this._lastFrameTime;
        return this._lastFrameTime = ss, this._renderAccumulator += ds, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
      }
      _processFrame(ss) {
        if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(ss)) {
          let ss = !0;
          (this.vy || !this.renderEvenInBackground && this._windowIsBackground) && (ss = !1), ss && (this.lH(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.TE())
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
      _queueNewFrame(ss, ds) {
        return is(ss, ds)
      }
      _queueNewFrameForRenderLoop() {
        this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.PK = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.PK) : this._frameHandler = this._queueNewFrame(this._boundRenderFunction, this.getHostWindow())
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
        this._depthCullingState.zOffset = this.bGs ? -ss : ss
      }
      getZOffset() {
        const ss = this._depthCullingState.zOffset;
        return this.bGs ? -ss : ss
      }
      setZOffsetUnits(ss) {
        this._depthCullingState.zOffsetUnits = this.bGs ? -ss : ss
      }
      getZOffsetUnits() {
        const ss = this._depthCullingState.zOffsetUnits;
        return this.bGs ? -ss : ss
      }
      getHostWindow() {
        return (0, Vs.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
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
        const ds = this._renderTargetWrapperCache.indexOf(ss); - 1 !== ds && this._renderTargetWrapperCache.splice(ds, 1)
      }
      get currentViewport() {
        return this._cachedViewport
      }
      setViewport(ss, ds, xs) {
        const fs = ds || this.getRenderWidth(),
          Bs = xs || this.getRenderHeight(),
          Gs = ss.x || 0,
          Ys = ss.y || 0;
        this._cachedViewport = ss, this._viewport(Gs * fs, Ys * Bs, fs * ss.width, Bs * ss.height)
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
      _createTextureBase(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          rs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          Es = arguments.length > 7 ? arguments[7] : void 0,
          qs = arguments.length > 8 ? arguments[8] : void 0,
          Ns = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ks = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          ws = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
          Vs = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
          Fs = arguments.length > 13 ? arguments[13] : void 0,
          is = arguments.length > 14 ? arguments[14] : void 0,
          ps = arguments.length > 15 ? arguments[15] : void 0;
        const us = "data:" === (ss = ss || "").substring(0, 5),
          gs = "blob:" === ss.substring(0, 5),
          es = us && -1 !== ss.indexOf(";base64,"),
          Rs = Ks || new Ls.b(this, 1);
        Rs !== Ks && (Rs.label = ss.substring(0, 60));
        const Ss = ss;
        !this._transformTextureUrl || es || Ks || Ns || (ss = this._transformTextureUrl(ss)), Ss !== ss && (Rs._originalUrl = Ss);
        const bs = ss.lastIndexOf(".");
        let Ws = Vs || (bs > -1 ? ss.substring(bs).toLowerCase() : "");
        Ws.indexOf("?") > -1 && (Ws = Ws.split("?")[0]);
        const cs = Os.GetCompatibleTextureLoader(Ws, Fs);
        fs && fs.addPendingData(Rs), Rs.url = ss, Rs.generateMipMaps = !ds, Rs.samplingMode = Bs, Rs.invertY = xs, Rs._useSRGBBuffer = this._getUseSRGBBuffer(!!ps, ds), this._doNotHandleContextLost || (Rs._buffer = Ns);
        let Hs = null;
        Xs && !Ks && (Hs = Rs.onLoadedObservable.add(Xs)), Ks || this._internalTexturesCache.push(Rs);
        const vs = (xs, Ks) => {
          fs && fs.removePendingData(Rs), ss === Ss ? (Hs && Rs.onLoadedObservable.remove(Hs), Gs.c.UseFallbackTexture && ss !== Gs.c.FallbackTexture && this._createTextureBase(Gs.c.FallbackTexture, ds, Rs.invertY, fs, Bs, null, rs, Es, qs, Ns, Rs), xs = (xs || "Unknown error") + (Gs.c.UseFallbackTexture ? " - Fallback texture was used" : ""), Rs.onErrorObservable.notifyObservers({
            message: xs,
            exception: Ks
          }), rs && rs(xs, Ks)) : (Ys.d.Warn(`Failed to load ${ss}, falling back to ${Ss}`), this._createTextureBase(Ss, ds, Rs.invertY, fs, Bs, Xs, rs, Es, qs, Ns, Rs, ws, Vs, Fs, is, ps))
        };
        if (cs) {
          const ds = async ss => {
            (await cs).loadData(ss, Rs, ((ss, ds, xs, Gs, Ys, Xs) => {
              Xs ? vs("TextureLoader failed to load data") : Es(Rs, Ws, fs, {
                width: ss,
                height: ds
              }, Rs.invertY, !xs, Gs, (() => (Ys(), !1)), Bs)
            }), is)
          };
          if (Ns) {
            const ss = async ss => {
              try {
                await ds(ss)
              } catch (xs) {
                vs("Failed to parse texture data", xs)
              }
            };
            Ns instanceof ArrayBuffer ? ss(new Uint8Array(Ns)) : ArrayBuffer.isView(Ns) ? ss(Ns) : rs && rs("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
          } else this._loadFile(ss, (async ss => {
            try {
              await ds(new Uint8Array(ss))
            } catch (xs) {
              vs("Failed to parse texture data", xs)
            }
          }), void 0, fs ? fs.offlineProvider : void 0, !0, ((ss, ds) => {
            vs("Unable to load " + (ss && ss.responseURL, ds))
          }))
        } else {
          const xs = ss => {
            gs && !this._doNotHandleContextLost && (Rs._buffer = ss), Es(Rs, Ws, fs, ss, Rs.invertY, ds, !1, qs, Bs)
          };
          !us || es ? Ns && ("string" === typeof Ns.decoding || Ns.close) ? xs(Ns) : Os._FileToolsLoadImage(ss || "", xs, vs, fs ? fs.offlineProvider : null, Fs, Rs.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : "string" === typeof Ns || Ns instanceof ArrayBuffer || ArrayBuffer.isView(Ns) || Ns instanceof Blob ? Os._FileToolsLoadImage(Ns, xs, vs, fs ? fs.offlineProvider : null, Fs, Rs.invertY && this._features.needsInvertingBitmap ? {
            imageOrientation: "flipY"
          } : void 0, this) : Ns && xs(Ns)
        }
        return Rs
      }
      _rebuildBuffers() {
        for (const ss of this._uniformBuffers) ss._rebuildAfterContextLost()
      }
      get _shouldUseHighPrecisionShader() {
        return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
      }
      getHostDocument() {
        return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Vs.f)() ? document : null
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
      constructor(ss, ds, xs) {
        this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Es, this._stencilStateComposer = new qs, this._stencilState = new Ns, this._alphaState = new Ks.e(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._activeRequests = [], this._badOS = !1, this._badDesktopOS = !1, this._compatibilityMode = !0, this._internalTexturesCache = new Array, this._currentRenderTarget = null, this._boundTexturesCache = {}, this._activeChannel = 0, this._currentTextureChannel = -1, this._viewportCached = {
          x: 0,
          y: 0,
          z: 0,
          w: 0
        }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new fs.c, this.onCanvasFocusObservable = new fs.c, this.onNewSceneAddedObservable = new fs.c, this.onResizeObservable = new fs.c, this.onCanvasPointerOutObservable = new fs.c, this.onEffectErrorObservable = new fs.c, this.disablePerformanceMonitorInBackground = !1, this.disableVertexArrayObjects = !1, this._frameId = 0, this.hostInformation = {
          isMobile: !1
        }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDepthBuffer = !1, this.isNDCHalfZRange = !1, this.hasOriginBottomLeft = !0, this._renderTargetWrapperCache = new Array, this._compiledEffects = {}, this._isDisposed = !1, this.scenes = [], this._virtualScenes = new Array, this.onBeforeTextureInitObservable = new fs.c, this.renderEvenInBackground = !0, this.preventCacheWipeBetweenFrames = !1, this._frameHandler = 0, this._activeRenderLoops = new Array, this.customAnimationFrameRequester = null, this._windowIsBackground = !1, this._boundRenderFunction = ss => this._renderLoop(ss), this._lastFrameTime = 0, this._renderAccumulator = 0, this.skipFrameRender = !1, this.onBeforeShaderCompilationObservable = new fs.c, this.onAfterShaderCompilationObservable = new fs.c, this.onBeginFrameObservable = new fs.c, this.onEndFrameObservable = new fs.c, this._transformTextureUrl = null, this._uniformBuffers = new Array, this._storageBuffers = new Array, this._highPrecisionShadersAllowed = !0, this.onContextLostObservable = new fs.c, this.mK = new fs.c, this._name = "", this.premultipliedAlpha = !0, this.adaptToDeviceRatio = !1, this._lastDevicePixelRatio = 1, this._doNotHandleContextLost = !1, this.cullBackFaces = null, this._renderPassNames = ["main"], this._onReleaseRenderPassObservable = null, this._fps = 60, this._deltaTime = 0, this._deterministicLockstep = !1, this._lockstepMaxSteps = 4, this._timeStep = 1 / 60, this.f_ = new fs.c, this.onReleaseEffectsObservable = new fs.c, Gs.c.Instances.push(this), this.startTime = rs.c.Now, this._stencilStateComposer.stencilGlobal = this._stencilState, Xs.c.SetMatrixPrecision(!!ds.useLargeWorldRendering || !!ds.useHighPrecisionMatrix), (0, Vs.h)() && navigator.userAgent && (this._badOS = /iPad/i.test(navigator.userAgent) || /iPhone/i.test(navigator.userAgent), this._badDesktopOS = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)), ds.antialias = ss ?? ds.antialias, ds.deterministicLockstep = ds.deterministicLockstep ?? !1, ds.lockstepMaxSteps = ds.lockstepMaxSteps ?? 4, ds.timeStep = ds.timeStep ?? 1 / 60, ds.stencil = ds.stencil ?? !0, this._audioContext = ds.audioEngineOptions?.audioContext ?? null, this._audioDestination = ds.audioEngineOptions?.audioDestination ?? null, this.premultipliedAlpha = ds.premultipliedAlpha ?? !0, this._doNotHandleContextLost = !!ds.doNotHandleContextLost, this._isStencilEnable = !!ds.stencil, this.useExactSrgbConversions = ds.useExactSrgbConversions ?? !1, this.canvasTabIndex = ds.canvasTabIndex ?? this.canvasTabIndex;
        const Bs = (0, Vs.i)() && window.devicePixelRatio || 1,
          Ys = ds.limitDeviceRatio || Bs;
        xs = xs || ds.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = xs, this._hardwareScalingLevel = xs ? 1 / Math.min(Ys, Bs) : 1, this._lastDevicePixelRatio = Bs, this._creationOptions = ds
      }
      resize() {
        let ss, ds, xs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.adaptToDeviceRatio) {
          const ss = (0, Vs.i)() && window.devicePixelRatio || 1,
            ds = this._lastDevicePixelRatio / ss;
          this._lastDevicePixelRatio = ss, this._hardwareScalingLevel *= ds
        }
        if ((0, Vs.i)() && (0, Vs.f)())
          if (this._renderingCanvas) {
            const xs = this._renderingCanvas.getBoundingClientRect?.();
            ss = this._renderingCanvas.clientWidth || xs?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, ds = this._renderingCanvas.clientHeight || xs?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
          } else ss = window.innerWidth, ds = window.innerHeight;
        else ss = this._renderingCanvas ? this._renderingCanvas.width : 100, ds = this._renderingCanvas ? this._renderingCanvas.height : 100;
        this.setSize(ss / this._hardwareScalingLevel, ds / this._hardwareScalingLevel, xs)
      }
      setSize(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (!this._renderingCanvas) return !1;
        if (ss |= 0, ds |= 0, !xs && this._renderingCanvas.width === ss && this._renderingCanvas.height === ds) return !1;
        if (this._renderingCanvas.width = ss, this._renderingCanvas.height = ds, this.scenes) {
          for (let ss = 0; ss < this.scenes.length; ss++) {
            const ds = this.scenes[ss];
            for (let ss = 0; ss < ds.cameras.length; ss++) {
              ds.cameras[ss]._currentRenderId = 0
            }
          }
          this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
        }
        return !0
      }
      createRawTexture(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
        throw (0, ws.h)("engine.rawTexture")
      }
      createRawCubeTexture(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        throw (0, ws.h)("engine.rawTexture")
      }
      createRawTexture3D(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        throw (0, ws.h)("engine.rawTexture")
      }
      createRawTexture2DArray(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
        throw (0, ws.h)("engine.rawTexture")
      }
      _sharedInit(ss) {
        this._renderingCanvas = ss
      }
      _setupMobileChecks() {
        navigator && navigator.userAgent && (this._checkForMobile = () => {
          const ss = navigator.userAgent;
          this.hostInformation.isMobile = -1 !== ss.indexOf("Mobile") || -1 !== ss.indexOf("Mac") && (0, Vs.f)() && "ontouchend" in document
        }, this._checkForMobile(), (0, Vs.i)() && window.addEventListener("resize", this._checkForMobile))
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
      _createImageBitmapFromSource(ss, ds) {
        throw new Error("createImageBitmapFromSource is not implemented")
      }
      createImageBitmap(ss, ds) {
        return createImageBitmap(ss, ds)
      }
      resizeImageBitmap(ss, ds, xs) {
        throw new Error("resizeImageBitmap is not implemented")
      }
      getFontOffset(ss) {
        throw new Error("getFontOffset is not implemented")
      }
      static _CreateCanvas(ss, ds) {
        if ("undefined" === typeof document) return new OffscreenCanvas(ss, ds);
        const xs = document.createElement("canvas");
        return xs.width = ss, xs.height = ds, xs
      }
      createCanvas(ss, ds) {
        return Os._CreateCanvas(ss, ds)
      }
      static _FileToolsLoadImage(ss, ds, xs, fs, Bs, Gs, Ys) {
        if (!Fs.d.loadImage) throw (0, ws.h)("FileTools");
        return Fs.d.loadImage(ss, ds, xs, fs, Bs, Gs, Ys)
      }
      _loadFile(ss, ds, xs, fs, Bs, Gs) {
        const Ys = (0, Fs.l)(ss, ds, xs, fs, Bs, Gs);
        return this._activeRequests.push(Ys), Ys.onCompleteObservable.add((() => {
          const ss = this._activeRequests.indexOf(Ys); - 1 !== ss && this._activeRequests.splice(ss, 1)
        })), Ys
      }
      static _FileToolsLoadFile(ss, ds, xs, fs, Bs, Gs) {
        if (Fs.d.loadFile) return Fs.d.loadFile(ss, ds, xs, fs, Bs, Gs);
        throw (0, ws.h)("FileTools")
      }
      dispose() {
        for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null), this._renderingCanvas = null, this.onBeforeTextureInitObservable && this.onBeforeTextureInitObservable.clear(); this.postProcesses.length;) this.postProcesses[0].dispose();
        for (; this.scenes.length;) this.scenes[0].dispose();
        for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
        this.releaseComputeEffects?.(), Bs.e.ResetCache();
        for (const ds of this._activeRequests) ds.abort();
        this._boundRenderFunction = null, this.f_.notifyObservers(this), this.f_.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear(), this.onEffectErrorObservable.clear(), (0, Vs.i)() && window.removeEventListener("resize", this._checkForMobile);
        const ss = Gs.c.Instances.indexOf(this);
        ss >= 0 && Gs.c.Instances.splice(ss, 1), Gs.c.Instances.length || (Gs.c.OnEnginesDisposedObservable.notifyObservers(this), Gs.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservable?.clear(), this._onReleaseRenderPassObservable = null
      }
      static DefaultLoadingScreenFactory(ss) {
        throw (0, ws.h)("LoadingScreen")
      }
      static MarkAllMaterialsAsDirty(ss, ds) {
        for (let xs = 0; xs < Gs.c.Instances.length; xs++) {
          const fs = Gs.c.Instances[xs];
          for (let xs = 0; xs < fs.scenes.length; xs++) fs.scenes[xs].markAllMaterialsAsDirty(ss, ds)
        }
      }
      static GetCompatibleTextureLoader(ss, ds) {
        return null
      }
    }
    Os._RenderPassIdCounter = 0, Os._RescalePostProcessFactory = null, Os.CollisionsEpsilon = .001, Os.QueueNewFrame = is
  },
  43583: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersRepository : fs.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersStore : fs.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.IncludesShadersStore : fs.IncludesShadersStoreWGSL
      }
    }
    fs.ShadersRepository = "src/Shaders/", fs.ShadersStore = {}, fs.IncludesShadersStore = {}, fs.ShadersRepositoryWGSL = "src/ShadersWGSL/", fs.ShadersStoreWGSL = {}, fs.IncludesShadersStoreWGSL = {}
  },
  43597: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      d: () => ps,
      g: () => Ls,
      k: () => ws,
      l: () => Vs,
      n: () => Os,
      p: () => Ns,
      s: () => Es,
      w: () => qs,
      A: () => rs,
      D: () => Xs
    });
    class fs {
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
      _fillEffectInformation(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = this.engine;
        if (rs.supportsUniformBuffers)
          for (const qs in ds) ss.bindUniformBlock(qs, ds[qs]);
        let Es;
        for (this.engine.getUniforms(this, xs).forEach(((ss, ds) => {
            fs[xs[ds]] = ss
          })), this._uniforms = fs, Es = 0; Es < Bs.length; Es++) {
          null == ss.getUniform(Bs[Es]) && (Bs.splice(Es, 1), Es--)
        }
        Bs.forEach(((ss, ds) => {
          Gs[ss] = ds
        }));
        for (const qs of rs.getAttributes(this, Ys)) Xs.push(qs)
      }
      dispose() {
        this._uniforms = {}, this._isDisposed = !0
      }
      _cacheMatrix(ss, ds) {
        const xs = this._valueCache[ss],
          fs = ds.updateFlag;
        if (void 0 !== xs && xs === fs) return !1;
        const Bs = ds.cGs();
        let Gs = this._matrixValueCache[ss];
        if (void 0 !== xs && null !== xs && void 0 !== Gs) {
          let ds = !0;
          for (let ss = 15; ss >= 0; ss--)
            if (Gs[ss] !== Bs[ss]) {
              ds = !1;
              break
            } if (ds) return this._valueCache[ss] = fs, !1
        }
        return void 0 === Gs && (Gs = this._matrixValueCache[ss] = new Float32Array(16)), Gs.set(Bs), this._valueCache[ss] = fs, !0
      }
      _cacheFloat2(ss, ds, xs) {
        let fs = this._valueCache[ss];
        if (!fs || 2 !== fs.length) return fs = [ds, xs], this._valueCache[ss] = fs, !0;
        let Bs = !1;
        return fs[0] !== ds && (fs[0] = ds, Bs = !0), fs[1] !== xs && (fs[1] = xs, Bs = !0), Bs
      }
      _cacheFloat3(ss, ds, xs, fs) {
        let Bs = this._valueCache[ss];
        if (!Bs || 3 !== Bs.length) return Bs = [ds, xs, fs], this._valueCache[ss] = Bs, !0;
        let Gs = !1;
        return Bs[0] !== ds && (Bs[0] = ds, Gs = !0), Bs[1] !== xs && (Bs[1] = xs, Gs = !0), Bs[2] !== fs && (Bs[2] = fs, Gs = !0), Gs
      }
      _cacheFloat4(ss, ds, xs, fs, Bs) {
        let Gs = this._valueCache[ss];
        if (!Gs || 4 !== Gs.length) return Gs = [ds, xs, fs, Bs], this._valueCache[ss] = Gs, !0;
        let Ys = !1;
        return Gs[0] !== ds && (Gs[0] = ds, Ys = !0), Gs[1] !== xs && (Gs[1] = xs, Ys = !0), Gs[2] !== fs && (Gs[2] = fs, Ys = !0), Gs[3] !== Bs && (Gs[3] = Bs, Ys = !0), Ys
      }
      setInt(ss, ds) {
        const xs = this._valueCache[ss];
        void 0 !== xs && xs === ds || this.engine.setInt(this._uniforms[ss], ds) && (this._valueCache[ss] = ds)
      }
      setInt2(ss, ds, xs) {
        this._cacheFloat2(ss, ds, xs) && (this.engine.setInt2(this._uniforms[ss], ds, xs) || (this._valueCache[ss] = null))
      }
      setInt3(ss, ds, xs, fs) {
        this._cacheFloat3(ss, ds, xs, fs) && (this.engine.setInt3(this._uniforms[ss], ds, xs, fs) || (this._valueCache[ss] = null))
      }
      setInt4(ss, ds, xs, fs, Bs) {
        this._cacheFloat4(ss, ds, xs, fs, Bs) && (this.engine.setInt4(this._uniforms[ss], ds, xs, fs, Bs) || (this._valueCache[ss] = null))
      }
      setIntArray(ss, ds) {
        this._valueCache[ss] = null, this.engine.setIntArray(this._uniforms[ss], ds)
      }
      setIntArray2(ss, ds) {
        this._valueCache[ss] = null, this.engine.setIntArray2(this._uniforms[ss], ds)
      }
      setIntArray3(ss, ds) {
        this._valueCache[ss] = null, this.engine.setIntArray3(this._uniforms[ss], ds)
      }
      setIntArray4(ss, ds) {
        this._valueCache[ss] = null, this.engine.setIntArray4(this._uniforms[ss], ds)
      }
      setUInt(ss, ds) {
        const xs = this._valueCache[ss];
        void 0 !== xs && xs === ds || this.engine.setUInt(this._uniforms[ss], ds) && (this._valueCache[ss] = ds)
      }
      setUInt2(ss, ds, xs) {
        this._cacheFloat2(ss, ds, xs) && (this.engine.setUInt2(this._uniforms[ss], ds, xs) || (this._valueCache[ss] = null))
      }
      setUInt3(ss, ds, xs, fs) {
        this._cacheFloat3(ss, ds, xs, fs) && (this.engine.setUInt3(this._uniforms[ss], ds, xs, fs) || (this._valueCache[ss] = null))
      }
      setUInt4(ss, ds, xs, fs, Bs) {
        this._cacheFloat4(ss, ds, xs, fs, Bs) && (this.engine.setUInt4(this._uniforms[ss], ds, xs, fs, Bs) || (this._valueCache[ss] = null))
      }
      setUIntArray(ss, ds) {
        this._valueCache[ss] = null, this.engine.setUIntArray(this._uniforms[ss], ds)
      }
      setUIntArray2(ss, ds) {
        this._valueCache[ss] = null, this.engine.setUIntArray2(this._uniforms[ss], ds)
      }
      setUIntArray3(ss, ds) {
        this._valueCache[ss] = null, this.engine.setUIntArray3(this._uniforms[ss], ds)
      }
      setUIntArray4(ss, ds) {
        this._valueCache[ss] = null, this.engine.setUIntArray4(this._uniforms[ss], ds)
      }
      setArray(ss, ds) {
        this._valueCache[ss] = null, this.engine.setArray(this._uniforms[ss], ds)
      }
      setArray2(ss, ds) {
        this._valueCache[ss] = null, this.engine.setArray2(this._uniforms[ss], ds)
      }
      setArray3(ss, ds) {
        this._valueCache[ss] = null, this.engine.setArray3(this._uniforms[ss], ds)
      }
      setArray4(ss, ds) {
        this._valueCache[ss] = null, this.engine.setArray4(this._uniforms[ss], ds)
      }
      setMatrices(ss, ds) {
        ds && (this._valueCache[ss] = null, this.engine.setMatrices(this._uniforms[ss], ds))
      }
      setMatrix(ss, ds) {
        this._cacheMatrix(ss, ds) && (this.engine.setMatrices(this._uniforms[ss], ds.cGs()) || (this._valueCache[ss] = null))
      }
      setMatrix3x3(ss, ds) {
        this._valueCache[ss] = null, this.engine.setMatrix3x3(this._uniforms[ss], ds)
      }
      setMatrix2x2(ss, ds) {
        this._valueCache[ss] = null, this.engine.setMatrix2x2(this._uniforms[ss], ds)
      }
      setFloat(ss, ds) {
        const xs = this._valueCache[ss];
        void 0 !== xs && xs === ds || this.engine.setFloat(this._uniforms[ss], ds) && (this._valueCache[ss] = ds)
      }
      setVector2(ss, ds) {
        this._cacheFloat2(ss, ds.x, ds.y) && (this.engine.setFloat2(this._uniforms[ss], ds.x, ds.y) || (this._valueCache[ss] = null))
      }
      setFloat2(ss, ds, xs) {
        this._cacheFloat2(ss, ds, xs) && (this.engine.setFloat2(this._uniforms[ss], ds, xs) || (this._valueCache[ss] = null))
      }
      setVector3(ss, ds) {
        this._cacheFloat3(ss, ds.x, ds.y, ds.z) && (this.engine.setFloat3(this._uniforms[ss], ds.x, ds.y, ds.z) || (this._valueCache[ss] = null))
      }
      setFloat3(ss, ds, xs, fs) {
        this._cacheFloat3(ss, ds, xs, fs) && (this.engine.setFloat3(this._uniforms[ss], ds, xs, fs) || (this._valueCache[ss] = null))
      }
      setVector4(ss, ds) {
        this._cacheFloat4(ss, ds.x, ds.y, ds.z, ds.w) && (this.engine.setFloat4(this._uniforms[ss], ds.x, ds.y, ds.z, ds.w) || (this._valueCache[ss] = null))
      }
      setQuaternion(ss, ds) {
        this._cacheFloat4(ss, ds.x, ds.y, ds.z, ds.w) && (this.engine.setFloat4(this._uniforms[ss], ds.x, ds.y, ds.z, ds.w) || (this._valueCache[ss] = null))
      }
      setFloat4(ss, ds, xs, fs, Bs) {
        this._cacheFloat4(ss, ds, xs, fs, Bs) && (this.engine.setFloat4(this._uniforms[ss], ds, xs, fs, Bs) || (this._valueCache[ss] = null))
      }
      setColor3(ss, ds) {
        this._cacheFloat3(ss, ds.r, ds.g, ds.b) && (this.engine.setFloat3(this._uniforms[ss], ds.r, ds.g, ds.b) || (this._valueCache[ss] = null))
      }
      setColor4(ss, ds, xs) {
        this._cacheFloat4(ss, ds.r, ds.g, ds.b, xs) && (this.engine.setFloat4(this._uniforms[ss], ds.r, ds.g, ds.b, xs) || (this._valueCache[ss] = null))
      }
      setDirectColor4(ss, ds) {
        this._cacheFloat4(ss, ds.r, ds.g, ds.b, ds.a) && (this.engine.setFloat4(this._uniforms[ss], ds.r, ds.g, ds.b, ds.a) || (this._valueCache[ss] = null))
      }
      _getVertexShaderCode() {
        return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
      }
      _getFragmentShaderCode() {
        return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
      }
    }
    var Bs = xs(43603);
    const Gs = new WeakMap,
      Ys = {
        _webGLVersion: 2,
        cachedPipelines: {}
      };

    function Xs(ss) {
      let ds = Gs.get(ss);
      if (!ds) {
        if (!ss) return Ys;
        ds = {
          _webGLVersion: ss.TEXTURE_BINDING_3D ? 2 : 1,
          _context: ss,
          parallelShaderCompile: ss.getExtension("KHR_parallel_shader_compile") || void 0,
          cachedPipelines: {}
        }, Gs.set(ss, ds)
      }
      return ds
    }

    function rs(ss) {
      Gs.delete(ss)
    }

    function Es(ss, ds, xs, fs, Bs, Gs) {
      const Ys = Xs(fs);
      Gs || (Gs = Ys._createShaderProgramInjection ?? Ks);
      return Gs(ss, is(ds, "vertex", fs, Ys._contextWasLost), is(xs, "fragment", fs, Ys._contextWasLost), fs, Bs, Ys.validateShaderPrograms)
    }

    function qs(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ys = arguments.length > 6 ? arguments[6] : void 0;
      const rs = Xs(Bs);
      Ys || (Ys = rs._createShaderProgramInjection ?? Ks);
      const Es = rs._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
      return Ys(ss, Fs(ds, "vertex", fs, Es, Bs, rs._contextWasLost), Fs(xs, "fragment", fs, Es, Bs, rs._contextWasLost), Bs, Gs, rs.validateShaderPrograms)
    }

    function Ns(ss, ds) {
      const xs = new fs,
        Bs = Xs(ss);
      return Bs.parallelShaderCompile && !Bs.disableParallelShaderCompile && (xs.isParallelCompiled = !0), xs.context = Bs._context, xs
    }

    function Ks(ss, ds, xs, fs) {
      let Bs = arguments.length > 5 ? arguments[5] : void 0;
      const Gs = fs.createProgram();
      if (ss.program = Gs, !Gs) throw new Error("Unable to create program");
      return fs.attachShader(Gs, ds), fs.attachShader(Gs, xs), fs.linkProgram(Gs), ss.context = fs, ss.vertexShader = ds, ss.fragmentShader = xs, ss.isParallelCompiled || Ls(ss, fs, Bs), Gs
    }

    function ws(ss, ds, xs) {
      const fs = ss;
      if (fs._isDisposed) return !1;
      const Bs = Xs(ds);
      return !!(Bs && Bs.parallelShaderCompile && Bs.parallelShaderCompile.COMPLETION_STATUS_KHR && fs.program && ds.getProgramParameter(fs.program, Bs.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Ls(fs, ds, xs), !0)
    }

    function Ls(ss, ds, xs) {
      const fs = ss.context,
        Bs = ss.vertexShader,
        Gs = ss.fragmentShader,
        Ys = ss.program;
      if (!fs.getProgramParameter(Ys, fs.LINK_STATUS)) {
        if (!ds.getShaderParameter(Bs, ds.COMPILE_STATUS)) {
          const xs = ds.getShaderInfoLog(Bs);
          if (xs) throw ss.vertexCompilationError = xs, new Error("VERTEX SHADER " + xs)
        }
        if (!ds.getShaderParameter(Gs, ds.COMPILE_STATUS)) {
          const xs = ds.getShaderInfoLog(Gs);
          if (xs) throw ss.fragmentCompilationError = xs, new Error("FRAGMENT SHADER " + xs)
        }
        const xs = fs.getProgramInfoLog(Ys);
        if (xs) throw ss.programLinkError = xs, new Error(xs)
      }
      if (xs) {
        fs.validateProgram(Ys);
        if (!fs.getProgramParameter(Ys, fs.VALIDATE_STATUS)) {
          const ds = fs.getProgramInfoLog(Ys);
          if (ds) throw ss.programValidationError = ds, new Error(ds)
        }
      }
      fs.deleteShader(Bs), fs.deleteShader(Gs), ss.vertexShader = void 0, ss.fragmentShader = void 0, ss.onCompiled && (ss.onCompiled(), ss.onCompiled = void 0)
    }

    function Vs(ss, ds, xs, fs, Bs, Gs, Ys, rs, Ns) {
      let Ks = arguments.length > 10 ? arguments[10] : void 0,
        ws = arguments.length > 11 ? arguments[11] : void 0,
        Ls = arguments.length > 12 ? arguments[12] : void 0;
      const Vs = Xs(ss.context);
      ws || (ws = Vs.createRawShaderProgramInjection ?? Es), Ls || (Ls = Vs.createShaderProgramInjection ?? qs);
      const Fs = ss;
      Fs.program = fs ? ws(Fs, ds, xs, Fs.context, Ns) : Ls(Fs, ds, xs, rs, Fs.context, Ns), Fs.program.__SPECTOR_rebuildProgram = Ys, Ks()
    }

    function Fs(ss, ds, xs, fs, Gs, Ys) {
      return is((0, Bs.g)(ss, xs, fs), ds, Gs, Ys)
    }

    function is(ss, ds, xs, fs) {
      const Bs = xs.createShader("vertex" === ds ? xs.VERTEX_SHADER : xs.FRAGMENT_SHADER);
      if (!Bs) {
        let ss, Bs = xs.NO_ERROR;
        for (;
          (ss = xs.getError()) !== xs.NO_ERROR;) Bs = ss;
        throw new Error(`Something went wrong while creating a gl ${ds} shader object. gl error=${Bs}, gl isContextLost=${xs.isContextLost()}, _contextWasLost=${fs}`)
      }
      return xs.shaderSource(Bs, ss), xs.compileShader(Bs), Bs
    }

    function Os(ss, ds) {
      ds.useProgram(ss)
    }

    function ps(ss, ds) {
      const xs = ss;
      if (!xs.isParallelCompiled) return void ds(ss);
      const fs = xs.onCompiled;
      xs.onCompiled = () => {
        fs?.(), ds(ss)
      }
    }
  },
  43569: (ss, ds, xs) => {
    xs.d(ds, {
      ThinEngine: () => gs
    });
    var fs = xs(43576),
      Bs = xs(43597),
      Gs = xs(43623),
      Ys = xs(43637),
      Xs = xs(42004),
      rs = xs(43592);
    class Es {
      constructor() {
        this.shaderLanguage = 0
      }
      postProcessor(ss, ds, xs, fs, Bs) {
        if (Bs.drawBuffersExtensionDisabled) {
          const ds = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
          ss = ss.replace(ds, "")
        }
        return ss
      }
    }
    const qs = /(flat\s)?\s*varying\s*.*/;
    class Ns {
      constructor() {
        this.shaderLanguage = 0
      }
      attributeProcessor(ss) {
        return ss.replace("attribute", "in")
      }
      varyingCheck(ss, ds) {
        return qs.test(ss)
      }
      varyingProcessor(ss, ds) {
        return ss.replace("varying", ds ? "in" : "out")
      }
      postProcessor(ss, ds, xs) {
        const fs = -1 !== ss.search(/#extension.+GL_EXT_draw_buffers.+require/);
        if (ss = (ss = ss.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), xs) {
          const xs = -1 !== ss.search(/layout *\(location *= *0\) *out/g),
            Bs = -1 !== ds.indexOf("#define DUAL_SOURCE_BLENDING"),
            Gs = Bs ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
          Bs && (ss = "#extension GL_EXT_blend_func_extended : require\n" + ss), ss = (ss = (ss = (ss = (ss = (ss = (ss = ss.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_FragDepthEXT/g, "gl_FragDepth")).replace(/gl_FragColor/g, "glFragColor")).replace(/gl_FragData/g, "glFragData")).replace(/void\s+?main\s*\(/g, (fs || xs ? "" : Gs) + "void main(")
        } else {
          ds.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ss = "invariant gl_Position;\n" + ss);
          if (-1 !== ds.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ss
        }
        return ss
      }
    }
    var Ks = xs(43645),
      ws = xs(43652),
      Ls = xs(43659),
      Vs = xs(43560),
      Fs = xs(43603),
      is = xs(43588),
      Os = xs(43665),
      ps = xs(43629);
    class us {}
    class gs extends Gs.e {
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
        return fs.e.ShadersRepository
      }
      static set ShadersRepository(ss) {
        fs.e.ShadersRepository = ss
      }
      get supportsUniformBuffers() {
        return this.Fw > 1 && !this.disableUniformBuffers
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
      constructor(ss, ds, xs, fs) {
        if (xs = xs || {}, super(ds ?? xs.antialias, xs, fs), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], this._uintIndicesCurrentlySet = !1, this._currentBoundBuffer = new Array, this._currentFramebuffer = null, this._dummyFramebuffer = null, this._currentBufferPointers = new Array, this._currentInstanceLocations = new Array, this._currentInstanceBuffers = new Array, this._vaoRecordInProgress = !1, this._mustWipeVertexAttributes = !1, this._nextFreeTextureSlots = new Array, this._maxSimultaneousTextures = 0, this._maxMSAASamplesOverride = null, this._unpackFlipYCached = null, this.enableUnpackFlipYCached = !0, this._boundUniforms = {}, !ss) return;
        let Gs;
        if (ss.getContext) {
          if (Gs = ss, void 0 === xs.preserveDrawingBuffer && (xs.preserveDrawingBuffer = !1), void 0 === xs.xrCompatible && (xs.xrCompatible = !1), navigator && navigator.userAgent) {
            this._setupMobileChecks();
            const ss = navigator.userAgent;
            for (const ds of gs.ExceptionList) {
              const fs = ds.key,
                Bs = ds.targets;
              if (new RegExp(fs).test(ss)) {
                if (ds.capture && ds.captureConstraint) {
                  const xs = ds.capture,
                    fs = ds.captureConstraint,
                    Bs = new RegExp(xs).exec(ss);
                  if (Bs && Bs.length > 0) {
                    if (parseInt(Bs[Bs.length - 1]) >= fs) continue
                  }
                }
                for (const ss of Bs) switch (ss) {
                  case "uniformBuffer":
                    this.disableUniformBuffers = !0;
                    break;
                  case "vao":
                    this.disableVertexArrayObjects = !0;
                    break;
                  case "antialias":
                    xs.antialias = !1;
                    break;
                  case "maxMSAASamples":
                    this._maxMSAASamplesOverride = 1
                }
              }
            }
          }
          if (this._doNotHandleContextLost ? this._onContextLost = () => {
              (0, Bs.A)(this._gl)
            } : (this._onContextLost = ss => {
              ss.preventDefault(), this._contextWasLost = !0, (0, Bs.A)(this._gl), Xs.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
            }, this._onContextRestored = () => {
              this._restoreEngineAfterContextLost((() => this._initGLContext()))
            }, Gs.addEventListener("webglcontextrestored", this._onContextRestored, !1), xs.powerPreference = xs.powerPreference || "high-performance"), Gs.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (xs.xrCompatible = !1), !xs.disableWebGL2Support) try {
            this._gl = Gs.getContext("webgl2", xs) || Gs.getContext("experimental-webgl2", xs), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
          } catch (qs) {}
          if (!this._gl) {
            if (!Gs) throw new Error("The provided canvas is null or undefined.");
            try {
              this._gl = Gs.getContext("webgl", xs) || Gs.getContext("experimental-webgl", xs)
            } catch (qs) {
              throw new Error("WebGL not supported", {
                cause: qs
              })
            }
          }
          if (!this._gl) throw new Error("WebGL not supported")
        } else {
          this._gl = ss, Gs = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
          const ds = this._gl.getContextAttributes();
          ds && (xs.stencil = ds.stencil)
        }
        this._sharedInit(Gs), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== xs.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = xs.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
        for (let Bs = 0; Bs < this._caps.maxVertexAttribs; Bs++) this._currentBufferPointers[Bs] = new us;
        this._shaderProcessor = this.Fw > 1 ? new Ns : new Es;
        const Ys = `Babylon.js v${gs.Version}`;
        Xs.d.Log(Ys + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Ys);
        const rs = (0, Bs.D)(this._gl);
        rs.validateShaderPrograms = this.validateShaderPrograms, rs.parallelShaderCompile = this._caps.parallelShaderCompile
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
        const ds = this._gl.getExtension("OES_draw_buffers_indexed");
        if (this._caps.blendParametersPerTarget = !!ds, this._alphaState = new ps.e(this._caps.blendParametersPerTarget), ds && (this._gl.blendEquationSeparateIndexed = ds.blendEquationSeparateiOES.bind(ds), this._gl.blendEquationIndexed = ds.blendEquationiOES.bind(ds), this._gl.blendFuncSeparateIndexed = ds.blendFuncSeparateiOES.bind(ds), this._gl.blendFuncIndexed = ds.blendFunciOES.bind(ds), this._gl.colorMaskIndexed = ds.colorMaskiOES.bind(ds), this._gl.disableIndexed = ds.disableiOES.bind(ds), this._gl.enableIndexed = ds.enableiOES.bind(ds)), this._caps.dualSourceBlending = !!this._gl.getExtension("WEBGL_blend_func_extended"), this._caps.astc && (this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR, this._gl.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = this._caps.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR), this._caps.bptc && (this._gl.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT = this._caps.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT), this._caps.s3tc_srgb && (this._gl.COMPRESSED_SRGB_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT, this._gl.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = this._caps.s3tc_srgb.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT), this._caps.etc2 && (this._gl.COMPRESSED_SRGB8_ETC2 = this._caps.etc2.COMPRESSED_SRGB8_ETC2, this._gl.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = this._caps.etc2.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC), this._webGLVersion > 1 && 5131 !== this._gl.HALF_FLOAT_OES && (this._gl.HALF_FLOAT_OES = 5131), this._caps.textureHalfFloatRender = this._caps.textureHalfFloat && this._canRenderToHalfFloatFramebuffer(), this._webGLVersion > 1) this._caps.drawBuffersExtension = !0, this._caps.maxMSAASamples = null !== this._maxMSAASamplesOverride ? this._maxMSAASamplesOverride : this._gl.getParameter(this._gl.MAX_SAMPLES), this._caps.maxDrawBuffers = this._gl.getParameter(this._gl.MAX_DRAW_BUFFERS);
        else {
          const ss = this._gl.getExtension("WEBGL_draw_buffers");
          if (null !== ss) {
            this._caps.drawBuffersExtension = !0, this._gl.drawBuffers = ss.drawBuffersWEBGL.bind(ss), this._caps.maxDrawBuffers = this._gl.getParameter(ss.MAX_DRAW_BUFFERS_WEBGL), this._gl.DRAW_FRAMEBUFFER = this._gl.FRAMEBUFFER;
            for (let ds = 0; ds < 16; ds++) this._gl["COLOR_ATTACHMENT" + ds + "_WEBGL"] = ss["COLOR_ATTACHMENT" + ds + "_WEBGL"]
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
            ds = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
          if (ss && ds && (this._caps.highPrecisionShaderSupported = 0 !== ss.precision && 0 !== ds.precision, this._caps.shaderFloatPrecision = Math.min(ss.precision, ds.precision)), !this._shouldUseHighPrecisionShader) {
            const ss = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
              ds = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
            ss && ds && (this._caps.shaderFloatPrecision = Math.min(ss.precision, ds.precision))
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
        for (let xs = 0; xs < this._maxSimultaneousTextures; xs++) this._nextFreeTextureSlots.push(xs);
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
      get Fw() {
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
      clear(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Gs = this.stencilStateComposer.useStencilGlobalOnly;
        this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Gs;
        let Ys = 0;
        if (ds && ss) {
          let ds = !0;
          if (this._currentRenderTarget) {
            const xs = this._currentRenderTarget.texture?.format;
            if (void 0 !== xs && (0, Os.e)(xs)) {
              const xs = this._currentRenderTarget.texture?.type;
              void 0 !== xs && (0, Os.f)(xs) ? (gs._TempClearColorUint32[0] = 255 * ss.r, gs._TempClearColorUint32[1] = 255 * ss.g, gs._TempClearColorUint32[2] = 255 * ss.b, gs._TempClearColorUint32[3] = 255 * ss.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, gs._TempClearColorUint32), ds = !1) : (gs._TempClearColorInt32[0] = 255 * ss.r, gs._TempClearColorInt32[1] = 255 * ss.g, gs._TempClearColorInt32[2] = 255 * ss.b, gs._TempClearColorInt32[3] = 255 * ss.a, this._gl.clearBufferiv(this._gl.COLOR, 0, gs._TempClearColorInt32), ds = !1)
            }
          }
          ds && (this._gl.clearColor(ss.r, ss.g, ss.b, void 0 !== ss.a ? ss.a : 1), Ys |= this._gl.COLOR_BUFFER_BIT)
        }
        xs && (this.bGs ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Ys |= this._gl.DEPTH_BUFFER_BIT), fs && (this._gl.clearStencil(Bs), Ys |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Ys)
      }
      _clearColorAttachment(ss, ds, xs, fs) {
        if ((0, Os.e)(xs)) {
          const xs = (0, Os.f)(fs),
            Bs = xs ? gs._TempClearColorUint32 : gs._TempClearColorInt32;
          return Bs[0] = ds.r, Bs[1] = ds.g, Bs[2] = ds.b, Bs[3] = ds.a, void(xs ? this._gl.clearBufferuiv(this._gl.COLOR, ss, Bs) : this._gl.clearBufferiv(this._gl.COLOR, ss, Bs))
        }
        gs._TempClearColorFloat32[0] = ds.r, gs._TempClearColorFloat32[1] = ds.g, gs._TempClearColorFloat32[2] = ds.b, gs._TempClearColorFloat32[3] = ds.a, this._gl.clearBufferfv(this._gl.COLOR, ss, gs._TempClearColorFloat32)
      }
      _viewport(ss, ds, xs, fs) {
        ss === this._viewportCached.x && ds === this._viewportCached.y && xs === this._viewportCached.z && fs === this._viewportCached.w || (this._viewportCached.x = ss, this._viewportCached.y = ds, this._viewportCached.z = xs, this._viewportCached.w = fs, this._gl.viewport(ss, ds, xs, fs))
      }
      TE() {
        super.TE(), this._badOS && this.flushFramebuffer()
      }
      get performanceMonitor() {
        throw new Error("Not Supported by ThinEngine")
      }
      bindFramebuffer(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const rs = ss;
        this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ss, this._integerMRTAttachmentsMask = !ss.isMulti && ss.texture && (0, Os.e)(ss.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(rs._framebuffer);
        const Es = this._gl;
        ss.isMulti || (ss.is2DArray || ss.is3D ? (Es.framebufferTextureLayer(Es.FRAMEBUFFER, Es.COLOR_ATTACHMENT0, ss.texture._hardwareTexture?.underlyingResource, Gs, Ys), rs._currentLOD = Gs) : ss.isCube ? Es.framebufferTexture2D(Es.FRAMEBUFFER, Es.COLOR_ATTACHMENT0, Es.TEXTURE_CUBE_MAP_POSITIVE_X + ds, ss.texture._hardwareTexture?.underlyingResource, Gs) : rs._currentLOD !== Gs && (Es.framebufferTexture2D(Es.FRAMEBUFFER, Es.COLOR_ATTACHMENT0, Es.TEXTURE_2D, ss.texture._hardwareTexture?.underlyingResource, Gs), rs._currentLOD = Gs));
        const qs = ss._depthStencilTexture;
        if (qs) {
          ss.is3D && (ss.texture.width === qs.width && ss.texture.height === qs.height && ss.texture.depth === qs.depth || Xs.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
          const xs = ss._depthStencilTextureWithStencil ? Es.DEPTH_STENCIL_ATTACHMENT : Es.DEPTH_ATTACHMENT;
          ss.is2DArray || ss.is3D ? Es.framebufferTextureLayer(Es.FRAMEBUFFER, xs, qs._hardwareTexture?.underlyingResource, Gs, Ys) : ss.isCube ? Es.framebufferTexture2D(Es.FRAMEBUFFER, xs, Es.TEXTURE_CUBE_MAP_POSITIVE_X + ds, qs._hardwareTexture?.underlyingResource, Gs) : Es.framebufferTexture2D(Es.FRAMEBUFFER, xs, Es.TEXTURE_2D, qs._hardwareTexture?.underlyingResource, Gs)
        }
        rs._MSAAFramebuffer && this._bindUnboundFramebuffer(rs._MSAAFramebuffer), this._cachedViewport && !Bs ? this.setViewport(this._cachedViewport, xs, fs) : (xs || (xs = ss.width, Gs && (xs /= Math.pow(2, Gs))), fs || (fs = ss.height, Gs && (fs /= Math.pow(2, Gs))), this._viewport(0, 0, xs, fs)), this.wipeCaches()
      }
      setStateCullFaceType(ss, ds) {
        const xs = this.cullBackFaces ?? ss ?? 1 ? this._gl.BACK : this._gl.FRONT;
        (this._depthCullingState.cullFace !== xs || ds) && (this._depthCullingState.cullFace = xs)
      }
      setState(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        (this._depthCullingState.cull !== ss || xs) && (this._depthCullingState.cull = ss), this.setStateCullFaceType(Bs, xs), this.setZOffset(ds), this.setZOffsetUnits(Ys);
        const Xs = fs ? this._gl.CW : this._gl.CCW;
        (this._depthCullingState.frontFace !== Xs || xs) && (this._depthCullingState.frontFace = Xs), this._stencilStateComposer.stencilMaterial = Gs
      }
      _resolveAndGenerateMipMapsFramebuffer(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss.disableAutomaticMSAAResolve || (ss.isMulti ? this.resolveMultiFramebuffer(ss) : this.resolveFramebuffer(ss)), ds || (ss.isMulti ? this.generateMipMapsMultiFramebuffer(ss) : this.generateMipMapsFramebuffer(ss))
      }
      _bindUnboundFramebuffer(ss) {
        this._currentFramebuffer !== ss && (this._gl.bindFramebuffer(this._gl.FRAMEBUFFER, ss), this._currentFramebuffer = ss)
      }
      _currentFrameBufferIsDefaultFrameBuffer() {
        return null === this._currentFramebuffer
      }
      generateMipmaps(ss) {
        const ds = this._getTextureTarget(ss);
        this._bindTextureDirectly(ds, ss, !0), this._gl.generateMipmap(ds), this._bindTextureDirectly(ds, null)
      }
      unBindFramebuffer(ss, ds, xs) {
        const fs = ss;
        this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(ss, ds), xs && (fs._MSAAFramebuffer && this._bindUnboundFramebuffer(fs._framebuffer), xs()), this._bindUnboundFramebuffer(null)
      }
      generateMipMapsFramebuffer(ss) {
        ss.isMulti || !ss.texture?.generateMipMaps || ss.isCube || this.generateMipmaps(ss.texture)
      }
      resolveFramebuffer(ss) {
        const ds = ss,
          xs = this._gl;
        if (!ds._MSAAFramebuffer || ds.isMulti) return;
        let fs = ds.resolveMSAAColors ? xs.COLOR_BUFFER_BIT : 0;
        fs |= ds._generateDepthBuffer && ds.resolveMSAADepth ? xs.DEPTH_BUFFER_BIT : 0, fs |= ds._generateStencilBuffer && ds.resolveMSAAStencil ? xs.STENCIL_BUFFER_BIT : 0, xs.bindFramebuffer(xs.READ_FRAMEBUFFER, ds._MSAAFramebuffer), xs.bindFramebuffer(xs.DRAW_FRAMEBUFFER, ds._framebuffer), xs.blitFramebuffer(0, 0, ss.width, ss.height, 0, 0, ss.width, ss.height, fs, xs.NEAREST)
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
      createVertexBuffer(ss, ds, xs) {
        return this._createVertexBuffer(ss, this._gl.STATIC_DRAW)
      }
      _createVertexBuffer(ss, ds) {
        const xs = this._gl.createBuffer();
        if (!xs) throw new Error("Unable to create vertex buffer");
        const fs = new Ks.e(xs);
        return this.bindArrayBuffer(fs), "number" !== typeof ss ? ss instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(ss), ds), fs.capacity = 4 * ss.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, ds), fs.capacity = ss.byteLength) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Uint8Array(ss), ds), fs.capacity = ss), this._resetVertexBufferBinding(), fs.references = 1, fs
      }
      createDynamicVertexBuffer(ss, ds) {
        return this._createVertexBuffer(ss, this._gl.DYNAMIC_DRAW)
      }
      _resetIndexBufferBinding() {
        this.bindIndexBuffer(null), this._cachedIndexBuffer = null
      }
      createIndexBuffer(ss, ds, xs) {
        const fs = this._gl.createBuffer(),
          Bs = new Ks.e(fs);
        if (!fs) throw new Error("Unable to create index buffer");
        this.bindIndexBuffer(Bs);
        const Gs = this._normalizeIndexData(ss);
        return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Gs, ds ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Bs.references = 1, Bs.is32Bits = 4 === Gs.BYTES_PER_ELEMENT, Bs
      }
      _normalizeIndexData(ss) {
        if (2 === ss.BYTES_PER_ELEMENT) return ss;
        if (this._caps.uintIndices) {
          if (ss instanceof Uint32Array) return ss;
          for (let ds = 0; ds < ss.length; ds++)
            if (ss[ds] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }
        return new Uint16Array(ss)
      }
      bindArrayBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ARRAY_BUFFER)
      }
      bindUniformBlock(ss, ds, xs) {
        const fs = ss.program,
          Bs = this._gl.getUniformBlockIndex(fs, ds);
        this._gl.uniformBlockBinding(fs, Bs, xs)
      }
      bindIndexBuffer(ss) {
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(ss, this._gl.ELEMENT_ARRAY_BUFFER)
      }
      _bindBuffer(ss, ds) {
        (this._vaoRecordInProgress || this._currentBoundBuffer[ds] !== ss) && (this._gl.bindBuffer(ds, ss ? ss.underlyingResource : null), this._currentBoundBuffer[ds] = ss)
      }
      updateArrayBuffer(ss) {
        this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ss)
      }
      _vertexAttribPointer(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = this._currentBufferPointers[ds];
        if (!Xs) return;
        let rs = !1;
        Xs.active ? (Xs.buffer !== ss && (Xs.buffer = ss, rs = !0), Xs.size !== xs && (Xs.size = xs, rs = !0), Xs.type !== fs && (Xs.type = fs, rs = !0), Xs.normalized !== Bs && (Xs.normalized = Bs, rs = !0), Xs.stride !== Gs && (Xs.stride = Gs, rs = !0), Xs.offset !== Ys && (Xs.offset = Ys, rs = !0)) : (rs = !0, Xs.active = !0, Xs.index = ds, Xs.size = xs, Xs.type = fs, Xs.normalized = Bs, Xs.stride = Gs, Xs.offset = Ys, Xs.buffer = ss), (rs || this._vaoRecordInProgress) && (this.bindArrayBuffer(ss), fs === this._gl.UNSIGNED_INT || fs === this._gl.INT ? this._gl.vertexAttribIPointer(ds, xs, fs, Gs, Ys) : this._gl.vertexAttribPointer(ds, xs, fs, Bs, Gs, Ys))
      }
      _bindIndexBufferWithCache(ss) {
        null != ss && this._cachedIndexBuffer !== ss && (this._cachedIndexBuffer = ss, this.bindIndexBuffer(ss), this._uintIndicesCurrentlySet = ss.is32Bits)
      }
      _bindVertexBuffersAttributes(ss, ds, xs) {
        const fs = ds.getAttributesNames();
        this._vaoRecordInProgress || this._unbindVertexArrayObject(), this.unbindAllAttributes();
        for (let Bs = 0; Bs < fs.length; Bs++) {
          const Gs = ds.getAttributeLocation(Bs);
          if (Gs >= 0) {
            const ds = fs[Bs];
            let Ys = null;
            if (xs && (Ys = xs[ds]), Ys || (Ys = ss[ds]), !Ys) continue;
            this._gl.enableVertexAttribArray(Gs), this._vaoRecordInProgress || (this._vertexAttribArraysEnabled[Gs] = !0);
            const Xs = Ys.getBuffer();
            Xs && (this._vertexAttribPointer(Xs, Gs, Ys.getSize(), Ys.type, Ys.normalized, Ys.byteStride, Ys.byteOffset), Ys.getIsInstanced() && (this._gl.vertexAttribDivisor(Gs, Ys.getInstanceDivisor()), this._vaoRecordInProgress || (this._currentInstanceLocations.push(Gs), this._currentInstanceBuffers.push(Xs))))
          }
        }
      }
      recordVertexArrayObject(ss, ds, xs, fs) {
        const Bs = this._gl.createVertexArray();
        if (!Bs) throw new Error("Unable to create VAO");
        return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Bs), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(ss, xs, fs), this.bindIndexBuffer(ds), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Bs
      }
      bindVertexArrayObject(ss, ds) {
        this._cachedVertexArrayObject !== ss && (this._cachedVertexArrayObject = ss, this._gl.bindVertexArray(ss), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != ds && ds.is32Bits, this._mustWipeVertexAttributes = !0)
      }
      bindBuffersDirectly(ss, ds, xs, fs, Bs) {
        if (this._cachedVertexBuffers !== ss || this._cachedEffectForVertexBuffers !== Bs) {
          this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = Bs;
          const ds = Bs.getAttributesCount();
          this._unbindVertexArrayObject(), this.unbindAllAttributes();
          let Gs = 0;
          for (let Ys = 0; Ys < ds; Ys++)
            if (Ys < xs.length) {
              const ds = Bs.getAttributeLocation(Ys);
              ds >= 0 && (this._gl.enableVertexAttribArray(ds), this._vertexAttribArraysEnabled[ds] = !0, this._vertexAttribPointer(ss, ds, xs[Ys], this._gl.FLOAT, !1, fs, Gs)), Gs += 4 * xs[Ys]
            }
        }
        this._bindIndexBufferWithCache(ds)
      }
      _unbindVertexArrayObject() {
        this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
      }
      bindBuffers(ss, ds, xs, fs) {
        this._cachedVertexBuffers === ss && this._cachedEffectForVertexBuffers === xs || (this._cachedVertexBuffers = ss, this._cachedEffectForVertexBuffers = xs, this._bindVertexBuffersAttributes(ss, xs, fs)), this._bindIndexBufferWithCache(ds)
      }
      unbindInstanceAttributes() {
        let ss;
        for (let ds = 0, xs = this._currentInstanceLocations.length; ds < xs; ds++) {
          const xs = this._currentInstanceBuffers[ds];
          ss != xs && xs.references && (ss = xs, this.bindArrayBuffer(xs));
          const fs = this._currentInstanceLocations[ds];
          this._gl.vertexAttribDivisor(fs, 0)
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
      updateAndBindInstancesBuffer(ss, ds, xs) {
        if (this.bindArrayBuffer(ss), ds && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, ds), void 0 !== xs[0].index) this.bindInstancesBuffer(ss, xs, !0);
        else
          for (let fs = 0; fs < 4; fs++) {
            const ds = xs[fs];
            this._vertexAttribArraysEnabled[ds] || (this._gl.enableVertexAttribArray(ds), this._vertexAttribArraysEnabled[ds] = !0), this._vertexAttribPointer(ss, ds, 4, this._gl.FLOAT, !1, 64, 16 * fs), this._gl.vertexAttribDivisor(ds, 1), this._currentInstanceLocations.push(ds), this._currentInstanceBuffers.push(ss)
          }
      }
      bindInstancesBuffer(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.bindArrayBuffer(ss);
        let fs = 0;
        if (xs)
          for (let Bs = 0; Bs < ds.length; Bs++) {
            fs += 4 * ds[Bs].attributeSize
          }
        for (let Bs = 0; Bs < ds.length; Bs++) {
          const xs = ds[Bs];
          void 0 === xs.index && (xs.index = this._currentEffect.getAttributeLocationByName(xs.attributeName)), xs.index < 0 || (this._vertexAttribArraysEnabled[xs.index] || (this._gl.enableVertexAttribArray(xs.index), this._vertexAttribArraysEnabled[xs.index] = !0), this._vertexAttribPointer(ss, xs.index, xs.attributeSize, xs.attributeType || this._gl.FLOAT, xs.normalized || !1, fs, xs.offset), this._gl.vertexAttribDivisor(xs.index, void 0 === xs.divisor ? 1 : xs.divisor), this._currentInstanceLocations.push(xs.index), this._currentInstanceBuffers.push(ss))
        }
      }
      disableInstanceAttributeByName(ss) {
        if (!this._currentEffect) return;
        const ds = this._currentEffect.getAttributeLocationByName(ss);
        this.disableInstanceAttribute(ds)
      }
      disableInstanceAttribute(ss) {
        let ds, xs = !1;
        for (; - 1 !== (ds = this._currentInstanceLocations.indexOf(ss));) this._currentInstanceLocations.splice(ds, 1), this._currentInstanceBuffers.splice(ds, 1), xs = !0;
        xs && (this._gl.vertexAttribDivisor(ss, 0), this.disableAttributeByIndex(ss))
      }
      disableAttributeByIndex(ss) {
        this._gl.disableVertexAttribArray(ss), this._vertexAttribArraysEnabled[ss] = !1, this._currentBufferPointers[ss].active = !1
      }
      draw(ss, ds, xs, fs) {
        this.drawElementsType(ss ? 0 : 1, ds, xs, fs)
      }
      drawPointClouds(ss, ds, xs) {
        this.drawArraysType(2, ss, ds, xs)
      }
      drawUnIndexed(ss, ds, xs, fs) {
        this.drawArraysType(ss ? 0 : 1, ds, xs, fs)
      }
      drawElementsType(ss, ds, xs, fs) {
        this.applyStates(), this._reportDrawCall();
        const Bs = this._drawMode(ss),
          Gs = this._uintIndicesCurrentlySet ? this._gl.UNSIGNED_INT : this._gl.UNSIGNED_SHORT,
          Ys = this._uintIndicesCurrentlySet ? 4 : 2;
        fs ? this._gl.drawElementsInstanced(Bs, xs, Gs, ds * Ys, fs) : this._gl.drawElements(Bs, xs, Gs, ds * Ys)
      }
      drawArraysType(ss, ds, xs, fs) {
        this.applyStates(), this._reportDrawCall();
        const Bs = this._drawMode(ss);
        fs ? this._gl.drawArraysInstanced(Bs, ds, xs, fs) : this._gl.drawArrays(Bs, ds, xs)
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
        const ds = ss.getPipelineContext();
        ds && this._deletePipelineContext(ds)
      }
      _deletePipelineContext(ss) {
        const ds = ss;
        ds && ds.program && (ds.program.__SPECTOR_rebuildProgram = null, (0, is.m)(ds), this._gl && (this._currentProgram === ds.program && this._setProgram(null), this._gl.deleteProgram(ds.program)))
      }
      _getGlobalDefines(ss) {
        return (0, Fs.h)(ss, this.isNDCHalfZRange, this.bGs, this.useExactSrgbConversions)
      }
      createEffect(ss, ds, xs, Gs, Ys, Xs, rs, Es, qs) {
        let Ns = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Ks = arguments.length > 10 ? arguments[10] : void 0;
        const ws = "string" === typeof ss ? ss : ss.vertexToken || ss.vertexSource || ss.vertexElement || ss.vertex,
          Ls = "string" === typeof ss ? ss : ss.fragmentToken || ss.fragmentSource || ss.fragmentElement || ss.fragment,
          Vs = this._getGlobalDefines(),
          Fs = void 0 !== ds.attributes;
        let is = Ys ?? ds.defines ?? "";
        Vs && (is += Vs);
        const Os = ws + "+" + Ls + "@" + is;
        if (this._compiledEffects[Os]) {
          const ss = this._compiledEffects[Os];
          return rs && ss.isReady() && rs(ss), ss._refCount++, ss
        }
        this._gl && (0, Bs.D)(this._gl);
        const ps = new fs.e(ss, ds, Fs ? this : xs, Gs, this, Ys, Xs, rs, Es, qs, Os, ds.shaderLanguage ?? Ns, ds.extraInitializationsAsync ?? Ks);
        return this._compiledEffects[Os] = ps, ps
      }
      _getShaderSource(ss) {
        return this._gl.getShaderSource(ss)
      }
      createRawShaderProgram(ss, ds, xs, fs) {
        let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ys = (0, Bs.D)(this._gl);
        return Ys._contextWasLost = this._contextWasLost, Ys.validateShaderPrograms = this.validateShaderPrograms, (0, Bs.s)(ss, ds, xs, fs || this._gl, Gs)
      }
      createShaderProgram(ss, ds, xs, fs, Gs) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        const Xs = (0, Bs.D)(this._gl);
        return Xs._contextWasLost = this._contextWasLost, Xs.validateShaderPrograms = this.validateShaderPrograms, (0, Bs.w)(ss, ds, xs, fs, Gs || this._gl, Ys)
      }
      inlineShaderCode(ss) {
        return ss
      }
      createPipelineContext(ss) {
        if (this._gl) {
          (0, Bs.D)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
        }
        const ds = (0, Bs.p)(this._gl, ss);
        return ds.engine = this, ds
      }
      createMaterialContext() {}
      createDrawContext() {}
      _finalizePipelineContext(ss) {
        return (0, Bs.g)(ss, this._gl, this.validateShaderPrograms)
      }
      _preparePipelineContextAsync(ss, ds, xs, fs, Gs, Ys, Xs, rs, Es, qs, Ns) {
        const Ks = (0, Bs.D)(this._gl);
        return Ks._contextWasLost = this._contextWasLost, Ks.validateShaderPrograms = this.validateShaderPrograms, Ks._createShaderProgramInjection = this._createShaderProgram.bind(this), Ks.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), Ks.createShaderProgramInjection = this.createShaderProgram.bind(this), Ks.loadFileInjection = this._loadFile.bind(this), (0, Bs.l)(ss, ds, xs, fs, Gs, Ys, Xs, rs, Es, qs, Ns)
      }
      _createShaderProgram(ss, ds, xs, fs) {
        let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        return (0, Bs.b)(ss, ds, xs, fs, Gs)
      }
      _isRenderingStateCompiled(ss) {
        return !this._isDisposed && (0, Bs.k)(ss, this._gl, this.validateShaderPrograms)
      }
      _executeWhenRenderingStateIsCompiled(ss, ds) {
        (0, Bs.d)(ss, ds)
      }
      getUniforms(ss, ds) {
        const xs = new Array,
          fs = ss;
        for (let Bs = 0; Bs < ds.length; Bs++) xs.push(this._gl.getUniformLocation(fs.program, ds[Bs]));
        return xs
      }
      getAttributes(ss, ds) {
        const xs = [],
          fs = ss;
        for (let Gs = 0; Gs < ds.length; Gs++) try {
          xs.push(this._gl.getAttribLocation(fs.program, ds[Gs]))
        } catch (Bs) {
          xs.push(-1)
        }
        return xs
      }
      enableEffect(ss) {
        (ss = null !== ss && (0, Ys.b)(ss) ? ss.effect : ss) && ss !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ss), this._currentEffect = ss, ss.onBind && ss.onBind(ss), ss._onBindObservable && ss._onBindObservable.notifyObservers(ss))
      }
      setInt(ss, ds) {
        return !!ss && (this._gl.uniform1i(ss, ds), !0)
      }
      setInt2(ss, ds, xs) {
        return !!ss && (this._gl.uniform2i(ss, ds, xs), !0)
      }
      setInt3(ss, ds, xs, fs) {
        return !!ss && (this._gl.uniform3i(ss, ds, xs, fs), !0)
      }
      setInt4(ss, ds, xs, fs, Bs) {
        return !!ss && (this._gl.uniform4i(ss, ds, xs, fs, Bs), !0)
      }
      setIntArray(ss, ds) {
        return !!ss && (this._gl.uniform1iv(ss, ds), !0)
      }
      setIntArray2(ss, ds) {
        return !(!ss || ds.length % 2 !== 0) && (this._gl.uniform2iv(ss, ds), !0)
      }
      setIntArray3(ss, ds) {
        return !(!ss || ds.length % 3 !== 0) && (this._gl.uniform3iv(ss, ds), !0)
      }
      setIntArray4(ss, ds) {
        return !(!ss || ds.length % 4 !== 0) && (this._gl.uniform4iv(ss, ds), !0)
      }
      setUInt(ss, ds) {
        return !!ss && (this._gl.uniform1ui(ss, ds), !0)
      }
      setUInt2(ss, ds, xs) {
        return !!ss && (this._gl.uniform2ui(ss, ds, xs), !0)
      }
      setUInt3(ss, ds, xs, fs) {
        return !!ss && (this._gl.uniform3ui(ss, ds, xs, fs), !0)
      }
      setUInt4(ss, ds, xs, fs, Bs) {
        return !!ss && (this._gl.uniform4ui(ss, ds, xs, fs, Bs), !0)
      }
      setUIntArray(ss, ds) {
        return !!ss && (this._gl.uniform1uiv(ss, ds), !0)
      }
      setUIntArray2(ss, ds) {
        return !(!ss || ds.length % 2 !== 0) && (this._gl.uniform2uiv(ss, ds), !0)
      }
      setUIntArray3(ss, ds) {
        return !(!ss || ds.length % 3 !== 0) && (this._gl.uniform3uiv(ss, ds), !0)
      }
      setUIntArray4(ss, ds) {
        return !(!ss || ds.length % 4 !== 0) && (this._gl.uniform4uiv(ss, ds), !0)
      }
      setArray(ss, ds) {
        return !!ss && (!(ds.length < 1) && (this._gl.uniform1fv(ss, ds), !0))
      }
      setArray2(ss, ds) {
        return !(!ss || ds.length % 2 !== 0) && (this._gl.uniform2fv(ss, ds), !0)
      }
      setArray3(ss, ds) {
        return !(!ss || ds.length % 3 !== 0) && (this._gl.uniform3fv(ss, ds), !0)
      }
      setArray4(ss, ds) {
        return !(!ss || ds.length % 4 !== 0) && (this._gl.uniform4fv(ss, ds), !0)
      }
      setMatrices(ss, ds) {
        return !!ss && (this._gl.uniformMatrix4fv(ss, !1, ds), !0)
      }
      setMatrix3x3(ss, ds) {
        return !!ss && (this._gl.uniformMatrix3fv(ss, !1, ds), !0)
      }
      setMatrix2x2(ss, ds) {
        return !!ss && (this._gl.uniformMatrix2fv(ss, !1, ds), !0)
      }
      setFloat(ss, ds) {
        return !!ss && (this._gl.uniform1f(ss, ds), !0)
      }
      setFloat2(ss, ds, xs) {
        return !!ss && (this._gl.uniform2f(ss, ds, xs), !0)
      }
      setFloat3(ss, ds, xs, fs) {
        return !!ss && (this._gl.uniform3f(ss, ds, xs, fs), !0)
      }
      setFloat4(ss, ds, xs, fs, Bs) {
        return !!ss && (this._gl.uniform4f(ss, ds, xs, fs, Bs), !0)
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
      _getSamplingParameters(ss, ds) {
        const xs = this._gl;
        let fs = xs.NEAREST,
          Bs = xs.NEAREST,
          Gs = !1;
        switch (ss) {
          case 11:
            fs = xs.LINEAR, Bs = ds ? xs.LINEAR_MIPMAP_NEAREST : xs.LINEAR;
            break;
          case 3:
            fs = xs.LINEAR, Gs = !0, Bs = ds ? xs.LINEAR_MIPMAP_LINEAR : xs.LINEAR;
            break;
          case 8:
            Gs = !0, fs = xs.NEAREST, Bs = ds ? xs.NEAREST_MIPMAP_LINEAR : xs.NEAREST;
            break;
          case 4:
            fs = xs.NEAREST, Bs = ds ? xs.NEAREST_MIPMAP_NEAREST : xs.NEAREST;
            break;
          case 5:
            fs = xs.NEAREST, Bs = ds ? xs.LINEAR_MIPMAP_NEAREST : xs.LINEAR;
            break;
          case 6:
            Gs = !0, fs = xs.NEAREST, Bs = ds ? xs.LINEAR_MIPMAP_LINEAR : xs.LINEAR;
            break;
          case 7:
            fs = xs.NEAREST, Bs = xs.LINEAR;
            break;
          case 1:
            fs = xs.NEAREST, Bs = xs.NEAREST;
            break;
          case 9:
            fs = xs.LINEAR, Bs = ds ? xs.NEAREST_MIPMAP_NEAREST : xs.NEAREST;
            break;
          case 10:
            Gs = !0, fs = xs.LINEAR, Bs = ds ? xs.NEAREST_MIPMAP_LINEAR : xs.NEAREST;
            break;
          case 2:
            fs = xs.LINEAR, Bs = xs.LINEAR;
            break;
          case 12:
            fs = xs.LINEAR, Bs = xs.NEAREST
        }
        return {
          min: Bs,
          mag: fs,
          hasMipMaps: Gs
        }
      }
      _createTexture() {
        const ss = this._gl.createTexture();
        if (!ss) throw new Error("Unable to create texture");
        return ss
      }
      _createHardwareTexture() {
        return new Ls.b(this._createTexture(), this._gl)
      }
      _createInternalTexture(ss, ds) {
        let xs, fs, Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Gs = !1,
          Ys = 0,
          rs = 3,
          Es = 5,
          qs = !1,
          Ns = 1,
          Ks = !1,
          ws = 0,
          Ls = !1;
        void 0 !== ds && "object" === typeof ds ? (xs = !!ds.generateMipMaps, Gs = !!ds.createMipMaps, Ys = void 0 === ds.type ? 0 : ds.type, rs = void 0 === ds.samplingMode ? 3 : ds.samplingMode, Es = void 0 === ds.format ? 5 : ds.format, qs = void 0 !== ds.useSRGBBuffer && ds.useSRGBBuffer, Ns = ds.samples ?? 1, fs = ds.label, Ks = !!ds.createMSAATexture, ws = ds.comparisonFunction || 0, Ls = !!ds.isCube) : xs = !!ds, qs && (qs = this._caps.supportSRGBBuffers && (this.Fw > 1 || this.isWebGPU)), (1 !== Ys || this._caps.textureFloatLinearFiltering) && (2 !== Ys || this._caps.textureHalfFloatLinearFiltering) || (rs = 1), 1 !== Ys || this._caps.textureFloat || (Ys = 0, Xs.d.Warn("Float textures are not supported. Type forced to TEXTURETYPE_UNSIGNED_BYTE"));
        const Fs = (0, Os.d)(Es),
          is = (0, Os.c)(Es),
          ps = this._gl,
          us = new Vs.b(this, Bs),
          gs = ss.width || ss,
          es = ss.height || ss,
          Rs = ss.depth || 0,
          Ss = ss.layers || 0,
          bs = this._getSamplingParameters(rs, (xs || Gs) && !Fs),
          Ws = 0 !== Ss ? ps.TEXTURE_2D_ARRAY : 0 !== Rs ? ps.TEXTURE_3D : Ls ? ps.TEXTURE_CUBE_MAP : ps.TEXTURE_2D,
          cs = Fs ? this._getInternalFormatFromDepthTextureFormat(Es, !0, is) : this._getRGBABufferInternalSizedFormat(Ys, Es, qs),
          Hs = Fs ? is ? ps.DEPTH_STENCIL : ps.DEPTH_COMPONENT : this._getInternalFormat(Es),
          vs = Fs ? this._getWebGLTextureTypeFromDepthTextureFormat(Es) : this._getWebGLTextureType(Ys);
        if (this._bindTextureDirectly(Ws, us), 0 !== Ss) us.is2DArray = !0, ps.texImage3D(Ws, 0, cs, gs, es, Ss, 0, Hs, vs, null);
        else if (0 !== Rs) us.is3D = !0, ps.texImage3D(Ws, 0, cs, gs, es, Rs, 0, Hs, vs, null);
        else if (Ls) {
          us.isCube = !0;
          for (let ss = 0; ss < 6; ss++) ps.texImage2D(ps.TEXTURE_CUBE_MAP_POSITIVE_X + ss, 0, cs, gs, es, 0, Hs, vs, null)
        } else ps.texImage2D(Ws, 0, cs, gs, es, 0, Hs, vs, null);
        if (ps.texParameteri(Ws, ps.TEXTURE_MAG_FILTER, bs.mag), ps.texParameteri(Ws, ps.TEXTURE_MIN_FILTER, bs.min), ps.texParameteri(Ws, ps.TEXTURE_WRAP_S, ps.CLAMP_TO_EDGE), ps.texParameteri(Ws, ps.TEXTURE_WRAP_T, ps.CLAMP_TO_EDGE), Fs && this.Fw > 1 && (0 === ws ? (ps.texParameteri(Ws, ps.TEXTURE_COMPARE_FUNC, 515), ps.texParameteri(Ws, ps.TEXTURE_COMPARE_MODE, ps.NONE)) : (ps.texParameteri(Ws, ps.TEXTURE_COMPARE_FUNC, ws), ps.texParameteri(Ws, ps.TEXTURE_COMPARE_MODE, ps.COMPARE_REF_TO_TEXTURE))), (xs || Gs) && this._gl.generateMipmap(Ws), this._bindTextureDirectly(Ws, null), us._useSRGBBuffer = qs, us.baseWidth = gs, us.baseHeight = es, us.width = gs, us.height = es, us.depth = Ss || Rs, us.isReady = !0, us.samples = Ns, us.generateMipMaps = xs, us.samplingMode = rs, us.type = Ys, us.format = Es, us.label = fs, us.comparisonFunction = ws, this._internalTexturesCache.push(us), Ks) {
          let ss;
          if (ss = (0, Os.d)(us.format) ? this._setupFramebufferDepthAttachments((0, Os.c)(us.format), 19 !== us.format, us.width, us.height, Ns, us.format, !0) : this._createRenderBuffer(us.width, us.height, Ns, -1, this._getRGBABufferInternalSizedFormat(us.type, us.format, us._useSRGBBuffer), -1), !ss) throw new Error("Unable to create render buffer");
          us._autoMSAAManagement = !0;
          let ds = us._hardwareTexture;
          ds || (ds = us._hardwareTexture = this._createHardwareTexture()), ds.addMSAARenderBuffer(ss)
        }
        return us
      }
      _getUseSRGBBuffer(ss, ds) {
        return ss && this._caps.supportSRGBBuffers && (this.Fw > 1 || ds)
      }
      createTexture(ss, ds, xs, fs) {
        var Bs = this;
        let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          rs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          qs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ns = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
          Ks = arguments.length > 11 ? arguments[11] : void 0,
          ws = arguments.length > 12 ? arguments[12] : void 0,
          Ls = arguments.length > 13 ? arguments[13] : void 0,
          Fs = arguments.length > 14 ? arguments[14] : void 0;
        return this._createTextureBase(ss, ds, xs, fs, Gs, Ys, Xs, (function() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          return Bs._prepareWebGLTexture(...ds, qs)
        }), ((ss, ds, xs, Bs, Gs, Ys) => {
          const Xs = this._gl,
            rs = xs.width === ss && xs.height === ds;
          Gs._creationFlags = Ls ?? 0;
          const Es = this._getTexImageParametersForCreateTexture(Gs.format, Gs._useSRGBBuffer);
          if (rs) return Xs.texImage2D(Xs.TEXTURE_2D, 0, Es.internalFormat, Es.format, Es.type, xs), !1;
          const qs = this._caps.maxTextureSize;
          if (xs.width > qs || xs.height > qs || !this._supportsHardwareTextureRescaling) return this._prepareWorkingCanvas(), !(!this._workingCanvas || !this._workingContext) && (this._workingCanvas.width = ss, this._workingCanvas.height = ds, this._workingContext.drawImage(xs, 0, 0, xs.width, xs.height, 0, 0, ss, ds), Xs.texImage2D(Xs.TEXTURE_2D, 0, Es.internalFormat, Es.format, Es.type, this._workingCanvas), Gs.width = ss, Gs.height = ds, !1);
          {
            const ss = new Vs.b(this, 2);
            this._bindTextureDirectly(Xs.TEXTURE_2D, ss, !0), Xs.texImage2D(Xs.TEXTURE_2D, 0, Es.internalFormat, Es.format, Es.type, xs), this._rescaleTexture(ss, Gs, fs, Es.format, (() => {
              this._releaseTexture(ss), this._bindTextureDirectly(Xs.TEXTURE_2D, Gs, !0), Ys()
            }))
          }
          return !0
        }), rs, Es, qs, Ns, Ks, ws, Fs)
      }
      _getTexImageParametersForCreateTexture(ss, ds) {
        let xs, fs;
        return 1 === this.Fw ? (xs = this._getInternalFormat(ss, ds), fs = xs) : (xs = this._getInternalFormat(ss, !1), fs = this._getRGBABufferInternalSizedFormat(0, ss, ds)), {
          internalFormat: fs,
          format: xs,
          type: this._gl.UNSIGNED_BYTE
        }
      }
      _rescaleTexture(ss, ds, xs, fs, Bs) {}
      _unpackFlipY(ss) {
        this._unpackFlipYCached !== ss && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, ss ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = ss))
      }
      _getUnpackAlignement() {
        return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
      }
      _getTextureTarget(ss) {
        return ss.isCube ? this._gl.TEXTURE_CUBE_MAP : ss.is3D ? this._gl.TEXTURE_3D : ss.is2DArray || ss.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
      }
      updateTextureSamplingMode(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this._getTextureTarget(ds),
          Bs = this._getSamplingParameters(ss, ds.useMipMaps || xs);
        this._setTextureParameterInteger(fs, this._gl.TEXTURE_MAG_FILTER, Bs.mag, ds), this._setTextureParameterInteger(fs, this._gl.TEXTURE_MIN_FILTER, Bs.min), xs && Bs.hasMipMaps && (ds.generateMipMaps = !0, this._gl.generateMipmap(fs)), this._bindTextureDirectly(fs, null), ds.samplingMode = ss
      }
      updateTextureDimensions(ss, ds, xs) {}
      updateTextureWrappingMode(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Bs = this._getTextureTarget(ss);
        null !== ds && (this._setTextureParameterInteger(Bs, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ds), ss), ss._cachedWrapU = ds), null !== xs && (this._setTextureParameterInteger(Bs, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(xs), ss), ss._cachedWrapV = xs), (ss.is2DArray || ss.is3D) && null !== fs && (this._setTextureParameterInteger(Bs, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(fs), ss), ss._cachedWrapR = fs), this._bindTextureDirectly(Bs, null)
      }
      _uploadCompressedDataToTextureDirectly(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        const Xs = this._gl;
        let rs = Xs.TEXTURE_2D;
        if (ss.isCube && (rs = Xs.TEXTURE_CUBE_MAP_POSITIVE_X + Gs), ss._useSRGBBuffer) switch (ds) {
          case 37492:
          case 36196:
            this._caps.etc2 ? ds = Xs.COMPRESSED_SRGB8_ETC2 : ss._useSRGBBuffer = !1;
            break;
          case 37496:
            this._caps.etc2 ? ds = Xs.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : ss._useSRGBBuffer = !1;
            break;
          case 36492:
            ds = Xs.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
            break;
          case 37808:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
            break;
          case 37809:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
            break;
          case 37810:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
            break;
          case 37811:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
            break;
          case 37812:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
            break;
          case 37813:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
            break;
          case 37814:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
            break;
          case 37815:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
            break;
          case 37816:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
            break;
          case 37817:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
            break;
          case 37818:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
            break;
          case 37819:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
            break;
          case 37820:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
            break;
          case 37821:
            ds = Xs.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
            break;
          case 33776:
            this._caps.s3tc_srgb ? ds = Xs.COMPRESSED_SRGB_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33777:
            this._caps.s3tc_srgb ? ds = Xs.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT : ss._useSRGBBuffer = !1;
            break;
          case 33779:
            this._caps.s3tc_srgb ? ds = Xs.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT : ss._useSRGBBuffer = !1;
            break;
          default:
            ss._useSRGBBuffer = !1
        }
        if (ss.generateMipMaps) {
          const Gs = ss._hardwareTexture;
          Gs.memoryAllocated || (Xs.texStorage2D(ss.isCube ? Xs.TEXTURE_CUBE_MAP : Xs.TEXTURE_2D, Math.floor(Math.log2(Math.max(xs, fs))) + 1, ds, ss.width, ss.height), Gs.memoryAllocated = !0), this._gl.compressedTexSubImage2D(rs, Ys, 0, 0, xs, fs, ds, Bs)
        } else this._gl.compressedTexImage2D(rs, Ys, ds, xs, fs, 0, Bs)
      }
      _uploadDataToTextureDirectly(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ys = this._gl,
          Xs = this._getWebGLTextureType(ss.type),
          rs = this._getInternalFormat(ss.format),
          Es = void 0 === Bs ? this._getRGBABufferInternalSizedFormat(ss.type, ss.format, ss._useSRGBBuffer) : this._getInternalFormat(Bs, ss._useSRGBBuffer);
        this._unpackFlipY(ss.invertY);
        let qs = Ys.TEXTURE_2D;
        ss.isCube && (qs = Ys.TEXTURE_CUBE_MAP_POSITIVE_X + xs);
        const Ns = Math.round(Math.log(ss.width) * Math.LOG2E),
          Ks = Math.round(Math.log(ss.height) * Math.LOG2E),
          ws = Gs ? ss.width : Math.pow(2, Math.max(Ns - fs, 0)),
          Ls = Gs ? ss.height : Math.pow(2, Math.max(Ks - fs, 0));
        Ys.texImage2D(qs, fs, Es, ws, Ls, 0, rs, Xs, ds)
      }
      updateTextureData(ss, ds, xs, fs, Bs, Gs) {
        let Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Es = this._gl,
          qs = this._getWebGLTextureType(ss.type),
          Ns = this._getInternalFormat(ss.format);
        this._unpackFlipY(ss.invertY);
        let Ks = Es.TEXTURE_2D,
          ws = Es.TEXTURE_2D;
        ss.isCube && (ws = Es.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, Ks = Es.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Ks, ss, !0), Es.texSubImage2D(ws, Xs, xs, fs, Bs, Gs, Ns, qs, ds), rs && this._gl.generateMipmap(ws), this._bindTextureDirectly(Ks, null)
      }
      _uploadArrayBufferViewToTexture(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Bs = this._gl,
          Gs = ss.isCube ? Bs.TEXTURE_CUBE_MAP : Bs.TEXTURE_2D;
        this._bindTextureDirectly(Gs, ss, !0), this._uploadDataToTextureDirectly(ss, ds, xs, fs), this._bindTextureDirectly(Gs, null, !0)
      }
      _prepareWebGLTextureContinuation(ss, ds, xs, fs, Bs) {
        const Gs = this._gl;
        if (!Gs) return;
        const Ys = this._getSamplingParameters(Bs, !xs);
        Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_MAG_FILTER, Ys.mag), Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_MIN_FILTER, Ys.min), xs || fs || Gs.generateMipmap(Gs.TEXTURE_2D), this._bindTextureDirectly(Gs.TEXTURE_2D, null), ds && ds.removePendingData(ss), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear()
      }
      _prepareWebGLTexture(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        const qs = this.getCaps().maxTextureSize,
          Ns = Math.min(qs, this.needPOTTextures ? (0, ws.i)(fs.width, qs) : fs.width),
          Ks = Math.min(qs, this.needPOTTextures ? (0, ws.i)(fs.height, qs) : fs.height),
          Ls = this._gl;
        Ls && (ss._hardwareTexture ? (this._bindTextureDirectly(Ls.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === Bs || !!Bs), ss.baseWidth = fs.width, ss.baseHeight = fs.height, ss.width = Ns, ss.height = Ks, ss.isReady = !0, ss.type = -1 !== ss.type ? ss.type : 0, ss.format = -1 !== ss.format ? ss.format : Es ?? (".jpg" !== ds || ss._useSRGBBuffer ? 5 : 4), Xs(Ns, Ks, fs, ds, ss, (() => {
          this._prepareWebGLTextureContinuation(ss, xs, Gs, Ys, rs)
        })) || this._prepareWebGLTextureContinuation(ss, xs, Gs, Ys, rs)) : xs && xs.removePendingData(ss))
      }
      _getInternalFormatFromDepthTextureFormat(ss, ds, xs) {
        const fs = this._gl;
        if (!ds) return fs.STENCIL_INDEX8;
        let Bs = xs ? fs.DEPTH_STENCIL : fs.DEPTH_COMPONENT;
        return this.Fw > 1 ? 15 === ss ? Bs = fs.DEPTH_COMPONENT16 : 16 === ss ? Bs = fs.DEPTH_COMPONENT24 : 17 === ss || 13 === ss ? Bs = xs ? fs.DEPTH24_STENCIL8 : fs.DEPTH_COMPONENT24 : 14 === ss ? Bs = fs.DEPTH_COMPONENT32F : 18 === ss && (Bs = xs ? fs.DEPTH32F_STENCIL8 : fs.DEPTH_COMPONENT32F) : Bs = fs.DEPTH_COMPONENT16, Bs
      }
      _getWebGLTextureTypeFromDepthTextureFormat(ss) {
        const ds = this._gl;
        let xs = ds.UNSIGNED_INT;
        return 15 === ss ? xs = ds.UNSIGNED_SHORT : 17 === ss || 13 === ss ? xs = ds.UNSIGNED_INT_24_8 : 14 === ss ? xs = ds.FLOAT : 18 === ss ? xs = ds.FLOAT_32_UNSIGNED_INT_24_8_REV : 19 === ss && (xs = ds.UNSIGNED_BYTE), xs
      }
      _setupFramebufferDepthAttachments(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Xs = this._gl;
        Gs = Gs ?? (ss ? 13 : 14);
        const rs = this._getInternalFormatFromDepthTextureFormat(Gs, ds, ss);
        return ss && ds ? this._createRenderBuffer(xs, fs, Bs, Xs.DEPTH_STENCIL, rs, Ys ? -1 : Xs.DEPTH_STENCIL_ATTACHMENT) : ds ? this._createRenderBuffer(xs, fs, Bs, rs, rs, Ys ? -1 : Xs.DEPTH_ATTACHMENT) : ss ? this._createRenderBuffer(xs, fs, Bs, rs, rs, Ys ? -1 : Xs.STENCIL_ATTACHMENT) : null
      }
      _createRenderBuffer(ss, ds, xs, fs, Bs, Gs) {
        let Ys = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
        const Xs = this._gl.createRenderbuffer();
        return this._updateRenderBuffer(Xs, ss, ds, xs, fs, Bs, Gs, Ys)
      }
      _updateRenderBuffer(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const rs = this._gl;
        return rs.bindRenderbuffer(rs.RENDERBUFFER, ss), fs > 1 && rs.renderbufferStorageMultisample ? rs.renderbufferStorageMultisample(rs.RENDERBUFFER, fs, Gs, ds, xs) : rs.renderbufferStorage(rs.RENDERBUFFER, Bs, ds, xs), -1 !== Ys && rs.framebufferRenderbuffer(rs.FRAMEBUFFER, Ys, rs.RENDERBUFFER, ss), Xs && rs.bindRenderbuffer(rs.RENDERBUFFER, null), ss
      }
      _releaseTexture(ss) {
        this._deleteTexture(ss._hardwareTexture), this.unbindAllTextures();
        const ds = this._internalTexturesCache.indexOf(ss); - 1 !== ds && this._internalTexturesCache.splice(ds, 1), ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._irradianceTexture && ss._irradianceTexture.dispose()
      }
      _deleteTexture(ss) {
        ss?.release()
      }
      _setProgram(ss) {
        this._currentProgram !== ss && ((0, Bs.n)(ss, this._gl), this._currentProgram = ss)
      }
      bindSamplers(ss) {
        const ds = ss.getPipelineContext();
        this._setProgram(ds.program);
        const xs = ss.getSamplers();
        for (let fs = 0; fs < xs.length; fs++) {
          const ds = ss.getUniform(xs[fs]);
          ds && (this._boundUniforms[fs] = ds)
        }
        this._currentEffect = null
      }
      _activateCurrentTexture() {
        this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
      }
      _bindTextureDirectly(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Bs = !1;
        const Gs = ds && ds._associatedChannel > -1;
        xs && Gs && (this._activeChannel = ds._associatedChannel);
        if (this._boundTexturesCache[this._activeChannel] !== ds || fs) {
          if (this._activateCurrentTexture(), ds && ds.isMultiview) throw Xs.d.Error(["_bindTextureDirectly called with a multiview texture!", ss, ds]), "_bindTextureDirectly called with a multiview texture!";
          this._gl.bindTexture(ss, ds?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = ds, ds && (ds._associatedChannel = this._activeChannel)
        } else xs && (Bs = !0, this._activateCurrentTexture());
        return Gs && !xs && this._bindSamplerUniformToChannel(ds._associatedChannel, this._activeChannel), Bs
      }
      _bindTexture(ss, ds, xs) {
        if (void 0 === ss) return;
        ds && (ds._associatedChannel = ss), this._activeChannel = ss;
        const fs = ds ? this._getTextureTarget(ds) : this._gl.TEXTURE_2D;
        this._bindTextureDirectly(fs, ds)
      }
      unbindAllTextures() {
        for (let ss = 0; ss < this._maxSimultaneousTextures; ss++) this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Fw > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))
      }
      setTexture(ss, ds, xs, fs) {
        void 0 !== ss && (ds && (this._boundUniforms[ss] = ds), this._setTexture(ss, xs))
      }
      _bindSamplerUniformToChannel(ss, ds) {
        const xs = this._boundUniforms[ss];
        xs && xs._currentState !== ds && (this._gl.uniform1i(xs, ds), xs._currentState = ds)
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
      _setTexture(ss, ds) {
        let xs, fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ds) return null != this._boundTexturesCache[ss] && (this._activeChannel = ss, this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), this.Fw > 1 && (this._bindTextureDirectly(this._gl.TEXTURE_3D, null), this._bindTextureDirectly(this._gl.TEXTURE_2D_ARRAY, null))), !1;
        if (ds.video) {
          this._activeChannel = ss;
          const xs = ds.getInternalTexture();
          xs && (xs._associatedChannel = ss), ds.update()
        } else if (4 === ds.delayLoadState) return ds.delayLoad(), !1;
        xs = Bs ? ds.depthStencilTexture : ds.isReady() ? ds.getInternalTexture() : ds.isCube ? this.emptyCubeTexture : ds.is3D ? this.emptyTexture3D : ds.is2DArray ? this.emptyTexture2DArray : this.emptyTexture, !fs && xs && (xs._associatedChannel = ss);
        let Gs = !0;
        this._boundTexturesCache[ss] === xs && (fs || this._bindSamplerUniformToChannel(xs._associatedChannel, ss), Gs = !1), this._activeChannel = ss;
        const Ys = this._getTextureTarget(xs);
        if (Gs && this._bindTextureDirectly(Ys, xs, fs), xs && !xs.isMultiview) {
          if (xs.isCube && xs._cachedCoordinatesMode !== ds.coordinatesMode) {
            xs._cachedCoordinatesMode = ds.coordinatesMode;
            const ss = 3 !== ds.coordinatesMode && 5 !== ds.coordinatesMode ? 1 : 0;
            ds.wrapU = ss, ds.wrapV = ss
          }
          xs._cachedWrapU !== ds.wrapU && (xs._cachedWrapU = ds.wrapU, this._setTextureParameterInteger(Ys, this._gl.TEXTURE_WRAP_S, this._getTextureWrapMode(ds.wrapU), xs)), xs._cachedWrapV !== ds.wrapV && (xs._cachedWrapV = ds.wrapV, this._setTextureParameterInteger(Ys, this._gl.TEXTURE_WRAP_T, this._getTextureWrapMode(ds.wrapV), xs)), xs.is3D && xs._cachedWrapR !== ds.wrapR && (xs._cachedWrapR = ds.wrapR, this._setTextureParameterInteger(Ys, this._gl.TEXTURE_WRAP_R, this._getTextureWrapMode(ds.wrapR), xs)), this._setAnisotropicLevel(Ys, xs, ds.anisotropicFilteringLevel)
        }
        return !0
      }
      setTextureArray(ss, ds, xs, fs) {
        if (void 0 !== ss && ds) {
          this._textureUnits && this._textureUnits.length === xs.length || (this._textureUnits = new Int32Array(xs.length));
          for (let ds = 0; ds < xs.length; ds++) {
            const fs = xs[ds].getInternalTexture();
            fs ? (this._textureUnits[ds] = ss + ds, fs._associatedChannel = ss + ds) : this._textureUnits[ds] = -1
          }
          this._gl.uniform1iv(ds, this._textureUnits);
          for (let ss = 0; ss < xs.length; ss++) this._setTexture(this._textureUnits[ss], xs[ss], !0)
        }
      }
      _setAnisotropicLevel(ss, ds, xs) {
        const fs = this._caps.textureAnisotropicFilterExtension;
        11 !== ds.samplingMode && 3 !== ds.samplingMode && 2 !== ds.samplingMode && (xs = 1), fs && ds._cachedAnisotropicFilteringLevel !== xs && (this._setTextureParameterFloat(ss, fs.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(xs, this._caps.maxAnisotropy), ds), ds._cachedAnisotropicFilteringLevel = xs)
      }
      _setTextureParameterFloat(ss, ds, xs, fs) {
        this._bindTextureDirectly(ss, fs, !0, !0), this._gl.texParameterf(ss, ds, xs)
      }
      _setTextureParameterInteger(ss, ds, xs, fs) {
        fs && this._bindTextureDirectly(ss, fs, !0, !0), this._gl.texParameteri(ss, ds, xs)
      }
      unbindAllAttributes() {
        if (this._mustWipeVertexAttributes) {
          this._mustWipeVertexAttributes = !1;
          for (let ss = 0; ss < this._caps.maxVertexAttribs; ss++) this.disableAttributeByIndex(ss)
        } else
          for (let ss = 0, ds = this._vertexAttribArraysEnabled.length; ss < ds; ss++) ss >= this._caps.maxVertexAttribs || !this._vertexAttribArraysEnabled[ss] || this.disableAttributeByIndex(ss)
      }
      releaseEffects() {
        this._compiledEffects = {}, this.onReleaseEffectsObservable.notifyObservers(this)
      }
      dispose() {
        (0, rs.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dummyFramebuffer && this._gl.deleteFramebuffer(this._dummyFramebuffer), this.unbindAllAttributes(), this._boundUniforms = {}, this._workingCanvas = null, this._workingContext = null, this._currentBufferPointers.length = 0, this._currentProgram = null, this._creationOptions.loseContextOnDispose && this._gl.getExtension("WEBGL_lose_context")?.loseContext(), (0, Bs.A)(this._gl)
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
        const ds = this._gl;
        for (; ds.getError() !== ds.NO_ERROR;);
        let xs = !0;
        const fs = ds.createTexture();
        ds.bindTexture(ds.TEXTURE_2D, fs), ds.texImage2D(ds.TEXTURE_2D, 0, this._getRGBABufferInternalSizedFormat(ss), 1, 1, 0, ds.RGBA, this._getWebGLTextureType(ss), null), ds.texParameteri(ds.TEXTURE_2D, ds.TEXTURE_MIN_FILTER, ds.NEAREST), ds.texParameteri(ds.TEXTURE_2D, ds.TEXTURE_MAG_FILTER, ds.NEAREST);
        const Bs = ds.createFramebuffer();
        ds.bindFramebuffer(ds.FRAMEBUFFER, Bs), ds.framebufferTexture2D(ds.FRAMEBUFFER, ds.COLOR_ATTACHMENT0, ds.TEXTURE_2D, fs, 0);
        const Gs = ds.checkFramebufferStatus(ds.FRAMEBUFFER);
        if (xs = xs && Gs === ds.FRAMEBUFFER_COMPLETE, xs = xs && ds.getError() === ds.NO_ERROR, xs && (ds.clear(ds.COLOR_BUFFER_BIT), xs = xs && ds.getError() === ds.NO_ERROR), xs) {
          ds.bindFramebuffer(ds.FRAMEBUFFER, null);
          const ss = ds.RGBA,
            fs = ds.UNSIGNED_BYTE,
            Bs = new Uint8Array(4);
          ds.readPixels(0, 0, 1, 1, ss, fs, Bs), xs = xs && ds.getError() === ds.NO_ERROR
        }
        for (ds.deleteTexture(fs), ds.deleteFramebuffer(Bs), ds.bindFramebuffer(ds.FRAMEBUFFER, null); !xs && ds.getError() !== ds.NO_ERROR;);
        return xs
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = ds ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA;
        switch (ss) {
          case 0:
            xs = this._gl.ALPHA;
            break;
          case 1:
            xs = this._gl.LUMINANCE;
            break;
          case 2:
            xs = this._gl.LUMINANCE_ALPHA;
            break;
          case 6:
          case 33322:
          case 36760:
            xs = this._gl.RED;
            break;
          case 7:
          case 33324:
          case 36761:
            xs = this._gl.RG;
            break;
          case 4:
          case 32852:
          case 36762:
            xs = ds ? this._glSRGBExtensionValues.SRGB : this._gl.RGB;
            break;
          case 5:
          case 32859:
          case 36763:
            xs = ds ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA
        }
        if (this._webGLVersion > 1) switch (ss) {
          case 8:
            xs = this._gl.RED_INTEGER;
            break;
          case 9:
            xs = this._gl.RG_INTEGER;
            break;
          case 10:
            xs = this._gl.RGB_INTEGER;
            break;
          case 11:
            xs = this._gl.RGBA_INTEGER
        }
        return xs
      }
      _getRGBABufferInternalSizedFormat(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (1 === this._webGLVersion) {
          if (void 0 !== ds) switch (ds) {
            case 0:
              return this._gl.ALPHA;
            case 1:
              return this._gl.LUMINANCE;
            case 2:
              return this._gl.LUMINANCE_ALPHA;
            case 4:
              return xs ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
          }
          return this._gl.RGBA
        }
        switch (ss) {
          case 3:
            switch (ds) {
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
            switch (ds) {
              case 6:
                return this._gl.R8;
              case 7:
                return this._gl.RG8;
              case 4:
                return xs ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
              case 5:
                return xs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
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
            switch (ds) {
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
            switch (ds) {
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
            switch (ds) {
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
            switch (ds) {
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
            switch (ds) {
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
            switch (ds) {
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
            switch (ds) {
              case 5:
              default:
                return this._gl.RGB10_A2;
              case 11:
                return this._gl.RGB10_A2UI
            }
        }
        return xs ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
      }
      readPixels(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const rs = Bs ? 4 : 3,
          Es = Bs ? this._gl.RGBA : this._gl.RGB,
          qs = xs * fs * rs;
        if (Ys) {
          if (Ys.length < qs) return Xs.d.Error(`Data buffer is too small to store the read pixels (${Ys.length} should be more than ${qs})`), Promise.resolve(Ys)
        } else Ys = new Uint8Array(qs);
        return Gs && this.flushFramebuffer(), this._gl.readPixels(ss, ds, xs, fs, Es, this._gl.UNSIGNED_BYTE, Ys), Promise.resolve(Ys)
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
          const ss = Gs.e._CreateCanvas(1, 1),
            ds = ss.getContext("webgl") || ss.getContext("experimental-webgl");
          this._IsSupported = null != ds && !!globalThis.WebGLRenderingContext
        } catch (ss) {
          this._IsSupported = !1
        }
        return this._IsSupported
      }
      static get HasMajorPerformanceCaveat() {
        if (null === this._HasMajorPerformanceCaveat) try {
          const ss = Gs.e._CreateCanvas(1, 1),
            ds = ss.getContext("webgl", {
              failIfMajorPerformanceCaveat: !0
            }) || ss.getContext("experimental-webgl", {
              failIfMajorPerformanceCaveat: !0
            });
          this._HasMajorPerformanceCaveat = !ds
        } catch (ss) {
          this._HasMajorPerformanceCaveat = !1
        }
        return this._HasMajorPerformanceCaveat
      }
    }
    gs._TempClearColorUint32 = new Uint32Array(4), gs._TempClearColorInt32 = new Int32Array(4), gs._TempClearColorFloat32 = new Float32Array(4), gs.ExceptionList = [{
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
    }], gs._ConcatenateShader = Fs.g, gs._IsSupported = null, gs._HasMajorPerformanceCaveat = null
  },
  43908: (ss, ds, xs) => {
    var fs;
    xs.d(ds, {
        e: () => Bs
      }),
      function(ss) {
        ss[ss.PointerMove = 0] = "PointerMove", ss[ss.PointerDown = 1] = "PointerDown", ss[ss.PointerUp = 2] = "PointerUp"
      }(fs || (fs = {}));
    class Bs {}
    Bs.DOM_DELTA_PIXEL = 0, Bs.DOM_DELTA_LINE = 1, Bs.DOM_DELTA_PAGE = 2
  },
  43904: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      f: () => Gs,
      h: () => Bs
    });
    class fs {}
    fs.KEYDOWN = 1, fs.KEYUP = 2;
    class Bs {
      constructor(ss, ds) {
        this.type = ss, this.event = ds
      }
    }
    class Gs extends Bs {
      get skipOnPointerObservable() {
        return this.skipOnKeyboardObservable
      }
      set skipOnPointerObservable(ss) {
        this.skipOnKeyboardObservable = ss
      }
      constructor(ss, ds) {
        super(ss, ds), this.type = ss, this.event = ds, this.skipOnKeyboardObservable = !1
      }
    }
  },
  43901: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Ys,
      j: () => Xs
    });
    var fs = xs(40273);
    class Bs {}
    Bs.POINTERDOWN = 1, Bs.POINTERUP = 2, Bs.POINTERMOVE = 4, Bs.POINTERWHEEL = 8, Bs.POINTERPICK = 16, Bs.POINTERTAP = 32, Bs.POINTERDOUBLETAP = 64;
    class Gs {
      constructor(ss, ds) {
        this.type = ss, this.event = ds
      }
    }
    class Ys extends Gs {
      constructor(ss, ds, xs, Bs) {
        super(ss, ds), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new fs.m(xs, Bs)
      }
    }
    class Xs extends Gs {
      get pickInfo() {
        return this._pickInfo || this._generatePickInfo(), this._pickInfo
      }
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        super(ss, ds), this._pickInfo = xs, this._inputManager = fs
      }
      _generatePickInfo() {
        this._inputManager && (this._pickInfo = this._inputManager._pickMove(this.event), this._inputManager._setRayOnPointerInfo(this._pickInfo, this.event), this._inputManager = null)
      }
    }
  },
  43916: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static CompareLightsPriority(ss, ds) {
        return ss.shadowEnabled !== ds.shadowEnabled ? (ds.shadowEnabled ? 1 : 0) - (ss.shadowEnabled ? 1 : 0) : ds.renderPriority - ss.renderPriority
      }
    }
    fs.FALLOFF_DEFAULT = 0, fs.FALLOFF_PHYSICAL = 1, fs.FALLOFF_GLTF = 2, fs.FALLOFF_STANDARD = 3, fs.LIGHTMAP_DEFAULT = 0, fs.LIGHTMAP_SPECULAR = 1, fs.LIGHTMAP_SHADOWSONLY = 2, fs.INTENSITYMODE_AUTOMATIC = 0, fs.INTENSITYMODE_LUMINOUSPOWER = 1, fs.INTENSITYMODE_LUMINOUSINTENSITY = 2, fs.INTENSITYMODE_ILLUMINANCE = 3, fs.INTENSITYMODE_LUMINANCE = 4, fs.LIGHTTYPEID_POINTLIGHT = 0, fs.LIGHTTYPEID_DIRECTIONALLIGHT = 1, fs.LIGHTTYPEID_SPOTLIGHT = 2, fs.LIGHTTYPEID_HEMISPHERICLIGHT = 3, fs.LIGHTTYPEID_RECT_AREALIGHT = 4, fs.LIGHTTYPEID_CLUSTERED_CONTAINER = 5
  },
  43560: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs, Bs = xs(40298),
      Gs = xs(43566);
    ! function(ss) {
      ss[ss.Unknown = 0] = "Unknown", ss[ss.Url = 1] = "Url", ss[ss.Temp = 2] = "Temp", ss[ss.Raw = 3] = "Raw", ss[ss.Dynamic = 4] = "Dynamic", ss[ss.RenderTarget = 5] = "RenderTarget", ss[ss.MultiRenderTarget = 6] = "MultiRenderTarget", ss[ss.Cube = 7] = "Cube", ss[ss.CubeRaw = 8] = "CubeRaw", ss[ss.CubePrefiltered = 9] = "CubePrefiltered", ss[ss.Raw3D = 10] = "Raw3D", ss[ss.Raw2DArray = 11] = "Raw2DArray", ss[ss.DepthStencil = 12] = "DepthStencil", ss[ss.CubeRawRGBD = 13] = "CubeRawRGBD", ss[ss.Depth = 14] = "Depth", ss[ss.External = 15] = "External"
    }(fs || (fs = {}));
    class Ys extends Gs.d {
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
      IK() {
        return this._engine
      }
      get source() {
        return this._source
      }
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable = new Bs.c, this.onErrorObservable = new Bs.c, this.onRebuildCallback = null, this.width = 0, this.height = 0, this.depth = 0, this.baseWidth = 0, this.baseHeight = 0, this.baseDepth = 0, this.invertY = !1, this._invertVScale = !1, this._associatedChannel = -1, this._source = 0, this._buffer = null, this._bufferView = null, this._bufferViewArray = null, this._bufferViewArrayArray = null, this._size = 0, this._extension = "", this._files = null, this._workingCanvas = null, this._workingContext = null, this._cachedCoordinatesMode = null, this._isDisabled = !1, this._compression = null, this._sphericalPolynomial = null, this._sphericalPolynomialPromise = null, this._sphericalPolynomialComputed = !1, this._lodGenerationScale = 0, this._lodGenerationOffset = 0, this._useSRGBBuffer = !1, this._creationFlags = 0, this._lodTextureHigh = null, this._lodTextureMid = null, this._lodTextureLow = null, this._isRGBD = !1, this._linearSpecularLOD = !1, this._irradianceTexture = null, this._hardwareTexture = null, this._maxLodLevel = null, this._references = 1, this._gammaSpace = null, this._premulAlpha = !1, this._dynamicTextureSource = null, this._autoMSAAManagement = !1, this._engine = ss, this._source = ds, this._uniqueId = Ys._Counter++, xs || (this._hardwareTexture = ss._createHardwareTexture())
      }
      incrementReferences() {
        this._references++
      }
      updateSize(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._engine.updateTextureDimensions(this, ss, ds, xs), this.width = ss, this.height = ds, this.depth = xs, this.baseWidth = ss, this.baseHeight = ds, this.baseDepth = xs, this._size = ss * ds * xs
      }
      _rebuild() {
        if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
          const ss = this.onRebuildCallback(this),
            ds = ds => {
              ds._swapAndDie(this, !1), this.isReady = ss.isReady
            };
          return void(ss.isAsync ? ss.proxy.then(ds) : ds(ss.proxy))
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
                const ds = this._bufferViewArray[ss];
                ds && this._engine.updateRawTexture(this, ds, this.format, this.invertY, this._compression, this.type, this._useSRGBBuffer, ss)
              }
            this.isReady = !0;
            break;
          case 10:
            ss = this._engine.createRawTexture3D(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type), ss._swapAndDie(this, !1), this.isReady = !0;
            break;
          case 11:
            if (ss = this._engine.createRawTexture2DArray(this._bufferView, this.baseWidth, this.baseHeight, this.baseDepth, this.format, this.generateMipMaps, this.invertY, this.samplingMode, this._compression, this.type, this._creationFlags, this.mipLevelCount), ss._swapAndDie(this, !1), this._bufferViewArray)
              for (let ss = 0; ss < this._bufferViewArray.length; ss++) {
                const ds = this._bufferViewArray[ss];
                ds && this._engine.updateRawTexture2DArray(this, ds, this.format, this.invertY, this._compression, this.type, ss)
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
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._hardwareTexture?.setUsage(ss._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), ss._hardwareTexture = this._hardwareTexture, ss._setUniqueId(Ys._Counter++), ds && (ss._isRGBD = this._isRGBD), this._lodTextureHigh && (ss._lodTextureHigh && ss._lodTextureHigh.dispose(), ss._lodTextureHigh = this._lodTextureHigh), this._lodTextureMid && (ss._lodTextureMid && ss._lodTextureMid.dispose(), ss._lodTextureMid = this._lodTextureMid), this._lodTextureLow && (ss._lodTextureLow && ss._lodTextureLow.dispose(), ss._lodTextureLow = this._lodTextureLow), this._irradianceTexture && (ss._irradianceTexture && ss._irradianceTexture.dispose(), ss._irradianceTexture = this._irradianceTexture);
        const xs = this._engine.getLoadedTexturesCache();
        let fs = xs.indexOf(this); - 1 !== fs && xs.splice(fs, 1), fs = xs.indexOf(ss), -1 === fs && xs.push(ss)
      }
      dispose() {
        this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
      }
    }
    Ys._Counter = 0
  },
  43665: (ss, ds, xs) => {
    function fs(ss) {
      return 13 === ss || 14 === ss || 15 === ss || 16 === ss || 17 === ss || 18 === ss || 19 === ss
    }

    function Bs(ss) {
      return 8 === ss || 9 === ss || 10 === ss || 11 === ss
    }

    function Gs(ss) {
      return 0 === ss || 5 === ss || 7 === ss || 11 === ss
    }

    function Ys(ss) {
      return 13 === ss || 17 === ss || 18 === ss || 19 === ss
    }
    xs.d(ds, {
      c: () => Ys,
      d: () => fs,
      e: () => Bs,
      f: () => Gs
    })
  },
  43566: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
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
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return this._cachedWrapU = ss, this._cachedWrapV = ds, this._cachedWrapR = xs, this._cachedAnisotropicFilteringLevel = fs, this.samplingMode = Bs, this._comparisonFunction = Gs, this
      }
      compareSampler(ss) {
        return this._cachedWrapU === ss._cachedWrapU && this._cachedWrapV === ss._cachedWrapV && this._cachedWrapR === ss._cachedWrapR && this._cachedAnisotropicFilteringLevel === ss._cachedAnisotropicFilteringLevel && this.samplingMode === ss.samplingMode && this._comparisonFunction === ss._comparisonFunction && this._useMipMaps === ss._useMipMaps
      }
    }
  },
  43847: (ss, ds, xs) => {
    function fs(ss) {
      ss.push("vCameraColorCurveNeutral", "vCameraColorCurvePositive", "vCameraColorCurveNegative")
    }
    xs.d(ds, {
      b: () => fs
    })
  },
  43637: (ss, ds, xs) => {
    function fs(ss) {
      return void 0 === ss.getPipelineContext
    }
    xs.d(ds, {
      b: () => fs
    })
  },
  44051: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(43621);
    class Bs {
      static GetEffect(ss) {
        return void 0 === ss.getPipelineContext ? ss.effect : ss
      }
      constructor(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._wasPreviouslyReady = !1, this._forceRebindOnNextCall = !0, this._wasPreviouslyUsingInstances = null, this.effect = null, this.defines = null, this.drawContext = ss.createDrawContext(), ds && (this.materialContext = ss.createMaterialContext())
      }
      setEffect(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        xs || this.effect === ss || this.drawContext?._releaseUniformBufferSlots?.(), this.effect = ss, void 0 !== ds && (this.defines = ds), xs && this.drawContext?.reset()
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this.effect) {
          const ds = this.effect;
          ss ? ds.dispose() : fs.b.SetImmediate((() => {
            ds.IK().onEndFrameObservable.addOnce((() => {
              ds.dispose()
            }))
          })), this.effect = null
        }
        this.drawContext?.dispose()
      }
    }
  },
  43588: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      g: () => ws,
      j: () => Es,
      m: () => qs
    });
    var fs = xs(43592),
      Bs = xs(43597),
      Gs = xs(43583),
      Ys = xs(42004),
      Xs = xs(43617),
      rs = xs(43603);

    function Es(ss, ds) {
      return (0, Bs.D)(ds).cachedPipelines[ss]
    }

    function qs(ss) {
      const ds = ss._name,
        xs = ss.context;
      if (ds && xs) {
        const ss = (0, Bs.D)(xs),
          fs = ss.cachedPipelines[ds];
        fs?.dispose(), delete ss.cachedPipelines[ds]
      }
    }

    function Ns(ss, ds, xs, Bs, Gs, Ys, rs) {
      let Es, qs;
      const Ns = (0, fs.i)() ? Ys?.getHostDocument() : null;
      Es = "string" === typeof ds ? ds : "string" === typeof ds.vertexSource ? "source:" + ds.vertexSource : "string" === typeof ds.vertexElement ? Ns?.getElementById(ds.vertexElement) || ds.vertexElement : ds.vertex || ds, qs = "string" === typeof ds ? ds : "string" === typeof ds.fragmentSource ? "source:" + ds.fragmentSource : "string" === typeof ds.fragmentElement ? Ns?.getElementById(ds.fragmentElement) || ds.fragmentElement : ds.fragment || ds;
      const ws = [void 0, void 0],
        Ls = () => {
          if (ws[0] && ws[1]) {
            const [fs, Es] = ws;
            (0, Xs.i)(ss), (0, Xs.p)(fs, ss, ((fs, qs) => {
              rs && (rs._vertexSourceCodeBeforeMigration = qs), xs && (fs = xs("vertex", fs)), ss.isFragment = !0, (0, Xs.p)(Es, ss, ((Ys, Es) => {
                rs && (rs._fragmentSourceCodeBeforeMigration = Es), xs && (Ys = xs("fragment", Ys));
                const qs = (0, Xs.e)(fs, Ys, ss);
                ss = null;
                const Ns = function(ss, ds, xs, fs) {
                  if (xs) {
                    return {
                      vertexSourceCode: (1 === fs ? "//" : "") + "#define SHADER_NAME vertex:" + (xs.vertexElement || xs.vertex || xs.spectorName || xs) + "\n" + ss,
                      fragmentSourceCode: (1 === fs ? "//" : "") + "#define SHADER_NAME fragment:" + (xs.fragmentElement || xs.fragment || xs.spectorName || xs) + "\n" + ds
                    }
                  }
                  return {
                    vertexSourceCode: ss,
                    fragmentSourceCode: ds
                  }
                }(qs.vertexCode, qs.fragmentCode, ds, Gs);
                Bs?.(Ns.vertexSourceCode, Ns.fragmentSourceCode)
              }), Ys)
            }), Ys)
          }
        };
      Ks(Es, "Vertex", "", (ss => {
        rs && (rs._rawVertexSourceCode = ss), ws[0] = ss, Ls()
      }), Gs), Ks(qs, "Fragment", "Pixel", (ss => {
        rs && (rs._rawFragmentSourceCode = ss), ws[1] = ss, Ls()
      }), Gs)
    }

    function Ks(ss, ds, xs, Bs, Ys, Xs) {
      if ("undefined" !== typeof HTMLElement && ss instanceof HTMLElement) {
        return void Bs((0, fs.e)(ss))
      }
      if ("source:" === ss.substring(0, 7)) return void Bs(ss.substring(7));
      if ("base64:" === ss.substring(0, 7)) {
        return void Bs(window.atob(ss.substring(7)))
      }
      const Es = Gs.d.GetShadersStore(Ys);
      if (Es[ss + ds + "Shader"]) return void Bs(Es[ss + ds + "Shader"]);
      if (xs && Es[ss + xs + "Shader"]) return void Bs(Es[ss + xs + "Shader"]);
      let qs;
      if (qs = "." === ss[0] || "/" === ss[0] || ss.indexOf("http") > -1 ? ss : Gs.d.GetShadersRepository(Ys) + ss, !(Xs = Xs || rs.l)) throw new Error("loadFileInjection is not defined");
      Xs(qs + "." + ds.toLowerCase() + ".fx", Bs)
    }
    const ws = (ss, ds, xs, fs) => {
      try {
        const Gs = ss.context ? (0, Bs.D)(ss.context) : null;
        Gs && (Gs.disableParallelShaderCompile = ss.disableParallelCompilation);
        const Ys = ss.existingPipelineContext || ds(ss.shaderProcessingContext);
        return Ys._name = ss.name, ss.name && Gs && (Gs.cachedPipelines[ss.name] = Ys), xs(Ys, ss.vertex, ss.fragment, !!ss.createAsRaw, "", "", ss.rebuildRebind, ss.defines, ss.transformFeedbackVaryings, "", (() => {
          fs(Ys, (() => {
            ss.onRenderingStateCompiled?.(Ys)
          }))
        })), Ys
      } catch (Gs) {
        throw Ys.d.Error("Error compiling effect"), Gs
      }
    }
  },
  43576: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(40298),
      Bs = xs(42004),
      Gs = xs(43583),
      Ys = xs(43588),
      Xs = xs(43621);
    class rs {
      static get ShadersRepository() {
        return Gs.d.ShadersRepository
      }
      static set ShadersRepository(ss) {
        Gs.d.ShadersRepository = ss
      }
      get vy() {
        return this._isDisposed
      }
      get onBindObservable() {
        return this._onBindObservable || (this._onBindObservable = new fs.c), this._onBindObservable
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Gs = arguments.length > 4 ? arguments[4] : void 0,
          Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
          qs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ns = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ks = arguments.length > 9 ? arguments[9] : void 0,
          ws = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
          Ls = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0,
          Vs = arguments.length > 12 ? arguments[12] : void 0;
        this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new fs.c, this.onErrorObservable = new fs.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationForcedToCPU = !1, this._uniformBuffersNames = {}, this._multiTarget = !1, this._samplers = {}, this._isReady = !1, this._compilationError = "", this._allFallbacksProcessed = !1, this._uniforms = {}, this._key = "", this._fallbacks = null, this._vertexSourceCodeOverride = "", this._fragmentSourceCodeOverride = "", this._transformFeedbackVaryings = null, this._disableParallelShaderCompilation = !1, this._pipelineContext = null, this._vertexSourceCode = "", this._fragmentSourceCode = "", this._vertexSourceCodeBeforeMigration = "", this._fragmentSourceCodeBeforeMigration = "", this._rawVertexSourceCode = "", this._rawFragmentSourceCode = "", this._processCodeAfterIncludes = void 0, this._processFinalCode = null, this._onReleaseEffectsObserver = null, this.name = ss, this._key = ws;
        const Fs = this._key.replace(/\r/g, "").replace(/\n/g, "|");
        let is;
        if (ds.attributes) {
          const ss = ds;
          if (this._engine = xs, this._attributesNames = ss.attributes, this._uniformsNames = ss.uniformsNames.concat(ss.samplers), this._samplerList = ss.samplers.slice(), this.defines = ss.defines, this.onError = ss.onError, this.onCompiled = ss.onCompiled, this._fallbacks = ss.fallbacks, this._indexParameters = ss.indexParameters, this._transformFeedbackVaryings = ss.transformFeedbackVaryings || null, this._multiTarget = !!ss.multiTarget, this._shaderLanguage = ss.shaderLanguage ?? 0, this._disableParallelShaderCompilation = !!ss.disableParallelShaderCompilation, ss.uniformBuffersNames) {
            this._uniformBuffersNamesList = ss.uniformBuffersNames.slice();
            for (let ds = 0; ds < ss.uniformBuffersNames.length; ds++) this._uniformBuffersNames[ss.uniformBuffersNames[ds]] = ds
          }
          this._processFinalCode = ss.processFinalCode ?? null, this._processCodeAfterIncludes = ss.processCodeAfterIncludes ?? void 0, Vs = ss.extraInitializationsAsync, is = ss.existingPipelineContext
        } else this._engine = Gs, this.defines = null == Xs ? "" : Xs, this._uniformsNames = xs.concat(Bs), this._samplerList = Bs ? Bs.slice() : [], this._attributesNames = ds, this._uniformBuffersNamesList = [], this._shaderLanguage = Ls, this.onError = Ns, this.onCompiled = qs, this._indexParameters = Ks, this._fallbacks = Es;
        "WEBGL2" === this._engine.shaderPlatformName && (is = (0, Ys.j)(Fs, this._engine._gl) ?? is), this._attributeLocationByName = {}, this.uniqueId = rs._UniqueIdSeed++, is ? (this._pipelineContext = is, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCompiled(this._pipelineContext), this._pipelineContext.program && (this._pipelineContext.program.__SPECTOR_rebuildProgram = this._rebuildProgram.bind(this))) : this._processShaderCodeAsync(null, !1, null, Vs).catch((ss => {
          const ds = ss?.message ?? String(ss),
            xs = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${ds}`);
          ss && "string" === typeof ss.stack && (xs.stack = `${xs.message}\nCaused by: ${ss.stack}`), this._processCompilationErrors(xs)
        })), this._onReleaseEffectsObserver = this._engine.onReleaseEffectsObservable.addOnce((() => {
          this._onReleaseEffectsObserver = null, this.vy || this.dispose(!0)
        }))
      }
      async _processShaderCodeAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        fs && await fs(), this._processingContext = xs || this._engine._getShaderProcessingContext(this._shaderLanguage, !1);
        const Bs = {
          defines: this.defines.split("\n"),
          indexParameters: this._indexParameters,
          isFragment: !1,
          shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
          processor: ss ?? this._engine._getShaderProcessor(this._shaderLanguage),
          supportsUniformBuffers: this._engine.supportsUniformBuffers,
          shadersRepository: Gs.d.GetShadersRepository(this._shaderLanguage),
          includesShadersStore: Gs.d.GetIncludesShadersStore(this._shaderLanguage),
          version: (100 * this._engine.version).toString(),
          platformName: this._engine.shaderPlatformName,
          processingContext: this._processingContext,
          isNDCHalfZRange: this._engine.isNDCHalfZRange,
          bGs: this._engine.bGs,
          processCodeAfterIncludes: this._processCodeAfterIncludes
        };
        (0, Ys.c)(Bs, this.name, this._processFinalCode, ((ss, xs) => {
          this._vertexSourceCode = ss, this._fragmentSourceCode = xs, this._prepareEffect(ds)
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
        return !!this._engine.vy || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
      }
      IK() {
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
        this.isReady() ? ss(this) : (this.onCompileObservable.add((ds => {
          ss(ds)
        })), this._pipelineContext && !this._pipelineContext.isAsync || this._checkIsReady(null))
      }
      _checkIsReady(ss) {
        (0, Xs.e)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (ds => {
          this._processCompilationErrors(ds, ss)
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
            bGs: this._engine.bGs,
            supportsUniformBuffers: this._engine.supportsUniformBuffers
          },
          extendedCreatePipelineOptions: {
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            createAsRaw: !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride)
          }
        }
      }
      _rebuildProgram(ss, ds, xs, fs) {
        this._isReady = !1, this._vertexSourceCodeOverride = ss, this._fragmentSourceCodeOverride = ds, this.onError = (ss, ds) => {
          fs && fs(ds)
        }, this.onCompiled = () => {
          const ss = this.IK().scenes;
          if (ss)
            for (let ds = 0; ds < ss.length; ds++) ss[ds].markAllMaterialsAsDirty(127);
          this._pipelineContext._handlesSpectorRebuildCallback?.(xs)
        }, this._fallbacks = null, this._prepareEffect()
      }
      _onRenderingStateCompiled(ss) {
        if (this._pipelineContext = ss, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesNames, this._attributes), this._attributesNames)
          for (let ds = 0; ds < this._attributesNames.length; ds++) {
            const ss = this._attributesNames[ds];
            this._attributeLocationByName[ss] = this._attributes[ds]
          }
        this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), rs.AutomaticallyClearCodeCache && this.clearCodeCache()
      }
      _prepareEffect() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = this._pipelineContext;
        this._isReady = !1;
        try {
          const xs = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
            fs = xs ? null : this.defines,
            Bs = xs ? this._vertexSourceCodeOverride : this._vertexSourceCode,
            Gs = xs ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
            Xs = this._engine;
          this._pipelineContext = (0, Ys.g)({
            existingPipelineContext: ss ? ds : null,
            vertex: Bs,
            fragment: Gs,
            context: "WEBGL2" === Xs.shaderPlatformName || "WEBGL1" === Xs.shaderPlatformName ? Xs._gl : void 0,
            rebuildRebind: (ss, ds, xs, fs) => this._rebuildProgram(ss, ds, xs, fs),
            defines: fs,
            transformFeedbackVaryings: this._transformFeedbackVaryings,
            name: this._key.replace(/\r/g, "").replace(/\n/g, "|"),
            createAsRaw: xs,
            disableParallelCompilation: this._disableParallelShaderCompilation,
            shaderProcessingContext: this._processingContext,
            onRenderingStateCompiled: xs => {
              ds && !ss && this._engine._deletePipelineContext(ds), xs && this._onRenderingStateCompiled(xs)
            }
          }, this._engine.createPipelineContext.bind(this._engine), this._engine._preparePipelineContextAsync.bind(this._engine), this._engine._executeWhenRenderingStateIsCompiled.bind(this._engine)), this._pipelineContext.isAsync && this._checkIsReady(ds)
        } catch (xs) {
          this._processCompilationErrors(xs, ds)
        }
      }
      _getShaderCodeAndErrorLine(ss, ds, xs) {
        const fs = xs ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
        let Bs = null;
        if (ds && ss) {
          const Gs = ds.match(fs);
          if (Gs && 2 === Gs.length) {
            const ds = parseInt(Gs[1]),
              fs = ss.split("\n", -1);
            fs.length >= ds && (Bs = `Offending line [${ds}] in ${xs?"fragment":"vertex"} code: ${fs[ds-1]}`)
          }
        }
        return [ss, Bs]
      }
      _processCompilationErrors(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this._compilationError = "string" === typeof ss?.stack ? ss.stack : ss?.message ?? String(ss);
        const xs = this._attributesNames,
          fs = this._fallbacks;
        if (Bs.d.Error("Unable to compile effect:"), Bs.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), Bs.d.Error(`Attributes: ${xs.join(" ")}`), Bs.d.Error("Defines:\n" + this.defines), rs.LogShaderCodeOnCompilationError) {
          let ss, ds = null,
            xs = null;
          this._pipelineContext?._getVertexShaderCode() && ([ss, ds] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ss && (Bs.d.Error("Vertex code:"), Bs.d.Error(ss))), this._pipelineContext?._getFragmentShaderCode() && ([ss, xs] = this._getShaderCodeAndErrorLine(this._pipelineContext?._getFragmentShaderCode(), this._compilationError, !0), ss && (Bs.d.Error("Fragment code:"), Bs.d.Error(ss))), ds && Bs.d.Error(ds), xs && Bs.d.Error(xs)
        }
        Bs.d.Error("Error: " + this._compilationError);
        const Gs = () => {
          this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
            effect: this,
            errors: this._compilationError
          })
        };
        ds && (this._pipelineContext = ds, this._isReady = !0, Gs()), fs ? (this._pipelineContext = null, fs.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, Bs.d.Error("Trying next fallback."), this.defines = fs.reduce(this.defines, this), this._prepareEffect()) : (this._allFallbacksProcessed = !0, Gs(), this.onErrorObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh())) : (this._allFallbacksProcessed = !0, ds || Gs())
      }
      get isSupported() {
        return "" === this._compilationError
      }
      _bindTexture(ss, ds) {
        this._engine._bindTexture(this._samplers[ss], ds, ss)
      }
      setTexture(ss, ds) {
        this._engine.setTexture(this._samplers[ss], this._uniforms[ss], ds, ss)
      }
      setTextureArray(ss, ds) {
        const xs = ss + "Ex";
        if (-1 === this._samplerList.indexOf(xs + "0")) {
          const fs = this._samplerList.indexOf(ss);
          for (let ss = 1; ss < ds.length; ss++) {
            const ds = xs + (ss - 1).toString();
            this._samplerList.splice(fs + ss, 0, ds)
          }
          let Bs = 0;
          for (const ss of this._samplerList) this._samplers[ss] = Bs, Bs += 1
        }
        this._engine.setTextureArray(this._samplers[ss], this._uniforms[ss], ds, ss)
      }
      bindUniformBuffer(ss, ds) {
        const xs = this._uniformBuffersNames[ds];
        void 0 === xs || rs._BaseCache[xs] === ss && this._engine._features.useUBOBindingCache || (rs._BaseCache[xs] = ss, this._engine.bindUniformBufferBase(ss, xs, ds))
      }
      bindUniformBlock(ss, ds) {
        this._engine.bindUniformBlock(this._pipelineContext, ss, ds)
      }
      setInt(ss, ds) {
        return this._pipelineContext.setInt(ss, ds), this
      }
      setInt2(ss, ds, xs) {
        return this._pipelineContext.setInt2(ss, ds, xs), this
      }
      setInt3(ss, ds, xs, fs) {
        return this._pipelineContext.setInt3(ss, ds, xs, fs), this
      }
      setInt4(ss, ds, xs, fs, Bs) {
        return this._pipelineContext.setInt4(ss, ds, xs, fs, Bs), this
      }
      setIntArray(ss, ds) {
        return this._pipelineContext.setIntArray(ss, ds), this
      }
      setIntArray2(ss, ds) {
        return this._pipelineContext.setIntArray2(ss, ds), this
      }
      setIntArray3(ss, ds) {
        return this._pipelineContext.setIntArray3(ss, ds), this
      }
      setIntArray4(ss, ds) {
        return this._pipelineContext.setIntArray4(ss, ds), this
      }
      setUInt(ss, ds) {
        return this._pipelineContext.setUInt(ss, ds), this
      }
      setUInt2(ss, ds, xs) {
        return this._pipelineContext.setUInt2(ss, ds, xs), this
      }
      setUInt3(ss, ds, xs, fs) {
        return this._pipelineContext.setUInt3(ss, ds, xs, fs), this
      }
      setUInt4(ss, ds, xs, fs, Bs) {
        return this._pipelineContext.setUInt4(ss, ds, xs, fs, Bs), this
      }
      setUIntArray(ss, ds) {
        return this._pipelineContext.setUIntArray(ss, ds), this
      }
      setUIntArray2(ss, ds) {
        return this._pipelineContext.setUIntArray2(ss, ds), this
      }
      setUIntArray3(ss, ds) {
        return this._pipelineContext.setUIntArray3(ss, ds), this
      }
      setUIntArray4(ss, ds) {
        return this._pipelineContext.setUIntArray4(ss, ds), this
      }
      setFloatArray(ss, ds) {
        return this._pipelineContext.setArray(ss, ds), this
      }
      setFloatArray2(ss, ds) {
        return this._pipelineContext.setArray2(ss, ds), this
      }
      setFloatArray3(ss, ds) {
        return this._pipelineContext.setArray3(ss, ds), this
      }
      setFloatArray4(ss, ds) {
        return this._pipelineContext.setArray4(ss, ds), this
      }
      setArray(ss, ds) {
        return this._pipelineContext.setArray(ss, ds), this
      }
      setArray2(ss, ds) {
        return this._pipelineContext.setArray2(ss, ds), this
      }
      setArray3(ss, ds) {
        return this._pipelineContext.setArray3(ss, ds), this
      }
      setArray4(ss, ds) {
        return this._pipelineContext.setArray4(ss, ds), this
      }
      setMatrices(ss, ds) {
        return this._pipelineContext.setMatrices(ss, ds), this
      }
      setMatrix(ss, ds) {
        return this._pipelineContext.setMatrix(ss, ds), this
      }
      setMatrix3x3(ss, ds) {
        return this._pipelineContext.setMatrix3x3(ss, ds), this
      }
      setMatrix2x2(ss, ds) {
        return this._pipelineContext.setMatrix2x2(ss, ds), this
      }
      setFloat(ss, ds) {
        return this._pipelineContext.setFloat(ss, ds), this
      }
      setBool(ss, ds) {
        return this._pipelineContext.setInt(ss, ds ? 1 : 0), this
      }
      setVector2(ss, ds) {
        return this._pipelineContext.setVector2(ss, ds), this
      }
      setFloat2(ss, ds, xs) {
        return this._pipelineContext.setFloat2(ss, ds, xs), this
      }
      setVector3(ss, ds) {
        return this._pipelineContext.setVector3(ss, ds), this
      }
      setFloat3(ss, ds, xs, fs) {
        return this._pipelineContext.setFloat3(ss, ds, xs, fs), this
      }
      setVector4(ss, ds) {
        return this._pipelineContext.setVector4(ss, ds), this
      }
      setQuaternion(ss, ds) {
        return this._pipelineContext.setQuaternion(ss, ds), this
      }
      setFloat4(ss, ds, xs, fs, Bs) {
        return this._pipelineContext.setFloat4(ss, ds, xs, fs, Bs), this
      }
      setColor3(ss, ds) {
        return this._pipelineContext.setColor3(ss, ds), this
      }
      setColor4(ss, ds, xs) {
        return this._pipelineContext.setColor4(ss, ds, xs), this
      }
      setDirectColor4(ss, ds) {
        return this._pipelineContext.setDirectColor4(ss, ds), this
      }
      clearCodeCache() {
        this._vertexSourceCode = "", this._fragmentSourceCode = "", this._fragmentSourceCodeBeforeMigration = "", this._vertexSourceCodeBeforeMigration = ""
      }
      dispose() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) this._refCount = 0;
        else {
          if (rs.PersistentMode) return;
          this._refCount--
        }
        this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, Ys.m)(this._pipelineContext), this._engine._releaseEffect(this), this.clearCodeCache(), this._isDisposed = !0)
      }
      static RegisterShader(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        ds && (Gs.d.GetShadersStore(fs)[`${ss}PixelShader`] = ds), xs && (Gs.d.GetShadersStore(fs)[`${ss}VertexShader`] = xs)
      }
      static ResetCache() {
        rs._BaseCache = {}
      }
    }
    rs.LogShaderCodeOnCompilationError = !0, rs.PersistentMode = !1, rs.AutomaticallyClearCodeCache = !1, rs._UniqueIdSeed = 0, rs._BaseCache = {}, rs.ShadersStore = Gs.d.ShadersStore, rs.IncludesShadersStore = Gs.d.IncludesShadersStore
  },
  43880: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs,
      g: () => Rs,
      j: () => es
    });
    var fs = xs(43576),
      Bs = xs(40273),
      Gs = xs(40309),
      Ys = xs(43853);
    const Xs = new Bs.d,
      rs = new Bs.d,
      Es = new Bs.d,
      qs = {
        x_: () => {},
        eyeAtCamera: !0
      };

    function Ns(ss, ds, xs) {
      const fs = xs.cGs(),
        Bs = ds.cGs();
      for (let Gs = 0; Gs < 16; Gs++) fs[Gs] = Bs[Gs];
      return fs[12] -= ss.x, fs[13] -= ss.y, fs[14] -= ss.z, xs.markAsUpdated(), xs
    }

    function Ks(ss, ds, xs) {
      return (0, Gs.f)(ds, rs), Ns(ss, rs, Es), (0, Gs.f)(Es, xs), xs
    }

    function ws(ss, ds, xs) {
      if (!qs.eyeAtCamera) return Ks(ss, ds, xs);
      const fs = xs.cGs(),
        Bs = ds.cGs();
      for (let Gs = 0; Gs < 16; Gs++) fs[Gs] = Bs[Gs];
      return fs[12] = 0, fs[13] = 0, fs[14] = 0, xs.markAsUpdated(), xs
    }

    function Ls(ss, ds, xs, fs) {
      return (0, Gs.k)(ws(ss, ds, fs), xs, fs), fs
    }

    function Vs(ss, ds, xs, fs) {
      return (0, Gs.f)(xs, rs), (0, Gs.k)(ds, rs, Es), Ns(ss, Es, rs), ws(ss, xs, Es), (0, Gs.k)(rs, Es, fs), fs
    }

    function Fs(ss, ds, xs, fs, Bs, Ys) {
      return (0, Gs.f)(xs, rs), (0, Gs.k)(ds, rs, Es), Ns(ss, Es, rs), Ls(ss, fs, Bs, Es), (0, Gs.k)(rs, Es, Ys), Ys
    }

    function is(ss, ds) {
      const xs = qs.x_();
      if (!xs || Xs === ds) return ds;
      Xs.updateFlag = ds.updateFlag;
      const fs = xs.floatingOriginOffset;
      switch (ss) {
        case "world":
          return Ns(fs, ds, Xs);
        case "view":
          return ws(fs, ds, Xs);
        case "worldView":
          return Vs(fs, ds, xs.getViewMatrix(), Xs);
        case "viewProjection":
          return Ls(fs, xs.getViewMatrix(), xs.getProjectionMatrix(), Xs);
        case "worldViewProjection":
          return Fs(fs, ds, xs.getTransformMatrix(), xs.getViewMatrix(), xs.getProjectionMatrix(), Xs);
        default:
          if (ss.startsWith("u_")) {
            const Bs = ss.toLowerCase();
            if (Bs.startsWith("u_worldviewprojection")) return Fs(fs, ds, xs.getTransformMatrix(), xs.getViewMatrix(), xs.getProjectionMatrix(), Xs);
            if (Bs.startsWith("u_viewprojection")) return Ls(fs, xs.getViewMatrix(), xs.getProjectionMatrix(), Xs);
            if (Bs.startsWith("u_worldview")) return Vs(fs, ds, xs.getViewMatrix(), Xs);
            if (Bs.startsWith("u_world")) return Ns(fs, ds, Xs);
            if (Bs.startsWith("u_view")) return ws(fs, ds, Xs)
          }
          return ds
      }
    }
    const Os = Ys.c,
      ps = fs.e,
      us = Os.prototype._updateMatrixForUniform,
      gs = fs.e.prototype.setMatrix;

    function es() {
      fs.e.prototype.setMatrix = gs, ps._setMatrixOverride = void 0, Os.prototype._updateMatrixForUniform = us, Os.prototype._updateMatrixForUniformOverride = void 0
    }

    function Rs() {
      ps.prototype._setMatrixOverride = gs, ps.prototype.setMatrix = function(ss, ds) {
        return this._setMatrixOverride(ss, is(ss, ds)), this
      }, Os.prototype._updateMatrixForUniformOverride = us, Os.prototype._updateMatrixForUniform = function(ss, ds) {
        this._updateMatrixForUniformOverride(ss, is(ss, ds))
      }
    }
  },
  43849: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      f: () => Bs
    });
    var fs = xs(43847);

    function Bs(ss, ds) {
      ds.WHITEBALANCE && ss.push("whiteBalanceMatrix"), ds.EXPOSURE && ss.push("exposureLinear"), ds.CONTRAST && ss.push("contrast"), ds.COLORGRADING && ss.push("colorTransformSettings"), (ds.VIGNETTE || ds.DITHER) && ss.push("vInverseScreenSize"), ds.VIGNETTE && (ss.push("vignetteSettings1"), ss.push("vignetteSettings2")), ds.COLORCURVES && (0, fs.b)(ss), ds.DITHER && ss.push("ditherIntensity")
    }

    function Gs(ss, ds) {
      ds.COLORGRADING && ss.push("txColorTransform")
    }
  },
  43843: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Hs,
      h: () => Ts
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40298),
      Ys = xs(40390),
      Xs = xs(40301),
      rs = xs(40273);
    const Es = [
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
      qs = 1e6 / Es[Es.length - 1][0],
      Ns = 150;

    function Ks(ss, ds) {
      const xs = Number.isNaN(ss) ? qs : Math.max(ss, qs),
        fs = (0, Xs.Clamp)(1e6 / xs, Es[0][0], Es[Es.length - 1][0]);
      let Bs = 0,
        Gs = Es.length - 1;
      for (; Gs - Bs > 1;) {
        const ss = Bs + Gs >> 1;
        Es[ss][0] <= fs ? Bs = ss : Gs = ss
      }
      const Ys = Bs,
        [Ks, ws, Ls, Vs] = Es[Ys],
        [Fs, is, Os, ps] = Es[Ys + 1],
        us = (fs - Ks) / (Fs - Ks),
        gs = rs.m.Lerp(new rs.m(ws, Ls), new rs.m(is, Os), us),
        es = rs.m.Normalize(new rs.m(1, Vs)),
        Rs = rs.m.Normalize(new rs.m(1, ps)),
        Ss = rs.m.Normalize(rs.m.Lerp(es, Rs, us)),
        bs = (0, Xs.Clamp)(ds, -150, Ns);
      gs.yrs(Ss.scale(bs / 3e3));
      const Ws = 2 * gs.x - 8 * gs.y + 4,
        cs = 3 * gs.x / Ws,
        Hs = 2 * gs.y / Ws;
      return new rs.o(cs / Hs, 1, (1 - cs - Hs) / Hs)
    }
    const ws = rs.d.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
      Ls = rs.d.Invert(ws);

    function Vs(ss, ds) {
      const xs = ds > 0 ? ss / ds : 10;
      return (0, Xs.Clamp)(xs, .1, 10)
    }

    function Fs(ss, ds) {
      const xs = rs.o.TransformNormal(ss, ws),
        fs = rs.o.TransformNormal(ds, ws),
        Bs = rs.d.FromArray([Vs(fs.x, xs.x), 0, 0, 0, 0, Vs(fs.y, xs.y), 0, 0, 0, 0, Vs(fs.z, xs.z), 0, 0, 0, 0, 1]);
      return ws.multiply(Bs).multiply(Ls)
    }
    const is = new rs.o(.95047, 1, 1.08883),
      Os = rs.d.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Fs(is, Ks(6500, 0))),
      ps = rs.d.Invert(Os),
      us = rs.o.TransformNormal(new rs.o(1, 1, 1), Os);
    var gs = xs(43740),
      es = xs(43847);
    let Rs = (() => {
      var ss;
      let ds, xs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs = [],
        is = [],
        Os = [],
        ps = [],
        us = [],
        Rs = [],
        Ss = [],
        bs = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        ms = [],
        Is = [];
      return ss = class {
        constructor() {
          this._dirty = !0, this._tempColor = new Ys.d(0, 0, 0, 0), this._globalCurve = new Ys.d(0, 0, 0, 0), this._highlightsCurve = new Ys.d(0, 0, 0, 0), this._midtonesCurve = new Ys.d(0, 0, 0, 0), this._shadowsCurve = new Ys.d(0, 0, 0, 0), this._positiveCurve = new Ys.d(0, 0, 0, 0), this._negativeCurve = new Ys.d(0, 0, 0, 0), this._globalHue = (0, fs.l)(this, Fs, 30), this._globalDensity = ((0, fs.l)(this, is), (0, fs.l)(this, Os, 0)), this._globalSaturation = ((0, fs.l)(this, ps), (0, fs.l)(this, us, 0)), this._globalExposure = ((0, fs.l)(this, Rs), (0, fs.l)(this, Ss, 0)), this._highlightsHue = ((0, fs.l)(this, bs), (0, fs.l)(this, Ws, 30)), this._highlightsDensity = ((0, fs.l)(this, cs), (0, fs.l)(this, Hs, 0)), this._highlightsSaturation = ((0, fs.l)(this, vs), (0, fs.l)(this, Us, 0)), this._highlightsExposure = ((0, fs.l)(this, Ts), (0, fs.l)(this, ys, 0)), this._midtonesHue = ((0, fs.l)(this, Zs), (0, fs.l)(this, Cs, 30)), this._midtonesDensity = ((0, fs.l)(this, As), (0, fs.l)(this, zs, 0)), this._midtonesSaturation = ((0, fs.l)(this, as), (0, fs.l)(this, ls, 0)), this._midtonesExposure = ((0, fs.l)(this, os), (0, fs.l)(this, ms, 0)), this._shadowsHue = ((0, fs.l)(this, Is), 30), this._shadowsDensity = 0, this._shadowsSaturation = 0, this._shadowsExposure = 0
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
        _getColorGradingDataToRef(ds, xs, fs, Bs, Gs) {
          null != ds && (ds = ss._Clamp(ds, 0, 360), xs = ss._Clamp(xs, -100, 100), fs = ss._Clamp(fs, -100, 100), Bs = ss._Clamp(Bs, -100, 100), xs = ss._ApplyColorGradingSliderNonlinear(xs), xs *= .5, Bs = ss._ApplyColorGradingSliderNonlinear(Bs), xs < 0 && (xs *= -1, ds = (ds + 180) % 360), ss._FromHSBToRef(ds, xs, 50 + .25 * Bs, Gs), Gs.scaleToRef(2, Gs), Gs.a = 1 + .01 * fs)
        }
        static _ApplyColorGradingSliderNonlinear(ss) {
          ss /= 100;
          let ds = Math.abs(ss);
          return ds = Math.pow(ds, 2), ss < 0 && (ds *= -1), ds *= 100, ds
        }
        static _FromHSBToRef(ds, xs, fs, Bs) {
          let Gs = ss._Clamp(ds, 0, 360);
          const Ys = ss._Clamp(xs / 100, 0, 1),
            Xs = ss._Clamp(fs / 100, 0, 1);
          if (0 === Ys) Bs.r = Xs, Bs.g = Xs, Bs.b = Xs;
          else {
            Gs /= 60;
            const ss = Math.floor(Gs),
              ds = Gs - ss,
              xs = Xs * (1 - Ys),
              fs = Xs * (1 - Ys * ds),
              rs = Xs * (1 - Ys * (1 - ds));
            switch (ss) {
              case 0:
                Bs.r = Xs, Bs.g = rs, Bs.b = xs;
                break;
              case 1:
                Bs.r = fs, Bs.g = Xs, Bs.b = xs;
                break;
              case 2:
                Bs.r = xs, Bs.g = Xs, Bs.b = rs;
                break;
              case 3:
                Bs.r = xs, Bs.g = fs, Bs.b = Xs;
                break;
              case 4:
                Bs.r = rs, Bs.g = xs, Bs.b = Xs;
                break;
              default:
                Bs.r = Xs, Bs.g = xs, Bs.b = fs
            }
          }
          Bs.a = 1
        }
        static _Clamp(ss, ds, xs) {
          return Math.min(Math.max(ss, ds), xs)
        }
        clone() {
          return gs.b.Clone((() => new ss), this)
        }
        serialize() {
          return gs.b.Serialize(this)
        }
        _bind(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
          this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturation, this._highlightsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._highlightsCurve), this._getColorGradingDataToRef(this._midtonesHue, this._midtonesDensity, this._midtonesSaturation, this._midtonesExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._midtonesCurve), this._getColorGradingDataToRef(this._shadowsHue, this._shadowsDensity, this._shadowsSaturation, this._shadowsExposure, this._tempColor), this._tempColor.multiplyToRef(this._globalCurve, this._shadowsCurve), this._highlightsCurve.subtractToRef(this._midtonesCurve, this._positiveCurve), this._midtonesCurve.subtractToRef(this._shadowsCurve, this._negativeCurve)), ss && (ss.setFloat4(ds, this._positiveCurve.r, this._positiveCurve.g, this._positiveCurve.b, this._positiveCurve.a), ss.setFloat4(xs, this._midtonesCurve.r, this._midtonesCurve.g, this._midtonesCurve.b, this._midtonesCurve.a), ss.setFloat4(fs, this._negativeCurve.r, this._negativeCurve.g, this._negativeCurve.b, this._negativeCurve.a))
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], Vs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "_globalHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalHue" in ss,
            get: ss => ss._globalHue,
            set: (ss, ds) => {
              ss._globalHue = ds
            }
          },
          metadata: Ys
        }, Fs, is), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "_globalDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalDensity" in ss,
            get: ss => ss._globalDensity,
            set: (ss, ds) => {
              ss._globalDensity = ds
            }
          },
          metadata: Ys
        }, Os, ps), (0, fs.h)(null, null, Gs, {
          kind: "field",
          name: "_globalSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalSaturation" in ss,
            get: ss => ss._globalSaturation,
            set: (ss, ds) => {
              ss._globalSaturation = ds
            }
          },
          metadata: Ys
        }, us, Rs), (0, fs.h)(null, null, Xs, {
          kind: "field",
          name: "_globalExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_globalExposure" in ss,
            get: ss => ss._globalExposure,
            set: (ss, ds) => {
              ss._globalExposure = ds
            }
          },
          metadata: Ys
        }, Ss, bs), (0, fs.h)(null, null, rs, {
          kind: "field",
          name: "_highlightsHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsHue" in ss,
            get: ss => ss._highlightsHue,
            set: (ss, ds) => {
              ss._highlightsHue = ds
            }
          },
          metadata: Ys
        }, Ws, cs), (0, fs.h)(null, null, Es, {
          kind: "field",
          name: "_highlightsDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsDensity" in ss,
            get: ss => ss._highlightsDensity,
            set: (ss, ds) => {
              ss._highlightsDensity = ds
            }
          },
          metadata: Ys
        }, Hs, vs), (0, fs.h)(null, null, qs, {
          kind: "field",
          name: "_highlightsSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsSaturation" in ss,
            get: ss => ss._highlightsSaturation,
            set: (ss, ds) => {
              ss._highlightsSaturation = ds
            }
          },
          metadata: Ys
        }, Us, Ts), (0, fs.h)(null, null, Ns, {
          kind: "field",
          name: "_highlightsExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_highlightsExposure" in ss,
            get: ss => ss._highlightsExposure,
            set: (ss, ds) => {
              ss._highlightsExposure = ds
            }
          },
          metadata: Ys
        }, ys, Zs), (0, fs.h)(null, null, Ks, {
          kind: "field",
          name: "_midtonesHue",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesHue" in ss,
            get: ss => ss._midtonesHue,
            set: (ss, ds) => {
              ss._midtonesHue = ds
            }
          },
          metadata: Ys
        }, Cs, As), (0, fs.h)(null, null, ws, {
          kind: "field",
          name: "_midtonesDensity",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesDensity" in ss,
            get: ss => ss._midtonesDensity,
            set: (ss, ds) => {
              ss._midtonesDensity = ds
            }
          },
          metadata: Ys
        }, zs, as), (0, fs.h)(null, null, Ls, {
          kind: "field",
          name: "_midtonesSaturation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesSaturation" in ss,
            get: ss => ss._midtonesSaturation,
            set: (ss, ds) => {
              ss._midtonesSaturation = ds
            }
          },
          metadata: Ys
        }, ls, os), (0, fs.h)(null, null, Vs, {
          kind: "field",
          name: "_midtonesExposure",
          static: !1,
          private: !1,
          access: {
            has: ss => "_midtonesExposure" in ss,
            get: ss => ss._midtonesExposure,
            set: (ss, ds) => {
              ss._midtonesExposure = ds
            }
          },
          metadata: Ys
        }, ms, Is), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss.PrepareUniforms = es.b, ss
    })();

    function Ss(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
      ss._bind(ds, xs, fs, Bs)
    }
    var bs = xs(43652),
      Ws = xs(43849),
      cs = xs(40317);
    let Hs = (() => {
        var ss;
        let ds, xs, Es, ws, Ls, Vs, is, es, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts = [],
          hs = [],
          Ds = [],
          sj = [],
          jj = [],
          dj = [],
          xj = [],
          fj = [],
          Jj = [],
          Bj = [],
          Gj = [],
          Yj = [],
          Xj = [],
          rj = [],
          Ej = [],
          qj = [],
          Nj = [],
          Kj = [],
          wj = [],
          Lj = [],
          Vj = [],
          Fj = [],
          ij = [],
          Oj = [],
          pj = [],
          uj = [],
          gj = [],
          ej = [],
          Rj = [],
          Sj = [],
          bj = [],
          Wj = [],
          cj = [],
          Hj = [],
          vj = [],
          Uj = [],
          Tj = [],
          yj = [],
          Zj = [],
          Cj = [],
          Aj = [],
          zj = [],
          aj = [],
          lj = [],
          oj = [],
          mj = [],
          Ij = [],
          Qj = [],
          kj = [],
          Pj = [],
          nj = [],
          Mj = [],
          tj = [],
          hj = [],
          Dj = [],
          sd = [];
        return ss = class {
          constructor() {
            this.colorCurves = (0, fs.l)(this, ts, new Rs), this._colorCurvesEnabled = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, !1)), this._colorGradingTexture = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, void 0)), this._colorGradingEnabled = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, !1)), this._colorGradingWithGreenDepth = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, !0)), this._colorGradingBGR = ((0, fs.l)(this, Bj), (0, fs.l)(this, Gj, !0)), this._exposure = ((0, fs.l)(this, Yj), (0, fs.l)(this, Xj, 1)), this._toneMappingEnabled = ((0, fs.l)(this, rj), (0, fs.l)(this, Ej, !1)), this._toneMappingType = ((0, fs.l)(this, qj), (0, fs.l)(this, Nj, ss.TONEMAPPING_STANDARD)), this._contrast = ((0, fs.l)(this, Kj), (0, fs.l)(this, wj, 1)), this._whiteBalanceEnabled = ((0, fs.l)(this, Lj), (0, fs.l)(this, Vj, !1)), this._temperature = ((0, fs.l)(this, Fj), (0, fs.l)(this, ij, 6500)), this._tint = ((0, fs.l)(this, Oj), (0, fs.l)(this, pj, 0)), this._whiteBalanceMatrix = ((0, fs.l)(this, uj), null), this._whiteBalanceMatrixTemperature = null, this._whiteBalanceMatrixTint = null, this.vignetteStretch = (0, fs.l)(this, gj, 0), this.vignetteCenterX = ((0, fs.l)(this, ej), (0, fs.l)(this, Rj, 0)), this.vignetteCenterY = ((0, fs.l)(this, Sj), (0, fs.l)(this, bj, 0)), this.vignetteWeight = ((0, fs.l)(this, Wj), (0, fs.l)(this, cj, 1.5)), this.vignetteColor = ((0, fs.l)(this, Hj), (0, fs.l)(this, vj, new Ys.d(0, 0, 0, 0))), this.vignetteCameraFov = ((0, fs.l)(this, Uj), (0, fs.l)(this, Tj, .5)), this._vignetteBlendMode = ((0, fs.l)(this, yj), (0, fs.l)(this, Zj, ss.VIGNETTEMODE_MULTIPLY)), this._vignetteEnabled = ((0, fs.l)(this, Cj), (0, fs.l)(this, Aj, !1)), this._ditheringEnabled = ((0, fs.l)(this, zj), (0, fs.l)(this, aj, !1)), this._ditheringIntensity = ((0, fs.l)(this, lj), (0, fs.l)(this, oj, 1 / 255)), this._skipFinalColorClamp = ((0, fs.l)(this, mj), (0, fs.l)(this, Ij, !1)), this._applyByPostProcess = ((0, fs.l)(this, Qj), (0, fs.l)(this, kj, !1)), this._isEnabled = ((0, fs.l)(this, Pj), (0, fs.l)(this, nj, !0)), this.outputTextureWidth = ((0, fs.l)(this, Mj), (0, fs.l)(this, tj, 0)), this.outputTextureHeight = ((0, fs.l)(this, hj), (0, fs.l)(this, Dj, 0)), this.onUpdateParameters = ((0, fs.l)(this, sd), new Gs.c)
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
            ss = Number.isNaN(ss) ? qs : Math.max(ss, qs), this._temperature !== ss && (this._temperature = ss, this._updateParameters())
          }
          get tint() {
            return this._tint
          }
          set tint(ss) {
            ss = (0, Xs.Clamp)(ss, -150, Ns), this._tint !== ss && (this._tint = ss, this._updateParameters())
          }
          _getWhiteBalanceMatrix() {
            return null !== this._whiteBalanceMatrix && this._whiteBalanceMatrixTemperature === this._temperature && this._whiteBalanceMatrixTint === this._tint || (this._whiteBalanceMatrixTemperature = this._temperature, this._whiteBalanceMatrixTint = this._tint, this._whiteBalanceMatrix = function(ss, ds) {
              const xs = Fs(Ks(ss, ds), us),
                fs = Os.multiply(xs).multiply(ps);
              return rs.d.GetAsMatrix3x3(fs)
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
          prepareDefines(ds) {
            if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return ds.WHITEBALANCE = !1, ds.VIGNETTE = !1, ds.TONEMAPPING = 0, ds.CONTRAST = !1, ds.EXPOSURE = !1, ds.COLORCURVES = !1, ds.COLORGRADING = !1, ds.COLORGRADING3D = !1, ds.DITHER = !1, ds.IMAGEPROCESSING = !1, ds.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, void(ds.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess && this._isEnabled);
            if (ds.WHITEBALANCE = this._whiteBalanceEnabled, ds.VIGNETTE = this.vignetteEnabled, ds.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === ss._VIGNETTEMODE_MULTIPLY, ds.VIGNETTEBLENDMODEOPAQUE = !ds.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this._toneMappingType) {
              case ss.TONEMAPPING_KHR_PBR_NEUTRAL:
                ds.TONEMAPPING = 3;
                break;
              case ss.TONEMAPPING_ACES:
                ds.TONEMAPPING = 2;
                break;
              default:
                ds.TONEMAPPING = 1
            } else ds.TONEMAPPING = 0;
            ds.CONTRAST = 1 !== this.contrast, ds.EXPOSURE = 1 !== this.exposure, ds.COLORCURVES = this.colorCurvesEnabled && !!this.colorCurves, ds.COLORGRADING = this.colorGradingEnabled && !!this.colorGradingTexture, ds.COLORGRADING ? ds.COLORGRADING3D = this.colorGradingTexture.is3D : ds.COLORGRADING3D = !1, ds.SAMPLER3DGREENDEPTH = this.colorGradingWithGreenDepth, ds.SAMPLER3DBGRMAP = this.colorGradingBGR, ds.DITHER = this._ditheringEnabled, ds.IMAGEPROCESSINGPOSTPROCESS = this.applyByPostProcess, ds.SKIPFINALCOLORCLAMP = this.skipFinalColorClamp, ds.IMAGEPROCESSING = ds.WHITEBALANCE || ds.VIGNETTE || !!ds.TONEMAPPING || ds.CONTRAST || ds.EXPOSURE || ds.COLORCURVES || ds.COLORGRADING || ds.DITHER
          }
          isReady() {
            return !this.colorGradingEnabled || !this.colorGradingTexture || this.colorGradingTexture.isReady()
          }
          bind(ss, ds) {
            if (this._whiteBalanceEnabled && ss.setMatrix3x3("whiteBalanceMatrix", this._getWhiteBalanceMatrix()), this._colorCurvesEnabled && this.colorCurves && Ss(this.colorCurves, ss), this._vignetteEnabled || this._ditheringEnabled) {
              const xs = 1 / (this.outputTextureWidth || ss.IK().getRenderWidth()),
                fs = 1 / (this.outputTextureHeight || ss.IK().getRenderHeight());
              if (ss.setFloat2("vInverseScreenSize", xs, fs), this._ditheringEnabled && ss.setFloat("ditherIntensity", .5 * this._ditheringIntensity), this._vignetteEnabled) {
                const Bs = null != ds ? ds : fs / xs;
                let Gs = Math.tan(.5 * this.vignetteCameraFov),
                  Ys = Gs * Bs;
                const Xs = Math.sqrt(Ys * Gs);
                Ys = (0, bs.o)(Ys, Xs, this.vignetteStretch), Gs = (0, bs.o)(Gs, Xs, this.vignetteStretch), ss.setFloat4("vignetteSettings1", Ys, Gs, -Ys * this.vignetteCenterX, -Gs * this.vignetteCenterY);
                const rs = -2 * this.vignetteWeight;
                ss.setFloat4("vignetteSettings2", this.vignetteColor.r, this.vignetteColor.g, this.vignetteColor.b, rs)
              }
            }
            if (ss.setFloat("exposureLinear", this.exposure), ss.setFloat("contrast", this.contrast), this.colorGradingTexture) {
              ss.setTexture("txColorTransform", this.colorGradingTexture);
              const ds = this.colorGradingTexture.getSize().height;
              ss.setFloat4("colorTransformSettings", (ds - 1) / ds, .5 / ds, ds, this.colorGradingTexture.level)
            }
          }
          clone() {
            return gs.b.Clone((() => new ss), this)
          }
          serialize() {
            return gs.b.Serialize(this)
          }
          static get VIGNETTEMODE_MULTIPLY() {
            return this._VIGNETTEMODE_MULTIPLY
          }
          static get VIGNETTEMODE_OPAQUE() {
            return this._VIGNETTEMODE_OPAQUE
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ds = [(0, Bs.l)()], xs = [(0, Bs.I)()], Es = [(0, Bs.A)("colorGradingTexture")], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], Vs = [(0, Bs.I)()], is = [(0, Bs.I)()], es = [(0, Bs.I)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], Us = [(0, Bs.I)()], Ts = [(0, Bs.I)()], ys = [(0, Bs.I)()], Zs = [(0, Bs.I)()], Cs = [(0, Bs.I)()], As = [(0, Bs.I)()], zs = [(0, Bs.q)()], as = [(0, Bs.I)()], ls = [(0, Bs.I)()], os = [(0, Bs.I)()], ms = [(0, Bs.I)()], Is = [(0, Bs.I)()], Qs = [(0, Bs.I)()], ks = [(0, Bs.I)()], Ps = [(0, Bs.I)()], ns = [(0, Bs.I)()], Ms = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "colorCurves",
            static: !1,
            private: !1,
            access: {
              has: ss => "colorCurves" in ss,
              get: ss => ss.colorCurves,
              set: (ss, ds) => {
                ss.colorCurves = ds
              }
            },
            metadata: Gs
          }, ts, hs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "_colorCurvesEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorCurvesEnabled" in ss,
              get: ss => ss._colorCurvesEnabled,
              set: (ss, ds) => {
                ss._colorCurvesEnabled = ds
              }
            },
            metadata: Gs
          }, Ds, sj), (0, fs.h)(null, null, Es, {
            kind: "field",
            name: "_colorGradingTexture",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingTexture" in ss,
              get: ss => ss._colorGradingTexture,
              set: (ss, ds) => {
                ss._colorGradingTexture = ds
              }
            },
            metadata: Gs
          }, jj, dj), (0, fs.h)(null, null, ws, {
            kind: "field",
            name: "_colorGradingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingEnabled" in ss,
              get: ss => ss._colorGradingEnabled,
              set: (ss, ds) => {
                ss._colorGradingEnabled = ds
              }
            },
            metadata: Gs
          }, xj, fj), (0, fs.h)(null, null, Ls, {
            kind: "field",
            name: "_colorGradingWithGreenDepth",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingWithGreenDepth" in ss,
              get: ss => ss._colorGradingWithGreenDepth,
              set: (ss, ds) => {
                ss._colorGradingWithGreenDepth = ds
              }
            },
            metadata: Gs
          }, Jj, Bj), (0, fs.h)(null, null, Vs, {
            kind: "field",
            name: "_colorGradingBGR",
            static: !1,
            private: !1,
            access: {
              has: ss => "_colorGradingBGR" in ss,
              get: ss => ss._colorGradingBGR,
              set: (ss, ds) => {
                ss._colorGradingBGR = ds
              }
            },
            metadata: Gs
          }, Gj, Yj), (0, fs.h)(null, null, is, {
            kind: "field",
            name: "_exposure",
            static: !1,
            private: !1,
            access: {
              has: ss => "_exposure" in ss,
              get: ss => ss._exposure,
              set: (ss, ds) => {
                ss._exposure = ds
              }
            },
            metadata: Gs
          }, Xj, rj), (0, fs.h)(null, null, es, {
            kind: "field",
            name: "_toneMappingEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingEnabled" in ss,
              get: ss => ss._toneMappingEnabled,
              set: (ss, ds) => {
                ss._toneMappingEnabled = ds
              }
            },
            metadata: Gs
          }, Ej, qj), (0, fs.h)(null, null, cs, {
            kind: "field",
            name: "_toneMappingType",
            static: !1,
            private: !1,
            access: {
              has: ss => "_toneMappingType" in ss,
              get: ss => ss._toneMappingType,
              set: (ss, ds) => {
                ss._toneMappingType = ds
              }
            },
            metadata: Gs
          }, Nj, Kj), (0, fs.h)(null, null, Hs, {
            kind: "field",
            name: "_contrast",
            static: !1,
            private: !1,
            access: {
              has: ss => "_contrast" in ss,
              get: ss => ss._contrast,
              set: (ss, ds) => {
                ss._contrast = ds
              }
            },
            metadata: Gs
          }, wj, Lj), (0, fs.h)(null, null, vs, {
            kind: "field",
            name: "_whiteBalanceEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_whiteBalanceEnabled" in ss,
              get: ss => ss._whiteBalanceEnabled,
              set: (ss, ds) => {
                ss._whiteBalanceEnabled = ds
              }
            },
            metadata: Gs
          }, Vj, Fj), (0, fs.h)(null, null, Us, {
            kind: "field",
            name: "_temperature",
            static: !1,
            private: !1,
            access: {
              has: ss => "_temperature" in ss,
              get: ss => ss._temperature,
              set: (ss, ds) => {
                ss._temperature = ds
              }
            },
            metadata: Gs
          }, ij, Oj), (0, fs.h)(null, null, Ts, {
            kind: "field",
            name: "_tint",
            static: !1,
            private: !1,
            access: {
              has: ss => "_tint" in ss,
              get: ss => ss._tint,
              set: (ss, ds) => {
                ss._tint = ds
              }
            },
            metadata: Gs
          }, pj, uj), (0, fs.h)(null, null, ys, {
            kind: "field",
            name: "vignetteStretch",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteStretch" in ss,
              get: ss => ss.vignetteStretch,
              set: (ss, ds) => {
                ss.vignetteStretch = ds
              }
            },
            metadata: Gs
          }, gj, ej), (0, fs.h)(null, null, Zs, {
            kind: "field",
            name: "vignetteCenterX",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterX" in ss,
              get: ss => ss.vignetteCenterX,
              set: (ss, ds) => {
                ss.vignetteCenterX = ds
              }
            },
            metadata: Gs
          }, Rj, Sj), (0, fs.h)(null, null, Cs, {
            kind: "field",
            name: "vignetteCenterY",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCenterY" in ss,
              get: ss => ss.vignetteCenterY,
              set: (ss, ds) => {
                ss.vignetteCenterY = ds
              }
            },
            metadata: Gs
          }, bj, Wj), (0, fs.h)(null, null, As, {
            kind: "field",
            name: "vignetteWeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteWeight" in ss,
              get: ss => ss.vignetteWeight,
              set: (ss, ds) => {
                ss.vignetteWeight = ds
              }
            },
            metadata: Gs
          }, cj, Hj), (0, fs.h)(null, null, zs, {
            kind: "field",
            name: "vignetteColor",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteColor" in ss,
              get: ss => ss.vignetteColor,
              set: (ss, ds) => {
                ss.vignetteColor = ds
              }
            },
            metadata: Gs
          }, vj, Uj), (0, fs.h)(null, null, as, {
            kind: "field",
            name: "vignetteCameraFov",
            static: !1,
            private: !1,
            access: {
              has: ss => "vignetteCameraFov" in ss,
              get: ss => ss.vignetteCameraFov,
              set: (ss, ds) => {
                ss.vignetteCameraFov = ds
              }
            },
            metadata: Gs
          }, Tj, yj), (0, fs.h)(null, null, ls, {
            kind: "field",
            name: "_vignetteBlendMode",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteBlendMode" in ss,
              get: ss => ss._vignetteBlendMode,
              set: (ss, ds) => {
                ss._vignetteBlendMode = ds
              }
            },
            metadata: Gs
          }, Zj, Cj), (0, fs.h)(null, null, os, {
            kind: "field",
            name: "_vignetteEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_vignetteEnabled" in ss,
              get: ss => ss._vignetteEnabled,
              set: (ss, ds) => {
                ss._vignetteEnabled = ds
              }
            },
            metadata: Gs
          }, Aj, zj), (0, fs.h)(null, null, ms, {
            kind: "field",
            name: "_ditheringEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringEnabled" in ss,
              get: ss => ss._ditheringEnabled,
              set: (ss, ds) => {
                ss._ditheringEnabled = ds
              }
            },
            metadata: Gs
          }, aj, lj), (0, fs.h)(null, null, Is, {
            kind: "field",
            name: "_ditheringIntensity",
            static: !1,
            private: !1,
            access: {
              has: ss => "_ditheringIntensity" in ss,
              get: ss => ss._ditheringIntensity,
              set: (ss, ds) => {
                ss._ditheringIntensity = ds
              }
            },
            metadata: Gs
          }, oj, mj), (0, fs.h)(null, null, Qs, {
            kind: "field",
            name: "_skipFinalColorClamp",
            static: !1,
            private: !1,
            access: {
              has: ss => "_skipFinalColorClamp" in ss,
              get: ss => ss._skipFinalColorClamp,
              set: (ss, ds) => {
                ss._skipFinalColorClamp = ds
              }
            },
            metadata: Gs
          }, Ij, Qj), (0, fs.h)(null, null, ks, {
            kind: "field",
            name: "_applyByPostProcess",
            static: !1,
            private: !1,
            access: {
              has: ss => "_applyByPostProcess" in ss,
              get: ss => ss._applyByPostProcess,
              set: (ss, ds) => {
                ss._applyByPostProcess = ds
              }
            },
            metadata: Gs
          }, kj, Pj), (0, fs.h)(null, null, Ps, {
            kind: "field",
            name: "_isEnabled",
            static: !1,
            private: !1,
            access: {
              has: ss => "_isEnabled" in ss,
              get: ss => ss._isEnabled,
              set: (ss, ds) => {
                ss._isEnabled = ds
              }
            },
            metadata: Gs
          }, nj, Mj), (0, fs.h)(null, null, ns, {
            kind: "field",
            name: "outputTextureWidth",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureWidth" in ss,
              get: ss => ss.outputTextureWidth,
              set: (ss, ds) => {
                ss.outputTextureWidth = ds
              }
            },
            metadata: Gs
          }, tj, hj), (0, fs.h)(null, null, Ms, {
            kind: "field",
            name: "outputTextureHeight",
            static: !1,
            private: !1,
            access: {
              has: ss => "outputTextureHeight" in ss,
              get: ss => ss.outputTextureHeight,
              set: (ss, ds) => {
                ss.outputTextureHeight = ds
              }
            },
            metadata: Gs
          }, Dj, sd), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss.TONEMAPPING_STANDARD = 0, ss.TONEMAPPING_ACES = 1, ss.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ss.PrepareUniforms = Ws.f, ss.PrepareSamplers = Ws.d, ss._VIGNETTEMODE_MULTIPLY = 0, ss._VIGNETTEMODE_OPAQUE = 1, ss
      })(),
      vs = !1;

    function Us(ss) {
      const ds = gs.b.Parse((() => new Hs), ss, null, null);
      return void 0 !== ss.vignetteCentreX && (ds.vignetteCenterX = ss.vignetteCentreX), void 0 !== ss.vignetteCentreY && (ds.vignetteCenterY = ss.vignetteCentreY), ds
    }

    function Ts() {
      vs || (vs = !0, Hs.Parse = Us, gs.b._ImageProcessingConfigurationParser = Us, (0, cs.e)("BABYLON.ImageProcessingConfiguration", Hs))
    }
  },
  43853: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(42004),
      Bs = xs(43823);
    class Gs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        this._uniformNames = [], this._valueCache = {}, this._engine = ss, this._noUBO = !ss.supportsUniformBuffers || Bs, this._dynamic = xs, this._name = fs ?? "no-name", this._data = ds || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {}, this._uniformLocationPointer = 0, this._needSync = !1, this._dataGeneration = 0, this._trackUBOsInFrame = !1, (void 0 === Gs && this._engine._features.trackUbosInFrame || !0 === Gs) && (this._buffers = [], this._bufferIndex = -1, this._bufferUpdatedLastFrame = !1, this._createBufferOnWrite = !1, this._currentFrameId = 0, this._trackUBOsInFrame = !0, this._resetOwnerSlots()), this._noUBO ? (this.updateMatrix3x3 = this._updateMatrix3x3ForEffect, this.updateMatrix2x2 = this._updateMatrix2x2ForEffect, this.updateFloat = this._updateFloatForEffect, this.updateFloat2 = this._updateFloat2ForEffect, this.updateFloat3 = this._updateFloat3ForEffect, this.updateFloat4 = this._updateFloat4ForEffect, this.updateFloatArray = this._updateFloatArrayForEffect, this.updateArray = this._updateArrayForEffect, this.updateIntArray = this._updateIntArrayForEffect, this.updateUIntArray = this._updateUIntArrayForEffect, this.Qxs = this._updateMatrixForEffect, this.updateMatrices = this._updateMatricesForEffect, this.updateVector3 = this._updateVector3ForEffect, this.updateVector4 = this._updateVector4ForEffect, this.updateColor3 = this._updateColor3ForEffect, this.updateColor4 = this._updateColor4ForEffect, this.updateDirectColor4 = this._updateDirectColor4ForEffect, this.updateInt = this._updateIntForEffect, this.updateInt2 = this._updateInt2ForEffect, this.updateInt3 = this._updateInt3ForEffect, this.updateInt4 = this._updateInt4ForEffect, this.updateUInt = this._updateUIntForEffect, this.updateUInt2 = this._updateUInt2ForEffect, this.updateUInt3 = this._updateUInt3ForEffect, this.updateUInt4 = this._updateUInt4ForEffect) : (this._engine._uniformBuffers.push(this), this.updateMatrix3x3 = this._updateMatrix3x3ForUniform, this.updateMatrix2x2 = this._updateMatrix2x2ForUniform, this.updateFloat = this._updateFloatForUniform, this.updateFloat2 = this._updateFloat2ForUniform, this.updateFloat3 = this._updateFloat3ForUniform, this.updateFloat4 = this._updateFloat4ForUniform, this.updateFloatArray = this._updateFloatArrayForUniform, this.updateArray = this._updateArrayForUniform, this.updateIntArray = this._updateIntArrayForUniform, this.updateUIntArray = this._updateUIntArrayForUniform, this.Qxs = this._updateMatrixForUniform, this.updateMatrices = this._updateMatricesForUniform, this.updateVector3 = this._updateVector3ForUniform, this.updateVector4 = this._updateVector4ForUniform, this.updateColor3 = this._updateColor3ForUniform, this.updateColor4 = this._updateColor4ForUniform, this.updateDirectColor4 = this._updateDirectColor4ForUniform, this.updateInt = this._updateIntForUniform, this.updateInt2 = this._updateInt2ForUniform, this.updateInt3 = this._updateInt3ForUniform, this.updateInt4 = this._updateInt4ForUniform, this.updateUInt = this._updateUIntForUniform, this.updateUInt2 = this._updateUInt2ForUniform, this.updateUInt3 = this._updateUInt3ForUniform, this.updateUInt4 = this._updateUInt4ForUniform)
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
        let ds;
        if (ds = ss <= 2 ? ss : 4, this._uniformLocationPointer % ds !== 0) {
          const ss = this._uniformLocationPointer;
          this._uniformLocationPointer += ds - this._uniformLocationPointer % ds;
          const xs = this._uniformLocationPointer - ss;
          for (let ds = 0; ds < xs; ds++) this._data.push(0)
        }
      }
      addUniform(ss, ds) {
        let xs, fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (fs > 0 && "number" === typeof ds && (this._uniformArraySizes[ss] = {
            strideSize: ds,
            arraySize: fs
          }), void 0 === this._uniformLocations[ss] && (this._uniformNames.push(ss), !this._noUBO)) {
          if (fs > 0) {
            if (ds instanceof Array) throw "addUniform should not be use with Array in UBO: " + ss;
            if (this._fillAlignment(4), 16 == ds) ds *= fs;
            else {
              ds = ds * fs + (4 - ds) * fs
            }
            xs = [];
            for (let ss = 0; ss < ds; ss++) xs.push(0)
          } else {
            if (ds instanceof Array) xs = ds, ds = xs.length;
            else {
              xs = [];
              for (let ss = 0; ss < ds; ss++) xs.push(0)
            }
            this._fillAlignment(ds)
          }
          this._uniformSizes[ss] = ds, this._uniformLocations[ss] = this._uniformLocationPointer, this._uniformLocationPointer += ds;
          for (let ss = 0; ss < ds; ss++) this._data.push(xs[ss]);
          this._needSync = !0
        }
      }
      addMatrix(ss, ds) {
        this.addUniform(ss, Array.prototype.slice.call(ds.cGs()))
      }
      addFloat2(ss, ds, xs) {
        const fs = [ds, xs];
        this.addUniform(ss, fs)
      }
      addFloat3(ss, ds, xs, fs) {
        const Bs = [ds, xs, fs];
        this.addUniform(ss, Bs)
      }
      addColor3(ss, ds) {
        const xs = [ds.r, ds.g, ds.b];
        this.addUniform(ss, xs)
      }
      addColor4(ss, ds, xs) {
        const fs = [ds.r, ds.g, ds.b, xs];
        this.addUniform(ss, fs)
      }
      addVector3(ss, ds) {
        const xs = [ds.x, ds.y, ds.z];
        this.addUniform(ss, xs)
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
        let ds = 0;
        for (const xs in this._uniformLocations)
          if (ss.push(xs), 10 === ++ds) break;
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
      _buffersEqual(ss, ds) {
        for (let xs = 0; xs < ss.length; ++xs)
          if (ss[xs] !== ds[xs]) return !1;
        return !0
      }
      _copyBuffer(ss, ds) {
        for (let xs = 0; xs < ss.length; ++xs) ds[xs] = ss[xs]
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
        let ds = this._slotByOwner.get(ss);
        if (void 0 === ds && (ds = 0 === this._ownerCount && 1 === this._buffers.length && 0 === this._freeSlots.length ? 0 : this._takeFreeSlot(!0), this._slotByOwner.set(ss, ds), this._ownerCount++, ss._uniformBuffersWithOwnedSlot || (ss._uniformBuffersWithOwnedSlot = []), ss._uniformBuffersWithOwnedSlot.push(this), this._ownerListsBySlot.set(ds, ss._uniformBuffersWithOwnedSlot)), this._slotGeneration[ds] === this._dataGeneration) return this._bufferIndex = ds, this._buffer = this._buffers[ds][0], this.bindUniformBuffer(), this._slotFrameId[ds] = this._currentFrameId, this._needSync = !1, void(this._createBufferOnWrite = !1);
        const xs = this._buffers[ds][1];
        this._slotFrameId[ds] === this._currentFrameId && xs && !this._buffersEqual(this._bufferData, xs) && (ds = this._takeFreeSlot(!1)), this._bufferIndex = ds, this._buffer = this._buffers[ds][0], this.bindUniformBuffer();
        const fs = this._buffers[ds][1];
        fs && this._buffersEqual(this._bufferData, fs) || (fs && this._copyBuffer(this._bufferData, fs), this._bufferUpdatedLastFrame = !0, this._engine.updateUniformBuffer(this._buffer, this._bufferData)), this._slotFrameId[ds] = this._currentFrameId, this._slotGeneration[ds] = this._dataGeneration, this._needSync = !1, this._createBufferOnWrite = !1
      }
      _takeFreeSlot(ss) {
        for (let xs = 0; xs < this._freeSlots.length; ++xs) {
          const ds = this._freeSlots[xs];
          if (this._slotFrameId[ds] !== this._currentFrameId) return ss && (this._freeSlots[xs] = this._freeSlots[this._freeSlots.length - 1], this._freeSlots.pop()), ds
        }
        this._rebuild();
        const ds = this._buffers.length - 1;
        return ss || this._freeSlots.push(ds), ds
      }
      _releaseOwnerSlot(ss) {
        const ds = this._slotByOwner?.get(ss);
        if (void 0 === ds) return;
        this._slotByOwner.delete(ss);
        const xs = this._ownerListsBySlot.get(ds);
        xs && (this._removeOwnerBacklink(xs), this._ownerListsBySlot.delete(ds)), this._ownerCount--, this._freeSlots.push(ds)
      }
      _removeOwnerBacklink(ss) {
        const ds = ss.indexOf(this); - 1 !== ds && (ss[ds] = ss[ss.length - 1], ss.pop())
      }
      _createNewBuffer() {
        this._bufferIndex + 1 < this._buffers.length ? (this._bufferIndex++, this._buffer = this._buffers[this._bufferIndex][0], this._createBufferOnWrite = !1, this._needSync = !0) : this._rebuild()
      }
      _checkNewFrame() {
        this._trackUBOsInFrame && this._currentFrameId !== this._engine.frameId && (this._currentFrameId = this._engine.frameId, this._createBufferOnWrite = !1, this._buffers && this._buffers.length > 0 ? (1 === this._buffers.length ? this._needSync = !this._bufferUpdatedLastFrame : this._needSync = 0 !== this._bufferIndex, this._bufferIndex = 0, this._buffer = this._buffers[this._bufferIndex][0]) : this._bufferIndex = -1)
      }
      updateUniform(ss, ds, xs) {
        this._checkNewFrame();
        let Bs = this._uniformLocations[ss];
        if (void 0 === Bs) {
          if (this._buffer) return void fs.d.Error("Cannot add an uniform after UBO has been created. uniformName=" + ss);
          this.addUniform(ss, xs), Bs = this._uniformLocations[ss]
        }
        if (this._buffer || this.create(), this._dynamic) {
          for (let ss = 0; ss < xs; ss++) this._bufferData[Bs + ss] = ds[ss];
          this._dataGeneration++
        } else {
          let ss = !1;
          for (let fs = 0; fs < xs; fs++)(16 === xs && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[Bs + fs] !== Math.fround(ds[fs])) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Bs + fs] = ds[fs]);
          this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      updateUniformArray(ss, ds, xs) {
        this._checkNewFrame();
        const Gs = this._uniformLocations[ss];
        if (void 0 === Gs) return void fs.d.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
        this._buffer || this.create();
        const Ys = this._uniformArraySizes[ss];
        if (this._dynamic) {
          for (let ss = 0; ss < xs; ss++) this._bufferData[Gs + ss] = ds[ss];
          this._dataGeneration++
        } else {
          let ss = !1,
            fs = 0,
            Xs = 0;
          for (let rs = 0; rs < xs; rs++)
            if (this._bufferData[Gs + 4 * Xs + fs] !== Bs.f.FloatRound(ds[rs]) && (ss = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[Gs + 4 * Xs + fs] = ds[rs]), fs++, fs === Ys.strideSize) {
              for (; fs < 4; fs++) this._bufferData[Gs + 4 * Xs + fs] = 0;
              fs = 0, Xs++
            } this._needSync = this._needSync || ss, ss && this._dataGeneration++
        }
      }
      _cacheMatrix(ss, ds) {
        this._checkNewFrame();
        const xs = this._valueCache[ss],
          fs = ds.updateFlag;
        return (void 0 === xs || xs !== fs) && (this._valueCache[ss] = fs, !0)
      }
      _updateMatrix3x3ForUniform(ss, ds) {
        for (let xs = 0; xs < 3; xs++) Gs._TempBuffer[4 * xs] = ds[3 * xs], Gs._TempBuffer[4 * xs + 1] = ds[3 * xs + 1], Gs._TempBuffer[4 * xs + 2] = ds[3 * xs + 2], Gs._TempBuffer[4 * xs + 3] = 0;
        this.updateUniform(ss, Gs._TempBuffer, 12)
      }
      _updateMatrix3x3ForEffect(ss, ds) {
        this._currentEffect.setMatrix3x3(ss, ds)
      }
      _updateMatrix2x2ForEffect(ss, ds) {
        this._currentEffect.setMatrix2x2(ss, ds)
      }
      _updateMatrix2x2ForUniform(ss, ds) {
        for (let xs = 0; xs < 2; xs++) Gs._TempBuffer[4 * xs] = ds[2 * xs], Gs._TempBuffer[4 * xs + 1] = ds[2 * xs + 1], Gs._TempBuffer[4 * xs + 2] = 0, Gs._TempBuffer[4 * xs + 3] = 0;
        this.updateUniform(ss, Gs._TempBuffer, 8)
      }
      _updateFloatForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setFloat(ss + xs, ds)
      }
      _updateFloatForUniform(ss, ds) {
        Gs._TempBuffer[0] = ds, this.updateUniform(ss, Gs._TempBuffer, 1)
      }
      _updateFloat2ForEffect(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setFloat2(ss + fs, ds, xs)
      }
      _updateFloat2ForUniform(ss, ds, xs) {
        Gs._TempBuffer[0] = ds, Gs._TempBuffer[1] = xs, this.updateUniform(ss, Gs._TempBuffer, 2)
      }
      _updateFloat3ForEffect(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setFloat3(ss + Bs, ds, xs, fs)
      }
      _updateFloat3ForUniform(ss, ds, xs, fs) {
        Gs._TempBuffer[0] = ds, Gs._TempBuffer[1] = xs, Gs._TempBuffer[2] = fs, this.updateUniform(ss, Gs._TempBuffer, 3)
      }
      _updateFloat4ForEffect(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setFloat4(ss + Gs, ds, xs, fs, Bs)
      }
      _updateFloat4ForUniform(ss, ds, xs, fs, Bs) {
        Gs._TempBuffer[0] = ds, Gs._TempBuffer[1] = xs, Gs._TempBuffer[2] = fs, Gs._TempBuffer[3] = Bs, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      _updateFloatArrayForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        switch (this._uniformArraySizes[ss]?.strideSize) {
          case 2:
            this._currentEffect.setFloatArray2(ss + xs, ds);
            break;
          case 3:
            this._currentEffect.setFloatArray3(ss + xs, ds);
            break;
          case 4:
            this._currentEffect.setFloatArray4(ss + xs, ds);
            break;
          default:
            this._currentEffect.setFloatArray(ss + xs, ds)
        }
      }
      _updateFloatArrayForUniform(ss, ds) {
        this.updateUniformArray(ss, ds, ds.length)
      }
      _updateArrayForEffect(ss, ds) {
        this._currentEffect.setArray(ss, ds)
      }
      _updateArrayForUniform(ss, ds) {
        this.updateUniformArray(ss, ds, ds.length)
      }
      _updateIntArrayForEffect(ss, ds) {
        this._currentEffect.setIntArray(ss, ds)
      }
      _updateIntArrayForUniform(ss, ds) {
        Gs._TempBufferInt32View.set(ds), this.updateUniformArray(ss, Gs._TempBuffer, ds.length)
      }
      _updateUIntArrayForEffect(ss, ds) {
        this._currentEffect.setUIntArray(ss, ds)
      }
      _updateUIntArrayForUniform(ss, ds) {
        Gs._TempBufferUInt32View.set(ds), this.updateUniformArray(ss, Gs._TempBuffer, ds.length)
      }
      _updateMatrixForEffect(ss, ds) {
        this._currentEffect.setMatrix(ss, ds)
      }
      _updateMatrixForUniform(ss, ds) {
        this._cacheMatrix(ss, ds) && this.updateUniform(ss, ds.cGs(), 16)
      }
      _updateMatricesForEffect(ss, ds) {
        this._currentEffect.setMatrices(ss, ds)
      }
      _updateMatricesForUniform(ss, ds) {
        this.updateUniform(ss, ds, ds.length)
      }
      _updateVector3ForEffect(ss, ds) {
        this._currentEffect.setVector3(ss, ds)
      }
      _updateVector3ForUniform(ss, ds) {
        Gs._TempBuffer[0] = ds.x, Gs._TempBuffer[1] = ds.y, Gs._TempBuffer[2] = ds.z, this.updateUniform(ss, Gs._TempBuffer, 3)
      }
      _updateVector4ForEffect(ss, ds) {
        this._currentEffect.setVector4(ss, ds)
      }
      _updateVector4ForUniform(ss, ds) {
        Gs._TempBuffer[0] = ds.x, Gs._TempBuffer[1] = ds.y, Gs._TempBuffer[2] = ds.z, Gs._TempBuffer[3] = ds.w, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      _updateColor3ForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setColor3(ss + xs, ds)
      }
      _updateColor3ForUniform(ss, ds) {
        Gs._TempBuffer[0] = ds.r, Gs._TempBuffer[1] = ds.g, Gs._TempBuffer[2] = ds.b, this.updateUniform(ss, Gs._TempBuffer, 3)
      }
      _updateColor4ForEffect(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setColor4(ss + fs, ds, xs)
      }
      _updateDirectColor4ForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setDirectColor4(ss + xs, ds)
      }
      _updateColor4ForUniform(ss, ds, xs) {
        Gs._TempBuffer[0] = ds.r, Gs._TempBuffer[1] = ds.g, Gs._TempBuffer[2] = ds.b, Gs._TempBuffer[3] = xs, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      _updateDirectColor4ForUniform(ss, ds) {
        Gs._TempBuffer[0] = ds.r, Gs._TempBuffer[1] = ds.g, Gs._TempBuffer[2] = ds.b, Gs._TempBuffer[3] = ds.a, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      _updateIntForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setInt(ss + xs, ds)
      }
      _updateIntForUniform(ss, ds) {
        Gs._TempBufferInt32View[0] = ds, this.updateUniform(ss, Gs._TempBuffer, 1)
      }
      _updateInt2ForEffect(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setInt2(ss + fs, ds, xs)
      }
      _updateInt2ForUniform(ss, ds, xs) {
        Gs._TempBufferInt32View[0] = ds, Gs._TempBufferInt32View[1] = xs, this.updateUniform(ss, Gs._TempBuffer, 2)
      }
      _updateInt3ForEffect(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setInt3(ss + Bs, ds, xs, fs)
      }
      _updateInt3ForUniform(ss, ds, xs, fs) {
        Gs._TempBufferInt32View[0] = ds, Gs._TempBufferInt32View[1] = xs, Gs._TempBufferInt32View[2] = fs, this.updateUniform(ss, Gs._TempBuffer, 3)
      }
      _updateInt4ForEffect(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setInt4(ss + Gs, ds, xs, fs, Bs)
      }
      _updateInt4ForUniform(ss, ds, xs, fs, Bs) {
        Gs._TempBufferInt32View[0] = ds, Gs._TempBufferInt32View[1] = xs, Gs._TempBufferInt32View[2] = fs, Gs._TempBufferInt32View[3] = Bs, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      _updateUIntForEffect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        this._currentEffect.setUInt(ss + xs, ds)
      }
      _updateUIntForUniform(ss, ds) {
        Gs._TempBufferUInt32View[0] = ds, this.updateUniform(ss, Gs._TempBuffer, 1)
      }
      _updateUInt2ForEffect(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this._currentEffect.setUInt2(ss + fs, ds, xs)
      }
      _updateUInt2ForUniform(ss, ds, xs) {
        Gs._TempBufferUInt32View[0] = ds, Gs._TempBufferUInt32View[1] = xs, this.updateUniform(ss, Gs._TempBuffer, 2)
      }
      _updateUInt3ForEffect(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        this._currentEffect.setUInt3(ss + Bs, ds, xs, fs)
      }
      _updateUInt3ForUniform(ss, ds, xs, fs) {
        Gs._TempBufferUInt32View[0] = ds, Gs._TempBufferUInt32View[1] = xs, Gs._TempBufferUInt32View[2] = fs, this.updateUniform(ss, Gs._TempBuffer, 3)
      }
      _updateUInt4ForEffect(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
        this._currentEffect.setUInt4(ss + Gs, ds, xs, fs, Bs)
      }
      _updateUInt4ForUniform(ss, ds, xs, fs, Bs) {
        Gs._TempBufferUInt32View[0] = ds, Gs._TempBufferUInt32View[1] = xs, Gs._TempBufferUInt32View[2] = fs, Gs._TempBufferUInt32View[3] = Bs, this.updateUniform(ss, Gs._TempBuffer, 4)
      }
      setTexture(ss, ds) {
        this._currentEffect.setTexture(ss, ds)
      }
      setTextureArray(ss, ds) {
        this._currentEffect.setTextureArray(ss, ds)
      }
      bindTexture(ss, ds) {
        this._currentEffect._bindTexture(ss, ds)
      }
      updateUniformDirectly(ss, ds) {
        this.updateUniform(ss, ds, ds.length), this.update()
      }
      bindToEffect(ss, ds) {
        this._currentEffect = ss, this._currentEffectName = ds
      }
      bindUniformBuffer() {
        !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
      }
      unbindEffect() {
        this._currentEffect = void 0, this._currentEffectName = void 0
      }
      setDataBuffer(ss) {
        if (!this._buffers) return this._buffer === ss;
        for (let ds = 0; ds < this._buffers.length; ++ds) {
          if (this._buffers[ds][0] === ss) return this._bufferIndex = ds, this._buffer = ss, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[ds][1] && (this._bufferData.set(this._buffers[ds][1]), this._dataGeneration++), this._valueCache = {}, this._currentFrameId = this._engine.frameId, !0
        }
        return !1
      }
      has(ss) {
        return void 0 !== this._uniformLocations[ss]
      }
      dispose() {
        if (this._noUBO) return;
        const ss = this._engine._uniformBuffers,
          ds = ss.indexOf(this);
        if (-1 !== ds && (ss[ds] = ss[ss.length - 1], ss.pop()), this._trackUBOsInFrame && this._buffers) {
          this._resetOwnerSlots();
          for (let ss = 0; ss < this._buffers.length; ++ss) {
            const ds = this._buffers[ss][0];
            this._engine._releaseBuffer(ds)
          }
          this._buffers = [], this._buffer = null, this._bufferIndex = -1
        } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
      }
    }
    Gs._MAX_UNIFORM_SIZE = 256, Gs._TempBuffer = new Float32Array(Gs._MAX_UNIFORM_SIZE), Gs._TempBufferInt32View = new Int32Array(Gs._TempBuffer.buffer), Gs._TempBufferUInt32View = new Uint32Array(Gs._TempBuffer.buffer)
  },
  43645: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(43648);
    class Bs extends fs.e {
      constructor(ss) {
        super(), this._buffer = ss
      }
      get underlyingResource() {
        return this._buffer
      }
    }
  },
  43727: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      g: () => Es
    });
    const fs = "__bjs_serializable__",
      Bs = new WeakMap;

    function Gs(ss, ds) {
      return Object.prototype.hasOwnProperty.call(ss, ds)
    }
    const Ys = function() {
      let ss = Symbol.metadata;
      return ss || (ss = Symbol("Symbol.metadata"), Object.defineProperty(Symbol, "metadata", {
        configurable: !0,
        writable: !0,
        value: ss
      })), ss
    }();

    function Xs(ss) {
      return "function" === typeof ss ? ss : ss?.constructor
    }

    function rs(ss) {
      if (!ss) throw new Error(`Decorator metadata is unavailable; the Symbol.metadata (${String(Ys)}) polyfill must run before decorated classes are evaluated.`);
      return Gs(ss, fs) || (ss[fs] = {}), ss[fs]
    }

    function Es(ss) {
      const ds = Xs(ss),
        xs = ds ? ds[Ys] : void 0;
      if (!xs) return {};
      const rs = Bs.get(xs);
      if (rs) return rs;
      const Es = {},
        qs = [];
      let Ns = xs;
      for (; Ns;) qs.push(Ns), Ns = Object.getPrototypeOf(Ns);
      for (const Bs of qs)
        if (Gs(Bs, fs)) {
          const ss = Bs[fs];
          for (const ds in ss) Es[ds] = ss[ds]
        } return Bs.set(xs, Es), Es
    }
  },
  43723: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Xs,
      E: () => qs,
      H: () => Ns,
      I: () => Ys,
      d: () => ps,
      e: () => Gs,
      h: () => Os,
      l: () => ws,
      p: () => rs,
      q: () => Ls,
      s: () => Es,
      t: () => Fs,
      u: () => Ks,
      y: () => Vs
    });
    var fs = xs(43727);

    function Bs(ss, ds) {
      return (xs, Bs) => {
        if (!Bs.metadata) return;
        const Gs = String(Bs.name),
          Ys = (0, fs.e)(Bs.metadata);
        Ys[Gs] || (Ys[Gs] = {
          type: ss,
          sourceName: ds
        })
      }
    }

    function Gs(ss) {
      return function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return (xs, fs) => {
          const Bs = ds || "_" + String(fs.name);
          return {
            init(ss) {
              return void 0 === ss && Bs in this || (this[Bs] = ss), ss
            },
            get() {
              return this[Bs]
            },
            set(ds) {
              "function" === typeof this[Bs]?.equals && this[Bs].equals(ds) || this[Bs] !== ds && (this[Bs] = ds, this[ss]())
            }
          }
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ys(ss) {
      return Bs(0, ss)
    }

    function Xs(ss) {
      return Bs(1, ss)
    }

    function rs(ss) {
      return Bs(2, ss)
    }

    function Es(ss) {
      return Bs(3, ss)
    }

    function qs(ss) {
      return Bs(4, ss)
    }

    function Ns(ss) {
      return Bs(5, ss)
    }

    function Ks(ss) {
      return Bs(6, ss)
    }

    function ws(ss) {
      return Bs(7, ss)
    }

    function Ls(ss) {
      return Bs(8, ss)
    }

    function Vs(ss) {
      return Bs(10, ss)
    }

    function Fs(ss) {
      return Bs(12, ss)
    }

    function is(ss, ds, xs) {
      const fs = String(ds.name);
      let Bs = null;
      const Gs = function() {
        if (null === Bs) {
          Bs = ss, "undefined" !== typeof _native && _native[fs] && (Bs = xs(_native[fs], ss));
          const Ys = this && (ds.static ? this : Object.getPrototypeOf(this));
          Ys?.[fs] === Gs && (Ys[fs] = Bs)
        }
        for (var Ys = arguments.length, Xs = new Array(Ys), rs = 0; rs < Ys; rs++) Xs[rs] = arguments[rs];
        return Bs.apply(this, Xs)
      };
      return Gs
    }

    function Os(ss, ds) {
      return is(ss, ds, (ss => ss))
    }

    function ps(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return (xs, fs) => {
        const Bs = ds || "_" + String(fs.name);
        return {
          get() {
            return this[Bs]?.value
          },
          set(ds) {
            "function" === typeof this[Bs]?.value?.equals && this[Bs].value.equals(ds) || this[Bs].value !== ds && (this[Bs].value = ds, this[ss]())
          }
        }
      }
    }
    Os.filter = function(ss) {
      return (ds, xs) => is(ds, xs, ((ds, xs) => function() {
        for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
        return ss(...Bs) ? ds(...Bs) : xs.apply(this, Bs)
      }))
    }
  },
  43740: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(43610),
      Bs = xs(43748),
      Gs = xs(40390),
      Ys = xs(40273),
      Xs = xs(43727);
    const rs = function(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Gs = ss();
      Bs.c && Bs.c.HasTags(ds) && Bs.c.AddTagsTo(Gs, Bs.c.GetTags(ds, !0));
      const Ys = (0, Xs.g)(Gs),
        rs = {};
      for (const Bs in Ys) {
        const ss = Ys[Bs],
          Xs = ds[Bs],
          qs = ss.type;
        if (void 0 !== Xs && null !== Xs && ("uniqueId" !== Bs || Es.AllowLoadingUniqueId)) switch (qs) {
          case 0:
          case 6:
          case 9:
          case 11:
            "function" === typeof Xs.slice ? Gs[Bs] = Xs.slice() : Gs[Bs] = Xs;
            break;
          case 1:
            fs.cloneTexturesOnlyOnce && rs[Xs.uniqueId] ? Gs[Bs] = rs[Xs.uniqueId] : (Gs[Bs] = xs || Xs.isRenderTarget ? Xs : Xs.clone(), rs[Xs.uniqueId] = Gs[Bs]);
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
            Gs[Bs] = xs ? Xs : Xs.clone()
        }
      }
      return Gs
    };
    class Es {
      static AppendSerializedAnimations(ss, ds) {
        if (ss.animations) {
          ds.animations = [];
          for (let xs = 0; xs < ss.animations.length; xs++) {
            const fs = ss.animations[xs];
            ds.animations.push(fs.serialize())
          }
        }
      }
      static Serialize(ss, ds) {
        ds || (ds = {}), Bs.c && (ds.tags = Bs.c.GetTags(ss));
        const xs = (0, Xs.g)(ss);
        for (const fs in xs) {
          const Bs = xs[fs],
            Gs = Bs.sourceName || fs,
            Ys = Bs.type,
            Xs = ss[fs];
          if (void 0 !== Xs && null !== Xs && ("uniqueId" !== fs || Es.AllowLoadingUniqueId)) switch (Ys) {
            case 0:
              Array.isArray(Xs) ? ds[Gs] = Xs.slice() : ds[Gs] = Xs;
              break;
            case 1:
            case 3:
            case 7:
            case 9:
              ds[Gs] = Xs.serialize();
              break;
            case 2:
            case 4:
            case 5:
            case 8:
            case 10:
            case 12:
            case 13:
              ds[Gs] = Xs.cGs();
              break;
            case 6:
            case 11:
              ds[Gs] = Xs.id
          }
        }
        return ds
      }
      static ParseProperties(ss, ds, xs, fs) {
        fs || (fs = "");
        const Bs = (0, Xs.g)(ds);
        for (const Xs in Bs) {
          const rs = Bs[Xs],
            qs = ss[rs.sourceName || Xs],
            Ns = rs.type;
          if (void 0 !== qs && null !== qs && ("uniqueId" !== Xs || Es.AllowLoadingUniqueId)) {
            const ss = ds;
            switch (Ns) {
              case 0:
                ss[Xs] = qs;
                break;
              case 1:
                xs && (ss[Xs] = Es._TextureParser(qs, xs, fs));
                break;
              case 2:
                ss[Xs] = Gs.c.FromArray(qs);
                break;
              case 3:
                ss[Xs] = Es._FresnelParametersParser(qs);
                break;
              case 4:
                ss[Xs] = Ys.m.FromArray(qs);
                break;
              case 5:
                ss[Xs] = Ys.o.FromArray(qs);
                break;
              case 6:
                xs && (ss[Xs] = xs.getLastMeshById(qs));
                break;
              case 7:
                ss[Xs] = Es._ColorCurvesParser(qs);
                break;
              case 8:
                ss[Xs] = Gs.d.FromArray(qs);
                break;
              case 9:
                ss[Xs] = Es._ImageProcessingConfigurationParser(qs);
                break;
              case 10:
                ss[Xs] = Ys.f.FromArray(qs);
                break;
              case 11:
                xs && (ss[Xs] = xs.getCameraById(qs));
                break;
              case 12:
                ss[Xs] = Ys.d.FromArray(qs);
                break;
              case 13:
                ss[Xs] = Ys.p.FromArray(qs)
            }
          }
        }
      }
      static Parse(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Gs = ss();
        return Bs.c && Bs.c.AddTagsTo(Gs, ds.tags), Es.ParseProperties(ds, Gs, xs, fs), Gs
      }
      static Clone(ss, ds) {
        return rs(ss, ds, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
      }
      static Instanciate(ss, ds) {
        return rs(ss, ds, !0)
      }
    }
    Es.AllowLoadingUniqueId = !1, Es._ImageProcessingConfigurationParser = ss => {
      throw (0, fs.h)("ImageProcessingConfiguration")
    }, Es._FresnelParametersParser = ss => {
      throw (0, fs.h)("FresnelParameters")
    }, Es._ColorCurvesParser = ss => {
      throw (0, fs.h)("ColorCurves")
    }, Es._TextureParser = (ss, ds, xs) => {
      throw (0, fs.h)("Texture")
    }
  },
  43671: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(43625);
    class Bs {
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
        this._totalValueCount++, this._current = 0, this._hasCurrentValue = Bs.Enabled, this._lastSecValueCount++
      }
      addCount(ss, ds) {
        Bs.Enabled && (this._current += ss, this._hasCurrentValue = !0, ds && this._fetchResult())
      }
      beginMonitoring() {
        Bs.Enabled && (this._startMonitoringTime = fs.c.Now)
      }
      endMonitoring() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (!Bs.Enabled) return;
        ss && this.fetchNewFrame();
        const ds = fs.c.Now;
        this._current = ds - this._startMonitoringTime, this._hasCurrentValue = !0, ss && this._fetchResult()
      }
      TE() {
        this._fetchResult()
      }
      _fetchResult() {
        if (!this._hasCurrentValue) return;
        this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult = !0), this._average = this._totalAccumulated / this._totalValueCount;
        const ss = fs.c.Now;
        ss - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = ss, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
      }
    }
    Bs.Enabled = !0
  },
  43834: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      c: () => fs
    });
    class fs {
      constructor(ss) {
        this.length = 0, this.data = new Array(ss), this._id = fs._GlobalId++
      }
      push(ss) {
        this.data[this.length++] = ss, this.length > this.data.length && (this.data.length *= 2)
      }
      forEach(ss) {
        for (let ds = 0; ds < this.length; ds++) ss(this.data[ds])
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
          for (let ds = 0; ds < ss.length; ds++) this.data[this.length++] = (ss.data || ss)[ds]
        }
      }
      indexOf(ss) {
        const ds = this.data.indexOf(ss);
        return ds >= this.length ? -1 : ds
      }
      contains(ss) {
        return -1 !== this.indexOf(ss)
      }
    }
    fs._GlobalId = 0;
    class Bs extends fs {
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
          for (let ds = 0; ds < ss.length; ds++) {
            const xs = (ss.data || ss)[ds];
            this.pushNoDuplicate(xs)
          }
        }
      }
    }
  },
  43748: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    class fs {
      static Eval(ss, ds) {
        return "true" === (ss = ss.match(/\([^()]*\)/g) ? ss.replace(/\([^()]*\)/g, (ss => (ss = ss.slice(1, ss.length - 1), fs._HandleParenthesisContent(ss, ds)))) : fs._HandleParenthesisContent(ss, ds)) || "false" !== ss && fs.Eval(ss, ds)
      }
      static _HandleParenthesisContent(ss, ds) {
        let xs;
        ds = ds || (ss => "true" === ss);
        const Bs = ss.split("||");
        for (const Gs in Bs)
          if (Object.prototype.hasOwnProperty.call(Bs, Gs)) {
            let ss = fs._SimplifyNegation(Bs[Gs].trim());
            const Ys = ss.split("&&");
            if (Ys.length > 1)
              for (let Bs = 0; Bs < Ys.length; ++Bs) {
                const Gs = fs._SimplifyNegation(Ys[Bs].trim());
                if (xs = "true" !== Gs && "false" !== Gs ? "!" === Gs[0] ? !ds(Gs.substring(1)) : ds(Gs) : "true" === Gs, !xs) {
                  ss = "false";
                  break
                }
              }
            if (xs || "true" === ss) {
              xs = !0;
              break
            }
            xs = "true" !== ss && "false" !== ss ? "!" === ss[0] ? !ds(ss.substring(1)) : ds(ss) : "true" === ss
          } return xs ? "true" : "false"
      }
      static _SimplifyNegation(ss) {
        return "!true" === (ss = (ss = ss.replace(/^[\s!]+/, (ss => (ss = ss.replace(/[\s]/g, (() => ""))).length % 2 ? "!" : ""))).trim()) ? ss = "false" : "!false" === ss && (ss = "true"), ss
      }
    }
    class Bs {
      static EnableFor(ss) {
        ss._tags = ss._tags || {}, ss.hasTags = () => Bs.HasTags(ss), ss.addTags = ds => Bs.AddTagsTo(ss, ds), ss.removeTags = ds => Bs.RemoveTagsFrom(ss, ds), ss.matchesTagsQuery = ds => Bs.MatchesQuery(ss, ds)
      }
      static DisableFor(ss) {
        delete ss._tags, delete ss.hasTags, delete ss.addTags, delete ss.removeTags, delete ss.matchesTagsQuery
      }
      static HasTags(ss) {
        if (!ss._tags) return !1;
        const ds = ss._tags;
        for (const xs in ds)
          if (Object.prototype.hasOwnProperty.call(ds, xs)) return !0;
        return !1
      }
      static GetTags(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss._tags) return null;
        if (ds) {
          const ds = [];
          for (const xs in ss._tags) Object.prototype.hasOwnProperty.call(ss._tags, xs) && !0 === ss._tags[xs] && ds.push(xs);
          return ds.join(" ")
        }
        return ss._tags
      }
      static AddTagsTo(ss, ds) {
        if (!ds) return;
        if ("string" !== typeof ds) return;
        const xs = ds.split(" ");
        for (const fs of xs) Bs._AddTagTo(ss, fs)
      }
      static _AddTagTo(ss, ds) {
        "" !== (ds = ds.trim()) && "true" !== ds && "false" !== ds && (ds.match(/[\s]/) || ds.match(/^([!]|([|]|[&]){2})/) || (Bs.EnableFor(ss), ss._tags[ds] = !0))
      }
      static RemoveTagsFrom(ss, ds) {
        if (!Bs.HasTags(ss)) return;
        const xs = ds.split(" ");
        for (const fs in xs) Bs._RemoveTagFrom(ss, xs[fs])
      }
      static _RemoveTagFrom(ss, ds) {
        delete ss._tags[ds]
      }
      static MatchesQuery(ss, ds) {
        return void 0 === ds || ("" === ds ? Bs.HasTags(ss) : fs.Eval(ds, (ds => Bs.HasTags(ss) && ss._tags[ds])))
      }
    }
  },
  43875: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(43867),
      Bs = xs(40298);
    class Gs {
      constructor(ss) {
        this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new Bs.c, this._scene = ss
      }
      _prepareBuffers() {
        if (this._vertexBuffers[fs.l.PositionKind]) return;
        const ss = [];
        ss.push(1, 1), ss.push(-1, 1), ss.push(-1, -1), ss.push(1, -1), this._vertexBuffers[fs.l.PositionKind] = new fs.l(this._scene.IK(), ss, fs.l.PositionKind, !1, !1, 2), this._buildIndexBuffer()
      }
      _buildIndexBuffer() {
        const ss = [];
        ss.push(0), ss.push(1), ss.push(2), ss.push(0), ss.push(2), ss.push(3), this._indexBuffer = this._scene.IK().createIndexBuffer(ss)
      }
      _getActivePostProcesses(ss) {
        const ds = this._activePostProcesses;
        ds.length = 0;
        for (let xs = 0; xs < ss.length; xs++) {
          const fs = ss[xs];
          fs && ds.push(fs)
        }
        return ds
      }
      _rebuild() {
        const ss = this._vertexBuffers[fs.l.PositionKind];
        ss && (ss._rebuild(), this._buildIndexBuffer())
      }
      _prepareFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = this._scene.activeCamera;
        return !!xs && (ds = ds || this._getActivePostProcesses(xs._postProcesses), !(!ds || 0 === ds.length || !this._scene.postProcessesEnabled) && (ds[0].activate(xs, ss, null !== ds && void 0 !== ds), !0))
      }
      directRender(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ss.length;
        const Xs = this._scene.IK();
        for (let rs = 0; rs < Ys; rs++) {
          rs < ss.length - 1 ? ss[rs + 1].activate(this._scene.activeCamera || this._scene, ds?.texture) : (ds ? Xs.bindFramebuffer(ds, fs, void 0, void 0, xs, Bs) : Gs || Xs.restoreDefaultFramebuffer(), Xs._debugInsertMarker?.(`post process ${ss[rs].name} output`));
          const Ys = ss[rs],
            Es = Ys.apply();
          Es && (Ys.onBeforeRenderObservable.notifyObservers(Es), this._prepareBuffers(), Xs.bindBuffers(this._vertexBuffers, this._indexBuffer, Es), Xs.drawElementsType(0, 0, 6), Ys.onAfterRenderObservable.notifyObservers(Es))
        }
        Xs.setDepthBuffer(!0), Xs.setDepthWrite(!0)
      }
      _finalizeFrame(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Gs = this._scene.activeCamera;
        if (!Gs) return;
        if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (fs = fs || this._getActivePostProcesses(Gs._postProcesses)).length || !this._scene.postProcessesEnabled) return;
        const Ys = this._scene.IK();
        for (let Xs = 0, rs = fs.length; Xs < rs; Xs++) {
          const Es = fs[Xs];
          if (Xs < rs - 1 ? Es._outputTexture = fs[Xs + 1].activate(Gs, ds?.texture) : (ds ? (Ys.bindFramebuffer(ds, xs, void 0, void 0, Bs), Es._outputTexture = ds) : (Ys.restoreDefaultFramebuffer(), Es._outputTexture = null), Ys._debugInsertMarker?.(`post process ${fs[Xs].name} output`)), ss) break;
          const qs = Es.apply();
          qs && (Es.onBeforeRenderObservable.notifyObservers(qs), this._prepareBuffers(), Ys.bindBuffers(this._vertexBuffers, this._indexBuffer, qs), Ys.drawElementsType(0, 0, 6), Es.onAfterRenderObservable.notifyObservers(qs))
        }
        Ys.setDepthBuffer(!0), Ys.setDepthWrite(!0), Ys.setAlphaMode(0)
      }
      dispose() {
        const ss = this._vertexBuffers[fs.l.PositionKind];
        ss && (ss.dispose(), this._vertexBuffers[fs.l.PositionKind] = null), this._indexBuffer && (this._scene.IK()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
      }
    }
  },
  43888: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(43834),
      Bs = xs(40273);
    const Gs = [],
      Ys = [];
    let Xs = !1;

    function rs(ss, ds) {
      for (; ss.length < ds;) ss.push(void 0)
    }
    class Es {
      set opaqueSortCompareFn(ss) {
        this._opaqueSortCompareFn = ss || Es.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
      }
      set alphaTestSortCompareFn(ss) {
        this._alphaTestSortCompareFn = ss || Es.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
      }
      set transparentSortCompareFn(ss) {
        this._transparentSortCompareFn = ss || Es.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
      }
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        this.index = ss, this._opaqueSubMeshes = new fs.c(256), this._transparentSubMeshes = new fs.c(256), this._alphaTestSubMeshes = new fs.c(256), this._depthOnlySubMeshes = new fs.c(256), this._particleSystems = new fs.c(256), this._spriteManagers = new fs.c(256), this._empty = !0, this._edgesRenderers = new fs.b(16), this.disableDepthPrePass = !1, this._scene = ds, this.opaqueSortCompareFn = xs, this.alphaTestSortCompareFn = Bs, this.transparentSortCompareFn = Gs
      }
      render(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Xs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          rs = arguments.length > 8 ? arguments[8] : void 0;
        if (ss) return void ss(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
        const Es = this._scene.IK();
        Bs && 0 !== this._depthOnlySubMeshes.length && (Es.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), Es.setColorWrite(!0)), Gs && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), Ys && 0 !== this._alphaTestSubMeshes.length && this._renderAlphaTest(this._alphaTestSubMeshes);
        const qs = Es.getStencilBuffer();
        if (Es.setStencilBuffer(!1), ds && this._renderSprites(), xs && this._renderParticles(fs), this.onBeforeTransparentRendering && this.onBeforeTransparentRendering(), Xs && (rs || 0 !== this._transparentSubMeshes.length || this._scene.useOrderIndependentTransparency)) {
          if (Es.setStencilBuffer(qs), rs) rs(this._transparentSubMeshes, this);
          else if (this._scene.useOrderIndependentTransparency) {
            const ss = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
            ss.length && this._renderTransparent(ss)
          } else this._renderTransparent(this._transparentSubMeshes);
          Es.setAlphaMode(0)
        }
        if (Es.setStencilBuffer(!1), Gs && this._edgesRenderers.length) {
          for (let ss = 0; ss < this._edgesRenderers.length; ss++) this._edgesRenderers.data[ss].render();
          Es.setAlphaMode(0)
        }
        Es.setStencilBuffer(qs)
      }
      _renderOpaqueSorted(ss) {
        Es._RenderSorted(ss, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderAlphaTestSorted(ss) {
        Es._RenderSorted(ss, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
      }
      _renderTransparentSorted(ss) {
        Es._RenderSorted(ss, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
      }
      static _RenderSorted(ss, ds, xs, fs, Gs) {
        let qs, Ns = 0;
        const Ks = xs ? xs.globalPosition : Es._ZeroVector;
        if (fs && ds !== Es.PainterSortCompare)
          for (; Ns < ss.length; Ns++) qs = ss.data[Ns], qs._alphaIndex = qs.getMesh().alphaIndex, qs._distanceToCamera = Bs.o.Distance(qs.A_().Irs.centerWorld, Ks);
        const ws = ss.length;
        let Ls = ss.data;
        const Vs = ws !== Ls.length && !Xs;
        if (Vs) {
          for (Xs = !0, rs(Ys, ws), Ns = 0; Ns < ws; Ns++) Ys[Ns] = Ls[Ns];
          Ls = Ys
        } else ws !== Ls.length && (Ls = Ls.slice(0, ws));
        try {
          ds && Es._StableSort(Ls, ws, ds), Es._DrawSorted(Ls, ws, fs, Gs)
        } finally {
          Vs && (Ys.fill(void 0, 0, ws), Xs = !1)
        }
      }
      static _DrawSorted(ss, ds, xs, fs) {
        let Bs;
        const Gs = ss[0].getMesh().x_();
        for (let Ys = 0; Ys < ds; Ys++) {
          if (Bs = ss[Ys], Gs._activeMeshesFrozenButKeepClipping && !Bs.isInFrustum(Gs._frustumPlanes)) continue;
          let ds = !1;
          if (xs) {
            const ss = Bs.MK();
            if (ss && ss.needDepthPrePass && !fs) {
              ds = !0;
              const xs = ss.x_().IK();
              xs.setColorWrite(!1), xs.setAlphaMode(0), Bs.render(!1), xs.setColorWrite(!0)
            }
          }
          const Xs = Bs._renderingMesh;
          !ds && Xs._renderRunFollower(Bs, xs) || Bs.render(xs)
        }
      }
      static _StableSort(ss, ds, xs) {
        for (let fs = 0; fs < ds; fs += 16) {
          const Bs = Math.min(fs + 16, ds);
          for (let ds = fs + 1; ds < Bs; ds++) {
            const Bs = ss[ds];
            let Gs = fs,
              Ys = ds;
            for (; Gs < Ys;) {
              const ds = Gs + Ys >>> 1;
              xs(Bs, ss[ds]) < 0 ? Ys = ds : Gs = ds + 1
            }
            for (let xs = ds; xs > Gs; xs--) ss[xs] = ss[xs - 1];
            ss[Gs] = Bs
          }
        }
        if (!(ds <= 16)) {
          rs(Gs, ds);
          try {
            let fs = ss,
              Bs = Gs;
            for (let ss = 16; ss < ds; ss *= 2) {
              for (let Ys = 0; Ys < ds; Ys += 2 * ss) {
                const Gs = Math.min(Ys + ss, ds),
                  Xs = Math.min(Ys + 2 * ss, ds);
                let rs = Ys,
                  Es = Gs,
                  qs = Ys;
                if (Gs < Xs && xs(fs[Gs], fs[Gs - 1]) < 0)
                  for (; rs < Gs && Es < Xs;) Bs[qs++] = xs(fs[Es], fs[rs]) < 0 ? fs[Es++] : fs[rs++];
                for (; rs < Gs;) Bs[qs++] = fs[rs++];
                for (; Es < Xs;) Bs[qs++] = fs[Es++]
              }
              const Gs = Bs;
              Bs = fs, fs = Gs
            }
            if (fs !== ss)
              for (let xs = 0; xs < ds; xs++) ss[xs] = fs[xs]
          } finally {
            Gs.fill(void 0, 0, ds)
          }
        }
      }
      static defaultTransparentSortCompare(ss, ds) {
        return ss._alphaIndex > ds._alphaIndex ? 1 : ss._alphaIndex < ds._alphaIndex ? -1 : Es.backToFrontSortCompare(ss, ds)
      }
      static backToFrontSortCompare(ss, ds) {
        return ss._distanceToCamera < ds._distanceToCamera ? 1 : ss._distanceToCamera > ds._distanceToCamera ? -1 : 0
      }
      static frontToBackSortCompare(ss, ds) {
        return ss._distanceToCamera < ds._distanceToCamera ? -1 : ss._distanceToCamera > ds._distanceToCamera ? 1 : 0
      }
      static PainterSortCompare(ss, ds) {
        const xs = ss.getMesh(),
          fs = ds.getMesh();
        return xs.material && fs.material ? xs.material.uniqueId - fs.material.uniqueId : xs.uniqueId - fs.uniqueId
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
      dispatch(ss, ds, xs) {
        void 0 === ds && (ds = ss.getMesh()), void 0 === xs && (xs = ss.MK()), null !== xs && void 0 !== xs && (xs.needAlphaBlendingForMesh(ds) ? this._transparentSubMeshes.push(ss) : xs.needAlphaTestingForMesh(ds) ? (xs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._alphaTestSubMeshes.push(ss)) : (xs.needDepthPrePass && !this.disableDepthPrePass && this._depthOnlySubMeshes.push(ss), this._opaqueSubMeshes.push(ss)), ds._renderingGroup = this, ds._edgesRenderer && ds.isEnabled() && ds.isVisible && ds._edgesRenderer.isEnabled && this._edgesRenderers.pushNoDuplicate(ds._edgesRenderer), this._empty = !1)
      }
      dispatchSprites(ss) {
        this._spriteManagers.push(ss), this._empty = !1
      }
      dispatchParticles(ss) {
        this._particleSystems.push(ss), this._empty = !1
      }
      _renderParticles(ss) {
        if (0 === this._particleSystems.length) return;
        const ds = this._scene.activeCamera;
        this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
        for (let xs = 0; xs < this._particleSystems.length; xs++) {
          const fs = this._particleSystems.data[xs];
          if (0 === (ds && ds.layerMask & fs.layerMask)) continue;
          const Bs = fs.emitter;
          Bs.position && ss && -1 === ss.indexOf(Bs) || this._scene._activeParticles.addCount(fs.render(), !1)
        }
        this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
      }
      _renderSprites() {
        if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
        const ss = this._scene.activeCamera;
        this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
        for (let ds = 0; ds < this._spriteManagers.length; ds++) {
          const xs = this._spriteManagers.data[ds];
          0 !== (ss && ss.layerMask & xs.layerMask) && xs.render()
        }
        this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
      }
    }
    Es._ZeroVector = Bs.o.Zero()
  },
  43886: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(43888);
    class Bs {}
    class Gs {
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(ss) {
        this._disableDepthPrePass = ss;
        for (const ds of this._renderingGroups) ds.disableDepthPrePass = ss
      }
      get maintainStateBetweenFrames() {
        return this._maintainStateBetweenFrames
      }
      set maintainStateBetweenFrames(ss) {
        ss !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = ss, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
      }
      restoreDispachedFlags() {
        for (const ss of this._scene.meshes)
          if (ss.KU)
            for (const ds of ss.KU) ds._wasDispatched = !1;
        if (this._scene.spriteManagers)
          for (const ss of this._scene.spriteManagers) ss._wasDispatched = !1;
        for (const ss of this._scene.pU) ss._wasDispatched = !1
      }
      constructor(ss) {
        this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderingGroupInfo = new Bs, this._maintainStateBetweenFrames = !1, this._scene = ss;
        for (let ds = Gs.MIN_RENDERINGGROUPS; ds < Gs.MAX_RENDERINGGROUPS; ds++) this._autoClearDepthStencil[ds] = {
          autoClear: !0,
          depth: !0,
          stencil: !0
        }
      }
      get renderingGroups() {
        return this._renderingGroups
      }
      getRenderingGroup(ss) {
        const ds = ss || 0;
        return this._prepareRenderingGroup(ds), this._renderingGroups[ds]
      }
      _clearDepthStencilBuffer() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._depthStencilBufferAlreadyCleaned || (this._scene.IK().clear(null, !1, ss, ds), this._depthStencilBufferAlreadyCleaned = !0)
      }
      render(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Xs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          rs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Es = arguments.length > 8 ? arguments[8] : void 0,
          qs = arguments.length > 9 ? arguments[9] : void 0;
        const Ns = this._renderingGroupInfo;
        Ns.Dw = this._scene, Ns.camera = this._scene.activeCamera, Ns.renderingManager = this;
        const Ks = qs ?? this._scene.spriteManagers;
        if (Ks && fs)
          for (let Gs = 0; Gs < Ks.length; Gs++) {
            const ss = Ks[Gs];
            this.dispatchSprites(ss)
          }
        for (let ws = Gs.MIN_RENDERINGGROUPS; ws < Gs.MAX_RENDERINGGROUPS; ws++) {
          this._depthStencilBufferAlreadyCleaned = ws === Gs.MIN_RENDERINGGROUPS;
          const qs = this._renderingGroups[ws];
          if (!qs || qs._empty) continue;
          const Ks = 1 << ws;
          if (Ns.renderingGroupId = ws, this._scene.onBeforeRenderingGroupObservable.notifyObservers(Ns, Ks), Gs.AUTOCLEAR) {
            const ss = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(ws) : this._autoClearDepthStencil[ws];
            ss && ss.autoClear && this._clearDepthStencilBuffer(ss.depth, ss.stencil)
          }
          for (let ss = 0, ds = this._scene._beforeRenderingGroupDrawStage; ss < ds.length; ss++) {
            ds[ss].action(ws)
          }
          qs.render(ss, fs, xs, ds, Bs, Ys, Xs, rs, Es);
          for (let ss = 0, ds = this._scene._afterRenderingGroupDrawStage; ss < ds.length; ss++) {
            ds[ss].action(ws)
          }
          this._scene.onAfterRenderingGroupObservable.notifyObservers(Ns, Ks)
        }
      }
      reset() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Gs.MIN_RENDERINGGROUPS; ss < Gs.MAX_RENDERINGGROUPS; ss++) {
            const ds = this._renderingGroups[ss];
            ds && ds.prepare()
          }
      }
      resetSprites() {
        if (!this.maintainStateBetweenFrames)
          for (let ss = Gs.MIN_RENDERINGGROUPS; ss < Gs.MAX_RENDERINGGROUPS; ss++) {
            const ds = this._renderingGroups[ss];
            ds && ds.prepareSprites()
          }
      }
      dispose() {
        this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
      }
      freeRenderingGroups() {
        for (let ss = Gs.MIN_RENDERINGGROUPS; ss < Gs.MAX_RENDERINGGROUPS; ss++) {
          const ds = this._renderingGroups[ss];
          ds && ds.dispose()
        }
      }
      _prepareRenderingGroup(ss) {
        void 0 === this._renderingGroups[ss] && (this._renderingGroups[ss] = new fs.d(ss, this._scene, this._customOpaqueSortCompareFn[ss], this._customAlphaTestSortCompareFn[ss], this._customTransparentSortCompareFn[ss]), this._renderingGroups[ss].disableDepthPrePass = this._disableDepthPrePass)
      }
      dispatchSprites(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchSprites(ss))
      }
      dispatchParticles(ss) {
        this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ss.renderingGroupId).dispatchParticles(ss))
      }
      dispatch(ss, ds, xs) {
        void 0 === ds && (ds = ss.getMesh()), this.maintainStateBetweenFrames && ss._wasDispatched || (ss._wasDispatched = !0, this.getRenderingGroup(ds.renderingGroupId).dispatch(ss, ds, xs))
      }
      setRenderingOrder(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        if (this._customOpaqueSortCompareFn[ss] = ds, this._customAlphaTestSortCompareFn[ss] = xs, this._customTransparentSortCompareFn[ss] = fs, this._renderingGroups[ss]) {
          const ds = this._renderingGroups[ss];
          ds.opaqueSortCompareFn = this._customOpaqueSortCompareFn[ss], ds.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[ss], ds.transparentSortCompareFn = this._customTransparentSortCompareFn[ss]
        }
      }
      setRenderingAutoClearDepthStencil(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._autoClearDepthStencil[ss] = {
          autoClear: ds,
          depth: xs,
          stencil: fs
        }
      }
      getAutoClearDepthStencilSetup(ss) {
        return this._autoClearDepthStencil[ss]
      }
    }
    Gs.MAX_RENDERINGGROUPS = 4, Gs.MIN_RENDERINGGROUPS = 0, Gs.AUTOCLEAR = !0
  },
  43629: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._alphaBlend[ds] !== ss && (ss ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[ds] = ss, this._isAlphaBlendDirty = !0)
      }
      setAlphaBlendConstants(ss, ds, xs, fs) {
        this._blendConstants[0] === ss && this._blendConstants[1] === ds && this._blendConstants[2] === xs && this._blendConstants[3] === fs || (this._blendConstants[0] = ss, this._blendConstants[1] = ds, this._blendConstants[2] = xs, this._blendConstants[3] = fs, this._isBlendConstantsDirty = !0)
      }
      setAlphaBlendFunctionParameters(ss, ds, xs, fs) {
        const Bs = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
        this._blendFunctionParameters[Bs + 0] === ss && this._blendFunctionParameters[Bs + 1] === ds && this._blendFunctionParameters[Bs + 2] === xs && this._blendFunctionParameters[Bs + 3] === fs || (this._blendFunctionParameters[Bs + 0] = ss, this._blendFunctionParameters[Bs + 1] = ds, this._blendFunctionParameters[Bs + 2] = xs, this._blendFunctionParameters[Bs + 3] = fs, this._isBlendFunctionParametersDirty = !0)
      }
      setAlphaEquationParameters(ss, ds) {
        const xs = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
        this._blendEquationParameters[xs + 0] === ss && this._blendEquationParameters[xs + 1] === ds || (this._blendEquationParameters[xs + 0] = ss, this._blendEquationParameters[xs + 1] = ds, this._isBlendEquationParametersDirty = !0)
      }
      reset() {
        this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this._isAlphaBlendDirty = !0, this._isBlendFunctionParametersDirty = !1, this._isBlendEquationParametersDirty = !1, this._isBlendConstantsDirty = !1, this._blendDisabledTargetsMask = 0, this._numTargets = 1
      }
      apply(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._numTargets !== ds && (this._numTargets = ds, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== xs && (this._blendDisabledTargetsMask = xs, this._isAlphaBlendDirty = !0), !this.isDirty) return;
        if (this._isBlendConstantsDirty && (ss.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === ds || !this._supportBlendParametersPerTarget) {
          if (this._isAlphaBlendDirty) {
            if (ds > 1 && 0 !== xs && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
            this._alphaBlend[0] && 0 === (1 & xs) ? ss.enable(ss.BLEND) : ss.disable(ss.BLEND), this._isAlphaBlendDirty = !1
          }
          return this._isBlendFunctionParametersDirty && (ss.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEquationParametersDirty && (ss.blendEquationSeparate(this._blendEquationParameters[0], this._blendEquationParameters[1]), this._isBlendEquationParametersDirty = !1))
        }
        const fs = ss;
        if (this._isAlphaBlendDirty) {
          for (let Bs = 0; Bs < ds; Bs++) {
            const ds = Bs < this._numTargetEnabled ? Bs : 0;
            this._alphaBlend[ds] && 0 === (xs & 1 << Bs) ? fs.enableIndexed(ss.BLEND, Bs) : fs.disableIndexed(ss.BLEND, Bs)
          }
          this._isAlphaBlendDirty = !1
        }
        if (this._isBlendFunctionParametersDirty) {
          for (let ss = 0; ss < ds; ss++) {
            const ds = ss < this._numTargetEnabled ? 4 * ss : 0;
            fs.blendFuncSeparateIndexed(ss, this._blendFunctionParameters[ds + 0], this._blendFunctionParameters[ds + 1], this._blendFunctionParameters[ds + 2], this._blendFunctionParameters[ds + 3])
          }
          this._isBlendFunctionParametersDirty = !1
        }
        if (this._isBlendEquationParametersDirty) {
          for (let ss = 0; ss < ds; ss++) {
            const ds = ss < this._numTargetEnabled ? 2 * ss : 0;
            fs.blendEquationSeparateIndexed(ss, this._blendEquationParameters[ds + 0], this._blendEquationParameters[ds + 1])
          }
          this._isBlendEquationParametersDirty = !1
        }
      }
      setAlphaMode(ss, ds) {
        let xs = 32774;
        switch (ss) {
          case 0:
            break;
          case 7:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 1, ds);
            break;
          case 8:
          case 14:
            this.setAlphaBlendFunctionParameters(1, 771, 1, 771, ds);
            break;
          case 2:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 1, ds);
            break;
          case 6:
            this.setAlphaBlendFunctionParameters(1, 1, 0, 1, ds);
            break;
          case 1:
            this.setAlphaBlendFunctionParameters(770, 1, 0, 1, ds);
            break;
          case 3:
            this.setAlphaBlendFunctionParameters(0, 769, 1, 1, ds);
            break;
          case 4:
            this.setAlphaBlendFunctionParameters(774, 0, 1, 1, ds);
            break;
          case 5:
            this.setAlphaBlendFunctionParameters(770, 769, 1, 1, ds);
            break;
          case 9:
            this.setAlphaBlendFunctionParameters(32769, 32770, 32771, 32772, ds);
            break;
          case 10:
            this.setAlphaBlendFunctionParameters(1, 769, 1, 771, ds);
            break;
          case 11:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ds);
            break;
          case 12:
            this.setAlphaBlendFunctionParameters(772, 1, 0, 0, ds);
            break;
          case 13:
            this.setAlphaBlendFunctionParameters(775, 769, 773, 771, ds);
            break;
          case 15:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 0, ds);
            break;
          case 16:
            this.setAlphaBlendFunctionParameters(775, 769, 0, 1, ds);
            break;
          case 17:
            this.setAlphaBlendFunctionParameters(770, 771, 1, 771, ds);
            break;
          case 18:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ds), xs = 32775;
            break;
          case 19:
            this.setAlphaBlendFunctionParameters(1, 1, 1, 1, ds), xs = 32776;
            break;
          case 20:
            this.setAlphaBlendFunctionParameters(1, 35065, 0, 1, ds);
            break;
          case 21:
            this.setAlphaBlendFunctionParameters(1, 0, 1, 771, ds)
        }
        this.setAlphaEquationParameters(xs, xs, ds)
      }
    }
  },
  43912: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {}
    fs._IsPickingAvailable = !1
  },
  43818: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xd,
      h: () => Gd
    });
    var fs = xs(43823),
      Bs = xs(43621),
      Gs = xs(43625),
      Ys = xs(40298),
      Xs = xs(43834);
    class rs {
      constructor() {
        this._count = 0, this._data = {}
      }
      Xk(ss) {
        this.clear(), ss.forEach(((ss, ds) => this.add(ss, ds)))
      }
      get(ss) {
        const ds = this._data[ss];
        if (void 0 !== ds) return ds
      }
      getOrAddWithFactory(ss, ds) {
        let xs = this.get(ss);
        return void 0 !== xs || (xs = ds(ss), xs && this.add(ss, xs)), xs
      }
      getOrAdd(ss, ds) {
        const xs = this.get(ss);
        return void 0 !== xs ? xs : (this.add(ss, ds), ds)
      }
      contains(ss) {
        return void 0 !== this._data[ss]
      }
      add(ss, ds) {
        return void 0 === this._data[ss] && (this._data[ss] = ds, ++this._count, !0)
      }
      set(ss, ds) {
        return void 0 !== this._data[ss] && (this._data[ss] = ds, !0)
      }
      getAndRemove(ss) {
        const ds = this.get(ss);
        return void 0 !== ds ? (delete this._data[ss], --this._count, ds) : null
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
        for (const ds in this._data) {
          ss(ds, this._data[ds])
        }
      }
      first(ss) {
        for (const ds in this._data) {
          const xs = ss(ds, this._data[ds]);
          if (xs) return xs
        }
        return null
      }
    }
    var Es = xs(43748),
      qs = xs(40273),
      Ns = xs(43843),
      Ks = xs(43853),
      ws = xs(43862);
    class Ls {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.source = ss, this.pointerX = ds, this.pointerY = xs, this.meshUnderPointer = fs, this.sourceEvent = Bs, this.additionalData = Gs
      }
      static CreateNew(ss, ds, xs) {
        const fs = ss.x_();
        return new Ls(ss, fs.pointerX, fs.pointerY, fs.meshUnderPointer || ss, ds, xs)
      }
      static CreateNewFromSprite(ss, ds, xs, fs) {
        return new Ls(ss, ds.pointerX, ds.pointerY, ds.meshUnderPointer, xs, fs)
      }
      static CreateNewFromScene(ss, ds) {
        return new Ls(null, ss.pointerX, ss.pointerY, ss.meshUnderPointer, ds)
      }
      static CreateNewFromPrimitive(ss, ds, xs, fs) {
        return new Ls(ss, ds.x, ds.y, null, xs, fs)
      }
    }
    var Vs = xs(43875),
      Fs = xs(43880),
      is = xs(43886),
      Os = xs(43892),
      ps = xs(43592),
      us = xs(40293),
      gs = xs(43610),
      es = xs(43901);
    class Rs {
      constructor() {
        this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
      }
      static get HasTriggers() {
        for (const ss in Rs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Rs.Triggers, ss)) return !0;
        return !1
      }
      static get HasPickTriggers() {
        for (const ss in Rs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Rs.Triggers, ss)) {
            const ds = parseInt(ss);
            if (ds >= 1 && ds <= 7) return !0
          } return !1
      }
      static HasSpecificTrigger(ss) {
        for (const ds in Rs.Triggers)
          if (Object.prototype.hasOwnProperty.call(Rs.Triggers, ds)) {
            if (parseInt(ds) === ss) return !0
          } return !1
      }
    }
    Rs.Triggers = {};
    var Ss, bs, Ws, cs, Hs, vs, Us, Ts = xs(43904);
    ! function(ss) {
      ss[ss.Generic = 0] = "Generic", ss[ss.Keyboard = 1] = "Keyboard", ss[ss.Mouse = 2] = "Mouse", ss[ss.Touch = 3] = "Touch", ss[ss.DualShock = 4] = "DualShock", ss[ss.Xbox = 5] = "Xbox", ss[ss.Switch = 6] = "Switch", ss[ss.DualSense = 7] = "DualSense"
    }(Ss || (Ss = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.Move = 12] = "Move"
    }(bs || (bs = {})),
    function(ss) {
      ss[ss.Horizontal = 0] = "Horizontal", ss[ss.Vertical = 1] = "Vertical", ss[ss.LeftClick = 2] = "LeftClick", ss[ss.MiddleClick = 3] = "MiddleClick", ss[ss.RightClick = 4] = "RightClick", ss[ss.BrowserBack = 5] = "BrowserBack", ss[ss.BrowserForward = 6] = "BrowserForward", ss[ss.MouseWheelX = 7] = "MouseWheelX", ss[ss.MouseWheelY = 8] = "MouseWheelY", ss[ss.MouseWheelZ = 9] = "MouseWheelZ", ss[ss.DeltaHorizontal = 10] = "DeltaHorizontal", ss[ss.DeltaVertical = 11] = "DeltaVertical"
    }(Ws || (Ws = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Share = 8] = "Share", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(cs || (cs = {})),
    function(ss) {
      ss[ss.Cross = 0] = "Cross", ss[ss.Circle = 1] = "Circle", ss[ss.Square = 2] = "Square", ss[ss.Triangle = 3] = "Triangle", ss[ss.L1 = 4] = "L1", ss[ss.R1 = 5] = "R1", ss[ss.L2 = 6] = "L2", ss[ss.R2 = 7] = "R2", ss[ss.Create = 8] = "Create", ss[ss.Options = 9] = "Options", ss[ss.L3 = 10] = "L3", ss[ss.R3 = 11] = "R3", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.TouchPad = 17] = "TouchPad", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Hs || (Hs = {})),
    function(ss) {
      ss[ss.A = 0] = "A", ss[ss.B = 1] = "B", ss[ss.X = 2] = "X", ss[ss.Y = 3] = "Y", ss[ss.LB = 4] = "LB", ss[ss.RB = 5] = "RB", ss[ss.LT = 6] = "LT", ss[ss.RT = 7] = "RT", ss[ss.Back = 8] = "Back", ss[ss.Start = 9] = "Start", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.LStickXAxis = 17] = "LStickXAxis", ss[ss.LStickYAxis = 18] = "LStickYAxis", ss[ss.RStickXAxis = 19] = "RStickXAxis", ss[ss.RStickYAxis = 20] = "RStickYAxis"
    }(vs || (vs = {})),
    function(ss) {
      ss[ss.B = 0] = "B", ss[ss.A = 1] = "A", ss[ss.Y = 2] = "Y", ss[ss.X = 3] = "X", ss[ss.L = 4] = "L", ss[ss.R = 5] = "R", ss[ss.ZL = 6] = "ZL", ss[ss.ZR = 7] = "ZR", ss[ss.Minus = 8] = "Minus", ss[ss.Plus = 9] = "Plus", ss[ss.LS = 10] = "LS", ss[ss.RS = 11] = "RS", ss[ss.DPadUp = 12] = "DPadUp", ss[ss.DPadDown = 13] = "DPadDown", ss[ss.DPadLeft = 14] = "DPadLeft", ss[ss.DPadRight = 15] = "DPadRight", ss[ss.Home = 16] = "Home", ss[ss.Capture = 17] = "Capture", ss[ss.LStickXAxis = 18] = "LStickXAxis", ss[ss.LStickYAxis = 19] = "LStickYAxis", ss[ss.RStickXAxis = 20] = "RStickXAxis", ss[ss.RStickYAxis = 21] = "RStickYAxis"
    }(Us || (Us = {}));
    var ys = xs(43908);
    class Zs {
      static CreateDeviceEvent(ss, ds, xs, fs, Bs, Gs, Ys) {
        switch (ss) {
          case Ss.Keyboard:
            return this._CreateKeyboardEvent(xs, fs, Bs, Gs);
          case Ss.Mouse:
            if (xs === bs.MouseWheelX || xs === bs.MouseWheelY || xs === bs.MouseWheelZ) return this._CreateWheelEvent(ss, ds, xs, fs, Bs, Gs);
          case Ss.Touch:
            return this._CreatePointerEvent(ss, ds, xs, fs, Bs, Gs, Ys);
          default:
            throw `Unable to generate event for device ${Ss[ss]}`
        }
      }
      static _CreatePointerEvent(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = this._CreateMouseEvent(ss, ds, xs, fs, Bs, Gs);
        ss === Ss.Mouse ? (Xs.deviceType = Ss.Mouse, Xs.pointerId = 1, Xs.pointerType = "mouse") : (Xs.deviceType = Ss.Touch, Xs.pointerId = Ys ?? ds, Xs.pointerType = "touch");
        let rs = 0;
        return rs += Bs.pollInput(ss, ds, bs.LeftClick), rs += 2 * Bs.pollInput(ss, ds, bs.RightClick), rs += 4 * Bs.pollInput(ss, ds, bs.MiddleClick), Xs.buttons = rs, xs === bs.Move ? Xs.type = "pointermove" : xs >= bs.LeftClick && xs <= bs.RightClick && (Xs.type = 1 === fs ? "pointerdown" : "pointerup", Xs.button = xs - 2), Xs
      }
      static _CreateWheelEvent(ss, ds, xs, fs, Bs, Gs) {
        const Ys = this._CreateMouseEvent(ss, ds, xs, fs, Bs, Gs);
        switch (Ys.pointerId = 1, Ys.type = "wheel", Ys.deltaMode = ys.e.DOM_DELTA_PIXEL, Ys.deltaX = 0, Ys.deltaY = 0, Ys.deltaZ = 0, xs) {
          case bs.MouseWheelX:
            Ys.deltaX = fs;
            break;
          case bs.MouseWheelY:
            Ys.deltaY = fs;
            break;
          case bs.MouseWheelZ:
            Ys.deltaZ = fs
        }
        return Ys
      }
      static _CreateMouseEvent(ss, ds, xs, fs, Bs, Gs) {
        const Ys = this._CreateEvent(Gs),
          Xs = Bs.pollInput(ss, ds, bs.Horizontal),
          rs = Bs.pollInput(ss, ds, bs.Vertical);
        return Gs ? (Ys.movementX = 0, Ys.movementY = 0, Ys.offsetX = Ys.movementX - Gs.getBoundingClientRect().x, Ys.offsetY = Ys.movementY - Gs.getBoundingClientRect().y) : (Ys.movementX = Bs.pollInput(ss, ds, 10), Ys.movementY = Bs.pollInput(ss, ds, 11), Ys.offsetX = 0, Ys.offsetY = 0), this._CheckNonCharacterKeys(Ys, Bs), Ys.clientX = Xs, Ys.clientY = rs, Ys.x = Xs, Ys.y = rs, Ys.deviceType = ss, Ys.deviceSlot = ds, Ys.inputIndex = xs, Ys
      }
      static _CreateKeyboardEvent(ss, ds, xs, fs) {
        const Bs = this._CreateEvent(fs);
        return this._CheckNonCharacterKeys(Bs, xs), Bs.deviceType = Ss.Keyboard, Bs.deviceSlot = 0, Bs.inputIndex = ss, Bs.type = 1 === ds ? "keydown" : "keyup", Bs.key = String.fromCharCode(ss), Bs.keyCode = ss, Bs
      }
      static _CheckNonCharacterKeys(ss, ds) {
        const xs = ds.isDeviceAvailable(Ss.Keyboard),
          fs = xs && 1 === ds.pollInput(Ss.Keyboard, 0, 18),
          Bs = xs && 1 === ds.pollInput(Ss.Keyboard, 0, 17),
          Gs = xs && (1 === ds.pollInput(Ss.Keyboard, 0, 91) || 1 === ds.pollInput(Ss.Keyboard, 0, 92) || 1 === ds.pollInput(Ss.Keyboard, 0, 93)),
          Ys = xs && 1 === ds.pollInput(Ss.Keyboard, 0, 16);
        ss.altKey = fs, ss.ctrlKey = Bs, ss.metaKey = Gs, ss.shiftKey = Ys
      }
      static _CreateEvent(ss) {
        const ds = {
          preventDefault: () => {}
        };
        return ds.target = ss, ds
      }
    }
    class Cs {
      constructor(ss, ds, xs) {
        this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ss, ds, ((ss, ds, fs, Bs) => {
          const Gs = Zs.CreateDeviceEvent(ss, ds, fs, Bs, this);
          xs(ss, ds, Gs)
        })) : this._createDummyNativeInput()
      }
      pollInput(ss, ds, xs) {
        return this._nativeInput.pollInput(ss, ds, xs)
      }
      isDeviceAvailable(ss) {
        return ss === Ss.Mouse || ss === Ss.Touch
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
    const As = Object.keys(bs).length / 2;
    class zs {
      constructor(ss, ds, xs, Bs) {
        this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = fs.f.IsSafari(), this._usingMacOs = (0, ps.h)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ss => {}, this._keyboardUpEvent = ss => {}, this._keyboardBlurEvent = ss => {}, this._pointerMoveEvent = ss => {}, this._pointerDownEvent = ss => {}, this._pointerUpEvent = ss => {}, this._pointerCancelEvent = ss => {}, this._pointerCancelTouch = ss => {}, this._pointerLeaveEvent = ss => {}, this._pointerWheelEvent = ss => {}, this._pointerBlurEvent = ss => {}, this._pointerMacOsChromeOutEvent = ss => {}, this._eventsAttached = !1, this._mouseId = -1, this._isUsingFirefox = (0, ps.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Firefox"), this._isUsingChromium = (0, ps.h)() && navigator.userAgent && -1 !== navigator.userAgent.indexOf("Chrome"), this._maxTouchPoints = 0, this._pointerInputClearObserver = null, this._gamepadConnectedEvent = ss => {}, this._gamepadDisconnectedEvent = ss => {}, this._eventPrefix = fs.f.GetPointerPrefix(ss), this._engine = ss, this._onDeviceConnected = ds, this._onDeviceDisconnected = xs, this._onInputChanged = Bs, this._mouseId = this._isUsingFirefox ? 0 : 1, this._enableEvents(), this._usingMacOs && (this._metaKeys = []), this._engine._onEngineViewChanged || (this._engine._onEngineViewChanged = () => {
          this._enableEvents()
        })
      }
      pollInput(ss, ds, xs) {
        const Bs = this._inputs[ss][ds];
        if (!Bs) throw `Unable to find device ${Ss[ss]}`;
        ss >= Ss.DualShock && ss <= Ss.DualSense && this._updateDevice(ss, ds, xs);
        const Gs = Bs[xs];
        if (void 0 === Gs) throw `Unable to find input ${xs} for device ${Ss[ss]} in slot ${ds}`;
        return xs === bs.Move && fs.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Gs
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
                for (const ds in ss) {
                  const xs = ss[+ds];
                  if (xs)
                    for (let ss = 0; ss < xs.length; ss++) xs[ss] = 0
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
          for (const ds of ss) ds && this._addGamePad(ds)
        }
        "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Ss.Mouse, 0, 0, 0)
      }
      _addGamePad(ss) {
        const ds = this._getGamepadDeviceType(ss.id),
          xs = ss.index;
        this._gamepads = this._gamepads || new Array(ss.index + 1), this._registerDevice(ds, xs, ss.buttons.length + ss.axes.length), this._gamepads[xs] = ds
      }
      _addPointerDevice(ss, ds, xs, fs) {
        this._pointerActive || (this._pointerActive = !0), this._registerDevice(ss, ds, As);
        const Bs = this._inputs[ss][ds];
        Bs[0] = xs, Bs[1] = fs
      }
      _registerDevice(ss, ds, xs) {
        if (void 0 === ds) throw `Unable to register device ${Ss[ss]} to undefined slot.`;
        if (this._inputs[ss] || (this._inputs[ss] = {}), !this._inputs[ss][ds]) {
          const fs = new Array(xs);
          fs.fill(0), this._inputs[ss][ds] = fs, this._onDeviceConnected(ss, ds)
        }
      }
      _unregisterDevice(ss, ds) {
        this._inputs[ss][ds] && (delete this._inputs[ss][ds], this._onDeviceDisconnected(ss, ds))
      }
      _handleKeyActions() {
        this._keyboardDownEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Ss.Keyboard, 0, 255));
          const ds = this._inputs[Ss.Keyboard][0];
          if (ds) {
            ds[ss.keyCode] = 1;
            const xs = ss;
            xs.inputIndex = ss.keyCode, this._usingMacOs && ss.metaKey && "Meta" !== ss.key && (this._metaKeys.includes(ss.keyCode) || this._metaKeys.push(ss.keyCode)), this._onInputChanged(Ss.Keyboard, 0, xs)
          }
        }, this._keyboardUpEvent = ss => {
          this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Ss.Keyboard, 0, 255));
          const ds = this._inputs[Ss.Keyboard][0];
          if (ds) {
            ds[ss.keyCode] = 0;
            const xs = ss;
            if (xs.inputIndex = ss.keyCode, this._usingMacOs && "Meta" === ss.key && this._metaKeys.length > 0) {
              for (const ss of this._metaKeys) {
                const xs = Zs.CreateDeviceEvent(Ss.Keyboard, 0, ss, 0, this, this._elementToAttachTo);
                ds[ss] = 0, this._onInputChanged(Ss.Keyboard, 0, xs)
              }
              this._metaKeys.splice(0, this._metaKeys.length)
            }
            this._onInputChanged(Ss.Keyboard, 0, xs)
          }
        }, this._keyboardBlurEvent = () => {
          if (this._keyboardActive) {
            const ss = this._inputs[Ss.Keyboard][0];
            for (let ds = 0; ds < ss.length; ds++)
              if (0 !== ss[ds]) {
                ss[ds] = 0;
                const xs = Zs.CreateDeviceEvent(Ss.Keyboard, 0, ds, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ss.Keyboard, 0, xs)
              } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
          }
        }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
      }
      _handlePointerActions() {
        this._maxTouchPoints = (0, ps.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
        for (let fs = 0; fs < this._maxTouchPoints; fs++) this._activeTouchIds[fs] = -1;
        this._pointerMoveEvent = ss => {
          const ds = this._getPointerType(ss);
          let xs = ds === Ss.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (ds === Ss.Touch && -1 === xs) {
            if (0 === ss.buttons) return;
            const Bs = this._activeTouchIds.indexOf(-1);
            if (!(Bs >= 0)) return void fs.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            xs = Bs, this._activeTouchIds[Bs] = ss.pointerId, this._onDeviceConnected(ds, xs)
          }
          this._inputs[ds] || (this._inputs[ds] = {}), this._inputs[ds][xs] || this._addPointerDevice(ds, xs, ss.clientX, ss.clientY);
          const Bs = this._inputs[ds][xs];
          if (Bs) {
            const fs = ss;
            fs.inputIndex = bs.Move, Bs[bs.Horizontal] = ss.clientX, Bs[bs.Vertical] = ss.clientY, ds === Ss.Touch && 0 === Bs[bs.LeftClick] && (Bs[bs.LeftClick] = 1), void 0 === ss.pointerId && (ss.pointerId = this._mouseId), this._onInputChanged(ds, xs, fs), this._usingSafari || -1 === ss.button || (fs.inputIndex = ss.button + 2, Bs[ss.button + 2] = Bs[ss.button + 2] ? 0 : 1, this._onInputChanged(ds, xs, fs))
          }
        }, this._pointerDownEvent = ss => {
          const ds = this._getPointerType(ss);
          let xs = ds === Ss.Mouse ? 0 : ss.pointerId;
          if (ds === Ss.Touch) {
            let ds = this._activeTouchIds.indexOf(ss.pointerId);
            if (-1 === ds && (ds = this._activeTouchIds.indexOf(-1)), !(ds >= 0)) return void fs.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
            xs = ds, this._activeTouchIds[ds] = ss.pointerId
          }
          this._inputs[ds] || (this._inputs[ds] = {}), this._inputs[ds][xs] ? ds === Ss.Touch && this._onDeviceConnected(ds, xs) : this._addPointerDevice(ds, xs, ss.clientX, ss.clientY);
          const Bs = this._inputs[ds][xs];
          if (Bs) {
            const fs = Bs[bs.Horizontal],
              Ys = Bs[bs.Vertical];
            if (ds === Ss.Mouse) {
              if (void 0 === ss.pointerId && (ss.pointerId = this._mouseId), !document.pointerLockElement) try {
                this._elementToAttachTo.setPointerCapture(this._mouseId)
              } catch (Gs) {}
            } else if (ss.pointerId && !document.pointerLockElement) try {
              this._elementToAttachTo.setPointerCapture(ss.pointerId)
            } catch (Gs) {}
            Bs[bs.Horizontal] = ss.clientX, Bs[bs.Vertical] = ss.clientY, Bs[ss.button + 2] = 1;
            const Xs = ss;
            Xs.inputIndex = ss.button + 2, this._onInputChanged(ds, xs, Xs), fs === ss.clientX && Ys === ss.clientY || (Xs.inputIndex = bs.Move, this._onInputChanged(ds, xs, Xs))
          }
        }, this._pointerUpEvent = ss => {
          const ds = this._getPointerType(ss),
            xs = ds === Ss.Mouse ? 0 : this._activeTouchIds.indexOf(ss.pointerId);
          if (ds === Ss.Touch) {
            if (-1 === xs) return;
            this._activeTouchIds[xs] = -1
          }
          const fs = this._inputs[ds]?.[xs];
          let Bs = ss.button,
            Gs = fs && 0 !== fs[Bs + 2];
          if (!Gs && this._isUsingFirefox && this._usingMacOs && fs && (Bs = 2 === Bs ? 0 : 2, Gs = 0 !== fs[Bs + 2]), Gs) {
            const Gs = fs[bs.Horizontal],
              Ys = fs[bs.Vertical];
            fs[bs.Horizontal] = ss.clientX, fs[bs.Vertical] = ss.clientY, fs[Bs + 2] = 0;
            const Xs = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), Gs === ss.clientX && Ys === ss.clientY || (Xs.inputIndex = bs.Move, this._onInputChanged(ds, xs, Xs)), Xs.inputIndex = Bs + 2, ds === Ss.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) ? this._elementToAttachTo.releasePointerCapture(this._mouseId) : ss.pointerId && this._elementToAttachTo.hasPointerCapture?.(ss.pointerId) && this._elementToAttachTo.releasePointerCapture(ss.pointerId), this._onInputChanged(ds, xs, Xs), ds === Ss.Touch && this._onDeviceDisconnected(ds, xs)
          }
        }, this._pointerCancelTouch = ss => {
          const ds = this._activeTouchIds.indexOf(ss);
          if (-1 === ds) return;
          this._elementToAttachTo.hasPointerCapture?.(ss) && this._elementToAttachTo.releasePointerCapture(ss), this._inputs[Ss.Touch][ds][bs.LeftClick] = 0;
          const xs = Zs.CreateDeviceEvent(Ss.Touch, ds, bs.LeftClick, 0, this, this._elementToAttachTo, ss);
          this._onInputChanged(Ss.Touch, ds, xs), this._activeTouchIds[ds] = -1, this._onDeviceDisconnected(Ss.Touch, ds)
        }, this._pointerCancelEvent = ss => {
          if ("mouse" === ss.pointerType) {
            const ss = this._inputs[Ss.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ds = bs.LeftClick; ds <= bs.BrowserForward; ds++)
              if (1 === ss[ds]) {
                ss[ds] = 0;
                const xs = Zs.CreateDeviceEvent(Ss.Mouse, 0, ds, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ss.Mouse, 0, xs)
              }
          } else this._pointerCancelTouch(ss.pointerId)
        }, this._pointerLeaveEvent = ss => {
          "pen" === ss.pointerType && this._pointerCancelTouch(ss.pointerId)
        }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
        let ss = !1;
        const ds = function() {};
        try {
          const xs = Object.defineProperty({}, "passive", {
            get: function() {
              ss = !0
            }
          });
          this._elementToAttachTo.addEventListener("test", ds, xs), this._elementToAttachTo.removeEventListener("test", ds, xs)
        } catch (xs) {}
        this._pointerBlurEvent = () => {
          if (this.isDeviceAvailable(Ss.Mouse)) {
            const ss = this._inputs[Ss.Mouse][0];
            this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
            for (let ds = bs.LeftClick; ds <= bs.BrowserForward; ds++)
              if (1 === ss[ds]) {
                ss[ds] = 0;
                const xs = Zs.CreateDeviceEvent(Ss.Mouse, 0, ds, 0, this, this._elementToAttachTo);
                this._onInputChanged(Ss.Mouse, 0, xs)
              }
          }
          if (this.isDeviceAvailable(Ss.Touch)) {
            const ss = this._inputs[Ss.Touch];
            for (let ds = 0; ds < this._activeTouchIds.length; ds++) {
              const xs = this._activeTouchIds[ds];
              if (this._elementToAttachTo.hasPointerCapture?.(xs) && this._elementToAttachTo.releasePointerCapture(xs), -1 !== xs && 1 === ss[ds]?.[bs.LeftClick]) {
                ss[ds][bs.LeftClick] = 0;
                const fs = Zs.CreateDeviceEvent(Ss.Touch, ds, bs.LeftClick, 0, this, this._elementToAttachTo, xs);
                this._onInputChanged(Ss.Touch, ds, fs), this._activeTouchIds[ds] = -1, this._onDeviceDisconnected(Ss.Touch, ds)
              }
            }
          }
        }, this._pointerWheelEvent = ss => {
          const ds = Ss.Mouse;
          this._inputs[ds] || (this._inputs[ds] = []), this._inputs[ds][0] || (this._pointerActive = !0, this._registerDevice(ds, 0, As));
          const xs = this._inputs[ds][0];
          if (xs) {
            xs[bs.MouseWheelX] = ss.deltaX || 0, xs[bs.MouseWheelY] = ss.deltaY || ss.wheelDelta || 0, xs[bs.MouseWheelZ] = ss.deltaZ || 0;
            const fs = ss;
            void 0 === ss.pointerId && (ss.pointerId = this._mouseId), 0 !== xs[bs.MouseWheelX] && (fs.inputIndex = bs.MouseWheelX, this._onInputChanged(ds, 0, fs)), 0 !== xs[bs.MouseWheelY] && (fs.inputIndex = bs.MouseWheelY, this._onInputChanged(ds, 0, fs)), 0 !== xs[bs.MouseWheelZ] && (fs.inputIndex = bs.MouseWheelZ, this._onInputChanged(ds, 0, fs))
          }
        }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = ss => {
          ss.buttons > 1 && this._pointerCancelEvent(ss)
        }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._pointerDownEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "up", this._pointerUpEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "cancel", this._pointerCancelEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "leave", this._pointerLeaveEvent), this._elementToAttachTo.addEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.addEventListener(this._wheelEventName, this._pointerWheelEvent, !!ss && {
          passive: !1
        }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
          if (this.isDeviceAvailable(Ss.Mouse)) {
            const ss = this._inputs[Ss.Mouse][0];
            ss[bs.MouseWheelX] = 0, ss[bs.MouseWheelY] = 0, ss[bs.MouseWheelZ] = 0
          }
        }))
      }
      _handleGamepadActions() {
        this._gamepadConnectedEvent = ss => {
          this._addGamePad(ss.gamepad)
        }, this._gamepadDisconnectedEvent = ss => {
          if (this._gamepads) {
            const ds = this._getGamepadDeviceType(ss.gamepad.id),
              xs = ss.gamepad.index;
            this._unregisterDevice(ds, xs), delete this._gamepads[xs]
          }
        }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
      }
      _updateDevice(ss, ds, xs) {
        const fs = navigator.getGamepads()[ds];
        if (fs && ss === this._gamepads[ds]) {
          const Bs = this._inputs[ss][ds];
          xs >= fs.buttons.length ? Bs[xs] = fs.axes[xs - fs.buttons.length].valueOf() : Bs[xs] = fs.buttons[xs].value
        }
      }
      _getGamepadDeviceType(ss) {
        return -1 !== ss.indexOf("054c") ? -1 !== ss.indexOf("0ce6") ? Ss.DualSense : Ss.DualShock : -1 !== ss.indexOf("Xbox One") || -1 !== ss.search("Xbox 360") || -1 !== ss.search("xinput") || -1 !== ss.indexOf("045e") && -1 === ss.indexOf("Surface Dock") ? Ss.Xbox : -1 !== ss.indexOf("057e") ? Ss.Switch : Ss.Generic
      }
      _getPointerType(ss) {
        let ds = Ss.Mouse;
        return ("touch" === ss.pointerType || "pen" === ss.pointerType || ss.touches) && (ds = Ss.Touch), ds
      }
    }
    class as {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.deviceType = ds, this.deviceSlot = xs, this.onInputChangedObservable = new Ys.c, this._deviceInputSystem = ss
      }
      getInput(ss) {
        return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ss)
      }
    }
    class ls {
      constructor(ss) {
        this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ss => {
          for (let ds = 0; ds < this._devices.length; ds++) {
            const xs = this._devices[ds];
            for (const fs in xs) {
              const xs = +fs;
              ss._addDevice(new as(this._deviceInputSystem, ds, xs))
            }
          }
          this._registeredManagers.push(ss)
        }, this.unregisterManager = ss => {
          const ds = this._registeredManagers.indexOf(ss);
          ds > -1 && this._registeredManagers.splice(ds, 1)
        };
        const ds = Object.keys(Ss).length / 2;
        this._devices = new Array(ds);
        const xs = (ss, ds) => {
            this._devices[ss] || (this._devices[ss] = new Array), this._devices[ss][ds] || (this._devices[ss][ds] = ds);
            for (const xs of this._registeredManagers) {
              const fs = new as(this._deviceInputSystem, ss, ds);
              xs._addDevice(fs)
            }
          },
          fs = (ss, ds) => {
            this._devices[ss]?.[ds] && delete this._devices[ss][ds];
            for (const xs of this._registeredManagers) xs._removeDevice(ss, ds)
          },
          Bs = (ss, ds, xs) => {
            if (xs)
              for (const fs of this._registeredManagers) fs._onInputChanged(ss, ds, xs)
          };
        "undefined" !== typeof _native ? this._deviceInputSystem = new Cs(xs, fs, Bs) : this._deviceInputSystem = new zs(ss, xs, fs, Bs)
      }
      dispose() {
        this._deviceInputSystem.dispose()
      }
    }
    class os {
      getDeviceSource(ss, ds) {
        if (void 0 === ds) {
          if (void 0 === this._firstDevice[ss]) return null;
          ds = this._firstDevice[ss]
        }
        return this._devices[ss] && void 0 !== this._devices[ss][ds] ? this._devices[ss][ds] : null
      }
      getDeviceSources(ss) {
        return this._devices[ss] ? this._devices[ss].filter((ss => !!ss)) : []
      }
      constructor(ss) {
        const ds = Object.keys(Ss).length / 2;
        this._devices = new Array(ds), this._firstDevice = new Array(ds), this._engine = ss, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new ls(ss)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new Ys.c((ss => {
          for (const ds of this._devices)
            if (ds)
              for (const xs of ds) xs && this.onDeviceConnectedObservable.notifyObserver(ss, xs)
        })), this.onDeviceDisconnectedObservable = new Ys.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ss.f_.add((() => {
          this.dispose()
        }))
      }
      dispose() {
        this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager.dispose(), delete this._engine._deviceSourceManager)), this._engine.f_.remove(this._onDisposeObserver)
      }
      _addDevice(ss) {
        this._devices[ss.deviceType] || (this._devices[ss.deviceType] = []), this._devices[ss.deviceType][ss.deviceSlot] || (this._devices[ss.deviceType][ss.deviceSlot] = ss, this._updateFirstDevices(ss.deviceType)), this.onDeviceConnectedObservable.notifyObservers(ss)
      }
      _removeDevice(ss, ds) {
        const xs = this._devices[ss]?.[ds];
        this.onDeviceDisconnectedObservable.notifyObservers(xs), this._devices[ss]?.[ds] && delete this._devices[ss][ds], this._updateFirstDevices(ss)
      }
      _onInputChanged(ss, ds, xs) {
        this._devices[ss]?.[ds]?.onInputChangedObservable.notifyObservers(xs)
      }
      _updateFirstDevices(ss) {
        switch (ss) {
          case Ss.Keyboard:
          case Ss.Mouse:
            this._firstDevice[ss] = 0;
            break;
          case Ss.Touch:
          case Ss.DualSense:
          case Ss.DualShock:
          case Ss.Xbox:
          case Ss.Switch:
          case Ss.Generic: {
            delete this._firstDevice[ss];
            const ds = this._devices[ss];
            if (ds)
              for (let xs = 0; xs < ds.length; xs++)
                if (ds[xs]) {
                  this._firstDevice[ss] = xs;
                  break
                } break
          }
        }
      }
    }
    var ms = xs(43912);
    class Is {
      constructor() {
        this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
      }
      get singleClick() {
        return this._singleClick
      }
      get oB() {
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
      set oB(ss) {
        this._doubleClick = ss
      }
      set hasSwiped(ss) {
        this._hasSwiped = ss
      }
      set ignore(ss) {
        this._ignore = ss
      }
    }
    class Qs {
      constructor(ss) {
        this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1, this._skipPointerTap = !1, this._isMultiTouchGesture = !1, this._pointerX = 0, this._pointerY = 0, this._startingPointerPosition = new qs.m(0, 0), this._previousStartingPointerPosition = new qs.m(0, 0), this._startingPointerTime = 0, this._previousStartingPointerTime = 0, this._pointerCaptures = {}, this._meshUnderPointerId = {}, this._movePointerInfo = null, this._latestPointerMoveEvents = new Map, this._cameraObserverCount = 0, this._delayedClicks = [null, null, null, null, null], this._deviceSourceManager = null, this._scene = ss || us.c.LastCreatedScene, this._scene
      }
      get meshUnderPointer() {
        return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
      }
      getMeshUnderPointerByPointerId(ss) {
        return this._meshUnderPointerId[ss] || null
      }
      get unTranslatedPointer() {
        return new qs.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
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
        const ds = this._scene.IK().getInputElementClientRect();
        ds && (this._pointerX = ss.clientX - ds.left, this._pointerY = ss.clientY - ds.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
      }
      _processPointerMove(ss, ds) {
        const xs = this._scene,
          fs = xs.IK(),
          Bs = fs.getInputElement();
        Bs && (Bs.tabIndex = fs.canvasTabIndex, xs.doNotHandleCursors || (Bs.style.cursor = xs.defaultCursor)), this._setCursorAndPointerOverMesh(ss, ds, xs);
        for (const Xs of xs._pointerMoveStage) {
          ss = ss || this._pickMove(ds);
          const xs = !!ss?.pickedMesh;
          ss = Xs.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, xs, Bs)
        }
        const Gs = ds.inputIndex >= bs.MouseWheelX && ds.inputIndex <= bs.MouseWheelZ ? es.c.POINTERWHEEL : es.c.POINTERMOVE;
        let Ys;
        xs.onPointerMove && (ss = ss || this._pickMove(ds), xs.onPointerMove(ds, ss, Gs)), ss ? (Ys = new es.j(Gs, ds, ss), this._setRayOnPointerInfo(ss, ds)) : (Ys = new es.j(Gs, ds, null, this), this._movePointerInfo = Ys), xs.onPointerObservable.hasObservers() && xs.onPointerObservable.notifyObservers(Ys, Gs)
      }
      _setRayOnPointerInfo(ss, ds) {
        const xs = this._scene;
        ss && ms.d._IsPickingAvailable && (ss.ray || (ss.ray = xs.createPickingRay(ds.offsetX, ds.offsetY, qs.d.Identity(), xs.activeCamera)))
      }
      _addCameraPointerObserver(ss, ds) {
        return this._cameraObserverCount++, this._scene.onPointerObservable.add(ss, ds)
      }
      _removeCameraPointerObserver(ss) {
        return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ss)
      }
      _checkForPicking() {
        return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
      }
      _checkPrePointerObservable(ss, ds, xs) {
        const fs = this._scene,
          Bs = new es.f(xs, ds, this._unTranslatedPointerX, this._unTranslatedPointerY);
        return ss && (Bs.originalPickingInfo = ss, Bs.ray = ss.ray, "xr-near" === ds.pointerType && ss.originMesh && (Bs.nearInteractionPickingInfo = ss)), fs.onPrePointerObservable.notifyObservers(Bs, xs), !!Bs.skipOnPointerObservable
      }
      _pickMove(ss) {
        const ds = this._scene,
          xs = ds.RN(this._unTranslatedPointerX, this._unTranslatedPointerY, ds.pointerMovePredicate, ds.pointerMoveFastCheck, ds.cameraToUseForPointers, ds.pointerMoveTrianglePredicate);
        return this._setCursorAndPointerOverMesh(xs, ss, ds), xs
      }
      _updateMeshUnderPointer() {
        const ss = this._scene;
        if (!ss.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || ss.skipPointerMovePicking || !ss.cameraToUseForPointers && !ss.activeCamera) return;
        this._ensurePointerMovePredicate();
        const ds = this._pointerX,
          xs = this._pointerY,
          fs = this._unTranslatedPointerX,
          Bs = this._unTranslatedPointerY;
        for (const Gs of this._latestPointerMoveEvents.values()) this._pointerX = Gs.pointerX, this._pointerY = Gs.pointerY, this._unTranslatedPointerX = Gs.unTranslatedPointerX, this._unTranslatedPointerY = Gs.unTranslatedPointerY, this._pickMove(Gs.event);
        this._pointerX = ds, this._pointerY = xs, this._unTranslatedPointerX = fs, this._unTranslatedPointerY = Bs
      }
      _ensurePointerMovePredicate() {
        const ss = this._scene;
        ss.pointerMovePredicate || (ss.pointerMovePredicate = ds => (ds._isPointerMovePickable ?? ds.jL) && ds.isVisible && ds.isReady() && ds.isEnabled() && (ds.enablePointerMoveEvents || ss.constantlyUpdateMeshUnderPointer || null !== ds._getActionManagerForTrigger()) && (!ss.cameraToUseForPointers || 0 !== (ss.cameraToUseForPointers.layerMask & ds.layerMask)))
      }
      _setCursorAndPointerOverMesh(ss, ds, xs) {
        const fs = xs.IK().getInputElement();
        if (ss?.pickedMesh) {
          if (this.setPointerOverMesh(ss.pickedMesh, ds.pointerId, ss, ds), !xs.doNotHandleCursors && fs && this._pointerOverMesh) {
            const ss = this._pointerOverMesh._getActionManagerForTrigger();
            ss && ss.hasPointerTriggers && (fs.style.cursor = ss.hoverCursor || xs.hoverCursor)
          }
        } else this.setPointerOverMesh(null, ds.pointerId, ss, ds)
      }
      simulatePointerMove(ss, ds) {
        const xs = new PointerEvent("pointermove", ds);
        xs.inputIndex = bs.Move, this._checkPrePointerObservable(ss, xs, es.c.POINTERMOVE) || this._processPointerMove(ss, xs)
      }
      simulatePointerDown(ss, ds) {
        const xs = new PointerEvent("pointerdown", ds);
        xs.inputIndex = xs.button + 2, this._checkPrePointerObservable(ss, xs, es.c.POINTERDOWN) || this._processPointerDown(ss, xs)
      }
      _processPointerDown(ss, ds) {
        const xs = this._scene;
        if (ss?.pickedMesh) {
          this._pickedDownMesh = ss.pickedMesh;
          const fs = ss.pickedMesh._getActionManagerForTrigger();
          if (fs) {
            if (fs.hasPickTriggers) switch (fs.processTrigger(5, new Ls(ss.pickedMesh, xs.pointerX, xs.pointerY, ss.pickedMesh, ds, ss)), ds.button) {
              case 0:
                fs.processTrigger(2, new Ls(ss.pickedMesh, xs.pointerX, xs.pointerY, ss.pickedMesh, ds, ss));
                break;
              case 1:
                fs.processTrigger(4, new Ls(ss.pickedMesh, xs.pointerX, xs.pointerY, ss.pickedMesh, ds, ss));
                break;
              case 2:
                fs.processTrigger(3, new Ls(ss.pickedMesh, xs.pointerX, xs.pointerY, ss.pickedMesh, ds, ss))
            }
            fs.hasSpecificTrigger(8) && window.setTimeout((() => {
              const ss = xs.RN(this._unTranslatedPointerX, this._unTranslatedPointerY, (ss => ss.jL && ss.isVisible && ss.isReady() && ss.actionManager && ss.actionManager.hasSpecificTrigger(8) && ss === this._pickedDownMesh), !1, xs.cameraToUseForPointers);
              ss?.pickedMesh && fs && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > Qs.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, fs.processTrigger(8, Ls.CreateNew(ss.pickedMesh, ds)))
            }), Qs.LongPressDelay)
          }
        } else
          for (const Gs of xs._pointerDownStage) ss = Gs.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, ds, !1);
        let fs;
        const Bs = es.c.POINTERDOWN;
        ss ? (xs.onPointerDown && xs.onPointerDown(ds, ss, Bs), fs = new es.j(Bs, ds, ss), this._setRayOnPointerInfo(ss, ds)) : fs = new es.j(Bs, ds, null, this), xs.onPointerObservable.hasObservers() && xs.onPointerObservable.notifyObservers(fs, Bs)
      }
      _isPointerSwiping() {
        return this._isSwiping
      }
      simulatePointerUp(ss, ds, xs) {
        const fs = new PointerEvent("pointerup", ds);
        fs.inputIndex = bs.Move;
        const Bs = new Is;
        xs ? Bs.oB = !0 : Bs.singleClick = !0, this._checkPrePointerObservable(ss, fs, es.c.POINTERUP) || this._processPointerUp(ss, fs, Bs)
      }
      _processPointerUp(ss, ds, xs) {
        const fs = this._scene;
        if (ss?.pickedMesh) {
          if (this._pickedUpMesh = ss.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (fs.onPointerPick && fs.onPointerPick(ds, ss), xs.singleClick && !xs.ignore && fs.onPointerObservable.observers.length > this._cameraObserverCount)) {
            const xs = es.c.POINTERPICK,
              Bs = new es.j(xs, ds, ss);
            this._setRayOnPointerInfo(ss, ds), fs.onPointerObservable.notifyObservers(Bs, xs)
          }
          const Bs = ss.pickedMesh._getActionManagerForTrigger();
          if (Bs && !xs.ignore) {
            Bs.processTrigger(7, Ls.CreateNew(ss.pickedMesh, ds, ss)), !xs.hasSwiped && xs.singleClick && Bs.processTrigger(1, Ls.CreateNew(ss.pickedMesh, ds, ss));
            const fs = ss.pickedMesh._getActionManagerForTrigger(6);
            xs.oB && fs && fs.processTrigger(6, Ls.CreateNew(ss.pickedMesh, ds, ss))
          }
        } else if (!xs.ignore)
          for (const Bs of fs._pointerUpStage) ss = Bs.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ss, ds, xs.oB);
        if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
          const ss = this._pickedDownMesh._getActionManagerForTrigger(16);
          ss && ss.processTrigger(16, Ls.CreateNew(this._pickedDownMesh, ds))
        }
        if (!xs.ignore) {
          const Bs = new es.j(es.c.POINTERUP, ds, ss);
          if (this._setRayOnPointerInfo(ss, ds), fs.onPointerObservable.notifyObservers(Bs, es.c.POINTERUP), fs.onPointerUp && fs.onPointerUp(ds, ss, es.c.POINTERUP), !xs.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
            let Bs = 0;
            if (xs.singleClick ? Bs = es.c.POINTERTAP : xs.oB && (Bs = es.c.POINTERDOUBLETAP), Bs) {
              const xs = new es.j(Bs, ds, ss);
              fs.onPointerObservable.hasObservers() && fs.onPointerObservable.hasSpecificMask(Bs) && fs.onPointerObservable.notifyObservers(xs, Bs)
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
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Bs = this._scene,
          Gs = Bs.IK();
        fs || (fs = Gs.getInputElement()), this._alreadyAttached && this.detachControl(), fs && (this._alreadyAttachedTo = fs), this._deviceSourceManager = new os(Gs), this._initActionManager = ss => {
          if (!this._meshPickProceed) {
            const ds = Bs.skipPointerUpPicking || 0 === Bs._registeredActions && !this._checkForPicking() && !Bs.onPointerUp ? null : Bs.RN(this._unTranslatedPointerX, this._unTranslatedPointerY, Bs.pointerUpPredicate, Bs.pointerUpFastCheck, Bs.cameraToUseForPointers, Bs.pointerUpTrianglePredicate);
            this._currentPickResult = ds, ds && (ss = ds.hit && ds.pickedMesh ? ds.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
          }
          return ss
        }, this._delayedSimpleClick = (ss, ds, xs) => {
          if ((Date.now() - this._previousStartingPointerTime > Qs.DoubleClickDelay && !this._doubleClickOccured || ss !== this._previousButtonPressed) && (this._doubleClickOccured = !1, ds.singleClick = !0, ds.ignore = !1, this._delayedClicks[ss])) {
            const ds = this._delayedClicks[ss].evt,
              xs = es.c.POINTERTAP,
              fs = new es.j(xs, ds, this._currentPickResult);
            Bs.onPointerObservable.hasObservers() && Bs.onPointerObservable.hasSpecificMask(xs) && Bs.onPointerObservable.notifyObservers(fs, xs), this._delayedClicks[ss] = null
          }
        }, this._initClickEvent = (ss, ds, xs, fs) => {
          const Bs = new Is;
          this._currentPickResult = null;
          let Gs = null,
            Ys = ss.hasSpecificMask(es.c.POINTERPICK) || ds.hasSpecificMask(es.c.POINTERPICK) || ss.hasSpecificMask(es.c.POINTERTAP) || ds.hasSpecificMask(es.c.POINTERTAP) || ss.hasSpecificMask(es.c.POINTERDOUBLETAP) || ds.hasSpecificMask(es.c.POINTERDOUBLETAP);
          !Ys && Rs && (Gs = this._initActionManager(Gs, Bs), Gs && (Ys = Gs.hasPickTriggers));
          let Xs = !1;
          if (Ys = Ys && !this._isMultiTouchGesture, Ys) {
            const Ys = xs.button;
            if (Bs.hasSwiped = this._isPointerSwiping(), !Bs.hasSwiped) {
              let rs = !Qs.ExclusiveDoubleClickMode;
              if (rs || (rs = !ss.hasSpecificMask(es.c.POINTERDOUBLETAP) && !ds.hasSpecificMask(es.c.POINTERDOUBLETAP), rs && !Rs.HasSpecificTrigger(6) && (Gs = this._initActionManager(Gs, Bs), Gs && (rs = !Gs.hasSpecificTrigger(6)))), rs)(Date.now() - this._previousStartingPointerTime > Qs.DoubleClickDelay || Ys !== this._previousButtonPressed) && (Bs.singleClick = !0, fs(Bs, this._currentPickResult), Xs = !0);
              else {
                const ss = {
                  evt: xs,
                  clickInfo: Bs,
                  timeoutId: window.setTimeout(this._delayedSimpleClick.bind(this, Ys, Bs, fs), Qs.DoubleClickDelay)
                };
                this._delayedClicks[Ys] = ss
              }
              let Es = ss.hasSpecificMask(es.c.POINTERDOUBLETAP) || ds.hasSpecificMask(es.c.POINTERDOUBLETAP);
              !Es && Rs.HasSpecificTrigger(6) && (Gs = this._initActionManager(Gs, Bs), Gs && (Es = Gs.hasSpecificTrigger(6))), Es && (Ys === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Qs.DoubleClickDelay && !this._doubleClickOccured ? (Bs.hasSwiped || this._isPointerSwiping() ? (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ys, Qs.ExclusiveDoubleClickMode ? (this._delayedClicks[Ys] && (clearTimeout(this._delayedClicks[Ys]?.timeoutId), this._delayedClicks[Ys] = null), fs(Bs, this._previousPickResult)) : fs(Bs, this._currentPickResult)) : (this._previousStartingPointerTime = 0, this._doubleClickOccured = !0, Bs.oB = !0, Bs.ignore = !1, Qs.ExclusiveDoubleClickMode && this._delayedClicks[Ys] && (clearTimeout(this._delayedClicks[Ys]?.timeoutId), this._delayedClicks[Ys] = null), fs(Bs, this._currentPickResult)), Xs = !0) : (this._doubleClickOccured = !1, this._previousStartingPointerTime = this._startingPointerTime, this._previousStartingPointerPosition.x = this._startingPointerPosition.x, this._previousStartingPointerPosition.y = this._startingPointerPosition.y, this._previousButtonPressed = Ys))
            }
          }
          Xs || fs(Bs, this._currentPickResult)
        }, this._onPointerMove = ss => {
          if (this._updatePointerPosition(ss), this._latestPointerMoveEvents.set(ss.pointerId, {
              event: ss,
              pointerX: this._pointerX,
              pointerY: this._pointerY,
              unTranslatedPointerX: this._unTranslatedPointerX,
              unTranslatedPointerY: this._unTranslatedPointerY
            }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Qs.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Qs.DragMovementThreshold), Gs.isPointerLock && Gs._verifyPointerLock(), this._checkPrePointerObservable(null, ss, ss.inputIndex >= bs.MouseWheelX && ss.inputIndex <= bs.MouseWheelZ ? es.c.POINTERWHEEL : es.c.POINTERMOVE)) return;
          if (!Bs.cameraToUseForPointers && !Bs.activeCamera) return;
          if (Bs.skipPointerMovePicking) return void this._processPointerMove(new ws.c, ss);
          this._ensurePointerMovePredicate();
          const ds = Bs._registeredActions > 0 || Bs.constantlyUpdateMeshUnderPointer ? this._pickMove(ss) : null;
          this._processPointerMove(ds, ss)
        }, this._onPointerDown = ss => {
          const ds = this._activePointerIds.indexOf(-1);
          if (-1 === ds ? this._activePointerIds.push(ss.pointerId) : this._activePointerIds[ds] = ss.pointerId, this._activePointerIdsCount++, this._pickedDownMesh = null, this._meshPickProceed = !1, Qs.ExclusiveDoubleClickMode)
            for (let fs = 0; fs < this._delayedClicks.length; fs++)
              if (this._delayedClicks[fs])
                if (ss.button === fs) clearTimeout(this._delayedClicks[fs]?.timeoutId);
                else {
                  const ss = this._delayedClicks[fs].clickInfo;
                  this._doubleClickOccured = !1, ss.singleClick = !0, ss.ignore = !1;
                  const ds = this._delayedClicks[fs].evt,
                    xs = es.c.POINTERTAP,
                    Gs = new es.j(xs, ds, this._currentPickResult);
                  Bs.onPointerObservable.hasObservers() && Bs.onPointerObservable.hasSpecificMask(xs) && Bs.onPointerObservable.notifyObservers(Gs, xs), this._delayedClicks[fs] = null
                } if (this._updatePointerPosition(ss), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = ss.button), Bs.preventDefaultOnPointerDown && fs && (ss.preventDefault(), fs.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosition.y = this._pointerY, this._startingPointerTime = Date.now(), this._checkPrePointerObservable(null, ss, es.c.POINTERDOWN)) return;
          if (!Bs.cameraToUseForPointers && !Bs.activeCamera) return;
          let xs;
          this._pointerCaptures[ss.pointerId] = !0, Bs.pointerDownPredicate || (Bs.pointerDownPredicate = ss => ss.jL && ss.isVisible && ss.isReady() && ss.isEnabled() && (!Bs.cameraToUseForPointers || 0 !== (Bs.cameraToUseForPointers.layerMask & ss.layerMask))), this._pickedDownMesh = null, xs = Bs.skipPointerDownPicking || 0 === Bs._registeredActions && !this._checkForPicking() && !Bs.onPointerDown ? new ws.c : Bs.RN(this._unTranslatedPointerX, this._unTranslatedPointerY, Bs.pointerDownPredicate, Bs.pointerDownFastCheck, Bs.cameraToUseForPointers, Bs.pointerDownTrianglePredicate), this._processPointerDown(xs, ss)
        }, this._onPointerUp = ss => {
          const ds = this._activePointerIds.indexOf(ss.pointerId); - 1 !== ds && (this._activePointerIds[ds] = -1, this._activePointerIdsCount--, "touch" === ss.pointerType && this._latestPointerMoveEvents.delete(ss.pointerId), this._pickedUpMesh = null, this._meshPickProceed = !1, this._updatePointerPosition(ss), Bs.preventDefaultOnPointerUp && fs && (ss.preventDefault(), fs.focus()), this._initClickEvent(Bs.onPrePointerObservable, Bs.onPointerObservable, ss, ((ds, xs) => {
            if (Bs.onPrePointerObservable.hasObservers() && (this._skipPointerTap = !1, !ds.ignore)) {
              if (this._checkPrePointerObservable(null, ss, es.c.POINTERUP)) return this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1));
              ds.hasSwiped || (ds.singleClick && Bs.onPrePointerObservable.hasSpecificMask(es.c.POINTERTAP) && this._checkPrePointerObservable(null, ss, es.c.POINTERTAP) && (this._skipPointerTap = !0), ds.oB && Bs.onPrePointerObservable.hasSpecificMask(es.c.POINTERDOUBLETAP) && this._checkPrePointerObservable(null, ss, es.c.POINTERDOUBLETAP) && (this._skipPointerTap = !0))
            }
            this._pointerCaptures[ss.pointerId] ? (0 === ss.buttons && (this._pointerCaptures[ss.pointerId] = !1), (Bs.cameraToUseForPointers || Bs.activeCamera) && (Bs.pointerUpPredicate || (Bs.pointerUpPredicate = ss => ss.jL && ss.isVisible && ss.isReady() && ss.isEnabled() && (!Bs.cameraToUseForPointers || 0 !== (Bs.cameraToUseForPointers.layerMask & ss.layerMask))), !this._meshPickProceed && (Rs && Rs.HasTriggers || this._checkForPicking() || Bs.onPointerUp) && this._initActionManager(null, ds), xs || (xs = this._currentPickResult), this._processPointerUp(xs, ss, ds), this._previousPickResult = this._currentPickResult, this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1))) : this._swipeButtonPressed === ss.button && (this._isSwiping = !1, this._swipeButtonPressed = -1)
          })))
        }, this._onKeyDown = ss => {
          const ds = Ts.b.KEYDOWN;
          if (Bs.onPreKeyboardObservable.hasObservers()) {
            const xs = new Ts.f(ds, ss);
            if (Bs.onPreKeyboardObservable.notifyObservers(xs, ds), xs.skipOnKeyboardObservable) return
          }
          if (Bs.onKeyboardObservable.hasObservers()) {
            const xs = new Ts.h(ds, ss);
            Bs.onKeyboardObservable.notifyObservers(xs, ds)
          }
          Bs.actionManager && Bs.actionManager.processTrigger(14, Ls.CreateNewFromScene(Bs, ss))
        }, this._onKeyUp = ss => {
          const ds = Ts.b.KEYUP;
          if (Bs.onPreKeyboardObservable.hasObservers()) {
            const xs = new Ts.f(ds, ss);
            if (Bs.onPreKeyboardObservable.notifyObservers(xs, ds), xs.skipOnKeyboardObservable) return
          }
          if (Bs.onKeyboardObservable.hasObservers()) {
            const xs = new Ts.h(ds, ss);
            Bs.onKeyboardObservable.notifyObservers(xs, ds)
          }
          Bs.actionManager && Bs.actionManager.processTrigger(15, Ls.CreateNewFromScene(Bs, ss))
        }, this._deviceSourceManager.onDeviceConnectedObservable.add((fs => {
          fs.deviceType === Ss.Mouse ? fs.onInputChangedObservable.add((Bs => {
            this._originMouseEvent = Bs, Bs.inputIndex === bs.LeftClick || Bs.inputIndex === bs.MiddleClick || Bs.inputIndex === bs.RightClick || Bs.inputIndex === bs.BrowserBack || Bs.inputIndex === bs.BrowserForward ? ds && 1 === fs.getInput(Bs.inputIndex) ? this._onPointerDown(Bs) : ss && 0 === fs.getInput(Bs.inputIndex) && this._onPointerUp(Bs) : xs && (Bs.inputIndex === bs.Move ? this._onPointerMove(Bs) : Bs.inputIndex !== bs.MouseWheelX && Bs.inputIndex !== bs.MouseWheelY && Bs.inputIndex !== bs.MouseWheelZ || this._onPointerMove(Bs))
          })) : fs.deviceType === Ss.Touch ? fs.onInputChangedObservable.add((Bs => {
            Bs.inputIndex === bs.LeftClick && (ds && 1 === fs.getInput(Bs.inputIndex) ? (this._onPointerDown(Bs), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : ss && 0 === fs.getInput(Bs.inputIndex) && (this._onPointerUp(Bs), 0 === this._activePointerIdsCount && (this._isMultiTouchGesture = !1))), xs && Bs.inputIndex === bs.Move && this._onPointerMove(Bs)
          })) : fs.deviceType === Ss.Keyboard && fs.onInputChangedObservable.add((ss => {
            "keydown" === ss.type ? this._onKeyDown(ss) : "keyup" === ss.type && this._onKeyUp(ss)
          }))
        })), this._alreadyAttached = !0
      }
      detachControl() {
        this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAttachedTo = null, this._latestPointerMoveEvents.clear())
      }
      setPointerOverMesh(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        if (this._meshUnderPointerId[ds] === ss && (!ss || !ss._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
        const Bs = this._meshUnderPointerId[ds];
        let Gs;
        Bs && (Gs = Bs._getActionManagerForTrigger(10), Gs && Gs.processTrigger(10, new Ls(Bs, this._pointerX, this._pointerY, ss, fs, {
          pointerId: ds
        }))), ss ? (this._meshUnderPointerId[ds] = ss, this._pointerOverMesh = ss, Gs = ss._getActionManagerForTrigger(9), Gs && Gs.processTrigger(9, new Ls(ss, this._pointerX, this._pointerY, ss, fs, {
          pointerId: ds,
          pickResult: xs
        }))) : (delete this._meshUnderPointerId[ds], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
          mesh: ss,
          pointerId: ds
        })
      }
      getPointerOverMesh() {
        return this.meshUnderPointer
      }
      _invalidateMesh(ss) {
        this._pointerOverMesh === ss && (this._pointerOverMesh = null), this._pickedDownMesh === ss && (this._pickedDownMesh = null), this._pickedUpMesh === ss && (this._pickedUpMesh = null);
        for (const ds in this._meshUnderPointerId) this._meshUnderPointerId[ds] === ss && delete this._meshUnderPointerId[ds]
      }
    }
    Qs.DragMovementThreshold = 10, Qs.LongPressDelay = 500, Qs.DoubleClickDelay = 300, Qs.ExclusiveDoubleClickMode = !1;
    var ks = xs(43671),
      Ps = xs(40390),
      ns = xs(40990);
    class Ms {
      static get UniqueId() {
        const ss = this._UniqueIdCounter;
        return this._UniqueIdCounter++, ss
      }
    }
    Ms._UniqueIdCounter = 1;
    var ts = xs(43763),
      hs = xs(43916),
      Ds = xs(40280);
    class sj {
      constructor() {
        this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
      }
    }
    var jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj, pj, uj, gj, ej, Rj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd, jd, dd = xs(42004),
      xd = xs(40317);
    const fd = new qs.p,
      Jd = new qs.p;
    var Bd;
    ! function(ss) {
      ss[ss.BackwardCompatible = 0] = "BackwardCompatible", ss[ss.Intermediate = 1] = "Intermediate", ss[ss.Aggressive = 2] = "Aggressive"
    }(Bd || (Bd = {}));
    class Gd {
      static DefaultMaterialFactory(ss) {
        throw (0, gs.h)("StandardMaterial")
      }
      static CollisionCoordinatorFactory() {
        throw (0, gs.h)("DefaultCollisionCoordinator")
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
        for (const ds of this.skeletons) ss = ss.concat(ds.bones);
        return ss
      }
      get animationPropertiesOverride() {
        return this._animationPropertiesOverride
      }
      set animationPropertiesOverride(ss) {
        this._animationPropertiesOverride = ss
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.f_.remove(this._onDisposeObserver), this._onDisposeObserver = this.f_.add(ss)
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
        return Qs.DragMovementThreshold
      }
      static set DragMovementThreshold(ss) {
        Qs.DragMovementThreshold = ss
      }
      static get LongPressDelay() {
        return Qs.LongPressDelay
      }
      static set LongPressDelay(ss) {
        Qs.LongPressDelay = ss
      }
      static get DoubleClickDelay() {
        return Qs.DoubleClickDelay
      }
      static set DoubleClickDelay(ss) {
        Qs.DoubleClickDelay = ss
      }
      static get ExclusiveDoubleClickMode() {
        return Qs.ExclusiveDoubleClickMode
      }
      static set ExclusiveDoubleClickMode(ss) {
        Qs.ExclusiveDoubleClickMode = ss
      }
      get _eyePosition() {
        return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? qs.o.ZeroReadOnly
      }
      bindEyePosition(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this._eyePosition,
          Bs = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
          Gs = this.floatingOriginOffset,
          Ys = fd.set(fs.x, fs.y, fs.z, Bs ? -1 : 1),
          Xs = Ys.subtractFromFloatsToRef(Gs.x, Gs.y, Gs.z, 0, Jd);
        return ss && (xs ? ss.setFloat3(ds, Xs.x, Xs.y, Xs.z) : ss.setVector4(ds, Xs)), Ys
      }
      finalizeSceneUbo() {
        const ss = this.getSceneUniformBuffer(),
          ds = this.bindEyePosition(null),
          xs = this.floatingOriginOffset;
        return ss.updateFloat4("vEyePosition", ds.x - xs.x, ds.y - xs.y, ds.z - xs.z, ds.w), ss.update(), ss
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
        this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), ss && (this._unObserveActiveCameras = (0, Ds.i)(ss, (() => {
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
        return Gd.DefaultMaterialFactory !== Gd._OriginalDefaultMaterialFactory
      }
      get defaultMaterial() {
        return this._defaultMaterial || (this._defaultMaterial = Gd.DefaultMaterialFactory(this)), this._defaultMaterial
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
        return this._collisionCoordinator || (this._collisionCoordinator = Gd.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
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
      GGs(ss) {
        this._components.push(ss), this._transientComponents.push(ss);
        const ds = ss;
        ds.addFromContainer && ds.serialize && this._serializableComponents.push(ds)
      }
      _getComponent(ss) {
        for (const ds of this._components)
          if (ds.name === ss) return ds;
        return null
      }
      get uniqueId() {
        return this._uniqueId
      }
      constructor(ss, ds) {
        this._inputManager = new Qs(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Ps.d(.2, .2, .3, 1), this.onClearColorChangedObservable = new Ys.c, this.ambientColor = new Ps.c(0, 0, 0), this.environmentIntensity = 1, this.iblIntensity = 1, this._performancePriority = 0, this.onScenePerformancePriorityChangedObservable = new Ys.c, this._forceWireframe = !1, this._skipFrustumClipping = !1, this._forcePointsCloud = !1, this.rootNodes = [], this.cameras = [], this.lights = [], this.meshes = [], this.skeletons = [], this.pU = [], this.animations = [], this.animationGroups = [], this.multiMaterials = [], this.materials = [], this.morphTargetManagers = [], this.geometries = [], this.transformNodes = [], this.actionManagers = [], this.objectRenderers = [], this.textures = [], this._environmentTexture = null, this.postProcesses = [], this.effectLayers = [], this.sounds = null, this.layers = [], this.lensFlareSystems = [], this.proceduralTextures = [], this.animationsEnabled = !0, this._animationPropertiesOverride = null, this.useConstantAnimationDeltaTime = !1, this.constantlyUpdateMeshUnderPointer = !1, this.hoverCursor = "pointer", this.defaultCursor = "", this.doNotHandleCursors = !1, this.preventDefaultOnPointerDown = !0, this.preventDefaultOnPointerUp = !0, this.metadata = null, this.reservedDataStore = null, this.disableOfflineSupportExceptionRules = [], this.f_ = new Ys.c, this._onDisposeObserver = null, this.onBeforeRenderObservable = new Ys.c, this._onBeforeRenderObserver = null, this.onAfterRenderObservable = new Ys.c, this.onAfterRenderCameraObservable = new Ys.c, this._onAfterRenderObserver = null, this.onBeforeAnimationsObservable = new Ys.c, this.onAfterAnimationsObservable = new Ys.c, this.onBeforeDrawPhaseObservable = new Ys.c, this.onAfterDrawPhaseObservable = new Ys.c, this.onReadyObservable = new Ys.c, this.onBeforeCameraRenderObservable = new Ys.c, this._onBeforeCameraRenderObserver = null, this.onAfterCameraRenderObservable = new Ys.c, this._onAfterCameraRenderObserver = null, this.onBeforeActiveMeshesEvaluationObservable = new Ys.c, this.onAfterActiveMeshesEvaluationObservable = new Ys.c, this.onBeforeParticlesRenderingObservable = new Ys.c, this.onAfterParticlesRenderingObservable = new Ys.c, this.onDataLoadedObservable = new Ys.c, this.onNewCameraAddedObservable = new Ys.c, this.onCameraRemovedObservable = new Ys.c, this.onNewLightAddedObservable = new Ys.c, this.onLightRemovedObservable = new Ys.c, this.onNewGeometryAddedObservable = new Ys.c, this.onGeometryRemovedObservable = new Ys.c, this.onNewTransformNodeAddedObservable = new Ys.c, this.onTransformNodeRemovedObservable = new Ys.c, this.onNewMeshAddedObservable = new Ys.c, this.onMeshRemovedObservable = new Ys.c, this.onNewSkeletonAddedObservable = new Ys.c, this.onSkeletonRemovedObservable = new Ys.c, this.onNewParticleSystemAddedObservable = new Ys.c, this.onParticleSystemRemovedObservable = new Ys.c, this.onNewAnimationGroupAddedObservable = new Ys.c, this.onAnimationGroupRemovedObservable = new Ys.c, this.onNewMaterialAddedObservable = new Ys.c, this.onNewMultiMaterialAddedObservable = new Ys.c, this.onMaterialRemovedObservable = new Ys.c, this.onMultiMaterialRemovedObservable = new Ys.c, this.onNewTextureAddedObservable = new Ys.c, this.onTextureRemovedObservable = new Ys.c, this.onNewFrameGraphAddedObservable = new Ys.c, this.onFrameGraphRemovedObservable = new Ys.c, this.onNewObjectRendererAddedObservable = new Ys.c, this.onObjectRendererRemovedObservable = new Ys.c, this.onNewPostProcessAddedObservable = new Ys.c, this.onPostProcessRemovedObservable = new Ys.c, this.onNewEffectLayerAddedObservable = new Ys.c, this.onEffectLayerRemovedObservable = new Ys.c, this.onBeforeRenderTargetsRenderObservable = new Ys.c, this.onAfterRenderTargetsRenderObservable = new Ys.c, this.onBeforeStepObservable = new Ys.c, this.onAfterStepObservable = new Ys.c, this.onActiveCameraChanged = new Ys.c, this.onActiveCamerasChanged = new Ys.c, this.onBeforeRenderingGroupObservable = new Ys.c, this.onAfterRenderingGroupObservable = new Ys.c, this.onMeshImportedObservable = new Ys.c, this.onAnimationFileImportedObservable = new Ys.c, this.onEnvironmentTextureChangedObservable = new Ys.c, this.onMeshUnderPointerUpdatedObservable = new Ys.c, this._registeredForLateAnimationBindings = new Xs.b(256), this._pointerPickingConfiguration = new sj, this.onPrePointerObservable = new Ys.c, this.onPointerObservable = new Ys.c, this.onPreKeyboardObservable = new Ys.c, this.onKeyboardObservable = new Ys.c, this._useRightHandedSystem = !1, this._timeAccumulator = 0, this._currentStepId = 0, this._currentInternalStep = 0, this._fogEnabled = !0, this._fogMode = Gd.FOGMODE_NONE, this.fogColor = new Ps.c(.2, .2, .3), this.fogDensity = .1, this.fogStart = 0, this.fogEnd = 1e3, this.needsPreviousWorldMatrices = !1, this._shadowsEnabled = !0, this._lightsEnabled = !0, this._unObserveActiveCameras = null, this._texturesEnabled = !0, this._frameGraph = null, this.frameGraphs = [], this.Kss = !0, this.particlesEnabled = !0, this.spritesEnabled = !0, this._skeletonsEnabled = !0, this.lensFlaresEnabled = !0, this.collisionsEnabled = !0, this.gravity = new qs.o(0, -9.807, 0), this.postProcessesEnabled = !0, this.renderTargetsEnabled = !0, this.dumpNextRenderTargets = !1, this.customRenderTargets = [], this.importedMeshesFiles = [], this.probesEnabled = !0, this._meshesForIntersections = new Xs.b(256), this.proceduralTexturesEnabled = !0, this._totalVertices = new ks.e, this._activeIndices = new ks.e, this._activeParticles = new ks.e, this._activeBones = new ks.e, this._animationTime = 0, this.animationTimeScale = 1, this._renderId = 0, this._frameId = 0, this._renderingMeshEvaluationDepth = 0, this._executeWhenReadyTimeoutId = null, this._intermediateRendering = !1, this._defaultFrameBufferCleared = !1, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1, this._toBeDisposed = new Array(256), this._activeRequests = new Array, this._delayedFileRequests = null, this._pendingData = [], this._isDisposed = !1, this._isDisposing = !1, this._isReadyChecks = [], this.dispatchAllSubMeshesOfActiveMeshes = !1, this._activeMeshes = new Xs.c(256), this._processedMaterials = new Xs.c(256), this._renderTargets = new Xs.b(256), this._materialsRenderTargets = new Xs.b(256), this._activeParticleSystems = new Xs.c(256), this._activeSkeletons = new Xs.b(32), this._softwareSkinnedMeshes = new Xs.b(32), this._activeAnimatables = new Array, this._animationWrites = new Array, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, this._transformMatrix = qs.d.Zero(), this.requireLightSorting = !1, this._components = [], this._serializableComponents = [], this._transientComponents = [], this._beforeCameraUpdateStage = Os.i.Create(), this._beforeClearStage = Os.i.Create(), this._beforeRenderTargetClearStage = Os.i.Create(), this._gatherRenderTargetsStage = Os.i.Create(), this._gatherActiveCameraRenderTargetsStage = Os.i.Create(), this._isReadyForMeshStage = Os.i.Create(), this._beforeEvaluateActiveMeshStage = Os.i.Create(), this._evaluateSubMeshStage = Os.i.Create(), this._preActiveMeshStage = Os.i.Create(), this._cameraDrawRenderTargetStage = Os.i.Create(), this._beforeCameraDrawStage = Os.i.Create(), this._beforeRenderTargetDrawStage = Os.i.Create(), this._beforeRenderingGroupDrawStage = Os.i.Create(), this._beforeRenderingMeshStage = Os.i.Create(), this._afterRenderingMeshStage = Os.i.Create(), this._afterRenderingGroupDrawStage = Os.i.Create(), this._afterCameraDrawStage = Os.i.Create(), this._afterCameraPostProcessStage = Os.i.Create(), this._afterRenderTargetDrawStage = Os.i.Create(), this._afterRenderTargetPostProcessStage = Os.i.Create(), this._afterRenderStage = Os.i.Create(), this._pointerMoveStage = Os.i.Create(), this._pointerDownStage = Os.i.Create(), this._pointerUpStage = Os.i.Create(), this._geometriesByUniqueId = null, this._uniqueId = 0, this._defaultMeshCandidates = {
          data: [],
          length: 0
        }, this._defaultSubMeshCandidates = {
          data: [],
          length: 0
        }, this.onReadyTimeoutObservable = new Ys.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipping = !1, this._skipEvaluateActiveMeshesCompletely = !1, this._freezeActiveMeshesCancel = null, this._useCurrentFrameBuffer = !1, this._allowPostProcessClearColor = !0, this.getDeterministicFrameTime = () => this._engine.getTimeStep(), this._getFloatingOriginScene = () => this._floatingOriginScene, this._registeredActions = 0, this._blockMaterialDirtyMechanism = !1, this._perfCollector = null, this.activeCameras = [], this._uniqueId = this.getUniqueId();
        const xs = {
          useGeometryUniqueIdsMap: !0,
          useMaterialMeshMap: !0,
          useClonedMeshMap: !0,
          virtual: !1,
          defaultCameraLayerMask: 268435455,
          defaultRenderableLayerMask: 268435455,
          ...ds
        };
        this.defaultCameraLayerMask = xs.defaultCameraLayerMask, this.defaultRenderableLayerMask = xs.defaultRenderableLayerMask, ss = this._engine = ss || us.c.LastCreatedEngine, xs.virtual ? ss._virtualScenes.push(this) : (us.c._LastCreatedScene = this, ss.scenes.push(this)), (ss.getCreationOptions().useLargeWorldRendering || ds?.useFloatingOrigin) && ((0, Fs.g)(), this._floatingOriginScene = this, Fs.d.x_ = this._getFloatingOriginScene), this._uid = null, this._renderingManager = new is.b(this), Vs.b && (this.postProcessManager = new Vs.b(this)), (0, ps.i)() && this.attachControl(), this._createUbo(), Ns.e && (this._imageProcessingConfiguration = new Ns.e), this.setDefaultCandidateProviders(), xs.useGeometryUniqueIdsMap && (this._geometriesByUniqueId = {}), this.useMaterialMeshMap = xs.useMaterialMeshMap, this.useClonedMeshMap = xs.useClonedMeshMap, ds && ds.virtual || ss.onNewSceneAddedObservable.notifyObservers(this)
      }
      getClassName() {
        return "Scene"
      }
      _getDefaultMeshCandidates() {
        return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
      }
      _getDefaultSubMeshCandidates(ss) {
        return this._defaultSubMeshCandidates.data = ss.KU, this._defaultSubMeshCandidates.length = ss.KU.length, this._defaultSubMeshCandidates
      }
      setDefaultCandidateProviders() {
        this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ss => this._getDefaultSubMeshCandidates(ss), this.getIntersectingSubMeshCandidates = (ss, ds) => this._getDefaultSubMeshCandidates(ss), this.getCollidingSubMeshCandidates = (ss, ds) => this._getDefaultSubMeshCandidates(ss)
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
      isCachedMaterialInvalid(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        return this._cachedEffect !== ds || this._cachedMaterial !== ss || this._cachedVisibility !== xs
      }
      IK() {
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
      simulatePointerMove(ss, ds) {
        return this._inputManager.simulatePointerMove(ss, ds), this
      }
      simulatePointerDown(ss, ds) {
        return this._inputManager.simulatePointerDown(ss, ds), this
      }
      simulatePointerUp(ss, ds, xs) {
        return this._inputManager.simulatePointerUp(ss, ds, xs), this
      }
      isPointerCaptured() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._inputManager.isPointerCaptured(ss)
      }
      attachControl() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._inputManager.attachControl(ss, ds, xs)
      }
      detachControl() {
        this._inputManager.detachControl()
      }
      isReady() {
        let ss, ds = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._isDisposed) return !1;
        const xs = this.IK(),
          fs = xs.currentRenderPassId;
        xs.currentRenderPassId = this.activeCamera?.renderPassId ?? fs;
        let Bs = !0;
        for (this._pendingData.length > 0 && (Bs = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && Bs && (Bs = this.depthPeelingRenderer.isReady()), ds && (this._processedMaterials.reset(), this._materialsRenderTargets.reset()), ss = 0; ss < this.meshes.length; ss++) {
          const fs = this.meshes[ss];
          if (!fs.KU || 0 === fs.KU.length) continue;
          if (!fs.isReady(!0)) {
            Bs = !1;
            continue
          }
          const Gs = fs.hasThinInstances || "InstancedMesh" === fs.getClassName() || "InstancedLinesMesh" === fs.getClassName() || xs.getCaps().instancedArrays && fs.instances.length > 0;
          for (let ss = 0, ds = this._isReadyForMeshStage; ss < ds.length; ss++) {
            ds[ss].action(fs, Gs) || (Bs = !1)
          }
          if (!ds) continue;
          const Ys = fs.material || this.defaultMaterial;
          if (Ys)
            if (Ys._storeEffectOnSubMeshes)
              for (const ss of fs.KU) {
                const ds = ss.MK();
                ds && ds.hasRenderTargetTextures && null != ds.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ds) && (this._processedMaterials.push(ds), this._materialsRenderTargets.concatWithNoDuplicate(ds.getRenderTargetTextures()))
              } else Ys.hasRenderTargetTextures && null != Ys.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Ys) && (this._processedMaterials.push(Ys), this._materialsRenderTargets.concatWithNoDuplicate(Ys.getRenderTargetTextures()))
        }
        if (ds) {
          for (ss = 0; ss < this._materialsRenderTargets.length; ++ss) {
            this._materialsRenderTargets.data[ss].isReadyForRendering() || (Bs = !1)
          }
          for (ss = 0; ss < this.customRenderTargets.length; ++ss) {
            this.customRenderTargets[ss].isReadyForRendering() || (Bs = !1)
          }
        }
        for (ss = 0; ss < this.geometries.length; ss++) {
          2 === this.geometries[ss].delayLoadState && (Bs = !1)
        }
        if (this.activeCameras && this.activeCameras.length > 0)
          for (const Gs of this.activeCameras) Gs.isReady(!0) || (Bs = !1);
        else this.activeCamera && (this.activeCamera.isReady(!0) || (Bs = !1));
        for (const Gs of this.pU) Gs.isReady() || (Bs = !1);
        if (this.proceduralTexturesEnabled)
          for (const Gs of this.proceduralTextures) Gs.isReady() || (Bs = !1);
        if (this.layers)
          for (const Gs of this.layers) Gs.isReady() || (Bs = !1);
        if (this.effectLayers)
          for (const Gs of this.effectLayers) Gs.isLayerReady() || (Bs = !1);
        for (const Gs of this._isReadyChecks) Gs.isReady() || (Bs = !1);
        return xs.areAllEffectsReady() || (Bs = !1), xs.currentRenderPassId = fs, Bs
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
        const ds = () => {
          ss(), setTimeout((() => {
            this.unregisterBeforeRender(ds)
          }))
        };
        this.registerBeforeRender(ds)
      }
      executeOnceBeforeRender(ss, ds) {
        void 0 !== ds ? setTimeout((() => {
          this._executeOnceBeforeRender(ss)
        }), ds) : this._executeOnceBeforeRender(ss)
      }
      addPendingData(ss) {
        this._pendingData.push(ss)
      }
      removePendingData(ss) {
        const ds = this.isLoading,
          xs = this._pendingData.indexOf(ss); - 1 !== xs && this._pendingData.splice(xs, 1), ds && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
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
        const ds = this._isReadyChecks.indexOf(ss); - 1 !== ds && this._isReadyChecks.splice(ds, 1)
      }
      executeWhenReady(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.onReadyObservable.addOnce(ss), null === this._executeWhenReadyTimeoutId && this._checkIsReady(ds)
      }
      async whenReadyAsync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return await new Promise((ds => {
          this.executeWhenReady((() => {
            ds()
          }), ss)
        }))
      }
      _clearReadynessChecksData() {
        this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
      }
      _checkIsReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Gs.c.Now;
        else if (this.onReadyTimeoutDuration > 0 && Gs.c.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
        if (this.isReady(ss)) return this.onReadyObservable.notifyObservers(this), void this._clearReadynessChecksData();
        this._isDisposed ? this._clearReadynessChecksData() : this._executeWhenReadyTimeoutId = setTimeout((() => {
          this.incrementRenderId(), this._checkIsReady(ss)
        }), 100)
      }
      get animatables() {
        return this._activeAnimatables
      }
      resetLastAnimationTimeFrame() {
        this._animationTimeLast = Gs.c.Now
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
      setTransformMatrix(ss, ds, xs, fs) {
        this._multiviewSceneUboIsActive = !!(xs && fs && this._multiviewSceneUbo), this._viewUpdateFlag === ss.updateFlag && this._projectionUpdateFlag === ds.updateFlag || (this._viewUpdateFlag = ss.updateFlag, this._projectionUpdateFlag = ds.updateFlag, this._viewMatrix = ss, this._projectionMatrix = ds, this._inverseProjectionMatrix || (this._inverseProjectionMatrix = new qs.d), this._projectionMatrix.invertToRef(this._inverseProjectionMatrix), this._viewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._frustumPlanes ? ns.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ns.d.GetPlanes(this._transformMatrix), this._multiviewSceneUboIsActive && this._multiviewSceneUbo.useUbo ? this._updateMultiviewUbo(xs, fs) : this._sceneUbo.useUbo && (this._sceneUbo.Qxs("viewProjection", this._transformMatrix), this._sceneUbo.Qxs("view", this._viewMatrix), this._sceneUbo.Qxs("projection", this._projectionMatrix), this._sceneUbo.Qxs("inverseProjection", this._inverseProjectionMatrix)))
      }
      getSceneUniformBuffer() {
        return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
      }
      createSceneUniformBuffer(ss, ds) {
        const xs = "boolean" === typeof ds ? ds : ds?.trackUBOsInFrame,
          fs = new Ks.c(this._engine, void 0, !1, ss ?? "Dw", void 0, xs);
        return fs.addUniform("viewProjection", 16), fs.addUniform("view", 16), fs.addUniform("projection", 16), fs.addUniform("vEyePosition", 4), fs.addUniform("inverseProjection", 16), fs
      }
      setSceneUniformBuffer(ss) {
        this._sceneUbo = ss, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
      }
      get floatingOriginMode() {
        return void 0 !== this._floatingOriginScene
      }
      get floatingOriginOffset() {
        return this.floatingOriginMode ? this._eyePosition : qs.o.ZeroReadOnly
      }
      getUniqueId() {
        return Ms.UniqueId
      }
      SGs(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this._blockEntityCollection && (this.meshes.push(ss), ss._resyncLightSources(), ss.parent || ss._addToSceneRootNodes(), Bs.b.SetImmediate((() => {
            this.onNewMeshAddedObservable.notifyObservers(ss)
          })), ds)) {
          const ds = ss.getChildMeshes();
          for (const ss of ds) this.SGs(ss)
        }
      }
      N_(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this.meshes.indexOf(ss);
        if (-1 !== xs && (this.meshes.splice(xs, 1), ss.parent || ss._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ss), this.onMeshRemovedObservable.notifyObservers(ss), ds) {
          const ds = ss.getChildMeshes();
          for (const ss of ds) this.N_(ss)
        }
        return xs
      }
      addTransformNode(ss) {
        this._blockEntityCollection || ss.x_() === this && -1 !== ss._indexInSceneTransformNodesArray || (ss._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ss), ss.parent || ss._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable.notifyObservers(ss))
      }
      removeTransformNode(ss) {
        const ds = ss._indexInSceneTransformNodesArray;
        if (-1 !== ds) {
          if (ds !== this.transformNodes.length - 1) {
            const ss = this.transformNodes[this.transformNodes.length - 1];
            this.transformNodes[ds] = ss, ss._indexInSceneTransformNodesArray = ds
          }
          ss._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), ss.parent || ss._removeFromSceneRootNodes()
        }
        return this.onTransformNodeRemovedObservable.notifyObservers(ss), ds
      }
      removeSkeleton(ss) {
        const ds = this.skeletons.indexOf(ss);
        return -1 !== ds && (this.skeletons.splice(ds, 1), this.onSkeletonRemovedObservable.notifyObservers(ss), this._executeActiveContainerCleanup(this._activeSkeletons)), ds
      }
      removeMorphTargetManager(ss) {
        const ds = this.morphTargetManagers.indexOf(ss);
        return -1 !== ds && this.morphTargetManagers.splice(ds, 1), ds
      }
      removeLight(ss) {
        const ds = this.lights.indexOf(ss);
        if (-1 !== ds) {
          for (const ds of this.meshes) ds._removeLightSource(ss, !1);
          this.lights.splice(ds, 1), this.sortLightsByPriority(), ss.parent || ss._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ss)
        }
        return ds
      }
      removeCamera(ss) {
        const ds = this.cameras.indexOf(ss);
        if (-1 !== ds && (this.cameras.splice(ds, 1), ss.parent || ss._removeFromSceneRootNodes()), this.activeCameras) {
          const ds = this.activeCameras.indexOf(ss); - 1 !== ds && this.activeCameras.splice(ds, 1)
        }
        return this.activeCamera === ss && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(ss), ds
      }
      removeParticleSystem(ss) {
        const ds = this.pU.indexOf(ss);
        return -1 !== ds && (this.pU.splice(ds, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ss), ds
      }
      removeAnimation(ss) {
        const ds = this.animations.indexOf(ss);
        return -1 !== ds && this.animations.splice(ds, 1), ds
      }
      stopAnimation(ss, ds, xs) {}
      removeAnimationGroup(ss) {
        const ds = this.animationGroups.indexOf(ss);
        return -1 !== ds && this.animationGroups.splice(ds, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ss), ds
      }
      removeMultiMaterial(ss) {
        const ds = this.multiMaterials.indexOf(ss);
        return -1 !== ds && this.multiMaterials.splice(ds, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ss), ds
      }
      removeMaterial(ss) {
        const ds = ss._indexInSceneMaterialArray;
        if (-1 !== ds && ds < this.materials.length) {
          if (ds !== this.materials.length - 1) {
            const ss = this.materials[this.materials.length - 1];
            this.materials[ds] = ss, ss._indexInSceneMaterialArray = ds
          }
          ss._indexInSceneMaterialArray = -1, this.materials.pop()
        }
        return this.onMaterialRemovedObservable.notifyObservers(ss), ds
      }
      removeActionManager(ss) {
        const ds = this.actionManagers.indexOf(ss);
        return -1 !== ds && this.actionManagers.splice(ds, 1), ds
      }
      removeTexture(ss) {
        const ds = this.textures.indexOf(ss);
        return -1 !== ds && this.textures.splice(ds, 1), this.onTextureRemovedObservable.notifyObservers(ss), ds
      }
      removeFrameGraph(ss) {
        const ds = this.frameGraphs.indexOf(ss);
        return -1 !== ds && this.frameGraphs.splice(ds, 1), this.onFrameGraphRemovedObservable.notifyObservers(ss), ds
      }
      removeObjectRenderer(ss) {
        const ds = this.objectRenderers.indexOf(ss);
        return -1 !== ds && this.objectRenderers.splice(ds, 1), this.onObjectRendererRemovedObservable.notifyObservers(ss), ds
      }
      removePostProcess(ss) {
        const ds = this.postProcesses.indexOf(ss);
        return -1 !== ds && this.postProcesses.splice(ds, 1), this.onPostProcessRemovedObservable.notifyObservers(ss), ds
      }
      removeEffectLayer(ss) {
        const ds = this.effectLayers.indexOf(ss);
        return -1 !== ds && this.effectLayers.splice(ds, 1), this.onEffectLayerRemovedObservable.notifyObservers(ss), ds
      }
      addLight(ss) {
        if (!this._blockEntityCollection) {
          this.lights.push(ss), this.sortLightsByPriority(), ss.parent || ss._addToSceneRootNodes();
          for (const ds of this.meshes) - 1 === ds.lightSources.indexOf(ss) && (ds.lightSources.push(ss), ds._resyncLightSources());
          Bs.b.SetImmediate((() => {
            this.onNewLightAddedObservable.notifyObservers(ss)
          }))
        }
      }
      sortLightsByPriority() {
        this.requireLightSorting && this.lights.sort(hs.d.CompareLightsPriority)
      }
      addCamera(ss) {
        this._blockEntityCollection || (this.cameras.push(ss), Bs.b.SetImmediate((() => {
          this.onNewCameraAddedObservable.notifyObservers(ss)
        })), ss.parent || ss._addToSceneRootNodes())
      }
      addSkeleton(ss) {
        this._blockEntityCollection || (this.skeletons.push(ss), Bs.b.SetImmediate((() => {
          this.onNewSkeletonAddedObservable.notifyObservers(ss)
        })))
      }
      addParticleSystem(ss) {
        this._blockEntityCollection || (this.pU.push(ss), Bs.b.SetImmediate((() => {
          this.onNewParticleSystemAddedObservable.notifyObservers(ss)
        })))
      }
      addAnimation(ss) {
        this._blockEntityCollection || this.animations.push(ss)
      }
      addAnimationGroup(ss) {
        this._blockEntityCollection || (this.animationGroups.push(ss), Bs.b.SetImmediate((() => {
          this.onNewAnimationGroupAddedObservable.notifyObservers(ss)
        })))
      }
      addMultiMaterial(ss) {
        this._blockEntityCollection || (this.multiMaterials.push(ss), Bs.b.SetImmediate((() => {
          this.onNewMultiMaterialAddedObservable.notifyObservers(ss)
        })))
      }
      addMaterial(ss) {
        this._blockEntityCollection || ss.x_() === this && -1 !== ss._indexInSceneMaterialArray || (ss._indexInSceneMaterialArray = this.materials.length, this.materials.push(ss), Bs.b.SetImmediate((() => {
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
        this.frameGraphs.push(ss), Bs.b.SetImmediate((() => {
          this.onNewFrameGraphAddedObservable.notifyObservers(ss)
        }))
      }
      addObjectRenderer(ss) {
        this.objectRenderers.push(ss), Bs.b.SetImmediate((() => {
          this.onNewObjectRendererAddedObservable.notifyObservers(ss)
        }))
      }
      addPostProcess(ss) {
        this._blockEntityCollection || (this.postProcesses.push(ss), Bs.b.SetImmediate((() => {
          this.onNewPostProcessAddedObservable.notifyObservers(ss)
        })))
      }
      addEffectLayer(ss) {
        this._blockEntityCollection || (this.effectLayers.push(ss), Bs.b.SetImmediate((() => {
          this.onNewEffectLayerAddedObservable.notifyObservers(ss)
        })))
      }
      switchActiveCamera(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._engine.getInputElement() && (this.activeCamera && this.activeCamera.detachControl(), this.activeCamera = ss, ds && ss.attachControl())
      }
      setActiveCameraById(ss) {
        const ds = this.getCameraById(ss);
        return ds ? (this.activeCamera = ds, ds) : null
      }
      setActiveCameraByName(ss) {
        const ds = this.getCameraByName(ss);
        return ds ? (this.activeCamera = ds, ds) : null
      }
      getAnimationGroupByName(ss) {
        for (let ds = 0; ds < this.animationGroups.length; ds++)
          if (this.animationGroups[ds].name === ss) return this.animationGroups[ds];
        return null
      }
      _getMaterial(ss, ds) {
        for (let xs = 0; xs < this.materials.length; xs++) {
          const ss = this.materials[xs];
          if (ds(ss)) return ss
        }
        if (ss)
          for (let xs = 0; xs < this.multiMaterials.length; xs++) {
            const ss = this.multiMaterials[xs];
            if (ds(ss)) return ss
          }
        return null
      }
      getMaterialByUniqueID(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.getMaterialByUniqueId(ss, ds)
      }
      getMaterialByUniqueId(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ds, (ds => ds.uniqueId === ss))
      }
      getMaterialById(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ds, (ds => ds.id === ss))
      }
      getMaterialByName(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this._getMaterial(ds, (ds => ds.name === ss))
      }
      getLastMaterialById(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        for (let xs = this.materials.length - 1; xs >= 0; xs--)
          if (this.materials[xs].id === ss) return this.materials[xs];
        if (ds)
          for (let xs = this.multiMaterials.length - 1; xs >= 0; xs--)
            if (this.multiMaterials[xs].id === ss) return this.multiMaterials[xs];
        return null
      }
      getTextureByUniqueId(ss) {
        for (let ds = 0; ds < this.textures.length; ds++)
          if (this.textures[ds].uniqueId === ss) return this.textures[ds];
        return null
      }
      getTextureByName(ss) {
        for (let ds = 0; ds < this.textures.length; ds++)
          if (this.textures[ds].name === ss) return this.textures[ds];
        return null
      }
      getCameraById(ss) {
        for (let ds = 0; ds < this.cameras.length; ds++)
          if (this.cameras[ds].id === ss) return this.cameras[ds];
        return null
      }
      getCameraByUniqueId(ss) {
        for (let ds = 0; ds < this.cameras.length; ds++)
          if (this.cameras[ds].uniqueId === ss) return this.cameras[ds];
        return null
      }
      getCameraByName(ss) {
        for (let ds = 0; ds < this.cameras.length; ds++)
          if (this.cameras[ds].name === ss) return this.cameras[ds];
        return null
      }
      getBoneById(ss) {
        for (let ds = 0; ds < this.skeletons.length; ds++) {
          const xs = this.skeletons[ds];
          for (let ds = 0; ds < xs.bones.length; ds++)
            if (xs.bones[ds].id === ss) return xs.bones[ds]
        }
        return null
      }
      getBoneByName(ss) {
        for (let ds = 0; ds < this.skeletons.length; ds++) {
          const xs = this.skeletons[ds];
          for (let ds = 0; ds < xs.bones.length; ds++)
            if (xs.bones[ds].name === ss) return xs.bones[ds]
        }
        return null
      }
      getLightByName(ss) {
        for (let ds = 0; ds < this.lights.length; ds++)
          if (this.lights[ds].name === ss) return this.lights[ds];
        return null
      }
      getLightById(ss) {
        for (let ds = 0; ds < this.lights.length; ds++)
          if (this.lights[ds].id === ss) return this.lights[ds];
        return null
      }
      getLightByUniqueId(ss) {
        for (let ds = 0; ds < this.lights.length; ds++)
          if (this.lights[ds].uniqueId === ss) return this.lights[ds];
        return null
      }
      getParticleSystemById(ss) {
        for (let ds = 0; ds < this.pU.length; ds++)
          if (this.pU[ds].id === ss) return this.pU[ds];
        return null
      }
      getGeometryById(ss) {
        for (let ds = 0; ds < this.geometries.length; ds++)
          if (this.geometries[ds].id === ss) return this.geometries[ds];
        return null
      }
      _getGeometryByUniqueId(ss) {
        if (this._geometriesByUniqueId) {
          const ds = this._geometriesByUniqueId[ss];
          if (void 0 !== ds) return this.geometries[ds]
        } else
          for (let ds = 0; ds < this.geometries.length; ds++)
            if (this.geometries[ds].uniqueId === ss) return this.geometries[ds];
        return null
      }
      getFrameGraphByName(ss) {
        for (let ds = 0; ds < this.frameGraphs.length; ds++)
          if (this.frameGraphs[ds].name === ss) return this.frameGraphs[ds];
        return null
      }
      pushGeometry(ss, ds) {
        return !(!ds && this._getGeometryByUniqueId(ss.uniqueId)) && (this.addGeometry(ss), Bs.b.SetImmediate((() => {
          this.onNewGeometryAddedObservable.notifyObservers(ss)
        })), !0)
      }
      removeGeometry(ss) {
        let ds;
        if (this._geometriesByUniqueId) {
          if (ds = this._geometriesByUniqueId[ss.uniqueId], void 0 === ds) return !1
        } else if (ds = this.geometries.indexOf(ss), ds < 0) return !1;
        if (ds !== this.geometries.length - 1) {
          const ss = this.geometries[this.geometries.length - 1];
          ss && (this.geometries[ds] = ss, this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = ds))
        }
        return this._geometriesByUniqueId && (this._geometriesByUniqueId[ss.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ss), !0
      }
      getGeometries() {
        return this.geometries
      }
      getMeshById(ss) {
        for (let ds = 0; ds < this.meshes.length; ds++)
          if (this.meshes[ds].id === ss) return this.meshes[ds];
        return null
      }
      getMeshesById(ss) {
        return this.meshes.filter((function(ds) {
          return ds.id === ss
        }))
      }
      getTransformNodeById(ss) {
        for (let ds = 0; ds < this.transformNodes.length; ds++)
          if (this.transformNodes[ds].id === ss) return this.transformNodes[ds];
        return null
      }
      getTransformNodeByUniqueId(ss) {
        for (let ds = 0; ds < this.transformNodes.length; ds++)
          if (this.transformNodes[ds].uniqueId === ss) return this.transformNodes[ds];
        return null
      }
      getTransformNodesById(ss) {
        return this.transformNodes.filter((function(ds) {
          return ds.id === ss
        }))
      }
      getMeshByUniqueId(ss) {
        for (let ds = 0; ds < this.meshes.length; ds++)
          if (this.meshes[ds].uniqueId === ss) return this.meshes[ds];
        return null
      }
      getLastMeshById(ss) {
        for (let ds = this.meshes.length - 1; ds >= 0; ds--)
          if (this.meshes[ds].id === ss) return this.meshes[ds];
        return null
      }
      getLastTransformNodeById(ss) {
        for (let ds = this.transformNodes.length - 1; ds >= 0; ds--)
          if (this.transformNodes[ds].id === ss) return this.transformNodes[ds];
        return null
      }
      getLastEntryById(ss) {
        let ds;
        for (ds = this.meshes.length - 1; ds >= 0; ds--)
          if (this.meshes[ds].id === ss) return this.meshes[ds];
        for (ds = this.transformNodes.length - 1; ds >= 0; ds--)
          if (this.transformNodes[ds].id === ss) return this.transformNodes[ds];
        for (ds = this.cameras.length - 1; ds >= 0; ds--)
          if (this.cameras[ds].id === ss) return this.cameras[ds];
        for (ds = this.lights.length - 1; ds >= 0; ds--)
          if (this.lights[ds].id === ss) return this.lights[ds];
        for (ds = this.skeletons.length - 1; ds >= 0; ds--) {
          const xs = this.skeletons[ds];
          for (let ds = xs.bones.length - 1; ds >= 0; ds--)
            if (xs.bones[ds].id === ss) return xs.bones[ds]
        }
        return null
      }
      getNodeById(ss) {
        const ds = this.getMeshById(ss);
        if (ds) return ds;
        const xs = this.getTransformNodeById(ss);
        if (xs) return xs;
        const fs = this.getLightById(ss);
        if (fs) return fs;
        const Bs = this.getCameraById(ss);
        if (Bs) return Bs;
        const Gs = this.getBoneById(ss);
        return Gs || null
      }
      getNodeByName(ss) {
        const ds = this.getMeshByName(ss);
        if (ds) return ds;
        const xs = this.getTransformNodeByName(ss);
        if (xs) return xs;
        const fs = this.getLightByName(ss);
        if (fs) return fs;
        const Bs = this.getCameraByName(ss);
        if (Bs) return Bs;
        const Gs = this.getBoneByName(ss);
        return Gs || null
      }
      getMeshByName(ss) {
        for (let ds = 0; ds < this.meshes.length; ds++)
          if (this.meshes[ds].name === ss) return this.meshes[ds];
        return null
      }
      getTransformNodeByName(ss) {
        for (let ds = 0; ds < this.transformNodes.length; ds++)
          if (this.transformNodes[ds].name === ss) return this.transformNodes[ds];
        return null
      }
      getLastSkeletonById(ss) {
        for (let ds = this.skeletons.length - 1; ds >= 0; ds--)
          if (this.skeletons[ds].id === ss) return this.skeletons[ds];
        return null
      }
      getSkeletonByUniqueId(ss) {
        for (let ds = 0; ds < this.skeletons.length; ds++)
          if (this.skeletons[ds].uniqueId === ss) return this.skeletons[ds];
        return null
      }
      getSkeletonById(ss) {
        for (let ds = 0; ds < this.skeletons.length; ds++)
          if (this.skeletons[ds].id === ss) return this.skeletons[ds];
        return null
      }
      getSkeletonByName(ss) {
        for (let ds = 0; ds < this.skeletons.length; ds++)
          if (this.skeletons[ds].name === ss) return this.skeletons[ds];
        return null
      }
      getMorphTargetManagerById(ss) {
        for (let ds = 0; ds < this.morphTargetManagers.length; ds++)
          if (this.morphTargetManagers[ds].uniqueId === ss) return this.morphTargetManagers[ds];
        return null
      }
      getMorphTargetById(ss) {
        for (let ds = 0; ds < this.morphTargetManagers.length; ++ds) {
          const xs = this.morphTargetManagers[ds];
          for (let ds = 0; ds < xs.numTargets; ++ds) {
            const fs = xs.getTarget(ds);
            if (fs.id === ss) return fs
          }
        }
        return null
      }
      getMorphTargetByName(ss) {
        for (let ds = 0; ds < this.morphTargetManagers.length; ++ds) {
          const xs = this.morphTargetManagers[ds];
          for (let ds = 0; ds < xs.numTargets; ++ds) {
            const fs = xs.getTarget(ds);
            if (fs.name === ss) return fs
          }
        }
        return null
      }
      getPostProcessByName(ss) {
        for (let ds = 0; ds < this.postProcesses.length; ++ds) {
          const xs = this.postProcesses[ds];
          if (xs.name === ss) return xs
        }
        return null
      }
      isActiveMesh(ss) {
        return -1 !== this._activeMeshes.indexOf(ss)
      }
      get uid() {
        return this._uid || (this._uid = fs.f.RandomId()), this._uid
      }
      addExternalData(ss, ds) {
        return this._externalData || (this._externalData = new rs), this._externalData.add(ss, ds)
      }
      getExternalData(ss) {
        return this._externalData ? this._externalData.get(ss) : null
      }
      getOrAddExternalDataWithFactory(ss, ds) {
        return this._externalData || (this._externalData = new rs), this._externalData.getOrAddWithFactory(ss, ds)
      }
      removeExternalData(ss) {
        return this._externalData.remove(ss)
      }
      _evaluateSubMesh(ss, ds, xs, fs) {
        if (fs || ss.isInFrustum(this._frustumPlanes)) {
          for (let fs = 0, Bs = this._evaluateSubMeshStage; fs < Bs.length; fs++) {
            Bs[fs].action(ds, ss)
          }
          const xs = ss.MK();
          null !== xs && void 0 !== xs && (xs.hasRenderTargetTextures && null != xs.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(xs) && (this._processedMaterials.push(xs), this._materialsRenderTargets.concatWithNoDuplicate(xs.getRenderTargetTextures())), this._renderingManager.dispatch(ss, ds, xs))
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
            const ds = this.activeCameras[ss];
            ds && ds._activeMeshes && ds._activeMeshes.dispose()
          }
      }
      freeRenderingGroups() {
        if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
          for (let ss = 0; ss < this.textures.length; ss++) {
            const ds = this.textures[ss];
            ds && ds.renderList && ds.freeRenderingGroups()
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
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.frameGraph) {
          this._renderWithFrameGraph(!0, !1, !0);
          const Ys = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ss of Ys) ss.objectRenderer._freezeActiveMeshes(fs);
          return this._freezeActiveMeshesCancel = (0, Bs.e)((() => {
            let ss = !0,
              ds = !0;
            for (const xs of Ys) ss && (ss = xs.objectRenderer._isFrozen), ds && (ds = null !== xs.objectRenderer._freezeActiveMeshesCancel);
            if (ss) return !0;
            if (!ds) throw new Error("Freezing active meshes was cancelled");
            return !1
          }), (() => {
            this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Gs, this._skipEvaluateActiveMeshesCompletely = ss, ds?.()
          }), ((ss, ds) => {
            if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), ds) {
              const ds = "Scene: Timeout while waiting for meshes to be frozen.";
              xs ? xs(ds) : (dd.d.Error(ds), ss && dd.d.Error(ss))
            } else {
              const ds = "Scene: An unexpected error occurred while trying to freeze active meshes.";
              xs ? xs(ds) : (dd.d.Error(ds), ss && (dd.d.Error(ss), ss.stack && dd.d.Error(ss.stack)))
            }
          })), this
        }
        return this.executeWhenReady((() => {
          if (this.activeCamera) {
            if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Gs, this._skipEvaluateActiveMeshesCompletely = ss, fs)
              for (let ss = 0; ss < this._activeMeshes.length; ss++) this._activeMeshes.data[ss]._freeze();
            ds && ds()
          } else xs && xs("No active camera found")
        })), this
      }
      unfreezeActiveMeshes() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const ds = this.meshes[ss];
          ds._internalAbstractMeshDataInfo && (ds._internalAbstractMeshDataInfo._isActive = !1)
        }
        if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
          const ss = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
          for (const ds of ss) ds.objectRenderer._unfreezeActiveMeshes()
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
            for (let ds = 0; ds < ss; ds++) {
              this._activeMeshes.data[ds].computeWorldMatrix()
            }
          }
          if (this._activeParticleSystems) {
            const ss = this._activeParticleSystems.length;
            for (let ds = 0; ds < ss; ds++) this._activeParticleSystems.data[ds].animate()
          }
          return void this._renderingManager.resetSprites()
        }
        if (!this.activeCamera) return;
        this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset(), this._materialsRenderTargets.reset();
        for (let Bs = 0, Gs = this._beforeEvaluateActiveMeshStage; Bs < Gs.length; Bs++) {
          Gs[Bs].action()
        }
        const ss = this.getActiveMeshCandidates(),
          ds = ss.length,
          xs = ks.e.Enabled,
          fs = this.customLODSelector;
        for (let Bs = 0; Bs < ds; Bs++) {
          const ds = ss.data[Bs],
            Gs = !fs && !ds.J_ && !ds._internalMeshDataInfo?._LODLevels.length;
          let Ys, Xs;
          if ((Gs || (Ys = ds._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Ys ? Ys[1] = -1 : (Ys = [ds, -1], ds._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Ys))), !ds.isBlocked) && (xs && this._totalVertices.addCount(ds.getTotalVertices(), !1), ds.isReady() && ds.isEnabled() && !ds.yE.hasAZeroComponent)) {
            if (ds.computeWorldMatrix(), ds.actionManager && ds.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(ds), Gs) Xs = ds;
            else if (Xs = fs ? fs(ds, this.activeCamera) : ds.getLOD(this.activeCamera), Ys[0] = Xs, Ys[1] = this._frameId, void 0 === Xs || null === Xs) continue;
            if (Xs !== ds && 0 !== Xs.billboardMode && Xs.computeWorldMatrix(), ds._preActivate(), ds.isVisible && ds.visibility > 0 && 0 !== (ds.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || ds.QK || ds.isInFrustum(this._frustumPlanes))) {
              this._activeMeshes.push(ds), this.activeCamera._activeMeshes.push(ds), Xs !== ds && Xs._activate(this._renderId, !1);
              for (let ss = 0, xs = this._preActiveMeshStage; ss < xs.length; ss++) {
                xs[ss].action(ds)
              }
              ds._activate(this._renderId, !1) && (ds.J_ ? ds._internalAbstractMeshDataInfo._actAsRegularMesh && (Xs = ds) : Xs._internalAbstractMeshDataInfo._onlyForInstances = !1, Xs._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(ds, Xs)), ds._postActivate()
            }
          }
        }
        if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
          this.onBeforeParticlesRenderingObservable.notifyObservers(this);
          for (let ss = 0; ss < this.pU.length; ss++) {
            const ds = this.pU[ss];
            if (!ds.isStarted() || !ds.emitter) continue;
            const xs = ds.emitter;
            xs.position && !xs.isEnabled() || (this._activeParticleSystems.push(ds), ds.animate(), this._renderingManager.dispatchParticles(ds))
          }
          this.onAfterParticlesRenderingObservable.notifyObservers(this)
        }
      }
      _prepareSkeleton(ss) {
        this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameGraph && ss.applySkeleton(ss.skeleton))
      }
      _activeMesh(ss, ds) {
        this._prepareSkeleton(ds);
        let xs = ss.LEs || ss.J_ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || ds.QK;
        if (ds && ds.KU && ds.KU.length > 0) {
          const fs = this.getActiveSubMeshCandidates(ds),
            Bs = fs.length;
          xs = xs || 1 === Bs;
          for (let Gs = 0; Gs < Bs; Gs++) {
            const Bs = fs.data[Gs];
            this._evaluateSubMesh(Bs, ds, ss, xs)
          }
        }
      }
      updateTransformMatrix(ss) {
        const ds = this.activeCamera;
        if (ds)
          if (ds._renderingMultiview) {
            const xs = ds._rigCameras[0],
              fs = ds._rigCameras[1];
            this.setTransformMatrix(xs.getViewMatrix(), xs.getProjectionMatrix(ss), fs.getViewMatrix(), fs.getProjectionMatrix(ss))
          } else this.setTransformMatrix(ds.getViewMatrix(), ds.getProjectionMatrix(ss))
      }
      _bindFrameBuffer(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer()), ds && this._clearFrameBuffer(ss)
      }
      _clearFrameBuffer(ss) {
        if (ss && ss._multiviewTexture);
        else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
          const ds = ss.outputRenderTarget;
          ds.onClearObservable.hasObservers() ? ds.onClearObservable.notifyObservers(this._engine) : ds.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(ds.clearColor || this._clearColor, !ds._cleared, !0, !0), ds._cleared = !0)
        } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
      }
      _renderForCamera(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (ss && ss._skipRendering) return;
        const Bs = this._engine;
        if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
        if (Bs.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && xs) {
          let ds = !0;
          ss._renderingMultiview && ss.outputRenderTarget && (ds = ss.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, ss.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), ss._renderingMultiview && ss.outputRenderTarget && (ss.outputRenderTarget.skipInitialClear = ds)
        }
        this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = ss.outputRenderTarget?.renderPassId ?? ss.renderPassId ?? 0, this._evaluateActiveMeshes();
        for (let fs = 0; fs < this._softwareSkinnedMeshes.length; fs++) {
          const ss = this._softwareSkinnedMeshes.data[fs];
          ss.applySkeleton(ss.skeleton)
        }
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), ss.customRenderTargets && ss.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ss.customRenderTargets), ds && ds.customRenderTargets && ds.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(ds.customRenderTargets), this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture);
        for (let fs = 0, Xs = this._gatherActiveCameraRenderTargetsStage; fs < Xs.length; fs++) {
          Xs[fs].action(this._renderTargets)
        }
        let Gs = !1;
        if (this.renderTargetsEnabled) {
          let ss;
          if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
            fs.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
            const ds = this.getBoundingBoxRenderer?.();
            for (let xs = 0; xs < this._renderTargets.length; xs++) {
              const fs = this._renderTargets.data[xs];
              if (fs._shouldRender()) {
                this._renderId++;
                const xs = fs.activeCamera && fs.activeCamera !== this.activeCamera;
                ds && !ss && (ss = ds.renderList.length > 0 ? ds.renderList.data.slice() : [], ss.length = ds.renderList.length), fs.render(xs, this.dumpNextRenderTargets), Gs = !0
              }
            }
            ds && ss && (ds.renderList.data = ss, ds.renderList.length = ss.length), fs.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
          }
          if (this._cameraDrawRenderTargetStage.length > 0) {
            const ds = this.getBoundingBoxRenderer?.();
            ds && !ss && (ss = ds.renderList.length > 0 ? ds.renderList.data.slice() : [], ss.length = ds.renderList.length);
            for (let ss = 0, xs = this._cameraDrawRenderTargetStage; ss < xs.length; ss++) {
              Gs = xs[ss].action(this.activeCamera) || Gs
            }
            ds && ss && (ds.renderList.data = ss, ds.renderList.length = ss.length)
          }
          this._intermediateRendering = !1
        }
        Gs && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ss._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame();
        for (let fs = 0, Xs = this._beforeCameraDrawStage; fs < Xs.length; fs++) {
          Xs[fs].action(this.activeCamera)
        }
        this.onBeforeDrawPhaseObservable.notifyObservers(this);
        const Ys = Bs.snapshotRendering && 1 === Bs.snapshotRenderingMode;
        Ys && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Ys), this.onAfterDrawPhaseObservable.notifyObservers(this);
        for (let fs = 0, Xs = this._afterCameraDrawStage; fs < Xs.length; fs++) {
          Xs[fs].action(this.activeCamera)
        }
        if (this.postProcessManager && !ss._multiviewTexture) {
          const ds = ss.outputRenderTarget ? ss.outputRenderTarget.renderTarget : void 0;
          this.postProcessManager._finalizeFrame(ss.isIntermediate, ds)
        }
        for (let fs = 0, Xs = this._afterCameraPostProcessStage; fs < Xs.length; fs++) {
          Xs[fs].action(this.activeCamera)
        }
        this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
      }
      _processSubCameras(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, ds), void this.onAfterRenderCameraObservable.notifyObservers(ss);
        if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
        else {
          this.onBeforeCameraRenderObservable.notifyObservers(ss);
          for (let ds = 0; ds < ss._rigCameras.length; ds++) this._renderForCamera(ss._rigCameras[ds], ss)
        }
        this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
      }
      _checkIntersections() {
        for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
          const ds = this._meshesForIntersections.data[ss];
          if (ds.actionManager)
            for (let ss = 0; ds.actionManager && ss < ds.actionManager.actions.length; ss++) {
              const xs = ds.actionManager.actions[ss];
              if (12 === xs.trigger || 13 === xs.trigger) {
                const ss = xs.getTriggerParameter(),
                  fs = ss.mesh ? ss.mesh : ss,
                  Bs = fs.qEs(ds, ss.usePreciseIntersection),
                  Gs = ds._intersectionsInProgress.indexOf(fs);
                Bs && -1 === Gs ? 12 === xs.trigger ? (xs._executeCurrent(Ls.CreateNew(ds, void 0, fs)), ds._intersectionsInProgress.push(fs)) : 13 === xs.trigger && ds._intersectionsInProgress.push(fs) : !Bs && Gs > -1 && (13 === xs.trigger && xs._executeCurrent(Ls.CreateNew(ds, void 0, fs)), ds.actionManager.hasSpecificTrigger(13, (ss => {
                  const ds = ss.mesh ? ss.mesh : ss;
                  return fs === ds
                })) && 13 !== xs.trigger || ds._intersectionsInProgress.splice(Gs, 1))
              }
            }
        }
      }
      _advancePhysicsEngineStep(ss) {}
      _animate(ss) {}
      animate() {
        if (this._engine.isDeterministicLockStep()) {
          let ss = Math.max(Gd.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Gd.MaxDeltaTime)) + this._timeAccumulator;
          const ds = this._engine.getTimeStep(),
            xs = 1e3 / ds / 1e3;
          let fs = 0;
          const Bs = this._engine.getLockstepMaxSteps();
          let Gs = Math.floor(ss / ds);
          for (Gs = Math.min(Gs, Bs); ss > 0 && fs < Gs;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = ds * xs, this._animate(ds), this.onAfterAnimationsObservable.notifyObservers(this), this.Kss && this._advancePhysicsEngineStep(ds), this.onAfterStepObservable.notifyObservers(this), this._currentStepId++, fs++, ss -= ds;
          this._timeAccumulator = ss < 0 ? 0 : ss
        } else {
          const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(Gd.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Gd.MaxDeltaTime));
          this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Kss && this._advancePhysicsEngineStep(ss)
        }
      }
      _clear() {
        (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
      }
      _checkCameraRenderTarget(ss) {
        if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
          for (let ds = 0; ds < ss.rigCameras.length; ++ds) {
            const xs = ss.rigCameras[ds].outputRenderTarget;
            xs && (xs._cleared = !1)
          }
      }
      resetDrawCache(ss) {
        if (this.meshes)
          for (const ds of this.meshes) ds.resetDrawCache(ss)
      }
      _renderWithFrameGraph() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.activeCamera = null, this.activeCameras = null, ss)
          for (const xs of this.cameras)
            if (xs.update(), 0 !== xs.cameraRigMode)
              for (let ss = 0; ss < xs._rigCameras.length; ss++) xs._rigCameras[ss].update();
        this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
        try {
          this._renderWithFrameGraphAfterBeforeRender(ds)
        } finally {
          this._renderingMeshEvaluationDepth--
        }
      }
      _renderWithFrameGraphAfterBeforeRender(ss) {
        this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
        const ds = this._frameGraph?.findMainCamera() ?? null;
        if (this.renderTargetsEnabled) {
          this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), fs.f.StartPerformanceCounter("Custom render targets", this._renderTargets.length > 0);
          for (let ss = 0; ss < this._renderTargets.length; ss++) {
            const xs = this._renderTargets.data[ss],
              fs = xs.activeCamera || ds;
            this._renderRenderTarget(xs, fs, !0, this.dumpNextRenderTargets)
          }
          fs.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
        }
        this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
        for (let xs = 0, fs = this._beforeClearStage; xs < fs.length; xs++) {
          fs[xs].action()
        }
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
        else {
          const ds = this.getActiveMeshCandidates(),
            xs = ds.length;
          if (this._activeMeshesFrozen) {
            if (!this._skipEvaluateActiveMeshesCompletely)
              for (let ss = 0; ss < xs; ss++) {
                const xs = ds.data[ss];
                xs._internalAbstractMeshDataInfo._wasActiveLastFrame && xs.computeWorldMatrix()
              }
            if (this.particlesEnabled) {
              const ss = this._activeParticleSystems.length;
              for (let ds = 0; ds < ss; ds++) this._activeParticleSystems.data[ds].animate()
            }
          } else {
            this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
            for (let fs = 0; fs < xs; fs++) {
              const xs = ds.data[fs];
              xs._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, xs.isBlocked || (this._totalVertices.addCount(xs.getTotalVertices(), !1), xs.isReady() && xs.isEnabled() && !xs.yE.hasAZeroComponent && (xs.computeWorldMatrix(ss), xs.actionManager && xs.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(xs)))
            }
            if (this.particlesEnabled)
              for (let ss = 0; ss < this.pU.length; ss++) {
                const ds = this.pU[ss];
                if (!ds.isStarted() || !ds.emitter) continue;
                const xs = ds.emitter;
                xs.position && !xs.isEnabled() || (this._activeParticleSystems.push(ds), ds.animate())
              }
          }
        }
        this.frameGraph?.execute()
      }
      _renderRenderTarget(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._intermediateRendering = !0, ss._shouldRender()) {
          if (this._renderId++, this.activeCamera = ds, !this.activeCamera) throw new Error("Active camera not set");
          this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(xs, fs)
        }
        this._intermediateRendering = !1
      }
      render() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.vy) return;
        const xs = this._renderingMeshEvaluationDepth;
        try {
          this._renderFrame(ss, ds)
        } finally {
          this._renderingMeshEvaluationDepth = xs
        }
      }
      _renderFrame(ss, ds) {
        if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Fs.d.x_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCameras?.length)
          for (const xs of this.activeCameras) this._checkCameraRenderTarget(xs);
        this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimationsObservable.notifyObservers(this), this.actionManager && this.actionManager.processTrigger(11), ds || this.animate();
        for (let xs = 0, fs = this._beforeCameraUpdateStage; xs < fs.length; xs++) {
          fs[xs].action()
        }
        if (ss)
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let xs = 0; xs < this.activeCameras.length; xs++) {
              const ss = this.activeCameras[xs];
              if (ss.update(), 0 !== ss.cameraRigMode)
                for (let ds = 0; ds < ss._rigCameras.length; ds++) ss._rigCameras[ds].update()
            } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
              for (let xs = 0; xs < this.activeCamera._rigCameras.length; xs++) this.activeCamera._rigCameras[xs].update();
        if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, ds);
        else {
          this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
          const ss = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
          if (this.renderTargetsEnabled) {
            fs.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
            for (let ds = 0; ds < this.customRenderTargets.length; ds++) {
              const xs = this.customRenderTargets[ds],
                fs = xs.activeCamera || this.activeCamera;
              this._renderRenderTarget(xs, fs, ss !== fs, this.dumpNextRenderTargets)
            }
            fs.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
          }
          this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
          for (let ds = 0, xs = this._beforeClearStage; ds < xs.length; ds++) {
            xs[ds].action()
          }
          this._clearFrameBuffer(this.activeCamera);
          for (let ds = 0, xs = this._gatherRenderTargetsStage; ds < xs.length; ds++) {
            xs[ds].action(this._renderTargets)
          }
          if (this.activeCameras && this.activeCameras.length > 0)
            for (let ds = 0; ds < this.activeCameras.length; ds++) this._processSubCameras(this.activeCameras[ds], ds > 0);
          else {
            if (!this.activeCamera) throw new Error("No camera defined");
            this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
          }
        }
        this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
        for (let xs = 0, fs = this._afterRenderStage; xs < fs.length; xs++) {
          fs[xs].action()
        }
        if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
          for (let ss = 0; ss < this._toBeDisposed.length; ss++) {
            const ds = this._toBeDisposed[ss];
            ds && ds.dispose()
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
        if (this.vy) return;
        if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStage.clear(), this._evaluateSubMeshStage.clear(), this._preActiveMeshStage.clear(), this._cameraDrawRenderTargetStage.clear(), this._beforeCameraDrawStage.clear(), this._beforeRenderTargetDrawStage.clear(), this._beforeRenderingGroupDrawStage.clear(), this._beforeRenderingMeshStage.clear(), this._afterRenderingMeshStage.clear(), this._afterRenderingGroupDrawStage.clear(), this._afterCameraDrawStage.clear(), this._afterRenderTargetDrawStage.clear(), this._afterRenderStage.clear(), this._beforeCameraUpdateStage.clear(), this._beforeClearStage.clear(), this._gatherRenderTargetsStage.clear(), this._gatherActiveCameraRenderTargetsStage.clear(), this._pointerMoveStage.clear(), this._pointerDownStage.clear(), this._pointerUpStage.clear(), this._isReadyChecks.length = 0, this.importedMeshesFiles = [], this._activeAnimatables && (0, gs.b)(this.stopAllAnimations)) {
          for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
          this.stopAllAnimations()
        }
        this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSystems.dispose(), this._activeSkeletons.dispose(), this._softwareSkinnedMeshes.dispose(), this._renderTargets.dispose(), this._materialsRenderTargets.dispose(), this._registeredForLateAnimationBindings.dispose(), this._animationWrites.length = 0, this._animationWriteCount = 0, this._animationStepWriteCount = 0, this._meshesForIntersections.dispose(), this._toBeDisposed.length = 0;
        const ss = this._activeRequests.slice();
        for (const Gs of ss) Gs.abort();
        this._activeRequests.length = 0;
        try {
          this.f_.notifyObservers(this)
        } catch (Bs) {
          dd.d.Error("An error occurred while calling onDisposeObservable!", Bs)
        }
        this.detachControl();
        const ds = this._engine.getInputElement?.();
        if (ds)
          for (let Gs = 0; Gs < this.cameras.length; Gs++) this.cameras[Gs].detachControl();
        this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (ss => ss.dispose(!0))), this._disposeList(this.transformNodes, (ss => ss.dispose(!0)));
        const xs = this.cameras;
        this._disposeList(xs), this._disposeList(this.pU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiviewSceneUbo.dispose(), this.postProcessManager.dispose(), this._disposeList(this._components);
        let fs = this._engine.scenes.indexOf(this);
        if (fs > -1 && this._engine.scenes.splice(fs, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Fs.j)(), us.c._LastCreatedScene === this) {
          us.c._LastCreatedScene = null;
          let ss = us.c.Instances.length - 1;
          for (; ss >= 0;) {
            const ds = us.c.Instances[ss];
            if (ds.scenes.length > 0) {
              us.c._LastCreatedScene = ds.scenes[this._engine.scenes.length - 1];
              break
            }
            ss--
          }
        }
        fs = this._engine._virtualScenes.indexOf(this), fs > -1 && this._engine._virtualScenes.splice(fs, 1), this._engine.wipeCaches(!0), this.f_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clear(), this.onAfterRenderTargetsRenderObservable.clear(), this.onAfterStepObservable.clear(), this.onBeforeStepObservable.clear(), this.onBeforeActiveMeshesEvaluationObservable.clear(), this.onAfterActiveMeshesEvaluationObservable.clear(), this.onBeforeParticlesRenderingObservable.clear(), this.onAfterParticlesRenderingObservable.clear(), this.onBeforeDrawPhaseObservable.clear(), this.onAfterDrawPhaseObservable.clear(), this.onBeforeAnimationsObservable.clear(), this.onAfterAnimationsObservable.clear(), this.onDataLoadedObservable.clear(), this.onBeforeRenderingGroupObservable.clear(), this.onAfterRenderingGroupObservable.clear(), this.onMeshImportedObservable.clear(), this.onBeforeCameraRenderObservable.clear(), this.onAfterCameraRenderObservable.clear(), this.onAfterRenderCameraObservable.clear(), this.onReadyObservable.clear(), this.onNewCameraAddedObservable.clear(), this.onCameraRemovedObservable.clear(), this.onNewLightAddedObservable.clear(), this.onLightRemovedObservable.clear(), this.onNewGeometryAddedObservable.clear(), this.onGeometryRemovedObservable.clear(), this.onNewTransformNodeAddedObservable.clear(), this.onTransformNodeRemovedObservable.clear(), this.onNewMeshAddedObservable.clear(), this.onMeshRemovedObservable.clear(), this.onNewSkeletonAddedObservable.clear(), this.onSkeletonRemovedObservable.clear(), this.onNewMaterialAddedObservable.clear(), this.onNewMultiMaterialAddedObservable.clear(), this.onMaterialRemovedObservable.clear(), this.onMultiMaterialRemovedObservable.clear(), this.onNewTextureAddedObservable.clear(), this.onTextureRemovedObservable.clear(), this.onNewFrameGraphAddedObservable.clear(), this.onFrameGraphRemovedObservable.clear(), this.onNewObjectRendererAddedObservable.clear(), this.onObjectRendererRemovedObservable.clear(), this.onPrePointerObservable.clear(), this.onPointerObservable.clear(), this.onPreKeyboardObservable.clear(), this.onKeyboardObservable.clear(), this.onActiveCameraChanged.clear(), this.onScenePerformancePriorityChangedObservable.clear(), this.onClearColorChangedObservable.clear(), this.onEnvironmentTextureChangedObservable.clear(), this.onMeshUnderPointerUpdatedObservable.clear(), this._isDisposed = !0
      }
      _disposeList(ss, ds) {
        const xs = ss.slice(0);
        ds = ds ?? (ss => ss.dispose());
        for (const fs of xs) ds(fs);
        ss.length = 0
      }
      get vy() {
        return this._isDisposed
      }
      clearCachedVertexData() {
        for (let ss = 0; ss < this.meshes.length; ss++) {
          const ds = this.meshes[ss].geometry;
          ds && ds.clearCachedData()
        }
      }
      cleanCachedTextureBuffer() {
        for (const ss of this.textures) {
          ss._buffer && (ss._buffer = null)
        }
      }
      getWorldExtends(ss) {
        const ds = new qs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
          xs = new qs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
        ss = ss || (() => !0);
        const fs = this.meshes.filter(ss);
        for (const Bs of fs) {
          if (Bs.computeWorldMatrix(!0), !Bs.KU || 0 === Bs.KU.length || Bs.infiniteDistance) continue;
          const ss = Bs.A_(),
            fs = ss.boundingBox.minimumWorld,
            Gs = ss.boundingBox.maximumWorld;
          qs.o.CheckExtends(fs, ds, xs), qs.o.CheckExtends(Gs, ds, xs)
        }
        return ds.x === Number.MAX_VALUE ? {
          min: qs.o.Zero(),
          max: qs.o.Zero()
        } : {
          min: ds,
          max: xs
        }
      }
      createPickingRay(ss, ds, xs, fs) {
        throw (0, gs.h)("Ray")
      }
      createPickingRayToRef(ss, ds, xs, fs, Bs) {
        throw (0, gs.h)("Ray")
      }
      createPickingRayInCameraSpace(ss, ds, xs) {
        throw (0, gs.h)("Ray")
      }
      createPickingRayInCameraSpaceToRef(ss, ds, xs, fs) {
        throw (0, gs.h)("Ray")
      }
      RN(ss, ds, xs, fs, Bs, Gs) {
        const Ys = (0, gs.h)("Ray", !0);
        return Ys && dd.d.Warn(Ys), new ws.c
      }
      pickWithBoundingInfo(ss, ds, xs, fs, Bs) {
        const Gs = (0, gs.h)("Ray", !0);
        return Gs && dd.d.Warn(Gs), new ws.c
      }
      pickWithRay(ss, ds, xs, fs) {
        throw (0, gs.h)("Ray")
      }
      multiPick(ss, ds, xs, fs, Bs) {
        throw (0, gs.h)("Ray")
      }
      multiPickWithRay(ss, ds, xs) {
        throw (0, gs.h)("Ray")
      }
      setPointerOverMesh(ss, ds, xs) {
        this._inputManager.setPointerOverMesh(ss, ds, xs)
      }
      getPointerOverMesh() {
        return this._inputManager.getPointerOverMesh()
      }
      _rebuildGeometries() {
        for (const ss of this.geometries) ss._rebuild();
        for (const ss of this.meshes) ss._rebuild();
        this.postProcessManager && this.postProcessManager._rebuild();
        for (const ss of this._components) ss.rebuild();
        for (const ss of this.pU) ss.rebuild();
        if (this.spriteManagers)
          for (const ss of this.spriteManagers) ss.rebuild()
      }
      _rebuildTextures() {
        for (const ss of this.textures) ss._rebuild(!0);
        this.markAllMaterialsAsDirty(1)
      }
      _getByTags(ss, ds, xs) {
        if (void 0 === ds) return ss;
        const fs = [];
        for (const Bs in ss) {
          const Gs = ss[Bs];
          Es.c && Es.c.MatchesQuery(Gs, ds) && (!xs || xs(Gs)) && fs.push(Gs)
        }
        return fs
      }
      getMeshesByTags(ss, ds) {
        return this._getByTags(this.meshes, ss, ds)
      }
      getCamerasByTags(ss, ds) {
        return this._getByTags(this.cameras, ss, ds)
      }
      getLightsByTags(ss, ds) {
        return this._getByTags(this.lights, ss, ds)
      }
      getMaterialByTags(ss, ds) {
        return this._getByTags(this.materials, ss, ds).concat(this._getByTags(this.multiMaterials, ss, ds))
      }
      getTransformNodesByTags(ss, ds) {
        return this._getByTags(this.transformNodes, ss, ds)
      }
      setRenderingOrder(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(ss, ds, xs, fs)
      }
      setRenderingAutoClearDepthStencil(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(ss, ds, xs, fs)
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
      markAllMaterialsAsDirty(ss, ds) {
        if (!this._blockMaterialDirtyMechanism)
          for (const xs of this.materials) ds && !ds(xs) || xs.MJs(ss)
      }
      _loadFile(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = (0, ts.l)(ss, ds, xs, fs ? this.offlineProvider : void 0, Bs, Gs, Ys);
        return this._activeRequests.push(Xs), Xs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Xs
      }
      async _loadFileAsync(ss, ds, xs, fs, Bs) {
        return await new Promise(((Gs, Ys) => {
          this._loadFile(ss, (ss => {
            Gs(ss)
          }), ds, xs, fs, ((ss, ds) => {
            Ys(ds)
          }), Bs)
        }))
      }
      async _loadDelayedFileAsync(ss, ds, xs) {
        this._delayedFileRequests || (this._delayedFileRequests = new Map);
        const fs = `${ss}|${ds?"binary":"string"}`;
        let Bs = this._delayedFileRequests.get(fs);
        if (!Bs) {
          Bs = ds ? this._loadFileAsync(ss, void 0, xs, !0) : this._loadFileAsync(ss, void 0, xs, !1);
          const Gs = Bs;
          (async () => {
            try {
              await Gs
            } catch {}
            this._delayedFileRequests?.delete(fs)
          })(), this._delayedFileRequests.set(fs, Bs)
        }
        return await Bs
      }
      _requestFile(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = (0, ts.u)(ss, ds, xs, fs ? this.offlineProvider : void 0, Bs, Gs, Ys);
        return this._activeRequests.push(Xs), Xs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Xs
      }
      async _requestFileAsync(ss, ds, xs, fs, Bs) {
        return await new Promise(((Gs, Ys) => {
          this._requestFile(ss, (ss => {
            Gs(ss)
          }), ds, xs, fs, (ss => {
            Ys(ss)
          }), Bs)
        }))
      }
      _readFile(ss, ds, xs, fs, Bs) {
        const Gs = (0, ts.r)(ss, ds, xs, fs, Bs);
        return this._activeRequests.push(Gs), Gs.onCompleteObservable.add((ss => {
          this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
        })), Gs
      }
      async _readFileAsync(ss, ds, xs) {
        return await new Promise(((fs, Bs) => {
          this._readFile(ss, (ss => {
            fs(ss)
          }), ds, xs, (ss => {
            Bs(ss)
          }))
        }))
      }
      getPerfCollector() {
        throw (0, gs.h)("performanceViewerSceneExtension")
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
    Gd.FOGMODE_NONE = 0, Gd.FOGMODE_EXP = 1, Gd.FOGMODE_EXP2 = 2, Gd.FOGMODE_LINEAR = 3, Gd.MinDeltaTime = 1, Gd.MaxDeltaTime = 1e3, Gd._OriginalDefaultMaterialFactory = Gd.DefaultMaterialFactory;
    let Yd = !1;

    function Xd() {
      Yd || (Yd = !0, (0, xd.e)("BABYLON.Scene", Gd))
    }(jj = Gd.prototype).sortActiveAnimatables ?? (jj.sortActiveAnimatables = (0, gs.g)("Scene", "sortActiveAnimatables")), (dj = Gd.prototype).beginWeightedAnimation ?? (dj.beginWeightedAnimation = (0, gs.g)("Scene", "beginWeightedAnimation")), (xj = Gd.prototype).beginAnimation ?? (xj.beginAnimation = (0, gs.g)("Scene", "beginAnimation")), (fj = Gd.prototype).beginHierarchyAnimation ?? (fj.beginHierarchyAnimation = (0, gs.g)("Scene", "beginHierarchyAnimation")), (Jj = Gd.prototype).beginDirectAnimation ?? (Jj.beginDirectAnimation = (0, gs.g)("Scene", "beginDirectAnimation")), (Bj = Gd.prototype).beginDirectHierarchyAnimation ?? (Bj.beginDirectHierarchyAnimation = (0, gs.g)("Scene", "beginDirectHierarchyAnimation")), (Gj = Gd.prototype).getAnimatableByTarget ?? (Gj.getAnimatableByTarget = (0, gs.g)("Scene", "getAnimatableByTarget")), (Yj = Gd.prototype).getAllAnimatablesByTarget ?? (Yj.getAllAnimatablesByTarget = (0, gs.g)("Scene", "getAllAnimatablesByTarget")), (Xj = Gd.prototype).stopAllAnimations ?? (Xj.stopAllAnimations = (0, gs.g)("Scene", "stopAllAnimations")), (rj = Gd.prototype).getSoundByName ?? (rj.getSoundByName = (0, gs.g)("Scene", "getSoundByName")), (Ej = Gd.prototype).createOrUpdateSelectionOctree ?? (Ej.createOrUpdateSelectionOctree = (0, gs.g)("Scene", "createOrUpdateSelectionOctree")), (qj = Gd.prototype).createDefaultLight ?? (qj.createDefaultLight = (0, gs.g)("Scene", "createDefaultLight")), (Nj = Gd.prototype).createDefaultCamera ?? (Nj.createDefaultCamera = (0, gs.g)("Scene", "createDefaultCamera")), (Kj = Gd.prototype).createDefaultCameraOrLight ?? (Kj.createDefaultCameraOrLight = (0, gs.g)("Scene", "createDefaultCameraOrLight")), (wj = Gd.prototype).createDefaultSkybox ?? (wj.createDefaultSkybox = (0, gs.g)("Scene", "createDefaultSkybox")), (Lj = Gd.prototype).createDefaultEnvironment ?? (Lj.createDefaultEnvironment = (0, gs.g)("Scene", "createDefaultEnvironment")), (Vj = Gd.prototype).createDefaultVRExperience ?? (Vj.createDefaultVRExperience = (0, gs.g)("Scene", "createDefaultVRExperience")), (Fj = Gd.prototype).createDefaultXRExperienceAsync ?? (Fj.createDefaultXRExperienceAsync = (0, gs.g)("Scene", "createDefaultXRExperienceAsync")), (ij = Gd.prototype).getGlowLayerByName ?? (ij.getGlowLayerByName = (0, gs.g)("Scene", "getGlowLayerByName")), (Oj = Gd.prototype).getHighlightLayerByName ?? (Oj.getHighlightLayerByName = (0, gs.g)("Scene", "getHighlightLayerByName")), (pj = Gd.prototype).getSelectionOutlineLayerByName ?? (pj.getSelectionOutlineLayerByName = (0, gs.g)("Scene", "getSelectionOutlineLayerByName")), (uj = Gd.prototype).removeLensFlareSystem ?? (uj.removeLensFlareSystem = (0, gs.g)("Scene", "removeLensFlareSystem")), (gj = Gd.prototype).addLensFlareSystem ?? (gj.addLensFlareSystem = (0, gs.g)("Scene", "addLensFlareSystem")), (ej = Gd.prototype).getLensFlareSystemByName ?? (ej.getLensFlareSystemByName = (0, gs.g)("Scene", "getLensFlareSystemByName")), (Rj = Gd.prototype).getLensFlareSystemByID ?? (Rj.getLensFlareSystemByID = (0, gs.g)("Scene", "getLensFlareSystemByID")), (Sj = Gd.prototype).getLensFlareSystemById ?? (Sj.getLensFlareSystemById = (0, gs.g)("Scene", "getLensFlareSystemById")), (bj = Gd.prototype).getPhysicsEngine ?? (bj.getPhysicsEngine = (0, gs.g)("Scene", "getPhysicsEngine")), (Wj = Gd.prototype).enablePhysics ?? (Wj.enablePhysics = (0, gs.g)("Scene", "enablePhysics")), (cj = Gd.prototype).disablePhysicsEngine ?? (cj.disablePhysicsEngine = (0, gs.g)("Scene", "disablePhysicsEngine")), (Hj = Gd.prototype).isPhysicsEnabled ?? (Hj.isPhysicsEnabled = (0, gs.g)("Scene", "isPhysicsEnabled")), (vj = Gd.prototype).deleteCompoundImpostor ?? (vj.deleteCompoundImpostor = (0, gs.g)("Scene", "deleteCompoundImpostor")), (Uj = Gd.prototype).removeReflectionProbe ?? (Uj.removeReflectionProbe = (0, gs.g)("Scene", "removeReflectionProbe")), (Tj = Gd.prototype).addReflectionProbe ?? (Tj.addReflectionProbe = (0, gs.g)("Scene", "addReflectionProbe")), (yj = Gd.prototype).getBoundingBoxRenderer ?? (yj.getBoundingBoxRenderer = (0, gs.g)("Scene", "getBoundingBoxRenderer")), (Zj = Gd.prototype).enableDepthRenderer ?? (Zj.enableDepthRenderer = (0, gs.g)("Scene", "enableDepthRenderer")), (Cj = Gd.prototype).disableDepthRenderer ?? (Cj.disableDepthRenderer = (0, gs.g)("Scene", "disableDepthRenderer")), (Aj = Gd.prototype).enableFluidRenderer ?? (Aj.enableFluidRenderer = (0, gs.g)("Scene", "enableFluidRenderer")), (zj = Gd.prototype).disableFluidRenderer ?? (zj.disableFluidRenderer = (0, gs.g)("Scene", "disableFluidRenderer")), (aj = Gd.prototype).enableGeometryBufferRenderer ?? (aj.enableGeometryBufferRenderer = (0, gs.g)("Scene", "enableGeometryBufferRenderer")), (lj = Gd.prototype).disableGeometryBufferRenderer ?? (lj.disableGeometryBufferRenderer = (0, gs.g)("Scene", "disableGeometryBufferRenderer")), (oj = Gd.prototype).enableIblCdfGenerator ?? (oj.enableIblCdfGenerator = (0, gs.g)("Scene", "enableIblCdfGenerator")), (mj = Gd.prototype).disableIblCdfGenerator ?? (mj.disableIblCdfGenerator = (0, gs.g)("Scene", "disableIblCdfGenerator")), (Ij = Gd.prototype).getOutlineRenderer ?? (Ij.getOutlineRenderer = (0, gs.g)("Scene", "getOutlineRenderer")), (Qj = Gd.prototype).enablePrePassRenderer ?? (Qj.enablePrePassRenderer = (0, gs.g)("Scene", "enablePrePassRenderer")), (kj = Gd.prototype).disablePrePassRenderer ?? (kj.disablePrePassRenderer = (0, gs.g)("Scene", "disablePrePassRenderer")), (Pj = Gd.prototype).enableSubSurfaceForPrePass ?? (Pj.enableSubSurfaceForPrePass = (0, gs.g)("Scene", "enableSubSurfaceForPrePass")), (nj = Gd.prototype).disableSubSurfaceForPrePass ?? (nj.disableSubSurfaceForPrePass = (0, gs.g)("Scene", "disableSubSurfaceForPrePass")), (Mj = Gd.prototype).pickSprite ?? (Mj.pickSprite = (0, gs.g)("Scene", "pickSprite")), (tj = Gd.prototype).pickSpriteWithRay ?? (tj.pickSpriteWithRay = (0, gs.g)("Scene", "pickSpriteWithRay")), (hj = Gd.prototype).multiPickSprite ?? (hj.multiPickSprite = (0, gs.g)("Scene", "multiPickSprite")), (Dj = Gd.prototype).multiPickSpriteWithRay ?? (Dj.multiPickSpriteWithRay = (0, gs.g)("Scene", "multiPickSpriteWithRay")), (sd = Gd.prototype).setPointerOverSprite ?? (sd.setPointerOverSprite = (0, gs.g)("Scene", "setPointerOverSprite")), (jd = Gd.prototype).getPointerOverSprite ?? (jd.getPointerOverSprite = (0, gs.g)("Scene", "getPointerOverSprite")), Object.getOwnPropertyDescriptor(Gd.prototype, "mainSoundTrack") || Object.defineProperty(Gd.prototype, "mainSoundTrack", (0, gs.f)("Scene", "mainSoundTrack")), Object.getOwnPropertyDescriptor(Gd.prototype, "soundTracks") || Object.defineProperty(Gd.prototype, "soundTracks", (0, gs.f)("Scene", "soundTracks")), Object.getOwnPropertyDescriptor(Gd.prototype, "audioEnabled") || Object.defineProperty(Gd.prototype, "audioEnabled", (0, gs.f)("Scene", "audioEnabled")), Object.getOwnPropertyDescriptor(Gd.prototype, "headphone") || Object.defineProperty(Gd.prototype, "headphone", (0, gs.f)("Scene", "headphone")), Object.getOwnPropertyDescriptor(Gd.prototype, "audioListenerPositionProvider") || Object.defineProperty(Gd.prototype, "audioListenerPositionProvider", (0, gs.f)("Scene", "audioListenerPositionProvider")), Object.getOwnPropertyDescriptor(Gd.prototype, "audioListenerRotationProvider") || Object.defineProperty(Gd.prototype, "audioListenerRotationProvider", (0, gs.f)("Scene", "audioListenerRotationProvider")), Object.getOwnPropertyDescriptor(Gd.prototype, "audioPositioningRefreshRate") || Object.defineProperty(Gd.prototype, "audioPositioningRefreshRate", (0, gs.f)("Scene", "audioPositioningRefreshRate")), Object.getOwnPropertyDescriptor(Gd.prototype, "selectionOctree") || Object.defineProperty(Gd.prototype, "selectionOctree", (0, gs.f)("Scene", "selectionOctree")), Object.getOwnPropertyDescriptor(Gd.prototype, "debugLayer") || Object.defineProperty(Gd.prototype, "debugLayer", (0, gs.f)("Scene", "debugLayer")), Object.getOwnPropertyDescriptor(Gd.prototype, "gamepadManager") || Object.defineProperty(Gd.prototype, "gamepadManager", (0, gs.f)("Scene", "gamepadManager")), Object.getOwnPropertyDescriptor(Gd.prototype, "simplificationQueue") || Object.defineProperty(Gd.prototype, "simplificationQueue", (0, gs.f)("Scene", "simplificationQueue")), Object.getOwnPropertyDescriptor(Gd.prototype, "onBeforePhysicsObservable") || Object.defineProperty(Gd.prototype, "onBeforePhysicsObservable", (0, gs.f)("Scene", "onBeforePhysicsObservable")), Object.getOwnPropertyDescriptor(Gd.prototype, "onAfterPhysicsObservable") || Object.defineProperty(Gd.prototype, "onAfterPhysicsObservable", (0, gs.f)("Scene", "onAfterPhysicsObservable")), Object.getOwnPropertyDescriptor(Gd.prototype, "reflectionProbes") || Object.defineProperty(Gd.prototype, "reflectionProbes", (0, gs.f)("Scene", "reflectionProbes")), Object.getOwnPropertyDescriptor(Gd.prototype, "forceShowBoundingBoxes") || Object.defineProperty(Gd.prototype, "forceShowBoundingBoxes", (0, gs.f)("Scene", "forceShowBoundingBoxes")), Object.getOwnPropertyDescriptor(Gd.prototype, "depthPeelingRenderer") || Object.defineProperty(Gd.prototype, "depthPeelingRenderer", (0, gs.f)("Scene", "depthPeelingRenderer")), Object.getOwnPropertyDescriptor(Gd.prototype, "useOrderIndependentTransparency") || Object.defineProperty(Gd.prototype, "useOrderIndependentTransparency", (0, gs.f)("Scene", "useOrderIndependentTransparency")), Object.getOwnPropertyDescriptor(Gd.prototype, "fluidRenderer") || Object.defineProperty(Gd.prototype, "fluidRenderer", (0, gs.f)("Scene", "fluidRenderer")), Object.getOwnPropertyDescriptor(Gd.prototype, "geometryBufferRenderer") || Object.defineProperty(Gd.prototype, "geometryBufferRenderer", (0, gs.f)("Scene", "geometryBufferRenderer")), Object.getOwnPropertyDescriptor(Gd.prototype, "iblCdfGenerator") || Object.defineProperty(Gd.prototype, "iblCdfGenerator", (0, gs.f)("Scene", "iblCdfGenerator")), Object.getOwnPropertyDescriptor(Gd.prototype, "prePassRenderer") || Object.defineProperty(Gd.prototype, "prePassRenderer", (0, gs.f)("Scene", "prePassRenderer")), Object.getOwnPropertyDescriptor(Gd.prototype, "subSurfaceConfiguration") || Object.defineProperty(Gd.prototype, "subSurfaceConfiguration", (0, gs.f)("Scene", "subSurfaceConfiguration")), Object.getOwnPropertyDescriptor(Gd.prototype, "spriteManagers") || Object.defineProperty(Gd.prototype, "spriteManagers", (0, gs.f)("Scene", "spriteManagers")), Object.getOwnPropertyDescriptor(Gd.prototype, "onBeforeSpritesRenderingObservable") || Object.defineProperty(Gd.prototype, "onBeforeSpritesRenderingObservable", (0, gs.f)("Scene", "onBeforeSpritesRenderingObservable")), Object.getOwnPropertyDescriptor(Gd.prototype, "onAfterSpritesRenderingObservable") || Object.defineProperty(Gd.prototype, "onAfterSpritesRenderingObservable", (0, gs.f)("Scene", "onAfterSpritesRenderingObservable"))
  },
  43892: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Bs
    });
    class fs {}
    fs.NAME_EFFECTLAYER = "EffectLayer", fs.NAME_LAYER = "Layer", fs.NAME_LENSFLARESYSTEM = "LensFlareSystem", fs.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", fs.NAME_PARTICLESYSTEM = "ParticleSystem", fs.NAME_GAMEPAD = "Gamepad", fs.NAME_SIMPLIFICATIONQUEUE = "SimplificationQueue", fs.NAME_GEOMETRYBUFFERRENDERER = "GeometryBufferRenderer", fs.NAME_PREPASSRENDERER = "PrePassRenderer", fs.NAME_DEPTHRENDERER = "DepthRenderer", fs.NAME_DEPTHPEELINGRENDERER = "DepthPeelingRenderer", fs.NAME_POSTPROCESSRENDERPIPELINEMANAGER = "PostProcessRenderPipelineManager", fs.NAME_SPRITE = "Sprite", fs.NAME_SUBSURFACE = "SubSurface", fs.NAME_OUTLINERENDERER = "Outline", fs.NAME_PROCEDURALTEXTURE = "ProceduralTexture", fs.NAME_SHADOWGENERATOR = "ShadowGenerator", fs.NAME_OCTREE = "prs", fs.NAME_PHYSICSENGINE = "PhysicsEngine", fs.NAME_AUDIO = "Audio", fs.NAME_FLUIDRENDERER = "FluidRenderer", fs.NAME_IBLCDFGENERATOR = "iblCDFGenerator", fs.NAME_CLUSTEREDLIGHTING = "ClusteredLighting", fs.STEP_ISREADYFORMESH_EFFECTLAYER = 0, fs.STEP_ISREADYFORMESH_DEPTHRENDERER = 1, fs.STEP_BEFOREEVALUATEACTIVEMESH_BOUNDINGBOXRENDERER = 0, fs.STEP_EVALUATESUBMESH_BOUNDINGBOXRENDERER = 0, fs.STEP_PREACTIVEMESH_BOUNDINGBOXRENDERER = 0, fs.STEP_CAMERADRAWRENDERTARGET_EFFECTLAYER = 1, fs.STEP_BEFORECAMERADRAW_PREPASS = 0, fs.STEP_BEFORECAMERADRAW_EFFECTLAYER = 1, fs.STEP_BEFORECAMERADRAW_LAYER = 2, fs.STEP_BEFORERENDERTARGETDRAW_PREPASS = 0, fs.STEP_BEFORERENDERTARGETDRAW_LAYER = 1, fs.STEP_BEFORERENDERINGMESH_PREPASS = 0, fs.STEP_BEFORERENDERINGMESH_OUTLINE = 1, fs.STEP_AFTERRENDERINGMESH_PREPASS = 0, fs.STEP_AFTERRENDERINGMESH_OUTLINE = 1, fs.STEP_AFTERRENDERINGGROUPDRAW_EFFECTLAYER_DRAW = 0, fs.STEP_AFTERRENDERINGGROUPDRAW_BOUNDINGBOXRENDERER = 1, fs.STEP_BEFORECAMERAUPDATE_SIMPLIFICATIONQUEUE = 0, fs.STEP_BEFORECLEAR_PROCEDURALTEXTURE = 0, fs.STEP_BEFORECLEAR_PREPASS = 1, fs.STEP_BEFORERENDERTARGETCLEAR_PREPASS = 0, fs.STEP_AFTERRENDERTARGETDRAW_PREPASS = 0, fs.STEP_AFTERRENDERTARGETDRAW_LAYER = 1, fs.STEP_AFTERCAMERADRAW_PREPASS = 0, fs.STEP_AFTERCAMERADRAW_EFFECTLAYER = 1, fs.STEP_AFTERCAMERADRAW_LENSFLARESYSTEM = 2, fs.STEP_AFTERCAMERADRAW_EFFECTLAYER_DRAW = 3, fs.STEP_AFTERCAMERADRAW_LAYER = 4, fs.STEP_AFTERCAMERADRAW_FLUIDRENDERER = 5, fs.STEP_AFTERCAMERAPOSTPROCESS_LAYER = 0, fs.STEP_AFTERRENDERTARGETPOSTPROCESS_LAYER = 0, fs.STEP_AFTERRENDER_AUDIO = 0, fs.STEP_GATHERRENDERTARGETS_DEPTHRENDERER = 0, fs.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER = 1, fs.STEP_GATHERRENDERTARGETS_SHADOWGENERATOR = 2, fs.STEP_GATHERRENDERTARGETS_POSTPROCESSRENDERPIPELINEMANAGER = 3, fs.STEP_GATHERACTIVECAMERARENDERTARGETS_DEPTHRENDERER = 0, fs.STEP_GATHERACTIVECAMERARENDERTARGETS_FLUIDRENDERER = 1, fs.STEP_GATHERACTIVECAMERARENDERTARGETS_CLUSTEREDLIGHTING = 2, fs.STEP_POINTERMOVE_SPRITE = 0, fs.STEP_POINTERDOWN_SPRITE = 0, fs.STEP_POINTERUP_SPRITE = 0;
    class Bs extends Array {
      constructor(ss) {
        super(...ss)
      }
      static Create() {
        return Object.create(Bs.prototype)
      }
      registerStep(ss, ds, xs) {
        let fs, Bs = 0;
        for (; Bs < this.length; Bs++) {
          if (fs = this[Bs].index, ss < fs) break
        }
        this.splice(Bs, 0, {
          index: ss,
          component: ds,
          action: xs.bind(ds)
        })
      }
      clear() {
        this.length = 0
      }
    }
  },
  43720: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Xs,
      h: () => fs,
      l: () => Bs,
      m: () => Gs
    });

    function fs(ss, ds, xs, fs, Bs, Gs) {
      function Ys(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Xs, rs = fs.kind, Es = "getter" === rs ? "get" : "setter" === rs ? "set" : "value", qs = !ds && ss ? fs.static ? ss : ss.prototype : null, Ns = ds || (qs ? Object.getOwnPropertyDescriptor(qs, fs.name) : {}), Ks = !1, ws = xs.length - 1; ws >= 0; ws--) {
        var Ls = {};
        for (var Vs in fs) Ls[Vs] = "access" === Vs ? {} : fs[Vs];
        for (var Vs in fs.access) Ls.access[Vs] = fs.access[Vs];
        Ls.addInitializer = function(ss) {
          if (Ks) throw new TypeError("Cannot add initializers after decoration has completed");
          Gs.push(Ys(ss || null))
        };
        var Fs = (0, xs[ws])("accessor" === rs ? {
          get: Ns.get,
          set: Ns.set
        } : Ns[Es], Ls);
        if ("accessor" === rs) {
          if (void 0 === Fs) continue;
          if (null === Fs || "object" !== typeof Fs) throw new TypeError("Object expected");
          (Xs = Ys(Fs.get)) && (Ns.get = Xs), (Xs = Ys(Fs.set)) && (Ns.set = Xs), (Xs = Ys(Fs.init)) && Bs.unshift(Xs)
        } else(Xs = Ys(Fs)) && ("field" === rs ? Bs.unshift(Xs) : Ns[Es] = Xs)
      }
      qs && Object.defineProperty(qs, fs.name, Ns), Ks = !0
    }

    function Bs(ss, ds, xs) {
      for (var fs = arguments.length > 2, Bs = 0; Bs < ds.length; Bs++) xs = fs ? ds[Bs].call(ss, xs) : ds[Bs].call(ss);
      return fs ? xs : void 0
    }

    function Gs(ss, ds, xs) {
      return "symbol" === typeof ds && (ds = ds.description ? "[".concat(ds.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: xs ? "".concat(xs, " ", ds) : ds
      })
    }
    Object.create;
    Object.create;

    function Ys(ss, ds, xs, fs) {
      if ("a" === xs && !fs) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ds ? ss !== ds || !fs : !ds.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === xs ? fs : "a" === xs ? fs.call(ss) : fs ? fs.value : ds.get(ss)
    }

    function Xs(ss, ds, xs, fs, Bs) {
      if ("m" === fs) throw new TypeError("Private method is not writable");
      if ("a" === fs && !Bs) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ds ? ss !== ds || !Bs : !ds.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === fs ? Bs.call(ss, xs) : Bs ? Bs.value = xs : ds.set(ss, xs), xs
    }
    "function" === typeof SuppressedError && SuppressedError
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);