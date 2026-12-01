export const id = 304;
export const ids = [304];
export const modules = {
  43053: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox) {
        this.bu = xx, this.bv = Hx, this.distance = Ox, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43064: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(39444),
      Kx = Ox(39428),
      hx = Ox(39437);
    class cx {
      constructor(xx, Hx, Ox) {
        this.vectors = (0, rx.b)(8, Kx.n.Zero), this.center = Kx.n.Zero(), this.centerWorld = Kx.n.Zero(), this.extendSize = Kx.n.Zero(), this.extendSizeWorld = Kx.n.Zero(), this.directions = (0, rx.b)(3, Kx.n.Zero), this.vectorsWorld = (0, rx.b)(8, Kx.n.Zero), this.minimumWorld = Kx.n.Zero(), this.maximumWorld = Kx.n.Zero(), this.minimum = Kx.n.Zero(), this.maximum = Kx.n.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(xx, Hx, Ox)
      }
      reConstruct(xx, Hx, Ox) {
        const rx = xx.x,
          hx = xx.y,
          cx = xx.z,
          Jx = Hx.x,
          tx = Hx.y,
          Sx = Hx.z,
          Dx = this.vectors;
        this.minimum.BHx(rx, hx, cx), this.maximum.BHx(Jx, tx, Sx), Dx[0].BHx(rx, hx, cx), Dx[1].BHx(Jx, tx, Sx), Dx[2].BHx(Jx, hx, cx), Dx[3].BHx(rx, tx, cx), Dx[4].BHx(rx, hx, Sx), Dx[5].BHx(Jx, tx, cx), Dx[6].BHx(rx, tx, Sx), Dx[7].BHx(Jx, hx, Sx), Hx.addToRef(xx, this.center).scaleInPlace(.5), Hx.subtractToRef(xx, this.extendSize).scaleInPlace(.5), this._worldMatrix = Ox || Kx.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(xx) {
        const Hx = cx._TmpVector3,
          Ox = this.maximum.subtractToRef(this.minimum, Hx[0]),
          rx = Ox.length();
        Ox.normalizeFromLength(rx);
        const Kx = rx * xx,
          hx = Ox.scaleInPlace(.5 * Kx),
          Jx = this.center.subtractToRef(hx, Hx[1]),
          tx = this.center.addToRef(hx, Hx[2]);
        return this.reConstruct(Jx, tx, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(xx) {
        const Hx = this.minimumWorld,
          Ox = this.maximumWorld,
          rx = this.directions,
          hx = this.vectorsWorld,
          cx = this.vectors;
        if (xx.isIdentity()) {
          Hx.xR(this.minimum), Ox.xR(this.maximum);
          for (let xx = 0; xx < 8; ++xx) hx[xx].xR(cx[xx]);
          this.extendSizeWorld.xR(this.extendSize), this.centerWorld.xR(this.center)
        } else {
          Hx.NHx(Number.MAX_VALUE), Ox.NHx(-Number.MAX_VALUE);
          for (let rx = 0; rx < 8; ++rx) {
            const Jx = hx[rx];
            Kx.n.TransformCoordinatesToRef(cx[rx], xx, Jx), Hx.minimizeInPlace(Jx), Ox.maximizeInPlace(Jx)
          }
          Ox.subtractToRef(Hx, this.extendSizeWorld).scaleInPlace(.5), Ox.addToRef(Hx, this.centerWorld).scaleInPlace(.5)
        }
        Kx.n.FromArrayToRef(xx.m, 0, rx[0]), Kx.n.FromArrayToRef(xx.m, 4, rx[1]), Kx.n.FromArrayToRef(xx.m, 8, rx[2]), this._worldMatrix = xx
      }
      isInFrustum(xx) {
        return cx.IsInFrustum(this.vectorsWorld, xx)
      }
      isCompletelyInFrustum(xx) {
        return cx.IsCompletelyInFrustum(this.vectorsWorld, xx)
      }
      intersectsPoint(xx) {
        const Hx = this.minimumWorld,
          Ox = this.maximumWorld,
          rx = Hx.x,
          Kx = Hx.y,
          cx = Hx.z,
          Jx = Ox.x,
          tx = Ox.y,
          Sx = Ox.z,
          Dx = xx.x,
          ox = xx.y,
          ix = xx.z,
          Xx = -hx.c;
        return !(Jx - Dx < Xx || Xx > Dx - rx) && (!(tx - ox < Xx || Xx > ox - Kx) && !(Sx - ix < Xx || Xx > ix - cx))
      }
      intersectsSphere(xx) {
        return cx.IntersectsSphere(this.minimumWorld, this.maximumWorld, xx.centerWorld, xx.radiusWorld)
      }
      intersectsMinMax(xx, Hx) {
        const Ox = this.minimumWorld,
          rx = this.maximumWorld,
          Kx = Ox.x,
          hx = Ox.y,
          cx = Ox.z,
          Jx = rx.x,
          tx = rx.y,
          Sx = rx.z,
          Dx = xx.x,
          ox = xx.y,
          ix = xx.z,
          Xx = Hx.x,
          Ix = Hx.y,
          jx = Hx.z;
        return !(Jx < Dx || Kx > Xx) && (!(tx < ox || hx > Ix) && !(Sx < ix || cx > jx))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(xx, Hx) {
        return xx.intersectsMinMax(Hx.minimumWorld, Hx.maximumWorld)
      }
      static IntersectsSphere(xx, Hx, Ox, rx) {
        const hx = cx._TmpVector3[0];
        Kx.n.ClampToRef(Ox, xx, Hx, hx);
        return Kx.n.DistanceSquared(Ox, hx) <= rx * rx
      }
      static IsCompletelyInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; ++Ox) {
          const rx = Hx[Ox];
          for (let Hx = 0; Hx < 8; ++Hx)
            if (rx.dotCoordinate(xx[Hx]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; ++Ox) {
          let rx = !0;
          const Kx = Hx[Ox];
          for (let Hx = 0; Hx < 8; ++Hx)
            if (Kx.dotCoordinate(xx[Hx]) >= 0) {
              rx = !1;
              break
            } if (rx) return !1
        }
        return !0
      }
    }
    cx._TmpVector3 = (0, rx.b)(3, Kx.n.Zero)
  },
  43059: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ox
    });
    var rx = Ox(39444),
      Kx = Ox(39428),
      hx = Ox(43064);
    class cx {
      constructor(xx, Hx, Ox) {
        this.center = Kx.n.Zero(), this.centerWorld = Kx.n.Zero(), this.minimum = Kx.n.Zero(), this.maximum = Kx.n.Zero(), this.reConstruct(xx, Hx, Ox)
      }
      reConstruct(xx, Hx, Ox) {
        this.minimum.xR(xx), this.maximum.xR(Hx);
        const rx = Kx.n.Distance(xx, Hx);
        Hx.addToRef(xx, this.center).scaleInPlace(.5), this.radius = .5 * rx, this._update(Ox || Kx.b.IdentityReadOnly)
      }
      scale(xx) {
        const Hx = cx._TmpVector3,
          Ox = this.maximum.subtractToRef(this.minimum, Hx[0]),
          rx = Ox.length();
        Ox.normalizeFromLength(rx);
        const Kx = rx * xx,
          hx = Ox.scaleInPlace(.5 * Kx),
          Jx = this.center.subtractToRef(hx, Hx[1]),
          tx = this.center.addToRef(hx, Hx[2]);
        return this.reConstruct(Jx, tx, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(xx) {
        if (xx.isIdentity()) this.centerWorld.xR(this.center), this.radiusWorld = this.radius;
        else {
          Kx.n.TransformCoordinatesToRef(this.center, xx, this.centerWorld);
          const Hx = cx._TmpVector3[0];
          Kx.n.TransformNormalFromFloatsToRef(1, 1, 1, xx, Hx), this.radiusWorld = Math.max(Math.abs(Hx.x), Math.abs(Hx.y), Math.abs(Hx.z)) * this.radius
        }
      }
      isInFrustum(xx) {
        const Hx = this.centerWorld,
          Ox = this.radiusWorld;
        for (let rx = 0; rx < 6; rx++)
          if (xx[rx].dotCoordinate(Hx) <= -Ox) return !1;
        return !0
      }
      isCenterInFrustum(xx) {
        const Hx = this.centerWorld;
        for (let Ox = 0; Ox < 6; Ox++)
          if (xx[Ox].dotCoordinate(Hx) < 0) return !1;
        return !0
      }
      intersectsPoint(xx) {
        const Hx = Kx.n.DistanceSquared(this.centerWorld, xx);
        return !(this.radiusWorld * this.radiusWorld < Hx)
      }
      static Intersects(xx, Hx) {
        const Ox = Kx.n.DistanceSquared(xx.centerWorld, Hx.centerWorld),
          rx = xx.radiusWorld + Hx.radiusWorld;
        return !(rx * rx < Ox)
      }
      static CreateFromCenterAndRadius(xx, Hx, Ox) {
        this._TmpVector3[0].xR(xx), this._TmpVector3[1].BHx(0, 0, Hx), this._TmpVector3[2].xR(xx), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].htx(this._TmpVector3[1]);
        const rx = new cx(this._TmpVector3[0], this._TmpVector3[2]);
        return rx._worldMatrix = Ox || Kx.b.Identity(), rx
      }
    }
    cx._TmpVector3 = (0, rx.b)(3, Kx.n.Zero);
    const Jx = {
        min: 0,
        max: 0
      },
      tx = {
        min: 0,
        max: 0
      },
      Sx = (xx, Hx, Ox) => {
        const rx = Kx.n.Dot(Hx.centerWorld, xx),
          hx = Math.abs(Kx.n.Dot(Hx.directions[0], xx)) * Hx.extendSize.x + Math.abs(Kx.n.Dot(Hx.directions[1], xx)) * Hx.extendSize.y + Math.abs(Kx.n.Dot(Hx.directions[2], xx)) * Hx.extendSize.z;
        Ox.min = rx - hx, Ox.max = rx + hx
      },
      Dx = (xx, Hx, Ox) => (Sx(xx, Hx, Jx), Sx(xx, Ox, tx), !(Jx.min > tx.max || tx.min > Jx.max));
    class ox {
      constructor(xx, Hx, Ox) {
        this._isLocked = !1, this.boundingBox = new hx.d(xx, Hx, Ox), this.Dtx = new cx(xx, Hx, Ox)
      }
      reConstruct(xx, Hx, Ox) {
        this.boundingBox.reConstruct(xx, Hx, Ox), this.Dtx.reConstruct(xx, Hx, Ox)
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
        this._isLocked || (this.boundingBox._update(xx), this.Dtx._update(xx))
      }
      centerOn(xx, Hx) {
        const Ox = ox._TmpVector3[0].xR(xx).htx(Hx),
          rx = ox._TmpVector3[1].xR(xx).addInPlace(Hx);
        return this.boundingBox.reConstruct(Ox, rx, this.boundingBox.getWorldMatrix()), this.Dtx.reConstruct(Ox, rx, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(xx) {
        const Hx = Kx.n.Minimize(this.minimum, xx),
          Ox = Kx.n.Maximize(this.maximum, xx);
        return this.reConstruct(Hx, Ox, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(xx) {
        const Hx = Kx.j.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Hx);
        const Ox = Kx.j.hj[0];
        return Kx.n.TransformCoordinatesToRef(xx.boundingBox.minimumWorld, Hx, Ox), this.encapsulate(Ox), Kx.n.TransformCoordinatesToRef(xx.boundingBox.maximumWorld, Hx, Ox), this.encapsulate(Ox), this
      }
      scale(xx) {
        return this.boundingBox.scale(xx), this.Dtx.scale(xx), this
      }
      isInFrustum(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Hx || 3 === Hx) && this.Dtx.isCenterInFrustum(xx)) return !0;
        if (!this.Dtx.isInFrustum(xx)) return !1;
        return !(1 !== Hx && 3 !== Hx) || this.boundingBox.isInFrustum(xx)
      }
      get diagonalLength() {
        const xx = this.boundingBox;
        return xx.maximumWorld.subtractToRef(xx.minimumWorld, ox._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(xx) {
        return this.boundingBox.isCompletelyInFrustum(xx)
      }
      _checkCollision(xx) {
        return xx._canDoCollision(this.Dtx.centerWorld, this.Dtx.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(xx) {
        return !!this.Dtx.centerWorld && (!!this.Dtx.intersectsPoint(xx) && !!this.boundingBox.intersectsPoint(xx))
      }
      intersects(xx, Hx) {
        if (!cx.Intersects(this.Dtx, xx.Dtx)) return !1;
        if (!hx.d.Intersects(this.boundingBox, xx.boundingBox)) return !1;
        if (!Hx) return !0;
        const Ox = this.boundingBox,
          rx = xx.boundingBox;
        return !!Dx(Ox.directions[0], Ox, rx) && (!!Dx(Ox.directions[1], Ox, rx) && (!!Dx(Ox.directions[2], Ox, rx) && (!!Dx(rx.directions[0], Ox, rx) && (!!Dx(rx.directions[1], Ox, rx) && (!!Dx(rx.directions[2], Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[0], rx.directions[0]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[0], rx.directions[1]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[0], rx.directions[2]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[1], rx.directions[0]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[1], rx.directions[1]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[1], rx.directions[2]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[2], rx.directions[0]), Ox, rx) && (!!Dx(Kx.n.Cross(Ox.directions[2], rx.directions[1]), Ox, rx) && !!Dx(Kx.n.Cross(Ox.directions[2], rx.directions[2]), Ox, rx))))))))))))))
      }
    }
    ox._TmpVector3 = (0, rx.b)(2, Kx.n.Zero)
  },
  43085: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => tx,
      j: () => Jx,
      k: () => cx
    });
    var rx = Ox(42921),
      Kx = Ox(39428);

    function hx(xx) {
      -1 === xx.indexOf("vClipPlane") && xx.push("vClipPlane"), -1 === xx.indexOf("vClipPlane2") && xx.push("vClipPlane2"), -1 === xx.indexOf("vClipPlane3") && xx.push("vClipPlane3"), -1 === xx.indexOf("vClipPlane4") && xx.push("vClipPlane4"), -1 === xx.indexOf("vClipPlane5") && xx.push("vClipPlane5"), -1 === xx.indexOf("vClipPlane6") && xx.push("vClipPlane6")
    }

    function cx(xx, Hx, Ox) {
      const rx = !!(xx.clipPlane ?? Hx.clipPlane),
        Kx = !!(xx.clipPlane2 ?? Hx.clipPlane2),
        hx = !!(xx.clipPlane3 ?? Hx.clipPlane3),
        cx = !!(xx.clipPlane4 ?? Hx.clipPlane4),
        Jx = !!(xx.clipPlane5 ?? Hx.clipPlane5),
        tx = !!(xx.clipPlane6 ?? Hx.clipPlane6);
      rx && Ox.push("#define CLIPPLANE"), Kx && Ox.push("#define CLIPPLANE2"), hx && Ox.push("#define CLIPPLANE3"), cx && Ox.push("#define CLIPPLANE4"), Jx && Ox.push("#define CLIPPLANE5"), tx && Ox.push("#define CLIPPLANE6")
    }

    function Jx(xx, Hx, Ox) {
      let rx = !1;
      const Kx = !!(xx.clipPlane ?? Hx.clipPlane),
        hx = !!(xx.clipPlane2 ?? Hx.clipPlane2),
        cx = !!(xx.clipPlane3 ?? Hx.clipPlane3),
        Jx = !!(xx.clipPlane4 ?? Hx.clipPlane4),
        tx = !!(xx.clipPlane5 ?? Hx.clipPlane5),
        Sx = !!(xx.clipPlane6 ?? Hx.clipPlane6);
      return Ox.CLIPPLANE !== Kx && (Ox.CLIPPLANE = Kx, rx = !0), Ox.CLIPPLANE2 !== hx && (Ox.CLIPPLANE2 = hx, rx = !0), Ox.CLIPPLANE3 !== cx && (Ox.CLIPPLANE3 = cx, rx = !0), Ox.CLIPPLANE4 !== Jx && (Ox.CLIPPLANE4 = Jx, rx = !0), Ox.CLIPPLANE5 !== tx && (Ox.CLIPPLANE5 = tx, rx = !0), Ox.CLIPPLANE6 !== Sx && (Ox.CLIPPLANE6 = Sx, rx = !0), rx
    }

    function tx(xx, Hx, Ox) {
      let rx = Hx.clipPlane ?? Ox.clipPlane;
      Sx(xx, "vClipPlane", rx), rx = Hx.clipPlane2 ?? Ox.clipPlane2, Sx(xx, "vClipPlane2", rx), rx = Hx.clipPlane3 ?? Ox.clipPlane3, Sx(xx, "vClipPlane3", rx), rx = Hx.clipPlane4 ?? Ox.clipPlane4, Sx(xx, "vClipPlane4", rx), rx = Hx.clipPlane5 ?? Ox.clipPlane5, Sx(xx, "vClipPlane5", rx), rx = Hx.clipPlane6 ?? Ox.clipPlane6, Sx(xx, "vClipPlane6", rx)
    }

    function Sx(xx, Hx, Ox) {
      if (Ox) {
        const hx = rx.d.qL()?.floatingOriginOffset || Kx.n.ZeroReadOnly;
        xx.setFloat4(Hx, Ox.normal.x, Ox.normal.y, Ox.normal.z, Ox.d + Kx.n.Dot(Ox.normal, hx))
      }
    }
  },
  43098: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    class rx {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(xx, Hx) {
        this._defines[xx] || (xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx), this._defines[xx] = new Array), this._defines[xx].push(Hx)
      }
      addCPUSkinningFallback(xx, Hx) {
        this._mesh = Hx, xx < this._currentRank && (this._currentRank = xx), xx > this._maxRank && (this._maxRank = xx)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(xx, Hx) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, xx = xx.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Hx._bonesComputationForcedToCPU = !0;
          const Ox = this._mesh.qL();
          for (let xx = 0; xx < Ox.meshes.length; xx++) {
            const rx = Ox.meshes[xx];
            if (rx.material) {
              if (rx.computeBonesUsingShaders && 0 !== rx.numBoneInfluencers)
                if (rx.material.getEffect() === Hx) rx.computeBonesUsingShaders = !1;
                else if (rx.YG)
                for (const xx of rx.YG) {
                  if (xx.effect === Hx) {
                    rx.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && rx.computeBonesUsingShaders && rx.numBoneInfluencers > 0 && (rx.computeBonesUsingShaders = !1)
          }
        } else {
          const Hx = this._defines[this._currentRank];
          if (Hx)
            for (let Ox = 0; Ox < Hx.length; Ox++) xx = xx.replace("#define " + Hx[Ox], "");
          this._currentRank++
        }
        return xx
      }
    }
  },
  43039: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => fx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42853),
      cx = Ox(39463),
      Jx = Ox(39456),
      tx = Ox(43047),
      Sx = Ox(42898),
      Dx = Ox(41066),
      ox = Ox(40114),
      ix = Ox(43078),
      Xx = Ox(42758);
    let Ix = (() => {
      var xx;
      let Hx, Ox, hx, cx, Jx, tx, Sx, Dx, ox, ix, Ix, jx, Nx = [];
      return xx = class {
        constructor() {
          this._func = (0, rx.k)(this, Nx), this.reset()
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
          Xx.c.Clone((() => xx), this)
        }
        serialize() {
          return Xx.c.Serialize(this)
        }
        parse(xx, Hx, Ox) {
          Xx.c.Parse((() => this), xx, Hx, Ox)
        }
      }, (() => {
        const Xx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], hx = [(0, Kx.L)()], cx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)()], ox = [(0, Kx.L)()], ix = [(0, Kx.L)()], Ix = [(0, Kx.L)()], jx = [(0, Kx.L)()], (0, rx.h)(xx, null, Hx, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: xx => "func" in xx,
            get: xx => xx.func
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, Ox, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: xx => "backFunc" in xx,
            get: xx => xx.backFunc
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, hx, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: xx => "funcRef" in xx,
            get: xx => xx.funcRef
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, cx, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: xx => "funcMask" in xx,
            get: xx => xx.funcMask
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, Jx, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "opStencilFail" in xx,
            get: xx => xx.opStencilFail
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, tx, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "opDepthFail" in xx,
            get: xx => xx.opDepthFail
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, Sx, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "opStencilDepthPass" in xx,
            get: xx => xx.opStencilDepthPass
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, Dx, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpStencilFail" in xx,
            get: xx => xx.backOpStencilFail
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, ox, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpDepthFail" in xx,
            get: xx => xx.backOpDepthFail
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, ix, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "backOpStencilDepthPass" in xx,
            get: xx => xx.backOpStencilDepthPass
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, Ix, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: xx => "mask" in xx,
            get: xx => xx.mask
          },
          metadata: Xx
        }, null, Nx), (0, rx.h)(xx, null, jx, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "enabled" in xx,
            get: xx => xx.enabled
          },
          metadata: Xx
        }, null, Nx), Xx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Xx
        })
      })(), xx
    })();
    var jx = Ox(43083),
      Nx = Ox(42639),
      Ax = Ox(42595);
    let fx = (() => {
      var xx;
      let Hx, Ox, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx = [],
        Bx = [],
        Zx = [],
        gx = [],
        Cx = [],
        kx = [],
        yx = [],
        vx = [],
        xH = [],
        HH = [],
        OH = [],
        rH = [],
        KH = [],
        hH = [],
        cH = [],
        JH = [],
        tH = [],
        SH = [],
        DH = [],
        oH = [],
        iH = [],
        XH = [],
        IH = [],
        jH = [],
        NH = [],
        AH = [],
        fH = [],
        TH = [],
        aH = [],
        PH = [],
        zH = [],
        WH = [],
        YH = [],
        FH = [],
        uH = [],
        dH = [],
        GH = [],
        bH = [],
        MH = [],
        QH = [],
        mH = [],
        sH = [],
        nH = [],
        lH = [],
        eH = [],
        pH = [],
        EH = [],
        RH = [],
        UH = [],
        qH = [],
        LH = [];
      return xx = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Hx) {
          this._useVertexPulling !== Hx && (this._useVertexPulling = Hx, this.prx(xx.MiscDirtyFlag))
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
        set alpha(Hx) {
          if (this._alpha === Hx) return;
          const Ox = this._alpha;
          this._alpha = Hx, 1 !== Ox && 1 !== Hx || this.prx(xx.MiscDirtyFlag + xx.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Hx) {
          this._backFaceCulling !== Hx && (this._backFaceCulling = Hx, this.prx(xx.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Hx) {
          const Ox = Math.max(0, Math.min(0 | Hx, 4));
          this._textureRepetitionMode !== Ox && (this._textureRepetitionMode = Ox, this.prx(xx.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Hx) {
          this._cullBackFaces !== Hx && (this._cullBackFaces = Hx, this.prx(xx.TextureDirtyFlag))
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
          this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new cx.c), this._onBindObservable
        }
        set onBind(xx) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(xx)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new cx.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new cx.c), this._onEffectCreatedObservable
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
        setAlphaMode(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[Ox] !== Hx && (this._alphaMode[Ox] = Hx, this.prx(xx.TextureDirtyFlag))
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
        set fogEnabled(Hx) {
          this._fogEnabled !== Hx && (this._fogEnabled = Hx, this.prx(xx.MiscDirtyFlag))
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
        set wireframe(Hx) {
          this.fillMode = Hx ? xx.WireFrameFillMode : xx.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case xx.PointFillMode:
            case xx.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Hx) {
          this.fillMode = Hx ? xx.PointFillMode : xx.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Hx) {
          this._fillMode !== Hx && (this._fillMode = Hx, this.prx(xx.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(xx) {
          const Hx = this.qL().rj().getCaps().fragmentDepthSupported;
          xx && !Hx && Dx.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = xx && Hx, this._markAllSubMeshesAsMiscDirty()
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
        constructor(Hx, Ox, Kx) {
          let tx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, rx.k)(this, wx), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, rx.k)(this, Bx, void 0), this.uniqueId = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, void 0)), this._loadedUniqueId = (0, rx.k)(this, Cx), this.name = (0, rx.k)(this, kx, void 0), this.metadata = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, null)), this._internalMetadata = (0, rx.k)(this, xH), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, rx.k)(this, HH, !1), this.checkReadyOnlyOnce = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, !1)), this.state = ((0, rx.k)(this, KH), (0, rx.k)(this, hH, "")), this._alpha = ((0, rx.k)(this, cH), (0, rx.k)(this, JH, 1)), this.inspectableCustomProperties = (0, rx.k)(this, tH), this._backFaceCulling = (0, rx.k)(this, SH, !0), this._textureRepetitionMode = ((0, rx.k)(this, DH), (0, rx.k)(this, oH, 0)), this.textureRepetitionHexTilingParams = ((0, rx.k)(this, iH), (0, rx.k)(this, XH, [1, .6, 7, .5])), this._cullBackFaces = ((0, rx.k)(this, IH), (0, rx.k)(this, jH, !0)), this._blockDirtyMechanism = ((0, rx.k)(this, NH), !1), this.sideOrientation = (0, rx.k)(this, AH, null), this.onCompiled = ((0, rx.k)(this, fH), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.gL = new cx.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, rx.k)(this, TH, [2]), this._needDepthPrePass = ((0, rx.k)(this, aH), (0, rx.k)(this, PH, !1)), this.disableDepthWrite = ((0, rx.k)(this, zH), (0, rx.k)(this, WH, !1)), this.disableColorWrite = ((0, rx.k)(this, YH), (0, rx.k)(this, FH, !1)), this.forceDepthWrite = ((0, rx.k)(this, uH), (0, rx.k)(this, dH, !1)), this.depthFunction = ((0, rx.k)(this, GH), (0, rx.k)(this, bH, 0)), this.separateCullingPass = ((0, rx.k)(this, MH), (0, rx.k)(this, QH, !1)), this._fogEnabled = ((0, rx.k)(this, mH), (0, rx.k)(this, sH, !0)), this.pointSize = ((0, rx.k)(this, nH), (0, rx.k)(this, lH, 1)), this.zOffset = ((0, rx.k)(this, eH), (0, rx.k)(this, pH, 0)), this.zOffsetUnits = ((0, rx.k)(this, EH), (0, rx.k)(this, RH, 0)), this.clipPlane = (0, rx.k)(this, UH), this.stencil = new Ix, this._isVertexOutputInvariant = (0, rx.k)(this, qH, xx.ForceVertexOutputInvariant), this._materialContext = (0, rx.k)(this, LH), this._useUBO = !1, this._fillMode = xx.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Hx;
          const Dx = Ox || Jx.c.LastCreatedScene;
          Dx && (this._scene = Dx, this._dirtyCallbacks = {}, this._forceGLSL = tx, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Hx || hx.h.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.rj().createMaterialContext(), this._drawWrapper = new ix.b(this._scene.rj(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new Sx.c(this._scene.rj(), void 0, void 0, Hx), this._useUBO = this.qL().rj().supportsUniformBuffers, this._createUniformBuffer(), Kx || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), xx.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const xx = this.qL().rj();
          this._uniformBuffer?.dispose(), xx.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Sx.c(xx, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Sx.c(this._scene.rj(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(xx, Hx) {
          return !0
        }
        isReadyForSubMesh(xx, Hx, Ox) {
          const rx = Hx.materialDefines;
          return !!rx && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = rx, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        qL() {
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
          let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Ox = this.qL().meshes;
          for (const xx of Ox)
            if (xx.YG)
              for (const Ox of xx.YG)
                if (Ox.Sj() === this)
                  for (const xx of Ox._drawWrappers) xx && this._materialContext === xx.materialContext && (xx._wasPreviouslyReady = !1, xx._wasPreviouslyUsingInstances = null, xx._forceRebindOnNextCall = Hx);
          Hx && this.prx(xx.AllDirtyFlag)
        }
        _preBind(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const rx = this._scene.rj(),
            Kx = (null == Ox ? this.sideOrientation : Ox) === xx.ClockWiseSideOrientation,
            hx = Hx || this._getDrawWrapper();
          return (0, Nx.d)(hx) && hx.materialContext && (hx.materialContext.useVertexPulling = this.useVertexPulling), rx.enableEffect(hx), rx.setState(this.backFaceCulling, this.zOffset, !1, Kx, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Kx
        }
        bind(xx, Hx) {}
        buildUniformLayout() {
          const xx = this._uniformBuffer;
          this._eventInfo.ubo = xx, this._callbackPluginEventGeneric(8, this._eventInfo), xx.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(xx, Hx, Ox) {
          const rx = Ox._drawWrapper;
          this._eventInfo.subMesh = Ox, this._callbackPluginEventBindForSubMesh(this._eventInfo), rx._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(xx) {}
        bindView(xx) {
          this._useUBO ? this._needToBindSceneUbo = !0 : xx.setMatrix("view", this.qL().getViewMatrix())
        }
        bindViewProjection(xx) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (xx.setMatrix("viewProjection", this.qL().getTransformMatrix()), xx.setMatrix("projection", this.qL().getProjectionMatrix()), xx.setMatrix("inverseProjection", this.qL().getInverseProjectionMatrix()))
        }
        bindEyePosition(xx, Hx) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(xx, Hx)
        }
        _afterBind(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Hx && (this._needToBindSceneUbo = !1, (0, jx.u)(Hx, this.qL().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = xx ? xx.visibility : 1, this._onBindObservable && xx && this._onBindObservable.notifyObservers(xx), this.disableDepthWrite) {
            const xx = this._scene.rj();
            this._cachedDepthWriteState = xx.getDepthWrite(), xx.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const xx = this._scene.rj();
            this._cachedColorWriteState = xx.getColorWrite(), xx.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const xx = this._scene.rj();
            this._cachedDepthFunctionState = xx.getDepthFunction() || 0, xx.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.rj().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.rj().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.rj().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(Hx, Ox) {
          const rx = {};
          if (this._serializePlugins(rx), xx._ParsePlugins(rx, Hx, this._scene, Ox), this.pluginManager)
            for (const xx of this.pluginManager._plugins) {
              const Ox = Hx.pluginManager.getPlugin(xx.name);
              Ox && xx.copyTo(Ox)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const xx = [];
            for (const Hx in this.meshMap) {
              const Ox = this.meshMap[Hx];
              Ox && xx.push(Ox)
            }
            return xx
          }
          return this._scene.meshes.filter((xx => xx.material === this))
        }
        forceCompilation(xx, Hx, Ox, rx) {
          const Kx = {
              clipPlane: !1,
              useInstances: !1,
              ...Ox
            },
            hx = this.qL(),
            cx = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Jx = () => {
            if (!this._scene || !this._scene.rj()) return;
            const Ox = hx.clipPlane;
            if (Kx.clipPlane && (hx.clipPlane = new ox.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let Ox = !0,
                hx = null;
              if (xx.YG) {
                const Hx = new tx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
                Hx.materialDefines && (Hx.materialDefines._renderId = -1), this.isReadyForSubMesh(xx, Hx, Kx.useInstances) || (Hx.effect && Hx.effect.getCompilationError() && Hx.effect.allFallbacksProcessed() ? hx = Hx.effect.getCompilationError() : (Ox = !1, setTimeout(Jx, 16)))
              }
              Ox && (this.allowShaderHotSwapping = cx, hx && rx && rx(hx), Hx && Hx(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = cx, Hx && Hx(this)) : setTimeout(Jx, 16);
            Kx.clipPlane && (hx.clipPlane = Ox)
          };
          Jx()
        }
        async forceCompilationAsync(xx, Hx) {
          return await new Promise(((Ox, rx) => {
            this.forceCompilation(xx, (() => {
              Ox()
            }), Hx, (xx => {
              rx(xx)
            }))
          }))
        }
        prx(Hx) {
          this.qL().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (xx._DirtyCallbackArray.length = 0, Hx & xx.ImageProcessingDirtyFlag && xx._DirtyCallbackArray.push(xx._ImageProcessingDirtyCallBack), Hx & xx.TextureDirtyFlag && xx._DirtyCallbackArray.push(xx._TextureDirtyCallBack), Hx & xx.LightDirtyFlag && xx._DirtyCallbackArray.push(xx._LightsDirtyCallBack), Hx & xx.FresnelDirtyFlag && xx._DirtyCallbackArray.push(xx._FresnelDirtyCallBack), Hx & xx.AttributesDirtyFlag && xx._DirtyCallbackArray.push(xx._AttributeDirtyCallBack), Hx & xx.MiscDirtyFlag && xx._DirtyCallbackArray.push(xx._MiscDirtyCallBack), Hx & xx.PrePassDirtyFlag && xx._DirtyCallbackArray.push(xx._PrePassDirtyCallBack), xx._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(xx._RunDirtyCallBacks), this.qL().resetCachedMaterial())
        }
        resetDrawCache() {
          const xx = this.qL().meshes;
          for (const Hx of xx)
            if (Hx.YG)
              for (const xx of Hx.YG) xx.Sj() === this && xx.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(xx) {
          const Hx = this.qL();
          if (Hx.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const Ox = Hx.meshes;
          for (const rx of Ox)
            if (rx.YG)
              for (const Ox of rx.YG) {
                if ((Ox.Sj() || (Hx._hasDefaultMaterial ? Hx.defaultMaterial : null)) === this)
                  for (const Hx of Ox._drawWrappers) Hx && Hx.defines && Hx.defines.markAllAsDirty && this._materialContext === Hx.materialContext && xx(Hx.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.qL().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const xx = this.qL().enablePrePassRenderer();
          xx && xx.prx()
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
            this.gL.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(xx)
            }))
          }
        }
        setPrePassRenderer(xx) {
          return !1
        }
        dispose(xx, Hx, Ox) {
          const rx = this.qL();
          if (rx.stopAnimation(this), rx.freeProcessedMaterials(), rx.removeMaterial(this), this._eventInfo.forceDisposeTextures = Hx, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const xx = this._parentContainer.materials.indexOf(this);
            xx > -1 && this._parentContainer.materials.splice(xx, 1), this._parentContainer = null
          }
          if (!0 !== Ox)
            if (this.meshMap)
              for (const Kx in this.meshMap) {
                const xx = this.meshMap[Kx];
                this._disposeMeshResources(xx)
              } else {
                const xx = rx.meshes;
                for (const Hx of xx) this._disposeMeshResources(Hx)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.gL.notifyObservers(this), this.gL.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(xx) {
          if (!xx) return;
          const Hx = xx.geometry,
            Ox = xx._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (xx.YG && Ox)
              for (const rx of xx.YG) {
                const xx = rx._drawWrappers;
                for (let Kx = 0; Kx < xx.length; Kx++) {
                  const hx = xx[Kx]?.effect;
                  if (!hx) continue;
                  Ox[Kx] === this && (Hx?._releaseVertexArrayObject(hx), rx._removeDrawWrapper(Kx, !0, !0))
                }
              }
          } else Hx?._releaseVertexArrayObject(this._drawWrapper.effect);
          xx.material !== this || xx.mtx || (xx.material = null)
        }
        serialize() {
          const xx = Xx.c.Serialize(this);
          return xx.stencil = this.stencil.serialize(), xx.uniqueId = this.uniqueId, this._serializePlugins(xx), xx
        }
        _serializePlugins(xx) {
          if (xx.plugins = {}, this.pluginManager)
            for (const Hx of this.pluginManager._plugins) Hx.doNotSerialize || (xx.plugins[Hx.getClassName()] = Hx.serialize())
        }
        static ParseAlphaMode(xx, Hx) {
          void 0 !== xx._alphaMode ? Hx._alphaMode = Array.isArray(xx._alphaMode) ? [...xx._alphaMode] : [xx._alphaMode] : void 0 !== xx.alphaMode ? Hx._alphaMode = Array.isArray(xx.alphaMode) ? [...xx.alphaMode] : [xx.alphaMode] : Hx._alphaMode = [2]
        }
        static Parse(Hx, Ox, rx) {
          if (Hx.customType) {
            if ("BABYLON.PBRMaterial" === Hx.customType && Hx.overloadedAlbedo && (Hx.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Dx.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Hx.customType = "BABYLON.StandardMaterial";
          const Kx = hx.h.Instantiate(Hx.customType).Parse(Hx, Ox, rx);
          return Kx._loadedUniqueId = Hx.uniqueId, xx.ParseAlphaMode(Hx, Kx), Kx
        }
        static _ParsePlugins(xx, Hx, Ox, rx) {
          if (xx.plugins)
            for (const Kx in xx.plugins) {
              const cx = xx.plugins[Kx];
              let Jx = Hx.pluginManager?.getPlugin(cx.name);
              if (!Jx) {
                const xx = hx.h.Instantiate("BABYLON." + Kx);
                xx && (Jx = new xx(Hx))
              }
              Jx?.parse(cx, Ox, rx)
            }
        }
      }, (() => {
        const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], Ax = [(0, Kx.L)()], fx = [(0, Kx.L)()], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)("alpha")], Wx = [(0, Kx.L)("backFaceCulling")], Yx = [(0, Kx.L)("textureRepetitionMode")], Fx = [(0, Kx.L)("textureRepetitionHexTilingParams")], ux = [(0, Kx.L)("cullBackFaces")], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], Mx = [(0, Kx.L)()], Qx = [(0, Kx.L)()], mx = [(0, Kx.L)()], sx = [(0, Kx.L)()], nx = [(0, Kx.L)()], lx = [(0, Kx.L)("fogEnabled")], ex = [(0, Kx.L)()], px = [(0, Kx.L)()], Ex = [(0, Kx.L)()], Rx = [(0, Kx.L)()], Ux = [(0, Kx.L)()], qx = [(0, Kx.L)()], Lx = [(0, Kx.L)()], Vx = [(0, Kx.L)()], (0, rx.h)(xx, null, Rx, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: xx => "pointsCloud" in xx,
            get: xx => xx.pointsCloud
          },
          metadata: hx
        }, null, wx), (0, rx.h)(xx, null, Ux, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "fillMode" in xx,
            get: xx => xx.fillMode
          },
          metadata: hx
        }, null, wx), (0, rx.h)(xx, null, qx, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: xx => "useLogarithmicDepth" in xx,
            get: xx => xx.useLogarithmicDepth
          },
          metadata: hx
        }, null, wx), (0, rx.h)(xx, null, Vx, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "transparencyMode" in xx,
            get: xx => xx.transparencyMode
          },
          metadata: hx
        }, null, wx), (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: xx => "id" in xx,
            get: xx => xx.id,
            set: (xx, Hx) => {
              xx.id = Hx
            }
          },
          metadata: hx
        }, Bx, Zx), (0, rx.h)(null, null, Ox, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: xx => "uniqueId" in xx,
            get: xx => xx.uniqueId,
            set: (xx, Hx) => {
              xx.uniqueId = Hx
            }
          },
          metadata: hx
        }, gx, Cx), (0, rx.h)(null, null, Ax, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: xx => "name" in xx,
            get: xx => xx.name,
            set: (xx, Hx) => {
              xx.name = Hx
            }
          },
          metadata: hx
        }, kx, yx), (0, rx.h)(null, null, fx, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: xx => "metadata" in xx,
            get: xx => xx.metadata,
            set: (xx, Hx) => {
              xx.metadata = Hx
            }
          },
          metadata: hx
        }, vx, xH), (0, rx.h)(null, null, Tx, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: xx => "checkReadyOnEveryCall" in xx,
            get: xx => xx.checkReadyOnEveryCall,
            set: (xx, Hx) => {
              xx.checkReadyOnEveryCall = Hx
            }
          },
          metadata: hx
        }, HH, OH), (0, rx.h)(null, null, ax, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: xx => "checkReadyOnlyOnce" in xx,
            get: xx => xx.checkReadyOnlyOnce,
            set: (xx, Hx) => {
              xx.checkReadyOnlyOnce = Hx
            }
          },
          metadata: hx
        }, rH, KH), (0, rx.h)(null, null, Px, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: xx => "state" in xx,
            get: xx => xx.state,
            set: (xx, Hx) => {
              xx.state = Hx
            }
          },
          metadata: hx
        }, hH, cH), (0, rx.h)(null, null, zx, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: xx => "_alpha" in xx,
            get: xx => xx._alpha,
            set: (xx, Hx) => {
              xx._alpha = Hx
            }
          },
          metadata: hx
        }, JH, tH), (0, rx.h)(null, null, Wx, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: xx => "_backFaceCulling" in xx,
            get: xx => xx._backFaceCulling,
            set: (xx, Hx) => {
              xx._backFaceCulling = Hx
            }
          },
          metadata: hx
        }, SH, DH), (0, rx.h)(null, null, Yx, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_textureRepetitionMode" in xx,
            get: xx => xx._textureRepetitionMode,
            set: (xx, Hx) => {
              xx._textureRepetitionMode = Hx
            }
          },
          metadata: hx
        }, oH, iH), (0, rx.h)(null, null, Fx, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: xx => "textureRepetitionHexTilingParams" in xx,
            get: xx => xx.textureRepetitionHexTilingParams,
            set: (xx, Hx) => {
              xx.textureRepetitionHexTilingParams = Hx
            }
          },
          metadata: hx
        }, XH, IH), (0, rx.h)(null, null, ux, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: xx => "_cullBackFaces" in xx,
            get: xx => xx._cullBackFaces,
            set: (xx, Hx) => {
              xx._cullBackFaces = Hx
            }
          },
          metadata: hx
        }, jH, NH), (0, rx.h)(null, null, dx, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: xx => "sideOrientation" in xx,
            get: xx => xx.sideOrientation,
            set: (xx, Hx) => {
              xx.sideOrientation = Hx
            }
          },
          metadata: hx
        }, AH, fH), (0, rx.h)(null, null, Gx, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: xx => "_alphaMode" in xx,
            get: xx => xx._alphaMode,
            set: (xx, Hx) => {
              xx._alphaMode = Hx
            }
          },
          metadata: hx
        }, TH, aH), (0, rx.h)(null, null, bx, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: xx => "_needDepthPrePass" in xx,
            get: xx => xx._needDepthPrePass,
            set: (xx, Hx) => {
              xx._needDepthPrePass = Hx
            }
          },
          metadata: hx
        }, PH, zH), (0, rx.h)(null, null, Mx, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableDepthWrite" in xx,
            get: xx => xx.disableDepthWrite,
            set: (xx, Hx) => {
              xx.disableDepthWrite = Hx
            }
          },
          metadata: hx
        }, WH, YH), (0, rx.h)(null, null, Qx, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "disableColorWrite" in xx,
            get: xx => xx.disableColorWrite,
            set: (xx, Hx) => {
              xx.disableColorWrite = Hx
            }
          },
          metadata: hx
        }, FH, uH), (0, rx.h)(null, null, mx, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: xx => "forceDepthWrite" in xx,
            get: xx => xx.forceDepthWrite,
            set: (xx, Hx) => {
              xx.forceDepthWrite = Hx
            }
          },
          metadata: hx
        }, dH, GH), (0, rx.h)(null, null, sx, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: xx => "depthFunction" in xx,
            get: xx => xx.depthFunction,
            set: (xx, Hx) => {
              xx.depthFunction = Hx
            }
          },
          metadata: hx
        }, bH, MH), (0, rx.h)(null, null, nx, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: xx => "separateCullingPass" in xx,
            get: xx => xx.separateCullingPass,
            set: (xx, Hx) => {
              xx.separateCullingPass = Hx
            }
          },
          metadata: hx
        }, QH, mH), (0, rx.h)(null, null, lx, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: xx => "_fogEnabled" in xx,
            get: xx => xx._fogEnabled,
            set: (xx, Hx) => {
              xx._fogEnabled = Hx
            }
          },
          metadata: hx
        }, sH, nH), (0, rx.h)(null, null, ex, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: xx => "pointSize" in xx,
            get: xx => xx.pointSize,
            set: (xx, Hx) => {
              xx.pointSize = Hx
            }
          },
          metadata: hx
        }, lH, eH), (0, rx.h)(null, null, px, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "zOffset" in xx,
            get: xx => xx.zOffset,
            set: (xx, Hx) => {
              xx.zOffset = Hx
            }
          },
          metadata: hx
        }, pH, EH), (0, rx.h)(null, null, Ex, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: xx => "zOffsetUnits" in xx,
            get: xx => xx.zOffsetUnits,
            set: (xx, Hx) => {
              xx.zOffsetUnits = Hx
            }
          },
          metadata: hx
        }, RH, UH), (0, rx.h)(null, null, Lx, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: xx => "_isVertexOutputInvariant" in xx,
            get: xx => xx._isVertexOutputInvariant,
            set: (xx, Hx) => {
              xx._isVertexOutputInvariant = Hx
            }
          },
          metadata: hx
        }, qH, LH), hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hx
        })
      })(), xx.TriangleFillMode = 0, xx.WireFrameFillMode = 1, xx.PointFillMode = 2, xx.PointListDrawMode = 3, xx.LineListDrawMode = 4, xx.LineLoopDrawMode = 5, xx.LineStripDrawMode = 6, xx.TriangleStripDrawMode = 7, xx.TriangleFanDrawMode = 8, xx.ClockWiseSideOrientation = 0, xx.CounterClockWiseSideOrientation = 1, xx.ImageProcessingDirtyFlag = 64, xx.TextureDirtyFlag = 1, xx.LightDirtyFlag = 2, xx.FresnelDirtyFlag = 4, xx.AttributesDirtyFlag = 8, xx.MiscDirtyFlag = 16, xx.PrePassDirtyFlag = 32, xx.AllDirtyFlag = 127, xx.MATERIAL_OPAQUE = 0, xx.MATERIAL_ALPHATEST = 1, xx.MATERIAL_ALPHABLEND = 2, xx.MATERIAL_ALPHATESTANDBLEND = 3, xx.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, xx.MATERIAL_NORMALBLENDMETHOD_RNM = 1, xx.LIGHTFALLOFF_PHYSICAL = 0, xx.LIGHTFALLOFF_GLTF = 1, xx.LIGHTFALLOFF_STANDARD = 2, xx.OnEventObservable = new cx.c, xx.ForceVertexOutputInvariant = !1, xx._AllDirtyCallBack = xx => xx.markAllAsDirty(), xx._ImageProcessingDirtyCallBack = xx => xx.markAsImageProcessingDirty(), xx._TextureDirtyCallBack = xx => xx.markAsTexturesDirty(), xx._FresnelDirtyCallBack = xx => xx.markAsFresnelDirty(), xx._MiscDirtyCallBack = xx => xx.markAsMiscDirty(), xx._PrePassDirtyCallBack = xx => xx.markAsPrePassDirty(), xx._LightsDirtyCallBack = xx => xx.markAsLightDirty(), xx._AttributeDirtyCallBack = xx => xx.markAsAttributesDirty(), xx._FresnelAndMiscDirtyCallBack = Hx => {
        xx._FresnelDirtyCallBack(Hx), xx._MiscDirtyCallBack(Hx)
      }, xx._TextureAndMiscDirtyCallBack = Hx => {
        xx._TextureDirtyCallBack(Hx), xx._MiscDirtyCallBack(Hx)
      }, xx._DirtyCallbackArray = [], xx._RunDirtyCallBacks = Hx => {
        for (const Ox of xx._DirtyCallbackArray) Ox(Hx)
      }, xx
    })();
    Object.getOwnPropertyDescriptor(fx.prototype, "pluginManager") || Object.defineProperty(fx.prototype, "pluginManager", (0, Ax.f)("Material", "pluginManager"))
  },
  43087: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42617);
    class Kx {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(xx) {
        this._DiffuseTextureEnabled !== xx && (this._DiffuseTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(xx) {
        this._BaseWeightTextureEnabled !== xx && (this._BaseWeightTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(xx) {
        this._BaseDiffuseRoughnessTextureEnabled !== xx && (this._BaseDiffuseRoughnessTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(xx) {
        this._DetailTextureEnabled !== xx && (this._DetailTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(xx) {
        this._DecalMapEnabled !== xx && (this._DecalMapEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(xx) {
        this._AmbientTextureEnabled !== xx && (this._AmbientTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(xx) {
        this._OpacityTextureEnabled !== xx && (this._OpacityTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(xx) {
        this._ReflectionTextureEnabled !== xx && (this._ReflectionTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(xx) {
        this._EmissiveTextureEnabled !== xx && (this._EmissiveTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(xx) {
        this._SpecularTextureEnabled !== xx && (this._SpecularTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(xx) {
        this._BumpTextureEnabled !== xx && (this._BumpTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(xx) {
        this._LightmapTextureEnabled !== xx && (this._LightmapTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(xx) {
        this._RefractionTextureEnabled !== xx && (this._RefractionTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(xx) {
        this._ColorGradingTextureEnabled !== xx && (this._ColorGradingTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(xx) {
        this._FresnelEnabled !== xx && (this._FresnelEnabled = xx, rx.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(xx) {
        this._ClearCoatTextureEnabled !== xx && (this._ClearCoatTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(xx) {
        this._ClearCoatBumpTextureEnabled !== xx && (this._ClearCoatBumpTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(xx) {
        this._ClearCoatTintTextureEnabled !== xx && (this._ClearCoatTintTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(xx) {
        this._SheenTextureEnabled !== xx && (this._SheenTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(xx) {
        this._AnisotropicTextureEnabled !== xx && (this._AnisotropicTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(xx) {
        this._ThicknessTextureEnabled !== xx && (this._ThicknessTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(xx) {
        this._RefractionIntensityTextureEnabled !== xx && (this._RefractionIntensityTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(xx) {
        this._TranslucencyIntensityTextureEnabled !== xx && (this._TranslucencyIntensityTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(xx) {
        this._TranslucencyColorTextureEnabled !== xx && (this._TranslucencyColorTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(xx) {
        this._IridescenceTextureEnabled !== xx && (this._IridescenceTextureEnabled = xx, rx.d.MarkAllMaterialsAsDirty(1))
      }
    }
    Kx._DiffuseTextureEnabled = !0, Kx._BaseWeightTextureEnabled = !0, Kx._BaseDiffuseRoughnessTextureEnabled = !0, Kx._DetailTextureEnabled = !0, Kx._DecalMapEnabled = !0, Kx._AmbientTextureEnabled = !0, Kx._OpacityTextureEnabled = !0, Kx._ReflectionTextureEnabled = !0, Kx._EmissiveTextureEnabled = !0, Kx._SpecularTextureEnabled = !0, Kx._BumpTextureEnabled = !0, Kx._LightmapTextureEnabled = !0, Kx._RefractionTextureEnabled = !0, Kx._ColorGradingTextureEnabled = !0, Kx._FresnelEnabled = !0, Kx._ClearCoatTextureEnabled = !0, Kx._ClearCoatBumpTextureEnabled = !0, Kx._ClearCoatTintTextureEnabled = !0, Kx._SheenTextureEnabled = !0, Kx._AnisotropicTextureEnabled = !0, Kx._ThicknessTextureEnabled = !0, Kx._RefractionIntensityTextureEnabled = !0, Kx._TranslucencyIntensityTextureEnabled = !0, Kx._TranslucencyColorTextureEnabled = !0, Kx._IridescenceTextureEnabled = !0
  },
  43083: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      Ab: () => Ix,
      B: () => bx,
      F: () => Px,
      I: () => dx,
      J: () => Gx,
      N: () => Xx,
      R: () => ix,
      U: () => Ux,
      W: () => lx,
      Z: () => sx,
      bb: () => mx,
      c: () => Qx,
      db: () => Tx,
      eb: () => Mx,
      f: () => zx,
      g: () => ox,
      i: () => Ax,
      ib: () => qx,
      j: () => fx,
      k: () => ux,
      lb: () => Lx,
      m: () => tx,
      ob: () => Vx,
      q: () => jx,
      qb: () => gx,
      tb: () => Bx,
      u: () => Nx,
      wb: () => Zx,
      x: () => ax
    });
    var rx = Ox(41066),
      Kx = Ox(39456),
      hx = Ox(42968),
      cx = Ox(43085),
      Jx = Ox(43087);

    function tx(xx, Hx, Ox) {
      if (!xx || xx.LOGARITHMICDEPTH || xx.indexOf && xx.indexOf("LOGARITHMICDEPTH") >= 0) {
        const xx = Ox.activeCamera;
        1 === xx.mode && rx.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Hx.setFloat("logarithmicDepthConstant", 2 / (Math.log(xx.maxZ + 1) / Math.LN2))
      }
    }
    const Sx = {
        r: 0,
        g: 0,
        b: 0
      },
      Dx = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function ox(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      Ox && xx.fogEnabled && (!Hx || Hx.applyFog) && 0 !== xx.fogMode && (Ox.setFloat4("vFogInfos", xx.fogMode, xx.fogStart, xx.fogEnd, xx.fogDensity), rx ? (xx.fogColor.toLinearSpaceToRef(Sx, xx.rj().useExactSrgbConversions), Ox.setColor3("vFogColor", Sx)) : Ox.setColor3("vFogColor", xx.fogColor))
    }

    function ix(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
      const ox = xx.numMaxInfluencers || xx.numInfluencers;
      return ox <= 0 ? 0 : (Hx.push("#define MORPHTARGETS"), xx.hasPositions && Hx.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), xx.hasNormals && Hx.push("#define MORPHTARGETTEXTURE_HASNORMALS"), xx.hasTangents && Hx.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), xx.hasUVs && Hx.push("#define MORPHTARGETTEXTURE_HASUVS"), xx.hasUV2s && Hx.push("#define MORPHTARGETTEXTURE_HASUV2S"), xx.hasColors && Hx.push("#define MORPHTARGETTEXTURE_HASCOLORS"), xx.supportsPositions && Kx && Hx.push("#define MORPHTARGETS_POSITION"), xx.supportsNormals && hx && Hx.push("#define MORPHTARGETS_NORMAL"), xx.supportsTangents && cx && Hx.push("#define MORPHTARGETS_TANGENT"), xx.supportsUVs && Jx && Hx.push("#define MORPHTARGETS_UV"), xx.supportsUV2s && tx && Hx.push("#define MORPHTARGETS_UV2"), xx.supportsColors && Sx && Hx.push("#define MORPHTARGETS_COLOR"), Hx.push("#define NUM_MORPH_INFLUENCERS " + ox), xx.isUsingTextureForTargets && Hx.push("#define MORPHTARGETS_TEXTURE"), Dx.NUM_MORPH_INFLUENCERS = ox, Dx.NORMAL = hx, Dx.TANGENT = cx, Dx.UV = Jx, Dx.UV2 = tx, Dx.COLOR = Sx, Xx(Ox, rx, Dx, Kx), ox)
    }

    function Xx(xx, Hx, Ox) {
      let hx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const cx = Ox.NUM_MORPH_INFLUENCERS;
      if (cx > 0 && Kx.c.LastCreatedEngine) {
        const Jx = Kx.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          tx = Hx.morphTargetManager;
        if (tx?.isUsingTextureForTargets) return;
        const Sx = tx && tx.supportsPositions && hx,
          Dx = tx && tx.supportsNormals && Ox.NORMAL,
          ox = tx && tx.supportsTangents && Ox.TANGENT,
          ix = tx && tx.supportsUVs && Ox.UV1,
          Xx = tx && tx.supportsUV2s && Ox.UV2,
          Ix = tx && tx.supportsColors && Ox.VERTEXCOLOR;
        for (let Ox = 0; Ox < cx; Ox++) Sx && xx.push("position" + Ox), Dx && xx.push("normal" + Ox), ox && xx.push("tangent" + Ox), ix && xx.push("uv_" + Ox), Xx && xx.push("uv2_" + Ox), Ix && xx.push("color" + Ox), xx.length > Jx && rx.d.Error("Cannot add more vertex attributes for mesh " + Hx.name)
      }
    }

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      xx.push("world0"), xx.push("world1"), xx.push("world2"), xx.push("world3"), Hx && (xx.push("previousWorld0"), xx.push("previousWorld1"), xx.push("previousWorld2"), xx.push("previousWorld3"))
    }

    function jx(xx, Hx) {
      const Ox = xx.morphTargetManager;
      xx && Ox && Hx.setFloatArray("morphTargetInfluences", Ox.influences)
    }

    function Nx(xx, Hx) {
      Hx.bindToEffect(xx, "Scene")
    }

    function Ax(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Sx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Dx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        ox = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        ix = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (xx.texturesEnabled && Kx && Jx.b.ReflectionTextureEnabled) {
        if (Ox.MHx("reflectionMatrix", Kx.getReflectionTextureMatrix()), Ox.updateFloat2("vReflectionInfos", Kx.level * xx.iblIntensity, ix), tx && Kx.boundingBoxSize) {
          const xx = Kx;
          Ox.updateVector3("vReflectionPosition", xx.boundingBoxPosition), Ox.updateVector3("vReflectionSize", xx.boundingBoxSize)
        }
        if (hx) {
          const xx = Kx.getSize().width;
          Ox.updateFloat2("vReflectionFilteringInfo", xx, Math.log2(xx))
        }
        if (Dx && !Hx.USEIRRADIANCEMAP) {
          const xx = Kx.sphericalPolynomial;
          if (Hx.USESPHERICALFROMREFLECTIONMAP && xx)
            if (Hx.SPHERICAL_HARMONICS) {
              const Hx = xx.preScaledHarmonics;
              Ox.updateVector3("vSphericalL00", Hx.l00), Ox.updateVector3("vSphericalL1_1", Hx.l1_1), Ox.updateVector3("vSphericalL10", Hx.l10), Ox.updateVector3("vSphericalL11", Hx.l11), Ox.updateVector3("vSphericalL2_2", Hx.l2_2), Ox.updateVector3("vSphericalL2_1", Hx.l2_1), Ox.updateVector3("vSphericalL20", Hx.l20), Ox.updateVector3("vSphericalL21", Hx.l21), Ox.updateVector3("vSphericalL22", Hx.l22)
            } else Ox.updateFloat3("vSphericalX", xx.x.x, xx.x.y, xx.x.z), Ox.updateFloat3("vSphericalY", xx.y.x, xx.y.y, xx.y.z), Ox.updateFloat3("vSphericalZ", xx.z.x, xx.z.y, xx.z.z), Ox.updateFloat3("vSphericalXX_ZZ", xx.xx.x - xx.zz.x, xx.xx.y - xx.zz.y, xx.xx.z - xx.zz.z), Ox.updateFloat3("vSphericalYY_ZZ", xx.yy.x - xx.zz.x, xx.yy.y - xx.zz.y, xx.yy.z - xx.zz.z), Ox.updateFloat3("vSphericalZZ", xx.zz.x, xx.zz.y, xx.zz.z), Ox.updateFloat3("vSphericalXY", xx.xy.x, xx.xy.y, xx.xy.z), Ox.updateFloat3("vSphericalYZ", xx.yz.x, xx.yz.y, xx.yz.z), Ox.updateFloat3("vSphericalZX", xx.zx.x, xx.zx.y, xx.zx.z)
        } else Sx && Hx.USEIRRADIANCEMAP && Hx.USE_IRRADIANCE_DOMINANT_DIRECTION && Kx.irradianceTexture && Ox.updateVector3("vReflectionDominantDirection", Kx.irradianceTexture._dominantDirection);
        cx && Ox.updateFloat3("vReflectionMicrosurfaceInfos", Kx.getSize().width, Kx.lodGenerationScale, Kx.lodGenerationOffset)
      }
      ox && Ox.updateColor3("vReflectionColor", rx)
    }

    function fx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (rx && Jx.b.ReflectionTextureEnabled) {
        Hx.LODBASEDMICROSFURACE ? Ox.setTexture("reflectionSampler", rx) : (Ox.setTexture("reflectionSampler", rx._lodTextureMid || rx), Ox.setTexture("reflectionSamplerLow", rx._lodTextureLow || rx), Ox.setTexture("reflectionSamplerHigh", rx._lodTextureHigh || rx)), Hx.USEIRRADIANCEMAP && Ox.setTexture("irradianceSampler", rx.irradianceTexture);
        const hx = xx.iblCdfGenerator;
        Kx && hx && Ox.setTexture("icdfSampler", hx.getIcdfTexture())
      }
    }

    function Tx(xx, Hx, Ox) {
      Hx._needUVs = !0, Hx[Ox] = !0, xx.optimizeUVAllocation && xx.getTextureMatrix().isIdentityAs3x2() ? (Hx[Ox + "DIRECTUV"] = xx.coordinatesIndex + 1, Hx["MAINUV" + (xx.coordinatesIndex + 1)] = !0) : Hx[Ox + "DIRECTUV"] = 0
    }

    function ax(xx, Hx, Ox) {
      const rx = xx.getTextureMatrix();
      Hx.MHx(Ox + "Matrix", rx)
    }

    function Px(xx, Hx, Ox) {
      Ox.BAKED_VERTEX_ANIMATION_TEXTURE && Ox.INSTANCES && xx.push("bakedVertexAnimationSettingsInstanced")
    }

    function zx(xx, Hx, Ox) {
      var rx;
      if (Hx && xx && (xx.computeBonesUsingShaders && Hx._bonesComputationForcedToCPU && (xx.computeBonesUsingShaders = !1), xx.useBones && xx.computeBonesUsingShaders && xx.skeleton)) {
        const Kx = xx.skeleton;
        if (Kx.isUsingTextureForMatrices && Hx.getUniformIndex("boneTextureInfo") > -1) {
          const Ox = Kx.getTransformMatrixTexture(xx);
          Hx.setTexture("boneSampler", Ox), Hx.setFloat2("boneTextureInfo", Kx._textureWidth, Kx._textureHeight)
        } else {
          const hx = Kx.getTransformMatrices(xx);
          hx && (Hx.setMatrices("mBones", hx), Ox && xx.qL().prePassRenderer && xx.qL().prePassRenderer.getIndex(2) && (Ox.previousBones[xx.uniqueId] || (Ox.previousBones[xx.uniqueId] = hx.slice()), Hx.setMatrices("mPreviousBones", Ox.previousBones[xx.uniqueId]), rx = hx, Ox.previousBones[xx.uniqueId].set(rx)))
        }
      }
    }

    function Wx(xx, Hx, Ox, rx, Kx) {
      let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      xx._bindLight(Hx, Ox, rx, Kx, hx)
    }
    const Yx = 4,
      Fx = new WeakMap;

    function ux(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const hx = Math.min(Hx.lightSources.length, Kx);
      for (let cx = 0; cx < hx; cx++) {
        Wx(Hx.lightSources[cx], cx, xx, Ox, "boolean" === typeof rx ? rx : rx.SPECULARTERM, Hx.receiveShadows)
      }
    }

    function dx(xx, Hx, Ox, rx) {
      Ox.NUM_BONE_INFLUENCERS > 0 && (rx.addCPUSkinningFallback(0, Hx), xx.push("matricesIndices"), xx.push("matricesWeights"), Ox.NUM_BONE_INFLUENCERS > 4 && (xx.push("matricesIndicesExtra"), xx.push("matricesWeightsExtra")))
    }

    function Gx(xx, Hx) {
      (Hx.INSTANCES || Hx.THIN_INSTANCES) && Ix(xx, !!Hx.PREPASS_VELOCITY), Hx.INSTANCESCOLOR && xx.push("instanceColor")
    }

    function bx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kx = 0;
      for (let hx = 0; hx < Ox && xx["LIGHT" + hx]; hx++) hx > 0 && (Kx = rx + hx, Hx.addFallback(Kx, "LIGHT" + hx)), xx.SHADOWS || (xx["SHADOW" + hx] && Hx.addFallback(rx, "SHADOW" + hx), xx["SHADOWPCF" + hx] && Hx.addFallback(rx, "SHADOWPCF" + hx), xx["SHADOWPCSS" + hx] && Hx.addFallback(rx, "SHADOWPCSS" + hx), xx["SHADOWPOISSON" + hx] && Hx.addFallback(rx, "SHADOWPOISSON" + hx), xx["SHADOWESM" + hx] && Hx.addFallback(rx, "SHADOWESM" + hx), xx["SHADOWCLOSEESM" + hx] && Hx.addFallback(rx, "SHADOWCLOSEESM" + hx));
      return Kx
    }

    function Mx(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sx = arguments.length > 9 ? arguments[9] : void 0,
        Dx = arguments.length > 10 ? arguments[10] : void 0;
      if (cx._areMiscDirty) {
        cx.LOGARITHMICDEPTH = Ox, cx.POINTSIZE = rx, cx.FOG = Kx && function(xx, Hx) {
          return Hx.fogEnabled && xx.applyFog && 0 !== Hx.fogMode
        }(xx, Hx), cx.NONUNIFORMSCALING = xx.nonUniformScaling, cx.ALPHATEST = hx, cx.DECAL_AFTER_DETAIL = Jx, cx.USE_VERTEX_PULLING = tx, cx.RIGHT_HANDED = Hx.useRightHandedSystem;
        const ox = tx ? Sx?.geometry?.getIndexBuffer() : null,
          ix = !!Sx && Sx.isUnIndexed;
        cx.VERTEX_PULLING_USE_INDEX_BUFFER = !!ox && !ix, cx.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!ox || ix) && ox.is32Bits, cx.VERTEXOUTPUT_INVARIANT = !!Dx
      }
    }

    function Qx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!xx.lightsEnabled || rx) return !0;
      const Kx = Hx.lightSources,
        hx = Math.min(Kx.length, Ox);
      for (let cx = 0; cx < hx; cx++)
        if (!Kx[cx].areLightTexturesReady()) return !1;
      return !0
    }

    function mx(xx, Hx, Ox, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!Ox._areLightsDirty) return Ox._needNormals;
      const Jx = hx;
      hx = function(xx, Hx) {
        const Ox = xx.rj().getCaps().maxUniformBuffersPerShaderStage;
        if (null == Ox) return Hx;
        const rx = Math.max(Ox - Yx, 1);
        return Math.min(Hx, rx)
      }(xx, hx);
      let tx = 0;
      const Sx = {
        needNormals: Ox._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (xx.lightsEnabled && !cx) {
        Hx.lightSources.length > hx && hx < Jx && function(xx, Hx, Ox, Kx) {
          let hx = Fx.get(xx);
          hx || (hx = new Set, Fx.set(xx, hx)), hx.has(Kx) || (hx.add(Kx), rx.d.Warn(`maxSimultaneousLights is ${Hx} but this engine supports at most ${Ox} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Kx} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Kx+Yx} uniform buffers, over the device limit of ${xx.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${Ox}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${Ox} or less to silence this warning.`))
        }(xx.rj(), Jx, hx, Math.min(Hx.lightSources.length, Jx));
        for (const rx of Hx.lightSources)
          if (nx(xx, Hx, rx, tx, Ox, Kx, Sx), tx++, tx === hx) break
      }
      Ox.SPECULARTERM = Sx.specularEnabled, Ox.SHADOWS = Sx.shadowEnabled;
      const Dx = Math.max(hx, Ox.MAXLIGHTCOUNT || 0);
      for (let rx = tx; rx < Dx; rx++) void 0 !== Ox["LIGHT" + rx] && (Ox["LIGHT" + rx] = !1, Ox["HEMILIGHT" + rx] = !1, Ox["POINTLIGHT" + rx] = !1, Ox["DIRLIGHT" + rx] = !1, Ox["SPOTLIGHT" + rx] = !1, Ox["AREALIGHT" + rx] = !1, Ox["CLUSTLIGHT" + rx] = !1, Ox["SHADOW" + rx] = !1, Ox["SHADOWCSM" + rx] = !1, Ox["SHADOWCSMDEBUG" + rx] = !1, Ox["SHADOWCSMNUM_CASCADES" + rx] = !1, Ox["SHADOWCSMUSESHADOWMAXZ" + rx] = !1, Ox["SHADOWCSMNOBLEND" + rx] = !1, Ox["SHADOWCSM_RIGHTHANDED" + rx] = !1, Ox["SHADOWPCF" + rx] = !1, Ox["SHADOWPCSS" + rx] = !1, Ox["SHADOWPOISSON" + rx] = !1, Ox["SHADOWESM" + rx] = !1, Ox["SHADOWCLOSEESM" + rx] = !1, Ox["SHADOWCUBE" + rx] = !1, Ox["SHADOWLOWQUALITY" + rx] = !1, Ox["SHADOWMEDIUMQUALITY" + rx] = !1);
      Ox.LIGHTCOUNT = tx, Ox.MAXLIGHTCOUNT = hx;
      const ox = xx.rj().getCaps();
      return void 0 === Ox.SHADOWFLOAT && (Sx.needRebuild = !0), Ox.SHADOWFLOAT = Sx.shadowEnabled && (ox.textureFloatRender && ox.textureFloatLinearFiltering || ox.textureHalfFloatRender && ox.textureHalfFloatLinearFiltering), Ox.LIGHTMAPEXCLUDED = Sx.lightmapMode, Sx.needRebuild && Ox.rebuild(), Sx.needNormals
    }

    function sx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Hx && Jx.b.ReflectionTextureEnabled) {
        if (!Hx.isReadyOrNotBlocking()) return !1;
        Ox._needNormals = !0, Ox.REFLECTION = !0, Ox.GAMMAREFLECTION = Hx.gammaSpace, Ox.RGBDREFLECTION = Hx.isRGBD, Ox.LODINREFLECTIONALPHA = Hx.lodLevelInAlpha, Ox.LINEARSPECULARREFLECTION = Hx.linearSpecularLOD, Ox.USEIRRADIANCEMAP = !1, Ox.LODBASEDMICROSFURACE = xx.rj().getCaps().textureLOD;
        const cx = xx.rj();
        switch (rx && Kx > 0 ? (Ox.NUM_SAMPLES = "" + Kx, cx._features.needTypeSuffixInShaderConstants && (Ox.NUM_SAMPLES = Ox.NUM_SAMPLES + "u"), Ox.REALTIME_FILTERING = !0, xx.iblCdfGenerator && (Ox.IBL_CDF_FILTERING = !0)) : Ox.REALTIME_FILTERING = !1, Ox.INVERTCUBICMAP = 6 === Hx.coordinatesMode, Ox.REFLECTIONMAP_3D = Hx.isCube, Ox.REFLECTIONMAP_OPPOSITEZ = Ox.REFLECTIONMAP_3D && xx.useRightHandedSystem ? !Hx.invertZ : Hx.invertZ, Ox.REFLECTIONMAP_CUBIC = !1, Ox.REFLECTIONMAP_EXPLICIT = !1, Ox.REFLECTIONMAP_PLANAR = !1, Ox.REFLECTIONMAP_PROJECTION = !1, Ox.REFLECTIONMAP_SKYBOX = !1, Ox.REFLECTIONMAP_SPHERICAL = !1, Ox.REFLECTIONMAP_EQUIRECTANGULAR = !1, Ox.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Ox.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Hx.coordinatesMode) {
          case 0:
            Ox.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            Ox.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            Ox.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            Ox.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            Ox.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            Ox.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            Ox.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            Ox.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            Ox.REFLECTIONMAP_CUBIC = !0, Ox.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Hx.boundingBoxSize
        }
        5 !== Hx.coordinatesMode && (Hx.irradianceTexture ? (Ox.USEIRRADIANCEMAP = !0, Ox.USESPHERICALFROMREFLECTIONMAP = !1, Ox.USESPHERICALINVERTEX = !1, Hx.irradianceTexture._dominantDirection ? Ox.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : Ox.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Hx.isCube && (Ox.USESPHERICALFROMREFLECTIONMAP = !0, Ox.USEIRRADIANCEMAP = !1, Ox.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Ox.USESPHERICALINVERTEX = hx))
      } else Ox.REFLECTION = !1, Ox.REFLECTIONMAP_3D = !1, Ox.REFLECTIONMAP_SPHERICAL = !1, Ox.REFLECTIONMAP_PLANAR = !1, Ox.REFLECTIONMAP_CUBIC = !1, Ox.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, Ox.REFLECTIONMAP_PROJECTION = !1, Ox.REFLECTIONMAP_SKYBOX = !1, Ox.REFLECTIONMAP_EXPLICIT = !1, Ox.REFLECTIONMAP_EQUIRECTANGULAR = !1, Ox.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Ox.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Ox.INVERTCUBICMAP = !1, Ox.USESPHERICALFROMREFLECTIONMAP = !1, Ox.USEIRRADIANCEMAP = !1, Ox.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Ox.USESPHERICALINVERTEX = !1, Ox.REFLECTIONMAP_OPPOSITEZ = !1, Ox.LODINREFLECTIONALPHA = !1, Ox.GAMMAREFLECTION = !1, Ox.RGBDREFLECTION = !1, Ox.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function nx(xx, Hx, Ox, rx, Kx, cx, Jx) {
      switch (Jx.needNormals = !0, void 0 === Kx["LIGHT" + rx] && (Jx.needRebuild = !0), Kx["LIGHT" + rx] = !0, Kx["SPOTLIGHT" + rx] = !1, Kx["HEMILIGHT" + rx] = !1, Kx["POINTLIGHT" + rx] = !1, Kx["DIRLIGHT" + rx] = !1, Kx["AREALIGHT" + rx] = !1, Kx["CLUSTLIGHT" + rx] = !1, Ox.prepareLightSpecificDefines(Kx, rx), Kx["LIGHT_FALLOFF_PHYSICAL" + rx] = !1, Kx["LIGHT_FALLOFF_GLTF" + rx] = !1, Kx["LIGHT_FALLOFF_STANDARD" + rx] = !1, Ox.falloffType) {
        case hx.e.FALLOFF_GLTF:
          Kx["LIGHT_FALLOFF_GLTF" + rx] = !0;
          break;
        case hx.e.FALLOFF_PHYSICAL:
          Kx["LIGHT_FALLOFF_PHYSICAL" + rx] = !0;
          break;
        case hx.e.FALLOFF_STANDARD:
          Kx["LIGHT_FALLOFF_STANDARD" + rx] = !0
      }
      if (cx && !Ox.specular.equalsFloats(0, 0, 0) && (Jx.specularEnabled = !0), Kx["SHADOW" + rx] = !1, Kx["SHADOWCSM" + rx] = !1, Kx["SHADOWCSMDEBUG" + rx] = !1, Kx["SHADOWCSMNUM_CASCADES" + rx] = !1, Kx["SHADOWCSMUSESHADOWMAXZ" + rx] = !1, Kx["SHADOWCSMNOBLEND" + rx] = !1, Kx["SHADOWCSM_RIGHTHANDED" + rx] = !1, Kx["SHADOWPCF" + rx] = !1, Kx["SHADOWPCSS" + rx] = !1, Kx["SHADOWPOISSON" + rx] = !1, Kx["SHADOWESM" + rx] = !1, Kx["SHADOWCLOSEESM" + rx] = !1, Kx["SHADOWCUBE" + rx] = !1, Kx["SHADOWLOWQUALITY" + rx] = !1, Kx["SHADOWMEDIUMQUALITY" + rx] = !1, Hx && Hx.receiveShadows && xx.shadowsEnabled && Ox.shadowEnabled) {
        const Hx = Ox.getShadowGenerator(xx.activeCamera) ?? Ox.getShadowGenerator();
        if (Hx) {
          const xx = Hx.getShadowMap();
          xx && xx.renderList && xx.renderList.length > 0 && (Jx.shadowEnabled = !0, Hx.prepareDefines(Kx, rx))
        }
      }
      Ox.lightmapMode != hx.e.LIGHTMAP_DEFAULT ? (Jx.lightmapMode = !0, Kx["LIGHTMAPEXCLUDED" + rx] = !0, Kx["LIGHTMAPNOSPECULAR" + rx] = Ox.lightmapMode == hx.e.LIGHTMAP_SHADOWSONLY) : (Kx["LIGHTMAPEXCLUDED" + rx] = !1, Kx["LIGHTMAPNOSPECULAR" + rx] = !1)
    }

    function lx(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tx = function(xx, Hx) {
          let Ox = !1;
          if (xx.activeCamera) {
            const rx = Hx.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Kx = Hx.CAMERA_PERSPECTIVE ? 1 : 0,
              hx = 1 === xx.activeCamera.mode ? 1 : 0,
              cx = 0 === xx.activeCamera.mode ? 1 : 0;
            (rx ^ hx || Kx ^ cx) && (Hx.CAMERA_ORTHOGRAPHIC = 1 === hx, Hx.CAMERA_PERSPECTIVE = 1 === cx, Ox = !0)
          }
          return Ox
        }(xx, rx);
      !1 !== hx && (tx = (0, cx.j)(Ox, xx, rx)), rx.DEPTHPREPASS !== !Hx.getColorWrite() && (rx.DEPTHPREPASS = !rx.DEPTHPREPASS, tx = !0), rx.INSTANCES !== Kx && (rx.INSTANCES = Kx, tx = !0), rx.THIN_INSTANCES !== Jx && (rx.THIN_INSTANCES = Jx, tx = !0), tx && rx.markAsUnprocessed()
    }
    const ex = 40,
      px = 64,
      Ex = new WeakMap,
      Rx = new WeakSet;

    function Ux(xx, Hx, Ox, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Jx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Hx._areAttributesDirty && Hx._needNormals === Hx._normals && Hx._needUVs === Hx._uvs) return !1;
      Hx._normals = Hx._needNormals, Hx._uvs = Hx._needUVs, Hx.NORMAL = Hx._needNormals && xx.isVerticesDataPresent("normal"), Hx._needNormals && xx.isVerticesDataPresent("tangent") && (Hx.TANGENT = !0);
      for (let rx = 1; rx <= 6; ++rx) Hx["UV" + rx] = !!Hx._needUVs && xx.isVerticesDataPresent(`uv${1===rx?"":rx}`);
      if (Ox) {
        const Ox = xx.useVertexColors && xx.isVerticesDataPresent("color");
        Hx.VERTEXCOLOR = Ox, Hx.VERTEXALPHA = xx.hasVertexAlpha && Ox && cx
      }
      return xx.isVerticesDataPresent("instanceColor") && (xx.Qtx || xx.hasThinInstances) && (Hx.INSTANCESCOLOR = !0), Kx && function(xx, Hx) {
        if (xx.useBones && xx.computeBonesUsingShaders && xx.skeleton) {
          Hx.NUM_BONE_INFLUENCERS = xx.numBoneInfluencers;
          const Ox = void 0 !== Hx.BONETEXTURE;
          if (xx.skeleton.isUsingTextureForMatrices && Ox) Hx.BONETEXTURE = !0;
          else {
            Hx.BonesPerMesh = xx.skeleton.bones.length + 1, Hx.BONETEXTURE = !Ox && void 0;
            const Kx = xx.qL(),
              hx = Kx.prePassRenderer;
            if (hx && hx.enabled) {
              const Ox = -1 === hx.excludedSkinnedMesh.indexOf(xx);
              Hx.BONES_VELOCITY_ENABLED = Ox
            }
            const cx = !0 === Hx.MULTIVIEW,
              Jx = 2 * Hx.BonesPerMesh + (cx ? 1 : 0);
            if (Ex.get(xx.skeleton) !== Jx) {
              Ex.set(xx.skeleton, Jx);
              const Ox = Kx.rj().getCaps().maxVertexUniformVectors;
              if (Ox && !Rx.has(xx.skeleton)) {
                const Kx = 4 * Hx.BonesPerMesh,
                  hx = cx ? px : ex,
                  Jx = Math.max(Ox - hx, 0);
                (Kx > Jx || cx && 3 * Kx > Ox) && (Rx.add(xx.skeleton), rx.d.Warn(`Skeleton "${xx.skeleton.name}": ${xx.skeleton.bones.length} bones stored as vertex uniforms use ${Kx} of ~${Jx} usable uniform vectors${cx?" (multiview)":""} on a device reporting ${Ox}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Hx.NUM_BONE_INFLUENCERS = 0, Hx.BonesPerMesh = 0, void 0 !== Hx.BONETEXTURE && (Hx.BONETEXTURE = !1)
      }(xx, Hx), hx && function(xx, Hx) {
        const Ox = xx.morphTargetManager;
        Ox ? (Hx.MORPHTARGETS_UV = Ox.supportsUVs && Hx.UV1, Hx.MORPHTARGETS_UV2 = Ox.supportsUV2s && Hx.UV2, Hx.MORPHTARGETS_TANGENT = Ox.supportsTangents && Hx.TANGENT, Hx.MORPHTARGETS_NORMAL = Ox.supportsNormals && Hx.NORMAL, Hx.MORPHTARGETS_POSITION = Ox.supportsPositions, Hx.MORPHTARGETS_COLOR = Ox.supportsColors, Hx.MORPHTARGETTEXTURE_HASUVS = Ox.hasUVs, Hx.MORPHTARGETTEXTURE_HASUV2S = Ox.hasUV2s, Hx.MORPHTARGETTEXTURE_HASTANGENTS = Ox.hasTangents, Hx.MORPHTARGETTEXTURE_HASNORMALS = Ox.hasNormals, Hx.MORPHTARGETTEXTURE_HASPOSITIONS = Ox.hasPositions, Hx.MORPHTARGETTEXTURE_HASCOLORS = Ox.hasColors, Hx.NUM_MORPH_INFLUENCERS = Ox.numMaxInfluencers || Ox.numInfluencers, Hx.MORPHTARGETS = Hx.NUM_MORPH_INFLUENCERS > 0, Hx.MORPHTARGETS_TEXTURE = Ox.isUsingTextureForTargets) : (Hx.MORPHTARGETS_UV = !1, Hx.MORPHTARGETS_UV2 = !1, Hx.MORPHTARGETS_TANGENT = !1, Hx.MORPHTARGETS_NORMAL = !1, Hx.MORPHTARGETS_POSITION = !1, Hx.MORPHTARGETS_COLOR = !1, Hx.MORPHTARGETTEXTURE_HASUVS = !1, Hx.MORPHTARGETTEXTURE_HASUV2S = !1, Hx.MORPHTARGETTEXTURE_HASTANGENTS = !1, Hx.MORPHTARGETTEXTURE_HASNORMALS = !1, Hx.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Hx.MORPHTARGETTEXTURE_HAS_COLORS = !1, Hx.MORPHTARGETS = !1, Hx.NUM_MORPH_INFLUENCERS = 0)
      }(xx, Hx), Jx && function(xx, Hx) {
        const Ox = xx.bakedVertexAnimationManager;
        Hx.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Ox || !Ox.isEnabled)
      }(xx, Hx), !0
    }

    function qx(xx, Hx) {
      if (xx.activeCamera) {
        const Ox = Hx.MULTIVIEW;
        Hx.MULTIVIEW = null !== xx.activeCamera.outputRenderTarget && xx.activeCamera.outputRenderTarget.getViewCount() > 1, Hx.MULTIVIEW != Ox && Hx.markAsUnprocessed()
      }
    }

    function Lx(xx, Hx, Ox) {
      const rx = Hx.ORDER_INDEPENDENT_TRANSPARENCY,
        Kx = Hx.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Hx.ORDER_INDEPENDENT_TRANSPARENCY = xx.useOrderIndependentTransparency && Ox, Hx.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !xx.rj().getCaps().textureFloatLinearFiltering, rx === Hx.ORDER_INDEPENDENT_TRANSPARENCY && Kx === Hx.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Hx.markAsUnprocessed()
    }

    function Vx(xx, Hx, Ox) {
      const rx = Hx.PREPASS;
      if (!Hx._arePrePassDirty) return;
      const Kx = [{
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
      if (xx.prePassRenderer && xx.prePassRenderer.enabled && Ox) {
        Hx.PREPASS = !0, Hx.SCENE_MRT_COUNT = xx.prePassRenderer.mrtCount, Hx.PREPASS_NORMAL_WORLDSPACE = xx.prePassRenderer.generateNormalsInWorldSpace, Hx.PREPASS_COLOR = !0, Hx.PREPASS_COLOR_INDEX = 0;
        for (let Ox = 0; Ox < Kx.length; Ox++) {
          const rx = xx.prePassRenderer.getIndex(Kx[Ox].type); - 1 !== rx ? (Hx[Kx[Ox].define] = !0, Hx[Kx[Ox].index] = rx) : Hx[Kx[Ox].define] = !1
        }
      } else {
        Hx.PREPASS = !1;
        for (let xx = 0; xx < Kx.length; xx++) Hx[Kx[xx].define] = !1
      }
      Hx.PREPASS != rx && (Hx.markAsUnprocessed(), Hx.markAsImageProcessingDirty())
    }

    function wx(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Jx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Kx && Kx.push("Light" + xx), hx || (Hx.push("vLightData" + xx, "vLightDiffuse" + xx, "vLightSpecular" + xx, "vLightDirection" + xx, "vLightWidth" + xx, "vLightHeight" + xx, "vLightFalloff" + xx, "vLightGround" + xx, "vSliceData" + xx, "vSliceRanges" + xx, "lightMatrix" + xx, "shadowsInfo" + xx, "depthValues" + xx), Ox.push("shadowTexture" + xx), Ox.push("depthTexture" + xx), Hx.push("viewFrustumZ" + xx, "cascadeBlendFactor" + xx, "lightSizeUVCorrection" + xx, "depthCorrection" + xx, "penumbraDarkness" + xx, "frustumLengths" + xx), rx && (Ox.push("projectionLightTexture" + xx), Hx.push("textureProjectionMatrix" + xx)), cx && Ox.push("iesLightTexture" + xx), tx && Ox.push("rectAreaLightEmissionTexture" + xx), Jx && (Ox.push("lightDataTexture" + xx), Sx || Ox.push("tileMaskTexture" + xx)))
    }

    function Bx(xx, Hx, Ox) {
      const rx = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      Ox && rx.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), xx.push(...rx);
      Hx.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Zx(xx, Hx, Ox) {
      let rx, Kx, hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        cx = null;
      if (xx.uniformsNames) {
        const Jx = xx;
        rx = Jx.uniformsNames, Kx = Jx.uniformBuffersNames, Hx = Jx.samplers, Ox = Jx.defines, hx = Jx.maxSimultaneousLights || 0, cx = Jx.shaderLanguage ?? null
      } else rx = xx, Hx || (Hx = []);
      for (let Jx = 0; Jx < hx && Ox["LIGHT" + Jx]; Jx++) wx(Jx, rx, Hx, Ox["PROJECTEDLIGHTTEXTURE" + Jx], Kx, !1, Ox["IESLIGHTTEXTURE" + Jx], Ox["CLUSTLIGHT" + Jx], Ox["RECTAREALIGHTEMISSIONTEXTURE" + Jx], 1 === cx);
      Ox.NUM_MORPH_INFLUENCERS && (rx.push("morphTargetInfluences"), rx.push("morphTargetCount")), Ox.BAKED_VERTEX_ANIMATION_TEXTURE && (rx.push("bakedVertexAnimationSettings"), rx.push("bakedVertexAnimationTextureSizeInverted"), rx.push("bakedVertexAnimationTime"), Hx.push("bakedVertexAnimationTexture"))
    }

    function gx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      xx.addUniform("vReflectionInfos", 2), xx.addUniform("reflectionMatrix", 16), Hx && xx.addUniform("vReflectionMicrosurfaceInfos", 3), Ox && (xx.addUniform("vReflectionPosition", 3), xx.addUniform("vReflectionSize", 3)), rx && (xx.addUniform("vReflectionFilteringInfo", 2), xx.addUniform("vReflectionDominantDirection", 3)), hx && xx.addUniform("vReflectionColor", 3), Kx && (xx.addUniform("vSphericalL00", 3), xx.addUniform("vSphericalL1_1", 3), xx.addUniform("vSphericalL10", 3), xx.addUniform("vSphericalL11", 3), xx.addUniform("vSphericalL2_2", 3), xx.addUniform("vSphericalL2_1", 3), xx.addUniform("vSphericalL20", 3), xx.addUniform("vSphericalL21", 3), xx.addUniform("vSphericalL22", 3), xx.addUniform("vSphericalX", 3), xx.addUniform("vSphericalY", 3), xx.addUniform("vSphericalZ", 3), xx.addUniform("vSphericalXX_ZZ", 3), xx.addUniform("vSphericalYY_ZZ", 3), xx.addUniform("vSphericalZZ", 3), xx.addUniform("vSphericalXY", 3), xx.addUniform("vSphericalYZ", 3), xx.addUniform("vSphericalZX", 3))
    }
  },
  43093: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(39428),
      Kx = Ox(43039);
    class hx extends Kx.b {
      constructor(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(xx, Hx, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new rx.b, this._storeEffectOnSubMeshes = Ox
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(xx, Hx) {
        return !!xx && (!this._storeEffectOnSubMeshes || (!xx.YG || 0 === xx.YG.length || this.isReadyForSubMesh(xx, xx.YG[0], Hx)))
      }
      _isReadyForSubMesh(xx) {
        const Hx = xx.materialDefines;
        return !(this.checkReadyOnEveryCall || !xx.effect || !Hx || Hx._renderId !== this.qL().getRenderId())
      }
      bindOnlyWorldMatrix(xx) {
        this._activeEffect.setMatrix("world", xx)
      }
      bindOnlyNormalMatrix(xx) {
        this._activeEffect.setMatrix("normalMatrix", xx)
      }
      bind(xx, Hx) {
        Hx && this.bindForSubMesh(xx, Hx, Hx.YG[0])
      }
      _afterBind(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(xx, Hx, Ox), this.qL()._cachedEffect = Hx, Ox ? Ox._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return Ox._drawWrapper._forceRebindOnNextCall || xx.isCachedMaterialInvalid(this, Hx, rx)
      }
      dispose(xx, Hx, Ox) {
        this._activeEffect = void 0, super.dispose(xx, Hx, Ox)
      }
    }
  },
  43113: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      const Hx = xx.getVertexBuffers();
      if (!Hx) return null;
      let Ox = rx.get(xx);
      if (Ox) {
        let xx = !1;
        for (const rx in Hx)
          if (!Ox.has(rx)) {
            xx = !0;
            break
          } if (!xx) return Ox
      } else Ox = new Map, rx.set(xx, Ox);
      for (const rx in Hx) {
        const xx = Hx[rx];
        if (xx) {
          const Hx = xx.byteOffset,
            Kx = xx.byteStride,
            hx = xx.type,
            cx = xx.normalized;
          Ox.set(rx, {
            offset: Hx,
            stride: Kx,
            type: hx,
            normalized: cx
          })
        }
      }
      return Ox
    }

    function hx(xx, Hx) {
      Hx.forEach(((Hx, Ox) => {
        const rx = `vp_${Ox}_info`;
        xx.setFloat4(rx, Hx.offset, Hx.stride, Hx.type, Hx.normalized ? 1 : 0)
      }))
    }
  },
  43072: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      f: () => tx
    });
    var rx = Ox(42735),
      Kx = Ox(39428),
      hx = Ox(42738);
    let cx = (() => {
      var xx;
      let Hx, Ox, Kx = [];
      return xx = class {
        static extractMinAndMaxIndexed(xx, Hx, Ox, rx, Kx, hx) {
          for (let cx = Ox; cx < Ox + rx; cx++) {
            const Ox = 3 * Hx[cx],
              rx = xx[Ox],
              Jx = xx[Ox + 1],
              tx = xx[Ox + 2];
            Kx.minimizeInPlaceFromFloats(rx, Jx, tx), hx.maximizeInPlaceFromFloats(rx, Jx, tx)
          }
        }
        static extractMinAndMax(xx, Hx, Ox, rx, Kx, hx) {
          for (let cx = Hx, Jx = Hx * rx; cx < Hx + Ox; cx++, Jx += rx) {
            const Hx = xx[Jx],
              Ox = xx[Jx + 1],
              rx = xx[Jx + 2];
            Kx.minimizeInPlaceFromFloats(Hx, Ox, rx), hx.maximizeInPlaceFromFloats(Hx, Ox, rx)
          }
        }
      }, (() => {
        const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Hx = [hx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], Ox = [hx.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, rx.h)(xx, null, Hx, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: xx => "extractMinAndMaxIndexed" in xx,
            get: xx => xx.extractMinAndMaxIndexed
          },
          metadata: cx
        }, null, Kx), (0, rx.h)(xx, null, Ox, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: xx => "extractMinAndMax" in xx,
            get: xx => xx.extractMinAndMax
          },
          metadata: cx
        }, null, Kx), cx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cx
        }), (0, rx.k)(xx, Kx)
      })(), xx
    })();

    function Jx(xx, Hx, Ox, rx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Jx = new Kx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        tx = new Kx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return cx.extractMinAndMaxIndexed(xx, Hx, Ox, rx, Jx, tx), hx && (Jx.x -= Jx.x * hx.x + hx.y, Jx.y -= Jx.y * hx.x + hx.y, Jx.z -= Jx.z * hx.x + hx.y, tx.x += tx.x * hx.x + hx.y, tx.y += tx.y * hx.x + hx.y, tx.z += tx.z * hx.x + hx.y), {
        minimum: Jx,
        maximum: tx
      }
    }

    function tx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        hx = arguments.length > 4 ? arguments[4] : void 0;
      const Jx = new Kx.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        tx = new Kx.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return hx || (hx = 3), cx.extractMinAndMax(xx, Hx, Ox, hx, Jx, tx), rx && (Jx.x -= Jx.x * rx.x + rx.y, Jx.y -= Jx.y * rx.x + rx.y, Jx.z -= Jx.z * rx.x + rx.y, tx.x += tx.x * rx.x + rx.y, tx.y += tx.y * rx.x + rx.y, tx.z += tx.z * rx.x + rx.y), {
        minimum: Jx,
        maximum: tx
      }
    }
  },
  43047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx
    });
    var rx, Kx = Ox(42912),
      hx = Ox(43053),
      cx = Ox(43059),
      Jx = Ox(43072),
      tx = Ox(43078),
      Sx = Ox(42595);
    class Dx {
      get materialDefines() {
        const xx = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof xx ? null : xx
      }
      set materialDefines(xx) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = xx
      }
      _getDrawWrapper(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xx = xx ?? this._engine.currentRenderPassId;
        let Ox = this._drawWrappers[xx];
        return !Ox && Hx && (this._drawWrappers[xx] = Ox = new tx.b(this._mesh.qL().rj())), Ox
      }
      _removeDrawWrapper(xx) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[xx]?.dispose(Hx), this._drawWrappers[xx] = void 0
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Kx = this._drawWrapper;
        Kx.setEffect(xx, Hx, rx), void 0 !== Ox && (Kx.materialContext = Ox), xx || (Kx.defines = null, Kx.materialContext = void 0)
      }
      resetDrawCache(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== xx) return void this._removeDrawWrapper(xx, !0, Hx);
          for (const xx of this._drawWrappers) xx?.dispose(Hx)
        }
        this._drawWrappers = []
      }
      static AddToMesh(xx, Hx, Ox, rx, Kx, hx, cx) {
        return new Dx(xx, Hx, Ox, rx, Kx, hx, cx, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          tx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = xx, this.verticesStart = Hx, this.verticesCount = Ox, this.indexStart = rx, this.indexCount = Kx, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = hx, this._renderingMesh = cx || hx, tx && hx.YG.push(this), this._engine = this._mesh.qL().rj(), this.resetDrawCache(), this._trianglePlanes = [], this._id = hx.YG.length - 1, Jx && (this.refreshBoundingInfo(), hx.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      Kw() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.Kw() : this._boundingInfo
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
      Sj() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Hx = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Hx) return xx && this._mesh.qL()._hasDefaultMaterial ? this._mesh.qL().defaultMaterial : null;
        if (this._isMultiMaterial(Hx)) {
          const xx = Hx.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== xx && (this._currentMaterial = xx, this.resetDrawCache()), xx
        }
        return Hx
      }
      _isMultiMaterial(xx) {
        return void 0 !== xx.getSubMaterial
      }
      refreshBoundingInfo() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (xx || (xx = this._renderingMesh.getVerticesData(Kx.k.PositionKind)), !xx) return this._boundingInfo = this._mesh.Kw(), this;
        const Hx = this._renderingMesh.thx();
        let Ox;
        if (0 === this.indexStart && this.indexCount === Hx.length) {
          const xx = this._renderingMesh.Kw();
          Ox = {
            minimum: xx.minimum.clone(),
            maximum: xx.maximum.clone()
          }
        } else Ox = (0, Jx.c)(xx, Hx, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(Ox.minimum, Ox.maximum) : this._boundingInfo = new cx.c(Ox.minimum, Ox.maximum), this
      }
      _checkCollision(xx) {
        return this.Kw()._checkCollision(xx)
      }
      updateBoundingInfo(xx) {
        let Hx = this.Kw();
        return Hx || (this.refreshBoundingInfo(), Hx = this.Kw()), Hx && Hx.update(xx), this
      }
      isInFrustum(xx) {
        const Hx = this.Kw();
        return !!Hx && Hx.isInFrustum(xx, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(xx) {
        const Hx = this.Kw();
        return !!Hx && Hx.isCompletelyInFrustum(xx)
      }
      render(xx) {
        return this._renderingMesh.render(this, xx, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(xx, Hx) {
        if (!this._linesIndexBuffer) {
          const Ox = 6 * Math.floor(this.indexCount / 3),
            rx = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(Ox) : new Uint16Array(Ox);
          let Kx = 0;
          if (0 === xx.length)
            for (let xx = this.indexStart; xx < this.indexStart + this.indexCount; xx += 3) rx[Kx++] = xx, rx[Kx++] = xx + 1, rx[Kx++] = xx + 1, rx[Kx++] = xx + 2, rx[Kx++] = xx + 2, rx[Kx++] = xx;
          else
            for (let Hx = this.indexStart; Hx < this.indexStart + this.indexCount; Hx += 3) rx[Kx++] = xx[Hx], rx[Kx++] = xx[Hx + 1], rx[Kx++] = xx[Hx + 1], rx[Kx++] = xx[Hx + 2], rx[Kx++] = xx[Hx + 2], rx[Kx++] = xx[Hx];
          this._linesIndexBuffer = Hx.createIndexBuffer(rx), this._linesIndexCount = rx.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(xx) {
        const Hx = this.Kw();
        return !!Hx && xx.intersectsBox(Hx.boundingBox)
      }
      intersects(xx, Hx, Ox, rx, Kx) {
        const hx = this.Sj();
        if (!hx) return null;
        let cx = 3,
          Jx = !1;
        switch (hx.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            cx = 1, Jx = !0
        }
        return 4 === hx.fillMode ? Ox.length ? this._intersectLines(xx, Hx, Ox, this._mesh.intersectionThreshold, rx) : this._intersectUnIndexedLines(xx, Hx, Ox, this._mesh.intersectionThreshold, rx) : !Ox.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(xx, Hx, Ox, rx, Kx) : this._intersectTriangles(xx, Hx, Ox, cx, Jx, rx, Kx)
      }
      _intersectLines(xx, Hx, Ox, rx, Kx) {
        let cx = null;
        for (let Jx = this.indexStart; Jx < this.indexStart + this.indexCount; Jx += 2) {
          const tx = Hx[Ox[Jx]],
            Sx = Hx[Ox[Jx + 1]],
            Dx = xx.intersectionSegment(tx, Sx, rx);
          if (!(Dx < 0) && ((Kx || !cx || Dx < cx.distance) && (cx = new hx.d(null, null, Dx), cx.faceId = Jx / 2, Kx))) break
        }
        return cx
      }
      _intersectUnIndexedLines(xx, Hx, Ox, rx, Kx) {
        let cx = null;
        for (let Jx = this.verticesStart; Jx < this.verticesStart + this.verticesCount; Jx += 2) {
          const Ox = Hx[Jx],
            tx = Hx[Jx + 1],
            Sx = xx.intersectionSegment(Ox, tx, rx);
          if (!(Sx < 0) && ((Kx || !cx || Sx < cx.distance) && (cx = new hx.d(null, null, Sx), cx.faceId = Jx / 2, Kx))) break
        }
        return cx
      }
      _intersectTriangles(xx, Hx, Ox, rx, Kx, hx, cx) {
        let Jx = null,
          tx = -1;
        for (let Sx = this.indexStart; Sx < this.indexStart + this.indexCount - (3 - rx); Sx += rx) {
          tx++;
          const rx = Ox[Sx],
            Dx = Ox[Sx + 1],
            ox = Ox[Sx + 2];
          if (Kx && 4294967295 === ox) {
            Sx += 2;
            continue
          }
          const ix = Hx[rx],
            Xx = Hx[Dx],
            Ix = Hx[ox];
          if (!ix || !Xx || !Ix) continue;
          if (cx && !cx(ix, Xx, Ix, xx, rx, Dx, ox)) continue;
          const jx = xx.intersectsTriangle(ix, Xx, Ix);
          if (jx) {
            if (jx.distance < 0) continue;
            if ((hx || !Jx || jx.distance < Jx.distance) && (Jx = jx, Jx.faceId = tx, hx)) break
          }
        }
        return Jx
      }
      _intersectUnIndexedTriangles(xx, Hx, Ox, rx, Kx) {
        let hx = null;
        for (let cx = this.verticesStart; cx < this.verticesStart + this.verticesCount; cx += 3) {
          const Ox = Hx[cx],
            Jx = Hx[cx + 1],
            tx = Hx[cx + 2];
          if (Kx && !Kx(Ox, Jx, tx, xx, -1, -1, -1)) continue;
          const Sx = xx.intersectsTriangle(Ox, Jx, tx);
          if (Sx) {
            if (Sx.distance < 0) continue;
            if ((rx || !hx || Sx.distance < hx.distance) && (hx = Sx, hx.faceId = cx / 3, rx)) break
          }
        }
        return hx
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(xx, Hx) {
        const Ox = new Dx(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, xx, Hx, !1);
        if (!this.IsGlobal) {
          const xx = this.Kw();
          if (!xx) return Ox;
          Ox._boundingInfo = new cx.c(xx.minimum, xx.maximum)
        }
        return Ox
      }
      dispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.qL().rj()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Hx = this._mesh.YG.indexOf(this);
        this._mesh.YG.splice(Hx, 1), this.resetDrawCache(void 0, xx)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(xx, Hx, Ox, rx, Kx) {
        let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = Number.MAX_VALUE,
          Jx = -Number.MAX_VALUE;
        const tx = (Kx || rx).thx();
        for (let Sx = Hx; Sx < Hx + Ox; Sx++) {
          const xx = tx[Sx];
          xx < cx && (cx = xx), xx > Jx && (Jx = xx)
        }
        return new Dx(xx, cx, Jx - cx + 1, Hx, Ox, rx, Kx, hx)
      }
    }(rx = Dx.prototype).projectToRef ?? (rx.projectToRef = (0, Sx.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);