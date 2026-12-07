export const id = 330;
export const ids = [330];
export const modules = {
  44401: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx) {
        this.bu = xx, this.bv = px, this.distance = gx, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44408: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(40677),
      Px = gx(40666),
      Ux = gx(40670);
    class bx {
      constructor(xx, px, gx) {
        this.vectors = (0, Zx.d)(8, Px.o.Zero), this.center = Px.o.Zero(), this.centerWorld = Px.o.Zero(), this.extendSize = Px.o.Zero(), this.extendSizeWorld = Px.o.Zero(), this.directions = (0, Zx.d)(3, Px.o.Zero), this.vectorsWorld = (0, Zx.d)(8, Px.o.Zero), this.minimumWorld = Px.o.Zero(), this.maximumWorld = Px.o.Zero(), this.minimum = Px.o.Zero(), this.maximum = Px.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(xx, px, gx)
      }
      reConstruct(xx, px, gx) {
        const Zx = xx.x,
          Ux = xx.y,
          bx = xx.z,
          Fx = px.x,
          fx = px.y,
          zx = px.z,
          kx = this.vectors;
        this.minimum.Egx(Zx, Ux, bx), this.maximum.Egx(Fx, fx, zx), kx[0].Egx(Zx, Ux, bx), kx[1].Egx(Fx, fx, zx), kx[2].Egx(Fx, Ux, bx), kx[3].Egx(Zx, fx, bx), kx[4].Egx(Zx, Ux, zx), kx[5].Egx(Fx, fx, bx), kx[6].Egx(Zx, fx, zx), kx[7].Egx(Fx, Ux, zx), px.addToRef(xx, this.center).scaleInPlace(.5), px.subtractToRef(xx, this.extendSize).scaleInPlace(.5), this._worldMatrix = gx || Px.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(xx) {
        const px = bx._TmpVector3,
          gx = this.maximum.subtractToRef(this.minimum, px[0]),
          Zx = gx.length();
        gx.normalizeFromLength(Zx);
        const Px = Zx * xx,
          Ux = gx.scaleInPlace(.5 * Px),
          Fx = this.center.subtractToRef(Ux, px[1]),
          fx = this.center.addToRef(Ux, px[2]);
        return this.reConstruct(Fx, fx, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(xx) {
        const px = this.minimumWorld,
          gx = this.maximumWorld,
          Zx = this.directions,
          Ux = this.vectorsWorld,
          bx = this.vectors;
        if (xx.isIdentity()) {
          px.iJ(this.minimum), gx.iJ(this.maximum);
          for (let xx = 0; xx < 8; ++xx) Ux[xx].iJ(bx[xx]);
          this.extendSizeWorld.iJ(this.extendSize), this.centerWorld.iJ(this.center)
        } else {
          px.dgx(Number.MAX_VALUE), gx.dgx(-Number.MAX_VALUE);
          for (let Zx = 0; Zx < 8; ++Zx) {
            const Fx = Ux[Zx];
            Px.o.TransformCoordinatesToRef(bx[Zx], xx, Fx), px.minimizeInPlace(Fx), gx.maximizeInPlace(Fx)
          }
          gx.subtractToRef(px, this.extendSizeWorld).scaleInPlace(.5), gx.addToRef(px, this.centerWorld).scaleInPlace(.5)
        }
        Px.o.FromArrayToRef(xx.m, 0, Zx[0]), Px.o.FromArrayToRef(xx.m, 4, Zx[1]), Px.o.FromArrayToRef(xx.m, 8, Zx[2]), this._worldMatrix = xx
      }
      isInFrustum(xx) {
        return bx.IsInFrustum(this.vectorsWorld, xx)
      }
      isCompletelyInFrustum(xx) {
        return bx.IsCompletelyInFrustum(this.vectorsWorld, xx)
      }
      intersectsPoint(xx) {
        const px = this.minimumWorld,
          gx = this.maximumWorld,
          Zx = px.x,
          Px = px.y,
          bx = px.z,
          Fx = gx.x,
          fx = gx.y,
          zx = gx.z,
          kx = xx.x,
          sx = xx.y,
          ax = xx.z,
          wx = -Ux.e;
        return !(Fx - kx < wx || wx > kx - Zx) && (!(fx - sx < wx || wx > sx - Px) && !(zx - ax < wx || wx > ax - bx))
      }
      intersectsSphere(xx) {
        return bx.IntersectsSphere(this.minimumWorld, this.maximumWorld, xx.centerWorld, xx.radiusWorld)
      }
      intersectsMinMax(xx, px) {
        const gx = this.minimumWorld,
          Zx = this.maximumWorld,
          Px = gx.x,
          Ux = gx.y,
          bx = gx.z,
          Fx = Zx.x,
          fx = Zx.y,
          zx = Zx.z,
          kx = xx.x,
          sx = xx.y,
          ax = xx.z,
          wx = px.x,
          Nx = px.y,
          lx = px.z;
        return !(Fx < kx || Px > wx) && (!(fx < sx || Ux > Nx) && !(zx < ax || bx > lx))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(xx, px) {
        return xx.intersectsMinMax(px.minimumWorld, px.maximumWorld)
      }
      static IntersectsSphere(xx, px, gx, Zx) {
        const Ux = bx._TmpVector3[0];
        Px.o.ClampToRef(gx, xx, px, Ux);
        return Px.o.DistanceSquared(gx, Ux) <= Zx * Zx
      }
      static IsCompletelyInFrustum(xx, px) {
        for (let gx = 0; gx < 6; ++gx) {
          const Zx = px[gx];
          for (let px = 0; px < 8; ++px)
            if (Zx.dotCoordinate(xx[px]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(xx, px) {
        for (let gx = 0; gx < 6; ++gx) {
          let Zx = !0;
          const Px = px[gx];
          for (let px = 0; px < 8; ++px)
            if (Px.dotCoordinate(xx[px]) >= 0) {
              Zx = !1;
              break
            } if (Zx) return !1
        }
        return !0
      }
    }
    bx._TmpVector3 = (0, Zx.d)(3, Px.o.Zero)
  },
  44403: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx
    });
    var Zx = gx(40677),
      Px = gx(40666),
      Ux = gx(44408);
    class bx {
      constructor(xx, px, gx) {
        this.center = Px.o.Zero(), this.centerWorld = Px.o.Zero(), this.minimum = Px.o.Zero(), this.maximum = Px.o.Zero(), this.reConstruct(xx, px, gx)
      }
      reConstruct(xx, px, gx) {
        this.minimum.iJ(xx), this.maximum.iJ(px);
        const Zx = Px.o.Distance(xx, px);
        px.addToRef(xx, this.center).scaleInPlace(.5), this.radius = .5 * Zx, this._update(gx || Px.b.IdentityReadOnly)
      }
      scale(xx) {
        const px = bx._TmpVector3,
          gx = this.maximum.subtractToRef(this.minimum, px[0]),
          Zx = gx.length();
        gx.normalizeFromLength(Zx);
        const Px = Zx * xx,
          Ux = gx.scaleInPlace(.5 * Px),
          Fx = this.center.subtractToRef(Ux, px[1]),
          fx = this.center.addToRef(Ux, px[2]);
        return this.reConstruct(Fx, fx, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(xx) {
        if (xx.isIdentity()) this.centerWorld.iJ(this.center), this.radiusWorld = this.radius;
        else {
          Px.o.TransformCoordinatesToRef(this.center, xx, this.centerWorld);
          const px = bx._TmpVector3[0];
          Px.o.TransformNormalFromFloatsToRef(1, 1, 1, xx, px), this.radiusWorld = Math.max(Math.abs(px.x), Math.abs(px.y), Math.abs(px.z)) * this.radius
        }
      }
      isInFrustum(xx) {
        const px = this.centerWorld,
          gx = this.radiusWorld;
        for (let Zx = 0; Zx < 6; Zx++)
          if (xx[Zx].dotCoordinate(px) <= -gx) return !1;
        return !0
      }
      isCenterInFrustum(xx) {
        const px = this.centerWorld;
        for (let gx = 0; gx < 6; gx++)
          if (xx[gx].dotCoordinate(px) < 0) return !1;
        return !0
      }
      intersectsPoint(xx) {
        const px = Px.o.DistanceSquared(this.centerWorld, xx);
        return !(this.radiusWorld * this.radiusWorld < px)
      }
      static Intersects(xx, px) {
        const gx = Px.o.DistanceSquared(xx.centerWorld, px.centerWorld),
          Zx = xx.radiusWorld + px.radiusWorld;
        return !(Zx * Zx < gx)
      }
      static CreateFromCenterAndRadius(xx, px, gx) {
        this._TmpVector3[0].iJ(xx), this._TmpVector3[1].Egx(0, 0, px), this._TmpVector3[2].iJ(xx), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].wzx(this._TmpVector3[1]);
        const Zx = new bx(this._TmpVector3[0], this._TmpVector3[2]);
        return Zx._worldMatrix = gx || Px.b.Identity(), Zx
      }
    }
    bx._TmpVector3 = (0, Zx.d)(3, Px.o.Zero);
    const Fx = {
        min: 0,
        max: 0
      },
      fx = {
        min: 0,
        max: 0
      },
      zx = (xx, px, gx) => {
        const Zx = Px.o.Dot(px.centerWorld, xx),
          Ux = Math.abs(Px.o.Dot(px.directions[0], xx)) * px.extendSize.x + Math.abs(Px.o.Dot(px.directions[1], xx)) * px.extendSize.y + Math.abs(Px.o.Dot(px.directions[2], xx)) * px.extendSize.z;
        gx.min = Zx - Ux, gx.max = Zx + Ux
      },
      kx = (xx, px, gx) => (zx(xx, px, Fx), zx(xx, gx, fx), !(Fx.min > fx.max || fx.min > Fx.max));
    class sx {
      constructor(xx, px, gx) {
        this._isLocked = !1, this.boundingBox = new Ux.b(xx, px, gx), this.vzx = new bx(xx, px, gx)
      }
      reConstruct(xx, px, gx) {
        this.boundingBox.reConstruct(xx, px, gx), this.vzx.reConstruct(xx, px, gx)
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
      set isLocked(xx) {
        this._isLocked = xx
      }
      update(xx) {
        this._isLocked || (this.boundingBox._update(xx), this.vzx._update(xx))
      }
      centerOn(xx, px) {
        const gx = sx._TmpVector3[0].iJ(xx).wzx(px),
          Zx = sx._TmpVector3[1].iJ(xx).addInPlace(px);
        return this.boundingBox.reConstruct(gx, Zx, this.boundingBox.getWorldMatrix()), this.vzx.reConstruct(gx, Zx, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(xx) {
        const px = Px.o.Minimize(this.minimum, xx),
          gx = Px.o.Maximize(this.maximum, xx);
        return this.reConstruct(px, gx, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(xx) {
        const px = Px.i.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(px);
        const gx = Px.i.rN[0];
        return Px.o.TransformCoordinatesToRef(xx.boundingBox.minimumWorld, px, gx), this.encapsulate(gx), Px.o.TransformCoordinatesToRef(xx.boundingBox.maximumWorld, px, gx), this.encapsulate(gx), this
      }
      scale(xx) {
        return this.boundingBox.scale(xx), this.vzx.scale(xx), this
      }
      isInFrustum(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === px || 3 === px) && this.vzx.isCenterInFrustum(xx)) return !0;
        if (!this.vzx.isInFrustum(xx)) return !1;
        return !(1 !== px && 3 !== px) || this.boundingBox.isInFrustum(xx)
      }
      get diagonalLength() {
        const xx = this.boundingBox;
        return xx.maximumWorld.subtractToRef(xx.minimumWorld, sx._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(xx) {
        return this.boundingBox.isCompletelyInFrustum(xx)
      }
      _checkCollision(xx) {
        return xx._canDoCollision(this.vzx.centerWorld, this.vzx.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(xx) {
        return !!this.vzx.centerWorld && (!!this.vzx.intersectsPoint(xx) && !!this.boundingBox.intersectsPoint(xx))
      }
      intersects(xx, px) {
        if (!bx.Intersects(this.vzx, xx.vzx)) return !1;
        if (!Ux.b.Intersects(this.boundingBox, xx.boundingBox)) return !1;
        if (!px) return !0;
        const gx = this.boundingBox,
          Zx = xx.boundingBox;
        return !!kx(gx.directions[0], gx, Zx) && (!!kx(gx.directions[1], gx, Zx) && (!!kx(gx.directions[2], gx, Zx) && (!!kx(Zx.directions[0], gx, Zx) && (!!kx(Zx.directions[1], gx, Zx) && (!!kx(Zx.directions[2], gx, Zx) && (!!kx(Px.o.Cross(gx.directions[0], Zx.directions[0]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[0], Zx.directions[1]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[0], Zx.directions[2]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[1], Zx.directions[0]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[1], Zx.directions[1]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[1], Zx.directions[2]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[2], Zx.directions[0]), gx, Zx) && (!!kx(Px.o.Cross(gx.directions[2], Zx.directions[1]), gx, Zx) && !!kx(Px.o.Cross(gx.directions[2], Zx.directions[2]), gx, Zx))))))))))))))
      }
    }
    sx._TmpVector3 = (0, Zx.d)(2, Px.o.Zero)
  },
  44437: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => fx,
      i: () => Fx,
      m: () => bx
    });
    var Zx = gx(44264),
      Px = gx(40666);

    function Ux(xx) {
      -1 === xx.indexOf("vClipPlane") && xx.push("vClipPlane"), -1 === xx.indexOf("vClipPlane2") && xx.push("vClipPlane2"), -1 === xx.indexOf("vClipPlane3") && xx.push("vClipPlane3"), -1 === xx.indexOf("vClipPlane4") && xx.push("vClipPlane4"), -1 === xx.indexOf("vClipPlane5") && xx.push("vClipPlane5"), -1 === xx.indexOf("vClipPlane6") && xx.push("vClipPlane6")
    }

    function bx(xx, px, gx) {
      const Zx = !!(xx.clipPlane ?? px.clipPlane),
        Px = !!(xx.clipPlane2 ?? px.clipPlane2),
        Ux = !!(xx.clipPlane3 ?? px.clipPlane3),
        bx = !!(xx.clipPlane4 ?? px.clipPlane4),
        Fx = !!(xx.clipPlane5 ?? px.clipPlane5),
        fx = !!(xx.clipPlane6 ?? px.clipPlane6);
      Zx && gx.push("#define CLIPPLANE"), Px && gx.push("#define CLIPPLANE2"), Ux && gx.push("#define CLIPPLANE3"), bx && gx.push("#define CLIPPLANE4"), Fx && gx.push("#define CLIPPLANE5"), fx && gx.push("#define CLIPPLANE6")
    }

    function Fx(xx, px, gx) {
      let Zx = !1;
      const Px = !!(xx.clipPlane ?? px.clipPlane),
        Ux = !!(xx.clipPlane2 ?? px.clipPlane2),
        bx = !!(xx.clipPlane3 ?? px.clipPlane3),
        Fx = !!(xx.clipPlane4 ?? px.clipPlane4),
        fx = !!(xx.clipPlane5 ?? px.clipPlane5),
        zx = !!(xx.clipPlane6 ?? px.clipPlane6);
      return gx.CLIPPLANE !== Px && (gx.CLIPPLANE = Px, Zx = !0), gx.CLIPPLANE2 !== Ux && (gx.CLIPPLANE2 = Ux, Zx = !0), gx.CLIPPLANE3 !== bx && (gx.CLIPPLANE3 = bx, Zx = !0), gx.CLIPPLANE4 !== Fx && (gx.CLIPPLANE4 = Fx, Zx = !0), gx.CLIPPLANE5 !== fx && (gx.CLIPPLANE5 = fx, Zx = !0), gx.CLIPPLANE6 !== zx && (gx.CLIPPLANE6 = zx, Zx = !0), Zx
    }

    function fx(xx, px, gx) {
      let Zx = px.clipPlane ?? gx.clipPlane;
      zx(xx, "vClipPlane", Zx), Zx = px.clipPlane2 ?? gx.clipPlane2, zx(xx, "vClipPlane2", Zx), Zx = px.clipPlane3 ?? gx.clipPlane3, zx(xx, "vClipPlane3", Zx), Zx = px.clipPlane4 ?? gx.clipPlane4, zx(xx, "vClipPlane4", Zx), Zx = px.clipPlane5 ?? gx.clipPlane5, zx(xx, "vClipPlane5", Zx), Zx = px.clipPlane6 ?? gx.clipPlane6, zx(xx, "vClipPlane6", Zx)
    }

    function zx(xx, px, gx) {
      if (gx) {
        const Ux = Zx.c.pG()?.floatingOriginOffset || Px.o.ZeroReadOnly;
        xx.setFloat4(px, gx.normal.x, gx.normal.y, gx.normal.z, gx.d + Px.o.Dot(gx.normal, Ux))
      }
    }
  },
  44455: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(xx, px) {
        this._defines[xx] || (xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx), this._defines[xx] = new Array), this._defines[xx].push(px)
      }
      addCPUSkinningFallback(xx, px) {
        this._mesh = px, xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(xx, px) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, xx = xx.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), px._bonesComputationForcedToCPU = !0;
          const gx = this._mesh.pG();
          for (let xx = 0; xx < gx.meshes.length; xx++) {
            const Zx = gx.meshes[xx];
            if (Zx.material) {
              if (Zx.computeBonesUsingShaders && 0 !== Zx.numBoneInfluencers)
                if (Zx.material.getEffect() === px) Zx.computeBonesUsingShaders = !1;
                else if (Zx.iH)
                for (const xx of Zx.iH) {
                  if (xx.effect === px) {
                    Zx.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Zx.computeBonesUsingShaders && Zx.numBoneInfluencers > 0 && (Zx.computeBonesUsingShaders = !1)
          }
        } else {
          const px = this._defines[this._currentRank];
          if (px)
            for (let gx = 0; gx < px.length; gx++) xx = xx.replace("#define " + px[gx], "");
          this._currentRank++
        }
        return xx
      }
    }
  },
  44391: (xx, px, gx) => {
    gx.d(px, {
      b: () => vx
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(44214),
      bx = gx(40693),
      Fx = gx(40687),
      fx = gx(44397),
      zx = gx(44252),
      kx = gx(42401),
      sx = gx(41376),
      ax = gx(44422),
      wx = gx(44143);
    let Nx = (() => {
      var xx;
      let px, gx, Ux, bx, Fx, fx, zx, kx, sx, ax, Nx, lx, Ix = [];
      return xx = class {
        constructor() {
          this._func = (0, Zx.l)(this, Ix), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(xx) {
          this._func = xx
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(xx) {
          this._backFunc = xx
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(xx) {
          this._funcRef = xx
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(xx) {
          this._funcMask = xx
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(xx) {
          this._opStencilFail = xx
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(xx) {
          this._opDepthFail = xx
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(xx) {
          this._opStencilDepthPass = xx
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(xx) {
          this._backOpStencilFail = xx
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(xx) {
          this._backOpDepthFail = xx
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(xx) {
          this._backOpStencilDepthPass = xx
        }
        get mask() {
          return this._mask
        }
        set mask(xx) {
          this._mask = xx
        }
        get enabled() {
          return this._enabled
        }
        set enabled(xx) {
          this._enabled = xx
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(xx) {
          wx.e.Clone((() => xx), this)
        }
        serialize() {
          return wx.e.Serialize(this)
        }
        parse(xx, px, gx) {
          wx.e.Parse((() => this), xx, px, gx)
        }
      }, (() => {
        const wx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], Ux = [(0, Px.L)()], bx = [(0, Px.L)()], Fx = [(0, Px.L)()], fx = [(0, Px.L)()], zx = [(0, Px.L)()], kx = [(0, Px.L)()], sx = [(0, Px.L)()], ax = [(0, Px.L)()], Nx = [(0, Px.L)()], lx = [(0, Px.L)()], (0, Zx.h)(xx, null, px, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: xx => "func" in xx,
            get: xx => xx.func
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, gx, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: xx => "backFunc" in xx,
            get: xx => xx.backFunc
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, Ux, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: xx => "funcRef" in xx,
            get: xx => xx.funcRef
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, bx, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "funcMask" in xx,
            get: xx => xx.funcMask
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, Fx, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "opStencilFail" in xx,
            get: xx => xx.opStencilFail
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, fx, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "opDepthFail" in xx,
            get: xx => xx.opDepthFail
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, zx, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "opStencilDepthPass" in xx,
            get: xx => xx.opStencilDepthPass
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, kx, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpStencilFail" in xx,
            get: xx => xx.backOpStencilFail
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, sx, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpDepthFail" in xx,
            get: xx => xx.backOpDepthFail
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, ax, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpStencilDepthPass" in xx,
            get: xx => xx.backOpStencilDepthPass
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, Nx, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: xx => "mask" in xx,
            get: xx => xx.mask
          },
          metadata: wx
        }, null, Ix), (0, Zx.h)(xx, null, lx, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "enabled" in xx,
            get: xx => xx.enabled
          },
          metadata: wx
        }, null, Ix), wx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: wx
        })
      })(), xx
    })();
    var lx = gx(44430),
      Ix = gx(44036),
      cx = gx(44002);
    let vx = (() => {
      var xx;
      let px, gx, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux = [],
        ix = [],
        rx = [],
        mx = [],
        Ex = [],
        jx = [],
        Rx = [],
        Ax = [],
        xp = [],
        pp = [],
        gp = [],
        Zp = [],
        Pp = [],
        Up = [],
        bp = [],
        Fp = [],
        fp = [],
        zp = [],
        kp = [],
        sp = [],
        ap = [],
        wp = [],
        Np = [],
        lp = [],
        Ip = [],
        cp = [],
        vp = [],
        dp = [],
        Yp = [],
        qp = [],
        hp = [],
        np = [],
        op = [],
        Lp = [],
        Tp = [],
        Cp = [],
        Hp = [],
        Bp = [],
        ep = [],
        Xp = [],
        yp = [],
        Dp = [],
        Jp = [],
        Qp = [],
        Kp = [],
        Wp = [],
        tp = [],
        Op = [],
        Vp = [],
        Mp = [],
        Gp = [];
      return xx = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(px) {
          this._useVertexPulling !== px && (this._useVertexPulling = px, this.KPx(xx.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(xx) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(px) {
          if (this._alpha === px) return;
          const gx = this._alpha;
          this._alpha = px, 1 !== gx && 1 !== px || this.KPx(xx.MiscDirtyFlag + xx.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(px) {
          this._backFaceCulling !== px && (this._backFaceCulling = px, this.KPx(xx.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(px) {
          const gx = Math.max(0, Math.min(0 | px, 4));
          this._textureRepetitionMode !== gx && (this._textureRepetitionMode = gx, this.KPx(xx.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(px) {
          this._cullBackFaces !== px && (this._cullBackFaces = px, this.KPx(xx.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(xx) {
          this._blockDirtyMechanism !== xx && (this._blockDirtyMechanism = xx, xx || this.markDirty())
        }
        atomicMaterialsUpdate(xx) {
          this.blockDirtyMechanism = !0;
          try {
            xx(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(xx) {
          this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new bx.d), this._onBindObservable
        }
        set onBind(xx) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(xx)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new bx.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new bx.d), this._onEffectCreatedObservable
        }
        set alphaMode(xx) {
          this._alphaMode[0] = xx
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[gx] !== px && (this._alphaMode[gx] = px, this.KPx(xx.TextureDirtyFlag))
        }
        set needDepthPrePass(xx) {
          this._needDepthPrePass !== xx && (this._needDepthPrePass = xx, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(px) {
          this._fogEnabled !== px && (this._fogEnabled = px, this.KPx(xx.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case xx.WireFrameFillMode:
            case xx.LineListDrawMode:
            case xx.LineLoopDrawMode:
            case xx.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(px) {
          this.fillMode = px ? xx.WireFrameFillMode : xx.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case xx.PointFillMode:
            case xx.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(px) {
          this.fillMode = px ? xx.PointFillMode : xx.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(px) {
          this._fillMode !== px && (this._fillMode = px, this.KPx(xx.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(xx) {
          const px = this.pG().uN().getCaps().fragmentDepthSupported;
          xx && !px && kx.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = xx && px, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(xx) {
          this._isVertexOutputInvariant !== xx && (this._isVertexOutputInvariant = xx, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(xx) {
          this._drawWrapper = xx
        }
        constructor(px, gx, Px) {
          let fx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Zx.l)(this, ux), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Zx.l)(this, ix, void 0), this.uniqueId = ((0, Zx.l)(this, rx), (0, Zx.l)(this, mx, void 0)), this._loadedUniqueId = (0, Zx.l)(this, Ex), this.name = (0, Zx.l)(this, jx, void 0), this.metadata = ((0, Zx.l)(this, Rx), (0, Zx.l)(this, Ax, null)), this._internalMetadata = (0, Zx.l)(this, xp), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Zx.l)(this, pp, !1), this.checkReadyOnlyOnce = ((0, Zx.l)(this, gp), (0, Zx.l)(this, Zp, !1)), this.state = ((0, Zx.l)(this, Pp), (0, Zx.l)(this, Up, "")), this._alpha = ((0, Zx.l)(this, bp), (0, Zx.l)(this, Fp, 1)), this.inspectableCustomProperties = (0, Zx.l)(this, fp), this._backFaceCulling = (0, Zx.l)(this, zp, !0), this._textureRepetitionMode = ((0, Zx.l)(this, kp), (0, Zx.l)(this, sp, 0)), this.textureRepetitionHexTilingParams = ((0, Zx.l)(this, ap), (0, Zx.l)(this, wp, [1, .6, 7, .5])), this._cullBackFaces = ((0, Zx.l)(this, Np), (0, Zx.l)(this, lp, !0)), this._blockDirtyMechanism = ((0, Zx.l)(this, Ip), !1), this.sideOrientation = (0, Zx.l)(this, cp, null), this.onCompiled = ((0, Zx.l)(this, vp), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.sG = new bx.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Zx.l)(this, dp, [2]), this._needDepthPrePass = ((0, Zx.l)(this, Yp), (0, Zx.l)(this, qp, !1)), this.disableDepthWrite = ((0, Zx.l)(this, hp), (0, Zx.l)(this, np, !1)), this.disableColorWrite = ((0, Zx.l)(this, op), (0, Zx.l)(this, Lp, !1)), this.forceDepthWrite = ((0, Zx.l)(this, Tp), (0, Zx.l)(this, Cp, !1)), this.depthFunction = ((0, Zx.l)(this, Hp), (0, Zx.l)(this, Bp, 0)), this.separateCullingPass = ((0, Zx.l)(this, ep), (0, Zx.l)(this, Xp, !1)), this._fogEnabled = ((0, Zx.l)(this, yp), (0, Zx.l)(this, Dp, !0)), this.pointSize = ((0, Zx.l)(this, Jp), (0, Zx.l)(this, Qp, 1)), this.zOffset = ((0, Zx.l)(this, Kp), (0, Zx.l)(this, Wp, 0)), this.zOffsetUnits = ((0, Zx.l)(this, tp), (0, Zx.l)(this, Op, 0)), this.clipPlane = (0, Zx.l)(this, Vp), this.stencil = new Nx, this._isVertexOutputInvariant = (0, Zx.l)(this, Mp, xx.ForceVertexOutputInvariant), this._materialContext = (0, Zx.l)(this, Gp), this._useUBO = !1, this._fillMode = xx.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = px;
          const kx = gx || Fx.b.LastCreatedScene;
          kx && (this._scene = kx, this._dirtyCallbacks = {}, this._forceGLSL = fx, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = px || Ux.e.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.uN().createMaterialContext(), this._drawWrapper = new ax.e(this._scene.uN(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new zx.b(this._scene.uN(), void 0, void 0, px), this._useUBO = this.pG().uN().supportsUniformBuffers, this._createUniformBuffer(), Px || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), xx.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const xx = this.pG().uN();
          this._uniformBuffer?.dispose(), xx.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new zx.b(xx, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new zx.b(this._scene.uN(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(xx) {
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
        isReady(xx, px) {
          return !0
        }
        isReadyForSubMesh(xx, px, gx) {
          const Zx = px.materialDefines;
          return !!Zx && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Zx, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        pG() {
          return this._scene
        }
        _getEffectiveOrientation(xx) {
          return null !== this.sideOrientation ? this.sideOrientation : xx.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(xx) {
          this._transparencyMode = xx
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === xx.MATERIAL_ALPHABLEND || this._transparencyMode === xx.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === xx.MATERIAL_ALPHATEST || this._transparencyMode === xx.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === xx.MATERIAL_OPAQUE || this._transparencyMode === xx.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(xx) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : xx.visibility < 1 || !this._disableAlphaBlending && (xx.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(xx) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(xx) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let px = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const gx = this.pG().meshes;
          for (const xx of gx)
            if (xx.iH)
              for (const gx of xx.iH)
                if (gx.jN() === this)
                  for (const xx of gx._drawWrappers) xx && this._materialContext === xx.materialContext && (xx._wasPreviouslyReady = !1, xx._wasPreviouslyUsingInstances = null, xx._forceRebindOnNextCall = px);
          px && this.KPx(xx.AllDirtyFlag)
        }
        _preBind(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Zx = this._scene.uN(),
            Px = (null == gx ? this.sideOrientation : gx) === xx.ClockWiseSideOrientation,
            Ux = px || this._getDrawWrapper();
          return (0, Ix.b)(Ux) && Ux.materialContext && (Ux.materialContext.useVertexPulling = this.useVertexPulling), Zx.enableEffect(Ux), Zx.setState(this.backFaceCulling, this.zOffset, !1, Px, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Px
        }
        bind(xx, px) {}
        buildUniformLayout() {
          const xx = this._uniformBuffer;
          this._eventInfo.ubo = xx, this._callbackPluginEventGeneric(8, this._eventInfo), xx.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(xx, px, gx) {
          const Zx = gx._drawWrapper;
          this._eventInfo.subMesh = gx, this._callbackPluginEventBindForSubMesh(this._eventInfo), Zx._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(xx) {}
        bindView(xx) {
          this._useUBO ? this._needToBindSceneUbo = !0 : xx.setMatrix("view", this.pG().getViewMatrix())
        }
        bindViewProjection(xx) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (xx.setMatrix("viewProjection", this.pG().getTransformMatrix()), xx.setMatrix("projection", this.pG().getProjectionMatrix()), xx.setMatrix("inverseProjection", this.pG().getInverseProjectionMatrix()))
        }
        bindEyePosition(xx, px) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(xx, px)
        }
        _afterBind(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && px && (this._needToBindSceneUbo = !1, (0, lx.x)(px, this.pG().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = xx ? xx.visibility : 1, this._onBindObservable && xx && this._onBindObservable.notifyObservers(xx), this.disableDepthWrite) {
            const xx = this._scene.uN();
            this._cachedDepthWriteState = xx.getDepthWrite(), xx.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const xx = this._scene.uN();
            this._cachedColorWriteState = xx.getColorWrite(), xx.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const xx = this._scene.uN();
            this._cachedDepthFunctionState = xx.getDepthFunction() || 0, xx.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.uN().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.uN().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.uN().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(xx) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = xx, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(xx) {
          return null
        }
        _clonePlugins(px, gx) {
          const Zx = {};
          if (this._serializePlugins(Zx), xx._ParsePlugins(Zx, px, this._scene, gx), this.pluginManager)
            for (const xx of this.pluginManager._plugins) {
              const gx = px.pluginManager.getPlugin(xx.name);
              gx && xx.copyTo(gx)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const xx = [];
            for (const px in this.meshMap) {
              const gx = this.meshMap[px];
              gx && xx.push(gx)
            }
            return xx
          }
          return this._scene.meshes.filter((xx => xx.material === this))
        }
        forceCompilation(xx, px, gx, Zx) {
          const Px = {
              clipPlane: !1,
              useInstances: !1,
              ...gx
            },
            Ux = this.pG(),
            bx = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Fx = () => {
            if (!this._scene || !this._scene.uN()) return;
            const gx = Ux.clipPlane;
            if (Px.clipPlane && (Ux.clipPlane = new sx.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let gx = !0,
                Ux = null;
              if (xx.iH) {
                const px = new fx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
                px.materialDefines && (px.materialDefines._renderId = -1), this.isReadyForSubMesh(xx, px, Px.useInstances) || (px.effect && px.effect.getCompilationError() && px.effect.allFallbacksProcessed() ? Ux = px.effect.getCompilationError() : (gx = !1, setTimeout(Fx, 16)))
              }
              gx && (this.allowShaderHotSwapping = bx, Ux && Zx && Zx(Ux), px && px(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = bx, px && px(this)) : setTimeout(Fx, 16);
            Px.clipPlane && (Ux.clipPlane = gx)
          };
          Fx()
        }
        async forceCompilationAsync(xx, px) {
          return await new Promise(((gx, Zx) => {
            this.forceCompilation(xx, (() => {
              gx()
            }), px, (xx => {
              Zx(xx)
            }))
          }))
        }
        KPx(px) {
          this.pG().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (xx._DirtyCallbackArray.length = 0, px & xx.ImageProcessingDirtyFlag && xx._DirtyCallbackArray.push(xx._ImageProcessingDirtyCallBack), px & xx.TextureDirtyFlag && xx._DirtyCallbackArray.push(xx._TextureDirtyCallBack), px & xx.LightDirtyFlag && xx._DirtyCallbackArray.push(xx._LightsDirtyCallBack), px & xx.FresnelDirtyFlag && xx._DirtyCallbackArray.push(xx._FresnelDirtyCallBack), px & xx.AttributesDirtyFlag && xx._DirtyCallbackArray.push(xx._AttributeDirtyCallBack), px & xx.MiscDirtyFlag && xx._DirtyCallbackArray.push(xx._MiscDirtyCallBack), px & xx.PrePassDirtyFlag && xx._DirtyCallbackArray.push(xx._PrePassDirtyCallBack), xx._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(xx._RunDirtyCallBacks), this.pG().resetCachedMaterial())
        }
        resetDrawCache() {
          const xx = this.pG().meshes;
          for (const px of xx)
            if (px.iH)
              for (const xx of px.iH) xx.jN() === this && xx.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(xx) {
          const px = this.pG();
          if (px.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const gx = px.meshes;
          for (const Zx of gx)
            if (Zx.iH)
              for (const gx of Zx.iH) {
                if ((gx.jN() || (px._hasDefaultMaterial ? px.defaultMaterial : null)) === this)
                  for (const px of gx._drawWrappers) px && px.defines && px.defines.markAllAsDirty && this._materialContext === px.materialContext && xx(px.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.pG().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const xx = this.pG().enablePrePassRenderer();
          xx && xx.KPx()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(xx._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(xx._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(xx._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(xx._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(xx._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(xx._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(xx._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(xx._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(xx._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(xx._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const xx = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.sG.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(xx)
            }))
          }
        }
        setPrePassRenderer(xx) {
          return !1
        }
        dispose(xx, px, gx) {
          const Zx = this.pG();
          if (Zx.stopAnimation(this), Zx.freeProcessedMaterials(), Zx.removeMaterial(this), this._eventInfo.forceDisposeTextures = px, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const xx = this._parentContainer.materials.indexOf(this);
            xx > -1 && this._parentContainer.materials.splice(xx, 1), this._parentContainer = null
          }
          if (!0 !== gx)
            if (this.meshMap)
              for (const Px in this.meshMap) {
                const xx = this.meshMap[Px];
                this._disposeMeshResources(xx)
              } else {
                const xx = Zx.meshes;
                for (const px of xx) this._disposeMeshResources(px)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.sG.notifyObservers(this), this.sG.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(xx) {
          if (!xx) return;
          const px = xx.geometry,
            gx = xx._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (xx.iH && gx)
              for (const Zx of xx.iH) {
                const xx = Zx._drawWrappers;
                for (let Px = 0; Px < xx.length; Px++) {
                  const Ux = xx[Px]?.effect;
                  if (!Ux) continue;
                  gx[Px] === this && (px?._releaseVertexArrayObject(Ux), Zx._removeDrawWrapper(Px, !0, !0))
                }
              }
          } else px?._releaseVertexArrayObject(this._drawWrapper.effect);
          xx.material !== this || xx.Mzx || (xx.material = null)
        }
        serialize() {
          const xx = wx.e.Serialize(this);
          return xx.stencil = this.stencil.serialize(), xx.uniqueId = this.uniqueId, this._serializePlugins(xx), xx
        }
        _serializePlugins(xx) {
          if (xx.plugins = {}, this.pluginManager)
            for (const px of this.pluginManager._plugins) px.doNotSerialize || (xx.plugins[px.getClassName()] = px.serialize())
        }
        static ParseAlphaMode(xx, px) {
          void 0 !== xx._alphaMode ? px._alphaMode = Array.isArray(xx._alphaMode) ? [...xx._alphaMode] : [xx._alphaMode] : void 0 !== xx.alphaMode ? px._alphaMode = Array.isArray(xx.alphaMode) ? [...xx.alphaMode] : [xx.alphaMode] : px._alphaMode = [2]
        }
        static Parse(px, gx, Zx) {
          if (px.customType) {
            if ("BABYLON.PBRMaterial" === px.customType && px.overloadedAlbedo && (px.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return kx.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else px.customType = "BABYLON.StandardMaterial";
          const Px = Ux.e.Instantiate(px.customType).Parse(px, gx, Zx);
          return Px._loadedUniqueId = px.uniqueId, xx.ParseAlphaMode(px, Px), Px
        }
        static _ParsePlugins(xx, px, gx, Zx) {
          if (xx.plugins)
            for (const Px in xx.plugins) {
              const bx = xx.plugins[Px];
              let Fx = px.pluginManager?.getPlugin(bx.name);
              if (!Fx) {
                const xx = Ux.e.Instantiate("BABYLON." + Px);
                xx && (Fx = new xx(px))
              }
              Fx?.parse(bx, gx, Zx)
            }
        }
      }, (() => {
        const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [(0, Px.L)()], gx = [(0, Px.L)()], cx = [(0, Px.L)()], vx = [(0, Px.L)()], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)("alpha")], nx = [(0, Px.L)("backFaceCulling")], ox = [(0, Px.L)("textureRepetitionMode")], Lx = [(0, Px.L)("textureRepetitionHexTilingParams")], Tx = [(0, Px.L)("cullBackFaces")], Cx = [(0, Px.L)()], Hx = [(0, Px.L)()], Bx = [(0, Px.L)()], ex = [(0, Px.L)()], Xx = [(0, Px.L)()], yx = [(0, Px.L)()], Dx = [(0, Px.L)()], Jx = [(0, Px.L)()], Qx = [(0, Px.L)("fogEnabled")], Kx = [(0, Px.L)()], Wx = [(0, Px.L)()], tx = [(0, Px.L)()], Ox = [(0, Px.L)()], Vx = [(0, Px.L)()], Mx = [(0, Px.L)()], Gx = [(0, Px.L)()], Sx = [(0, Px.L)()], (0, Zx.h)(xx, null, Ox, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: xx => "pointsCloud" in xx,
            get: xx => xx.pointsCloud
          },
          metadata: Ux
        }, null, ux), (0, Zx.h)(xx, null, Vx, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "fillMode" in xx,
            get: xx => xx.fillMode
          },
          metadata: Ux
        }, null, ux), (0, Zx.h)(xx, null, Mx, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLogarithmicDepth" in xx,
            get: xx => xx.useLogarithmicDepth
          },
          metadata: Ux
        }, null, ux), (0, Zx.h)(xx, null, Sx, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "transparencyMode" in xx,
            get: xx => xx.transparencyMode
          },
          metadata: Ux
        }, null, ux), (0, Zx.h)(null, null, px, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, px) => {
              xx.id = px
            }
          },
          metadata: Ux
        }, ix, rx), (0, Zx.h)(null, null, gx, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, px) => {
              xx.uniqueId = px
            }
          },
          metadata: Ux
        }, mx, Ex), (0, Zx.h)(null, null, cx, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, px) => {
              xx.name = px
            }
          },
          metadata: Ux
        }, jx, Rx), (0, Zx.h)(null, null, vx, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, px) => {
              xx.metadata = px
            }
          },
          metadata: Ux
        }, Ax, xp), (0, Zx.h)(null, null, dx, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: xx => "checkReadyOnEveryCall" in xx,
            get: xx => xx.checkReadyOnEveryCall,
            set: (xx, px) => {
              xx.checkReadyOnEveryCall = px
            }
          },
          metadata: Ux
        }, pp, gp), (0, Zx.h)(null, null, Yx, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: xx => "checkReadyOnlyOnce" in xx,
            get: xx => xx.checkReadyOnlyOnce,
            set: (xx, px) => {
              xx.checkReadyOnlyOnce = px
            }
          },
          metadata: Ux
        }, Zp, Pp), (0, Zx.h)(null, null, qx, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: xx => "state" in xx,
            get: xx => xx.state,
            set: (xx, px) => {
              xx.state = px
            }
          },
          metadata: Ux
        }, Up, bp), (0, Zx.h)(null, null, hx, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "_alpha" in xx,
            get: xx => xx._alpha,
            set: (xx, px) => {
              xx._alpha = px
            }
          },
          metadata: Ux
        }, Fp, fp), (0, Zx.h)(null, null, nx, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: xx => "_backFaceCulling" in xx,
            get: xx => xx._backFaceCulling,
            set: (xx, px) => {
              xx._backFaceCulling = px
            }
          },
          metadata: Ux
        }, zp, kp), (0, Zx.h)(null, null, ox, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_textureRepetitionMode" in xx,
            get: xx => xx._textureRepetitionMode,
            set: (xx, px) => {
              xx._textureRepetitionMode = px
            }
          },
          metadata: Ux
        }, sp, ap), (0, Zx.h)(null, null, Lx, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRepetitionHexTilingParams" in xx,
            get: xx => xx.textureRepetitionHexTilingParams,
            set: (xx, px) => {
              xx.textureRepetitionHexTilingParams = px
            }
          },
          metadata: Ux
        }, wp, Np), (0, Zx.h)(null, null, Tx, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: xx => "_cullBackFaces" in xx,
            get: xx => xx._cullBackFaces,
            set: (xx, px) => {
              xx._cullBackFaces = px
            }
          },
          metadata: Ux
        }, lp, Ip), (0, Zx.h)(null, null, Cx, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: xx => "sideOrientation" in xx,
            get: xx => xx.sideOrientation,
            set: (xx, px) => {
              xx.sideOrientation = px
            }
          },
          metadata: Ux
        }, cp, vp), (0, Zx.h)(null, null, Hx, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_alphaMode" in xx,
            get: xx => xx._alphaMode,
            set: (xx, px) => {
              xx._alphaMode = px
            }
          },
          metadata: Ux
        }, dp, Yp), (0, Zx.h)(null, null, Bx, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: xx => "_needDepthPrePass" in xx,
            get: xx => xx._needDepthPrePass,
            set: (xx, px) => {
              xx._needDepthPrePass = px
            }
          },
          metadata: Ux
        }, qp, hp), (0, Zx.h)(null, null, ex, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableDepthWrite" in xx,
            get: xx => xx.disableDepthWrite,
            set: (xx, px) => {
              xx.disableDepthWrite = px
            }
          },
          metadata: Ux
        }, np, op), (0, Zx.h)(null, null, Xx, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableColorWrite" in xx,
            get: xx => xx.disableColorWrite,
            set: (xx, px) => {
              xx.disableColorWrite = px
            }
          },
          metadata: Ux
        }, Lp, Tp), (0, Zx.h)(null, null, yx, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceDepthWrite" in xx,
            get: xx => xx.forceDepthWrite,
            set: (xx, px) => {
              xx.forceDepthWrite = px
            }
          },
          metadata: Ux
        }, Cp, Hp), (0, Zx.h)(null, null, Dx, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: xx => "depthFunction" in xx,
            get: xx => xx.depthFunction,
            set: (xx, px) => {
              xx.depthFunction = px
            }
          },
          metadata: Ux
        }, Bp, ep), (0, Zx.h)(null, null, Jx, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "separateCullingPass" in xx,
            get: xx => xx.separateCullingPass,
            set: (xx, px) => {
              xx.separateCullingPass = px
            }
          },
          metadata: Ux
        }, Xp, yp), (0, Zx.h)(null, null, Qx, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "_fogEnabled" in xx,
            get: xx => xx._fogEnabled,
            set: (xx, px) => {
              xx._fogEnabled = px
            }
          },
          metadata: Ux
        }, Dp, Jp), (0, Zx.h)(null, null, Kx, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: xx => "pointSize" in xx,
            get: xx => xx.pointSize,
            set: (xx, px) => {
              xx.pointSize = px
            }
          },
          metadata: Ux
        }, Qp, Kp), (0, Zx.h)(null, null, Wx, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "zOffset" in xx,
            get: xx => xx.zOffset,
            set: (xx, px) => {
              xx.zOffset = px
            }
          },
          metadata: Ux
        }, Wp, tp), (0, Zx.h)(null, null, tx, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: xx => "zOffsetUnits" in xx,
            get: xx => xx.zOffsetUnits,
            set: (xx, px) => {
              xx.zOffsetUnits = px
            }
          },
          metadata: Ux
        }, Op, Vp), (0, Zx.h)(null, null, Gx, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: xx => "_isVertexOutputInvariant" in xx,
            get: xx => xx._isVertexOutputInvariant,
            set: (xx, px) => {
              xx._isVertexOutputInvariant = px
            }
          },
          metadata: Ux
        }, Mp, Gp), Ux && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ux
        })
      })(), xx.TriangleFillMode = 0, xx.WireFrameFillMode = 1, xx.PointFillMode = 2, xx.PointListDrawMode = 3, xx.LineListDrawMode = 4, xx.LineLoopDrawMode = 5, xx.LineStripDrawMode = 6, xx.TriangleStripDrawMode = 7, xx.TriangleFanDrawMode = 8, xx.ClockWiseSideOrientation = 0, xx.CounterClockWiseSideOrientation = 1, xx.ImageProcessingDirtyFlag = 64, xx.TextureDirtyFlag = 1, xx.LightDirtyFlag = 2, xx.FresnelDirtyFlag = 4, xx.AttributesDirtyFlag = 8, xx.MiscDirtyFlag = 16, xx.PrePassDirtyFlag = 32, xx.AllDirtyFlag = 127, xx.MATERIAL_OPAQUE = 0, xx.MATERIAL_ALPHATEST = 1, xx.MATERIAL_ALPHABLEND = 2, xx.MATERIAL_ALPHATESTANDBLEND = 3, xx.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, xx.MATERIAL_NORMALBLENDMETHOD_RNM = 1, xx.LIGHTFALLOFF_PHYSICAL = 0, xx.LIGHTFALLOFF_GLTF = 1, xx.LIGHTFALLOFF_STANDARD = 2, xx.OnEventObservable = new bx.d, xx.ForceVertexOutputInvariant = !1, xx._AllDirtyCallBack = xx => xx.markAllAsDirty(), xx._ImageProcessingDirtyCallBack = xx => xx.markAsImageProcessingDirty(), xx._TextureDirtyCallBack = xx => xx.markAsTexturesDirty(), xx._FresnelDirtyCallBack = xx => xx.markAsFresnelDirty(), xx._MiscDirtyCallBack = xx => xx.markAsMiscDirty(), xx._PrePassDirtyCallBack = xx => xx.markAsPrePassDirty(), xx._LightsDirtyCallBack = xx => xx.markAsLightDirty(), xx._AttributeDirtyCallBack = xx => xx.markAsAttributesDirty(), xx._FresnelAndMiscDirtyCallBack = px => {
        xx._FresnelDirtyCallBack(px), xx._MiscDirtyCallBack(px)
      }, xx._TextureAndMiscDirtyCallBack = px => {
        xx._TextureDirtyCallBack(px), xx._MiscDirtyCallBack(px)
      }, xx._DirtyCallbackArray = [], xx._RunDirtyCallBacks = px => {
        for (const gx of xx._DirtyCallbackArray) gx(px)
      }, xx
    })();
    Object.getOwnPropertyDescriptor(vx.prototype, "pluginManager") || Object.defineProperty(vx.prototype, "pluginManager", (0, cx.h)("Material", "pluginManager"))
  },
  44442: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(44021);
    class Px {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(xx) {
        this._DiffuseTextureEnabled !== xx && (this._DiffuseTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(xx) {
        this._BaseWeightTextureEnabled !== xx && (this._BaseWeightTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(xx) {
        this._BaseDiffuseRoughnessTextureEnabled !== xx && (this._BaseDiffuseRoughnessTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(xx) {
        this._DetailTextureEnabled !== xx && (this._DetailTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(xx) {
        this._DecalMapEnabled !== xx && (this._DecalMapEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(xx) {
        this._AmbientTextureEnabled !== xx && (this._AmbientTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(xx) {
        this._OpacityTextureEnabled !== xx && (this._OpacityTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(xx) {
        this._ReflectionTextureEnabled !== xx && (this._ReflectionTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(xx) {
        this._EmissiveTextureEnabled !== xx && (this._EmissiveTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(xx) {
        this._SpecularTextureEnabled !== xx && (this._SpecularTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(xx) {
        this._BumpTextureEnabled !== xx && (this._BumpTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(xx) {
        this._LightmapTextureEnabled !== xx && (this._LightmapTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(xx) {
        this._RefractionTextureEnabled !== xx && (this._RefractionTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(xx) {
        this._ColorGradingTextureEnabled !== xx && (this._ColorGradingTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(xx) {
        this._FresnelEnabled !== xx && (this._FresnelEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(xx) {
        this._ClearCoatTextureEnabled !== xx && (this._ClearCoatTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(xx) {
        this._ClearCoatBumpTextureEnabled !== xx && (this._ClearCoatBumpTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(xx) {
        this._ClearCoatTintTextureEnabled !== xx && (this._ClearCoatTintTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(xx) {
        this._SheenTextureEnabled !== xx && (this._SheenTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(xx) {
        this._AnisotropicTextureEnabled !== xx && (this._AnisotropicTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(xx) {
        this._ThicknessTextureEnabled !== xx && (this._ThicknessTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(xx) {
        this._RefractionIntensityTextureEnabled !== xx && (this._RefractionIntensityTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(xx) {
        this._TranslucencyIntensityTextureEnabled !== xx && (this._TranslucencyIntensityTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(xx) {
        this._TranslucencyColorTextureEnabled !== xx && (this._TranslucencyColorTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(xx) {
        this._IridescenceTextureEnabled !== xx && (this._IridescenceTextureEnabled = xx, Zx.c.MarkAllMaterialsAsDirty(1))
      }
    }
    Px._DiffuseTextureEnabled = !0, Px._BaseWeightTextureEnabled = !0, Px._BaseDiffuseRoughnessTextureEnabled = !0, Px._DetailTextureEnabled = !0, Px._DecalMapEnabled = !0, Px._AmbientTextureEnabled = !0, Px._OpacityTextureEnabled = !0, Px._ReflectionTextureEnabled = !0, Px._EmissiveTextureEnabled = !0, Px._SpecularTextureEnabled = !0, Px._BumpTextureEnabled = !0, Px._LightmapTextureEnabled = !0, Px._RefractionTextureEnabled = !0, Px._ColorGradingTextureEnabled = !0, Px._FresnelEnabled = !0, Px._ClearCoatTextureEnabled = !0, Px._ClearCoatBumpTextureEnabled = !0, Px._ClearCoatTintTextureEnabled = !0, Px._SheenTextureEnabled = !0, Px._AnisotropicTextureEnabled = !0, Px._ThicknessTextureEnabled = !0, Px._RefractionIntensityTextureEnabled = !0, Px._TranslucencyIntensityTextureEnabled = !0, Px._TranslucencyColorTextureEnabled = !0, Px._IridescenceTextureEnabled = !0
  },
  44430: (xx, px, gx) => {
    gx.d(px, {
      A: () => Yx,
      E: () => Bx,
      G: () => qx,
      K: () => Cx,
      N: () => Hx,
      Q: () => wx,
      R: () => ax,
      T: () => Vx,
      U: () => Qx,
      W: () => Dx,
      Y: () => yx,
      _: () => dx,
      bb: () => ex,
      db: () => Mx,
      e: () => Xx,
      gb: () => Gx,
      h: () => hx,
      hb: () => Sx,
      j: () => sx,
      jb: () => mx,
      mb: () => ix,
      n: () => cx,
      nb: () => rx,
      p: () => vx,
      pb: () => Nx,
      r: () => Tx,
      u: () => fx,
      w: () => lx,
      x: () => Ix
    });
    var Zx = gx(42401),
      Px = gx(40687),
      Ux = gx(44308),
      bx = gx(44437),
      Fx = gx(44442);

    function fx(xx, px, gx) {
      if (!xx || xx.LOGARITHMICDEPTH || xx.indexOf && xx.indexOf("LOGARITHMICDEPTH") >= 0) {
        const xx = gx.activeCamera;
        1 === xx.mode && Zx.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), px.setFloat("logarithmicDepthConstant", 2 / (Math.log(xx.maxZ + 1) / Math.LN2))
      }
    }
    const zx = {
        r: 0,
        g: 0,
        b: 0
      },
      kx = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function sx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      gx && xx.fogEnabled && (!px || px.applyFog) && 0 !== xx.fogMode && (gx.setFloat4("vFogInfos", xx.fogMode, xx.fogStart, xx.fogEnd, xx.fogDensity), Zx ? (xx.fogColor.toLinearSpaceToRef(zx, xx.uN().useExactSrgbConversions), gx.setColor3("vFogColor", zx)) : gx.setColor3("vFogColor", xx.fogColor))
    }

    function ax(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
      const sx = xx.numMaxInfluencers || xx.numInfluencers;
      return sx <= 0 ? 0 : (px.push("#define MORPHTARGETS"), xx.hasPositions && px.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), xx.hasNormals && px.push("#define MORPHTARGETTEXTURE_HASNORMALS"), xx.hasTangents && px.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), xx.hasUVs && px.push("#define MORPHTARGETTEXTURE_HASUVS"), xx.hasUV2s && px.push("#define MORPHTARGETTEXTURE_HASUV2S"), xx.hasColors && px.push("#define MORPHTARGETTEXTURE_HASCOLORS"), xx.supportsPositions && Px && px.push("#define MORPHTARGETS_POSITION"), xx.supportsNormals && Ux && px.push("#define MORPHTARGETS_NORMAL"), xx.supportsTangents && bx && px.push("#define MORPHTARGETS_TANGENT"), xx.supportsUVs && Fx && px.push("#define MORPHTARGETS_UV"), xx.supportsUV2s && fx && px.push("#define MORPHTARGETS_UV2"), xx.supportsColors && zx && px.push("#define MORPHTARGETS_COLOR"), px.push("#define NUM_MORPH_INFLUENCERS " + sx), xx.isUsingTextureForTargets && px.push("#define MORPHTARGETS_TEXTURE"), kx.NUM_MORPH_INFLUENCERS = sx, kx.NORMAL = Ux, kx.TANGENT = bx, kx.UV = Fx, kx.UV2 = fx, kx.COLOR = zx, wx(gx, Zx, kx, Px), sx)
    }

    function wx(xx, px, gx) {
      let Ux = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const bx = gx.NUM_MORPH_INFLUENCERS;
      if (bx > 0 && Px.b.LastCreatedEngine) {
        const Fx = Px.b.LastCreatedEngine.getCaps().maxVertexAttribs,
          fx = px.morphTargetManager;
        if (fx?.isUsingTextureForTargets) return;
        const zx = fx && fx.supportsPositions && Ux,
          kx = fx && fx.supportsNormals && gx.NORMAL,
          sx = fx && fx.supportsTangents && gx.TANGENT,
          ax = fx && fx.supportsUVs && gx.UV1,
          wx = fx && fx.supportsUV2s && gx.UV2,
          Nx = fx && fx.supportsColors && gx.VERTEXCOLOR;
        for (let gx = 0; gx < bx; gx++) zx && xx.push("position" + gx), kx && xx.push("normal" + gx), sx && xx.push("tangent" + gx), ax && xx.push("uv_" + gx), wx && xx.push("uv2_" + gx), Nx && xx.push("color" + gx), xx.length > Fx && Zx.c.Error("Cannot add more vertex attributes for mesh " + px.name)
      }
    }

    function Nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      xx.push("world0"), xx.push("world1"), xx.push("world2"), xx.push("world3"), px && (xx.push("previousWorld0"), xx.push("previousWorld1"), xx.push("previousWorld2"), xx.push("previousWorld3"))
    }

    function lx(xx, px) {
      const gx = xx.morphTargetManager;
      xx && gx && px.setFloatArray("morphTargetInfluences", gx.influences)
    }

    function Ix(xx, px) {
      px.bindToEffect(xx, "Scene")
    }

    function cx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        kx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        sx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        ax = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (xx.texturesEnabled && Px && Fx.b.ReflectionTextureEnabled) {
        if (gx.Dgx("reflectionMatrix", Px.getReflectionTextureMatrix()), gx.updateFloat2("vReflectionInfos", Px.level * xx.iblIntensity, ax), fx && Px.boundingBoxSize) {
          const xx = Px;
          gx.updateVector3("vReflectionPosition", xx.boundingBoxPosition), gx.updateVector3("vReflectionSize", xx.boundingBoxSize)
        }
        if (Ux) {
          const xx = Px.getSize().width;
          gx.updateFloat2("vReflectionFilteringInfo", xx, Math.log2(xx))
        }
        if (kx && !px.USEIRRADIANCEMAP) {
          const xx = Px.sphericalPolynomial;
          if (px.USESPHERICALFROMREFLECTIONMAP && xx)
            if (px.SPHERICAL_HARMONICS) {
              const px = xx.preScaledHarmonics;
              gx.updateVector3("vSphericalL00", px.l00), gx.updateVector3("vSphericalL1_1", px.l1_1), gx.updateVector3("vSphericalL10", px.l10), gx.updateVector3("vSphericalL11", px.l11), gx.updateVector3("vSphericalL2_2", px.l2_2), gx.updateVector3("vSphericalL2_1", px.l2_1), gx.updateVector3("vSphericalL20", px.l20), gx.updateVector3("vSphericalL21", px.l21), gx.updateVector3("vSphericalL22", px.l22)
            } else gx.updateFloat3("vSphericalX", xx.x.x, xx.x.y, xx.x.z), gx.updateFloat3("vSphericalY", xx.y.x, xx.y.y, xx.y.z), gx.updateFloat3("vSphericalZ", xx.z.x, xx.z.y, xx.z.z), gx.updateFloat3("vSphericalXX_ZZ", xx.xx.x - xx.zz.x, xx.xx.y - xx.zz.y, xx.xx.z - xx.zz.z), gx.updateFloat3("vSphericalYY_ZZ", xx.yy.x - xx.zz.x, xx.yy.y - xx.zz.y, xx.yy.z - xx.zz.z), gx.updateFloat3("vSphericalZZ", xx.zz.x, xx.zz.y, xx.zz.z), gx.updateFloat3("vSphericalXY", xx.xy.x, xx.xy.y, xx.xy.z), gx.updateFloat3("vSphericalYZ", xx.yz.x, xx.yz.y, xx.yz.z), gx.updateFloat3("vSphericalZX", xx.zx.x, xx.zx.y, xx.zx.z)
        } else zx && px.USEIRRADIANCEMAP && px.USE_IRRADIANCE_DOMINANT_DIRECTION && Px.irradianceTexture && gx.updateVector3("vReflectionDominantDirection", Px.irradianceTexture._dominantDirection);
        bx && gx.updateFloat3("vReflectionMicrosurfaceInfos", Px.getSize().width, Px.lodGenerationScale, Px.lodGenerationOffset)
      }
      sx && gx.updateColor3("vReflectionColor", Zx)
    }

    function vx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Zx && Fx.b.ReflectionTextureEnabled) {
        px.LODBASEDMICROSFURACE ? gx.setTexture("reflectionSampler", Zx) : (gx.setTexture("reflectionSampler", Zx._lodTextureMid || Zx), gx.setTexture("reflectionSamplerLow", Zx._lodTextureLow || Zx), gx.setTexture("reflectionSamplerHigh", Zx._lodTextureHigh || Zx)), px.USEIRRADIANCEMAP && gx.setTexture("irradianceSampler", Zx.irradianceTexture);
        const Ux = xx.iblCdfGenerator;
        Px && Ux && gx.setTexture("icdfSampler", Ux.getIcdfTexture())
      }
    }

    function dx(xx, px, gx) {
      px._needUVs = !0, px[gx] = !0, xx.optimizeUVAllocation && xx.getTextureMatrix().isIdentityAs3x2() ? (px[gx + "DIRECTUV"] = xx.coordinatesIndex + 1, px["MAINUV" + (xx.coordinatesIndex + 1)] = !0) : px[gx + "DIRECTUV"] = 0
    }

    function Yx(xx, px, gx) {
      const Zx = xx.getTextureMatrix();
      px.Dgx(gx + "Matrix", Zx)
    }

    function qx(xx, px, gx) {
      gx.BAKED_VERTEX_ANIMATION_TEXTURE && gx.INSTANCES && xx.push("bakedVertexAnimationSettingsInstanced")
    }

    function hx(xx, px, gx) {
      var Zx;
      if (px && xx && (xx.computeBonesUsingShaders && px._bonesComputationForcedToCPU && (xx.computeBonesUsingShaders = !1), xx.useBones && xx.computeBonesUsingShaders && xx.skeleton)) {
        const Px = xx.skeleton;
        if (Px.isUsingTextureForMatrices && px.getUniformIndex("boneTextureInfo") > -1) {
          const gx = Px.getTransformMatrixTexture(xx);
          px.setTexture("boneSampler", gx), px.setFloat2("boneTextureInfo", Px._textureWidth, Px._textureHeight)
        } else {
          const Ux = Px.getTransformMatrices(xx);
          Ux && (px.setMatrices("mBones", Ux), gx && xx.pG().prePassRenderer && xx.pG().prePassRenderer.getIndex(2) && (gx.previousBones[xx.uniqueId] || (gx.previousBones[xx.uniqueId] = Ux.slice()), px.setMatrices("mPreviousBones", gx.previousBones[xx.uniqueId]), Zx = Ux, gx.previousBones[xx.uniqueId].set(Zx)))
        }
      }
    }

    function nx(xx, px, gx, Zx, Px) {
      let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      xx._bindLight(px, gx, Zx, Px, Ux)
    }
    const ox = 4,
      Lx = new WeakMap;

    function Tx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Ux = Math.min(px.lightSources.length, Px);
      for (let bx = 0; bx < Ux; bx++) {
        nx(px.lightSources[bx], bx, xx, gx, "boolean" === typeof Zx ? Zx : Zx.SPECULARTERM, px.receiveShadows)
      }
    }

    function Cx(xx, px, gx, Zx) {
      gx.NUM_BONE_INFLUENCERS > 0 && (Zx.addCPUSkinningFallback(0, px), xx.push("matricesIndices"), xx.push("matricesWeights"), gx.NUM_BONE_INFLUENCERS > 4 && (xx.push("matricesIndicesExtra"), xx.push("matricesWeightsExtra")))
    }

    function Hx(xx, px) {
      (px.INSTANCES || px.THIN_INSTANCES) && Nx(xx, !!px.PREPASS_VELOCITY), px.INSTANCESCOLOR && xx.push("instanceColor")
    }

    function Bx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Px = 0;
      for (let Ux = 0; Ux < gx && xx["LIGHT" + Ux]; Ux++) Ux > 0 && (Px = Zx + Ux, px.addFallback(Px, "LIGHT" + Ux)), xx.SHADOWS || (xx["SHADOW" + Ux] && px.addFallback(Zx, "SHADOW" + Ux), xx["SHADOWPCF" + Ux] && px.addFallback(Zx, "SHADOWPCF" + Ux), xx["SHADOWPCSS" + Ux] && px.addFallback(Zx, "SHADOWPCSS" + Ux), xx["SHADOWPOISSON" + Ux] && px.addFallback(Zx, "SHADOWPOISSON" + Ux), xx["SHADOWESM" + Ux] && px.addFallback(Zx, "SHADOWESM" + Ux), xx["SHADOWCLOSEESM" + Ux] && px.addFallback(Zx, "SHADOWCLOSEESM" + Ux));
      return Px
    }

    function ex(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zx = arguments.length > 9 ? arguments[9] : void 0,
        kx = arguments.length > 10 ? arguments[10] : void 0;
      if (bx._areMiscDirty) {
        bx.LOGARITHMICDEPTH = gx, bx.POINTSIZE = Zx, bx.FOG = Px && function(xx, px) {
          return px.fogEnabled && xx.applyFog && 0 !== px.fogMode
        }(xx, px), bx.NONUNIFORMSCALING = xx.nonUniformScaling, bx.ALPHATEST = Ux, bx.DECAL_AFTER_DETAIL = Fx, bx.USE_VERTEX_PULLING = fx, bx.RIGHT_HANDED = px.useRightHandedSystem;
        const sx = fx ? zx?.geometry?.getIndexBuffer() : null,
          ax = !!zx && zx.isUnIndexed;
        bx.VERTEX_PULLING_USE_INDEX_BUFFER = !!sx && !ax, bx.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!sx || ax) && sx.is32Bits, bx.VERTEXOUTPUT_INVARIANT = !!kx
      }
    }

    function Xx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!xx.lightsEnabled || Zx) return !0;
      const Px = px.lightSources,
        Ux = Math.min(Px.length, gx);
      for (let bx = 0; bx < Ux; bx++)
        if (!Px[bx].areLightTexturesReady()) return !1;
      return !0
    }

    function yx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!gx._areLightsDirty) return gx._needNormals;
      const Fx = Ux;
      Ux = function(xx, px) {
        const gx = xx.uN().getCaps().maxUniformBuffersPerShaderStage;
        if (null == gx) return px;
        const Zx = Math.max(gx - ox, 1);
        return Math.min(px, Zx)
      }(xx, Ux);
      let fx = 0;
      const zx = {
        needNormals: gx._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (xx.lightsEnabled && !bx) {
        px.lightSources.length > Ux && Ux < Fx && function(xx, px, gx, Px) {
          let Ux = Lx.get(xx);
          Ux || (Ux = new Set, Lx.set(xx, Ux)), Ux.has(Px) || (Ux.add(Px), Zx.c.Warn(`maxSimultaneousLights is ${px} but this engine supports at most ${gx} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Px} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Px+ox} uniform buffers, over the device limit of ${xx.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${gx}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${gx} or less to silence this warning.`))
        }(xx.uN(), Fx, Ux, Math.min(px.lightSources.length, Fx));
        for (const Zx of px.lightSources)
          if (Jx(xx, px, Zx, fx, gx, Px, zx), fx++, fx === Ux) break
      }
      gx.SPECULARTERM = zx.specularEnabled, gx.SHADOWS = zx.shadowEnabled;
      const kx = Math.max(Ux, gx.MAXLIGHTCOUNT || 0);
      for (let Zx = fx; Zx < kx; Zx++) void 0 !== gx["LIGHT" + Zx] && (gx["LIGHT" + Zx] = !1, gx["HEMILIGHT" + Zx] = !1, gx["POINTLIGHT" + Zx] = !1, gx["DIRLIGHT" + Zx] = !1, gx["SPOTLIGHT" + Zx] = !1, gx["AREALIGHT" + Zx] = !1, gx["CLUSTLIGHT" + Zx] = !1, gx["SHADOW" + Zx] = !1, gx["SHADOWCSM" + Zx] = !1, gx["SHADOWCSMDEBUG" + Zx] = !1, gx["SHADOWCSMNUM_CASCADES" + Zx] = !1, gx["SHADOWCSMUSESHADOWMAXZ" + Zx] = !1, gx["SHADOWCSMNOBLEND" + Zx] = !1, gx["SHADOWCSM_RIGHTHANDED" + Zx] = !1, gx["SHADOWPCF" + Zx] = !1, gx["SHADOWPCSS" + Zx] = !1, gx["SHADOWPOISSON" + Zx] = !1, gx["SHADOWESM" + Zx] = !1, gx["SHADOWCLOSEESM" + Zx] = !1, gx["SHADOWCUBE" + Zx] = !1, gx["SHADOWLOWQUALITY" + Zx] = !1, gx["SHADOWMEDIUMQUALITY" + Zx] = !1);
      gx.LIGHTCOUNT = fx, gx.MAXLIGHTCOUNT = Ux;
      const sx = xx.uN().getCaps();
      return void 0 === gx.SHADOWFLOAT && (zx.needRebuild = !0), gx.SHADOWFLOAT = zx.shadowEnabled && (sx.textureFloatRender && sx.textureFloatLinearFiltering || sx.textureHalfFloatRender && sx.textureHalfFloatLinearFiltering), gx.LIGHTMAPEXCLUDED = zx.lightmapMode, zx.needRebuild && gx.rebuild(), zx.needNormals
    }

    function Dx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (px && Fx.b.ReflectionTextureEnabled) {
        if (!px.isReadyOrNotBlocking()) return !1;
        gx._needNormals = !0, gx.REFLECTION = !0, gx.GAMMAREFLECTION = px.gammaSpace, gx.RGBDREFLECTION = px.isRGBD, gx.LODINREFLECTIONALPHA = px.lodLevelInAlpha, gx.LINEARSPECULARREFLECTION = px.linearSpecularLOD, gx.USEIRRADIANCEMAP = !1, gx.LODBASEDMICROSFURACE = xx.uN().getCaps().textureLOD;
        const bx = xx.uN();
        switch (Zx && Px > 0 ? (gx.NUM_SAMPLES = "" + Px, bx._features.needTypeSuffixInShaderConstants && (gx.NUM_SAMPLES = gx.NUM_SAMPLES + "u"), gx.REALTIME_FILTERING = !0, xx.iblCdfGenerator && (gx.IBL_CDF_FILTERING = !0)) : gx.REALTIME_FILTERING = !1, gx.INVERTCUBICMAP = 6 === px.coordinatesMode, gx.REFLECTIONMAP_3D = px.isCube, gx.REFLECTIONMAP_OPPOSITEZ = gx.REFLECTIONMAP_3D && xx.useRightHandedSystem ? !px.invertZ : px.invertZ, gx.REFLECTIONMAP_CUBIC = !1, gx.REFLECTIONMAP_EXPLICIT = !1, gx.REFLECTIONMAP_PLANAR = !1, gx.REFLECTIONMAP_PROJECTION = !1, gx.REFLECTIONMAP_SKYBOX = !1, gx.REFLECTIONMAP_SPHERICAL = !1, gx.REFLECTIONMAP_EQUIRECTANGULAR = !1, gx.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, gx.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, px.coordinatesMode) {
          case 0:
            gx.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            gx.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            gx.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            gx.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            gx.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            gx.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            gx.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            gx.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            gx.REFLECTIONMAP_CUBIC = !0, gx.USE_LOCAL_REFLECTIONMAP_CUBIC = !!px.boundingBoxSize
        }
        5 !== px.coordinatesMode && (px.irradianceTexture ? (gx.USEIRRADIANCEMAP = !0, gx.USESPHERICALFROMREFLECTIONMAP = !1, gx.USESPHERICALINVERTEX = !1, px.irradianceTexture._dominantDirection ? gx.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : gx.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : px.isCube && (gx.USESPHERICALFROMREFLECTIONMAP = !0, gx.USEIRRADIANCEMAP = !1, gx.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, gx.USESPHERICALINVERTEX = Ux))
      } else gx.REFLECTION = !1, gx.REFLECTIONMAP_3D = !1, gx.REFLECTIONMAP_SPHERICAL = !1, gx.REFLECTIONMAP_PLANAR = !1, gx.REFLECTIONMAP_CUBIC = !1, gx.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, gx.REFLECTIONMAP_PROJECTION = !1, gx.REFLECTIONMAP_SKYBOX = !1, gx.REFLECTIONMAP_EXPLICIT = !1, gx.REFLECTIONMAP_EQUIRECTANGULAR = !1, gx.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, gx.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, gx.INVERTCUBICMAP = !1, gx.USESPHERICALFROMREFLECTIONMAP = !1, gx.USEIRRADIANCEMAP = !1, gx.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, gx.USESPHERICALINVERTEX = !1, gx.REFLECTIONMAP_OPPOSITEZ = !1, gx.LODINREFLECTIONALPHA = !1, gx.GAMMAREFLECTION = !1, gx.RGBDREFLECTION = !1, gx.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Jx(xx, px, gx, Zx, Px, bx, Fx) {
      switch (Fx.needNormals = !0, void 0 === Px["LIGHT" + Zx] && (Fx.needRebuild = !0), Px["LIGHT" + Zx] = !0, Px["SPOTLIGHT" + Zx] = !1, Px["HEMILIGHT" + Zx] = !1, Px["POINTLIGHT" + Zx] = !1, Px["DIRLIGHT" + Zx] = !1, Px["AREALIGHT" + Zx] = !1, Px["CLUSTLIGHT" + Zx] = !1, gx.prepareLightSpecificDefines(Px, Zx), Px["LIGHT_FALLOFF_PHYSICAL" + Zx] = !1, Px["LIGHT_FALLOFF_GLTF" + Zx] = !1, Px["LIGHT_FALLOFF_STANDARD" + Zx] = !1, gx.falloffType) {
        case Ux.b.FALLOFF_GLTF:
          Px["LIGHT_FALLOFF_GLTF" + Zx] = !0;
          break;
        case Ux.b.FALLOFF_PHYSICAL:
          Px["LIGHT_FALLOFF_PHYSICAL" + Zx] = !0;
          break;
        case Ux.b.FALLOFF_STANDARD:
          Px["LIGHT_FALLOFF_STANDARD" + Zx] = !0
      }
      if (bx && !gx.specular.equalsFloats(0, 0, 0) && (Fx.specularEnabled = !0), Px["SHADOW" + Zx] = !1, Px["SHADOWCSM" + Zx] = !1, Px["SHADOWCSMDEBUG" + Zx] = !1, Px["SHADOWCSMNUM_CASCADES" + Zx] = !1, Px["SHADOWCSMUSESHADOWMAXZ" + Zx] = !1, Px["SHADOWCSMNOBLEND" + Zx] = !1, Px["SHADOWCSM_RIGHTHANDED" + Zx] = !1, Px["SHADOWPCF" + Zx] = !1, Px["SHADOWPCSS" + Zx] = !1, Px["SHADOWPOISSON" + Zx] = !1, Px["SHADOWESM" + Zx] = !1, Px["SHADOWCLOSEESM" + Zx] = !1, Px["SHADOWCUBE" + Zx] = !1, Px["SHADOWLOWQUALITY" + Zx] = !1, Px["SHADOWMEDIUMQUALITY" + Zx] = !1, px && px.receiveShadows && xx.shadowsEnabled && gx.shadowEnabled) {
        const px = gx.getShadowGenerator(xx.activeCamera) ?? gx.getShadowGenerator();
        if (px) {
          const xx = px.getShadowMap();
          xx && xx.renderList && xx.renderList.length > 0 && (Fx.shadowEnabled = !0, px.prepareDefines(Px, Zx))
        }
      }
      gx.lightmapMode != Ux.b.LIGHTMAP_DEFAULT ? (Fx.lightmapMode = !0, Px["LIGHTMAPEXCLUDED" + Zx] = !0, Px["LIGHTMAPNOSPECULAR" + Zx] = gx.lightmapMode == Ux.b.LIGHTMAP_SHADOWSONLY) : (Px["LIGHTMAPEXCLUDED" + Zx] = !1, Px["LIGHTMAPNOSPECULAR" + Zx] = !1)
    }

    function Qx(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fx = function(xx, px) {
          let gx = !1;
          if (xx.activeCamera) {
            const Zx = px.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Px = px.CAMERA_PERSPECTIVE ? 1 : 0,
              Ux = 1 === xx.activeCamera.mode ? 1 : 0,
              bx = 0 === xx.activeCamera.mode ? 1 : 0;
            (Zx ^ Ux || Px ^ bx) && (px.CAMERA_ORTHOGRAPHIC = 1 === Ux, px.CAMERA_PERSPECTIVE = 1 === bx, gx = !0)
          }
          return gx
        }(xx, Zx);
      !1 !== Ux && (fx = (0, bx.i)(gx, xx, Zx)), Zx.DEPTHPREPASS !== !px.getColorWrite() && (Zx.DEPTHPREPASS = !Zx.DEPTHPREPASS, fx = !0), Zx.INSTANCES !== Px && (Zx.INSTANCES = Px, fx = !0), Zx.THIN_INSTANCES !== Fx && (Zx.THIN_INSTANCES = Fx, fx = !0), fx && Zx.markAsUnprocessed()
    }
    const Kx = 40,
      Wx = 64,
      tx = new WeakMap,
      Ox = new WeakSet;

    function Vx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!px._areAttributesDirty && px._needNormals === px._normals && px._needUVs === px._uvs) return !1;
      px._normals = px._needNormals, px._uvs = px._needUVs, px.NORMAL = px._needNormals && xx.isVerticesDataPresent("normal"), px._needNormals && xx.isVerticesDataPresent("tangent") && (px.TANGENT = !0);
      for (let Zx = 1; Zx <= 6; ++Zx) px["UV" + Zx] = !!px._needUVs && xx.isVerticesDataPresent(`uv${1===Zx?"":Zx}`);
      if (gx) {
        const gx = xx.useVertexColors && xx.isVerticesDataPresent("color");
        px.VERTEXCOLOR = gx, px.VERTEXALPHA = xx.hasVertexAlpha && gx && bx
      }
      return xx.isVerticesDataPresent("instanceColor") && (xx.Vzx || xx.hasThinInstances) && (px.INSTANCESCOLOR = !0), Px && function(xx, px) {
        if (xx.useBones && xx.computeBonesUsingShaders && xx.skeleton) {
          px.NUM_BONE_INFLUENCERS = xx.numBoneInfluencers;
          const gx = void 0 !== px.BONETEXTURE;
          if (xx.skeleton.isUsingTextureForMatrices && gx) px.BONETEXTURE = !0;
          else {
            px.BonesPerMesh = xx.skeleton.bones.length + 1, px.BONETEXTURE = !gx && void 0;
            const Px = xx.pG(),
              Ux = Px.prePassRenderer;
            if (Ux && Ux.enabled) {
              const gx = -1 === Ux.excludedSkinnedMesh.indexOf(xx);
              px.BONES_VELOCITY_ENABLED = gx
            }
            const bx = !0 === px.MULTIVIEW,
              Fx = 2 * px.BonesPerMesh + (bx ? 1 : 0);
            if (tx.get(xx.skeleton) !== Fx) {
              tx.set(xx.skeleton, Fx);
              const gx = Px.uN().getCaps().maxVertexUniformVectors;
              if (gx && !Ox.has(xx.skeleton)) {
                const Px = 4 * px.BonesPerMesh,
                  Ux = bx ? Wx : Kx,
                  Fx = Math.max(gx - Ux, 0);
                (Px > Fx || bx && 3 * Px > gx) && (Ox.add(xx.skeleton), Zx.c.Warn(`Skeleton "${xx.skeleton.name}": ${xx.skeleton.bones.length} bones stored as vertex uniforms use ${Px} of ~${Fx} usable uniform vectors${bx?" (multiview)":""} on a device reporting ${gx}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else px.NUM_BONE_INFLUENCERS = 0, px.BonesPerMesh = 0, void 0 !== px.BONETEXTURE && (px.BONETEXTURE = !1)
      }(xx, px), Ux && function(xx, px) {
        const gx = xx.morphTargetManager;
        gx ? (px.MORPHTARGETS_UV = gx.supportsUVs && px.UV1, px.MORPHTARGETS_UV2 = gx.supportsUV2s && px.UV2, px.MORPHTARGETS_TANGENT = gx.supportsTangents && px.TANGENT, px.MORPHTARGETS_NORMAL = gx.supportsNormals && px.NORMAL, px.MORPHTARGETS_POSITION = gx.supportsPositions, px.MORPHTARGETS_COLOR = gx.supportsColors, px.MORPHTARGETTEXTURE_HASUVS = gx.hasUVs, px.MORPHTARGETTEXTURE_HASUV2S = gx.hasUV2s, px.MORPHTARGETTEXTURE_HASTANGENTS = gx.hasTangents, px.MORPHTARGETTEXTURE_HASNORMALS = gx.hasNormals, px.MORPHTARGETTEXTURE_HASPOSITIONS = gx.hasPositions, px.MORPHTARGETTEXTURE_HASCOLORS = gx.hasColors, px.NUM_MORPH_INFLUENCERS = gx.numMaxInfluencers || gx.numInfluencers, px.MORPHTARGETS = px.NUM_MORPH_INFLUENCERS > 0, px.MORPHTARGETS_TEXTURE = gx.isUsingTextureForTargets) : (px.MORPHTARGETS_UV = !1, px.MORPHTARGETS_UV2 = !1, px.MORPHTARGETS_TANGENT = !1, px.MORPHTARGETS_NORMAL = !1, px.MORPHTARGETS_POSITION = !1, px.MORPHTARGETS_COLOR = !1, px.MORPHTARGETTEXTURE_HASUVS = !1, px.MORPHTARGETTEXTURE_HASUV2S = !1, px.MORPHTARGETTEXTURE_HASTANGENTS = !1, px.MORPHTARGETTEXTURE_HASNORMALS = !1, px.MORPHTARGETTEXTURE_HASPOSITIONS = !1, px.MORPHTARGETTEXTURE_HAS_COLORS = !1, px.MORPHTARGETS = !1, px.NUM_MORPH_INFLUENCERS = 0)
      }(xx, px), Fx && function(xx, px) {
        const gx = xx.bakedVertexAnimationManager;
        px.BAKED_VERTEX_ANIMATION_TEXTURE = !(!gx || !gx.isEnabled)
      }(xx, px), !0
    }

    function Mx(xx, px) {
      if (xx.activeCamera) {
        const gx = px.MULTIVIEW;
        px.MULTIVIEW = null !== xx.activeCamera.outputRenderTarget && xx.activeCamera.outputRenderTarget.getViewCount() > 1, px.MULTIVIEW != gx && px.markAsUnprocessed()
      }
    }

    function Gx(xx, px, gx) {
      const Zx = px.ORDER_INDEPENDENT_TRANSPARENCY,
        Px = px.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      px.ORDER_INDEPENDENT_TRANSPARENCY = xx.useOrderIndependentTransparency && gx, px.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !xx.uN().getCaps().textureFloatLinearFiltering, Zx === px.ORDER_INDEPENDENT_TRANSPARENCY && Px === px.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || px.markAsUnprocessed()
    }

    function Sx(xx, px, gx) {
      const Zx = px.PREPASS;
      if (!px._arePrePassDirty) return;
      const Px = [{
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
      if (xx.prePassRenderer && xx.prePassRenderer.enabled && gx) {
        px.PREPASS = !0, px.SCENE_MRT_COUNT = xx.prePassRenderer.mrtCount, px.PREPASS_NORMAL_WORLDSPACE = xx.prePassRenderer.generateNormalsInWorldSpace, px.PREPASS_COLOR = !0, px.PREPASS_COLOR_INDEX = 0;
        for (let gx = 0; gx < Px.length; gx++) {
          const Zx = xx.prePassRenderer.getIndex(Px[gx].type); - 1 !== Zx ? (px[Px[gx].define] = !0, px[Px[gx].index] = Zx) : px[Px[gx].define] = !1
        }
      } else {
        px.PREPASS = !1;
        for (let xx = 0; xx < Px.length; xx++) px[Px[xx].define] = !1
      }
      px.PREPASS != Zx && (px.markAsUnprocessed(), px.markAsImageProcessingDirty())
    }

    function ux(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        zx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Px && Px.push("Light" + xx), Ux || (px.push("vLightData" + xx, "vLightDiffuse" + xx, "vLightSpecular" + xx, "vLightDirection" + xx, "vLightWidth" + xx, "vLightHeight" + xx, "vLightFalloff" + xx, "vLightGround" + xx, "vSliceData" + xx, "vSliceRanges" + xx, "lightMatrix" + xx, "shadowsInfo" + xx, "depthValues" + xx), gx.push("shadowTexture" + xx), gx.push("depthTexture" + xx), px.push("viewFrustumZ" + xx, "cascadeBlendFactor" + xx, "lightSizeUVCorrection" + xx, "depthCorrection" + xx, "penumbraDarkness" + xx, "frustumLengths" + xx), Zx && (gx.push("projectionLightTexture" + xx), px.push("textureProjectionMatrix" + xx)), bx && gx.push("iesLightTexture" + xx), fx && gx.push("rectAreaLightEmissionTexture" + xx), Fx && (gx.push("lightDataTexture" + xx), zx || gx.push("tileMaskTexture" + xx)))
    }

    function ix(xx, px, gx) {
      const Zx = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      gx && Zx.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), xx.push(...Zx);
      px.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function rx(xx, px, gx) {
      let Zx, Px, Ux = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        bx = null;
      if (xx.uniformsNames) {
        const Fx = xx;
        Zx = Fx.uniformsNames, Px = Fx.uniformBuffersNames, px = Fx.samplers, gx = Fx.defines, Ux = Fx.maxSimultaneousLights || 0, bx = Fx.shaderLanguage ?? null
      } else Zx = xx, px || (px = []);
      for (let Fx = 0; Fx < Ux && gx["LIGHT" + Fx]; Fx++) ux(Fx, Zx, px, gx["PROJECTEDLIGHTTEXTURE" + Fx], Px, !1, gx["IESLIGHTTEXTURE" + Fx], gx["CLUSTLIGHT" + Fx], gx["RECTAREALIGHTEMISSIONTEXTURE" + Fx], 1 === bx);
      gx.NUM_MORPH_INFLUENCERS && (Zx.push("morphTargetInfluences"), Zx.push("morphTargetCount")), gx.BAKED_VERTEX_ANIMATION_TEXTURE && (Zx.push("bakedVertexAnimationSettings"), Zx.push("bakedVertexAnimationTextureSizeInverted"), Zx.push("bakedVertexAnimationTime"), px.push("bakedVertexAnimationTexture"))
    }

    function mx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      xx.addUniform("vReflectionInfos", 2), xx.addUniform("reflectionMatrix", 16), px && xx.addUniform("vReflectionMicrosurfaceInfos", 3), gx && (xx.addUniform("vReflectionPosition", 3), xx.addUniform("vReflectionSize", 3)), Zx && (xx.addUniform("vReflectionFilteringInfo", 2), xx.addUniform("vReflectionDominantDirection", 3)), Ux && xx.addUniform("vReflectionColor", 3), Px && (xx.addUniform("vSphericalL00", 3), xx.addUniform("vSphericalL1_1", 3), xx.addUniform("vSphericalL10", 3), xx.addUniform("vSphericalL11", 3), xx.addUniform("vSphericalL2_2", 3), xx.addUniform("vSphericalL2_1", 3), xx.addUniform("vSphericalL20", 3), xx.addUniform("vSphericalL21", 3), xx.addUniform("vSphericalL22", 3), xx.addUniform("vSphericalX", 3), xx.addUniform("vSphericalY", 3), xx.addUniform("vSphericalZ", 3), xx.addUniform("vSphericalXX_ZZ", 3), xx.addUniform("vSphericalYY_ZZ", 3), xx.addUniform("vSphericalZZ", 3), xx.addUniform("vSphericalXY", 3), xx.addUniform("vSphericalYZ", 3), xx.addUniform("vSphericalZX", 3))
    }
  },
  44447: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(40666),
      Px = gx(44391);
    class Ux extends Px.b {
      constructor(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(xx, px, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Zx.b, this._storeEffectOnSubMeshes = gx
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(xx, px) {
        return !!xx && (!this._storeEffectOnSubMeshes || (!xx.iH || 0 === xx.iH.length || this.isReadyForSubMesh(xx, xx.iH[0], px)))
      }
      _isReadyForSubMesh(xx) {
        const px = xx.materialDefines;
        return !(this.checkReadyOnEveryCall || !xx.effect || !px || px._renderId !== this.pG().getRenderId())
      }
      bindOnlyWorldMatrix(xx) {
        this._activeEffect.setMatrix("world", xx)
      }
      bindOnlyNormalMatrix(xx) {
        this._activeEffect.setMatrix("normalMatrix", xx)
      }
      bind(xx, px) {
        px && this.bindForSubMesh(xx, px, px.iH[0])
      }
      _afterBind(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(xx, px, gx), this.pG()._cachedEffect = px, gx ? gx._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return gx._drawWrapper._forceRebindOnNextCall || xx.isCachedMaterialInvalid(this, px, Zx)
      }
      dispose(xx, px, gx) {
        this._activeEffect = void 0, super.dispose(xx, px, gx)
      }
    }
  },
  44474: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      c: () => Px
    });
    const Zx = new WeakMap;

    function Px(xx) {
      const px = xx.getVertexBuffers();
      if (!px) return null;
      let gx = Zx.get(xx);
      if (gx) {
        let xx = !1;
        for (const Zx in px)
          if (!gx.has(Zx)) {
            xx = !0;
            break
          } if (!xx) return gx
      } else gx = new Map, Zx.set(xx, gx);
      for (const Zx in px) {
        const xx = px[Zx];
        if (xx) {
          const px = xx.byteOffset,
            Px = xx.byteStride,
            Ux = xx.type,
            bx = xx.normalized;
          gx.set(Zx, {
            offset: px,
            stride: Px,
            type: Ux,
            normalized: bx
          })
        }
      }
      return gx
    }

    function Ux(xx, px) {
      px.forEach(((px, gx) => {
        const Zx = `vp_${gx}_info`;
        xx.setFloat4(Zx, px.offset, px.stride, px.type, px.normalized ? 1 : 0)
      }))
    }
  },
  44417: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      g: () => fx
    });
    var Zx = gx(44117),
      Px = gx(40666),
      Ux = gx(44122);
    let bx = (() => {
      var xx;
      let px, gx, Px = [];
      return xx = class {
        static extractMinAndMaxIndexed(xx, px, gx, Zx, Px, Ux) {
          for (let bx = gx; bx < gx + Zx; bx++) {
            const gx = 3 * px[bx],
              Zx = xx[gx],
              Fx = xx[gx + 1],
              fx = xx[gx + 2];
            Px.minimizeInPlaceFromFloats(Zx, Fx, fx), Ux.maximizeInPlaceFromFloats(Zx, Fx, fx)
          }
        }
        static extractMinAndMax(xx, px, gx, Zx, Px, Ux) {
          for (let bx = px, Fx = px * Zx; bx < px + gx; bx++, Fx += Zx) {
            const px = xx[Fx],
              gx = xx[Fx + 1],
              Zx = xx[Fx + 2];
            Px.minimizeInPlaceFromFloats(px, gx, Zx), Ux.maximizeInPlaceFromFloats(px, gx, Zx)
          }
        }
      }, (() => {
        const bx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        px = [Ux.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], gx = [Ux.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Zx.h)(xx, null, px, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: xx => "extractMinAndMaxIndexed" in xx,
            get: xx => xx.extractMinAndMaxIndexed
          },
          metadata: bx
        }, null, Px), (0, Zx.h)(xx, null, gx, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: xx => "extractMinAndMax" in xx,
            get: xx => xx.extractMinAndMax
          },
          metadata: bx
        }, null, Px), bx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bx
        }), (0, Zx.l)(xx, Px)
      })(), xx
    })();

    function Fx(xx, px, gx, Zx) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Fx = new Px.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        fx = new Px.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return bx.extractMinAndMaxIndexed(xx, px, gx, Zx, Fx, fx), Ux && (Fx.x -= Fx.x * Ux.x + Ux.y, Fx.y -= Fx.y * Ux.x + Ux.y, Fx.z -= Fx.z * Ux.x + Ux.y, fx.x += fx.x * Ux.x + Ux.y, fx.y += fx.y * Ux.x + Ux.y, fx.z += fx.z * Ux.x + Ux.y), {
        minimum: Fx,
        maximum: fx
      }
    }

    function fx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Ux = arguments.length > 4 ? arguments[4] : void 0;
      const Fx = new Px.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        fx = new Px.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ux || (Ux = 3), bx.extractMinAndMax(xx, px, gx, Ux, Fx, fx), Zx && (Fx.x -= Fx.x * Zx.x + Zx.y, Fx.y -= Fx.y * Zx.x + Zx.y, Fx.z -= Fx.z * Zx.x + Zx.y, fx.x += fx.x * Zx.x + Zx.y, fx.y += fx.y * Zx.x + Zx.y, fx.z += fx.z * Zx.x + Zx.y), {
        minimum: Fx,
        maximum: fx
      }
    }
  },
  44397: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx
    });
    var Zx, Px = gx(44259),
      Ux = gx(44401),
      bx = gx(44403),
      Fx = gx(44417),
      fx = gx(44422),
      zx = gx(44002);
    class kx {
      get materialDefines() {
        const xx = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof xx ? null : xx
      }
      set materialDefines(xx) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = xx
      }
      _getDrawWrapper(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx = xx ?? this._engine.currentRenderPassId;
        let gx = this._drawWrappers[xx];
        return !gx && px && (this._drawWrappers[xx] = gx = new fx.e(this._mesh.pG().uN())), gx
      }
      _removeDrawWrapper(xx) {
        let px = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[xx]?.dispose(px), this._drawWrappers[xx] = void 0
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
      _setMainDrawWrapperOverride(xx) {
        this._mainDrawWrapperOverride = xx
      }
      setEffect(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Px = this._drawWrapper;
        Px.setEffect(xx, px, Zx), void 0 !== gx && (Px.materialContext = gx), xx || (Px.defines = null, Px.materialContext = void 0)
      }
      resetDrawCache(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== xx) return void this._removeDrawWrapper(xx, !0, px);
          for (const xx of this._drawWrappers) xx?.dispose(px)
        }
        this._drawWrappers = []
      }
      static AddToMesh(xx, px, gx, Zx, Px, Ux, bx) {
        return new kx(xx, px, gx, Zx, Px, Ux, bx, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = xx, this.verticesStart = px, this.verticesCount = gx, this.indexStart = Zx, this.indexCount = Px, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Ux, this._renderingMesh = bx || Ux, fx && Ux.iH.push(this), this._engine = this._mesh.pG().uN(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Ux.iH.length - 1, Fx && (this.refreshBoundingInfo(), Ux.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      Wm() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.Wm() : this._boundingInfo
      }
      setBoundingInfo(xx) {
        return this._boundingInfo = xx, this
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
        const xx = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return xx || this._renderingMesh
      }
      jN() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const px = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!px) return xx && this._mesh.pG()._hasDefaultMaterial ? this._mesh.pG().defaultMaterial : null;
        if (this._isMultiMaterial(px)) {
          const xx = px.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== xx && (this._currentMaterial = xx, this.resetDrawCache()), xx
        }
        return px
      }
      _isMultiMaterial(xx) {
        return void 0 !== xx.getSubMaterial
      }
      refreshBoundingInfo() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (xx || (xx = this._renderingMesh.getVerticesData(Px.h.PositionKind)), !xx) return this._boundingInfo = this._mesh.Wm(), this;
        const px = this._renderingMesh.qbx();
        let gx;
        if (0 === this.indexStart && this.indexCount === px.length) {
          const xx = this._renderingMesh.Wm();
          gx = {
            minimum: xx.minimum.clone(),
            maximum: xx.maximum.clone()
          }
        } else gx = (0, Fx.c)(xx, px, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(gx.minimum, gx.maximum) : this._boundingInfo = new bx.d(gx.minimum, gx.maximum), this
      }
      _checkCollision(xx) {
        return this.Wm()._checkCollision(xx)
      }
      updateBoundingInfo(xx) {
        let px = this.Wm();
        return px || (this.refreshBoundingInfo(), px = this.Wm()), px && px.update(xx), this
      }
      isInFrustum(xx) {
        const px = this.Wm();
        return !!px && px.isInFrustum(xx, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(xx) {
        const px = this.Wm();
        return !!px && px.isCompletelyInFrustum(xx)
      }
      render(xx) {
        return this._renderingMesh.render(this, xx, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(xx, px) {
        if (!this._linesIndexBuffer) {
          const gx = 6 * Math.floor(this.indexCount / 3),
            Zx = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(gx) : new Uint16Array(gx);
          let Px = 0;
          if (0 === xx.length)
            for (let xx = this.indexStart; xx < this.indexStart + this.indexCount; xx += 3) Zx[Px++] = xx, Zx[Px++] = xx + 1, Zx[Px++] = xx + 1, Zx[Px++] = xx + 2, Zx[Px++] = xx + 2, Zx[Px++] = xx;
          else
            for (let px = this.indexStart; px < this.indexStart + this.indexCount; px += 3) Zx[Px++] = xx[px], Zx[Px++] = xx[px + 1], Zx[Px++] = xx[px + 1], Zx[Px++] = xx[px + 2], Zx[Px++] = xx[px + 2], Zx[Px++] = xx[px];
          this._linesIndexBuffer = px.createIndexBuffer(Zx), this._linesIndexCount = Zx.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(xx) {
        const px = this.Wm();
        return !!px && xx.intersectsBox(px.boundingBox)
      }
      intersects(xx, px, gx, Zx, Px) {
        const Ux = this.jN();
        if (!Ux) return null;
        let bx = 3,
          Fx = !1;
        switch (Ux.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            bx = 1, Fx = !0
        }
        return 4 === Ux.fillMode ? gx.length ? this._intersectLines(xx, px, gx, this._mesh.intersectionThreshold, Zx) : this._intersectUnIndexedLines(xx, px, gx, this._mesh.intersectionThreshold, Zx) : !gx.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(xx, px, gx, Zx, Px) : this._intersectTriangles(xx, px, gx, bx, Fx, Zx, Px)
      }
      _intersectLines(xx, px, gx, Zx, Px) {
        let bx = null;
        for (let Fx = this.indexStart; Fx < this.indexStart + this.indexCount; Fx += 2) {
          const fx = px[gx[Fx]],
            zx = px[gx[Fx + 1]],
            kx = xx.intersectionSegment(fx, zx, Zx);
          if (!(kx < 0) && ((Px || !bx || kx < bx.distance) && (bx = new Ux.d(null, null, kx), bx.faceId = Fx / 2, Px))) break
        }
        return bx
      }
      _intersectUnIndexedLines(xx, px, gx, Zx, Px) {
        let bx = null;
        for (let Fx = this.verticesStart; Fx < this.verticesStart + this.verticesCount; Fx += 2) {
          const gx = px[Fx],
            fx = px[Fx + 1],
            zx = xx.intersectionSegment(gx, fx, Zx);
          if (!(zx < 0) && ((Px || !bx || zx < bx.distance) && (bx = new Ux.d(null, null, zx), bx.faceId = Fx / 2, Px))) break
        }
        return bx
      }
      _intersectTriangles(xx, px, gx, Zx, Px, Ux, bx) {
        let Fx = null,
          fx = -1;
        for (let zx = this.indexStart; zx < this.indexStart + this.indexCount - (3 - Zx); zx += Zx) {
          fx++;
          const Zx = gx[zx],
            kx = gx[zx + 1],
            sx = gx[zx + 2];
          if (Px && 4294967295 === sx) {
            zx += 2;
            continue
          }
          const ax = px[Zx],
            wx = px[kx],
            Nx = px[sx];
          if (!ax || !wx || !Nx) continue;
          if (bx && !bx(ax, wx, Nx, xx, Zx, kx, sx)) continue;
          const lx = xx.intersectsTriangle(ax, wx, Nx);
          if (lx) {
            if (lx.distance < 0) continue;
            if ((Ux || !Fx || lx.distance < Fx.distance) && (Fx = lx, Fx.faceId = fx, Ux)) break
          }
        }
        return Fx
      }
      _intersectUnIndexedTriangles(xx, px, gx, Zx, Px) {
        let Ux = null;
        for (let bx = this.verticesStart; bx < this.verticesStart + this.verticesCount; bx += 3) {
          const gx = px[bx],
            Fx = px[bx + 1],
            fx = px[bx + 2];
          if (Px && !Px(gx, Fx, fx, xx, -1, -1, -1)) continue;
          const zx = xx.intersectsTriangle(gx, Fx, fx);
          if (zx) {
            if (zx.distance < 0) continue;
            if ((Zx || !Ux || zx.distance < Ux.distance) && (Ux = zx, Ux.faceId = bx / 3, Zx)) break
          }
        }
        return Ux
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(xx, px) {
        const gx = new kx(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, xx, px, !1);
        if (!this.IsGlobal) {
          const xx = this.Wm();
          if (!xx) return gx;
          gx._boundingInfo = new bx.d(xx.minimum, xx.maximum)
        }
        return gx
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.pG().uN()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const px = this._mesh.iH.indexOf(this);
        this._mesh.iH.splice(px, 1), this.resetDrawCache(void 0, xx)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(xx, px, gx, Zx, Px) {
        let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = Number.MAX_VALUE,
          Fx = -Number.MAX_VALUE;
        const fx = (Px || Zx).qbx();
        for (let zx = px; zx < px + gx; zx++) {
          const xx = fx[zx];
          xx < bx && (bx = xx), xx > Fx && (Fx = xx)
        }
        return new kx(xx, bx, Fx - bx + 1, px, gx, Zx, Px, Ux)
      }
    }(Zx = kx.prototype).projectToRef ?? (Zx.projectToRef = (0, zx.l)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);