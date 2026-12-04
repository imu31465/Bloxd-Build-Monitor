export const id = 323;
export const ids = [323];
export const modules = {
  43767: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF {
      constructor(FF, cF, IF) {
        this.bu = FF, this.bv = cF, this.distance = IF, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43782: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(40083),
      sF = IF(40071),
      AF = IF(40076);
    class uF {
      constructor(FF, cF, IF) {
        this.vectors = (0, KF.b)(8, sF.o.Zero), this.center = sF.o.Zero(), this.centerWorld = sF.o.Zero(), this.extendSize = sF.o.Zero(), this.extendSizeWorld = sF.o.Zero(), this.directions = (0, KF.b)(3, sF.o.Zero), this.vectorsWorld = (0, KF.b)(8, sF.o.Zero), this.minimumWorld = sF.o.Zero(), this.maximumWorld = sF.o.Zero(), this.minimum = sF.o.Zero(), this.maximum = sF.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(FF, cF, IF)
      }
      reConstruct(FF, cF, IF) {
        const KF = FF.x,
          AF = FF.y,
          uF = FF.z,
          iF = cF.x,
          bF = cF.y,
          oF = cF.z,
          rF = this.vectors;
        this.minimum.gIF(KF, AF, uF), this.maximum.gIF(iF, bF, oF), rF[0].gIF(KF, AF, uF), rF[1].gIF(iF, bF, oF), rF[2].gIF(iF, AF, uF), rF[3].gIF(KF, bF, uF), rF[4].gIF(KF, AF, oF), rF[5].gIF(iF, bF, uF), rF[6].gIF(KF, bF, oF), rF[7].gIF(iF, AF, oF), cF.addToRef(FF, this.center).scaleInPlace(.5), cF.subtractToRef(FF, this.extendSize).scaleInPlace(.5), this._worldMatrix = IF || sF.e.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(FF) {
        const cF = uF._TmpVector3,
          IF = this.maximum.subtractToRef(this.minimum, cF[0]),
          KF = IF.length();
        IF.normalizeFromLength(KF);
        const sF = KF * FF,
          AF = IF.scaleInPlace(.5 * sF),
          iF = this.center.subtractToRef(AF, cF[1]),
          bF = this.center.addToRef(AF, cF[2]);
        return this.reConstruct(iF, bF, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(FF) {
        const cF = this.minimumWorld,
          IF = this.maximumWorld,
          KF = this.directions,
          AF = this.vectorsWorld,
          uF = this.vectors;
        if (FF.isIdentity()) {
          cF.vy(this.minimum), IF.vy(this.maximum);
          for (let FF = 0; FF < 8; ++FF) AF[FF].vy(uF[FF]);
          this.extendSizeWorld.vy(this.extendSize), this.centerWorld.vy(this.center)
        } else {
          cF.RIF(Number.MAX_VALUE), IF.RIF(-Number.MAX_VALUE);
          for (let KF = 0; KF < 8; ++KF) {
            const iF = AF[KF];
            sF.o.TransformCoordinatesToRef(uF[KF], FF, iF), cF.minimizeInPlace(iF), IF.maximizeInPlace(iF)
          }
          IF.subtractToRef(cF, this.extendSizeWorld).scaleInPlace(.5), IF.addToRef(cF, this.centerWorld).scaleInPlace(.5)
        }
        sF.o.FromArrayToRef(FF.m, 0, KF[0]), sF.o.FromArrayToRef(FF.m, 4, KF[1]), sF.o.FromArrayToRef(FF.m, 8, KF[2]), this._worldMatrix = FF
      }
      isInFrustum(FF) {
        return uF.IsInFrustum(this.vectorsWorld, FF)
      }
      isCompletelyInFrustum(FF) {
        return uF.IsCompletelyInFrustum(this.vectorsWorld, FF)
      }
      intersectsPoint(FF) {
        const cF = this.minimumWorld,
          IF = this.maximumWorld,
          KF = cF.x,
          sF = cF.y,
          uF = cF.z,
          iF = IF.x,
          bF = IF.y,
          oF = IF.z,
          rF = FF.x,
          GF = FF.y,
          kF = FF.z,
          QF = -AF.b;
        return !(iF - rF < QF || QF > rF - KF) && (!(bF - GF < QF || QF > GF - sF) && !(oF - kF < QF || QF > kF - uF))
      }
      intersectsSphere(FF) {
        return uF.IntersectsSphere(this.minimumWorld, this.maximumWorld, FF.centerWorld, FF.radiusWorld)
      }
      intersectsMinMax(FF, cF) {
        const IF = this.minimumWorld,
          KF = this.maximumWorld,
          sF = IF.x,
          AF = IF.y,
          uF = IF.z,
          iF = KF.x,
          bF = KF.y,
          oF = KF.z,
          rF = FF.x,
          GF = FF.y,
          kF = FF.z,
          QF = cF.x,
          YF = cF.y,
          zF = cF.z;
        return !(iF < rF || sF > QF) && (!(bF < GF || AF > YF) && !(oF < kF || uF > zF))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(FF, cF) {
        return FF.intersectsMinMax(cF.minimumWorld, cF.maximumWorld)
      }
      static IntersectsSphere(FF, cF, IF, KF) {
        const AF = uF._TmpVector3[0];
        sF.o.ClampToRef(IF, FF, cF, AF);
        return sF.o.DistanceSquared(IF, AF) <= KF * KF
      }
      static IsCompletelyInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; ++IF) {
          const KF = cF[IF];
          for (let cF = 0; cF < 8; ++cF)
            if (KF.dotCoordinate(FF[cF]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; ++IF) {
          let KF = !0;
          const sF = cF[IF];
          for (let cF = 0; cF < 8; ++cF)
            if (sF.dotCoordinate(FF[cF]) >= 0) {
              KF = !1;
              break
            } if (KF) return !1
        }
        return !0
      }
    }
    uF._TmpVector3 = (0, KF.b)(3, sF.o.Zero)
  },
  43773: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => GF
    });
    var KF = IF(40083),
      sF = IF(40071),
      AF = IF(43782);
    class uF {
      constructor(FF, cF, IF) {
        this.center = sF.o.Zero(), this.centerWorld = sF.o.Zero(), this.minimum = sF.o.Zero(), this.maximum = sF.o.Zero(), this.reConstruct(FF, cF, IF)
      }
      reConstruct(FF, cF, IF) {
        this.minimum.vy(FF), this.maximum.vy(cF);
        const KF = sF.o.Distance(FF, cF);
        cF.addToRef(FF, this.center).scaleInPlace(.5), this.radius = .5 * KF, this._update(IF || sF.e.IdentityReadOnly)
      }
      scale(FF) {
        const cF = uF._TmpVector3,
          IF = this.maximum.subtractToRef(this.minimum, cF[0]),
          KF = IF.length();
        IF.normalizeFromLength(KF);
        const sF = KF * FF,
          AF = IF.scaleInPlace(.5 * sF),
          iF = this.center.subtractToRef(AF, cF[1]),
          bF = this.center.addToRef(AF, cF[2]);
        return this.reConstruct(iF, bF, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(FF) {
        if (FF.isIdentity()) this.centerWorld.vy(this.center), this.radiusWorld = this.radius;
        else {
          sF.o.TransformCoordinatesToRef(this.center, FF, this.centerWorld);
          const cF = uF._TmpVector3[0];
          sF.o.TransformNormalFromFloatsToRef(1, 1, 1, FF, cF), this.radiusWorld = Math.max(Math.abs(cF.x), Math.abs(cF.y), Math.abs(cF.z)) * this.radius
        }
      }
      isInFrustum(FF) {
        const cF = this.centerWorld,
          IF = this.radiusWorld;
        for (let KF = 0; KF < 6; KF++)
          if (FF[KF].dotCoordinate(cF) <= -IF) return !1;
        return !0
      }
      isCenterInFrustum(FF) {
        const cF = this.centerWorld;
        for (let IF = 0; IF < 6; IF++)
          if (FF[IF].dotCoordinate(cF) < 0) return !1;
        return !0
      }
      intersectsPoint(FF) {
        const cF = sF.o.DistanceSquared(this.centerWorld, FF);
        return !(this.radiusWorld * this.radiusWorld < cF)
      }
      static Intersects(FF, cF) {
        const IF = sF.o.DistanceSquared(FF.centerWorld, cF.centerWorld),
          KF = FF.radiusWorld + cF.radiusWorld;
        return !(KF * KF < IF)
      }
      static CreateFromCenterAndRadius(FF, cF, IF) {
        this._TmpVector3[0].vy(FF), this._TmpVector3[1].gIF(0, 0, cF), this._TmpVector3[2].vy(FF), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].VoF(this._TmpVector3[1]);
        const KF = new uF(this._TmpVector3[0], this._TmpVector3[2]);
        return KF._worldMatrix = IF || sF.e.Identity(), KF
      }
    }
    uF._TmpVector3 = (0, KF.b)(3, sF.o.Zero);
    const iF = {
        min: 0,
        max: 0
      },
      bF = {
        min: 0,
        max: 0
      },
      oF = (FF, cF, IF) => {
        const KF = sF.o.Dot(cF.centerWorld, FF),
          AF = Math.abs(sF.o.Dot(cF.directions[0], FF)) * cF.extendSize.x + Math.abs(sF.o.Dot(cF.directions[1], FF)) * cF.extendSize.y + Math.abs(sF.o.Dot(cF.directions[2], FF)) * cF.extendSize.z;
        IF.min = KF - AF, IF.max = KF + AF
      },
      rF = (FF, cF, IF) => (oF(FF, cF, iF), oF(FF, IF, bF), !(iF.min > bF.max || bF.min > iF.max));
    class GF {
      constructor(FF, cF, IF) {
        this._isLocked = !1, this.boundingBox = new AF.d(FF, cF, IF), this.foF = new uF(FF, cF, IF)
      }
      reConstruct(FF, cF, IF) {
        this.boundingBox.reConstruct(FF, cF, IF), this.foF.reConstruct(FF, cF, IF)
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
      set isLocked(FF) {
        this._isLocked = FF
      }
      update(FF) {
        this._isLocked || (this.boundingBox._update(FF), this.foF._update(FF))
      }
      centerOn(FF, cF) {
        const IF = GF._TmpVector3[0].vy(FF).VoF(cF),
          KF = GF._TmpVector3[1].vy(FF).addInPlace(cF);
        return this.boundingBox.reConstruct(IF, KF, this.boundingBox.getWorldMatrix()), this.foF.reConstruct(IF, KF, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(FF) {
        const cF = sF.o.Minimize(this.minimum, FF),
          IF = sF.o.Maximize(this.maximum, FF);
        return this.reConstruct(cF, IF, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(FF) {
        const cF = sF.l.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(cF);
        const IF = sF.l.vY[0];
        return sF.o.TransformCoordinatesToRef(FF.boundingBox.minimumWorld, cF, IF), this.encapsulate(IF), sF.o.TransformCoordinatesToRef(FF.boundingBox.maximumWorld, cF, IF), this.encapsulate(IF), this
      }
      scale(FF) {
        return this.boundingBox.scale(FF), this.foF.scale(FF), this
      }
      isInFrustum(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === cF || 3 === cF) && this.foF.isCenterInFrustum(FF)) return !0;
        if (!this.foF.isInFrustum(FF)) return !1;
        return !(1 !== cF && 3 !== cF) || this.boundingBox.isInFrustum(FF)
      }
      get diagonalLength() {
        const FF = this.boundingBox;
        return FF.maximumWorld.subtractToRef(FF.minimumWorld, GF._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(FF) {
        return this.boundingBox.isCompletelyInFrustum(FF)
      }
      _checkCollision(FF) {
        return FF._canDoCollision(this.foF.centerWorld, this.foF.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(FF) {
        return !!this.foF.centerWorld && (!!this.foF.intersectsPoint(FF) && !!this.boundingBox.intersectsPoint(FF))
      }
      intersects(FF, cF) {
        if (!uF.Intersects(this.foF, FF.foF)) return !1;
        if (!AF.d.Intersects(this.boundingBox, FF.boundingBox)) return !1;
        if (!cF) return !0;
        const IF = this.boundingBox,
          KF = FF.boundingBox;
        return !!rF(IF.directions[0], IF, KF) && (!!rF(IF.directions[1], IF, KF) && (!!rF(IF.directions[2], IF, KF) && (!!rF(KF.directions[0], IF, KF) && (!!rF(KF.directions[1], IF, KF) && (!!rF(KF.directions[2], IF, KF) && (!!rF(sF.o.Cross(IF.directions[0], KF.directions[0]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[0], KF.directions[1]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[0], KF.directions[2]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[1], KF.directions[0]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[1], KF.directions[1]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[1], KF.directions[2]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[2], KF.directions[0]), IF, KF) && (!!rF(sF.o.Cross(IF.directions[2], KF.directions[1]), IF, KF) && !!rF(sF.o.Cross(IF.directions[2], KF.directions[2]), IF, KF))))))))))))))
      }
    }
    GF._TmpVector3 = (0, KF.b)(2, sF.o.Zero)
  },
  43805: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => bF,
      m: () => iF,
      q: () => uF
    });
    var KF = IF(43606),
      sF = IF(40071);

    function AF(FF) {
      -1 === FF.indexOf("vClipPlane") && FF.push("vClipPlane"), -1 === FF.indexOf("vClipPlane2") && FF.push("vClipPlane2"), -1 === FF.indexOf("vClipPlane3") && FF.push("vClipPlane3"), -1 === FF.indexOf("vClipPlane4") && FF.push("vClipPlane4"), -1 === FF.indexOf("vClipPlane5") && FF.push("vClipPlane5"), -1 === FF.indexOf("vClipPlane6") && FF.push("vClipPlane6")
    }

    function uF(FF, cF, IF) {
      const KF = !!(FF.clipPlane ?? cF.clipPlane),
        sF = !!(FF.clipPlane2 ?? cF.clipPlane2),
        AF = !!(FF.clipPlane3 ?? cF.clipPlane3),
        uF = !!(FF.clipPlane4 ?? cF.clipPlane4),
        iF = !!(FF.clipPlane5 ?? cF.clipPlane5),
        bF = !!(FF.clipPlane6 ?? cF.clipPlane6);
      KF && IF.push("#define CLIPPLANE"), sF && IF.push("#define CLIPPLANE2"), AF && IF.push("#define CLIPPLANE3"), uF && IF.push("#define CLIPPLANE4"), iF && IF.push("#define CLIPPLANE5"), bF && IF.push("#define CLIPPLANE6")
    }

    function iF(FF, cF, IF) {
      let KF = !1;
      const sF = !!(FF.clipPlane ?? cF.clipPlane),
        AF = !!(FF.clipPlane2 ?? cF.clipPlane2),
        uF = !!(FF.clipPlane3 ?? cF.clipPlane3),
        iF = !!(FF.clipPlane4 ?? cF.clipPlane4),
        bF = !!(FF.clipPlane5 ?? cF.clipPlane5),
        oF = !!(FF.clipPlane6 ?? cF.clipPlane6);
      return IF.CLIPPLANE !== sF && (IF.CLIPPLANE = sF, KF = !0), IF.CLIPPLANE2 !== AF && (IF.CLIPPLANE2 = AF, KF = !0), IF.CLIPPLANE3 !== uF && (IF.CLIPPLANE3 = uF, KF = !0), IF.CLIPPLANE4 !== iF && (IF.CLIPPLANE4 = iF, KF = !0), IF.CLIPPLANE5 !== bF && (IF.CLIPPLANE5 = bF, KF = !0), IF.CLIPPLANE6 !== oF && (IF.CLIPPLANE6 = oF, KF = !0), KF
    }

    function bF(FF, cF, IF) {
      let KF = cF.clipPlane ?? IF.clipPlane;
      oF(FF, "vClipPlane", KF), KF = cF.clipPlane2 ?? IF.clipPlane2, oF(FF, "vClipPlane2", KF), KF = cF.clipPlane3 ?? IF.clipPlane3, oF(FF, "vClipPlane3", KF), KF = cF.clipPlane4 ?? IF.clipPlane4, oF(FF, "vClipPlane4", KF), KF = cF.clipPlane5 ?? IF.clipPlane5, oF(FF, "vClipPlane5", KF), KF = cF.clipPlane6 ?? IF.clipPlane6, oF(FF, "vClipPlane6", KF)
    }

    function oF(FF, cF, IF) {
      if (IF) {
        const AF = KF.e.vN()?.floatingOriginOffset || sF.o.ZeroReadOnly;
        FF.setFloat4(cF, IF.normal.x, IF.normal.y, IF.normal.z, IF.d + sF.o.Dot(IF.normal, AF))
      }
    }
  },
  43815: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(FF, cF) {
        this._defines[FF] || (FF < this._currentRank && (this._currentRank = FF), FF > this._maxRank && (this._maxRank = FF), this._defines[FF] = new Array), this._defines[FF].push(cF)
      }
      addCPUSkinningFallback(FF, cF) {
        this._mesh = cF, FF < this._currentRank && (this._currentRank = FF), FF > this._maxRank && (this._maxRank = FF)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(FF, cF) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, FF = FF.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), cF._bonesComputationForcedToCPU = !0;
          const IF = this._mesh.vN();
          for (let FF = 0; FF < IF.meshes.length; FF++) {
            const KF = IF.meshes[FF];
            if (KF.material) {
              if (KF.computeBonesUsingShaders && 0 !== KF.numBoneInfluencers)
                if (KF.material.getEffect() === cF) KF.computeBonesUsingShaders = !1;
                else if (KF.dL)
                for (const FF of KF.dL) {
                  if (FF.effect === cF) {
                    KF.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && KF.computeBonesUsingShaders && KF.numBoneInfluencers > 0 && (KF.computeBonesUsingShaders = !1)
          }
        } else {
          const cF = this._defines[this._currentRank];
          if (cF)
            for (let IF = 0; IF < cF.length; IF++) FF = FF.replace("#define " + cF[IF], "");
          this._currentRank++
        }
        return FF
      }
    }
  },
  43757: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => SF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43558),
      uF = IF(40097),
      iF = IF(40093),
      bF = IF(43762),
      oF = IF(43585),
      rF = IF(41720),
      GF = IF(40762),
      kF = IF(43796),
      QF = IF(43481);
    let YF = (() => {
      var FF;
      let cF, IF, AF, uF, iF, bF, oF, rF, GF, kF, YF, zF, BF = [];
      return FF = class {
        constructor() {
          this._func = (0, KF.h)(this, BF), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(FF) {
          this._func = FF
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(FF) {
          this._backFunc = FF
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(FF) {
          this._funcRef = FF
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(FF) {
          this._funcMask = FF
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(FF) {
          this._opStencilFail = FF
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(FF) {
          this._opDepthFail = FF
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(FF) {
          this._opStencilDepthPass = FF
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(FF) {
          this._backOpStencilFail = FF
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(FF) {
          this._backOpDepthFail = FF
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(FF) {
          this._backOpStencilDepthPass = FF
        }
        get mask() {
          return this._mask
        }
        set mask(FF) {
          this._mask = FF
        }
        get enabled() {
          return this._enabled
        }
        set enabled(FF) {
          this._enabled = FF
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(FF) {
          QF.b.Clone((() => FF), this)
        }
        serialize() {
          return QF.b.Serialize(this)
        }
        parse(FF, cF, IF) {
          QF.b.Parse((() => this), FF, cF, IF)
        }
      }, (() => {
        const QF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], uF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], (0, KF.f)(FF, null, cF, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: FF => "func" in FF,
            get: FF => FF.func
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, IF, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: FF => "backFunc" in FF,
            get: FF => FF.backFunc
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, AF, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: FF => "funcRef" in FF,
            get: FF => FF.funcRef
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, uF, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "funcMask" in FF,
            get: FF => FF.funcMask
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, iF, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "opStencilFail" in FF,
            get: FF => FF.opStencilFail
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, bF, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "opDepthFail" in FF,
            get: FF => FF.opDepthFail
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, oF, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "opStencilDepthPass" in FF,
            get: FF => FF.opStencilDepthPass
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, rF, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpStencilFail" in FF,
            get: FF => FF.backOpStencilFail
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, GF, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpDepthFail" in FF,
            get: FF => FF.backOpDepthFail
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, kF, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "backOpStencilDepthPass" in FF,
            get: FF => FF.backOpStencilDepthPass
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, YF, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: FF => "mask" in FF,
            get: FF => FF.mask
          },
          metadata: QF
        }, null, BF), (0, KF.f)(FF, null, zF, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "enabled" in FF,
            get: FF => FF.enabled
          },
          metadata: QF
        }, null, BF), QF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: QF
        })
      })(), FF
    })();
    var zF = IF(43798),
      BF = IF(43382),
      JF = IF(43351);
    let SF = (() => {
      var FF;
      let cF, IF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF = [],
        jF = [],
        NF = [],
        wF = [],
        EF = [],
        gF = [],
        WF = [],
        vF = [],
        Fc = [],
        cc = [],
        Ic = [],
        Kc = [],
        sc = [],
        Ac = [],
        uc = [],
        ic = [],
        bc = [],
        oc = [],
        rc = [],
        Gc = [],
        kc = [],
        Qc = [],
        Yc = [],
        zc = [],
        Bc = [],
        Jc = [],
        Sc = [],
        Vc = [],
        tc = [],
        Rc = [],
        pc = [],
        fc = [],
        Mc = [],
        ec = [],
        Dc = [],
        Lc = [],
        Cc = [],
        xc = [],
        ac = [],
        qc = [],
        Pc = [],
        Tc = [],
        dc = [],
        Xc = [],
        yc = [],
        lc = [],
        Hc = [],
        Oc = [],
        Uc = [],
        hc = [],
        mc = [];
      return FF = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(cF) {
          this._useVertexPulling !== cF && (this._useVertexPulling = cF, this.lsF(FF.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(FF) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(cF) {
          if (this._alpha === cF) return;
          const IF = this._alpha;
          this._alpha = cF, 1 !== IF && 1 !== cF || this.lsF(FF.MiscDirtyFlag + FF.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(cF) {
          this._backFaceCulling !== cF && (this._backFaceCulling = cF, this.lsF(FF.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(cF) {
          const IF = Math.max(0, Math.min(0 | cF, 4));
          this._textureRepetitionMode !== IF && (this._textureRepetitionMode = IF, this.lsF(FF.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(cF) {
          this._cullBackFaces !== cF && (this._cullBackFaces = cF, this.lsF(FF.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(FF) {
          this._blockDirtyMechanism !== FF && (this._blockDirtyMechanism = FF, FF || this.markDirty())
        }
        atomicMaterialsUpdate(FF) {
          this.blockDirtyMechanism = !0;
          try {
            FF(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(FF) {
          this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new uF.c), this._onBindObservable
        }
        set onBind(FF) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(FF)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new uF.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new uF.c), this._onEffectCreatedObservable
        }
        set alphaMode(FF) {
          this._alphaMode[0] = FF
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[IF] !== cF && (this._alphaMode[IF] = cF, this.lsF(FF.TextureDirtyFlag))
        }
        set needDepthPrePass(FF) {
          this._needDepthPrePass !== FF && (this._needDepthPrePass = FF, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(cF) {
          this._fogEnabled !== cF && (this._fogEnabled = cF, this.lsF(FF.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case FF.WireFrameFillMode:
            case FF.LineListDrawMode:
            case FF.LineLoopDrawMode:
            case FF.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(cF) {
          this.fillMode = cF ? FF.WireFrameFillMode : FF.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case FF.PointFillMode:
            case FF.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(cF) {
          this.fillMode = cF ? FF.PointFillMode : FF.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(cF) {
          this._fillMode !== cF && (this._fillMode = cF, this.lsF(FF.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(FF) {
          const cF = this.vN().gY().getCaps().fragmentDepthSupported;
          FF && !cF && rF.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = FF && cF, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(FF) {
          this._isVertexOutputInvariant !== FF && (this._isVertexOutputInvariant = FF, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(FF) {
          this._drawWrapper = FF
        }
        constructor(cF, IF, sF) {
          let bF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, KF.h)(this, ZF), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, KF.h)(this, jF, void 0), this.uniqueId = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, void 0)), this._loadedUniqueId = (0, KF.h)(this, EF), this.name = (0, KF.h)(this, gF, void 0), this.metadata = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, null)), this._internalMetadata = (0, KF.h)(this, Fc), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, KF.h)(this, cc, !1), this.checkReadyOnlyOnce = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, !1)), this.state = ((0, KF.h)(this, sc), (0, KF.h)(this, Ac, "")), this._alpha = ((0, KF.h)(this, uc), (0, KF.h)(this, ic, 1)), this.inspectableCustomProperties = (0, KF.h)(this, bc), this._backFaceCulling = (0, KF.h)(this, oc, !0), this._textureRepetitionMode = ((0, KF.h)(this, rc), (0, KF.h)(this, Gc, 0)), this.textureRepetitionHexTilingParams = ((0, KF.h)(this, kc), (0, KF.h)(this, Qc, [1, .6, 7, .5])), this._cullBackFaces = ((0, KF.h)(this, Yc), (0, KF.h)(this, zc, !0)), this._blockDirtyMechanism = ((0, KF.h)(this, Bc), !1), this.sideOrientation = (0, KF.h)(this, Jc, null), this.onCompiled = ((0, KF.h)(this, Sc), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.Iw = new uF.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, KF.h)(this, Vc, [2]), this._needDepthPrePass = ((0, KF.h)(this, tc), (0, KF.h)(this, Rc, !1)), this.disableDepthWrite = ((0, KF.h)(this, pc), (0, KF.h)(this, fc, !1)), this.disableColorWrite = ((0, KF.h)(this, Mc), (0, KF.h)(this, ec, !1)), this.forceDepthWrite = ((0, KF.h)(this, Dc), (0, KF.h)(this, Lc, !1)), this.depthFunction = ((0, KF.h)(this, Cc), (0, KF.h)(this, xc, 0)), this.separateCullingPass = ((0, KF.h)(this, ac), (0, KF.h)(this, qc, !1)), this._fogEnabled = ((0, KF.h)(this, Pc), (0, KF.h)(this, Tc, !0)), this.pointSize = ((0, KF.h)(this, dc), (0, KF.h)(this, Xc, 1)), this.zOffset = ((0, KF.h)(this, yc), (0, KF.h)(this, lc, 0)), this.zOffsetUnits = ((0, KF.h)(this, Hc), (0, KF.h)(this, Oc, 0)), this.clipPlane = (0, KF.h)(this, Uc), this.stencil = new YF, this._isVertexOutputInvariant = (0, KF.h)(this, hc, FF.ForceVertexOutputInvariant), this._materialContext = (0, KF.h)(this, mc), this._useUBO = !1, this._fillMode = FF.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = cF;
          const rF = IF || iF.e.LastCreatedScene;
          rF && (this._scene = rF, this._dirtyCallbacks = {}, this._forceGLSL = bF, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = cF || AF.l.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.gY().createMaterialContext(), this._drawWrapper = new kF.e(this._scene.gY(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new oF.e(this._scene.gY(), void 0, void 0, cF), this._useUBO = this.vN().gY().supportsUniformBuffers, this._createUniformBuffer(), sF || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), FF.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const FF = this.vN().gY();
          this._uniformBuffer?.dispose(), FF.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new oF.e(FF, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new oF.e(this._scene.gY(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(FF) {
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
        isReady(FF, cF) {
          return !0
        }
        isReadyForSubMesh(FF, cF, IF) {
          const KF = cF.materialDefines;
          return !!KF && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = KF, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        vN() {
          return this._scene
        }
        _getEffectiveOrientation(FF) {
          return null !== this.sideOrientation ? this.sideOrientation : FF.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(FF) {
          this._transparencyMode = FF
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === FF.MATERIAL_ALPHABLEND || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === FF.MATERIAL_ALPHATEST || this._transparencyMode === FF.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === FF.MATERIAL_OPAQUE || this._transparencyMode === FF.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(FF) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : FF.visibility < 1 || !this._disableAlphaBlending && (FF.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(FF) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(FF) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const IF = this.vN().meshes;
          for (const FF of IF)
            if (FF.dL)
              for (const IF of FF.dL)
                if (IF.Kz() === this)
                  for (const FF of IF._drawWrappers) FF && this._materialContext === FF.materialContext && (FF._wasPreviouslyReady = !1, FF._wasPreviouslyUsingInstances = null, FF._forceRebindOnNextCall = cF);
          cF && this.lsF(FF.AllDirtyFlag)
        }
        _preBind(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const KF = this._scene.gY(),
            sF = (null == IF ? this.sideOrientation : IF) === FF.ClockWiseSideOrientation,
            AF = cF || this._getDrawWrapper();
          return (0, BF.d)(AF) && AF.materialContext && (AF.materialContext.useVertexPulling = this.useVertexPulling), KF.enableEffect(AF), KF.setState(this.backFaceCulling, this.zOffset, !1, sF, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), sF
        }
        bind(FF, cF) {}
        buildUniformLayout() {
          const FF = this._uniformBuffer;
          this._eventInfo.ubo = FF, this._callbackPluginEventGeneric(8, this._eventInfo), FF.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(FF, cF, IF) {
          const KF = IF._drawWrapper;
          this._eventInfo.subMesh = IF, this._callbackPluginEventBindForSubMesh(this._eventInfo), KF._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(FF) {}
        bindView(FF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : FF.setMatrix("view", this.vN().getViewMatrix())
        }
        bindViewProjection(FF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (FF.setMatrix("viewProjection", this.vN().getTransformMatrix()), FF.setMatrix("projection", this.vN().getProjectionMatrix()), FF.setMatrix("inverseProjection", this.vN().getInverseProjectionMatrix()))
        }
        bindEyePosition(FF, cF) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(FF, cF)
        }
        _afterBind(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && cF && (this._needToBindSceneUbo = !1, (0, zF.D)(cF, this.vN().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = FF ? FF.visibility : 1, this._onBindObservable && FF && this._onBindObservable.notifyObservers(FF), this.disableDepthWrite) {
            const FF = this._scene.gY();
            this._cachedDepthWriteState = FF.getDepthWrite(), FF.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const FF = this._scene.gY();
            this._cachedColorWriteState = FF.getColorWrite(), FF.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const FF = this._scene.gY();
            this._cachedDepthFunctionState = FF.getDepthFunction() || 0, FF.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.gY().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.gY().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.gY().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(FF) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = FF, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(FF) {
          return null
        }
        _clonePlugins(cF, IF) {
          const KF = {};
          if (this._serializePlugins(KF), FF._ParsePlugins(KF, cF, this._scene, IF), this.pluginManager)
            for (const FF of this.pluginManager._plugins) {
              const IF = cF.pluginManager.getPlugin(FF.name);
              IF && FF.copyTo(IF)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const FF = [];
            for (const cF in this.meshMap) {
              const IF = this.meshMap[cF];
              IF && FF.push(IF)
            }
            return FF
          }
          return this._scene.meshes.filter((FF => FF.material === this))
        }
        forceCompilation(FF, cF, IF, KF) {
          const sF = {
              clipPlane: !1,
              useInstances: !1,
              ...IF
            },
            AF = this.vN(),
            uF = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const iF = () => {
            if (!this._scene || !this._scene.gY()) return;
            const IF = AF.clipPlane;
            if (sF.clipPlane && (AF.clipPlane = new GF.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let IF = !0,
                AF = null;
              if (FF.dL) {
                const cF = new bF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
                cF.materialDefines && (cF.materialDefines._renderId = -1), this.isReadyForSubMesh(FF, cF, sF.useInstances) || (cF.effect && cF.effect.getCompilationError() && cF.effect.allFallbacksProcessed() ? AF = cF.effect.getCompilationError() : (IF = !1, setTimeout(iF, 16)))
              }
              IF && (this.allowShaderHotSwapping = uF, AF && KF && KF(AF), cF && cF(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = uF, cF && cF(this)) : setTimeout(iF, 16);
            sF.clipPlane && (AF.clipPlane = IF)
          };
          iF()
        }
        async forceCompilationAsync(FF, cF) {
          return await new Promise(((IF, KF) => {
            this.forceCompilation(FF, (() => {
              IF()
            }), cF, (FF => {
              KF(FF)
            }))
          }))
        }
        lsF(cF) {
          this.vN().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (FF._DirtyCallbackArray.length = 0, cF & FF.ImageProcessingDirtyFlag && FF._DirtyCallbackArray.push(FF._ImageProcessingDirtyCallBack), cF & FF.TextureDirtyFlag && FF._DirtyCallbackArray.push(FF._TextureDirtyCallBack), cF & FF.LightDirtyFlag && FF._DirtyCallbackArray.push(FF._LightsDirtyCallBack), cF & FF.FresnelDirtyFlag && FF._DirtyCallbackArray.push(FF._FresnelDirtyCallBack), cF & FF.AttributesDirtyFlag && FF._DirtyCallbackArray.push(FF._AttributeDirtyCallBack), cF & FF.MiscDirtyFlag && FF._DirtyCallbackArray.push(FF._MiscDirtyCallBack), cF & FF.PrePassDirtyFlag && FF._DirtyCallbackArray.push(FF._PrePassDirtyCallBack), FF._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(FF._RunDirtyCallBacks), this.vN().resetCachedMaterial())
        }
        resetDrawCache() {
          const FF = this.vN().meshes;
          for (const cF of FF)
            if (cF.dL)
              for (const FF of cF.dL) FF.Kz() === this && FF.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(FF) {
          const cF = this.vN();
          if (cF.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const IF = cF.meshes;
          for (const KF of IF)
            if (KF.dL)
              for (const IF of KF.dL) {
                if ((IF.Kz() || (cF._hasDefaultMaterial ? cF.defaultMaterial : null)) === this)
                  for (const cF of IF._drawWrappers) cF && cF.defines && cF.defines.markAllAsDirty && this._materialContext === cF.materialContext && FF(cF.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.vN().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const FF = this.vN().enablePrePassRenderer();
          FF && FF.lsF()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(FF._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(FF._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(FF._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(FF._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(FF._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(FF._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(FF._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(FF._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const FF = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.Iw.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(FF)
            }))
          }
        }
        setPrePassRenderer(FF) {
          return !1
        }
        dispose(FF, cF, IF) {
          const KF = this.vN();
          if (KF.stopAnimation(this), KF.freeProcessedMaterials(), KF.removeMaterial(this), this._eventInfo.forceDisposeTextures = cF, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const FF = this._parentContainer.materials.indexOf(this);
            FF > -1 && this._parentContainer.materials.splice(FF, 1), this._parentContainer = null
          }
          if (!0 !== IF)
            if (this.meshMap)
              for (const sF in this.meshMap) {
                const FF = this.meshMap[sF];
                this._disposeMeshResources(FF)
              } else {
                const FF = KF.meshes;
                for (const cF of FF) this._disposeMeshResources(cF)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.Iw.notifyObservers(this), this.Iw.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(FF) {
          if (!FF) return;
          const cF = FF.geometry,
            IF = FF._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (FF.dL && IF)
              for (const KF of FF.dL) {
                const FF = KF._drawWrappers;
                for (let sF = 0; sF < FF.length; sF++) {
                  const AF = FF[sF]?.effect;
                  if (!AF) continue;
                  IF[sF] === this && (cF?._releaseVertexArrayObject(AF), KF._removeDrawWrapper(sF, !0, !0))
                }
              }
          } else cF?._releaseVertexArrayObject(this._drawWrapper.effect);
          FF.material !== this || FF.ZoF || (FF.material = null)
        }
        serialize() {
          const FF = QF.b.Serialize(this);
          return FF.stencil = this.stencil.serialize(), FF.uniqueId = this.uniqueId, this._serializePlugins(FF), FF
        }
        _serializePlugins(FF) {
          if (FF.plugins = {}, this.pluginManager)
            for (const cF of this.pluginManager._plugins) cF.doNotSerialize || (FF.plugins[cF.getClassName()] = cF.serialize())
        }
        static ParseAlphaMode(FF, cF) {
          void 0 !== FF._alphaMode ? cF._alphaMode = Array.isArray(FF._alphaMode) ? [...FF._alphaMode] : [FF._alphaMode] : void 0 !== FF.alphaMode ? cF._alphaMode = Array.isArray(FF.alphaMode) ? [...FF.alphaMode] : [FF.alphaMode] : cF._alphaMode = [2]
        }
        static Parse(cF, IF, KF) {
          if (cF.customType) {
            if ("BABYLON.PBRMaterial" === cF.customType && cF.overloadedAlbedo && (cF.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return rF.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else cF.customType = "BABYLON.StandardMaterial";
          const sF = AF.l.Instantiate(cF.customType).Parse(cF, IF, KF);
          return sF._loadedUniqueId = cF.uniqueId, FF.ParseAlphaMode(cF, sF), sF
        }
        static _ParsePlugins(FF, cF, IF, KF) {
          if (FF.plugins)
            for (const sF in FF.plugins) {
              const uF = FF.plugins[sF];
              let iF = cF.pluginManager?.getPlugin(uF.name);
              if (!iF) {
                const FF = AF.l.Instantiate("BABYLON." + sF);
                FF && (iF = new FF(cF))
              }
              iF?.parse(uF, IF, KF)
            }
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [(0, sF.K)()], IF = [(0, sF.K)()], JF = [(0, sF.K)()], SF = [(0, sF.K)()], VF = [(0, sF.K)()], tF = [(0, sF.K)()], RF = [(0, sF.K)()], pF = [(0, sF.K)("alpha")], fF = [(0, sF.K)("backFaceCulling")], MF = [(0, sF.K)("textureRepetitionMode")], eF = [(0, sF.K)("textureRepetitionHexTilingParams")], DF = [(0, sF.K)("cullBackFaces")], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], qF = [(0, sF.K)()], PF = [(0, sF.K)()], TF = [(0, sF.K)()], dF = [(0, sF.K)()], XF = [(0, sF.K)("fogEnabled")], yF = [(0, sF.K)()], lF = [(0, sF.K)()], HF = [(0, sF.K)()], OF = [(0, sF.K)()], UF = [(0, sF.K)()], hF = [(0, sF.K)()], mF = [(0, sF.K)()], nF = [(0, sF.K)()], (0, KF.f)(FF, null, OF, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: FF => "pointsCloud" in FF,
            get: FF => FF.pointsCloud
          },
          metadata: AF
        }, null, ZF), (0, KF.f)(FF, null, UF, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "fillMode" in FF,
            get: FF => FF.fillMode
          },
          metadata: AF
        }, null, ZF), (0, KF.f)(FF, null, hF, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: FF => "useLogarithmicDepth" in FF,
            get: FF => FF.useLogarithmicDepth
          },
          metadata: AF
        }, null, ZF), (0, KF.f)(FF, null, nF, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "transparencyMode" in FF,
            get: FF => FF.transparencyMode
          },
          metadata: AF
        }, null, ZF), (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: FF => "id" in FF,
            get: FF => FF.id,
            set: (FF, cF) => {
              FF.id = cF
            }
          },
          metadata: AF
        }, jF, NF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: FF => "uniqueId" in FF,
            get: FF => FF.uniqueId,
            set: (FF, cF) => {
              FF.uniqueId = cF
            }
          },
          metadata: AF
        }, wF, EF), (0, KF.f)(null, null, JF, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: FF => "name" in FF,
            get: FF => FF.name,
            set: (FF, cF) => {
              FF.name = cF
            }
          },
          metadata: AF
        }, gF, WF), (0, KF.f)(null, null, SF, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: FF => "metadata" in FF,
            get: FF => FF.metadata,
            set: (FF, cF) => {
              FF.metadata = cF
            }
          },
          metadata: AF
        }, vF, Fc), (0, KF.f)(null, null, VF, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: FF => "checkReadyOnEveryCall" in FF,
            get: FF => FF.checkReadyOnEveryCall,
            set: (FF, cF) => {
              FF.checkReadyOnEveryCall = cF
            }
          },
          metadata: AF
        }, cc, Ic), (0, KF.f)(null, null, tF, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: FF => "checkReadyOnlyOnce" in FF,
            get: FF => FF.checkReadyOnlyOnce,
            set: (FF, cF) => {
              FF.checkReadyOnlyOnce = cF
            }
          },
          metadata: AF
        }, Kc, sc), (0, KF.f)(null, null, RF, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: FF => "state" in FF,
            get: FF => FF.state,
            set: (FF, cF) => {
              FF.state = cF
            }
          },
          metadata: AF
        }, Ac, uc), (0, KF.f)(null, null, pF, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: FF => "_alpha" in FF,
            get: FF => FF._alpha,
            set: (FF, cF) => {
              FF._alpha = cF
            }
          },
          metadata: AF
        }, ic, bc), (0, KF.f)(null, null, fF, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: FF => "_backFaceCulling" in FF,
            get: FF => FF._backFaceCulling,
            set: (FF, cF) => {
              FF._backFaceCulling = cF
            }
          },
          metadata: AF
        }, oc, rc), (0, KF.f)(null, null, MF, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_textureRepetitionMode" in FF,
            get: FF => FF._textureRepetitionMode,
            set: (FF, cF) => {
              FF._textureRepetitionMode = cF
            }
          },
          metadata: AF
        }, Gc, kc), (0, KF.f)(null, null, eF, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: FF => "textureRepetitionHexTilingParams" in FF,
            get: FF => FF.textureRepetitionHexTilingParams,
            set: (FF, cF) => {
              FF.textureRepetitionHexTilingParams = cF
            }
          },
          metadata: AF
        }, Qc, Yc), (0, KF.f)(null, null, DF, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: FF => "_cullBackFaces" in FF,
            get: FF => FF._cullBackFaces,
            set: (FF, cF) => {
              FF._cullBackFaces = cF
            }
          },
          metadata: AF
        }, zc, Bc), (0, KF.f)(null, null, LF, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: FF => "sideOrientation" in FF,
            get: FF => FF.sideOrientation,
            set: (FF, cF) => {
              FF.sideOrientation = cF
            }
          },
          metadata: AF
        }, Jc, Sc), (0, KF.f)(null, null, CF, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_alphaMode" in FF,
            get: FF => FF._alphaMode,
            set: (FF, cF) => {
              FF._alphaMode = cF
            }
          },
          metadata: AF
        }, Vc, tc), (0, KF.f)(null, null, xF, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: FF => "_needDepthPrePass" in FF,
            get: FF => FF._needDepthPrePass,
            set: (FF, cF) => {
              FF._needDepthPrePass = cF
            }
          },
          metadata: AF
        }, Rc, pc), (0, KF.f)(null, null, aF, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableDepthWrite" in FF,
            get: FF => FF.disableDepthWrite,
            set: (FF, cF) => {
              FF.disableDepthWrite = cF
            }
          },
          metadata: AF
        }, fc, Mc), (0, KF.f)(null, null, qF, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "disableColorWrite" in FF,
            get: FF => FF.disableColorWrite,
            set: (FF, cF) => {
              FF.disableColorWrite = cF
            }
          },
          metadata: AF
        }, ec, Dc), (0, KF.f)(null, null, PF, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: FF => "forceDepthWrite" in FF,
            get: FF => FF.forceDepthWrite,
            set: (FF, cF) => {
              FF.forceDepthWrite = cF
            }
          },
          metadata: AF
        }, Lc, Cc), (0, KF.f)(null, null, TF, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: FF => "depthFunction" in FF,
            get: FF => FF.depthFunction,
            set: (FF, cF) => {
              FF.depthFunction = cF
            }
          },
          metadata: AF
        }, xc, ac), (0, KF.f)(null, null, dF, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: FF => "separateCullingPass" in FF,
            get: FF => FF.separateCullingPass,
            set: (FF, cF) => {
              FF.separateCullingPass = cF
            }
          },
          metadata: AF
        }, qc, Pc), (0, KF.f)(null, null, XF, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: FF => "_fogEnabled" in FF,
            get: FF => FF._fogEnabled,
            set: (FF, cF) => {
              FF._fogEnabled = cF
            }
          },
          metadata: AF
        }, Tc, dc), (0, KF.f)(null, null, yF, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: FF => "pointSize" in FF,
            get: FF => FF.pointSize,
            set: (FF, cF) => {
              FF.pointSize = cF
            }
          },
          metadata: AF
        }, Xc, yc), (0, KF.f)(null, null, lF, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "zOffset" in FF,
            get: FF => FF.zOffset,
            set: (FF, cF) => {
              FF.zOffset = cF
            }
          },
          metadata: AF
        }, lc, Hc), (0, KF.f)(null, null, HF, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: FF => "zOffsetUnits" in FF,
            get: FF => FF.zOffsetUnits,
            set: (FF, cF) => {
              FF.zOffsetUnits = cF
            }
          },
          metadata: AF
        }, Oc, Uc), (0, KF.f)(null, null, mF, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: FF => "_isVertexOutputInvariant" in FF,
            get: FF => FF._isVertexOutputInvariant,
            set: (FF, cF) => {
              FF._isVertexOutputInvariant = cF
            }
          },
          metadata: AF
        }, hc, mc), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF.TriangleFillMode = 0, FF.WireFrameFillMode = 1, FF.PointFillMode = 2, FF.PointListDrawMode = 3, FF.LineListDrawMode = 4, FF.LineLoopDrawMode = 5, FF.LineStripDrawMode = 6, FF.TriangleStripDrawMode = 7, FF.TriangleFanDrawMode = 8, FF.ClockWiseSideOrientation = 0, FF.CounterClockWiseSideOrientation = 1, FF.ImageProcessingDirtyFlag = 64, FF.TextureDirtyFlag = 1, FF.LightDirtyFlag = 2, FF.FresnelDirtyFlag = 4, FF.AttributesDirtyFlag = 8, FF.MiscDirtyFlag = 16, FF.PrePassDirtyFlag = 32, FF.AllDirtyFlag = 127, FF.MATERIAL_OPAQUE = 0, FF.MATERIAL_ALPHATEST = 1, FF.MATERIAL_ALPHABLEND = 2, FF.MATERIAL_ALPHATESTANDBLEND = 3, FF.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, FF.MATERIAL_NORMALBLENDMETHOD_RNM = 1, FF.LIGHTFALLOFF_PHYSICAL = 0, FF.LIGHTFALLOFF_GLTF = 1, FF.LIGHTFALLOFF_STANDARD = 2, FF.OnEventObservable = new uF.c, FF.ForceVertexOutputInvariant = !1, FF._AllDirtyCallBack = FF => FF.markAllAsDirty(), FF._ImageProcessingDirtyCallBack = FF => FF.markAsImageProcessingDirty(), FF._TextureDirtyCallBack = FF => FF.markAsTexturesDirty(), FF._FresnelDirtyCallBack = FF => FF.markAsFresnelDirty(), FF._MiscDirtyCallBack = FF => FF.markAsMiscDirty(), FF._PrePassDirtyCallBack = FF => FF.markAsPrePassDirty(), FF._LightsDirtyCallBack = FF => FF.markAsLightDirty(), FF._AttributeDirtyCallBack = FF => FF.markAsAttributesDirty(), FF._FresnelAndMiscDirtyCallBack = cF => {
        FF._FresnelDirtyCallBack(cF), FF._MiscDirtyCallBack(cF)
      }, FF._TextureAndMiscDirtyCallBack = cF => {
        FF._TextureDirtyCallBack(cF), FF._MiscDirtyCallBack(cF)
      }, FF._DirtyCallbackArray = [], FF._RunDirtyCallBacks = cF => {
        for (const IF of FF._DirtyCallbackArray) IF(cF)
      }, FF
    })();
    Object.getOwnPropertyDescriptor(SF.prototype, "pluginManager") || Object.defineProperty(SF.prototype, "pluginManager", (0, JF.e)("Material", "pluginManager"))
  },
  43809: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43364);
    class sF {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(FF) {
        this._DiffuseTextureEnabled !== FF && (this._DiffuseTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(FF) {
        this._BaseWeightTextureEnabled !== FF && (this._BaseWeightTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(FF) {
        this._BaseDiffuseRoughnessTextureEnabled !== FF && (this._BaseDiffuseRoughnessTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(FF) {
        this._DetailTextureEnabled !== FF && (this._DetailTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(FF) {
        this._DecalMapEnabled !== FF && (this._DecalMapEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(FF) {
        this._AmbientTextureEnabled !== FF && (this._AmbientTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(FF) {
        this._OpacityTextureEnabled !== FF && (this._OpacityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(FF) {
        this._ReflectionTextureEnabled !== FF && (this._ReflectionTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(FF) {
        this._EmissiveTextureEnabled !== FF && (this._EmissiveTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(FF) {
        this._SpecularTextureEnabled !== FF && (this._SpecularTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(FF) {
        this._BumpTextureEnabled !== FF && (this._BumpTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(FF) {
        this._LightmapTextureEnabled !== FF && (this._LightmapTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(FF) {
        this._RefractionTextureEnabled !== FF && (this._RefractionTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(FF) {
        this._ColorGradingTextureEnabled !== FF && (this._ColorGradingTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(FF) {
        this._FresnelEnabled !== FF && (this._FresnelEnabled = FF, KF.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(FF) {
        this._ClearCoatTextureEnabled !== FF && (this._ClearCoatTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(FF) {
        this._ClearCoatBumpTextureEnabled !== FF && (this._ClearCoatBumpTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(FF) {
        this._ClearCoatTintTextureEnabled !== FF && (this._ClearCoatTintTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(FF) {
        this._SheenTextureEnabled !== FF && (this._SheenTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(FF) {
        this._AnisotropicTextureEnabled !== FF && (this._AnisotropicTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(FF) {
        this._ThicknessTextureEnabled !== FF && (this._ThicknessTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(FF) {
        this._RefractionIntensityTextureEnabled !== FF && (this._RefractionIntensityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(FF) {
        this._TranslucencyIntensityTextureEnabled !== FF && (this._TranslucencyIntensityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(FF) {
        this._TranslucencyColorTextureEnabled !== FF && (this._TranslucencyColorTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(FF) {
        this._IridescenceTextureEnabled !== FF && (this._IridescenceTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
      }
    }
    sF._DiffuseTextureEnabled = !0, sF._BaseWeightTextureEnabled = !0, sF._BaseDiffuseRoughnessTextureEnabled = !0, sF._DetailTextureEnabled = !0, sF._DecalMapEnabled = !0, sF._AmbientTextureEnabled = !0, sF._OpacityTextureEnabled = !0, sF._ReflectionTextureEnabled = !0, sF._EmissiveTextureEnabled = !0, sF._SpecularTextureEnabled = !0, sF._BumpTextureEnabled = !0, sF._LightmapTextureEnabled = !0, sF._RefractionTextureEnabled = !0, sF._ColorGradingTextureEnabled = !0, sF._FresnelEnabled = !0, sF._ClearCoatTextureEnabled = !0, sF._ClearCoatBumpTextureEnabled = !0, sF._ClearCoatTintTextureEnabled = !0, sF._SheenTextureEnabled = !0, sF._AnisotropicTextureEnabled = !0, sF._ThicknessTextureEnabled = !0, sF._RefractionIntensityTextureEnabled = !0, sF._TranslucencyIntensityTextureEnabled = !0, sF._TranslucencyColorTextureEnabled = !0, sF._IridescenceTextureEnabled = !0
  },
  43798: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => zF,
      Bb: () => YF,
      D: () => BF,
      E: () => tF,
      H: () => xF,
      K: () => RF,
      N: () => LF,
      R: () => CF,
      V: () => QF,
      Z: () => kF,
      _: () => UF,
      cb: () => XF,
      db: () => TF,
      e: () => qF,
      gb: () => PF,
      h: () => pF,
      ib: () => VF,
      l: () => GF,
      mb: () => aF,
      p: () => JF,
      pb: () => hF,
      qb: () => mF,
      rb: () => nF,
      sb: () => wF,
      t: () => SF,
      w: () => DF,
      wb: () => jF,
      x: () => bF,
      xb: () => NF
    });
    var KF = IF(41720),
      sF = IF(40093),
      AF = IF(43652),
      uF = IF(43805),
      iF = IF(43809);

    function bF(FF, cF, IF) {
      if (!FF || FF.LOGARITHMICDEPTH || FF.indexOf && FF.indexOf("LOGARITHMICDEPTH") >= 0) {
        const FF = IF.activeCamera;
        1 === FF.mode && KF.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), cF.setFloat("logarithmicDepthConstant", 2 / (Math.log(FF.maxZ + 1) / Math.LN2))
      }
    }
    const oF = {
        r: 0,
        g: 0,
        b: 0
      },
      rF = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function GF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      IF && FF.fogEnabled && (!cF || cF.applyFog) && 0 !== FF.fogMode && (IF.setFloat4("vFogInfos", FF.fogMode, FF.fogStart, FF.fogEnd, FF.fogDensity), KF ? (FF.fogColor.toLinearSpaceToRef(oF, FF.gY().useExactSrgbConversions), IF.setColor3("vFogColor", oF)) : IF.setColor3("vFogColor", FF.fogColor))
    }

    function kF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
      const GF = FF.numMaxInfluencers || FF.numInfluencers;
      return GF <= 0 ? 0 : (cF.push("#define MORPHTARGETS"), FF.hasPositions && cF.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), FF.hasNormals && cF.push("#define MORPHTARGETTEXTURE_HASNORMALS"), FF.hasTangents && cF.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), FF.hasUVs && cF.push("#define MORPHTARGETTEXTURE_HASUVS"), FF.hasUV2s && cF.push("#define MORPHTARGETTEXTURE_HASUV2S"), FF.hasColors && cF.push("#define MORPHTARGETTEXTURE_HASCOLORS"), FF.supportsPositions && sF && cF.push("#define MORPHTARGETS_POSITION"), FF.supportsNormals && AF && cF.push("#define MORPHTARGETS_NORMAL"), FF.supportsTangents && uF && cF.push("#define MORPHTARGETS_TANGENT"), FF.supportsUVs && iF && cF.push("#define MORPHTARGETS_UV"), FF.supportsUV2s && bF && cF.push("#define MORPHTARGETS_UV2"), FF.supportsColors && oF && cF.push("#define MORPHTARGETS_COLOR"), cF.push("#define NUM_MORPH_INFLUENCERS " + GF), FF.isUsingTextureForTargets && cF.push("#define MORPHTARGETS_TEXTURE"), rF.NUM_MORPH_INFLUENCERS = GF, rF.NORMAL = AF, rF.TANGENT = uF, rF.UV = iF, rF.UV2 = bF, rF.COLOR = oF, QF(IF, KF, rF, sF), GF)
    }

    function QF(FF, cF, IF) {
      let AF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const uF = IF.NUM_MORPH_INFLUENCERS;
      if (uF > 0 && sF.e.LastCreatedEngine) {
        const iF = sF.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          bF = cF.morphTargetManager;
        if (bF?.isUsingTextureForTargets) return;
        const oF = bF && bF.supportsPositions && AF,
          rF = bF && bF.supportsNormals && IF.NORMAL,
          GF = bF && bF.supportsTangents && IF.TANGENT,
          kF = bF && bF.supportsUVs && IF.UV1,
          QF = bF && bF.supportsUV2s && IF.UV2,
          YF = bF && bF.supportsColors && IF.VERTEXCOLOR;
        for (let IF = 0; IF < uF; IF++) oF && FF.push("position" + IF), rF && FF.push("normal" + IF), GF && FF.push("tangent" + IF), kF && FF.push("uv_" + IF), QF && FF.push("uv2_" + IF), YF && FF.push("color" + IF), FF.length > iF && KF.e.Error("Cannot add more vertex attributes for mesh " + cF.name)
      }
    }

    function YF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      FF.push("world0"), FF.push("world1"), FF.push("world2"), FF.push("world3"), cF && (FF.push("previousWorld0"), FF.push("previousWorld1"), FF.push("previousWorld2"), FF.push("previousWorld3"))
    }

    function zF(FF, cF) {
      const IF = FF.morphTargetManager;
      FF && IF && cF.setFloatArray("morphTargetInfluences", IF.influences)
    }

    function BF(FF, cF) {
      cF.bindToEffect(FF, "Scene")
    }

    function JF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        oF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        rF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        GF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        kF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (FF.texturesEnabled && sF && iF.e.ReflectionTextureEnabled) {
        if (IF.dIF("reflectionMatrix", sF.getReflectionTextureMatrix()), IF.updateFloat2("vReflectionInfos", sF.level * FF.iblIntensity, kF), bF && sF.boundingBoxSize) {
          const FF = sF;
          IF.updateVector3("vReflectionPosition", FF.boundingBoxPosition), IF.updateVector3("vReflectionSize", FF.boundingBoxSize)
        }
        if (AF) {
          const FF = sF.getSize().width;
          IF.updateFloat2("vReflectionFilteringInfo", FF, Math.log2(FF))
        }
        if (rF && !cF.USEIRRADIANCEMAP) {
          const FF = sF.sphericalPolynomial;
          if (cF.USESPHERICALFROMREFLECTIONMAP && FF)
            if (cF.SPHERICAL_HARMONICS) {
              const cF = FF.preScaledHarmonics;
              IF.updateVector3("vSphericalL00", cF.l00), IF.updateVector3("vSphericalL1_1", cF.l1_1), IF.updateVector3("vSphericalL10", cF.l10), IF.updateVector3("vSphericalL11", cF.l11), IF.updateVector3("vSphericalL2_2", cF.l2_2), IF.updateVector3("vSphericalL2_1", cF.l2_1), IF.updateVector3("vSphericalL20", cF.l20), IF.updateVector3("vSphericalL21", cF.l21), IF.updateVector3("vSphericalL22", cF.l22)
            } else IF.updateFloat3("vSphericalX", FF.x.x, FF.x.y, FF.x.z), IF.updateFloat3("vSphericalY", FF.y.x, FF.y.y, FF.y.z), IF.updateFloat3("vSphericalZ", FF.z.x, FF.z.y, FF.z.z), IF.updateFloat3("vSphericalXX_ZZ", FF.xx.x - FF.zz.x, FF.xx.y - FF.zz.y, FF.xx.z - FF.zz.z), IF.updateFloat3("vSphericalYY_ZZ", FF.yy.x - FF.zz.x, FF.yy.y - FF.zz.y, FF.yy.z - FF.zz.z), IF.updateFloat3("vSphericalZZ", FF.zz.x, FF.zz.y, FF.zz.z), IF.updateFloat3("vSphericalXY", FF.xy.x, FF.xy.y, FF.xy.z), IF.updateFloat3("vSphericalYZ", FF.yz.x, FF.yz.y, FF.yz.z), IF.updateFloat3("vSphericalZX", FF.zx.x, FF.zx.y, FF.zx.z)
        } else oF && cF.USEIRRADIANCEMAP && cF.USE_IRRADIANCE_DOMINANT_DIRECTION && sF.irradianceTexture && IF.updateVector3("vReflectionDominantDirection", sF.irradianceTexture._dominantDirection);
        uF && IF.updateFloat3("vReflectionMicrosurfaceInfos", sF.getSize().width, sF.lodGenerationScale, sF.lodGenerationOffset)
      }
      GF && IF.updateColor3("vReflectionColor", KF)
    }

    function SF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (KF && iF.e.ReflectionTextureEnabled) {
        cF.LODBASEDMICROSFURACE ? IF.setTexture("reflectionSampler", KF) : (IF.setTexture("reflectionSampler", KF._lodTextureMid || KF), IF.setTexture("reflectionSamplerLow", KF._lodTextureLow || KF), IF.setTexture("reflectionSamplerHigh", KF._lodTextureHigh || KF)), cF.USEIRRADIANCEMAP && IF.setTexture("irradianceSampler", KF.irradianceTexture);
        const AF = FF.iblCdfGenerator;
        sF && AF && IF.setTexture("icdfSampler", AF.getIcdfTexture())
      }
    }

    function VF(FF, cF, IF) {
      cF._needUVs = !0, cF[IF] = !0, FF.optimizeUVAllocation && FF.getTextureMatrix().isIdentityAs3x2() ? (cF[IF + "DIRECTUV"] = FF.coordinatesIndex + 1, cF["MAINUV" + (FF.coordinatesIndex + 1)] = !0) : cF[IF + "DIRECTUV"] = 0
    }

    function tF(FF, cF, IF) {
      const KF = FF.getTextureMatrix();
      cF.dIF(IF + "Matrix", KF)
    }

    function RF(FF, cF, IF) {
      IF.BAKED_VERTEX_ANIMATION_TEXTURE && IF.INSTANCES && FF.push("bakedVertexAnimationSettingsInstanced")
    }

    function pF(FF, cF, IF) {
      var KF;
      if (cF && FF && (FF.computeBonesUsingShaders && cF._bonesComputationForcedToCPU && (FF.computeBonesUsingShaders = !1), FF.useBones && FF.computeBonesUsingShaders && FF.skeleton)) {
        const sF = FF.skeleton;
        if (sF.isUsingTextureForMatrices && cF.getUniformIndex("boneTextureInfo") > -1) {
          const IF = sF.getTransformMatrixTexture(FF);
          cF.setTexture("boneSampler", IF), cF.setFloat2("boneTextureInfo", sF._textureWidth, sF._textureHeight)
        } else {
          const AF = sF.getTransformMatrices(FF);
          AF && (cF.setMatrices("mBones", AF), IF && FF.vN().prePassRenderer && FF.vN().prePassRenderer.getIndex(2) && (IF.previousBones[FF.uniqueId] || (IF.previousBones[FF.uniqueId] = AF.slice()), cF.setMatrices("mPreviousBones", IF.previousBones[FF.uniqueId]), KF = AF, IF.previousBones[FF.uniqueId].set(KF)))
        }
      }
    }

    function fF(FF, cF, IF, KF, sF) {
      let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      FF._bindLight(cF, IF, KF, sF, AF)
    }
    const MF = 4,
      eF = new WeakMap;

    function DF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const AF = Math.min(cF.lightSources.length, sF);
      for (let uF = 0; uF < AF; uF++) {
        fF(cF.lightSources[uF], uF, FF, IF, "boolean" === typeof KF ? KF : KF.SPECULARTERM, cF.receiveShadows)
      }
    }

    function LF(FF, cF, IF, KF) {
      IF.NUM_BONE_INFLUENCERS > 0 && (KF.addCPUSkinningFallback(0, cF), FF.push("matricesIndices"), FF.push("matricesWeights"), IF.NUM_BONE_INFLUENCERS > 4 && (FF.push("matricesIndicesExtra"), FF.push("matricesWeightsExtra")))
    }

    function CF(FF, cF) {
      (cF.INSTANCES || cF.THIN_INSTANCES) && YF(FF, !!cF.PREPASS_VELOCITY), cF.INSTANCESCOLOR && FF.push("instanceColor")
    }

    function xF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sF = 0;
      for (let AF = 0; AF < IF && FF["LIGHT" + AF]; AF++) AF > 0 && (sF = KF + AF, cF.addFallback(sF, "LIGHT" + AF)), FF.SHADOWS || (FF["SHADOW" + AF] && cF.addFallback(KF, "SHADOW" + AF), FF["SHADOWPCF" + AF] && cF.addFallback(KF, "SHADOWPCF" + AF), FF["SHADOWPCSS" + AF] && cF.addFallback(KF, "SHADOWPCSS" + AF), FF["SHADOWPOISSON" + AF] && cF.addFallback(KF, "SHADOWPOISSON" + AF), FF["SHADOWESM" + AF] && cF.addFallback(KF, "SHADOWESM" + AF), FF["SHADOWCLOSEESM" + AF] && cF.addFallback(KF, "SHADOWCLOSEESM" + AF));
      return sF
    }

    function aF(FF, cF, IF, KF, sF, AF, uF) {
      let iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        oF = arguments.length > 9 ? arguments[9] : void 0,
        rF = arguments.length > 10 ? arguments[10] : void 0;
      if (uF._areMiscDirty) {
        uF.LOGARITHMICDEPTH = IF, uF.POINTSIZE = KF, uF.FOG = sF && function(FF, cF) {
          return cF.fogEnabled && FF.applyFog && 0 !== cF.fogMode
        }(FF, cF), uF.NONUNIFORMSCALING = FF.nonUniformScaling, uF.ALPHATEST = AF, uF.DECAL_AFTER_DETAIL = iF, uF.USE_VERTEX_PULLING = bF, uF.RIGHT_HANDED = cF.useRightHandedSystem;
        const GF = bF ? oF?.geometry?.getIndexBuffer() : null,
          kF = !!oF && oF.isUnIndexed;
        uF.VERTEX_PULLING_USE_INDEX_BUFFER = !!GF && !kF, uF.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!GF || kF) && GF.is32Bits, uF.VERTEXOUTPUT_INVARIANT = !!rF
      }
    }

    function qF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!FF.lightsEnabled || KF) return !0;
      const sF = cF.lightSources,
        AF = Math.min(sF.length, IF);
      for (let uF = 0; uF < AF; uF++)
        if (!sF[uF].areLightTexturesReady()) return !1;
      return !0
    }

    function PF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!IF._areLightsDirty) return IF._needNormals;
      const iF = AF;
      AF = function(FF, cF) {
        const IF = FF.gY().getCaps().maxUniformBuffersPerShaderStage;
        if (null == IF) return cF;
        const KF = Math.max(IF - MF, 1);
        return Math.min(cF, KF)
      }(FF, AF);
      let bF = 0;
      const oF = {
        needNormals: IF._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (FF.lightsEnabled && !uF) {
        cF.lightSources.length > AF && AF < iF && function(FF, cF, IF, sF) {
          let AF = eF.get(FF);
          AF || (AF = new Set, eF.set(FF, AF)), AF.has(sF) || (AF.add(sF), KF.e.Warn(`maxSimultaneousLights is ${cF} but this engine supports at most ${IF} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${sF} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${sF+MF} uniform buffers, over the device limit of ${FF.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${IF}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${IF} or less to silence this warning.`))
        }(FF.gY(), iF, AF, Math.min(cF.lightSources.length, iF));
        for (const KF of cF.lightSources)
          if (dF(FF, cF, KF, bF, IF, sF, oF), bF++, bF === AF) break
      }
      IF.SPECULARTERM = oF.specularEnabled, IF.SHADOWS = oF.shadowEnabled;
      const rF = Math.max(AF, IF.MAXLIGHTCOUNT || 0);
      for (let KF = bF; KF < rF; KF++) void 0 !== IF["LIGHT" + KF] && (IF["LIGHT" + KF] = !1, IF["HEMILIGHT" + KF] = !1, IF["POINTLIGHT" + KF] = !1, IF["DIRLIGHT" + KF] = !1, IF["SPOTLIGHT" + KF] = !1, IF["AREALIGHT" + KF] = !1, IF["CLUSTLIGHT" + KF] = !1, IF["SHADOW" + KF] = !1, IF["SHADOWCSM" + KF] = !1, IF["SHADOWCSMDEBUG" + KF] = !1, IF["SHADOWCSMNUM_CASCADES" + KF] = !1, IF["SHADOWCSMUSESHADOWMAXZ" + KF] = !1, IF["SHADOWCSMNOBLEND" + KF] = !1, IF["SHADOWCSM_RIGHTHANDED" + KF] = !1, IF["SHADOWPCF" + KF] = !1, IF["SHADOWPCSS" + KF] = !1, IF["SHADOWPOISSON" + KF] = !1, IF["SHADOWESM" + KF] = !1, IF["SHADOWCLOSEESM" + KF] = !1, IF["SHADOWCUBE" + KF] = !1, IF["SHADOWLOWQUALITY" + KF] = !1, IF["SHADOWMEDIUMQUALITY" + KF] = !1);
      IF.LIGHTCOUNT = bF, IF.MAXLIGHTCOUNT = AF;
      const GF = FF.gY().getCaps();
      return void 0 === IF.SHADOWFLOAT && (oF.needRebuild = !0), IF.SHADOWFLOAT = oF.shadowEnabled && (GF.textureFloatRender && GF.textureFloatLinearFiltering || GF.textureHalfFloatRender && GF.textureHalfFloatLinearFiltering), IF.LIGHTMAPEXCLUDED = oF.lightmapMode, oF.needRebuild && IF.rebuild(), oF.needNormals
    }

    function TF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (cF && iF.e.ReflectionTextureEnabled) {
        if (!cF.isReadyOrNotBlocking()) return !1;
        IF._needNormals = !0, IF.REFLECTION = !0, IF.GAMMAREFLECTION = cF.gammaSpace, IF.RGBDREFLECTION = cF.isRGBD, IF.LODINREFLECTIONALPHA = cF.lodLevelInAlpha, IF.LINEARSPECULARREFLECTION = cF.linearSpecularLOD, IF.USEIRRADIANCEMAP = !1, IF.LODBASEDMICROSFURACE = FF.gY().getCaps().textureLOD;
        const uF = FF.gY();
        switch (KF && sF > 0 ? (IF.NUM_SAMPLES = "" + sF, uF._features.needTypeSuffixInShaderConstants && (IF.NUM_SAMPLES = IF.NUM_SAMPLES + "u"), IF.REALTIME_FILTERING = !0, FF.iblCdfGenerator && (IF.IBL_CDF_FILTERING = !0)) : IF.REALTIME_FILTERING = !1, IF.INVERTCUBICMAP = 6 === cF.coordinatesMode, IF.REFLECTIONMAP_3D = cF.isCube, IF.REFLECTIONMAP_OPPOSITEZ = IF.REFLECTIONMAP_3D && FF.useRightHandedSystem ? !cF.invertZ : cF.invertZ, IF.REFLECTIONMAP_CUBIC = !1, IF.REFLECTIONMAP_EXPLICIT = !1, IF.REFLECTIONMAP_PLANAR = !1, IF.REFLECTIONMAP_PROJECTION = !1, IF.REFLECTIONMAP_SKYBOX = !1, IF.REFLECTIONMAP_SPHERICAL = !1, IF.REFLECTIONMAP_EQUIRECTANGULAR = !1, IF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, IF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, cF.coordinatesMode) {
          case 0:
            IF.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            IF.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            IF.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            IF.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            IF.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            IF.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            IF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            IF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            IF.REFLECTIONMAP_CUBIC = !0, IF.USE_LOCAL_REFLECTIONMAP_CUBIC = !!cF.boundingBoxSize
        }
        5 !== cF.coordinatesMode && (cF.irradianceTexture ? (IF.USEIRRADIANCEMAP = !0, IF.USESPHERICALFROMREFLECTIONMAP = !1, IF.USESPHERICALINVERTEX = !1, cF.irradianceTexture._dominantDirection ? IF.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : IF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : cF.isCube && (IF.USESPHERICALFROMREFLECTIONMAP = !0, IF.USEIRRADIANCEMAP = !1, IF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, IF.USESPHERICALINVERTEX = AF))
      } else IF.REFLECTION = !1, IF.REFLECTIONMAP_3D = !1, IF.REFLECTIONMAP_SPHERICAL = !1, IF.REFLECTIONMAP_PLANAR = !1, IF.REFLECTIONMAP_CUBIC = !1, IF.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, IF.REFLECTIONMAP_PROJECTION = !1, IF.REFLECTIONMAP_SKYBOX = !1, IF.REFLECTIONMAP_EXPLICIT = !1, IF.REFLECTIONMAP_EQUIRECTANGULAR = !1, IF.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, IF.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, IF.INVERTCUBICMAP = !1, IF.USESPHERICALFROMREFLECTIONMAP = !1, IF.USEIRRADIANCEMAP = !1, IF.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, IF.USESPHERICALINVERTEX = !1, IF.REFLECTIONMAP_OPPOSITEZ = !1, IF.LODINREFLECTIONALPHA = !1, IF.GAMMAREFLECTION = !1, IF.RGBDREFLECTION = !1, IF.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function dF(FF, cF, IF, KF, sF, uF, iF) {
      switch (iF.needNormals = !0, void 0 === sF["LIGHT" + KF] && (iF.needRebuild = !0), sF["LIGHT" + KF] = !0, sF["SPOTLIGHT" + KF] = !1, sF["HEMILIGHT" + KF] = !1, sF["POINTLIGHT" + KF] = !1, sF["DIRLIGHT" + KF] = !1, sF["AREALIGHT" + KF] = !1, sF["CLUSTLIGHT" + KF] = !1, IF.prepareLightSpecificDefines(sF, KF), sF["LIGHT_FALLOFF_PHYSICAL" + KF] = !1, sF["LIGHT_FALLOFF_GLTF" + KF] = !1, sF["LIGHT_FALLOFF_STANDARD" + KF] = !1, IF.falloffType) {
        case AF.e.FALLOFF_GLTF:
          sF["LIGHT_FALLOFF_GLTF" + KF] = !0;
          break;
        case AF.e.FALLOFF_PHYSICAL:
          sF["LIGHT_FALLOFF_PHYSICAL" + KF] = !0;
          break;
        case AF.e.FALLOFF_STANDARD:
          sF["LIGHT_FALLOFF_STANDARD" + KF] = !0
      }
      if (uF && !IF.specular.equalsFloats(0, 0, 0) && (iF.specularEnabled = !0), sF["SHADOW" + KF] = !1, sF["SHADOWCSM" + KF] = !1, sF["SHADOWCSMDEBUG" + KF] = !1, sF["SHADOWCSMNUM_CASCADES" + KF] = !1, sF["SHADOWCSMUSESHADOWMAXZ" + KF] = !1, sF["SHADOWCSMNOBLEND" + KF] = !1, sF["SHADOWCSM_RIGHTHANDED" + KF] = !1, sF["SHADOWPCF" + KF] = !1, sF["SHADOWPCSS" + KF] = !1, sF["SHADOWPOISSON" + KF] = !1, sF["SHADOWESM" + KF] = !1, sF["SHADOWCLOSEESM" + KF] = !1, sF["SHADOWCUBE" + KF] = !1, sF["SHADOWLOWQUALITY" + KF] = !1, sF["SHADOWMEDIUMQUALITY" + KF] = !1, cF && cF.receiveShadows && FF.shadowsEnabled && IF.shadowEnabled) {
        const cF = IF.getShadowGenerator(FF.activeCamera) ?? IF.getShadowGenerator();
        if (cF) {
          const FF = cF.getShadowMap();
          FF && FF.renderList && FF.renderList.length > 0 && (iF.shadowEnabled = !0, cF.prepareDefines(sF, KF))
        }
      }
      IF.lightmapMode != AF.e.LIGHTMAP_DEFAULT ? (iF.lightmapMode = !0, sF["LIGHTMAPEXCLUDED" + KF] = !0, sF["LIGHTMAPNOSPECULAR" + KF] = IF.lightmapMode == AF.e.LIGHTMAP_SHADOWSONLY) : (sF["LIGHTMAPEXCLUDED" + KF] = !1, sF["LIGHTMAPNOSPECULAR" + KF] = !1)
    }

    function XF(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bF = function(FF, cF) {
          let IF = !1;
          if (FF.activeCamera) {
            const KF = cF.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              sF = cF.CAMERA_PERSPECTIVE ? 1 : 0,
              AF = 1 === FF.activeCamera.mode ? 1 : 0,
              uF = 0 === FF.activeCamera.mode ? 1 : 0;
            (KF ^ AF || sF ^ uF) && (cF.CAMERA_ORTHOGRAPHIC = 1 === AF, cF.CAMERA_PERSPECTIVE = 1 === uF, IF = !0)
          }
          return IF
        }(FF, KF);
      !1 !== AF && (bF = (0, uF.m)(IF, FF, KF)), KF.DEPTHPREPASS !== !cF.getColorWrite() && (KF.DEPTHPREPASS = !KF.DEPTHPREPASS, bF = !0), KF.INSTANCES !== sF && (KF.INSTANCES = sF, bF = !0), KF.THIN_INSTANCES !== iF && (KF.THIN_INSTANCES = iF, bF = !0), bF && KF.markAsUnprocessed()
    }
    const yF = 40,
      lF = 64,
      HF = new WeakMap,
      OF = new WeakSet;

    function UF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        iF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!cF._areAttributesDirty && cF._needNormals === cF._normals && cF._needUVs === cF._uvs) return !1;
      cF._normals = cF._needNormals, cF._uvs = cF._needUVs, cF.NORMAL = cF._needNormals && FF.isVerticesDataPresent("normal"), cF._needNormals && FF.isVerticesDataPresent("tangent") && (cF.TANGENT = !0);
      for (let KF = 1; KF <= 6; ++KF) cF["UV" + KF] = !!cF._needUVs && FF.isVerticesDataPresent(`uv${1===KF?"":KF}`);
      if (IF) {
        const IF = FF.useVertexColors && FF.isVerticesDataPresent("color");
        cF.VERTEXCOLOR = IF, cF.VERTEXALPHA = FF.hasVertexAlpha && IF && uF
      }
      return FF.isVerticesDataPresent("instanceColor") && (FF.noF || FF.hasThinInstances) && (cF.INSTANCESCOLOR = !0), sF && function(FF, cF) {
        if (FF.useBones && FF.computeBonesUsingShaders && FF.skeleton) {
          cF.NUM_BONE_INFLUENCERS = FF.numBoneInfluencers;
          const IF = void 0 !== cF.BONETEXTURE;
          if (FF.skeleton.isUsingTextureForMatrices && IF) cF.BONETEXTURE = !0;
          else {
            cF.BonesPerMesh = FF.skeleton.bones.length + 1, cF.BONETEXTURE = !IF && void 0;
            const sF = FF.vN(),
              AF = sF.prePassRenderer;
            if (AF && AF.enabled) {
              const IF = -1 === AF.excludedSkinnedMesh.indexOf(FF);
              cF.BONES_VELOCITY_ENABLED = IF
            }
            const uF = !0 === cF.MULTIVIEW,
              iF = 2 * cF.BonesPerMesh + (uF ? 1 : 0);
            if (HF.get(FF.skeleton) !== iF) {
              HF.set(FF.skeleton, iF);
              const IF = sF.gY().getCaps().maxVertexUniformVectors;
              if (IF && !OF.has(FF.skeleton)) {
                const sF = 4 * cF.BonesPerMesh,
                  AF = uF ? lF : yF,
                  iF = Math.max(IF - AF, 0);
                (sF > iF || uF && 3 * sF > IF) && (OF.add(FF.skeleton), KF.e.Warn(`Skeleton "${FF.skeleton.name}": ${FF.skeleton.bones.length} bones stored as vertex uniforms use ${sF} of ~${iF} usable uniform vectors${uF?" (multiview)":""} on a device reporting ${IF}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else cF.NUM_BONE_INFLUENCERS = 0, cF.BonesPerMesh = 0, void 0 !== cF.BONETEXTURE && (cF.BONETEXTURE = !1)
      }(FF, cF), AF && function(FF, cF) {
        const IF = FF.morphTargetManager;
        IF ? (cF.MORPHTARGETS_UV = IF.supportsUVs && cF.UV1, cF.MORPHTARGETS_UV2 = IF.supportsUV2s && cF.UV2, cF.MORPHTARGETS_TANGENT = IF.supportsTangents && cF.TANGENT, cF.MORPHTARGETS_NORMAL = IF.supportsNormals && cF.NORMAL, cF.MORPHTARGETS_POSITION = IF.supportsPositions, cF.MORPHTARGETS_COLOR = IF.supportsColors, cF.MORPHTARGETTEXTURE_HASUVS = IF.hasUVs, cF.MORPHTARGETTEXTURE_HASUV2S = IF.hasUV2s, cF.MORPHTARGETTEXTURE_HASTANGENTS = IF.hasTangents, cF.MORPHTARGETTEXTURE_HASNORMALS = IF.hasNormals, cF.MORPHTARGETTEXTURE_HASPOSITIONS = IF.hasPositions, cF.MORPHTARGETTEXTURE_HASCOLORS = IF.hasColors, cF.NUM_MORPH_INFLUENCERS = IF.numMaxInfluencers || IF.numInfluencers, cF.MORPHTARGETS = cF.NUM_MORPH_INFLUENCERS > 0, cF.MORPHTARGETS_TEXTURE = IF.isUsingTextureForTargets) : (cF.MORPHTARGETS_UV = !1, cF.MORPHTARGETS_UV2 = !1, cF.MORPHTARGETS_TANGENT = !1, cF.MORPHTARGETS_NORMAL = !1, cF.MORPHTARGETS_POSITION = !1, cF.MORPHTARGETS_COLOR = !1, cF.MORPHTARGETTEXTURE_HASUVS = !1, cF.MORPHTARGETTEXTURE_HASUV2S = !1, cF.MORPHTARGETTEXTURE_HASTANGENTS = !1, cF.MORPHTARGETTEXTURE_HASNORMALS = !1, cF.MORPHTARGETTEXTURE_HASPOSITIONS = !1, cF.MORPHTARGETTEXTURE_HAS_COLORS = !1, cF.MORPHTARGETS = !1, cF.NUM_MORPH_INFLUENCERS = 0)
      }(FF, cF), iF && function(FF, cF) {
        const IF = FF.bakedVertexAnimationManager;
        cF.BAKED_VERTEX_ANIMATION_TEXTURE = !(!IF || !IF.isEnabled)
      }(FF, cF), !0
    }

    function hF(FF, cF) {
      if (FF.activeCamera) {
        const IF = cF.MULTIVIEW;
        cF.MULTIVIEW = null !== FF.activeCamera.outputRenderTarget && FF.activeCamera.outputRenderTarget.getViewCount() > 1, cF.MULTIVIEW != IF && cF.markAsUnprocessed()
      }
    }

    function mF(FF, cF, IF) {
      const KF = cF.ORDER_INDEPENDENT_TRANSPARENCY,
        sF = cF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      cF.ORDER_INDEPENDENT_TRANSPARENCY = FF.useOrderIndependentTransparency && IF, cF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !FF.gY().getCaps().textureFloatLinearFiltering, KF === cF.ORDER_INDEPENDENT_TRANSPARENCY && sF === cF.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || cF.markAsUnprocessed()
    }

    function nF(FF, cF, IF) {
      const KF = cF.PREPASS;
      if (!cF._arePrePassDirty) return;
      const sF = [{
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
      if (FF.prePassRenderer && FF.prePassRenderer.enabled && IF) {
        cF.PREPASS = !0, cF.SCENE_MRT_COUNT = FF.prePassRenderer.mrtCount, cF.PREPASS_NORMAL_WORLDSPACE = FF.prePassRenderer.generateNormalsInWorldSpace, cF.PREPASS_COLOR = !0, cF.PREPASS_COLOR_INDEX = 0;
        for (let IF = 0; IF < sF.length; IF++) {
          const KF = FF.prePassRenderer.getIndex(sF[IF].type); - 1 !== KF ? (cF[sF[IF].define] = !0, cF[sF[IF].index] = KF) : cF[sF[IF].define] = !1
        }
      } else {
        cF.PREPASS = !1;
        for (let FF = 0; FF < sF.length; FF++) cF[sF[FF].define] = !1
      }
      cF.PREPASS != KF && (cF.markAsUnprocessed(), cF.markAsImageProcessingDirty())
    }

    function ZF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        oF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      sF && sF.push("Light" + FF), AF || (cF.push("vLightData" + FF, "vLightDiffuse" + FF, "vLightSpecular" + FF, "vLightDirection" + FF, "vLightWidth" + FF, "vLightHeight" + FF, "vLightFalloff" + FF, "vLightGround" + FF, "vSliceData" + FF, "vSliceRanges" + FF, "lightMatrix" + FF, "shadowsInfo" + FF, "depthValues" + FF), IF.push("shadowTexture" + FF), IF.push("depthTexture" + FF), cF.push("viewFrustumZ" + FF, "cascadeBlendFactor" + FF, "lightSizeUVCorrection" + FF, "depthCorrection" + FF, "penumbraDarkness" + FF, "frustumLengths" + FF), KF && (IF.push("projectionLightTexture" + FF), cF.push("textureProjectionMatrix" + FF)), uF && IF.push("iesLightTexture" + FF), bF && IF.push("rectAreaLightEmissionTexture" + FF), iF && (IF.push("lightDataTexture" + FF), oF || IF.push("tileMaskTexture" + FF)))
    }

    function jF(FF, cF, IF) {
      const KF = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      IF && KF.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), FF.push(...KF);
      cF.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function NF(FF, cF, IF) {
      let KF, sF, AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        uF = null;
      if (FF.uniformsNames) {
        const iF = FF;
        KF = iF.uniformsNames, sF = iF.uniformBuffersNames, cF = iF.samplers, IF = iF.defines, AF = iF.maxSimultaneousLights || 0, uF = iF.shaderLanguage ?? null
      } else KF = FF, cF || (cF = []);
      for (let iF = 0; iF < AF && IF["LIGHT" + iF]; iF++) ZF(iF, KF, cF, IF["PROJECTEDLIGHTTEXTURE" + iF], sF, !1, IF["IESLIGHTTEXTURE" + iF], IF["CLUSTLIGHT" + iF], IF["RECTAREALIGHTEMISSIONTEXTURE" + iF], 1 === uF);
      IF.NUM_MORPH_INFLUENCERS && (KF.push("morphTargetInfluences"), KF.push("morphTargetCount")), IF.BAKED_VERTEX_ANIMATION_TEXTURE && (KF.push("bakedVertexAnimationSettings"), KF.push("bakedVertexAnimationTextureSizeInverted"), KF.push("bakedVertexAnimationTime"), cF.push("bakedVertexAnimationTexture"))
    }

    function wF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      FF.addUniform("vReflectionInfos", 2), FF.addUniform("reflectionMatrix", 16), cF && FF.addUniform("vReflectionMicrosurfaceInfos", 3), IF && (FF.addUniform("vReflectionPosition", 3), FF.addUniform("vReflectionSize", 3)), KF && (FF.addUniform("vReflectionFilteringInfo", 2), FF.addUniform("vReflectionDominantDirection", 3)), AF && FF.addUniform("vReflectionColor", 3), sF && (FF.addUniform("vSphericalL00", 3), FF.addUniform("vSphericalL1_1", 3), FF.addUniform("vSphericalL10", 3), FF.addUniform("vSphericalL11", 3), FF.addUniform("vSphericalL2_2", 3), FF.addUniform("vSphericalL2_1", 3), FF.addUniform("vSphericalL20", 3), FF.addUniform("vSphericalL21", 3), FF.addUniform("vSphericalL22", 3), FF.addUniform("vSphericalX", 3), FF.addUniform("vSphericalY", 3), FF.addUniform("vSphericalZ", 3), FF.addUniform("vSphericalXX_ZZ", 3), FF.addUniform("vSphericalYY_ZZ", 3), FF.addUniform("vSphericalZZ", 3), FF.addUniform("vSphericalXY", 3), FF.addUniform("vSphericalYZ", 3), FF.addUniform("vSphericalZX", 3))
    }
  },
  43813: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(40071),
      sF = IF(43757);
    class AF extends sF.c {
      constructor(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(FF, cF, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new KF.e, this._storeEffectOnSubMeshes = IF
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(FF, cF) {
        return !!FF && (!this._storeEffectOnSubMeshes || (!FF.dL || 0 === FF.dL.length || this.isReadyForSubMesh(FF, FF.dL[0], cF)))
      }
      _isReadyForSubMesh(FF) {
        const cF = FF.materialDefines;
        return !(this.checkReadyOnEveryCall || !FF.effect || !cF || cF._renderId !== this.vN().getRenderId())
      }
      bindOnlyWorldMatrix(FF) {
        this._activeEffect.setMatrix("world", FF)
      }
      bindOnlyNormalMatrix(FF) {
        this._activeEffect.setMatrix("normalMatrix", FF)
      }
      bind(FF, cF) {
        cF && this.bindForSubMesh(FF, cF, cF.dL[0])
      }
      _afterBind(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(FF, cF, IF), this.vN()._cachedEffect = cF, IF ? IF._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return IF._drawWrapper._forceRebindOnNextCall || FF.isCachedMaterialInvalid(this, cF, KF)
      }
      dispose(FF, cF, IF) {
        this._activeEffect = void 0, super.dispose(FF, cF, IF)
      }
    }
  },
  43830: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => sF
    });
    const KF = new WeakMap;

    function sF(FF) {
      const cF = FF.getVertexBuffers();
      if (!cF) return null;
      let IF = KF.get(FF);
      if (IF) {
        let FF = !1;
        for (const KF in cF)
          if (!IF.has(KF)) {
            FF = !0;
            break
          } if (!FF) return IF
      } else IF = new Map, KF.set(FF, IF);
      for (const KF in cF) {
        const FF = cF[KF];
        if (FF) {
          const cF = FF.byteOffset,
            sF = FF.byteStride,
            AF = FF.type,
            uF = FF.normalized;
          IF.set(KF, {
            offset: cF,
            stride: sF,
            type: AF,
            normalized: uF
          })
        }
      }
      return IF
    }

    function AF(FF, cF) {
      cF.forEach(((cF, IF) => {
        const KF = `vp_${IF}_info`;
        FF.setFloat4(KF, cF.offset, cF.stride, cF.type, cF.normalized ? 1 : 0)
      }))
    }
  },
  43789: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      g: () => bF
    });
    var KF = IF(43459),
      sF = IF(40071),
      AF = IF(43467);
    let uF = (() => {
      var FF;
      let cF, IF, sF = [];
      return FF = class {
        static extractMinAndMaxIndexed(FF, cF, IF, KF, sF, AF) {
          for (let uF = IF; uF < IF + KF; uF++) {
            const IF = 3 * cF[uF],
              KF = FF[IF],
              iF = FF[IF + 1],
              bF = FF[IF + 2];
            sF.minimizeInPlaceFromFloats(KF, iF, bF), AF.maximizeInPlaceFromFloats(KF, iF, bF)
          }
        }
        static extractMinAndMax(FF, cF, IF, KF, sF, AF) {
          for (let uF = cF, iF = cF * KF; uF < cF + IF; uF++, iF += KF) {
            const cF = FF[iF],
              IF = FF[iF + 1],
              KF = FF[iF + 2];
            sF.minimizeInPlaceFromFloats(cF, IF, KF), AF.maximizeInPlaceFromFloats(cF, IF, KF)
          }
        }
      }, (() => {
        const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [AF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], IF = [AF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, KF.f)(FF, null, cF, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: FF => "extractMinAndMaxIndexed" in FF,
            get: FF => FF.extractMinAndMaxIndexed
          },
          metadata: uF
        }, null, sF), (0, KF.f)(FF, null, IF, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: FF => "extractMinAndMax" in FF,
            get: FF => FF.extractMinAndMax
          },
          metadata: uF
        }, null, sF), uF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uF
        }), (0, KF.h)(FF, sF)
      })(), FF
    })();

    function iF(FF, cF, IF, KF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const iF = new sF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        bF = new sF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return uF.extractMinAndMaxIndexed(FF, cF, IF, KF, iF, bF), AF && (iF.x -= iF.x * AF.x + AF.y, iF.y -= iF.y * AF.x + AF.y, iF.z -= iF.z * AF.x + AF.y, bF.x += bF.x * AF.x + AF.y, bF.y += bF.y * AF.x + AF.y, bF.z += bF.z * AF.x + AF.y), {
        minimum: iF,
        maximum: bF
      }
    }

    function bF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        AF = arguments.length > 4 ? arguments[4] : void 0;
      const iF = new sF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        bF = new sF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return AF || (AF = 3), uF.extractMinAndMax(FF, cF, IF, AF, iF, bF), KF && (iF.x -= iF.x * KF.x + KF.y, iF.y -= iF.y * KF.x + KF.y, iF.z -= iF.z * KF.x + KF.y, bF.x += bF.x * KF.x + KF.y, bF.y += bF.y * KF.x + KF.y, bF.z += bF.z * KF.x + KF.y), {
        minimum: iF,
        maximum: bF
      }
    }
  },
  43762: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF, sF = IF(43592),
      AF = IF(43767),
      uF = IF(43773),
      iF = IF(43789),
      bF = IF(43796),
      oF = IF(43351);
    class rF {
      get materialDefines() {
        const FF = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof FF ? null : FF
      }
      set materialDefines(FF) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = FF
      }
      _getDrawWrapper(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF = FF ?? this._engine.currentRenderPassId;
        let IF = this._drawWrappers[FF];
        return !IF && cF && (this._drawWrappers[FF] = IF = new bF.e(this._mesh.vN().gY())), IF
      }
      _removeDrawWrapper(FF) {
        let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[FF]?.dispose(cF), this._drawWrappers[FF] = void 0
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
      _setMainDrawWrapperOverride(FF) {
        this._mainDrawWrapperOverride = FF
      }
      setEffect(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sF = this._drawWrapper;
        sF.setEffect(FF, cF, KF), void 0 !== IF && (sF.materialContext = IF), FF || (sF.defines = null, sF.materialContext = void 0)
      }
      resetDrawCache(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== FF) return void this._removeDrawWrapper(FF, !0, cF);
          for (const FF of this._drawWrappers) FF?.dispose(cF)
        }
        this._drawWrappers = []
      }
      static AddToMesh(FF, cF, IF, KF, sF, AF, uF) {
        return new rF(FF, cF, IF, KF, sF, AF, uF, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(FF, cF, IF, KF, sF, AF, uF) {
        let iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = FF, this.verticesStart = cF, this.verticesCount = IF, this.indexStart = KF, this.indexCount = sF, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = AF, this._renderingMesh = uF || AF, bF && AF.dL.push(this), this._engine = this._mesh.vN().gY(), this.resetDrawCache(), this._trianglePlanes = [], this._id = AF.dL.length - 1, iF && (this.refreshBoundingInfo(), AF.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      iW() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.iW() : this._boundingInfo
      }
      setBoundingInfo(FF) {
        return this._boundingInfo = FF, this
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
        const FF = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return FF || this._renderingMesh
      }
      Kz() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const cF = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!cF) return FF && this._mesh.vN()._hasDefaultMaterial ? this._mesh.vN().defaultMaterial : null;
        if (this._isMultiMaterial(cF)) {
          const FF = cF.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== FF && (this._currentMaterial = FF, this.resetDrawCache()), FF
        }
        return cF
      }
      _isMultiMaterial(FF) {
        return void 0 !== FF.getSubMaterial
      }
      refreshBoundingInfo() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (FF || (FF = this._renderingMesh.getVerticesData(sF.o.PositionKind)), !FF) return this._boundingInfo = this._mesh.iW(), this;
        const cF = this._renderingMesh.MuF();
        let IF;
        if (0 === this.indexStart && this.indexCount === cF.length) {
          const FF = this._renderingMesh.iW();
          IF = {
            minimum: FF.minimum.clone(),
            maximum: FF.maximum.clone()
          }
        } else IF = (0, iF.c)(FF, cF, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(IF.minimum, IF.maximum) : this._boundingInfo = new uF.d(IF.minimum, IF.maximum), this
      }
      _checkCollision(FF) {
        return this.iW()._checkCollision(FF)
      }
      updateBoundingInfo(FF) {
        let cF = this.iW();
        return cF || (this.refreshBoundingInfo(), cF = this.iW()), cF && cF.update(FF), this
      }
      isInFrustum(FF) {
        const cF = this.iW();
        return !!cF && cF.isInFrustum(FF, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(FF) {
        const cF = this.iW();
        return !!cF && cF.isCompletelyInFrustum(FF)
      }
      render(FF) {
        return this._renderingMesh.render(this, FF, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(FF, cF) {
        if (!this._linesIndexBuffer) {
          const IF = 6 * Math.floor(this.indexCount / 3),
            KF = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(IF) : new Uint16Array(IF);
          let sF = 0;
          if (0 === FF.length)
            for (let FF = this.indexStart; FF < this.indexStart + this.indexCount; FF += 3) KF[sF++] = FF, KF[sF++] = FF + 1, KF[sF++] = FF + 1, KF[sF++] = FF + 2, KF[sF++] = FF + 2, KF[sF++] = FF;
          else
            for (let cF = this.indexStart; cF < this.indexStart + this.indexCount; cF += 3) KF[sF++] = FF[cF], KF[sF++] = FF[cF + 1], KF[sF++] = FF[cF + 1], KF[sF++] = FF[cF + 2], KF[sF++] = FF[cF + 2], KF[sF++] = FF[cF];
          this._linesIndexBuffer = cF.createIndexBuffer(KF), this._linesIndexCount = KF.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(FF) {
        const cF = this.iW();
        return !!cF && FF.intersectsBox(cF.boundingBox)
      }
      intersects(FF, cF, IF, KF, sF) {
        const AF = this.Kz();
        if (!AF) return null;
        let uF = 3,
          iF = !1;
        switch (AF.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            uF = 1, iF = !0
        }
        return 4 === AF.fillMode ? IF.length ? this._intersectLines(FF, cF, IF, this._mesh.intersectionThreshold, KF) : this._intersectUnIndexedLines(FF, cF, IF, this._mesh.intersectionThreshold, KF) : !IF.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(FF, cF, IF, KF, sF) : this._intersectTriangles(FF, cF, IF, uF, iF, KF, sF)
      }
      _intersectLines(FF, cF, IF, KF, sF) {
        let uF = null;
        for (let iF = this.indexStart; iF < this.indexStart + this.indexCount; iF += 2) {
          const bF = cF[IF[iF]],
            oF = cF[IF[iF + 1]],
            rF = FF.intersectionSegment(bF, oF, KF);
          if (!(rF < 0) && ((sF || !uF || rF < uF.distance) && (uF = new AF.d(null, null, rF), uF.faceId = iF / 2, sF))) break
        }
        return uF
      }
      _intersectUnIndexedLines(FF, cF, IF, KF, sF) {
        let uF = null;
        for (let iF = this.verticesStart; iF < this.verticesStart + this.verticesCount; iF += 2) {
          const IF = cF[iF],
            bF = cF[iF + 1],
            oF = FF.intersectionSegment(IF, bF, KF);
          if (!(oF < 0) && ((sF || !uF || oF < uF.distance) && (uF = new AF.d(null, null, oF), uF.faceId = iF / 2, sF))) break
        }
        return uF
      }
      _intersectTriangles(FF, cF, IF, KF, sF, AF, uF) {
        let iF = null,
          bF = -1;
        for (let oF = this.indexStart; oF < this.indexStart + this.indexCount - (3 - KF); oF += KF) {
          bF++;
          const KF = IF[oF],
            rF = IF[oF + 1],
            GF = IF[oF + 2];
          if (sF && 4294967295 === GF) {
            oF += 2;
            continue
          }
          const kF = cF[KF],
            QF = cF[rF],
            YF = cF[GF];
          if (!kF || !QF || !YF) continue;
          if (uF && !uF(kF, QF, YF, FF, KF, rF, GF)) continue;
          const zF = FF.intersectsTriangle(kF, QF, YF);
          if (zF) {
            if (zF.distance < 0) continue;
            if ((AF || !iF || zF.distance < iF.distance) && (iF = zF, iF.faceId = bF, AF)) break
          }
        }
        return iF
      }
      _intersectUnIndexedTriangles(FF, cF, IF, KF, sF) {
        let AF = null;
        for (let uF = this.verticesStart; uF < this.verticesStart + this.verticesCount; uF += 3) {
          const IF = cF[uF],
            iF = cF[uF + 1],
            bF = cF[uF + 2];
          if (sF && !sF(IF, iF, bF, FF, -1, -1, -1)) continue;
          const oF = FF.intersectsTriangle(IF, iF, bF);
          if (oF) {
            if (oF.distance < 0) continue;
            if ((KF || !AF || oF.distance < AF.distance) && (AF = oF, AF.faceId = uF / 3, KF)) break
          }
        }
        return AF
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(FF, cF) {
        const IF = new rF(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, FF, cF, !1);
        if (!this.IsGlobal) {
          const FF = this.iW();
          if (!FF) return IF;
          IF._boundingInfo = new uF.d(FF.minimum, FF.maximum)
        }
        return IF
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.vN().gY()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const cF = this._mesh.dL.indexOf(this);
        this._mesh.dL.splice(cF, 1), this.resetDrawCache(void 0, FF)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(FF, cF, IF, KF, sF) {
        let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = Number.MAX_VALUE,
          iF = -Number.MAX_VALUE;
        const bF = (sF || KF).MuF();
        for (let oF = cF; oF < cF + IF; oF++) {
          const FF = bF[oF];
          FF < uF && (uF = FF), FF > iF && (iF = FF)
        }
        return new rF(FF, uF, iF - uF + 1, cF, IF, KF, sF, AF)
      }
    }(KF = rF.prototype).projectToRef ?? (KF.projectToRef = (0, oF.h)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);