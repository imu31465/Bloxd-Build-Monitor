export const id = 330;
export const ids = [330];
export const modules = {
  44487: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb) {
        this.bu = bb, this.bv = Lb, this.distance = Qb, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44500: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(40638),
      Vb = Qb(40628),
      Hb = Qb(40630);
    class Sb {
      constructor(bb, Lb, Qb) {
        this.vectors = (0, Yb.b)(8, Vb.l.Zero), this.center = Vb.l.Zero(), this.centerWorld = Vb.l.Zero(), this.extendSize = Vb.l.Zero(), this.extendSizeWorld = Vb.l.Zero(), this.directions = (0, Yb.b)(3, Vb.l.Zero), this.vectorsWorld = (0, Yb.b)(8, Vb.l.Zero), this.minimumWorld = Vb.l.Zero(), this.maximumWorld = Vb.l.Zero(), this.minimum = Vb.l.Zero(), this.maximum = Vb.l.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(bb, Lb, Qb)
      }
      reConstruct(bb, Lb, Qb) {
        const Yb = bb.x,
          Hb = bb.y,
          Sb = bb.z,
          rb = Lb.x,
          fb = Lb.y,
          mb = Lb.z,
          Ab = this.vectors;
        this.minimum.vYb(Yb, Hb, Sb), this.maximum.vYb(rb, fb, mb), Ab[0].vYb(Yb, Hb, Sb), Ab[1].vYb(rb, fb, mb), Ab[2].vYb(rb, Hb, Sb), Ab[3].vYb(Yb, fb, Sb), Ab[4].vYb(Yb, Hb, mb), Ab[5].vYb(rb, fb, Sb), Ab[6].vYb(Yb, fb, mb), Ab[7].vYb(rb, Hb, mb), Lb.addToRef(bb, this.center).scaleInPlace(.5), Lb.subtractToRef(bb, this.extendSize).scaleInPlace(.5), this._worldMatrix = Qb || Vb.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(bb) {
        const Lb = Sb._TmpVector3,
          Qb = this.maximum.subtractToRef(this.minimum, Lb[0]),
          Yb = Qb.length();
        Qb.normalizeFromLength(Yb);
        const Vb = Yb * bb,
          Hb = Qb.scaleInPlace(.5 * Vb),
          rb = this.center.subtractToRef(Hb, Lb[1]),
          fb = this.center.addToRef(Hb, Lb[2]);
        return this.reConstruct(rb, fb, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(bb) {
        const Lb = this.minimumWorld,
          Qb = this.maximumWorld,
          Yb = this.directions,
          Hb = this.vectorsWorld,
          Sb = this.vectors;
        if (bb.isIdentity()) {
          Lb.qD(this.minimum), Qb.qD(this.maximum);
          for (let bb = 0; bb < 8; ++bb) Hb[bb].qD(Sb[bb]);
          this.extendSizeWorld.qD(this.extendSize), this.centerWorld.qD(this.center)
        } else {
          Lb.sYb(Number.MAX_VALUE), Qb.sYb(-Number.MAX_VALUE);
          for (let Yb = 0; Yb < 8; ++Yb) {
            const rb = Hb[Yb];
            Vb.l.TransformCoordinatesToRef(Sb[Yb], bb, rb), Lb.minimizeInPlace(rb), Qb.maximizeInPlace(rb)
          }
          Qb.subtractToRef(Lb, this.extendSizeWorld).scaleInPlace(.5), Qb.addToRef(Lb, this.centerWorld).scaleInPlace(.5)
        }
        Vb.l.FromArrayToRef(bb.m, 0, Yb[0]), Vb.l.FromArrayToRef(bb.m, 4, Yb[1]), Vb.l.FromArrayToRef(bb.m, 8, Yb[2]), this._worldMatrix = bb
      }
      isInFrustum(bb) {
        return Sb.IsInFrustum(this.vectorsWorld, bb)
      }
      isCompletelyInFrustum(bb) {
        return Sb.IsCompletelyInFrustum(this.vectorsWorld, bb)
      }
      intersectsPoint(bb) {
        const Lb = this.minimumWorld,
          Qb = this.maximumWorld,
          Yb = Lb.x,
          Vb = Lb.y,
          Sb = Lb.z,
          rb = Qb.x,
          fb = Qb.y,
          mb = Qb.z,
          Ab = bb.x,
          Fb = bb.y,
          wb = bb.z,
          Xb = -Hb.b;
        return !(rb - Ab < Xb || Xb > Ab - Yb) && (!(fb - Fb < Xb || Xb > Fb - Vb) && !(mb - wb < Xb || Xb > wb - Sb))
      }
      intersectsSphere(bb) {
        return Sb.IntersectsSphere(this.minimumWorld, this.maximumWorld, bb.centerWorld, bb.radiusWorld)
      }
      intersectsMinMax(bb, Lb) {
        const Qb = this.minimumWorld,
          Yb = this.maximumWorld,
          Vb = Qb.x,
          Hb = Qb.y,
          Sb = Qb.z,
          rb = Yb.x,
          fb = Yb.y,
          mb = Yb.z,
          Ab = bb.x,
          Fb = bb.y,
          wb = bb.z,
          Xb = Lb.x,
          Gb = Lb.y,
          Tb = Lb.z;
        return !(rb < Ab || Vb > Xb) && (!(fb < Fb || Hb > Gb) && !(mb < wb || Sb > Tb))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(bb, Lb) {
        return bb.intersectsMinMax(Lb.minimumWorld, Lb.maximumWorld)
      }
      static IntersectsSphere(bb, Lb, Qb, Yb) {
        const Hb = Sb._TmpVector3[0];
        Vb.l.ClampToRef(Qb, bb, Lb, Hb);
        return Vb.l.DistanceSquared(Qb, Hb) <= Yb * Yb
      }
      static IsCompletelyInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; ++Qb) {
          const Yb = Lb[Qb];
          for (let Lb = 0; Lb < 8; ++Lb)
            if (Yb.dotCoordinate(bb[Lb]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; ++Qb) {
          let Yb = !0;
          const Vb = Lb[Qb];
          for (let Lb = 0; Lb < 8; ++Lb)
            if (Vb.dotCoordinate(bb[Lb]) >= 0) {
              Yb = !1;
              break
            } if (Yb) return !1
        }
        return !0
      }
    }
    Sb._TmpVector3 = (0, Yb.b)(3, Vb.l.Zero)
  },
  44495: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb
    });
    var Yb = Qb(40638),
      Vb = Qb(40628),
      Hb = Qb(44500);
    class Sb {
      constructor(bb, Lb, Qb) {
        this.center = Vb.l.Zero(), this.centerWorld = Vb.l.Zero(), this.minimum = Vb.l.Zero(), this.maximum = Vb.l.Zero(), this.reConstruct(bb, Lb, Qb)
      }
      reConstruct(bb, Lb, Qb) {
        this.minimum.qD(bb), this.maximum.qD(Lb);
        const Yb = Vb.l.Distance(bb, Lb);
        Lb.addToRef(bb, this.center).scaleInPlace(.5), this.radius = .5 * Yb, this._update(Qb || Vb.c.IdentityReadOnly)
      }
      scale(bb) {
        const Lb = Sb._TmpVector3,
          Qb = this.maximum.subtractToRef(this.minimum, Lb[0]),
          Yb = Qb.length();
        Qb.normalizeFromLength(Yb);
        const Vb = Yb * bb,
          Hb = Qb.scaleInPlace(.5 * Vb),
          rb = this.center.subtractToRef(Hb, Lb[1]),
          fb = this.center.addToRef(Hb, Lb[2]);
        return this.reConstruct(rb, fb, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(bb) {
        if (bb.isIdentity()) this.centerWorld.qD(this.center), this.radiusWorld = this.radius;
        else {
          Vb.l.TransformCoordinatesToRef(this.center, bb, this.centerWorld);
          const Lb = Sb._TmpVector3[0];
          Vb.l.TransformNormalFromFloatsToRef(1, 1, 1, bb, Lb), this.radiusWorld = Math.max(Math.abs(Lb.x), Math.abs(Lb.y), Math.abs(Lb.z)) * this.radius
        }
      }
      isInFrustum(bb) {
        const Lb = this.centerWorld,
          Qb = this.radiusWorld;
        for (let Yb = 0; Yb < 6; Yb++)
          if (bb[Yb].dotCoordinate(Lb) <= -Qb) return !1;
        return !0
      }
      isCenterInFrustum(bb) {
        const Lb = this.centerWorld;
        for (let Qb = 0; Qb < 6; Qb++)
          if (bb[Qb].dotCoordinate(Lb) < 0) return !1;
        return !0
      }
      intersectsPoint(bb) {
        const Lb = Vb.l.DistanceSquared(this.centerWorld, bb);
        return !(this.radiusWorld * this.radiusWorld < Lb)
      }
      static Intersects(bb, Lb) {
        const Qb = Vb.l.DistanceSquared(bb.centerWorld, Lb.centerWorld),
          Yb = bb.radiusWorld + Lb.radiusWorld;
        return !(Yb * Yb < Qb)
      }
      static CreateFromCenterAndRadius(bb, Lb, Qb) {
        this._TmpVector3[0].qD(bb), this._TmpVector3[1].vYb(0, 0, Lb), this._TmpVector3[2].qD(bb), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].EAb(this._TmpVector3[1]);
        const Yb = new Sb(this._TmpVector3[0], this._TmpVector3[2]);
        return Yb._worldMatrix = Qb || Vb.c.Identity(), Yb
      }
    }
    Sb._TmpVector3 = (0, Yb.b)(3, Vb.l.Zero);
    const rb = {
        min: 0,
        max: 0
      },
      fb = {
        min: 0,
        max: 0
      },
      mb = (bb, Lb, Qb) => {
        const Yb = Vb.l.Dot(Lb.centerWorld, bb),
          Hb = Math.abs(Vb.l.Dot(Lb.directions[0], bb)) * Lb.extendSize.x + Math.abs(Vb.l.Dot(Lb.directions[1], bb)) * Lb.extendSize.y + Math.abs(Vb.l.Dot(Lb.directions[2], bb)) * Lb.extendSize.z;
        Qb.min = Yb - Hb, Qb.max = Yb + Hb
      },
      Ab = (bb, Lb, Qb) => (mb(bb, Lb, rb), mb(bb, Qb, fb), !(rb.min > fb.max || fb.min > rb.max));
    class Fb {
      constructor(bb, Lb, Qb) {
        this._isLocked = !1, this.boundingBox = new Hb.e(bb, Lb, Qb), this.tAb = new Sb(bb, Lb, Qb)
      }
      reConstruct(bb, Lb, Qb) {
        this.boundingBox.reConstruct(bb, Lb, Qb), this.tAb.reConstruct(bb, Lb, Qb)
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
      set isLocked(bb) {
        this._isLocked = bb
      }
      update(bb) {
        this._isLocked || (this.boundingBox._update(bb), this.tAb._update(bb))
      }
      centerOn(bb, Lb) {
        const Qb = Fb._TmpVector3[0].qD(bb).EAb(Lb),
          Yb = Fb._TmpVector3[1].qD(bb).addInPlace(Lb);
        return this.boundingBox.reConstruct(Qb, Yb, this.boundingBox.getWorldMatrix()), this.tAb.reConstruct(Qb, Yb, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(bb) {
        const Lb = Vb.l.Minimize(this.minimum, bb),
          Qb = Vb.l.Maximize(this.maximum, bb);
        return this.reConstruct(Lb, Qb, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(bb) {
        const Lb = Vb.h.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Lb);
        const Qb = Vb.h.jG[0];
        return Vb.l.TransformCoordinatesToRef(bb.boundingBox.minimumWorld, Lb, Qb), this.encapsulate(Qb), Vb.l.TransformCoordinatesToRef(bb.boundingBox.maximumWorld, Lb, Qb), this.encapsulate(Qb), this
      }
      scale(bb) {
        return this.boundingBox.scale(bb), this.tAb.scale(bb), this
      }
      isInFrustum(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Lb || 3 === Lb) && this.tAb.isCenterInFrustum(bb)) return !0;
        if (!this.tAb.isInFrustum(bb)) return !1;
        return !(1 !== Lb && 3 !== Lb) || this.boundingBox.isInFrustum(bb)
      }
      get diagonalLength() {
        const bb = this.boundingBox;
        return bb.maximumWorld.subtractToRef(bb.minimumWorld, Fb._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(bb) {
        return this.boundingBox.isCompletelyInFrustum(bb)
      }
      _checkCollision(bb) {
        return bb._canDoCollision(this.tAb.centerWorld, this.tAb.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(bb) {
        return !!this.tAb.centerWorld && (!!this.tAb.intersectsPoint(bb) && !!this.boundingBox.intersectsPoint(bb))
      }
      intersects(bb, Lb) {
        if (!Sb.Intersects(this.tAb, bb.tAb)) return !1;
        if (!Hb.e.Intersects(this.boundingBox, bb.boundingBox)) return !1;
        if (!Lb) return !0;
        const Qb = this.boundingBox,
          Yb = bb.boundingBox;
        return !!Ab(Qb.directions[0], Qb, Yb) && (!!Ab(Qb.directions[1], Qb, Yb) && (!!Ab(Qb.directions[2], Qb, Yb) && (!!Ab(Yb.directions[0], Qb, Yb) && (!!Ab(Yb.directions[1], Qb, Yb) && (!!Ab(Yb.directions[2], Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[0], Yb.directions[0]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[0], Yb.directions[1]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[0], Yb.directions[2]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[1], Yb.directions[0]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[1], Yb.directions[1]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[1], Yb.directions[2]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[2], Yb.directions[0]), Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[2], Yb.directions[1]), Qb, Yb) && !!Ab(Vb.l.Cross(Qb.directions[2], Yb.directions[2]), Qb, Yb))))))))))))))
      }
    }
    Fb._TmpVector3 = (0, Yb.b)(2, Vb.l.Zero)
  },
  44534: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => fb,
      f: () => rb,
      h: () => Sb
    });
    var Yb = Qb(44354),
      Vb = Qb(40628);

    function Hb(bb) {
      -1 === bb.indexOf("vClipPlane") && bb.push("vClipPlane"), -1 === bb.indexOf("vClipPlane2") && bb.push("vClipPlane2"), -1 === bb.indexOf("vClipPlane3") && bb.push("vClipPlane3"), -1 === bb.indexOf("vClipPlane4") && bb.push("vClipPlane4"), -1 === bb.indexOf("vClipPlane5") && bb.push("vClipPlane5"), -1 === bb.indexOf("vClipPlane6") && bb.push("vClipPlane6")
    }

    function Sb(bb, Lb, Qb) {
      const Yb = !!(bb.clipPlane ?? Lb.clipPlane),
        Vb = !!(bb.clipPlane2 ?? Lb.clipPlane2),
        Hb = !!(bb.clipPlane3 ?? Lb.clipPlane3),
        Sb = !!(bb.clipPlane4 ?? Lb.clipPlane4),
        rb = !!(bb.clipPlane5 ?? Lb.clipPlane5),
        fb = !!(bb.clipPlane6 ?? Lb.clipPlane6);
      Yb && Qb.push("#define CLIPPLANE"), Vb && Qb.push("#define CLIPPLANE2"), Hb && Qb.push("#define CLIPPLANE3"), Sb && Qb.push("#define CLIPPLANE4"), rb && Qb.push("#define CLIPPLANE5"), fb && Qb.push("#define CLIPPLANE6")
    }

    function rb(bb, Lb, Qb) {
      let Yb = !1;
      const Vb = !!(bb.clipPlane ?? Lb.clipPlane),
        Hb = !!(bb.clipPlane2 ?? Lb.clipPlane2),
        Sb = !!(bb.clipPlane3 ?? Lb.clipPlane3),
        rb = !!(bb.clipPlane4 ?? Lb.clipPlane4),
        fb = !!(bb.clipPlane5 ?? Lb.clipPlane5),
        mb = !!(bb.clipPlane6 ?? Lb.clipPlane6);
      return Qb.CLIPPLANE !== Vb && (Qb.CLIPPLANE = Vb, Yb = !0), Qb.CLIPPLANE2 !== Hb && (Qb.CLIPPLANE2 = Hb, Yb = !0), Qb.CLIPPLANE3 !== Sb && (Qb.CLIPPLANE3 = Sb, Yb = !0), Qb.CLIPPLANE4 !== rb && (Qb.CLIPPLANE4 = rb, Yb = !0), Qb.CLIPPLANE5 !== fb && (Qb.CLIPPLANE5 = fb, Yb = !0), Qb.CLIPPLANE6 !== mb && (Qb.CLIPPLANE6 = mb, Yb = !0), Yb
    }

    function fb(bb, Lb, Qb) {
      let Yb = Lb.clipPlane ?? Qb.clipPlane;
      mb(bb, "vClipPlane", Yb), Yb = Lb.clipPlane2 ?? Qb.clipPlane2, mb(bb, "vClipPlane2", Yb), Yb = Lb.clipPlane3 ?? Qb.clipPlane3, mb(bb, "vClipPlane3", Yb), Yb = Lb.clipPlane4 ?? Qb.clipPlane4, mb(bb, "vClipPlane4", Yb), Yb = Lb.clipPlane5 ?? Qb.clipPlane5, mb(bb, "vClipPlane5", Yb), Yb = Lb.clipPlane6 ?? Qb.clipPlane6, mb(bb, "vClipPlane6", Yb)
    }

    function mb(bb, Lb, Qb) {
      if (Qb) {
        const Hb = Yb.b.N_()?.floatingOriginOffset || Vb.l.ZeroReadOnly;
        bb.setFloat4(Lb, Qb.normal.x, Qb.normal.y, Qb.normal.z, Qb.d + Vb.l.Dot(Qb.normal, Hb))
      }
    }
  },
  44547: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(bb, Lb) {
        this._defines[bb] || (bb < this._currentRank && (this._currentRank = bb), bb > this._maxRank && (this._maxRank = bb), this._defines[bb] = new Array), this._defines[bb].push(Lb)
      }
      addCPUSkinningFallback(bb, Lb) {
        this._mesh = Lb, bb < this._currentRank && (this._currentRank = bb), bb > this._maxRank && (this._maxRank = bb)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(bb, Lb) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, bb = bb.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Lb._bonesComputationForcedToCPU = !0;
          const Qb = this._mesh.N_();
          for (let bb = 0; bb < Qb.meshes.length; bb++) {
            const Yb = Qb.meshes[bb];
            if (Yb.material) {
              if (Yb.computeBonesUsingShaders && 0 !== Yb.numBoneInfluencers)
                if (Yb.material.getEffect() === Lb) Yb.computeBonesUsingShaders = !1;
                else if (Yb.bC)
                for (const bb of Yb.bC) {
                  if (bb.effect === Lb) {
                    Yb.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Yb.computeBonesUsingShaders && Yb.numBoneInfluencers > 0 && (Yb.computeBonesUsingShaders = !1)
          }
        } else {
          const Lb = this._defines[this._currentRank];
          if (Lb)
            for (let Qb = 0; Qb < Lb.length; Qb++) bb = bb.replace("#define " + Lb[Qb], "");
          this._currentRank++
        }
        return bb
      }
    }
  },
  44475: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ab
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44290),
      Sb = Qb(40655),
      rb = Qb(40647),
      fb = Qb(44484),
      mb = Qb(44326),
      Ab = Qb(42366),
      Fb = Qb(41349),
      wb = Qb(44517),
      Xb = Qb(44202);
    let Gb = (() => {
      var bb;
      let Lb, Qb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Gb, Tb, kb = [];
      return bb = class {
        constructor() {
          this._func = (0, Yb.l)(this, kb), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(bb) {
          this._func = bb
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(bb) {
          this._backFunc = bb
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(bb) {
          this._funcRef = bb
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(bb) {
          this._funcMask = bb
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(bb) {
          this._opStencilFail = bb
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(bb) {
          this._opDepthFail = bb
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(bb) {
          this._opStencilDepthPass = bb
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(bb) {
          this._backOpStencilFail = bb
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(bb) {
          this._backOpDepthFail = bb
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(bb) {
          this._backOpStencilDepthPass = bb
        }
        get mask() {
          return this._mask
        }
        set mask(bb) {
          this._mask = bb
        }
        get enabled() {
          return this._enabled
        }
        set enabled(bb) {
          this._enabled = bb
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(bb) {
          Xb.b.Clone((() => bb), this)
        }
        serialize() {
          return Xb.b.Serialize(this)
        }
        parse(bb, Lb, Qb) {
          Xb.b.Parse((() => this), bb, Lb, Qb)
        }
      }, (() => {
        const Xb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: bb => "func" in bb,
            get: bb => bb.func
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Qb, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: bb => "backFunc" in bb,
            get: bb => bb.backFunc
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Hb, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: bb => "funcRef" in bb,
            get: bb => bb.funcRef
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Sb, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: bb => "funcMask" in bb,
            get: bb => bb.funcMask
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, rb, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: bb => "opStencilFail" in bb,
            get: bb => bb.opStencilFail
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, fb, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: bb => "opDepthFail" in bb,
            get: bb => bb.opDepthFail
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, mb, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: bb => "opStencilDepthPass" in bb,
            get: bb => bb.opStencilDepthPass
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Ab, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: bb => "backOpStencilFail" in bb,
            get: bb => bb.backOpStencilFail
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Fb, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: bb => "backOpDepthFail" in bb,
            get: bb => bb.backOpDepthFail
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, wb, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: bb => "backOpStencilDepthPass" in bb,
            get: bb => bb.backOpStencilDepthPass
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Gb, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: bb => "mask" in bb,
            get: bb => bb.mask
          },
          metadata: Xb
        }, null, kb), (0, Yb.i)(bb, null, Tb, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "enabled" in bb,
            get: bb => bb.enabled
          },
          metadata: Xb
        }, null, kb), Xb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Xb
        })
      })(), bb
    })();
    var Tb = Qb(44526),
      kb = Qb(44101),
      ib = Qb(44066);
    let ab = (() => {
      var bb;
      let Lb, Qb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb = [],
        Db = [],
        Ub = [],
        Zb = [],
        nb = [],
        vb = [],
        Rb = [],
        db = [],
        bL = [],
        LL = [],
        QL = [],
        YL = [],
        VL = [],
        HL = [],
        SL = [],
        rL = [],
        fL = [],
        mL = [],
        AL = [],
        FL = [],
        wL = [],
        XL = [],
        GL = [],
        TL = [],
        kL = [],
        iL = [],
        aL = [],
        lL = [],
        NL = [],
        sL = [],
        xL = [],
        zL = [],
        PL = [],
        gL = [],
        JL = [],
        eL = [],
        KL = [],
        pL = [],
        ML = [],
        oL = [],
        jL = [],
        IL = [],
        EL = [],
        OL = [],
        BL = [],
        hL = [],
        tL = [],
        CL = [],
        qL = [],
        uL = [],
        cL = [];
      return bb = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Lb) {
          this._useVertexPulling !== Lb && (this._useVertexPulling = Lb, this.qHb(bb.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(bb) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(Lb) {
          if (this._alpha === Lb) return;
          const Qb = this._alpha;
          this._alpha = Lb, 1 !== Qb && 1 !== Lb || this.qHb(bb.MiscDirtyFlag + bb.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Lb) {
          this._backFaceCulling !== Lb && (this._backFaceCulling = Lb, this.qHb(bb.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Lb) {
          const Qb = Math.max(0, Math.min(0 | Lb, 4));
          this._textureRepetitionMode !== Qb && (this._textureRepetitionMode = Qb, this.qHb(bb.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Lb) {
          this._cullBackFaces !== Lb && (this._cullBackFaces = Lb, this.qHb(bb.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(bb) {
          this._blockDirtyMechanism !== bb && (this._blockDirtyMechanism = bb, bb || this.markDirty())
        }
        atomicMaterialsUpdate(bb) {
          this.blockDirtyMechanism = !0;
          try {
            bb(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(bb) {
          this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Sb.c), this._onBindObservable
        }
        set onBind(bb) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(bb)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Sb.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Sb.c), this._onEffectCreatedObservable
        }
        set alphaMode(bb) {
          this._alphaMode[0] = bb
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[Qb] !== Lb && (this._alphaMode[Qb] = Lb, this.qHb(bb.TextureDirtyFlag))
        }
        set needDepthPrePass(bb) {
          this._needDepthPrePass !== bb && (this._needDepthPrePass = bb, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(Lb) {
          this._fogEnabled !== Lb && (this._fogEnabled = Lb, this.qHb(bb.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case bb.WireFrameFillMode:
            case bb.LineListDrawMode:
            case bb.LineLoopDrawMode:
            case bb.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(Lb) {
          this.fillMode = Lb ? bb.WireFrameFillMode : bb.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case bb.PointFillMode:
            case bb.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Lb) {
          this.fillMode = Lb ? bb.PointFillMode : bb.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Lb) {
          this._fillMode !== Lb && (this._fillMode = Lb, this.qHb(bb.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(bb) {
          const Lb = this.N_().MG().getCaps().fragmentDepthSupported;
          bb && !Lb && Ab.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = bb && Lb, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(bb) {
          this._isVertexOutputInvariant !== bb && (this._isVertexOutputInvariant = bb, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(bb) {
          this._drawWrapper = bb
        }
        constructor(Lb, Qb, Vb) {
          let fb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Yb.l)(this, Wb), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Yb.l)(this, Db, void 0), this.uniqueId = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, void 0)), this._loadedUniqueId = (0, Yb.l)(this, nb), this.name = (0, Yb.l)(this, vb, void 0), this.metadata = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, null)), this._internalMetadata = (0, Yb.l)(this, bL), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Yb.l)(this, LL, !1), this.checkReadyOnlyOnce = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, !1)), this.state = ((0, Yb.l)(this, VL), (0, Yb.l)(this, HL, "")), this._alpha = ((0, Yb.l)(this, SL), (0, Yb.l)(this, rL, 1)), this.inspectableCustomProperties = (0, Yb.l)(this, fL), this._backFaceCulling = (0, Yb.l)(this, mL, !0), this._textureRepetitionMode = ((0, Yb.l)(this, AL), (0, Yb.l)(this, FL, 0)), this.textureRepetitionHexTilingParams = ((0, Yb.l)(this, wL), (0, Yb.l)(this, XL, [1, .6, 7, .5])), this._cullBackFaces = ((0, Yb.l)(this, GL), (0, Yb.l)(this, TL, !0)), this._blockDirtyMechanism = ((0, Yb.l)(this, kL), !1), this.sideOrientation = (0, Yb.l)(this, iL, null), this.onCompiled = ((0, Yb.l)(this, aL), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.x_ = new Sb.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Yb.l)(this, lL, [2]), this._needDepthPrePass = ((0, Yb.l)(this, NL), (0, Yb.l)(this, sL, !1)), this.disableDepthWrite = ((0, Yb.l)(this, xL), (0, Yb.l)(this, zL, !1)), this.disableColorWrite = ((0, Yb.l)(this, PL), (0, Yb.l)(this, gL, !1)), this.forceDepthWrite = ((0, Yb.l)(this, JL), (0, Yb.l)(this, eL, !1)), this.depthFunction = ((0, Yb.l)(this, KL), (0, Yb.l)(this, pL, 0)), this.separateCullingPass = ((0, Yb.l)(this, ML), (0, Yb.l)(this, oL, !1)), this._fogEnabled = ((0, Yb.l)(this, jL), (0, Yb.l)(this, IL, !0)), this.pointSize = ((0, Yb.l)(this, EL), (0, Yb.l)(this, OL, 1)), this.zOffset = ((0, Yb.l)(this, BL), (0, Yb.l)(this, hL, 0)), this.zOffsetUnits = ((0, Yb.l)(this, tL), (0, Yb.l)(this, CL, 0)), this.clipPlane = (0, Yb.l)(this, qL), this.stencil = new Gb, this._isVertexOutputInvariant = (0, Yb.l)(this, uL, bb.ForceVertexOutputInvariant), this._materialContext = (0, Yb.l)(this, cL), this._useUBO = !1, this._fillMode = bb.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Lb;
          const Ab = Qb || rb.e.LastCreatedScene;
          Ab && (this._scene = Ab, this._dirtyCallbacks = {}, this._forceGLSL = fb, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Lb || Hb.g.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.MG().createMaterialContext(), this._drawWrapper = new wb.e(this._scene.MG(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new mb.b(this._scene.MG(), void 0, void 0, Lb), this._useUBO = this.N_().MG().supportsUniformBuffers, this._createUniformBuffer(), Vb || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), bb.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const bb = this.N_().MG();
          this._uniformBuffer?.dispose(), bb.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new mb.b(bb, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new mb.b(this._scene.MG(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(bb) {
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
        isReady(bb, Lb) {
          return !0
        }
        isReadyForSubMesh(bb, Lb, Qb) {
          const Yb = Lb.materialDefines;
          return !!Yb && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Yb, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        N_() {
          return this._scene
        }
        _getEffectiveOrientation(bb) {
          return null !== this.sideOrientation ? this.sideOrientation : bb.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(bb) {
          this._transparencyMode = bb
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === bb.MATERIAL_ALPHABLEND || this._transparencyMode === bb.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === bb.MATERIAL_ALPHATEST || this._transparencyMode === bb.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === bb.MATERIAL_OPAQUE || this._transparencyMode === bb.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(bb) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : bb.visibility < 1 || !this._disableAlphaBlending && (bb.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(bb) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(bb) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Qb = this.N_().meshes;
          for (const bb of Qb)
            if (bb.bC)
              for (const Qb of bb.bC)
                if (Qb.OG() === this)
                  for (const bb of Qb._drawWrappers) bb && this._materialContext === bb.materialContext && (bb._wasPreviouslyReady = !1, bb._wasPreviouslyUsingInstances = null, bb._forceRebindOnNextCall = Lb);
          Lb && this.qHb(bb.AllDirtyFlag)
        }
        _preBind(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Yb = this._scene.MG(),
            Vb = (null == Qb ? this.sideOrientation : Qb) === bb.ClockWiseSideOrientation,
            Hb = Lb || this._getDrawWrapper();
          return (0, kb.c)(Hb) && Hb.materialContext && (Hb.materialContext.useVertexPulling = this.useVertexPulling), Yb.enableEffect(Hb), Yb.setState(this.backFaceCulling, this.zOffset, !1, Vb, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Vb
        }
        bind(bb, Lb) {}
        buildUniformLayout() {
          const bb = this._uniformBuffer;
          this._eventInfo.ubo = bb, this._callbackPluginEventGeneric(8, this._eventInfo), bb.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(bb, Lb, Qb) {
          const Yb = Qb._drawWrapper;
          this._eventInfo.subMesh = Qb, this._callbackPluginEventBindForSubMesh(this._eventInfo), Yb._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(bb) {}
        bindView(bb) {
          this._useUBO ? this._needToBindSceneUbo = !0 : bb.setMatrix("view", this.N_().getViewMatrix())
        }
        bindViewProjection(bb) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (bb.setMatrix("viewProjection", this.N_().getTransformMatrix()), bb.setMatrix("projection", this.N_().getProjectionMatrix()), bb.setMatrix("inverseProjection", this.N_().getInverseProjectionMatrix()))
        }
        bindEyePosition(bb, Lb) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(bb, Lb)
        }
        _afterBind(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Lb && (this._needToBindSceneUbo = !1, (0, Tb.x)(Lb, this.N_().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = bb ? bb.visibility : 1, this._onBindObservable && bb && this._onBindObservable.notifyObservers(bb), this.disableDepthWrite) {
            const bb = this._scene.MG();
            this._cachedDepthWriteState = bb.getDepthWrite(), bb.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const bb = this._scene.MG();
            this._cachedColorWriteState = bb.getColorWrite(), bb.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const bb = this._scene.MG();
            this._cachedDepthFunctionState = bb.getDepthFunction() || 0, bb.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.MG().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.MG().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.MG().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(bb) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = bb, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(bb) {
          return null
        }
        _clonePlugins(Lb, Qb) {
          const Yb = {};
          if (this._serializePlugins(Yb), bb._ParsePlugins(Yb, Lb, this._scene, Qb), this.pluginManager)
            for (const bb of this.pluginManager._plugins) {
              const Qb = Lb.pluginManager.getPlugin(bb.name);
              Qb && bb.copyTo(Qb)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const bb = [];
            for (const Lb in this.meshMap) {
              const Qb = this.meshMap[Lb];
              Qb && bb.push(Qb)
            }
            return bb
          }
          return this._scene.meshes.filter((bb => bb.material === this))
        }
        forceCompilation(bb, Lb, Qb, Yb) {
          const Vb = {
              clipPlane: !1,
              useInstances: !1,
              ...Qb
            },
            Hb = this.N_(),
            Sb = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const rb = () => {
            if (!this._scene || !this._scene.MG()) return;
            const Qb = Hb.clipPlane;
            if (Vb.clipPlane && (Hb.clipPlane = new Fb.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let Qb = !0,
                Hb = null;
              if (bb.bC) {
                const Lb = new fb.b(0, 0, 0, 0, 0, bb, void 0, !1, !1);
                Lb.materialDefines && (Lb.materialDefines._renderId = -1), this.isReadyForSubMesh(bb, Lb, Vb.useInstances) || (Lb.effect && Lb.effect.getCompilationError() && Lb.effect.allFallbacksProcessed() ? Hb = Lb.effect.getCompilationError() : (Qb = !1, setTimeout(rb, 16)))
              }
              Qb && (this.allowShaderHotSwapping = Sb, Hb && Yb && Yb(Hb), Lb && Lb(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Sb, Lb && Lb(this)) : setTimeout(rb, 16);
            Vb.clipPlane && (Hb.clipPlane = Qb)
          };
          rb()
        }
        async forceCompilationAsync(bb, Lb) {
          return await new Promise(((Qb, Yb) => {
            this.forceCompilation(bb, (() => {
              Qb()
            }), Lb, (bb => {
              Yb(bb)
            }))
          }))
        }
        qHb(Lb) {
          this.N_().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (bb._DirtyCallbackArray.length = 0, Lb & bb.ImageProcessingDirtyFlag && bb._DirtyCallbackArray.push(bb._ImageProcessingDirtyCallBack), Lb & bb.TextureDirtyFlag && bb._DirtyCallbackArray.push(bb._TextureDirtyCallBack), Lb & bb.LightDirtyFlag && bb._DirtyCallbackArray.push(bb._LightsDirtyCallBack), Lb & bb.FresnelDirtyFlag && bb._DirtyCallbackArray.push(bb._FresnelDirtyCallBack), Lb & bb.AttributesDirtyFlag && bb._DirtyCallbackArray.push(bb._AttributeDirtyCallBack), Lb & bb.MiscDirtyFlag && bb._DirtyCallbackArray.push(bb._MiscDirtyCallBack), Lb & bb.PrePassDirtyFlag && bb._DirtyCallbackArray.push(bb._PrePassDirtyCallBack), bb._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(bb._RunDirtyCallBacks), this.N_().resetCachedMaterial())
        }
        resetDrawCache() {
          const bb = this.N_().meshes;
          for (const Lb of bb)
            if (Lb.bC)
              for (const bb of Lb.bC) bb.OG() === this && bb.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(bb) {
          const Lb = this.N_();
          if (Lb.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const Qb = Lb.meshes;
          for (const Yb of Qb)
            if (Yb.bC)
              for (const Qb of Yb.bC) {
                if ((Qb.OG() || (Lb._hasDefaultMaterial ? Lb.defaultMaterial : null)) === this)
                  for (const Lb of Qb._drawWrappers) Lb && Lb.defines && Lb.defines.markAllAsDirty && this._materialContext === Lb.materialContext && bb(Lb.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.N_().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const bb = this.N_().enablePrePassRenderer();
          bb && bb.qHb()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(bb._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(bb._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(bb._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(bb._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(bb._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(bb._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(bb._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(bb._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(bb._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(bb._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const bb = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.x_.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(bb)
            }))
          }
        }
        setPrePassRenderer(bb) {
          return !1
        }
        dispose(bb, Lb, Qb) {
          const Yb = this.N_();
          if (Yb.stopAnimation(this), Yb.freeProcessedMaterials(), Yb.removeMaterial(this), this._eventInfo.forceDisposeTextures = Lb, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const bb = this._parentContainer.materials.indexOf(this);
            bb > -1 && this._parentContainer.materials.splice(bb, 1), this._parentContainer = null
          }
          if (!0 !== Qb)
            if (this.meshMap)
              for (const Vb in this.meshMap) {
                const bb = this.meshMap[Vb];
                this._disposeMeshResources(bb)
              } else {
                const bb = Yb.meshes;
                for (const Lb of bb) this._disposeMeshResources(Lb)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.x_.notifyObservers(this), this.x_.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(bb) {
          if (!bb) return;
          const Lb = bb.geometry,
            Qb = bb._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (bb.bC && Qb)
              for (const Yb of bb.bC) {
                const bb = Yb._drawWrappers;
                for (let Vb = 0; Vb < bb.length; Vb++) {
                  const Hb = bb[Vb]?.effect;
                  if (!Hb) continue;
                  Qb[Vb] === this && (Lb?._releaseVertexArrayObject(Hb), Yb._removeDrawWrapper(Vb, !0, !0))
                }
              }
          } else Lb?._releaseVertexArrayObject(this._drawWrapper.effect);
          bb.material !== this || bb.rFb || (bb.material = null)
        }
        serialize() {
          const bb = Xb.b.Serialize(this);
          return bb.stencil = this.stencil.serialize(), bb.uniqueId = this.uniqueId, this._serializePlugins(bb), bb
        }
        _serializePlugins(bb) {
          if (bb.plugins = {}, this.pluginManager)
            for (const Lb of this.pluginManager._plugins) Lb.doNotSerialize || (bb.plugins[Lb.getClassName()] = Lb.serialize())
        }
        static ParseAlphaMode(bb, Lb) {
          void 0 !== bb._alphaMode ? Lb._alphaMode = Array.isArray(bb._alphaMode) ? [...bb._alphaMode] : [bb._alphaMode] : void 0 !== bb.alphaMode ? Lb._alphaMode = Array.isArray(bb.alphaMode) ? [...bb.alphaMode] : [bb.alphaMode] : Lb._alphaMode = [2]
        }
        static Parse(Lb, Qb, Yb) {
          if (Lb.customType) {
            if ("BABYLON.PBRMaterial" === Lb.customType && Lb.overloadedAlbedo && (Lb.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Ab.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Lb.customType = "BABYLON.StandardMaterial";
          const Vb = Hb.g.Instantiate(Lb.customType).Parse(Lb, Qb, Yb);
          return Vb._loadedUniqueId = Lb.uniqueId, bb.ParseAlphaMode(Lb, Vb), Vb
        }
        static _ParsePlugins(bb, Lb, Qb, Yb) {
          if (bb.plugins)
            for (const Vb in bb.plugins) {
              const Sb = bb.plugins[Vb];
              let rb = Lb.pluginManager?.getPlugin(Sb.name);
              if (!rb) {
                const bb = Hb.g.Instantiate("BABYLON." + Vb);
                bb && (rb = new bb(Lb))
              }
              rb?.parse(Sb, Qb, Yb)
            }
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)("alpha")], zb = [(0, Vb.E)("backFaceCulling")], Pb = [(0, Vb.E)("textureRepetitionMode")], gb = [(0, Vb.E)("textureRepetitionHexTilingParams")], Jb = [(0, Vb.E)("cullBackFaces")], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], Mb = [(0, Vb.E)()], ob = [(0, Vb.E)()], jb = [(0, Vb.E)()], Ib = [(0, Vb.E)()], Eb = [(0, Vb.E)()], Ob = [(0, Vb.E)("fogEnabled")], Bb = [(0, Vb.E)()], hb = [(0, Vb.E)()], tb = [(0, Vb.E)()], Cb = [(0, Vb.E)()], qb = [(0, Vb.E)()], ub = [(0, Vb.E)()], cb = [(0, Vb.E)()], yb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Cb, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: bb => "pointsCloud" in bb,
            get: bb => bb.pointsCloud
          },
          metadata: Hb
        }, null, Wb), (0, Yb.i)(bb, null, qb, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "fillMode" in bb,
            get: bb => bb.fillMode
          },
          metadata: Hb
        }, null, Wb), (0, Yb.i)(bb, null, ub, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: bb => "useLogarithmicDepth" in bb,
            get: bb => bb.useLogarithmicDepth
          },
          metadata: Hb
        }, null, Wb), (0, Yb.i)(bb, null, yb, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "transparencyMode" in bb,
            get: bb => bb.transparencyMode
          },
          metadata: Hb
        }, null, Wb), (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: bb => "id" in bb,
            get: bb => bb.id,
            set: (bb, Lb) => {
              bb.id = Lb
            }
          },
          metadata: Hb
        }, Db, Ub), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: bb => "uniqueId" in bb,
            get: bb => bb.uniqueId,
            set: (bb, Lb) => {
              bb.uniqueId = Lb
            }
          },
          metadata: Hb
        }, Zb, nb), (0, Yb.i)(null, null, ib, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: bb => "name" in bb,
            get: bb => bb.name,
            set: (bb, Lb) => {
              bb.name = Lb
            }
          },
          metadata: Hb
        }, vb, Rb), (0, Yb.i)(null, null, ab, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: bb => "metadata" in bb,
            get: bb => bb.metadata,
            set: (bb, Lb) => {
              bb.metadata = Lb
            }
          },
          metadata: Hb
        }, db, bL), (0, Yb.i)(null, null, lb, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: bb => "checkReadyOnEveryCall" in bb,
            get: bb => bb.checkReadyOnEveryCall,
            set: (bb, Lb) => {
              bb.checkReadyOnEveryCall = Lb
            }
          },
          metadata: Hb
        }, LL, QL), (0, Yb.i)(null, null, Nb, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: bb => "checkReadyOnlyOnce" in bb,
            get: bb => bb.checkReadyOnlyOnce,
            set: (bb, Lb) => {
              bb.checkReadyOnlyOnce = Lb
            }
          },
          metadata: Hb
        }, YL, VL), (0, Yb.i)(null, null, sb, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: bb => "state" in bb,
            get: bb => bb.state,
            set: (bb, Lb) => {
              bb.state = Lb
            }
          },
          metadata: Hb
        }, HL, SL), (0, Yb.i)(null, null, xb, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: bb => "_alpha" in bb,
            get: bb => bb._alpha,
            set: (bb, Lb) => {
              bb._alpha = Lb
            }
          },
          metadata: Hb
        }, rL, fL), (0, Yb.i)(null, null, zb, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: bb => "_backFaceCulling" in bb,
            get: bb => bb._backFaceCulling,
            set: (bb, Lb) => {
              bb._backFaceCulling = Lb
            }
          },
          metadata: Hb
        }, mL, AL), (0, Yb.i)(null, null, Pb, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "_textureRepetitionMode" in bb,
            get: bb => bb._textureRepetitionMode,
            set: (bb, Lb) => {
              bb._textureRepetitionMode = Lb
            }
          },
          metadata: Hb
        }, FL, wL), (0, Yb.i)(null, null, gb, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: bb => "textureRepetitionHexTilingParams" in bb,
            get: bb => bb.textureRepetitionHexTilingParams,
            set: (bb, Lb) => {
              bb.textureRepetitionHexTilingParams = Lb
            }
          },
          metadata: Hb
        }, XL, GL), (0, Yb.i)(null, null, Jb, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: bb => "_cullBackFaces" in bb,
            get: bb => bb._cullBackFaces,
            set: (bb, Lb) => {
              bb._cullBackFaces = Lb
            }
          },
          metadata: Hb
        }, TL, kL), (0, Yb.i)(null, null, eb, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: bb => "sideOrientation" in bb,
            get: bb => bb.sideOrientation,
            set: (bb, Lb) => {
              bb.sideOrientation = Lb
            }
          },
          metadata: Hb
        }, iL, aL), (0, Yb.i)(null, null, Kb, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "_alphaMode" in bb,
            get: bb => bb._alphaMode,
            set: (bb, Lb) => {
              bb._alphaMode = Lb
            }
          },
          metadata: Hb
        }, lL, NL), (0, Yb.i)(null, null, pb, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: bb => "_needDepthPrePass" in bb,
            get: bb => bb._needDepthPrePass,
            set: (bb, Lb) => {
              bb._needDepthPrePass = Lb
            }
          },
          metadata: Hb
        }, sL, xL), (0, Yb.i)(null, null, Mb, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: bb => "disableDepthWrite" in bb,
            get: bb => bb.disableDepthWrite,
            set: (bb, Lb) => {
              bb.disableDepthWrite = Lb
            }
          },
          metadata: Hb
        }, zL, PL), (0, Yb.i)(null, null, ob, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: bb => "disableColorWrite" in bb,
            get: bb => bb.disableColorWrite,
            set: (bb, Lb) => {
              bb.disableColorWrite = Lb
            }
          },
          metadata: Hb
        }, gL, JL), (0, Yb.i)(null, null, jb, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: bb => "forceDepthWrite" in bb,
            get: bb => bb.forceDepthWrite,
            set: (bb, Lb) => {
              bb.forceDepthWrite = Lb
            }
          },
          metadata: Hb
        }, eL, KL), (0, Yb.i)(null, null, Ib, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: bb => "depthFunction" in bb,
            get: bb => bb.depthFunction,
            set: (bb, Lb) => {
              bb.depthFunction = Lb
            }
          },
          metadata: Hb
        }, pL, ML), (0, Yb.i)(null, null, Eb, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: bb => "separateCullingPass" in bb,
            get: bb => bb.separateCullingPass,
            set: (bb, Lb) => {
              bb.separateCullingPass = Lb
            }
          },
          metadata: Hb
        }, oL, jL), (0, Yb.i)(null, null, Ob, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: bb => "_fogEnabled" in bb,
            get: bb => bb._fogEnabled,
            set: (bb, Lb) => {
              bb._fogEnabled = Lb
            }
          },
          metadata: Hb
        }, IL, EL), (0, Yb.i)(null, null, Bb, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: bb => "pointSize" in bb,
            get: bb => bb.pointSize,
            set: (bb, Lb) => {
              bb.pointSize = Lb
            }
          },
          metadata: Hb
        }, OL, BL), (0, Yb.i)(null, null, hb, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: bb => "zOffset" in bb,
            get: bb => bb.zOffset,
            set: (bb, Lb) => {
              bb.zOffset = Lb
            }
          },
          metadata: Hb
        }, hL, tL), (0, Yb.i)(null, null, tb, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: bb => "zOffsetUnits" in bb,
            get: bb => bb.zOffsetUnits,
            set: (bb, Lb) => {
              bb.zOffsetUnits = Lb
            }
          },
          metadata: Hb
        }, CL, qL), (0, Yb.i)(null, null, cb, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: bb => "_isVertexOutputInvariant" in bb,
            get: bb => bb._isVertexOutputInvariant,
            set: (bb, Lb) => {
              bb._isVertexOutputInvariant = Lb
            }
          },
          metadata: Hb
        }, uL, cL), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb.TriangleFillMode = 0, bb.WireFrameFillMode = 1, bb.PointFillMode = 2, bb.PointListDrawMode = 3, bb.LineListDrawMode = 4, bb.LineLoopDrawMode = 5, bb.LineStripDrawMode = 6, bb.TriangleStripDrawMode = 7, bb.TriangleFanDrawMode = 8, bb.ClockWiseSideOrientation = 0, bb.CounterClockWiseSideOrientation = 1, bb.ImageProcessingDirtyFlag = 64, bb.TextureDirtyFlag = 1, bb.LightDirtyFlag = 2, bb.FresnelDirtyFlag = 4, bb.AttributesDirtyFlag = 8, bb.MiscDirtyFlag = 16, bb.PrePassDirtyFlag = 32, bb.AllDirtyFlag = 127, bb.MATERIAL_OPAQUE = 0, bb.MATERIAL_ALPHATEST = 1, bb.MATERIAL_ALPHABLEND = 2, bb.MATERIAL_ALPHATESTANDBLEND = 3, bb.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, bb.MATERIAL_NORMALBLENDMETHOD_RNM = 1, bb.LIGHTFALLOFF_PHYSICAL = 0, bb.LIGHTFALLOFF_GLTF = 1, bb.LIGHTFALLOFF_STANDARD = 2, bb.OnEventObservable = new Sb.c, bb.ForceVertexOutputInvariant = !1, bb._AllDirtyCallBack = bb => bb.markAllAsDirty(), bb._ImageProcessingDirtyCallBack = bb => bb.markAsImageProcessingDirty(), bb._TextureDirtyCallBack = bb => bb.markAsTexturesDirty(), bb._FresnelDirtyCallBack = bb => bb.markAsFresnelDirty(), bb._MiscDirtyCallBack = bb => bb.markAsMiscDirty(), bb._PrePassDirtyCallBack = bb => bb.markAsPrePassDirty(), bb._LightsDirtyCallBack = bb => bb.markAsLightDirty(), bb._AttributeDirtyCallBack = bb => bb.markAsAttributesDirty(), bb._FresnelAndMiscDirtyCallBack = Lb => {
        bb._FresnelDirtyCallBack(Lb), bb._MiscDirtyCallBack(Lb)
      }, bb._TextureAndMiscDirtyCallBack = Lb => {
        bb._TextureDirtyCallBack(Lb), bb._MiscDirtyCallBack(Lb)
      }, bb._DirtyCallbackArray = [], bb._RunDirtyCallBacks = Lb => {
        for (const Qb of bb._DirtyCallbackArray) Qb(Lb)
      }, bb
    })();
    Object.getOwnPropertyDescriptor(ab.prototype, "pluginManager") || Object.defineProperty(ab.prototype, "pluginManager", (0, ib.d)("Material", "pluginManager"))
  },
  44538: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(44085);
    class Vb {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(bb) {
        this._DiffuseTextureEnabled !== bb && (this._DiffuseTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(bb) {
        this._BaseWeightTextureEnabled !== bb && (this._BaseWeightTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(bb) {
        this._BaseDiffuseRoughnessTextureEnabled !== bb && (this._BaseDiffuseRoughnessTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(bb) {
        this._DetailTextureEnabled !== bb && (this._DetailTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(bb) {
        this._DecalMapEnabled !== bb && (this._DecalMapEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(bb) {
        this._AmbientTextureEnabled !== bb && (this._AmbientTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(bb) {
        this._OpacityTextureEnabled !== bb && (this._OpacityTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(bb) {
        this._ReflectionTextureEnabled !== bb && (this._ReflectionTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(bb) {
        this._EmissiveTextureEnabled !== bb && (this._EmissiveTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(bb) {
        this._SpecularTextureEnabled !== bb && (this._SpecularTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(bb) {
        this._BumpTextureEnabled !== bb && (this._BumpTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(bb) {
        this._LightmapTextureEnabled !== bb && (this._LightmapTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(bb) {
        this._RefractionTextureEnabled !== bb && (this._RefractionTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(bb) {
        this._ColorGradingTextureEnabled !== bb && (this._ColorGradingTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(bb) {
        this._FresnelEnabled !== bb && (this._FresnelEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(bb) {
        this._ClearCoatTextureEnabled !== bb && (this._ClearCoatTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(bb) {
        this._ClearCoatBumpTextureEnabled !== bb && (this._ClearCoatBumpTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(bb) {
        this._ClearCoatTintTextureEnabled !== bb && (this._ClearCoatTintTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(bb) {
        this._SheenTextureEnabled !== bb && (this._SheenTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(bb) {
        this._AnisotropicTextureEnabled !== bb && (this._AnisotropicTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(bb) {
        this._ThicknessTextureEnabled !== bb && (this._ThicknessTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(bb) {
        this._RefractionIntensityTextureEnabled !== bb && (this._RefractionIntensityTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(bb) {
        this._TranslucencyIntensityTextureEnabled !== bb && (this._TranslucencyIntensityTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(bb) {
        this._TranslucencyColorTextureEnabled !== bb && (this._TranslucencyColorTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(bb) {
        this._IridescenceTextureEnabled !== bb && (this._IridescenceTextureEnabled = bb, Yb.e.MarkAllMaterialsAsDirty(1))
      }
    }
    Vb._DiffuseTextureEnabled = !0, Vb._BaseWeightTextureEnabled = !0, Vb._BaseDiffuseRoughnessTextureEnabled = !0, Vb._DetailTextureEnabled = !0, Vb._DecalMapEnabled = !0, Vb._AmbientTextureEnabled = !0, Vb._OpacityTextureEnabled = !0, Vb._ReflectionTextureEnabled = !0, Vb._EmissiveTextureEnabled = !0, Vb._SpecularTextureEnabled = !0, Vb._BumpTextureEnabled = !0, Vb._LightmapTextureEnabled = !0, Vb._RefractionTextureEnabled = !0, Vb._ColorGradingTextureEnabled = !0, Vb._FresnelEnabled = !0, Vb._ClearCoatTextureEnabled = !0, Vb._ClearCoatBumpTextureEnabled = !0, Vb._ClearCoatTintTextureEnabled = !0, Vb._SheenTextureEnabled = !0, Vb._AnisotropicTextureEnabled = !0, Vb._ThicknessTextureEnabled = !0, Vb._RefractionIntensityTextureEnabled = !0, Vb._TranslucencyIntensityTextureEnabled = !0, Vb._TranslucencyColorTextureEnabled = !0, Vb._IridescenceTextureEnabled = !0
  },
  44526: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $: () => Ib,
      B: () => Nb,
      D: () => pb,
      G: () => sb,
      K: () => eb,
      N: () => Kb,
      R: () => Xb,
      U: () => wb,
      W: () => qb,
      _: () => Ob,
      ab: () => jb,
      c: () => ob,
      db: () => lb,
      fb: () => Mb,
      g: () => xb,
      hb: () => ub,
      k: () => Fb,
      kb: () => cb,
      n: () => ib,
      ob: () => yb,
      p: () => ab,
      q: () => Jb,
      qb: () => Zb,
      r: () => fb,
      sb: () => Db,
      u: () => Tb,
      vb: () => Ub,
      x: () => kb,
      zb: () => Gb
    });
    var Yb = Qb(42366),
      Vb = Qb(40647),
      Hb = Qb(44395),
      Sb = Qb(44534),
      rb = Qb(44538);

    function fb(bb, Lb, Qb) {
      if (!bb || bb.LOGARITHMICDEPTH || bb.indexOf && bb.indexOf("LOGARITHMICDEPTH") >= 0) {
        const bb = Qb.activeCamera;
        1 === bb.mode && Yb.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Lb.setFloat("logarithmicDepthConstant", 2 / (Math.log(bb.maxZ + 1) / Math.LN2))
      }
    }
    const mb = {
        r: 0,
        g: 0,
        b: 0
      },
      Ab = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      Qb && bb.fogEnabled && (!Lb || Lb.applyFog) && 0 !== bb.fogMode && (Qb.setFloat4("vFogInfos", bb.fogMode, bb.fogStart, bb.fogEnd, bb.fogDensity), Yb ? (bb.fogColor.toLinearSpaceToRef(mb, bb.MG().useExactSrgbConversions), Qb.setColor3("vFogColor", mb)) : Qb.setColor3("vFogColor", bb.fogColor))
    }

    function wb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
      const Fb = bb.numMaxInfluencers || bb.numInfluencers;
      return Fb <= 0 ? 0 : (Lb.push("#define MORPHTARGETS"), bb.hasPositions && Lb.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), bb.hasNormals && Lb.push("#define MORPHTARGETTEXTURE_HASNORMALS"), bb.hasTangents && Lb.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), bb.hasUVs && Lb.push("#define MORPHTARGETTEXTURE_HASUVS"), bb.hasUV2s && Lb.push("#define MORPHTARGETTEXTURE_HASUV2S"), bb.hasColors && Lb.push("#define MORPHTARGETTEXTURE_HASCOLORS"), bb.supportsPositions && Vb && Lb.push("#define MORPHTARGETS_POSITION"), bb.supportsNormals && Hb && Lb.push("#define MORPHTARGETS_NORMAL"), bb.supportsTangents && Sb && Lb.push("#define MORPHTARGETS_TANGENT"), bb.supportsUVs && rb && Lb.push("#define MORPHTARGETS_UV"), bb.supportsUV2s && fb && Lb.push("#define MORPHTARGETS_UV2"), bb.supportsColors && mb && Lb.push("#define MORPHTARGETS_COLOR"), Lb.push("#define NUM_MORPH_INFLUENCERS " + Fb), bb.isUsingTextureForTargets && Lb.push("#define MORPHTARGETS_TEXTURE"), Ab.NUM_MORPH_INFLUENCERS = Fb, Ab.NORMAL = Hb, Ab.TANGENT = Sb, Ab.UV = rb, Ab.UV2 = fb, Ab.COLOR = mb, Xb(Qb, Yb, Ab, Vb), Fb)
    }

    function Xb(bb, Lb, Qb) {
      let Hb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Sb = Qb.NUM_MORPH_INFLUENCERS;
      if (Sb > 0 && Vb.e.LastCreatedEngine) {
        const rb = Vb.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          fb = Lb.morphTargetManager;
        if (fb?.isUsingTextureForTargets) return;
        const mb = fb && fb.supportsPositions && Hb,
          Ab = fb && fb.supportsNormals && Qb.NORMAL,
          Fb = fb && fb.supportsTangents && Qb.TANGENT,
          wb = fb && fb.supportsUVs && Qb.UV1,
          Xb = fb && fb.supportsUV2s && Qb.UV2,
          Gb = fb && fb.supportsColors && Qb.VERTEXCOLOR;
        for (let Qb = 0; Qb < Sb; Qb++) mb && bb.push("position" + Qb), Ab && bb.push("normal" + Qb), Fb && bb.push("tangent" + Qb), wb && bb.push("uv_" + Qb), Xb && bb.push("uv2_" + Qb), Gb && bb.push("color" + Qb), bb.length > rb && Yb.d.Error("Cannot add more vertex attributes for mesh " + Lb.name)
      }
    }

    function Gb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      bb.push("world0"), bb.push("world1"), bb.push("world2"), bb.push("world3"), Lb && (bb.push("previousWorld0"), bb.push("previousWorld1"), bb.push("previousWorld2"), bb.push("previousWorld3"))
    }

    function Tb(bb, Lb) {
      const Qb = bb.morphTargetManager;
      bb && Qb && Lb.setFloatArray("morphTargetInfluences", Qb.influences)
    }

    function kb(bb, Lb) {
      Lb.bindToEffect(bb, "Scene")
    }

    function ib(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        mb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ab = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Fb = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        wb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (bb.texturesEnabled && Vb && rb.c.ReflectionTextureEnabled) {
        if (Qb.OYb("reflectionMatrix", Vb.getReflectionTextureMatrix()), Qb.updateFloat2("vReflectionInfos", Vb.level * bb.iblIntensity, wb), fb && Vb.boundingBoxSize) {
          const bb = Vb;
          Qb.updateVector3("vReflectionPosition", bb.boundingBoxPosition), Qb.updateVector3("vReflectionSize", bb.boundingBoxSize)
        }
        if (Hb) {
          const bb = Vb.getSize().width;
          Qb.updateFloat2("vReflectionFilteringInfo", bb, Math.log2(bb))
        }
        if (Ab && !Lb.USEIRRADIANCEMAP) {
          const bb = Vb.sphericalPolynomial;
          if (Lb.USESPHERICALFROMREFLECTIONMAP && bb)
            if (Lb.SPHERICAL_HARMONICS) {
              const Lb = bb.preScaledHarmonics;
              Qb.updateVector3("vSphericalL00", Lb.l00), Qb.updateVector3("vSphericalL1_1", Lb.l1_1), Qb.updateVector3("vSphericalL10", Lb.l10), Qb.updateVector3("vSphericalL11", Lb.l11), Qb.updateVector3("vSphericalL2_2", Lb.l2_2), Qb.updateVector3("vSphericalL2_1", Lb.l2_1), Qb.updateVector3("vSphericalL20", Lb.l20), Qb.updateVector3("vSphericalL21", Lb.l21), Qb.updateVector3("vSphericalL22", Lb.l22)
            } else Qb.updateFloat3("vSphericalX", bb.x.x, bb.x.y, bb.x.z), Qb.updateFloat3("vSphericalY", bb.y.x, bb.y.y, bb.y.z), Qb.updateFloat3("vSphericalZ", bb.z.x, bb.z.y, bb.z.z), Qb.updateFloat3("vSphericalXX_ZZ", bb.xx.x - bb.zz.x, bb.xx.y - bb.zz.y, bb.xx.z - bb.zz.z), Qb.updateFloat3("vSphericalYY_ZZ", bb.yy.x - bb.zz.x, bb.yy.y - bb.zz.y, bb.yy.z - bb.zz.z), Qb.updateFloat3("vSphericalZZ", bb.zz.x, bb.zz.y, bb.zz.z), Qb.updateFloat3("vSphericalXY", bb.xy.x, bb.xy.y, bb.xy.z), Qb.updateFloat3("vSphericalYZ", bb.yz.x, bb.yz.y, bb.yz.z), Qb.updateFloat3("vSphericalZX", bb.zx.x, bb.zx.y, bb.zx.z)
        } else mb && Lb.USEIRRADIANCEMAP && Lb.USE_IRRADIANCE_DOMINANT_DIRECTION && Vb.irradianceTexture && Qb.updateVector3("vReflectionDominantDirection", Vb.irradianceTexture._dominantDirection);
        Sb && Qb.updateFloat3("vReflectionMicrosurfaceInfos", Vb.getSize().width, Vb.lodGenerationScale, Vb.lodGenerationOffset)
      }
      Fb && Qb.updateColor3("vReflectionColor", Yb)
    }

    function ab(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Yb && rb.c.ReflectionTextureEnabled) {
        Lb.LODBASEDMICROSFURACE ? Qb.setTexture("reflectionSampler", Yb) : (Qb.setTexture("reflectionSampler", Yb._lodTextureMid || Yb), Qb.setTexture("reflectionSamplerLow", Yb._lodTextureLow || Yb), Qb.setTexture("reflectionSamplerHigh", Yb._lodTextureHigh || Yb)), Lb.USEIRRADIANCEMAP && Qb.setTexture("irradianceSampler", Yb.irradianceTexture);
        const Hb = bb.iblCdfGenerator;
        Vb && Hb && Qb.setTexture("icdfSampler", Hb.getIcdfTexture())
      }
    }

    function lb(bb, Lb, Qb) {
      Lb._needUVs = !0, Lb[Qb] = !0, bb.optimizeUVAllocation && bb.getTextureMatrix().isIdentityAs3x2() ? (Lb[Qb + "DIRECTUV"] = bb.coordinatesIndex + 1, Lb["MAINUV" + (bb.coordinatesIndex + 1)] = !0) : Lb[Qb + "DIRECTUV"] = 0
    }

    function Nb(bb, Lb, Qb) {
      const Yb = bb.getTextureMatrix();
      Lb.OYb(Qb + "Matrix", Yb)
    }

    function sb(bb, Lb, Qb) {
      Qb.BAKED_VERTEX_ANIMATION_TEXTURE && Qb.INSTANCES && bb.push("bakedVertexAnimationSettingsInstanced")
    }

    function xb(bb, Lb, Qb) {
      var Yb;
      if (Lb && bb && (bb.computeBonesUsingShaders && Lb._bonesComputationForcedToCPU && (bb.computeBonesUsingShaders = !1), bb.useBones && bb.computeBonesUsingShaders && bb.skeleton)) {
        const Vb = bb.skeleton;
        if (Vb.isUsingTextureForMatrices && Lb.getUniformIndex("boneTextureInfo") > -1) {
          const Qb = Vb.getTransformMatrixTexture(bb);
          Lb.setTexture("boneSampler", Qb), Lb.setFloat2("boneTextureInfo", Vb._textureWidth, Vb._textureHeight)
        } else {
          const Hb = Vb.getTransformMatrices(bb);
          Hb && (Lb.setMatrices("mBones", Hb), Qb && bb.N_().prePassRenderer && bb.N_().prePassRenderer.getIndex(2) && (Qb.previousBones[bb.uniqueId] || (Qb.previousBones[bb.uniqueId] = Hb.slice()), Lb.setMatrices("mPreviousBones", Qb.previousBones[bb.uniqueId]), Yb = Hb, Qb.previousBones[bb.uniqueId].set(Yb)))
        }
      }
    }

    function zb(bb, Lb, Qb, Yb, Vb) {
      let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      bb._bindLight(Lb, Qb, Yb, Vb, Hb)
    }
    const Pb = 4,
      gb = new WeakMap;

    function Jb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Hb = Math.min(Lb.lightSources.length, Vb);
      for (let Sb = 0; Sb < Hb; Sb++) {
        zb(Lb.lightSources[Sb], Sb, bb, Qb, "boolean" === typeof Yb ? Yb : Yb.SPECULARTERM, Lb.receiveShadows)
      }
    }

    function eb(bb, Lb, Qb, Yb) {
      Qb.NUM_BONE_INFLUENCERS > 0 && (Yb.addCPUSkinningFallback(0, Lb), bb.push("matricesIndices"), bb.push("matricesWeights"), Qb.NUM_BONE_INFLUENCERS > 4 && (bb.push("matricesIndicesExtra"), bb.push("matricesWeightsExtra")))
    }

    function Kb(bb, Lb) {
      (Lb.INSTANCES || Lb.THIN_INSTANCES) && Gb(bb, !!Lb.PREPASS_VELOCITY), Lb.INSTANCESCOLOR && bb.push("instanceColor")
    }

    function pb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vb = 0;
      for (let Hb = 0; Hb < Qb && bb["LIGHT" + Hb]; Hb++) Hb > 0 && (Vb = Yb + Hb, Lb.addFallback(Vb, "LIGHT" + Hb)), bb.SHADOWS || (bb["SHADOW" + Hb] && Lb.addFallback(Yb, "SHADOW" + Hb), bb["SHADOWPCF" + Hb] && Lb.addFallback(Yb, "SHADOWPCF" + Hb), bb["SHADOWPCSS" + Hb] && Lb.addFallback(Yb, "SHADOWPCSS" + Hb), bb["SHADOWPOISSON" + Hb] && Lb.addFallback(Yb, "SHADOWPOISSON" + Hb), bb["SHADOWESM" + Hb] && Lb.addFallback(Yb, "SHADOWESM" + Hb), bb["SHADOWCLOSEESM" + Hb] && Lb.addFallback(Yb, "SHADOWCLOSEESM" + Hb));
      return Vb
    }

    function Mb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        mb = arguments.length > 9 ? arguments[9] : void 0,
        Ab = arguments.length > 10 ? arguments[10] : void 0;
      if (Sb._areMiscDirty) {
        Sb.LOGARITHMICDEPTH = Qb, Sb.POINTSIZE = Yb, Sb.FOG = Vb && function(bb, Lb) {
          return Lb.fogEnabled && bb.applyFog && 0 !== Lb.fogMode
        }(bb, Lb), Sb.NONUNIFORMSCALING = bb.nonUniformScaling, Sb.ALPHATEST = Hb, Sb.DECAL_AFTER_DETAIL = rb, Sb.USE_VERTEX_PULLING = fb, Sb.RIGHT_HANDED = Lb.useRightHandedSystem;
        const Fb = fb ? mb?.geometry?.getIndexBuffer() : null,
          wb = !!mb && mb.isUnIndexed;
        Sb.VERTEX_PULLING_USE_INDEX_BUFFER = !!Fb && !wb, Sb.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Fb || wb) && Fb.is32Bits, Sb.VERTEXOUTPUT_INVARIANT = !!Ab
      }
    }

    function ob(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!bb.lightsEnabled || Yb) return !0;
      const Vb = Lb.lightSources,
        Hb = Math.min(Vb.length, Qb);
      for (let Sb = 0; Sb < Hb; Sb++)
        if (!Vb[Sb].areLightTexturesReady()) return !1;
      return !0
    }

    function jb(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!Qb._areLightsDirty) return Qb._needNormals;
      const rb = Hb;
      Hb = function(bb, Lb) {
        const Qb = bb.MG().getCaps().maxUniformBuffersPerShaderStage;
        if (null == Qb) return Lb;
        const Yb = Math.max(Qb - Pb, 1);
        return Math.min(Lb, Yb)
      }(bb, Hb);
      let fb = 0;
      const mb = {
        needNormals: Qb._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (bb.lightsEnabled && !Sb) {
        Lb.lightSources.length > Hb && Hb < rb && function(bb, Lb, Qb, Vb) {
          let Hb = gb.get(bb);
          Hb || (Hb = new Set, gb.set(bb, Hb)), Hb.has(Vb) || (Hb.add(Vb), Yb.d.Warn(`maxSimultaneousLights is ${Lb} but this engine supports at most ${Qb} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Vb} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Vb+Pb} uniform buffers, over the device limit of ${bb.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${Qb}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${Qb} or less to silence this warning.`))
        }(bb.MG(), rb, Hb, Math.min(Lb.lightSources.length, rb));
        for (const Yb of Lb.lightSources)
          if (Eb(bb, Lb, Yb, fb, Qb, Vb, mb), fb++, fb === Hb) break
      }
      Qb.SPECULARTERM = mb.specularEnabled, Qb.SHADOWS = mb.shadowEnabled;
      const Ab = Math.max(Hb, Qb.MAXLIGHTCOUNT || 0);
      for (let Yb = fb; Yb < Ab; Yb++) void 0 !== Qb["LIGHT" + Yb] && (Qb["LIGHT" + Yb] = !1, Qb["HEMILIGHT" + Yb] = !1, Qb["POINTLIGHT" + Yb] = !1, Qb["DIRLIGHT" + Yb] = !1, Qb["SPOTLIGHT" + Yb] = !1, Qb["AREALIGHT" + Yb] = !1, Qb["CLUSTLIGHT" + Yb] = !1, Qb["SHADOW" + Yb] = !1, Qb["SHADOWCSM" + Yb] = !1, Qb["SHADOWCSMDEBUG" + Yb] = !1, Qb["SHADOWCSMNUM_CASCADES" + Yb] = !1, Qb["SHADOWCSMUSESHADOWMAXZ" + Yb] = !1, Qb["SHADOWCSMNOBLEND" + Yb] = !1, Qb["SHADOWCSM_RIGHTHANDED" + Yb] = !1, Qb["SHADOWPCF" + Yb] = !1, Qb["SHADOWPCSS" + Yb] = !1, Qb["SHADOWPOISSON" + Yb] = !1, Qb["SHADOWESM" + Yb] = !1, Qb["SHADOWCLOSEESM" + Yb] = !1, Qb["SHADOWCUBE" + Yb] = !1, Qb["SHADOWLOWQUALITY" + Yb] = !1, Qb["SHADOWMEDIUMQUALITY" + Yb] = !1);
      Qb.LIGHTCOUNT = fb, Qb.MAXLIGHTCOUNT = Hb;
      const Fb = bb.MG().getCaps();
      return void 0 === Qb.SHADOWFLOAT && (mb.needRebuild = !0), Qb.SHADOWFLOAT = mb.shadowEnabled && (Fb.textureFloatRender && Fb.textureFloatLinearFiltering || Fb.textureHalfFloatRender && Fb.textureHalfFloatLinearFiltering), Qb.LIGHTMAPEXCLUDED = mb.lightmapMode, mb.needRebuild && Qb.rebuild(), mb.needNormals
    }

    function Ib(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Lb && rb.c.ReflectionTextureEnabled) {
        if (!Lb.isReadyOrNotBlocking()) return !1;
        Qb._needNormals = !0, Qb.REFLECTION = !0, Qb.GAMMAREFLECTION = Lb.gammaSpace, Qb.RGBDREFLECTION = Lb.isRGBD, Qb.LODINREFLECTIONALPHA = Lb.lodLevelInAlpha, Qb.LINEARSPECULARREFLECTION = Lb.linearSpecularLOD, Qb.USEIRRADIANCEMAP = !1, Qb.LODBASEDMICROSFURACE = bb.MG().getCaps().textureLOD;
        const Sb = bb.MG();
        switch (Yb && Vb > 0 ? (Qb.NUM_SAMPLES = "" + Vb, Sb._features.needTypeSuffixInShaderConstants && (Qb.NUM_SAMPLES = Qb.NUM_SAMPLES + "u"), Qb.REALTIME_FILTERING = !0, bb.iblCdfGenerator && (Qb.IBL_CDF_FILTERING = !0)) : Qb.REALTIME_FILTERING = !1, Qb.INVERTCUBICMAP = 6 === Lb.coordinatesMode, Qb.REFLECTIONMAP_3D = Lb.isCube, Qb.REFLECTIONMAP_OPPOSITEZ = Qb.REFLECTIONMAP_3D && bb.useRightHandedSystem ? !Lb.invertZ : Lb.invertZ, Qb.REFLECTIONMAP_CUBIC = !1, Qb.REFLECTIONMAP_EXPLICIT = !1, Qb.REFLECTIONMAP_PLANAR = !1, Qb.REFLECTIONMAP_PROJECTION = !1, Qb.REFLECTIONMAP_SKYBOX = !1, Qb.REFLECTIONMAP_SPHERICAL = !1, Qb.REFLECTIONMAP_EQUIRECTANGULAR = !1, Qb.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Qb.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Lb.coordinatesMode) {
          case 0:
            Qb.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            Qb.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            Qb.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            Qb.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            Qb.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            Qb.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            Qb.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            Qb.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            Qb.REFLECTIONMAP_CUBIC = !0, Qb.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Lb.boundingBoxSize
        }
        5 !== Lb.coordinatesMode && (Lb.irradianceTexture ? (Qb.USEIRRADIANCEMAP = !0, Qb.USESPHERICALFROMREFLECTIONMAP = !1, Qb.USESPHERICALINVERTEX = !1, Lb.irradianceTexture._dominantDirection ? Qb.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : Qb.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Lb.isCube && (Qb.USESPHERICALFROMREFLECTIONMAP = !0, Qb.USEIRRADIANCEMAP = !1, Qb.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Qb.USESPHERICALINVERTEX = Hb))
      } else Qb.REFLECTION = !1, Qb.REFLECTIONMAP_3D = !1, Qb.REFLECTIONMAP_SPHERICAL = !1, Qb.REFLECTIONMAP_PLANAR = !1, Qb.REFLECTIONMAP_CUBIC = !1, Qb.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, Qb.REFLECTIONMAP_PROJECTION = !1, Qb.REFLECTIONMAP_SKYBOX = !1, Qb.REFLECTIONMAP_EXPLICIT = !1, Qb.REFLECTIONMAP_EQUIRECTANGULAR = !1, Qb.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Qb.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Qb.INVERTCUBICMAP = !1, Qb.USESPHERICALFROMREFLECTIONMAP = !1, Qb.USEIRRADIANCEMAP = !1, Qb.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Qb.USESPHERICALINVERTEX = !1, Qb.REFLECTIONMAP_OPPOSITEZ = !1, Qb.LODINREFLECTIONALPHA = !1, Qb.GAMMAREFLECTION = !1, Qb.RGBDREFLECTION = !1, Qb.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Eb(bb, Lb, Qb, Yb, Vb, Sb, rb) {
      switch (rb.needNormals = !0, void 0 === Vb["LIGHT" + Yb] && (rb.needRebuild = !0), Vb["LIGHT" + Yb] = !0, Vb["SPOTLIGHT" + Yb] = !1, Vb["HEMILIGHT" + Yb] = !1, Vb["POINTLIGHT" + Yb] = !1, Vb["DIRLIGHT" + Yb] = !1, Vb["AREALIGHT" + Yb] = !1, Vb["CLUSTLIGHT" + Yb] = !1, Qb.prepareLightSpecificDefines(Vb, Yb), Vb["LIGHT_FALLOFF_PHYSICAL" + Yb] = !1, Vb["LIGHT_FALLOFF_GLTF" + Yb] = !1, Vb["LIGHT_FALLOFF_STANDARD" + Yb] = !1, Qb.falloffType) {
        case Hb.c.FALLOFF_GLTF:
          Vb["LIGHT_FALLOFF_GLTF" + Yb] = !0;
          break;
        case Hb.c.FALLOFF_PHYSICAL:
          Vb["LIGHT_FALLOFF_PHYSICAL" + Yb] = !0;
          break;
        case Hb.c.FALLOFF_STANDARD:
          Vb["LIGHT_FALLOFF_STANDARD" + Yb] = !0
      }
      if (Sb && !Qb.specular.equalsFloats(0, 0, 0) && (rb.specularEnabled = !0), Vb["SHADOW" + Yb] = !1, Vb["SHADOWCSM" + Yb] = !1, Vb["SHADOWCSMDEBUG" + Yb] = !1, Vb["SHADOWCSMNUM_CASCADES" + Yb] = !1, Vb["SHADOWCSMUSESHADOWMAXZ" + Yb] = !1, Vb["SHADOWCSMNOBLEND" + Yb] = !1, Vb["SHADOWCSM_RIGHTHANDED" + Yb] = !1, Vb["SHADOWPCF" + Yb] = !1, Vb["SHADOWPCSS" + Yb] = !1, Vb["SHADOWPOISSON" + Yb] = !1, Vb["SHADOWESM" + Yb] = !1, Vb["SHADOWCLOSEESM" + Yb] = !1, Vb["SHADOWCUBE" + Yb] = !1, Vb["SHADOWLOWQUALITY" + Yb] = !1, Vb["SHADOWMEDIUMQUALITY" + Yb] = !1, Lb && Lb.receiveShadows && bb.shadowsEnabled && Qb.shadowEnabled) {
        const Lb = Qb.getShadowGenerator(bb.activeCamera) ?? Qb.getShadowGenerator();
        if (Lb) {
          const bb = Lb.getShadowMap();
          bb && bb.renderList && bb.renderList.length > 0 && (rb.shadowEnabled = !0, Lb.prepareDefines(Vb, Yb))
        }
      }
      Qb.lightmapMode != Hb.c.LIGHTMAP_DEFAULT ? (rb.lightmapMode = !0, Vb["LIGHTMAPEXCLUDED" + Yb] = !0, Vb["LIGHTMAPNOSPECULAR" + Yb] = Qb.lightmapMode == Hb.c.LIGHTMAP_SHADOWSONLY) : (Vb["LIGHTMAPEXCLUDED" + Yb] = !1, Vb["LIGHTMAPNOSPECULAR" + Yb] = !1)
    }

    function Ob(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fb = function(bb, Lb) {
          let Qb = !1;
          if (bb.activeCamera) {
            const Yb = Lb.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Vb = Lb.CAMERA_PERSPECTIVE ? 1 : 0,
              Hb = 1 === bb.activeCamera.mode ? 1 : 0,
              Sb = 0 === bb.activeCamera.mode ? 1 : 0;
            (Yb ^ Hb || Vb ^ Sb) && (Lb.CAMERA_ORTHOGRAPHIC = 1 === Hb, Lb.CAMERA_PERSPECTIVE = 1 === Sb, Qb = !0)
          }
          return Qb
        }(bb, Yb);
      !1 !== Hb && (fb = (0, Sb.f)(Qb, bb, Yb)), Yb.DEPTHPREPASS !== !Lb.getColorWrite() && (Yb.DEPTHPREPASS = !Yb.DEPTHPREPASS, fb = !0), Yb.INSTANCES !== Vb && (Yb.INSTANCES = Vb, fb = !0), Yb.THIN_INSTANCES !== rb && (Yb.THIN_INSTANCES = rb, fb = !0), fb && Yb.markAsUnprocessed()
    }
    const Bb = 40,
      hb = 64,
      tb = new WeakMap,
      Cb = new WeakSet;

    function qb(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Lb._areAttributesDirty && Lb._needNormals === Lb._normals && Lb._needUVs === Lb._uvs) return !1;
      Lb._normals = Lb._needNormals, Lb._uvs = Lb._needUVs, Lb.NORMAL = Lb._needNormals && bb.isVerticesDataPresent("normal"), Lb._needNormals && bb.isVerticesDataPresent("tangent") && (Lb.TANGENT = !0);
      for (let Yb = 1; Yb <= 6; ++Yb) Lb["UV" + Yb] = !!Lb._needUVs && bb.isVerticesDataPresent(`uv${1===Yb?"":Yb}`);
      if (Qb) {
        const Qb = bb.useVertexColors && bb.isVerticesDataPresent("color");
        Lb.VERTEXCOLOR = Qb, Lb.VERTEXALPHA = bb.hasVertexAlpha && Qb && Sb
      }
      return bb.isVerticesDataPresent("instanceColor") && (bb.SFb || bb.hasThinInstances) && (Lb.INSTANCESCOLOR = !0), Vb && function(bb, Lb) {
        if (bb.useBones && bb.computeBonesUsingShaders && bb.skeleton) {
          Lb.NUM_BONE_INFLUENCERS = bb.numBoneInfluencers;
          const Qb = void 0 !== Lb.BONETEXTURE;
          if (bb.skeleton.isUsingTextureForMatrices && Qb) Lb.BONETEXTURE = !0;
          else {
            Lb.BonesPerMesh = bb.skeleton.bones.length + 1, Lb.BONETEXTURE = !Qb && void 0;
            const Vb = bb.N_(),
              Hb = Vb.prePassRenderer;
            if (Hb && Hb.enabled) {
              const Qb = -1 === Hb.excludedSkinnedMesh.indexOf(bb);
              Lb.BONES_VELOCITY_ENABLED = Qb
            }
            const Sb = !0 === Lb.MULTIVIEW,
              rb = 2 * Lb.BonesPerMesh + (Sb ? 1 : 0);
            if (tb.get(bb.skeleton) !== rb) {
              tb.set(bb.skeleton, rb);
              const Qb = Vb.MG().getCaps().maxVertexUniformVectors;
              if (Qb && !Cb.has(bb.skeleton)) {
                const Vb = 4 * Lb.BonesPerMesh,
                  Hb = Sb ? hb : Bb,
                  rb = Math.max(Qb - Hb, 0);
                (Vb > rb || Sb && 3 * Vb > Qb) && (Cb.add(bb.skeleton), Yb.d.Warn(`Skeleton "${bb.skeleton.name}": ${bb.skeleton.bones.length} bones stored as vertex uniforms use ${Vb} of ~${rb} usable uniform vectors${Sb?" (multiview)":""} on a device reporting ${Qb}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Lb.NUM_BONE_INFLUENCERS = 0, Lb.BonesPerMesh = 0, void 0 !== Lb.BONETEXTURE && (Lb.BONETEXTURE = !1)
      }(bb, Lb), Hb && function(bb, Lb) {
        const Qb = bb.morphTargetManager;
        Qb ? (Lb.MORPHTARGETS_UV = Qb.supportsUVs && Lb.UV1, Lb.MORPHTARGETS_UV2 = Qb.supportsUV2s && Lb.UV2, Lb.MORPHTARGETS_TANGENT = Qb.supportsTangents && Lb.TANGENT, Lb.MORPHTARGETS_NORMAL = Qb.supportsNormals && Lb.NORMAL, Lb.MORPHTARGETS_POSITION = Qb.supportsPositions, Lb.MORPHTARGETS_COLOR = Qb.supportsColors, Lb.MORPHTARGETTEXTURE_HASUVS = Qb.hasUVs, Lb.MORPHTARGETTEXTURE_HASUV2S = Qb.hasUV2s, Lb.MORPHTARGETTEXTURE_HASTANGENTS = Qb.hasTangents, Lb.MORPHTARGETTEXTURE_HASNORMALS = Qb.hasNormals, Lb.MORPHTARGETTEXTURE_HASPOSITIONS = Qb.hasPositions, Lb.MORPHTARGETTEXTURE_HASCOLORS = Qb.hasColors, Lb.NUM_MORPH_INFLUENCERS = Qb.numMaxInfluencers || Qb.numInfluencers, Lb.MORPHTARGETS = Lb.NUM_MORPH_INFLUENCERS > 0, Lb.MORPHTARGETS_TEXTURE = Qb.isUsingTextureForTargets) : (Lb.MORPHTARGETS_UV = !1, Lb.MORPHTARGETS_UV2 = !1, Lb.MORPHTARGETS_TANGENT = !1, Lb.MORPHTARGETS_NORMAL = !1, Lb.MORPHTARGETS_POSITION = !1, Lb.MORPHTARGETS_COLOR = !1, Lb.MORPHTARGETTEXTURE_HASUVS = !1, Lb.MORPHTARGETTEXTURE_HASUV2S = !1, Lb.MORPHTARGETTEXTURE_HASTANGENTS = !1, Lb.MORPHTARGETTEXTURE_HASNORMALS = !1, Lb.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Lb.MORPHTARGETTEXTURE_HAS_COLORS = !1, Lb.MORPHTARGETS = !1, Lb.NUM_MORPH_INFLUENCERS = 0)
      }(bb, Lb), rb && function(bb, Lb) {
        const Qb = bb.bakedVertexAnimationManager;
        Lb.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Qb || !Qb.isEnabled)
      }(bb, Lb), !0
    }

    function ub(bb, Lb) {
      if (bb.activeCamera) {
        const Qb = Lb.MULTIVIEW;
        Lb.MULTIVIEW = null !== bb.activeCamera.outputRenderTarget && bb.activeCamera.outputRenderTarget.getViewCount() > 1, Lb.MULTIVIEW != Qb && Lb.markAsUnprocessed()
      }
    }

    function cb(bb, Lb, Qb) {
      const Yb = Lb.ORDER_INDEPENDENT_TRANSPARENCY,
        Vb = Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Lb.ORDER_INDEPENDENT_TRANSPARENCY = bb.useOrderIndependentTransparency && Qb, Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !bb.MG().getCaps().textureFloatLinearFiltering, Yb === Lb.ORDER_INDEPENDENT_TRANSPARENCY && Vb === Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Lb.markAsUnprocessed()
    }

    function yb(bb, Lb, Qb) {
      const Yb = Lb.PREPASS;
      if (!Lb._arePrePassDirty) return;
      const Vb = [{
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
      if (bb.prePassRenderer && bb.prePassRenderer.enabled && Qb) {
        Lb.PREPASS = !0, Lb.SCENE_MRT_COUNT = bb.prePassRenderer.mrtCount, Lb.PREPASS_NORMAL_WORLDSPACE = bb.prePassRenderer.generateNormalsInWorldSpace, Lb.PREPASS_COLOR = !0, Lb.PREPASS_COLOR_INDEX = 0;
        for (let Qb = 0; Qb < Vb.length; Qb++) {
          const Yb = bb.prePassRenderer.getIndex(Vb[Qb].type); - 1 !== Yb ? (Lb[Vb[Qb].define] = !0, Lb[Vb[Qb].index] = Yb) : Lb[Vb[Qb].define] = !1
        }
      } else {
        Lb.PREPASS = !1;
        for (let bb = 0; bb < Vb.length; bb++) Lb[Vb[bb].define] = !1
      }
      Lb.PREPASS != Yb && (Lb.markAsUnprocessed(), Lb.markAsImageProcessingDirty())
    }

    function Wb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Vb && Vb.push("Light" + bb), Hb || (Lb.push("vLightData" + bb, "vLightDiffuse" + bb, "vLightSpecular" + bb, "vLightDirection" + bb, "vLightWidth" + bb, "vLightHeight" + bb, "vLightFalloff" + bb, "vLightGround" + bb, "vSliceData" + bb, "vSliceRanges" + bb, "lightMatrix" + bb, "shadowsInfo" + bb, "depthValues" + bb), Qb.push("shadowTexture" + bb), Qb.push("depthTexture" + bb), Lb.push("viewFrustumZ" + bb, "cascadeBlendFactor" + bb, "lightSizeUVCorrection" + bb, "depthCorrection" + bb, "penumbraDarkness" + bb, "frustumLengths" + bb), Yb && (Qb.push("projectionLightTexture" + bb), Lb.push("textureProjectionMatrix" + bb)), Sb && Qb.push("iesLightTexture" + bb), fb && Qb.push("rectAreaLightEmissionTexture" + bb), rb && (Qb.push("lightDataTexture" + bb), mb || Qb.push("tileMaskTexture" + bb)))
    }

    function Db(bb, Lb, Qb) {
      const Yb = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      Qb && Yb.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), bb.push(...Yb);
      Lb.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Ub(bb, Lb, Qb) {
      let Yb, Vb, Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Sb = null;
      if (bb.uniformsNames) {
        const rb = bb;
        Yb = rb.uniformsNames, Vb = rb.uniformBuffersNames, Lb = rb.samplers, Qb = rb.defines, Hb = rb.maxSimultaneousLights || 0, Sb = rb.shaderLanguage ?? null
      } else Yb = bb, Lb || (Lb = []);
      for (let rb = 0; rb < Hb && Qb["LIGHT" + rb]; rb++) Wb(rb, Yb, Lb, Qb["PROJECTEDLIGHTTEXTURE" + rb], Vb, !1, Qb["IESLIGHTTEXTURE" + rb], Qb["CLUSTLIGHT" + rb], Qb["RECTAREALIGHTEMISSIONTEXTURE" + rb], 1 === Sb);
      Qb.NUM_MORPH_INFLUENCERS && (Yb.push("morphTargetInfluences"), Yb.push("morphTargetCount")), Qb.BAKED_VERTEX_ANIMATION_TEXTURE && (Yb.push("bakedVertexAnimationSettings"), Yb.push("bakedVertexAnimationTextureSizeInverted"), Yb.push("bakedVertexAnimationTime"), Lb.push("bakedVertexAnimationTexture"))
    }

    function Zb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      bb.addUniform("vReflectionInfos", 2), bb.addUniform("reflectionMatrix", 16), Lb && bb.addUniform("vReflectionMicrosurfaceInfos", 3), Qb && (bb.addUniform("vReflectionPosition", 3), bb.addUniform("vReflectionSize", 3)), Yb && (bb.addUniform("vReflectionFilteringInfo", 2), bb.addUniform("vReflectionDominantDirection", 3)), Hb && bb.addUniform("vReflectionColor", 3), Vb && (bb.addUniform("vSphericalL00", 3), bb.addUniform("vSphericalL1_1", 3), bb.addUniform("vSphericalL10", 3), bb.addUniform("vSphericalL11", 3), bb.addUniform("vSphericalL2_2", 3), bb.addUniform("vSphericalL2_1", 3), bb.addUniform("vSphericalL20", 3), bb.addUniform("vSphericalL21", 3), bb.addUniform("vSphericalL22", 3), bb.addUniform("vSphericalX", 3), bb.addUniform("vSphericalY", 3), bb.addUniform("vSphericalZ", 3), bb.addUniform("vSphericalXX_ZZ", 3), bb.addUniform("vSphericalYY_ZZ", 3), bb.addUniform("vSphericalZZ", 3), bb.addUniform("vSphericalXY", 3), bb.addUniform("vSphericalYZ", 3), bb.addUniform("vSphericalZX", 3))
    }
  },
  44542: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(40628),
      Vb = Qb(44475);
    class Hb extends Vb.c {
      constructor(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(bb, Lb, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Yb.c, this._storeEffectOnSubMeshes = Qb
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(bb, Lb) {
        return !!bb && (!this._storeEffectOnSubMeshes || (!bb.bC || 0 === bb.bC.length || this.isReadyForSubMesh(bb, bb.bC[0], Lb)))
      }
      _isReadyForSubMesh(bb) {
        const Lb = bb.materialDefines;
        return !(this.checkReadyOnEveryCall || !bb.effect || !Lb || Lb._renderId !== this.N_().getRenderId())
      }
      bindOnlyWorldMatrix(bb) {
        this._activeEffect.setMatrix("world", bb)
      }
      bindOnlyNormalMatrix(bb) {
        this._activeEffect.setMatrix("normalMatrix", bb)
      }
      bind(bb, Lb) {
        Lb && this.bindForSubMesh(bb, Lb, Lb.bC[0])
      }
      _afterBind(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(bb, Lb, Qb), this.N_()._cachedEffect = Lb, Qb ? Qb._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return Qb._drawWrapper._forceRebindOnNextCall || bb.isCachedMaterialInvalid(this, Lb, Yb)
      }
      dispose(bb, Lb, Qb) {
        this._activeEffect = void 0, super.dispose(bb, Lb, Qb)
      }
    }
  },
  44563: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => Vb
    });
    const Yb = new WeakMap;

    function Vb(bb) {
      const Lb = bb.getVertexBuffers();
      if (!Lb) return null;
      let Qb = Yb.get(bb);
      if (Qb) {
        let bb = !1;
        for (const Yb in Lb)
          if (!Qb.has(Yb)) {
            bb = !0;
            break
          } if (!bb) return Qb
      } else Qb = new Map, Yb.set(bb, Qb);
      for (const Yb in Lb) {
        const bb = Lb[Yb];
        if (bb) {
          const Lb = bb.byteOffset,
            Vb = bb.byteStride,
            Hb = bb.type,
            Sb = bb.normalized;
          Qb.set(Yb, {
            offset: Lb,
            stride: Vb,
            type: Hb,
            normalized: Sb
          })
        }
      }
      return Qb
    }

    function Hb(bb, Lb) {
      Lb.forEach(((Lb, Qb) => {
        const Yb = `vp_${Qb}_info`;
        bb.setFloat4(Yb, Lb.offset, Lb.stride, Lb.type, Lb.normalized ? 1 : 0)
      }))
    }
  },
  44508: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      g: () => fb
    });
    var Yb = Qb(44185),
      Vb = Qb(40628),
      Hb = Qb(44189);
    let Sb = (() => {
      var bb;
      let Lb, Qb, Vb = [];
      return bb = class {
        static extractMinAndMaxIndexed(bb, Lb, Qb, Yb, Vb, Hb) {
          for (let Sb = Qb; Sb < Qb + Yb; Sb++) {
            const Qb = 3 * Lb[Sb],
              Yb = bb[Qb],
              rb = bb[Qb + 1],
              fb = bb[Qb + 2];
            Vb.minimizeInPlaceFromFloats(Yb, rb, fb), Hb.maximizeInPlaceFromFloats(Yb, rb, fb)
          }
        }
        static extractMinAndMax(bb, Lb, Qb, Yb, Vb, Hb) {
          for (let Sb = Lb, rb = Lb * Yb; Sb < Lb + Qb; Sb++, rb += Yb) {
            const Lb = bb[rb],
              Qb = bb[rb + 1],
              Yb = bb[rb + 2];
            Vb.minimizeInPlaceFromFloats(Lb, Qb, Yb), Hb.maximizeInPlaceFromFloats(Lb, Qb, Yb)
          }
        }
      }, (() => {
        const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [Hb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], Qb = [Hb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Yb.i)(bb, null, Lb, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: bb => "extractMinAndMaxIndexed" in bb,
            get: bb => bb.extractMinAndMaxIndexed
          },
          metadata: Sb
        }, null, Vb), (0, Yb.i)(bb, null, Qb, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: bb => "extractMinAndMax" in bb,
            get: bb => bb.extractMinAndMax
          },
          metadata: Sb
        }, null, Vb), Sb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sb
        }), (0, Yb.l)(bb, Vb)
      })(), bb
    })();

    function rb(bb, Lb, Qb, Yb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const rb = new Vb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        fb = new Vb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Sb.extractMinAndMaxIndexed(bb, Lb, Qb, Yb, rb, fb), Hb && (rb.x -= rb.x * Hb.x + Hb.y, rb.y -= rb.y * Hb.x + Hb.y, rb.z -= rb.z * Hb.x + Hb.y, fb.x += fb.x * Hb.x + Hb.y, fb.y += fb.y * Hb.x + Hb.y, fb.z += fb.z * Hb.x + Hb.y), {
        minimum: rb,
        maximum: fb
      }
    }

    function fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Hb = arguments.length > 4 ? arguments[4] : void 0;
      const rb = new Vb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        fb = new Vb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Hb || (Hb = 3), Sb.extractMinAndMax(bb, Lb, Qb, Hb, rb, fb), Yb && (rb.x -= rb.x * Yb.x + Yb.y, rb.y -= rb.y * Yb.x + Yb.y, rb.z -= rb.z * Yb.x + Yb.y, fb.x += fb.x * Yb.x + Yb.y, fb.y += fb.y * Yb.x + Yb.y, fb.z += fb.z * Yb.x + Yb.y), {
        minimum: rb,
        maximum: fb
      }
    }
  },
  44484: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab
    });
    var Yb, Vb = Qb(44337),
      Hb = Qb(44487),
      Sb = Qb(44495),
      rb = Qb(44508),
      fb = Qb(44517),
      mb = Qb(44066);
    class Ab {
      get materialDefines() {
        const bb = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof bb ? null : bb
      }
      set materialDefines(bb) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = bb
      }
      _getDrawWrapper(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bb = bb ?? this._engine.currentRenderPassId;
        let Qb = this._drawWrappers[bb];
        return !Qb && Lb && (this._drawWrappers[bb] = Qb = new fb.e(this._mesh.N_().MG())), Qb
      }
      _removeDrawWrapper(bb) {
        let Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[bb]?.dispose(Lb), this._drawWrappers[bb] = void 0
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
      _setMainDrawWrapperOverride(bb) {
        this._mainDrawWrapperOverride = bb
      }
      setEffect(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Vb = this._drawWrapper;
        Vb.setEffect(bb, Lb, Yb), void 0 !== Qb && (Vb.materialContext = Qb), bb || (Vb.defines = null, Vb.materialContext = void 0)
      }
      resetDrawCache(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== bb) return void this._removeDrawWrapper(bb, !0, Lb);
          for (const bb of this._drawWrappers) bb?.dispose(Lb)
        }
        this._drawWrappers = []
      }
      static AddToMesh(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        return new Ab(bb, Lb, Qb, Yb, Vb, Hb, Sb, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = bb, this.verticesStart = Lb, this.verticesCount = Qb, this.indexStart = Yb, this.indexCount = Vb, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Hb, this._renderingMesh = Sb || Hb, fb && Hb.bC.push(this), this._engine = this._mesh.N_().MG(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Hb.bC.length - 1, rb && (this.refreshBoundingInfo(), Hb.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      W9() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.W9() : this._boundingInfo
      }
      setBoundingInfo(bb) {
        return this._boundingInfo = bb, this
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
        const bb = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return bb || this._renderingMesh
      }
      OG() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Lb = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Lb) return bb && this._mesh.N_()._hasDefaultMaterial ? this._mesh.N_().defaultMaterial : null;
        if (this._isMultiMaterial(Lb)) {
          const bb = Lb.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== bb && (this._currentMaterial = bb, this.resetDrawCache()), bb
        }
        return Lb
      }
      _isMultiMaterial(bb) {
        return void 0 !== bb.getSubMaterial
      }
      refreshBoundingInfo() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (bb || (bb = this._renderingMesh.getVerticesData(Vb.j.PositionKind)), !bb) return this._boundingInfo = this._mesh.W9(), this;
        const Lb = this._renderingMesh.trb();
        let Qb;
        if (0 === this.indexStart && this.indexCount === Lb.length) {
          const bb = this._renderingMesh.W9();
          Qb = {
            minimum: bb.minimum.clone(),
            maximum: bb.maximum.clone()
          }
        } else Qb = (0, rb.c)(bb, Lb, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(Qb.minimum, Qb.maximum) : this._boundingInfo = new Sb.b(Qb.minimum, Qb.maximum), this
      }
      _checkCollision(bb) {
        return this.W9()._checkCollision(bb)
      }
      updateBoundingInfo(bb) {
        let Lb = this.W9();
        return Lb || (this.refreshBoundingInfo(), Lb = this.W9()), Lb && Lb.update(bb), this
      }
      isInFrustum(bb) {
        const Lb = this.W9();
        return !!Lb && Lb.isInFrustum(bb, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(bb) {
        const Lb = this.W9();
        return !!Lb && Lb.isCompletelyInFrustum(bb)
      }
      render(bb) {
        return this._renderingMesh.render(this, bb, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(bb, Lb) {
        if (!this._linesIndexBuffer) {
          const Qb = 6 * Math.floor(this.indexCount / 3),
            Yb = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(Qb) : new Uint16Array(Qb);
          let Vb = 0;
          if (0 === bb.length)
            for (let bb = this.indexStart; bb < this.indexStart + this.indexCount; bb += 3) Yb[Vb++] = bb, Yb[Vb++] = bb + 1, Yb[Vb++] = bb + 1, Yb[Vb++] = bb + 2, Yb[Vb++] = bb + 2, Yb[Vb++] = bb;
          else
            for (let Lb = this.indexStart; Lb < this.indexStart + this.indexCount; Lb += 3) Yb[Vb++] = bb[Lb], Yb[Vb++] = bb[Lb + 1], Yb[Vb++] = bb[Lb + 1], Yb[Vb++] = bb[Lb + 2], Yb[Vb++] = bb[Lb + 2], Yb[Vb++] = bb[Lb];
          this._linesIndexBuffer = Lb.createIndexBuffer(Yb), this._linesIndexCount = Yb.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(bb) {
        const Lb = this.W9();
        return !!Lb && bb.intersectsBox(Lb.boundingBox)
      }
      intersects(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.OG();
        if (!Hb) return null;
        let Sb = 3,
          rb = !1;
        switch (Hb.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Sb = 1, rb = !0
        }
        return 4 === Hb.fillMode ? Qb.length ? this._intersectLines(bb, Lb, Qb, this._mesh.intersectionThreshold, Yb) : this._intersectUnIndexedLines(bb, Lb, Qb, this._mesh.intersectionThreshold, Yb) : !Qb.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(bb, Lb, Qb, Yb, Vb) : this._intersectTriangles(bb, Lb, Qb, Sb, rb, Yb, Vb)
      }
      _intersectLines(bb, Lb, Qb, Yb, Vb) {
        let Sb = null;
        for (let rb = this.indexStart; rb < this.indexStart + this.indexCount; rb += 2) {
          const fb = Lb[Qb[rb]],
            mb = Lb[Qb[rb + 1]],
            Ab = bb.intersectionSegment(fb, mb, Yb);
          if (!(Ab < 0) && ((Vb || !Sb || Ab < Sb.distance) && (Sb = new Hb.b(null, null, Ab), Sb.faceId = rb / 2, Vb))) break
        }
        return Sb
      }
      _intersectUnIndexedLines(bb, Lb, Qb, Yb, Vb) {
        let Sb = null;
        for (let rb = this.verticesStart; rb < this.verticesStart + this.verticesCount; rb += 2) {
          const Qb = Lb[rb],
            fb = Lb[rb + 1],
            mb = bb.intersectionSegment(Qb, fb, Yb);
          if (!(mb < 0) && ((Vb || !Sb || mb < Sb.distance) && (Sb = new Hb.b(null, null, mb), Sb.faceId = rb / 2, Vb))) break
        }
        return Sb
      }
      _intersectTriangles(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = null,
          fb = -1;
        for (let mb = this.indexStart; mb < this.indexStart + this.indexCount - (3 - Yb); mb += Yb) {
          fb++;
          const Yb = Qb[mb],
            Ab = Qb[mb + 1],
            Fb = Qb[mb + 2];
          if (Vb && 4294967295 === Fb) {
            mb += 2;
            continue
          }
          const wb = Lb[Yb],
            Xb = Lb[Ab],
            Gb = Lb[Fb];
          if (!wb || !Xb || !Gb) continue;
          if (Sb && !Sb(wb, Xb, Gb, bb, Yb, Ab, Fb)) continue;
          const Tb = bb.intersectsTriangle(wb, Xb, Gb);
          if (Tb) {
            if (Tb.distance < 0) continue;
            if ((Hb || !rb || Tb.distance < rb.distance) && (rb = Tb, rb.faceId = fb, Hb)) break
          }
        }
        return rb
      }
      _intersectUnIndexedTriangles(bb, Lb, Qb, Yb, Vb) {
        let Hb = null;
        for (let Sb = this.verticesStart; Sb < this.verticesStart + this.verticesCount; Sb += 3) {
          const Qb = Lb[Sb],
            rb = Lb[Sb + 1],
            fb = Lb[Sb + 2];
          if (Vb && !Vb(Qb, rb, fb, bb, -1, -1, -1)) continue;
          const mb = bb.intersectsTriangle(Qb, rb, fb);
          if (mb) {
            if (mb.distance < 0) continue;
            if ((Yb || !Hb || mb.distance < Hb.distance) && (Hb = mb, Hb.faceId = Sb / 3, Yb)) break
          }
        }
        return Hb
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(bb, Lb) {
        const Qb = new Ab(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, bb, Lb, !1);
        if (!this.IsGlobal) {
          const bb = this.W9();
          if (!bb) return Qb;
          Qb._boundingInfo = new Sb.b(bb.minimum, bb.maximum)
        }
        return Qb
      }
      dispose() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.N_().MG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Lb = this._mesh.bC.indexOf(this);
        this._mesh.bC.splice(Lb, 1), this.resetDrawCache(void 0, bb)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(bb, Lb, Qb, Yb, Vb) {
        let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = Number.MAX_VALUE,
          rb = -Number.MAX_VALUE;
        const fb = (Vb || Yb).trb();
        for (let mb = Lb; mb < Lb + Qb; mb++) {
          const bb = fb[mb];
          bb < Sb && (Sb = bb), bb > rb && (rb = bb)
        }
        return new Ab(bb, Sb, rb - Sb + 1, Lb, Qb, Yb, Vb, Hb)
      }
    }(Yb = Ab.prototype).projectToRef ?? (Yb.projectToRef = (0, mb.e)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);