export const id = 323;
export const ids = [323];
export const modules = {
  43838: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs) {
        this.bu = ss, this.bv = Ms, this.distance = qs, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43849: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(40078),
      as = qs(40067),
      Ys = qs(40076);
    class bs {
      constructor(ss, Ms, qs) {
        this.vectors = (0, Ps.c)(8, as.l.Zero), this.center = as.l.Zero(), this.centerWorld = as.l.Zero(), this.extendSize = as.l.Zero(), this.extendSizeWorld = as.l.Zero(), this.directions = (0, Ps.c)(3, as.l.Zero), this.vectorsWorld = (0, Ps.c)(8, as.l.Zero), this.minimumWorld = as.l.Zero(), this.maximumWorld = as.l.Zero(), this.minimum = as.l.Zero(), this.maximum = as.l.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ss, Ms, qs)
      }
      reConstruct(ss, Ms, qs) {
        const Ps = ss.x,
          Ys = ss.y,
          bs = ss.z,
          gs = Ms.x,
          vs = Ms.y,
          Fs = Ms.z,
          zs = this.vectors;
        this.minimum.BPs(Ps, Ys, bs), this.maximum.BPs(gs, vs, Fs), zs[0].BPs(Ps, Ys, bs), zs[1].BPs(gs, vs, Fs), zs[2].BPs(gs, Ys, bs), zs[3].BPs(Ps, vs, bs), zs[4].BPs(Ps, Ys, Fs), zs[5].BPs(gs, vs, bs), zs[6].BPs(Ps, vs, Fs), zs[7].BPs(gs, Ys, Fs), Ms.addToRef(ss, this.center).scaleInPlace(.5), Ms.subtractToRef(ss, this.extendSize).scaleInPlace(.5), this._worldMatrix = qs || as.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ss) {
        const Ms = bs._TmpVector3,
          qs = this.maximum.subtractToRef(this.minimum, Ms[0]),
          Ps = qs.length();
        qs.normalizeFromLength(Ps);
        const as = Ps * ss,
          Ys = qs.scaleInPlace(.5 * as),
          gs = this.center.subtractToRef(Ys, Ms[1]),
          vs = this.center.addToRef(Ys, Ms[2]);
        return this.reConstruct(gs, vs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        const Ms = this.minimumWorld,
          qs = this.maximumWorld,
          Ps = this.directions,
          Ys = this.vectorsWorld,
          bs = this.vectors;
        if (ss.isIdentity()) {
          Ms.uL(this.minimum), qs.uL(this.maximum);
          for (let ss = 0; ss < 8; ++ss) Ys[ss].uL(bs[ss]);
          this.extendSizeWorld.uL(this.extendSize), this.centerWorld.uL(this.center)
        } else {
          Ms.lqs(Number.MAX_VALUE), qs.lqs(-Number.MAX_VALUE);
          for (let Ps = 0; Ps < 8; ++Ps) {
            const gs = Ys[Ps];
            as.l.TransformCoordinatesToRef(bs[Ps], ss, gs), Ms.minimizeInPlace(gs), qs.maximizeInPlace(gs)
          }
          qs.subtractToRef(Ms, this.extendSizeWorld).scaleInPlace(.5), qs.addToRef(Ms, this.centerWorld).scaleInPlace(.5)
        }
        as.l.FromArrayToRef(ss.m, 0, Ps[0]), as.l.FromArrayToRef(ss.m, 4, Ps[1]), as.l.FromArrayToRef(ss.m, 8, Ps[2]), this._worldMatrix = ss
      }
      isInFrustum(ss) {
        return bs.IsInFrustum(this.vectorsWorld, ss)
      }
      isCompletelyInFrustum(ss) {
        return bs.IsCompletelyInFrustum(this.vectorsWorld, ss)
      }
      intersectsPoint(ss) {
        const Ms = this.minimumWorld,
          qs = this.maximumWorld,
          Ps = Ms.x,
          as = Ms.y,
          bs = Ms.z,
          gs = qs.x,
          vs = qs.y,
          Fs = qs.z,
          zs = ss.x,
          Xs = ss.y,
          ds = ss.z,
          os = -Ys.c;
        return !(gs - zs < os || os > zs - Ps) && (!(vs - Xs < os || os > Xs - as) && !(Fs - ds < os || os > ds - bs))
      }
      intersectsSphere(ss) {
        return bs.IntersectsSphere(this.minimumWorld, this.maximumWorld, ss.centerWorld, ss.radiusWorld)
      }
      intersectsMinMax(ss, Ms) {
        const qs = this.minimumWorld,
          Ps = this.maximumWorld,
          as = qs.x,
          Ys = qs.y,
          bs = qs.z,
          gs = Ps.x,
          vs = Ps.y,
          Fs = Ps.z,
          zs = ss.x,
          Xs = ss.y,
          ds = ss.z,
          os = Ms.x,
          Bs = Ms.y,
          Os = Ms.z;
        return !(gs < zs || as > os) && (!(vs < Xs || Ys > Bs) && !(Fs < ds || bs > Os))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ss, Ms) {
        return ss.intersectsMinMax(Ms.minimumWorld, Ms.maximumWorld)
      }
      static IntersectsSphere(ss, Ms, qs, Ps) {
        const Ys = bs._TmpVector3[0];
        as.l.ClampToRef(qs, ss, Ms, Ys);
        return as.l.DistanceSquared(qs, Ys) <= Ps * Ps
      }
      static IsCompletelyInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; ++qs) {
          const Ps = Ms[qs];
          for (let Ms = 0; Ms < 8; ++Ms)
            if (Ps.dotCoordinate(ss[Ms]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; ++qs) {
          let Ps = !0;
          const as = Ms[qs];
          for (let Ms = 0; Ms < 8; ++Ms)
            if (as.dotCoordinate(ss[Ms]) >= 0) {
              Ps = !1;
              break
            } if (Ps) return !1
        }
        return !0
      }
    }
    bs._TmpVector3 = (0, Ps.c)(3, as.l.Zero)
  },
  43846: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs
    });
    var Ps = qs(40078),
      as = qs(40067),
      Ys = qs(43849);
    class bs {
      constructor(ss, Ms, qs) {
        this.center = as.l.Zero(), this.centerWorld = as.l.Zero(), this.minimum = as.l.Zero(), this.maximum = as.l.Zero(), this.reConstruct(ss, Ms, qs)
      }
      reConstruct(ss, Ms, qs) {
        this.minimum.uL(ss), this.maximum.uL(Ms);
        const Ps = as.l.Distance(ss, Ms);
        Ms.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * Ps, this._update(qs || as.c.IdentityReadOnly)
      }
      scale(ss) {
        const Ms = bs._TmpVector3,
          qs = this.maximum.subtractToRef(this.minimum, Ms[0]),
          Ps = qs.length();
        qs.normalizeFromLength(Ps);
        const as = Ps * ss,
          Ys = qs.scaleInPlace(.5 * as),
          gs = this.center.subtractToRef(Ys, Ms[1]),
          vs = this.center.addToRef(Ys, Ms[2]);
        return this.reConstruct(gs, vs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        if (ss.isIdentity()) this.centerWorld.uL(this.center), this.radiusWorld = this.radius;
        else {
          as.l.TransformCoordinatesToRef(this.center, ss, this.centerWorld);
          const Ms = bs._TmpVector3[0];
          as.l.TransformNormalFromFloatsToRef(1, 1, 1, ss, Ms), this.radiusWorld = Math.max(Math.abs(Ms.x), Math.abs(Ms.y), Math.abs(Ms.z)) * this.radius
        }
      }
      isInFrustum(ss) {
        const Ms = this.centerWorld,
          qs = this.radiusWorld;
        for (let Ps = 0; Ps < 6; Ps++)
          if (ss[Ps].dotCoordinate(Ms) <= -qs) return !1;
        return !0
      }
      isCenterInFrustum(ss) {
        const Ms = this.centerWorld;
        for (let qs = 0; qs < 6; qs++)
          if (ss[qs].dotCoordinate(Ms) < 0) return !1;
        return !0
      }
      intersectsPoint(ss) {
        const Ms = as.l.DistanceSquared(this.centerWorld, ss);
        return !(this.radiusWorld * this.radiusWorld < Ms)
      }
      static Intersects(ss, Ms) {
        const qs = as.l.DistanceSquared(ss.centerWorld, Ms.centerWorld),
          Ps = ss.radiusWorld + Ms.radiusWorld;
        return !(Ps * Ps < qs)
      }
      static CreateFromCenterAndRadius(ss, Ms, qs) {
        this._TmpVector3[0].uL(ss), this._TmpVector3[1].BPs(0, 0, Ms), this._TmpVector3[2].uL(ss), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].Mzs(this._TmpVector3[1]);
        const Ps = new bs(this._TmpVector3[0], this._TmpVector3[2]);
        return Ps._worldMatrix = qs || as.c.Identity(), Ps
      }
    }
    bs._TmpVector3 = (0, Ps.c)(3, as.l.Zero);
    const gs = {
        min: 0,
        max: 0
      },
      vs = {
        min: 0,
        max: 0
      },
      Fs = (ss, Ms, qs) => {
        const Ps = as.l.Dot(Ms.centerWorld, ss),
          Ys = Math.abs(as.l.Dot(Ms.directions[0], ss)) * Ms.extendSize.x + Math.abs(as.l.Dot(Ms.directions[1], ss)) * Ms.extendSize.y + Math.abs(as.l.Dot(Ms.directions[2], ss)) * Ms.extendSize.z;
        qs.min = Ps - Ys, qs.max = Ps + Ys
      },
      zs = (ss, Ms, qs) => (Fs(ss, Ms, gs), Fs(ss, qs, vs), !(gs.min > vs.max || vs.min > gs.max));
    class Xs {
      constructor(ss, Ms, qs) {
        this._isLocked = !1, this.boundingBox = new Ys.b(ss, Ms, qs), this.Yzs = new bs(ss, Ms, qs)
      }
      reConstruct(ss, Ms, qs) {
        this.boundingBox.reConstruct(ss, Ms, qs), this.Yzs.reConstruct(ss, Ms, qs)
      }
      get minimum() {
        return this.boundingBox.minimum
      }
      get maximum() {
        return this.boundingBox.maximum
      }
      get isLocked() {
        return this._isLocked
      }
      set isLocked(ss) {
        this._isLocked = ss
      }
      update(ss) {
        this._isLocked || (this.boundingBox._update(ss), this.Yzs._update(ss))
      }
      centerOn(ss, Ms) {
        const qs = Xs._TmpVector3[0].uL(ss).Mzs(Ms),
          Ps = Xs._TmpVector3[1].uL(ss).addInPlace(Ms);
        return this.boundingBox.reConstruct(qs, Ps, this.boundingBox.getWorldMatrix()), this.Yzs.reConstruct(qs, Ps, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ss) {
        const Ms = as.l.Minimize(this.minimum, ss),
          qs = as.l.Maximize(this.maximum, ss);
        return this.reConstruct(Ms, qs, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ss) {
        const Ms = as.i.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Ms);
        const qs = as.i.uB[0];
        return as.l.TransformCoordinatesToRef(ss.boundingBox.minimumWorld, Ms, qs), this.encapsulate(qs), as.l.TransformCoordinatesToRef(ss.boundingBox.maximumWorld, Ms, qs), this.encapsulate(qs), this
      }
      scale(ss) {
        return this.boundingBox.scale(ss), this.Yzs.scale(ss), this
      }
      isInFrustum(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Ms || 3 === Ms) && this.Yzs.isCenterInFrustum(ss)) return !0;
        if (!this.Yzs.isInFrustum(ss)) return !1;
        return !(1 !== Ms && 3 !== Ms) || this.boundingBox.isInFrustum(ss)
      }
      get diagonalLength() {
        const ss = this.boundingBox;
        return ss.maximumWorld.subtractToRef(ss.minimumWorld, Xs._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ss) {
        return this.boundingBox.isCompletelyInFrustum(ss)
      }
      _checkCollision(ss) {
        return ss._canDoCollision(this.Yzs.centerWorld, this.Yzs.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ss) {
        return !!this.Yzs.centerWorld && (!!this.Yzs.intersectsPoint(ss) && !!this.boundingBox.intersectsPoint(ss))
      }
      intersects(ss, Ms) {
        if (!bs.Intersects(this.Yzs, ss.Yzs)) return !1;
        if (!Ys.b.Intersects(this.boundingBox, ss.boundingBox)) return !1;
        if (!Ms) return !0;
        const qs = this.boundingBox,
          Ps = ss.boundingBox;
        return !!zs(qs.directions[0], qs, Ps) && (!!zs(qs.directions[1], qs, Ps) && (!!zs(qs.directions[2], qs, Ps) && (!!zs(Ps.directions[0], qs, Ps) && (!!zs(Ps.directions[1], qs, Ps) && (!!zs(Ps.directions[2], qs, Ps) && (!!zs(as.l.Cross(qs.directions[0], Ps.directions[0]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[0], Ps.directions[1]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[0], Ps.directions[2]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[1], Ps.directions[0]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[1], Ps.directions[1]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[1], Ps.directions[2]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[2], Ps.directions[0]), qs, Ps) && (!!zs(as.l.Cross(qs.directions[2], Ps.directions[1]), qs, Ps) && !!zs(as.l.Cross(qs.directions[2], Ps.directions[2]), qs, Ps))))))))))))))
      }
    }
    Xs._TmpVector3 = (0, Ps.c)(2, as.l.Zero)
  },
  43876: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      f: () => vs,
      g: () => gs,
      i: () => bs
    });
    var Ps = qs(43693),
      as = qs(40067);

    function Ys(ss) {
      -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") && ss.push("vClipPlane5"), -1 === ss.indexOf("vClipPlane6") && ss.push("vClipPlane6")
    }

    function bs(ss, Ms, qs) {
      const Ps = !!(ss.clipPlane ?? Ms.clipPlane),
        as = !!(ss.clipPlane2 ?? Ms.clipPlane2),
        Ys = !!(ss.clipPlane3 ?? Ms.clipPlane3),
        bs = !!(ss.clipPlane4 ?? Ms.clipPlane4),
        gs = !!(ss.clipPlane5 ?? Ms.clipPlane5),
        vs = !!(ss.clipPlane6 ?? Ms.clipPlane6);
      Ps && qs.push("#define CLIPPLANE"), as && qs.push("#define CLIPPLANE2"), Ys && qs.push("#define CLIPPLANE3"), bs && qs.push("#define CLIPPLANE4"), gs && qs.push("#define CLIPPLANE5"), vs && qs.push("#define CLIPPLANE6")
    }

    function gs(ss, Ms, qs) {
      let Ps = !1;
      const as = !!(ss.clipPlane ?? Ms.clipPlane),
        Ys = !!(ss.clipPlane2 ?? Ms.clipPlane2),
        bs = !!(ss.clipPlane3 ?? Ms.clipPlane3),
        gs = !!(ss.clipPlane4 ?? Ms.clipPlane4),
        vs = !!(ss.clipPlane5 ?? Ms.clipPlane5),
        Fs = !!(ss.clipPlane6 ?? Ms.clipPlane6);
      return qs.CLIPPLANE !== as && (qs.CLIPPLANE = as, Ps = !0), qs.CLIPPLANE2 !== Ys && (qs.CLIPPLANE2 = Ys, Ps = !0), qs.CLIPPLANE3 !== bs && (qs.CLIPPLANE3 = bs, Ps = !0), qs.CLIPPLANE4 !== gs && (qs.CLIPPLANE4 = gs, Ps = !0), qs.CLIPPLANE5 !== vs && (qs.CLIPPLANE5 = vs, Ps = !0), qs.CLIPPLANE6 !== Fs && (qs.CLIPPLANE6 = Fs, Ps = !0), Ps
    }

    function vs(ss, Ms, qs) {
      let Ps = Ms.clipPlane ?? qs.clipPlane;
      Fs(ss, "vClipPlane", Ps), Ps = Ms.clipPlane2 ?? qs.clipPlane2, Fs(ss, "vClipPlane2", Ps), Ps = Ms.clipPlane3 ?? qs.clipPlane3, Fs(ss, "vClipPlane3", Ps), Ps = Ms.clipPlane4 ?? qs.clipPlane4, Fs(ss, "vClipPlane4", Ps), Ps = Ms.clipPlane5 ?? qs.clipPlane5, Fs(ss, "vClipPlane5", Ps), Ps = Ms.clipPlane6 ?? qs.clipPlane6, Fs(ss, "vClipPlane6", Ps)
    }

    function Fs(ss, Ms, qs) {
      if (qs) {
        const Ys = Ps.b.kN()?.floatingOriginOffset || as.l.ZeroReadOnly;
        ss.setFloat4(Ms, qs.normal.x, qs.normal.y, qs.normal.z, qs.d + as.l.Dot(qs.normal, Ys))
      }
    }
  },
  43896: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ss, Ms) {
        this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(Ms)
      }
      addCPUSkinningFallback(ss, Ms) {
        this._mesh = Ms, ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ss, Ms) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ss = ss.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Ms._bonesComputationForcedToCPU = !0;
          const qs = this._mesh.kN();
          for (let ss = 0; ss < qs.meshes.length; ss++) {
            const Ps = qs.meshes[ss];
            if (Ps.material) {
              if (Ps.computeBonesUsingShaders && 0 !== Ps.numBoneInfluencers)
                if (Ps.material.getEffect() === Ms) Ps.computeBonesUsingShaders = !1;
                else if (Ps.iH)
                for (const ss of Ps.iH) {
                  if (ss.effect === Ms) {
                    Ps.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Ps.computeBonesUsingShaders && Ps.numBoneInfluencers > 0 && (Ps.computeBonesUsingShaders = !1)
          }
        } else {
          const Ms = this._defines[this._currentRank];
          if (Ms)
            for (let qs = 0; qs < Ms.length; qs++) ss = ss.replace("#define " + Ms[qs], "");
          this._currentRank++
        }
        return ss
      }
    }
  },
  43825: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ts
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43637),
      bs = qs(40093),
      gs = qs(40091),
      vs = qs(43834),
      Fs = qs(43671),
      zs = qs(41789),
      Xs = qs(40809),
      ds = qs(43863),
      os = qs(43552);
    let Bs = (() => {
      var ss;
      let Ms, qs, Ys, bs, gs, vs, Fs, zs, Xs, ds, Bs, Os, is = [];
      return ss = class {
        constructor() {
          this._func = (0, Ps.m)(this, is), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(ss) {
          this._func = ss
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(ss) {
          this._backFunc = ss
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(ss) {
          this._funcRef = ss
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(ss) {
          this._funcMask = ss
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(ss) {
          this._opStencilFail = ss
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(ss) {
          this._opDepthFail = ss
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(ss) {
          this._opStencilDepthPass = ss
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(ss) {
          this._backOpStencilFail = ss
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(ss) {
          this._backOpDepthFail = ss
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(ss) {
          this._backOpStencilDepthPass = ss
        }
        get mask() {
          return this._mask
        }
        set mask(ss) {
          this._mask = ss
        }
        get enabled() {
          return this._enabled
        }
        set enabled(ss) {
          this._enabled = ss
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(ss) {
          os.e.Clone((() => ss), this)
        }
        serialize() {
          return os.e.Serialize(this)
        }
        parse(ss, Ms, qs) {
          os.e.Parse((() => this), ss, Ms, qs)
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ys = [(0, as.M)()], bs = [(0, as.M)()], gs = [(0, as.M)()], vs = [(0, as.M)()], Fs = [(0, as.M)()], zs = [(0, as.M)()], Xs = [(0, as.M)()], ds = [(0, as.M)()], Bs = [(0, as.M)()], Os = [(0, as.M)()], (0, Ps.i)(ss, null, Ms, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ss => "func" in ss,
            get: ss => ss.func
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, qs, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ss => "backFunc" in ss,
            get: ss => ss.backFunc
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, Ys, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcRef" in ss,
            get: ss => ss.funcRef
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, bs, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcMask" in ss,
            get: ss => ss.funcMask
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, gs, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilFail" in ss,
            get: ss => ss.opStencilFail
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, vs, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opDepthFail" in ss,
            get: ss => ss.opDepthFail
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, Fs, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilDepthPass" in ss,
            get: ss => ss.opStencilDepthPass
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, zs, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilFail" in ss,
            get: ss => ss.backOpStencilFail
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, Xs, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpDepthFail" in ss,
            get: ss => ss.backOpDepthFail
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, ds, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilDepthPass" in ss,
            get: ss => ss.backOpStencilDepthPass
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, Bs, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ss => "mask" in ss,
            get: ss => ss.mask
          },
          metadata: os
        }, null, is), (0, Ps.i)(ss, null, Os, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "enabled" in ss,
            get: ss => ss.enabled
          },
          metadata: os
        }, null, is), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss
    })();
    var Os = qs(43868),
      is = qs(43440),
      Ds = qs(43408);
    let ts = (() => {
      var ss;
      let Ms, qs, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, Ns = [],
        us = [],
        Vs = [],
        ws = [],
        rs = [],
        ms = [],
        sM = [],
        MM = [],
        qM = [],
        PM = [],
        aM = [],
        YM = [],
        bM = [],
        gM = [],
        vM = [],
        FM = [],
        zM = [],
        XM = [],
        dM = [],
        oM = [],
        BM = [],
        OM = [],
        JM = [],
        iM = [],
        DM = [],
        tM = [],
        GM = [],
        ZM = [],
        UM = [],
        QM = [],
        WM = [],
        EM = [],
        cM = [],
        SM = [],
        pM = [],
        HM = [],
        KM = [],
        nM = [],
        IM = [],
        kM = [],
        xM = [],
        LM = [],
        TM = [],
        lM = [],
        AM = [],
        fM = [],
        RM = [],
        yM = [],
        CM = [],
        eM = [],
        hM = [];
      return ss = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Ms) {
          this._useVertexPulling !== Ms && (this._useVertexPulling = Ms, this.dYs(ss.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(ss) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(Ms) {
          if (this._alpha === Ms) return;
          const qs = this._alpha;
          this._alpha = Ms, 1 !== qs && 1 !== Ms || this.dYs(ss.MiscDirtyFlag + ss.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Ms) {
          this._backFaceCulling !== Ms && (this._backFaceCulling = Ms, this.dYs(ss.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Ms) {
          const qs = Math.max(0, Math.min(0 | Ms, 4));
          this._textureRepetitionMode !== qs && (this._textureRepetitionMode = qs, this.dYs(ss.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Ms) {
          this._cullBackFaces !== Ms && (this._cullBackFaces = Ms, this.dYs(ss.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(ss) {
          this._blockDirtyMechanism !== ss && (this._blockDirtyMechanism = ss, ss || this.markDirty())
        }
        atomicMaterialsUpdate(ss) {
          this.blockDirtyMechanism = !0;
          try {
            ss(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(ss) {
          this._onDisposeObserver && this.lN.remove(this._onDisposeObserver), this._onDisposeObserver = this.lN.add(ss)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new bs.d), this._onBindObservable
        }
        set onBind(ss) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ss)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new bs.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new bs.d), this._onEffectCreatedObservable
        }
        set alphaMode(ss) {
          this._alphaMode[0] = ss
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[qs] !== Ms && (this._alphaMode[qs] = Ms, this.dYs(ss.TextureDirtyFlag))
        }
        set needDepthPrePass(ss) {
          this._needDepthPrePass !== ss && (this._needDepthPrePass = ss, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(Ms) {
          this._fogEnabled !== Ms && (this._fogEnabled = Ms, this.dYs(ss.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case ss.WireFrameFillMode:
            case ss.LineListDrawMode:
            case ss.LineLoopDrawMode:
            case ss.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(Ms) {
          this.fillMode = Ms ? ss.WireFrameFillMode : ss.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ss.PointFillMode:
            case ss.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Ms) {
          this.fillMode = Ms ? ss.PointFillMode : ss.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Ms) {
          this._fillMode !== Ms && (this._fillMode = Ms, this.dYs(ss.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ss) {
          const Ms = this.kN().hB().getCaps().fragmentDepthSupported;
          ss && !Ms && zs.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ss && Ms, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(ss) {
          this._isVertexOutputInvariant !== ss && (this._isVertexOutputInvariant = ss, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(ss) {
          this._drawWrapper = ss
        }
        constructor(Ms, qs, as) {
          let vs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Ps.m)(this, Ns), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Ps.m)(this, us, void 0), this.uniqueId = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, void 0)), this._loadedUniqueId = (0, Ps.m)(this, rs), this.name = (0, Ps.m)(this, ms, void 0), this.metadata = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, null)), this._internalMetadata = (0, Ps.m)(this, qM), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Ps.m)(this, PM, !1), this.checkReadyOnlyOnce = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, !1)), this.state = ((0, Ps.m)(this, bM), (0, Ps.m)(this, gM, "")), this._alpha = ((0, Ps.m)(this, vM), (0, Ps.m)(this, FM, 1)), this.inspectableCustomProperties = (0, Ps.m)(this, zM), this._backFaceCulling = (0, Ps.m)(this, XM, !0), this._textureRepetitionMode = ((0, Ps.m)(this, dM), (0, Ps.m)(this, oM, 0)), this.textureRepetitionHexTilingParams = ((0, Ps.m)(this, BM), (0, Ps.m)(this, OM, [1, .6, 7, .5])), this._cullBackFaces = ((0, Ps.m)(this, JM), (0, Ps.m)(this, iM, !0)), this._blockDirtyMechanism = ((0, Ps.m)(this, DM), !1), this.sideOrientation = (0, Ps.m)(this, tM, null), this.onCompiled = ((0, Ps.m)(this, GM), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.lN = new bs.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Ps.m)(this, ZM, [2]), this._needDepthPrePass = ((0, Ps.m)(this, UM), (0, Ps.m)(this, QM, !1)), this.disableDepthWrite = ((0, Ps.m)(this, WM), (0, Ps.m)(this, EM, !1)), this.disableColorWrite = ((0, Ps.m)(this, cM), (0, Ps.m)(this, SM, !1)), this.forceDepthWrite = ((0, Ps.m)(this, pM), (0, Ps.m)(this, HM, !1)), this.depthFunction = ((0, Ps.m)(this, KM), (0, Ps.m)(this, nM, 0)), this.separateCullingPass = ((0, Ps.m)(this, IM), (0, Ps.m)(this, kM, !1)), this._fogEnabled = ((0, Ps.m)(this, xM), (0, Ps.m)(this, LM, !0)), this.pointSize = ((0, Ps.m)(this, TM), (0, Ps.m)(this, lM, 1)), this.zOffset = ((0, Ps.m)(this, AM), (0, Ps.m)(this, fM, 0)), this.zOffsetUnits = ((0, Ps.m)(this, RM), (0, Ps.m)(this, yM, 0)), this.clipPlane = (0, Ps.m)(this, CM), this.stencil = new Bs, this._isVertexOutputInvariant = (0, Ps.m)(this, eM, ss.ForceVertexOutputInvariant), this._materialContext = (0, Ps.m)(this, hM), this._useUBO = !1, this._fillMode = ss.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Ms;
          const zs = qs || gs.d.LastCreatedScene;
          zs && (this._scene = zs, this._dirtyCallbacks = {}, this._forceGLSL = vs, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Ms || Ys.j.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.hB().createMaterialContext(), this._drawWrapper = new ds.c(this._scene.hB(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new Fs.c(this._scene.hB(), void 0, void 0, Ms), this._useUBO = this.kN().hB().supportsUniformBuffers, this._createUniformBuffer(), as || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ss.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ss = this.kN().hB();
          this._uniformBuffer?.dispose(), ss.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Fs.c(ss, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Fs.c(this._scene.hB(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(ss) {
          return "Name: " + this.name
        }
        getClassName() {
          return "Material"
        }
        get _isMaterial() {
          return !0
        }
        get isFrozen() {
          return this.checkReadyOnlyOnce
        }
        freeze() {
          this.markDirty(), this.checkReadyOnlyOnce = !0
        }
        unfreeze() {
          this.markDirty(), this.checkReadyOnlyOnce = !1
        }
        isReady(ss, Ms) {
          return !0
        }
        isReadyForSubMesh(ss, Ms, qs) {
          const Ps = Ms.materialDefines;
          return !!Ps && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ps, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        kN() {
          return this._scene
        }
        _getEffectiveOrientation(ss) {
          return null !== this.sideOrientation ? this.sideOrientation : ss.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(ss) {
          this._transparencyMode = ss
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === ss.MATERIAL_ALPHABLEND || this._transparencyMode === ss.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === ss.MATERIAL_ALPHATEST || this._transparencyMode === ss.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === ss.MATERIAL_OPAQUE || this._transparencyMode === ss.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(ss) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : ss.visibility < 1 || !this._disableAlphaBlending && (ss.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(ss) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(ss) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const qs = this.kN().meshes;
          for (const ss of qs)
            if (ss.iH)
              for (const qs of ss.iH)
                if (qs.rB() === this)
                  for (const ss of qs._drawWrappers) ss && this._materialContext === ss.materialContext && (ss._wasPreviouslyReady = !1, ss._wasPreviouslyUsingInstances = null, ss._forceRebindOnNextCall = Ms);
          Ms && this.dYs(ss.AllDirtyFlag)
        }
        _preBind(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ps = this._scene.hB(),
            as = (null == qs ? this.sideOrientation : qs) === ss.ClockWiseSideOrientation,
            Ys = Ms || this._getDrawWrapper();
          return (0, is.d)(Ys) && Ys.materialContext && (Ys.materialContext.useVertexPulling = this.useVertexPulling), Ps.enableEffect(Ys), Ps.setState(this.backFaceCulling, this.zOffset, !1, as, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), as
        }
        bind(ss, Ms) {}
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          this._eventInfo.ubo = ss, this._callbackPluginEventGeneric(8, this._eventInfo), ss.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ss, Ms, qs) {
          const Ps = qs._drawWrapper;
          this._eventInfo.subMesh = qs, this._callbackPluginEventBindForSubMesh(this._eventInfo), Ps._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ss) {}
        bindView(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ss.setMatrix("view", this.kN().getViewMatrix())
        }
        bindViewProjection(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ss.setMatrix("viewProjection", this.kN().getTransformMatrix()), ss.setMatrix("projection", this.kN().getProjectionMatrix()), ss.setMatrix("inverseProjection", this.kN().getInverseProjectionMatrix()))
        }
        bindEyePosition(ss, Ms) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ss, Ms)
        }
        _afterBind(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Ms && (this._needToBindSceneUbo = !1, (0, Os.u)(Ms, this.kN().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ss ? ss.visibility : 1, this._onBindObservable && ss && this._onBindObservable.notifyObservers(ss), this.disableDepthWrite) {
            const ss = this._scene.hB();
            this._cachedDepthWriteState = ss.getDepthWrite(), ss.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ss = this._scene.hB();
            this._cachedColorWriteState = ss.getColorWrite(), ss.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ss = this._scene.hB();
            this._cachedDepthFunctionState = ss.getDepthFunction() || 0, ss.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.hB().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.hB().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.hB().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(ss) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = ss, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(ss) {
          return null
        }
        _clonePlugins(Ms, qs) {
          const Ps = {};
          if (this._serializePlugins(Ps), ss._ParsePlugins(Ps, Ms, this._scene, qs), this.pluginManager)
            for (const ss of this.pluginManager._plugins) {
              const qs = Ms.pluginManager.getPlugin(ss.name);
              qs && ss.copyTo(qs)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ss = [];
            for (const Ms in this.meshMap) {
              const qs = this.meshMap[Ms];
              qs && ss.push(qs)
            }
            return ss
          }
          return this._scene.meshes.filter((ss => ss.material === this))
        }
        forceCompilation(ss, Ms, qs, Ps) {
          const as = {
              clipPlane: !1,
              useInstances: !1,
              ...qs
            },
            Ys = this.kN(),
            bs = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const gs = () => {
            if (!this._scene || !this._scene.hB()) return;
            const qs = Ys.clipPlane;
            if (as.clipPlane && (Ys.clipPlane = new Xs.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let qs = !0,
                Ys = null;
              if (ss.iH) {
                const Ms = new vs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
                Ms.materialDefines && (Ms.materialDefines._renderId = -1), this.isReadyForSubMesh(ss, Ms, as.useInstances) || (Ms.effect && Ms.effect.getCompilationError() && Ms.effect.allFallbacksProcessed() ? Ys = Ms.effect.getCompilationError() : (qs = !1, setTimeout(gs, 16)))
              }
              qs && (this.allowShaderHotSwapping = bs, Ys && Ps && Ps(Ys), Ms && Ms(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = bs, Ms && Ms(this)) : setTimeout(gs, 16);
            as.clipPlane && (Ys.clipPlane = qs)
          };
          gs()
        }
        async forceCompilationAsync(ss, Ms) {
          return await new Promise(((qs, Ps) => {
            this.forceCompilation(ss, (() => {
              qs()
            }), Ms, (ss => {
              Ps(ss)
            }))
          }))
        }
        dYs(Ms) {
          this.kN().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ss._DirtyCallbackArray.length = 0, Ms & ss.ImageProcessingDirtyFlag && ss._DirtyCallbackArray.push(ss._ImageProcessingDirtyCallBack), Ms & ss.TextureDirtyFlag && ss._DirtyCallbackArray.push(ss._TextureDirtyCallBack), Ms & ss.LightDirtyFlag && ss._DirtyCallbackArray.push(ss._LightsDirtyCallBack), Ms & ss.FresnelDirtyFlag && ss._DirtyCallbackArray.push(ss._FresnelDirtyCallBack), Ms & ss.AttributesDirtyFlag && ss._DirtyCallbackArray.push(ss._AttributeDirtyCallBack), Ms & ss.MiscDirtyFlag && ss._DirtyCallbackArray.push(ss._MiscDirtyCallBack), Ms & ss.PrePassDirtyFlag && ss._DirtyCallbackArray.push(ss._PrePassDirtyCallBack), ss._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ss._RunDirtyCallBacks), this.kN().resetCachedMaterial())
        }
        resetDrawCache() {
          const ss = this.kN().meshes;
          for (const Ms of ss)
            if (Ms.iH)
              for (const ss of Ms.iH) ss.rB() === this && ss.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ss) {
          const Ms = this.kN();
          if (Ms.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const qs = Ms.meshes;
          for (const Ps of qs)
            if (Ps.iH)
              for (const qs of Ps.iH) {
                if ((qs.rB() || (Ms._hasDefaultMaterial ? Ms.defaultMaterial : null)) === this)
                  for (const Ms of qs._drawWrappers) Ms && Ms.defines && Ms.defines.markAllAsDirty && this._materialContext === Ms.materialContext && ss(Ms.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.kN().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ss = this.kN().enablePrePassRenderer();
          ss && ss.dYs()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(ss._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(ss._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(ss._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(ss._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(ss._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(ss._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(ss._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ss._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const ss = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.lN.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ss)
            }))
          }
        }
        setPrePassRenderer(ss) {
          return !1
        }
        dispose(ss, Ms, qs) {
          const Ps = this.kN();
          if (Ps.stopAnimation(this), Ps.freeProcessedMaterials(), Ps.removeMaterial(this), this._eventInfo.forceDisposeTextures = Ms, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ss = this._parentContainer.materials.indexOf(this);
            ss > -1 && this._parentContainer.materials.splice(ss, 1), this._parentContainer = null
          }
          if (!0 !== qs)
            if (this.meshMap)
              for (const as in this.meshMap) {
                const ss = this.meshMap[as];
                this._disposeMeshResources(ss)
              } else {
                const ss = Ps.meshes;
                for (const Ms of ss) this._disposeMeshResources(Ms)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.lN.notifyObservers(this), this.lN.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ss) {
          if (!ss) return;
          const Ms = ss.geometry,
            qs = ss._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ss.iH && qs)
              for (const Ps of ss.iH) {
                const ss = Ps._drawWrappers;
                for (let as = 0; as < ss.length; as++) {
                  const Ys = ss[as]?.effect;
                  if (!Ys) continue;
                  qs[as] === this && (Ms?._releaseVertexArrayObject(Ys), Ps._removeDrawWrapper(as, !0, !0))
                }
              }
          } else Ms?._releaseVertexArrayObject(this._drawWrapper.effect);
          ss.material !== this || ss.Szs || (ss.material = null)
        }
        serialize() {
          const ss = os.e.Serialize(this);
          return ss.stencil = this.stencil.serialize(), ss.uniqueId = this.uniqueId, this._serializePlugins(ss), ss
        }
        _serializePlugins(ss) {
          if (ss.plugins = {}, this.pluginManager)
            for (const Ms of this.pluginManager._plugins) Ms.doNotSerialize || (ss.plugins[Ms.getClassName()] = Ms.serialize())
        }
        static ParseAlphaMode(ss, Ms) {
          void 0 !== ss._alphaMode ? Ms._alphaMode = Array.isArray(ss._alphaMode) ? [...ss._alphaMode] : [ss._alphaMode] : void 0 !== ss.alphaMode ? Ms._alphaMode = Array.isArray(ss.alphaMode) ? [...ss.alphaMode] : [ss.alphaMode] : Ms._alphaMode = [2]
        }
        static Parse(Ms, qs, Ps) {
          if (Ms.customType) {
            if ("BABYLON.PBRMaterial" === Ms.customType && Ms.overloadedAlbedo && (Ms.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return zs.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Ms.customType = "BABYLON.StandardMaterial";
          const as = Ys.j.Instantiate(Ms.customType).Parse(Ms, qs, Ps);
          return as._loadedUniqueId = Ms.uniqueId, ss.ParseAlphaMode(Ms, as), as
        }
        static _ParsePlugins(ss, Ms, qs, Ps) {
          if (ss.plugins)
            for (const as in ss.plugins) {
              const bs = ss.plugins[as];
              let gs = Ms.pluginManager?.getPlugin(bs.name);
              if (!gs) {
                const ss = Ys.j.Instantiate("BABYLON." + as);
                ss && (gs = new ss(Ms))
              }
              gs?.parse(bs, qs, Ps)
            }
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [(0, as.M)()], qs = [(0, as.M)()], Ds = [(0, as.M)()], ts = [(0, as.M)()], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)("alpha")], Ws = [(0, as.M)("backFaceCulling")], Es = [(0, as.M)("textureRepetitionMode")], cs = [(0, as.M)("textureRepetitionHexTilingParams")], Ss = [(0, as.M)("cullBackFaces")], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], ns = [(0, as.M)()], Is = [(0, as.M)()], ks = [(0, as.M)()], xs = [(0, as.M)()], Ls = [(0, as.M)()], Ts = [(0, as.M)("fogEnabled")], ls = [(0, as.M)()], As = [(0, as.M)()], fs = [(0, as.M)()], Rs = [(0, as.M)()], ys = [(0, as.M)()], Cs = [(0, as.M)()], es = [(0, as.M)()], hs = [(0, as.M)()], (0, Ps.i)(ss, null, Rs, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointsCloud" in ss,
            get: ss => ss.pointsCloud
          },
          metadata: Ys
        }, null, Ns), (0, Ps.i)(ss, null, ys, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fillMode" in ss,
            get: ss => ss.fillMode
          },
          metadata: Ys
        }, null, Ns), (0, Ps.i)(ss, null, Cs, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLogarithmicDepth" in ss,
            get: ss => ss.useLogarithmicDepth
          },
          metadata: Ys
        }, null, Ns), (0, Ps.i)(ss, null, hs, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "transparencyMode" in ss,
            get: ss => ss.transparencyMode
          },
          metadata: Ys
        }, null, Ns), (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Ms) => {
              ss.id = Ms
            }
          },
          metadata: Ys
        }, us, Vs), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Ms) => {
              ss.uniqueId = Ms
            }
          },
          metadata: Ys
        }, ws, rs), (0, Ps.i)(null, null, Ds, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Ms) => {
              ss.name = Ms
            }
          },
          metadata: Ys
        }, ms, sM), (0, Ps.i)(null, null, ts, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Ms) => {
              ss.metadata = Ms
            }
          },
          metadata: Ys
        }, MM, qM), (0, Ps.i)(null, null, Gs, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnEveryCall" in ss,
            get: ss => ss.checkReadyOnEveryCall,
            set: (ss, Ms) => {
              ss.checkReadyOnEveryCall = Ms
            }
          },
          metadata: Ys
        }, PM, aM), (0, Ps.i)(null, null, Zs, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnlyOnce" in ss,
            get: ss => ss.checkReadyOnlyOnce,
            set: (ss, Ms) => {
              ss.checkReadyOnlyOnce = Ms
            }
          },
          metadata: Ys
        }, YM, bM), (0, Ps.i)(null, null, Us, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Ms) => {
              ss.state = Ms
            }
          },
          metadata: Ys
        }, gM, vM), (0, Ps.i)(null, null, Qs, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alpha" in ss,
            get: ss => ss._alpha,
            set: (ss, Ms) => {
              ss._alpha = Ms
            }
          },
          metadata: Ys
        }, FM, zM), (0, Ps.i)(null, null, Ws, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_backFaceCulling" in ss,
            get: ss => ss._backFaceCulling,
            set: (ss, Ms) => {
              ss._backFaceCulling = Ms
            }
          },
          metadata: Ys
        }, XM, dM), (0, Ps.i)(null, null, Es, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_textureRepetitionMode" in ss,
            get: ss => ss._textureRepetitionMode,
            set: (ss, Ms) => {
              ss._textureRepetitionMode = Ms
            }
          },
          metadata: Ys
        }, oM, BM), (0, Ps.i)(null, null, cs, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRepetitionHexTilingParams" in ss,
            get: ss => ss.textureRepetitionHexTilingParams,
            set: (ss, Ms) => {
              ss.textureRepetitionHexTilingParams = Ms
            }
          },
          metadata: Ys
        }, OM, JM), (0, Ps.i)(null, null, Ss, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ss => "_cullBackFaces" in ss,
            get: ss => ss._cullBackFaces,
            set: (ss, Ms) => {
              ss._cullBackFaces = Ms
            }
          },
          metadata: Ys
        }, iM, DM), (0, Ps.i)(null, null, ps, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ss => "sideOrientation" in ss,
            get: ss => ss.sideOrientation,
            set: (ss, Ms) => {
              ss.sideOrientation = Ms
            }
          },
          metadata: Ys
        }, tM, GM), (0, Ps.i)(null, null, Hs, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alphaMode" in ss,
            get: ss => ss._alphaMode,
            set: (ss, Ms) => {
              ss._alphaMode = Ms
            }
          },
          metadata: Ys
        }, ZM, UM), (0, Ps.i)(null, null, Ks, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ss => "_needDepthPrePass" in ss,
            get: ss => ss._needDepthPrePass,
            set: (ss, Ms) => {
              ss._needDepthPrePass = Ms
            }
          },
          metadata: Ys
        }, QM, WM), (0, Ps.i)(null, null, ns, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableDepthWrite" in ss,
            get: ss => ss.disableDepthWrite,
            set: (ss, Ms) => {
              ss.disableDepthWrite = Ms
            }
          },
          metadata: Ys
        }, EM, cM), (0, Ps.i)(null, null, Is, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableColorWrite" in ss,
            get: ss => ss.disableColorWrite,
            set: (ss, Ms) => {
              ss.disableColorWrite = Ms
            }
          },
          metadata: Ys
        }, SM, pM), (0, Ps.i)(null, null, ks, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceDepthWrite" in ss,
            get: ss => ss.forceDepthWrite,
            set: (ss, Ms) => {
              ss.forceDepthWrite = Ms
            }
          },
          metadata: Ys
        }, HM, KM), (0, Ps.i)(null, null, xs, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ss => "depthFunction" in ss,
            get: ss => ss.depthFunction,
            set: (ss, Ms) => {
              ss.depthFunction = Ms
            }
          },
          metadata: Ys
        }, nM, IM), (0, Ps.i)(null, null, Ls, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "separateCullingPass" in ss,
            get: ss => ss.separateCullingPass,
            set: (ss, Ms) => {
              ss.separateCullingPass = Ms
            }
          },
          metadata: Ys
        }, kM, xM), (0, Ps.i)(null, null, Ts, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_fogEnabled" in ss,
            get: ss => ss._fogEnabled,
            set: (ss, Ms) => {
              ss._fogEnabled = Ms
            }
          },
          metadata: Ys
        }, LM, TM), (0, Ps.i)(null, null, ls, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointSize" in ss,
            get: ss => ss.pointSize,
            set: (ss, Ms) => {
              ss.pointSize = Ms
            }
          },
          metadata: Ys
        }, lM, AM), (0, Ps.i)(null, null, As, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffset" in ss,
            get: ss => ss.zOffset,
            set: (ss, Ms) => {
              ss.zOffset = Ms
            }
          },
          metadata: Ys
        }, fM, RM), (0, Ps.i)(null, null, fs, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffsetUnits" in ss,
            get: ss => ss.zOffsetUnits,
            set: (ss, Ms) => {
              ss.zOffsetUnits = Ms
            }
          },
          metadata: Ys
        }, yM, CM), (0, Ps.i)(null, null, es, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ss => "_isVertexOutputInvariant" in ss,
            get: ss => ss._isVertexOutputInvariant,
            set: (ss, Ms) => {
              ss._isVertexOutputInvariant = Ms
            }
          },
          metadata: Ys
        }, eM, hM), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss.TriangleFillMode = 0, ss.WireFrameFillMode = 1, ss.PointFillMode = 2, ss.PointListDrawMode = 3, ss.LineListDrawMode = 4, ss.LineLoopDrawMode = 5, ss.LineStripDrawMode = 6, ss.TriangleStripDrawMode = 7, ss.TriangleFanDrawMode = 8, ss.ClockWiseSideOrientation = 0, ss.CounterClockWiseSideOrientation = 1, ss.ImageProcessingDirtyFlag = 64, ss.TextureDirtyFlag = 1, ss.LightDirtyFlag = 2, ss.FresnelDirtyFlag = 4, ss.AttributesDirtyFlag = 8, ss.MiscDirtyFlag = 16, ss.PrePassDirtyFlag = 32, ss.AllDirtyFlag = 127, ss.MATERIAL_OPAQUE = 0, ss.MATERIAL_ALPHATEST = 1, ss.MATERIAL_ALPHABLEND = 2, ss.MATERIAL_ALPHATESTANDBLEND = 3, ss.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ss.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.OnEventObservable = new bs.d, ss.ForceVertexOutputInvariant = !1, ss._AllDirtyCallBack = ss => ss.markAllAsDirty(), ss._ImageProcessingDirtyCallBack = ss => ss.markAsImageProcessingDirty(), ss._TextureDirtyCallBack = ss => ss.markAsTexturesDirty(), ss._FresnelDirtyCallBack = ss => ss.markAsFresnelDirty(), ss._MiscDirtyCallBack = ss => ss.markAsMiscDirty(), ss._PrePassDirtyCallBack = ss => ss.markAsPrePassDirty(), ss._LightsDirtyCallBack = ss => ss.markAsLightDirty(), ss._AttributeDirtyCallBack = ss => ss.markAsAttributesDirty(), ss._FresnelAndMiscDirtyCallBack = Ms => {
        ss._FresnelDirtyCallBack(Ms), ss._MiscDirtyCallBack(Ms)
      }, ss._TextureAndMiscDirtyCallBack = Ms => {
        ss._TextureDirtyCallBack(Ms), ss._MiscDirtyCallBack(Ms)
      }, ss._DirtyCallbackArray = [], ss._RunDirtyCallBacks = Ms => {
        for (const qs of ss._DirtyCallbackArray) qs(Ms)
      }, ss
    })();
    Object.getOwnPropertyDescriptor(ts.prototype, "pluginManager") || Object.defineProperty(ts.prototype, "pluginManager", (0, Ds.g)("Material", "pluginManager"))
  },
  43884: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(43425);
    class as {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ss) {
        this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ss) {
        this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ss) {
        this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ss) {
        this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ss) {
        this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ss) {
        this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ss) {
        this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ss) {
        this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ss) {
        this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ss) {
        this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ss) {
        this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ss) {
        this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ss) {
        this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ss) {
        this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ss) {
        this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ss) {
        this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ss) {
        this._ClearCoatBumpTextureEnabled !== ss && (this._ClearCoatBumpTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ss) {
        this._ClearCoatTintTextureEnabled !== ss && (this._ClearCoatTintTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ss) {
        this._SheenTextureEnabled !== ss && (this._SheenTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ss) {
        this._AnisotropicTextureEnabled !== ss && (this._AnisotropicTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ss) {
        this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ss) {
        this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ss) {
        this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ss) {
        this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ss) {
        this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, Ps.d.MarkAllMaterialsAsDirty(1))
      }
    }
    as._DiffuseTextureEnabled = !0, as._BaseWeightTextureEnabled = !0, as._BaseDiffuseRoughnessTextureEnabled = !0, as._DetailTextureEnabled = !0, as._DecalMapEnabled = !0, as._AmbientTextureEnabled = !0, as._OpacityTextureEnabled = !0, as._ReflectionTextureEnabled = !0, as._EmissiveTextureEnabled = !0, as._SpecularTextureEnabled = !0, as._BumpTextureEnabled = !0, as._LightmapTextureEnabled = !0, as._RefractionTextureEnabled = !0, as._ColorGradingTextureEnabled = !0, as._FresnelEnabled = !0, as._ClearCoatTextureEnabled = !0, as._ClearCoatBumpTextureEnabled = !0, as._ClearCoatTintTextureEnabled = !0, as._SheenTextureEnabled = !0, as._AnisotropicTextureEnabled = !0, as._ThicknessTextureEnabled = !0, as._RefractionIntensityTextureEnabled = !0, as._TranslucencyIntensityTextureEnabled = !0, as._TranslucencyColorTextureEnabled = !0, as._IridescenceTextureEnabled = !0
  },
  43868: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => Us,
      G: () => ps,
      K: () => Hs,
      M: () => os,
      O: () => ds,
      P: () => ys,
      R: () => Ts,
      U: () => xs,
      X: () => ks,
      _: () => Gs,
      c: () => Is,
      cb: () => ns,
      db: () => Cs,
      g: () => Qs,
      hb: () => es,
      k: () => Xs,
      l: () => Ds,
      lb: () => hs,
      m: () => ts,
      n: () => Ss,
      o: () => vs,
      ob: () => ws,
      pb: () => us,
      r: () => Os,
      tb: () => Vs,
      u: () => is,
      v: () => Zs,
      wb: () => Bs,
      y: () => Ks
    });
    var Ps = qs(41789),
      as = qs(40091),
      Ys = qs(43736),
      bs = qs(43876),
      gs = qs(43884);

    function vs(ss, Ms, qs) {
      if (!ss || ss.LOGARITHMICDEPTH || ss.indexOf && ss.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ss = qs.activeCamera;
        1 === ss.mode && Ps.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Ms.setFloat("logarithmicDepthConstant", 2 / (Math.log(ss.maxZ + 1) / Math.LN2))
      }
    }
    const Fs = {
        r: 0,
        g: 0,
        b: 0
      },
      zs = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      qs && ss.fogEnabled && (!Ms || Ms.applyFog) && 0 !== ss.fogMode && (qs.setFloat4("vFogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), Ps ? (ss.fogColor.toLinearSpaceToRef(Fs, ss.hB().useExactSrgbConversions), qs.setColor3("vFogColor", Fs)) : qs.setColor3("vFogColor", ss.fogColor))
    }

    function ds(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
      const Xs = ss.numMaxInfluencers || ss.numInfluencers;
      return Xs <= 0 ? 0 : (Ms.push("#define MORPHTARGETS"), ss.hasPositions && Ms.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ss.hasNormals && Ms.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ss.hasTangents && Ms.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ss.hasUVs && Ms.push("#define MORPHTARGETTEXTURE_HASUVS"), ss.hasUV2s && Ms.push("#define MORPHTARGETTEXTURE_HASUV2S"), ss.hasColors && Ms.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ss.supportsPositions && as && Ms.push("#define MORPHTARGETS_POSITION"), ss.supportsNormals && Ys && Ms.push("#define MORPHTARGETS_NORMAL"), ss.supportsTangents && bs && Ms.push("#define MORPHTARGETS_TANGENT"), ss.supportsUVs && gs && Ms.push("#define MORPHTARGETS_UV"), ss.supportsUV2s && vs && Ms.push("#define MORPHTARGETS_UV2"), ss.supportsColors && Fs && Ms.push("#define MORPHTARGETS_COLOR"), Ms.push("#define NUM_MORPH_INFLUENCERS " + Xs), ss.isUsingTextureForTargets && Ms.push("#define MORPHTARGETS_TEXTURE"), zs.NUM_MORPH_INFLUENCERS = Xs, zs.NORMAL = Ys, zs.TANGENT = bs, zs.UV = gs, zs.UV2 = vs, zs.COLOR = Fs, os(qs, Ps, zs, as), Xs)
    }

    function os(ss, Ms, qs) {
      let Ys = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const bs = qs.NUM_MORPH_INFLUENCERS;
      if (bs > 0 && as.d.LastCreatedEngine) {
        const gs = as.d.LastCreatedEngine.getCaps().maxVertexAttribs,
          vs = Ms.morphTargetManager;
        if (vs?.isUsingTextureForTargets) return;
        const Fs = vs && vs.supportsPositions && Ys,
          zs = vs && vs.supportsNormals && qs.NORMAL,
          Xs = vs && vs.supportsTangents && qs.TANGENT,
          ds = vs && vs.supportsUVs && qs.UV1,
          os = vs && vs.supportsUV2s && qs.UV2,
          Bs = vs && vs.supportsColors && qs.VERTEXCOLOR;
        for (let qs = 0; qs < bs; qs++) Fs && ss.push("position" + qs), zs && ss.push("normal" + qs), Xs && ss.push("tangent" + qs), ds && ss.push("uv_" + qs), os && ss.push("uv2_" + qs), Bs && ss.push("color" + qs), ss.length > gs && Ps.e.Error("Cannot add more vertex attributes for mesh " + Ms.name)
      }
    }

    function Bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), Ms && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
    }

    function Os(ss, Ms) {
      const qs = ss.morphTargetManager;
      ss && qs && Ms.setFloatArray("morphTargetInfluences", qs.influences)
    }

    function is(ss, Ms) {
      Ms.bindToEffect(ss, "Scene")
    }

    function Ds(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        vs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Xs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        ds = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ss.texturesEnabled && as && gs.e.ReflectionTextureEnabled) {
        if (qs.jqs("reflectionMatrix", as.getReflectionTextureMatrix()), qs.updateFloat2("vReflectionInfos", as.level * ss.iblIntensity, ds), vs && as.boundingBoxSize) {
          const ss = as;
          qs.updateVector3("vReflectionPosition", ss.boundingBoxPosition), qs.updateVector3("vReflectionSize", ss.boundingBoxSize)
        }
        if (Ys) {
          const ss = as.getSize().width;
          qs.updateFloat2("vReflectionFilteringInfo", ss, Math.log2(ss))
        }
        if (zs && !Ms.USEIRRADIANCEMAP) {
          const ss = as.sphericalPolynomial;
          if (Ms.USESPHERICALFROMREFLECTIONMAP && ss)
            if (Ms.SPHERICAL_HARMONICS) {
              const Ms = ss.preScaledHarmonics;
              qs.updateVector3("vSphericalL00", Ms.l00), qs.updateVector3("vSphericalL1_1", Ms.l1_1), qs.updateVector3("vSphericalL10", Ms.l10), qs.updateVector3("vSphericalL11", Ms.l11), qs.updateVector3("vSphericalL2_2", Ms.l2_2), qs.updateVector3("vSphericalL2_1", Ms.l2_1), qs.updateVector3("vSphericalL20", Ms.l20), qs.updateVector3("vSphericalL21", Ms.l21), qs.updateVector3("vSphericalL22", Ms.l22)
            } else qs.updateFloat3("vSphericalX", ss.x.x, ss.x.y, ss.x.z), qs.updateFloat3("vSphericalY", ss.y.x, ss.y.y, ss.y.z), qs.updateFloat3("vSphericalZ", ss.z.x, ss.z.y, ss.z.z), qs.updateFloat3("vSphericalXX_ZZ", ss.xx.x - ss.zz.x, ss.xx.y - ss.zz.y, ss.xx.z - ss.zz.z), qs.updateFloat3("vSphericalYY_ZZ", ss.yy.x - ss.zz.x, ss.yy.y - ss.zz.y, ss.yy.z - ss.zz.z), qs.updateFloat3("vSphericalZZ", ss.zz.x, ss.zz.y, ss.zz.z), qs.updateFloat3("vSphericalXY", ss.xy.x, ss.xy.y, ss.xy.z), qs.updateFloat3("vSphericalYZ", ss.yz.x, ss.yz.y, ss.yz.z), qs.updateFloat3("vSphericalZX", ss.zx.x, ss.zx.y, ss.zx.z)
        } else Fs && Ms.USEIRRADIANCEMAP && Ms.USE_IRRADIANCE_DOMINANT_DIRECTION && as.irradianceTexture && qs.updateVector3("vReflectionDominantDirection", as.irradianceTexture._dominantDirection);
        bs && qs.updateFloat3("vReflectionMicrosurfaceInfos", as.getSize().width, as.lodGenerationScale, as.lodGenerationOffset)
      }
      Xs && qs.updateColor3("vReflectionColor", Ps)
    }

    function ts(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ps && gs.e.ReflectionTextureEnabled) {
        Ms.LODBASEDMICROSFURACE ? qs.setTexture("reflectionSampler", Ps) : (qs.setTexture("reflectionSampler", Ps._lodTextureMid || Ps), qs.setTexture("reflectionSamplerLow", Ps._lodTextureLow || Ps), qs.setTexture("reflectionSamplerHigh", Ps._lodTextureHigh || Ps)), Ms.USEIRRADIANCEMAP && qs.setTexture("irradianceSampler", Ps.irradianceTexture);
        const Ys = ss.iblCdfGenerator;
        as && Ys && qs.setTexture("icdfSampler", Ys.getIcdfTexture())
      }
    }

    function Gs(ss, Ms, qs) {
      Ms._needUVs = !0, Ms[qs] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (Ms[qs + "DIRECTUV"] = ss.coordinatesIndex + 1, Ms["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : Ms[qs + "DIRECTUV"] = 0
    }

    function Zs(ss, Ms, qs) {
      const Ps = ss.getTextureMatrix();
      Ms.jqs(qs + "Matrix", Ps)
    }

    function Us(ss, Ms, qs) {
      qs.BAKED_VERTEX_ANIMATION_TEXTURE && qs.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
    }

    function Qs(ss, Ms, qs) {
      var Ps;
      if (Ms && ss && (ss.computeBonesUsingShaders && Ms._bonesComputationForcedToCPU && (ss.computeBonesUsingShaders = !1), ss.useBones && ss.computeBonesUsingShaders && ss.skeleton)) {
        const as = ss.skeleton;
        if (as.isUsingTextureForMatrices && Ms.getUniformIndex("boneTextureInfo") > -1) {
          const qs = as.getTransformMatrixTexture(ss);
          Ms.setTexture("boneSampler", qs), Ms.setFloat2("boneTextureInfo", as._textureWidth, as._textureHeight)
        } else {
          const Ys = as.getTransformMatrices(ss);
          Ys && (Ms.setMatrices("mBones", Ys), qs && ss.kN().prePassRenderer && ss.kN().prePassRenderer.getIndex(2) && (qs.previousBones[ss.uniqueId] || (qs.previousBones[ss.uniqueId] = Ys.slice()), Ms.setMatrices("mPreviousBones", qs.previousBones[ss.uniqueId]), Ps = Ys, qs.previousBones[ss.uniqueId].set(Ps)))
        }
      }
    }

    function Ws(ss, Ms, qs, Ps, as) {
      let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ss._bindLight(Ms, qs, Ps, as, Ys)
    }
    const Es = 4,
      cs = new WeakMap;

    function Ss(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Ys = Math.min(Ms.lightSources.length, as);
      for (let bs = 0; bs < Ys; bs++) {
        Ws(Ms.lightSources[bs], bs, ss, qs, "boolean" === typeof Ps ? Ps : Ps.SPECULARTERM, Ms.receiveShadows)
      }
    }

    function ps(ss, Ms, qs, Ps) {
      qs.NUM_BONE_INFLUENCERS > 0 && (Ps.addCPUSkinningFallback(0, Ms), ss.push("matricesIndices"), ss.push("matricesWeights"), qs.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
    }

    function Hs(ss, Ms) {
      (Ms.INSTANCES || Ms.THIN_INSTANCES) && Bs(ss, !!Ms.PREPASS_VELOCITY), Ms.INSTANCESCOLOR && ss.push("instanceColor")
    }

    function Ks(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        as = 0;
      for (let Ys = 0; Ys < qs && ss["LIGHT" + Ys]; Ys++) Ys > 0 && (as = Ps + Ys, Ms.addFallback(as, "LIGHT" + Ys)), ss.SHADOWS || (ss["SHADOW" + Ys] && Ms.addFallback(Ps, "SHADOW" + Ys), ss["SHADOWPCF" + Ys] && Ms.addFallback(Ps, "SHADOWPCF" + Ys), ss["SHADOWPCSS" + Ys] && Ms.addFallback(Ps, "SHADOWPCSS" + Ys), ss["SHADOWPOISSON" + Ys] && Ms.addFallback(Ps, "SHADOWPOISSON" + Ys), ss["SHADOWESM" + Ys] && Ms.addFallback(Ps, "SHADOWESM" + Ys), ss["SHADOWCLOSEESM" + Ys] && Ms.addFallback(Ps, "SHADOWCLOSEESM" + Ys));
      return as
    }

    function ns(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Fs = arguments.length > 9 ? arguments[9] : void 0,
        zs = arguments.length > 10 ? arguments[10] : void 0;
      if (bs._areMiscDirty) {
        bs.LOGARITHMICDEPTH = qs, bs.POINTSIZE = Ps, bs.FOG = as && function(ss, Ms) {
          return Ms.fogEnabled && ss.applyFog && 0 !== Ms.fogMode
        }(ss, Ms), bs.NONUNIFORMSCALING = ss.nonUniformScaling, bs.ALPHATEST = Ys, bs.DECAL_AFTER_DETAIL = gs, bs.USE_VERTEX_PULLING = vs, bs.RIGHT_HANDED = Ms.useRightHandedSystem;
        const Xs = vs ? Fs?.geometry?.getIndexBuffer() : null,
          ds = !!Fs && Fs.isUnIndexed;
        bs.VERTEX_PULLING_USE_INDEX_BUFFER = !!Xs && !ds, bs.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Xs || ds) && Xs.is32Bits, bs.VERTEXOUTPUT_INVARIANT = !!zs
      }
    }

    function Is(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ss.lightsEnabled || Ps) return !0;
      const as = Ms.lightSources,
        Ys = Math.min(as.length, qs);
      for (let bs = 0; bs < Ys; bs++)
        if (!as[bs].areLightTexturesReady()) return !1;
      return !0
    }

    function ks(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!qs._areLightsDirty) return qs._needNormals;
      const gs = Ys;
      Ys = function(ss, Ms) {
        const qs = ss.hB().getCaps().maxUniformBuffersPerShaderStage;
        if (null == qs) return Ms;
        const Ps = Math.max(qs - Es, 1);
        return Math.min(Ms, Ps)
      }(ss, Ys);
      let vs = 0;
      const Fs = {
        needNormals: qs._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ss.lightsEnabled && !bs) {
        Ms.lightSources.length > Ys && Ys < gs && function(ss, Ms, qs, as) {
          let Ys = cs.get(ss);
          Ys || (Ys = new Set, cs.set(ss, Ys)), Ys.has(as) || (Ys.add(as), Ps.e.Warn(`maxSimultaneousLights is ${Ms} but this engine supports at most ${qs} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${as} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${as+Es} uniform buffers, over the device limit of ${ss.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${qs}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${qs} or less to silence this warning.`))
        }(ss.hB(), gs, Ys, Math.min(Ms.lightSources.length, gs));
        for (const Ps of Ms.lightSources)
          if (Ls(ss, Ms, Ps, vs, qs, as, Fs), vs++, vs === Ys) break
      }
      qs.SPECULARTERM = Fs.specularEnabled, qs.SHADOWS = Fs.shadowEnabled;
      const zs = Math.max(Ys, qs.MAXLIGHTCOUNT || 0);
      for (let Ps = vs; Ps < zs; Ps++) void 0 !== qs["LIGHT" + Ps] && (qs["LIGHT" + Ps] = !1, qs["HEMILIGHT" + Ps] = !1, qs["POINTLIGHT" + Ps] = !1, qs["DIRLIGHT" + Ps] = !1, qs["SPOTLIGHT" + Ps] = !1, qs["AREALIGHT" + Ps] = !1, qs["CLUSTLIGHT" + Ps] = !1, qs["SHADOW" + Ps] = !1, qs["SHADOWCSM" + Ps] = !1, qs["SHADOWCSMDEBUG" + Ps] = !1, qs["SHADOWCSMNUM_CASCADES" + Ps] = !1, qs["SHADOWCSMUSESHADOWMAXZ" + Ps] = !1, qs["SHADOWCSMNOBLEND" + Ps] = !1, qs["SHADOWCSM_RIGHTHANDED" + Ps] = !1, qs["SHADOWPCF" + Ps] = !1, qs["SHADOWPCSS" + Ps] = !1, qs["SHADOWPOISSON" + Ps] = !1, qs["SHADOWESM" + Ps] = !1, qs["SHADOWCLOSEESM" + Ps] = !1, qs["SHADOWCUBE" + Ps] = !1, qs["SHADOWLOWQUALITY" + Ps] = !1, qs["SHADOWMEDIUMQUALITY" + Ps] = !1);
      qs.LIGHTCOUNT = vs, qs.MAXLIGHTCOUNT = Ys;
      const Xs = ss.hB().getCaps();
      return void 0 === qs.SHADOWFLOAT && (Fs.needRebuild = !0), qs.SHADOWFLOAT = Fs.shadowEnabled && (Xs.textureFloatRender && Xs.textureFloatLinearFiltering || Xs.textureHalfFloatRender && Xs.textureHalfFloatLinearFiltering), qs.LIGHTMAPEXCLUDED = Fs.lightmapMode, Fs.needRebuild && qs.rebuild(), Fs.needNormals
    }

    function xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Ms && gs.e.ReflectionTextureEnabled) {
        if (!Ms.isReadyOrNotBlocking()) return !1;
        qs._needNormals = !0, qs.REFLECTION = !0, qs.GAMMAREFLECTION = Ms.gammaSpace, qs.RGBDREFLECTION = Ms.isRGBD, qs.LODINREFLECTIONALPHA = Ms.lodLevelInAlpha, qs.LINEARSPECULARREFLECTION = Ms.linearSpecularLOD, qs.USEIRRADIANCEMAP = !1, qs.LODBASEDMICROSFURACE = ss.hB().getCaps().textureLOD;
        const bs = ss.hB();
        switch (Ps && as > 0 ? (qs.NUM_SAMPLES = "" + as, bs._features.needTypeSuffixInShaderConstants && (qs.NUM_SAMPLES = qs.NUM_SAMPLES + "u"), qs.REALTIME_FILTERING = !0, ss.iblCdfGenerator && (qs.IBL_CDF_FILTERING = !0)) : qs.REALTIME_FILTERING = !1, qs.INVERTCUBICMAP = 6 === Ms.coordinatesMode, qs.REFLECTIONMAP_3D = Ms.isCube, qs.REFLECTIONMAP_OPPOSITEZ = qs.REFLECTIONMAP_3D && ss.useRightHandedSystem ? !Ms.invertZ : Ms.invertZ, qs.REFLECTIONMAP_CUBIC = !1, qs.REFLECTIONMAP_EXPLICIT = !1, qs.REFLECTIONMAP_PLANAR = !1, qs.REFLECTIONMAP_PROJECTION = !1, qs.REFLECTIONMAP_SKYBOX = !1, qs.REFLECTIONMAP_SPHERICAL = !1, qs.REFLECTIONMAP_EQUIRECTANGULAR = !1, qs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, qs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Ms.coordinatesMode) {
          case 0:
            qs.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            qs.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            qs.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            qs.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            qs.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            qs.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            qs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            qs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            qs.REFLECTIONMAP_CUBIC = !0, qs.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Ms.boundingBoxSize
        }
        5 !== Ms.coordinatesMode && (Ms.irradianceTexture ? (qs.USEIRRADIANCEMAP = !0, qs.USESPHERICALFROMREFLECTIONMAP = !1, qs.USESPHERICALINVERTEX = !1, Ms.irradianceTexture._dominantDirection ? qs.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : qs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Ms.isCube && (qs.USESPHERICALFROMREFLECTIONMAP = !0, qs.USEIRRADIANCEMAP = !1, qs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, qs.USESPHERICALINVERTEX = Ys))
      } else qs.REFLECTION = !1, qs.REFLECTIONMAP_3D = !1, qs.REFLECTIONMAP_SPHERICAL = !1, qs.REFLECTIONMAP_PLANAR = !1, qs.REFLECTIONMAP_CUBIC = !1, qs.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, qs.REFLECTIONMAP_PROJECTION = !1, qs.REFLECTIONMAP_SKYBOX = !1, qs.REFLECTIONMAP_EXPLICIT = !1, qs.REFLECTIONMAP_EQUIRECTANGULAR = !1, qs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, qs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, qs.INVERTCUBICMAP = !1, qs.USESPHERICALFROMREFLECTIONMAP = !1, qs.USEIRRADIANCEMAP = !1, qs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, qs.USESPHERICALINVERTEX = !1, qs.REFLECTIONMAP_OPPOSITEZ = !1, qs.LODINREFLECTIONALPHA = !1, qs.GAMMAREFLECTION = !1, qs.RGBDREFLECTION = !1, qs.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Ls(ss, Ms, qs, Ps, as, bs, gs) {
      switch (gs.needNormals = !0, void 0 === as["LIGHT" + Ps] && (gs.needRebuild = !0), as["LIGHT" + Ps] = !0, as["SPOTLIGHT" + Ps] = !1, as["HEMILIGHT" + Ps] = !1, as["POINTLIGHT" + Ps] = !1, as["DIRLIGHT" + Ps] = !1, as["AREALIGHT" + Ps] = !1, as["CLUSTLIGHT" + Ps] = !1, qs.prepareLightSpecificDefines(as, Ps), as["LIGHT_FALLOFF_PHYSICAL" + Ps] = !1, as["LIGHT_FALLOFF_GLTF" + Ps] = !1, as["LIGHT_FALLOFF_STANDARD" + Ps] = !1, qs.falloffType) {
        case Ys.c.FALLOFF_GLTF:
          as["LIGHT_FALLOFF_GLTF" + Ps] = !0;
          break;
        case Ys.c.FALLOFF_PHYSICAL:
          as["LIGHT_FALLOFF_PHYSICAL" + Ps] = !0;
          break;
        case Ys.c.FALLOFF_STANDARD:
          as["LIGHT_FALLOFF_STANDARD" + Ps] = !0
      }
      if (bs && !qs.specular.equalsFloats(0, 0, 0) && (gs.specularEnabled = !0), as["SHADOW" + Ps] = !1, as["SHADOWCSM" + Ps] = !1, as["SHADOWCSMDEBUG" + Ps] = !1, as["SHADOWCSMNUM_CASCADES" + Ps] = !1, as["SHADOWCSMUSESHADOWMAXZ" + Ps] = !1, as["SHADOWCSMNOBLEND" + Ps] = !1, as["SHADOWCSM_RIGHTHANDED" + Ps] = !1, as["SHADOWPCF" + Ps] = !1, as["SHADOWPCSS" + Ps] = !1, as["SHADOWPOISSON" + Ps] = !1, as["SHADOWESM" + Ps] = !1, as["SHADOWCLOSEESM" + Ps] = !1, as["SHADOWCUBE" + Ps] = !1, as["SHADOWLOWQUALITY" + Ps] = !1, as["SHADOWMEDIUMQUALITY" + Ps] = !1, Ms && Ms.receiveShadows && ss.shadowsEnabled && qs.shadowEnabled) {
        const Ms = qs.getShadowGenerator(ss.activeCamera) ?? qs.getShadowGenerator();
        if (Ms) {
          const ss = Ms.getShadowMap();
          ss && ss.renderList && ss.renderList.length > 0 && (gs.shadowEnabled = !0, Ms.prepareDefines(as, Ps))
        }
      }
      qs.lightmapMode != Ys.c.LIGHTMAP_DEFAULT ? (gs.lightmapMode = !0, as["LIGHTMAPEXCLUDED" + Ps] = !0, as["LIGHTMAPNOSPECULAR" + Ps] = qs.lightmapMode == Ys.c.LIGHTMAP_SHADOWSONLY) : (as["LIGHTMAPEXCLUDED" + Ps] = !1, as["LIGHTMAPNOSPECULAR" + Ps] = !1)
    }

    function Ts(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        gs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        vs = function(ss, Ms) {
          let qs = !1;
          if (ss.activeCamera) {
            const Ps = Ms.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              as = Ms.CAMERA_PERSPECTIVE ? 1 : 0,
              Ys = 1 === ss.activeCamera.mode ? 1 : 0,
              bs = 0 === ss.activeCamera.mode ? 1 : 0;
            (Ps ^ Ys || as ^ bs) && (Ms.CAMERA_ORTHOGRAPHIC = 1 === Ys, Ms.CAMERA_PERSPECTIVE = 1 === bs, qs = !0)
          }
          return qs
        }(ss, Ps);
      !1 !== Ys && (vs = (0, bs.g)(qs, ss, Ps)), Ps.DEPTHPREPASS !== !Ms.getColorWrite() && (Ps.DEPTHPREPASS = !Ps.DEPTHPREPASS, vs = !0), Ps.INSTANCES !== as && (Ps.INSTANCES = as, vs = !0), Ps.THIN_INSTANCES !== gs && (Ps.THIN_INSTANCES = gs, vs = !0), vs && Ps.markAsUnprocessed()
    }
    const ls = 40,
      As = 64,
      fs = new WeakMap,
      Rs = new WeakSet;

    function ys(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        gs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Ms._areAttributesDirty && Ms._needNormals === Ms._normals && Ms._needUVs === Ms._uvs) return !1;
      Ms._normals = Ms._needNormals, Ms._uvs = Ms._needUVs, Ms.NORMAL = Ms._needNormals && ss.isVerticesDataPresent("normal"), Ms._needNormals && ss.isVerticesDataPresent("tangent") && (Ms.TANGENT = !0);
      for (let Ps = 1; Ps <= 6; ++Ps) Ms["UV" + Ps] = !!Ms._needUVs && ss.isVerticesDataPresent(`uv${1===Ps?"":Ps}`);
      if (qs) {
        const qs = ss.useVertexColors && ss.isVerticesDataPresent("color");
        Ms.VERTEXCOLOR = qs, Ms.VERTEXALPHA = ss.hasVertexAlpha && qs && bs
      }
      return ss.isVerticesDataPresent("instanceColor") && (ss.czs || ss.hasThinInstances) && (Ms.INSTANCESCOLOR = !0), as && function(ss, Ms) {
        if (ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          Ms.NUM_BONE_INFLUENCERS = ss.numBoneInfluencers;
          const qs = void 0 !== Ms.BONETEXTURE;
          if (ss.skeleton.isUsingTextureForMatrices && qs) Ms.BONETEXTURE = !0;
          else {
            Ms.BonesPerMesh = ss.skeleton.bones.length + 1, Ms.BONETEXTURE = !qs && void 0;
            const as = ss.kN(),
              Ys = as.prePassRenderer;
            if (Ys && Ys.enabled) {
              const qs = -1 === Ys.excludedSkinnedMesh.indexOf(ss);
              Ms.BONES_VELOCITY_ENABLED = qs
            }
            const bs = !0 === Ms.MULTIVIEW,
              gs = 2 * Ms.BonesPerMesh + (bs ? 1 : 0);
            if (fs.get(ss.skeleton) !== gs) {
              fs.set(ss.skeleton, gs);
              const qs = as.hB().getCaps().maxVertexUniformVectors;
              if (qs && !Rs.has(ss.skeleton)) {
                const as = 4 * Ms.BonesPerMesh,
                  Ys = bs ? As : ls,
                  gs = Math.max(qs - Ys, 0);
                (as > gs || bs && 3 * as > qs) && (Rs.add(ss.skeleton), Ps.e.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${as} of ~${gs} usable uniform vectors${bs?" (multiview)":""} on a device reporting ${qs}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Ms.NUM_BONE_INFLUENCERS = 0, Ms.BonesPerMesh = 0, void 0 !== Ms.BONETEXTURE && (Ms.BONETEXTURE = !1)
      }(ss, Ms), Ys && function(ss, Ms) {
        const qs = ss.morphTargetManager;
        qs ? (Ms.MORPHTARGETS_UV = qs.supportsUVs && Ms.UV1, Ms.MORPHTARGETS_UV2 = qs.supportsUV2s && Ms.UV2, Ms.MORPHTARGETS_TANGENT = qs.supportsTangents && Ms.TANGENT, Ms.MORPHTARGETS_NORMAL = qs.supportsNormals && Ms.NORMAL, Ms.MORPHTARGETS_POSITION = qs.supportsPositions, Ms.MORPHTARGETS_COLOR = qs.supportsColors, Ms.MORPHTARGETTEXTURE_HASUVS = qs.hasUVs, Ms.MORPHTARGETTEXTURE_HASUV2S = qs.hasUV2s, Ms.MORPHTARGETTEXTURE_HASTANGENTS = qs.hasTangents, Ms.MORPHTARGETTEXTURE_HASNORMALS = qs.hasNormals, Ms.MORPHTARGETTEXTURE_HASPOSITIONS = qs.hasPositions, Ms.MORPHTARGETTEXTURE_HASCOLORS = qs.hasColors, Ms.NUM_MORPH_INFLUENCERS = qs.numMaxInfluencers || qs.numInfluencers, Ms.MORPHTARGETS = Ms.NUM_MORPH_INFLUENCERS > 0, Ms.MORPHTARGETS_TEXTURE = qs.isUsingTextureForTargets) : (Ms.MORPHTARGETS_UV = !1, Ms.MORPHTARGETS_UV2 = !1, Ms.MORPHTARGETS_TANGENT = !1, Ms.MORPHTARGETS_NORMAL = !1, Ms.MORPHTARGETS_POSITION = !1, Ms.MORPHTARGETS_COLOR = !1, Ms.MORPHTARGETTEXTURE_HASUVS = !1, Ms.MORPHTARGETTEXTURE_HASUV2S = !1, Ms.MORPHTARGETTEXTURE_HASTANGENTS = !1, Ms.MORPHTARGETTEXTURE_HASNORMALS = !1, Ms.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Ms.MORPHTARGETTEXTURE_HAS_COLORS = !1, Ms.MORPHTARGETS = !1, Ms.NUM_MORPH_INFLUENCERS = 0)
      }(ss, Ms), gs && function(ss, Ms) {
        const qs = ss.bakedVertexAnimationManager;
        Ms.BAKED_VERTEX_ANIMATION_TEXTURE = !(!qs || !qs.isEnabled)
      }(ss, Ms), !0
    }

    function Cs(ss, Ms) {
      if (ss.activeCamera) {
        const qs = Ms.MULTIVIEW;
        Ms.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, Ms.MULTIVIEW != qs && Ms.markAsUnprocessed()
      }
    }

    function es(ss, Ms, qs) {
      const Ps = Ms.ORDER_INDEPENDENT_TRANSPARENCY,
        as = Ms.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Ms.ORDER_INDEPENDENT_TRANSPARENCY = ss.useOrderIndependentTransparency && qs, Ms.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ss.hB().getCaps().textureFloatLinearFiltering, Ps === Ms.ORDER_INDEPENDENT_TRANSPARENCY && as === Ms.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Ms.markAsUnprocessed()
    }

    function hs(ss, Ms, qs) {
      const Ps = Ms.PREPASS;
      if (!Ms._arePrePassDirty) return;
      const as = [{
        type: 1,
        define: "PREPASS_POSITION",
        index: "PREPASS_POSITION_INDEX"
      }, {
        type: 9,
        define: "PREPASS_LOCAL_POSITION",
        index: "PREPASS_LOCAL_POSITION_INDEX"
      }, {
        type: 2,
        define: "PREPASS_VELOCITY",
        index: "PREPASS_VELOCITY_INDEX"
      }, {
        type: 11,
        define: "PREPASS_VELOCITY_LINEAR",
        index: "PREPASS_VELOCITY_LINEAR_INDEX"
      }, {
        type: 3,
        define: "PREPASS_REFLECTIVITY",
        index: "PREPASS_REFLECTIVITY_INDEX"
      }, {
        type: 0,
        define: "PREPASS_IRRADIANCE_LEGACY",
        index: "PREPASS_IRRADIANCE_LEGACY_INDEX"
      }, {
        type: 7,
        define: "PREPASS_ALBEDO_SQRT",
        index: "PREPASS_ALBEDO_SQRT_INDEX"
      }, {
        type: 5,
        define: "PREPASS_DEPTH",
        index: "PREPASS_DEPTH_INDEX"
      }, {
        type: 10,
        define: "PREPASS_SCREENSPACE_DEPTH",
        index: "PREPASS_SCREENSPACE_DEPTH_INDEX"
      }, {
        type: 6,
        define: "PREPASS_NORMAL",
        index: "PREPASS_NORMAL_INDEX"
      }, {
        type: 8,
        define: "PREPASS_WORLD_NORMAL",
        index: "PREPASS_WORLD_NORMAL_INDEX"
      }, {
        type: 14,
        define: "PREPASS_IRRADIANCE",
        index: "PREPASS_IRRADIANCE_INDEX"
      }];
      if (ss.prePassRenderer && ss.prePassRenderer.enabled && qs) {
        Ms.PREPASS = !0, Ms.SCENE_MRT_COUNT = ss.prePassRenderer.mrtCount, Ms.PREPASS_NORMAL_WORLDSPACE = ss.prePassRenderer.generateNormalsInWorldSpace, Ms.PREPASS_COLOR = !0, Ms.PREPASS_COLOR_INDEX = 0;
        for (let qs = 0; qs < as.length; qs++) {
          const Ps = ss.prePassRenderer.getIndex(as[qs].type); - 1 !== Ps ? (Ms[as[qs].define] = !0, Ms[as[qs].index] = Ps) : Ms[as[qs].define] = !1
        }
      } else {
        Ms.PREPASS = !1;
        for (let ss = 0; ss < as.length; ss++) Ms[as[ss].define] = !1
      }
      Ms.PREPASS != Ps && (Ms.markAsUnprocessed(), Ms.markAsImageProcessingDirty())
    }

    function Ns(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Fs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      as && as.push("Light" + ss), Ys || (Ms.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss, "shadowsInfo" + ss, "depthValues" + ss), qs.push("shadowTexture" + ss), qs.push("depthTexture" + ss), Ms.push("viewFrustumZ" + ss, "cascadeBlendFactor" + ss, "lightSizeUVCorrection" + ss, "depthCorrection" + ss, "penumbraDarkness" + ss, "frustumLengths" + ss), Ps && (qs.push("projectionLightTexture" + ss), Ms.push("textureProjectionMatrix" + ss)), bs && qs.push("iesLightTexture" + ss), vs && qs.push("rectAreaLightEmissionTexture" + ss), gs && (qs.push("lightDataTexture" + ss), Fs || qs.push("tileMaskTexture" + ss)))
    }

    function us(ss, Ms, qs) {
      const Ps = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      qs && Ps.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ss.push(...Ps);
      Ms.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Vs(ss, Ms, qs) {
      let Ps, as, Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        bs = null;
      if (ss.uniformsNames) {
        const gs = ss;
        Ps = gs.uniformsNames, as = gs.uniformBuffersNames, Ms = gs.samplers, qs = gs.defines, Ys = gs.maxSimultaneousLights || 0, bs = gs.shaderLanguage ?? null
      } else Ps = ss, Ms || (Ms = []);
      for (let gs = 0; gs < Ys && qs["LIGHT" + gs]; gs++) Ns(gs, Ps, Ms, qs["PROJECTEDLIGHTTEXTURE" + gs], as, !1, qs["IESLIGHTTEXTURE" + gs], qs["CLUSTLIGHT" + gs], qs["RECTAREALIGHTEMISSIONTEXTURE" + gs], 1 === bs);
      qs.NUM_MORPH_INFLUENCERS && (Ps.push("morphTargetInfluences"), Ps.push("morphTargetCount")), qs.BAKED_VERTEX_ANIMATION_TEXTURE && (Ps.push("bakedVertexAnimationSettings"), Ps.push("bakedVertexAnimationTextureSizeInverted"), Ps.push("bakedVertexAnimationTime"), Ms.push("bakedVertexAnimationTexture"))
    }

    function ws(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ss.addUniform("vReflectionInfos", 2), ss.addUniform("reflectionMatrix", 16), Ms && ss.addUniform("vReflectionMicrosurfaceInfos", 3), qs && (ss.addUniform("vReflectionPosition", 3), ss.addUniform("vReflectionSize", 3)), Ps && (ss.addUniform("vReflectionFilteringInfo", 2), ss.addUniform("vReflectionDominantDirection", 3)), Ys && ss.addUniform("vReflectionColor", 3), as && (ss.addUniform("vSphericalL00", 3), ss.addUniform("vSphericalL1_1", 3), ss.addUniform("vSphericalL10", 3), ss.addUniform("vSphericalL11", 3), ss.addUniform("vSphericalL2_2", 3), ss.addUniform("vSphericalL2_1", 3), ss.addUniform("vSphericalL20", 3), ss.addUniform("vSphericalL21", 3), ss.addUniform("vSphericalL22", 3), ss.addUniform("vSphericalX", 3), ss.addUniform("vSphericalY", 3), ss.addUniform("vSphericalZ", 3), ss.addUniform("vSphericalXX_ZZ", 3), ss.addUniform("vSphericalYY_ZZ", 3), ss.addUniform("vSphericalZZ", 3), ss.addUniform("vSphericalXY", 3), ss.addUniform("vSphericalYZ", 3), ss.addUniform("vSphericalZX", 3))
    }
  },
  43891: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(40067),
      as = qs(43825);
    class Ys extends as.b {
      constructor(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ss, Ms, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Ps.c, this._storeEffectOnSubMeshes = qs
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ss, Ms) {
        return !!ss && (!this._storeEffectOnSubMeshes || (!ss.iH || 0 === ss.iH.length || this.isReadyForSubMesh(ss, ss.iH[0], Ms)))
      }
      _isReadyForSubMesh(ss) {
        const Ms = ss.materialDefines;
        return !(this.checkReadyOnEveryCall || !ss.effect || !Ms || Ms._renderId !== this.kN().getRenderId())
      }
      bindOnlyWorldMatrix(ss) {
        this._activeEffect.setMatrix("world", ss)
      }
      bindOnlyNormalMatrix(ss) {
        this._activeEffect.setMatrix("normalMatrix", ss)
      }
      bind(ss, Ms) {
        Ms && this.bindForSubMesh(ss, Ms, Ms.iH[0])
      }
      _afterBind(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ss, Ms, qs), this.kN()._cachedEffect = Ms, qs ? qs._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return qs._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, Ms, Ps)
      }
      dispose(ss, Ms, qs) {
        this._activeEffect = void 0, super.dispose(ss, Ms, qs)
      }
    }
  },
  43905: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      h: () => as
    });
    const Ps = new WeakMap;

    function as(ss) {
      const Ms = ss.getVertexBuffers();
      if (!Ms) return null;
      let qs = Ps.get(ss);
      if (qs) {
        let ss = !1;
        for (const Ps in Ms)
          if (!qs.has(Ps)) {
            ss = !0;
            break
          } if (!ss) return qs
      } else qs = new Map, Ps.set(ss, qs);
      for (const Ps in Ms) {
        const ss = Ms[Ps];
        if (ss) {
          const Ms = ss.byteOffset,
            as = ss.byteStride,
            Ys = ss.type,
            bs = ss.normalized;
          qs.set(Ps, {
            offset: Ms,
            stride: as,
            type: Ys,
            normalized: bs
          })
        }
      }
      return qs
    }

    function Ys(ss, Ms) {
      Ms.forEach(((Ms, qs) => {
        const Ps = `vp_${qs}_info`;
        ss.setFloat4(Ps, Ms.offset, Ms.stride, Ms.type, Ms.normalized ? 1 : 0)
      }))
    }
  },
  43857: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      d: () => vs
    });
    var Ps = qs(43529),
      as = qs(40067),
      Ys = qs(43533);
    let bs = (() => {
      var ss;
      let Ms, qs, as = [];
      return ss = class {
        static extractMinAndMaxIndexed(ss, Ms, qs, Ps, as, Ys) {
          for (let bs = qs; bs < qs + Ps; bs++) {
            const qs = 3 * Ms[bs],
              Ps = ss[qs],
              gs = ss[qs + 1],
              vs = ss[qs + 2];
            as.minimizeInPlaceFromFloats(Ps, gs, vs), Ys.maximizeInPlaceFromFloats(Ps, gs, vs)
          }
        }
        static extractMinAndMax(ss, Ms, qs, Ps, as, Ys) {
          for (let bs = Ms, gs = Ms * Ps; bs < Ms + qs; bs++, gs += Ps) {
            const Ms = ss[gs],
              qs = ss[gs + 1],
              Ps = ss[gs + 2];
            as.minimizeInPlaceFromFloats(Ms, qs, Ps), Ys.maximizeInPlaceFromFloats(Ms, qs, Ps)
          }
        }
      }, (() => {
        const bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [Ys.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], qs = [Ys.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Ps.i)(ss, null, Ms, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMaxIndexed" in ss,
            get: ss => ss.extractMinAndMaxIndexed
          },
          metadata: bs
        }, null, as), (0, Ps.i)(ss, null, qs, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMax" in ss,
            get: ss => ss.extractMinAndMax
          },
          metadata: bs
        }, null, as), bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bs
        }), (0, Ps.m)(ss, as)
      })(), ss
    })();

    function gs(ss, Ms, qs, Ps) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const gs = new as.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        vs = new as.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return bs.extractMinAndMaxIndexed(ss, Ms, qs, Ps, gs, vs), Ys && (gs.x -= gs.x * Ys.x + Ys.y, gs.y -= gs.y * Ys.x + Ys.y, gs.z -= gs.z * Ys.x + Ys.y, vs.x += vs.x * Ys.x + Ys.y, vs.y += vs.y * Ys.x + Ys.y, vs.z += vs.z * Ys.x + Ys.y), {
        minimum: gs,
        maximum: vs
      }
    }

    function vs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Ys = arguments.length > 4 ? arguments[4] : void 0;
      const gs = new as.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        vs = new as.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ys || (Ys = 3), bs.extractMinAndMax(ss, Ms, qs, Ys, gs, vs), Ps && (gs.x -= gs.x * Ps.x + Ps.y, gs.y -= gs.y * Ps.x + Ps.y, gs.z -= gs.z * Ps.x + Ps.y, vs.x += vs.x * Ps.x + Ps.y, vs.y += vs.y * Ps.x + Ps.y, vs.z += vs.z * Ps.x + Ps.y), {
        minimum: gs,
        maximum: vs
      }
    }
  },
  43834: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs
    });
    var Ps, as = qs(43680),
      Ys = qs(43838),
      bs = qs(43846),
      gs = qs(43857),
      vs = qs(43863),
      Fs = qs(43408);
    class zs {
      get materialDefines() {
        const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ss ? null : ss
      }
      set materialDefines(ss) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
      }
      _getDrawWrapper(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss = ss ?? this._engine.currentRenderPassId;
        let qs = this._drawWrappers[ss];
        return !qs && Ms && (this._drawWrappers[ss] = qs = new vs.c(this._mesh.kN().hB())), qs
      }
      _removeDrawWrapper(ss) {
        let Ms = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(Ms), this._drawWrappers[ss] = void 0
      }
      get effect() {
        return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
      }
      get _drawWrapper() {
        return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
      }
      get _drawWrapperOverride() {
        return this._mainDrawWrapperOverride
      }
      _setMainDrawWrapperOverride(ss) {
        this._mainDrawWrapperOverride = ss
      }
      setEffect(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const as = this._drawWrapper;
        as.setEffect(ss, Ms, Ps), void 0 !== qs && (as.materialContext = qs), ss || (as.defines = null, as.materialContext = void 0)
      }
      resetDrawCache(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, Ms);
          for (const ss of this._drawWrappers) ss?.dispose(Ms)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ss, Ms, qs, Ps, as, Ys, bs) {
        return new zs(ss, Ms, qs, Ps, as, Ys, bs, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ss, this.verticesStart = Ms, this.verticesCount = qs, this.indexStart = Ps, this.indexCount = as, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Ys, this._renderingMesh = bs || Ys, vs && Ys.iH.push(this), this._engine = this._mesh.kN().hB(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Ys.iH.length - 1, gs && (this.refreshBoundingInfo(), Ys.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      mw() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.mw() : this._boundingInfo
      }
      setBoundingInfo(ss) {
        return this._boundingInfo = ss, this
      }
      getMesh() {
        return this._mesh
      }
      getRenderingMesh() {
        return this._renderingMesh
      }
      getReplacementMesh() {
        return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
      }
      getEffectiveMesh() {
        const ss = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return ss || this._renderingMesh
      }
      rB() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Ms = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Ms) return ss && this._mesh.kN()._hasDefaultMaterial ? this._mesh.kN().defaultMaterial : null;
        if (this._isMultiMaterial(Ms)) {
          const ss = Ms.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
        }
        return Ms
      }
      _isMultiMaterial(ss) {
        return void 0 !== ss.getSubMaterial
      }
      refreshBoundingInfo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ss || (ss = this._renderingMesh.getVerticesData(as.g.PositionKind)), !ss) return this._boundingInfo = this._mesh.mw(), this;
        const Ms = this._renderingMesh.Mgs();
        let qs;
        if (0 === this.indexStart && this.indexCount === Ms.length) {
          const ss = this._renderingMesh.mw();
          qs = {
            minimum: ss.minimum.clone(),
            maximum: ss.maximum.clone()
          }
        } else qs = (0, gs.c)(ss, Ms, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(qs.minimum, qs.maximum) : this._boundingInfo = new bs.d(qs.minimum, qs.maximum), this
      }
      _checkCollision(ss) {
        return this.mw()._checkCollision(ss)
      }
      updateBoundingInfo(ss) {
        let Ms = this.mw();
        return Ms || (this.refreshBoundingInfo(), Ms = this.mw()), Ms && Ms.update(ss), this
      }
      isInFrustum(ss) {
        const Ms = this.mw();
        return !!Ms && Ms.isInFrustum(ss, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ss) {
        const Ms = this.mw();
        return !!Ms && Ms.isCompletelyInFrustum(ss)
      }
      render(ss) {
        return this._renderingMesh.render(this, ss, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ss, Ms) {
        if (!this._linesIndexBuffer) {
          const qs = 6 * Math.floor(this.indexCount / 3),
            Ps = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(qs) : new Uint16Array(qs);
          let as = 0;
          if (0 === ss.length)
            for (let ss = this.indexStart; ss < this.indexStart + this.indexCount; ss += 3) Ps[as++] = ss, Ps[as++] = ss + 1, Ps[as++] = ss + 1, Ps[as++] = ss + 2, Ps[as++] = ss + 2, Ps[as++] = ss;
          else
            for (let Ms = this.indexStart; Ms < this.indexStart + this.indexCount; Ms += 3) Ps[as++] = ss[Ms], Ps[as++] = ss[Ms + 1], Ps[as++] = ss[Ms + 1], Ps[as++] = ss[Ms + 2], Ps[as++] = ss[Ms + 2], Ps[as++] = ss[Ms];
          this._linesIndexBuffer = Ms.createIndexBuffer(Ps), this._linesIndexCount = Ps.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ss) {
        const Ms = this.mw();
        return !!Ms && ss.intersectsBox(Ms.boundingBox)
      }
      intersects(ss, Ms, qs, Ps, as) {
        const Ys = this.rB();
        if (!Ys) return null;
        let bs = 3,
          gs = !1;
        switch (Ys.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            bs = 1, gs = !0
        }
        return 4 === Ys.fillMode ? qs.length ? this._intersectLines(ss, Ms, qs, this._mesh.intersectionThreshold, Ps) : this._intersectUnIndexedLines(ss, Ms, qs, this._mesh.intersectionThreshold, Ps) : !qs.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ss, Ms, qs, Ps, as) : this._intersectTriangles(ss, Ms, qs, bs, gs, Ps, as)
      }
      _intersectLines(ss, Ms, qs, Ps, as) {
        let bs = null;
        for (let gs = this.indexStart; gs < this.indexStart + this.indexCount; gs += 2) {
          const vs = Ms[qs[gs]],
            Fs = Ms[qs[gs + 1]],
            zs = ss.intersectionSegment(vs, Fs, Ps);
          if (!(zs < 0) && ((as || !bs || zs < bs.distance) && (bs = new Ys.e(null, null, zs), bs.faceId = gs / 2, as))) break
        }
        return bs
      }
      _intersectUnIndexedLines(ss, Ms, qs, Ps, as) {
        let bs = null;
        for (let gs = this.verticesStart; gs < this.verticesStart + this.verticesCount; gs += 2) {
          const qs = Ms[gs],
            vs = Ms[gs + 1],
            Fs = ss.intersectionSegment(qs, vs, Ps);
          if (!(Fs < 0) && ((as || !bs || Fs < bs.distance) && (bs = new Ys.e(null, null, Fs), bs.faceId = gs / 2, as))) break
        }
        return bs
      }
      _intersectTriangles(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = null,
          vs = -1;
        for (let Fs = this.indexStart; Fs < this.indexStart + this.indexCount - (3 - Ps); Fs += Ps) {
          vs++;
          const Ps = qs[Fs],
            zs = qs[Fs + 1],
            Xs = qs[Fs + 2];
          if (as && 4294967295 === Xs) {
            Fs += 2;
            continue
          }
          const ds = Ms[Ps],
            os = Ms[zs],
            Bs = Ms[Xs];
          if (!ds || !os || !Bs) continue;
          if (bs && !bs(ds, os, Bs, ss, Ps, zs, Xs)) continue;
          const Os = ss.intersectsTriangle(ds, os, Bs);
          if (Os) {
            if (Os.distance < 0) continue;
            if ((Ys || !gs || Os.distance < gs.distance) && (gs = Os, gs.faceId = vs, Ys)) break
          }
        }
        return gs
      }
      _intersectUnIndexedTriangles(ss, Ms, qs, Ps, as) {
        let Ys = null;
        for (let bs = this.verticesStart; bs < this.verticesStart + this.verticesCount; bs += 3) {
          const qs = Ms[bs],
            gs = Ms[bs + 1],
            vs = Ms[bs + 2];
          if (as && !as(qs, gs, vs, ss, -1, -1, -1)) continue;
          const Fs = ss.intersectsTriangle(qs, gs, vs);
          if (Fs) {
            if (Fs.distance < 0) continue;
            if ((Ps || !Ys || Fs.distance < Ys.distance) && (Ys = Fs, Ys.faceId = bs / 3, Ps)) break
          }
        }
        return Ys
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ss, Ms) {
        const qs = new zs(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, Ms, !1);
        if (!this.IsGlobal) {
          const ss = this.mw();
          if (!ss) return qs;
          qs._boundingInfo = new bs.d(ss.minimum, ss.maximum)
        }
        return qs
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.kN().hB()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Ms = this._mesh.iH.indexOf(this);
        this._mesh.iH.splice(Ms, 1), this.resetDrawCache(void 0, ss)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ss, Ms, qs, Ps, as) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = Number.MAX_VALUE,
          gs = -Number.MAX_VALUE;
        const vs = (as || Ps).Mgs();
        for (let Fs = Ms; Fs < Ms + qs; Fs++) {
          const ss = vs[Fs];
          ss < bs && (bs = ss), ss > gs && (gs = ss)
        }
        return new zs(ss, bs, gs - bs + 1, Ms, qs, Ps, as, Ys)
      }
    }(Ps = zs.prototype).projectToRef ?? (Ps.projectToRef = (0, Fs.k)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);