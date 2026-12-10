export const id = 336;
export const ids = [336];
export const modules = {
  45078: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN) {
        this.bu = NN, this.bv = nN, this.fL = eN, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  45091: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(41267),
      ON = eN(41256),
      VN = eN(41263);
    class uN {
      constructor(NN, nN, eN) {
        this.vectors = (0, tN.e)(8, ON.q.Zero), this.center = ON.q.Zero(), this.centerWorld = ON.q.Zero(), this.extendSize = ON.q.Zero(), this.extendSizeWorld = ON.q.Zero(), this.directions = (0, tN.e)(3, ON.q.Zero), this.vectorsWorld = (0, tN.e)(8, ON.q.Zero), this.minimumWorld = ON.q.Zero(), this.maximumWorld = ON.q.Zero(), this.minimum = ON.q.Zero(), this.maximum = ON.q.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(NN, nN, eN)
      }
      reConstruct(NN, nN, eN) {
        const tN = NN.x,
          VN = NN.y,
          uN = NN.z,
          KN = nN.x,
          HN = nN.y,
          FN = nN.z,
          fN = this.vectors;
        this.minimum.RtN(tN, VN, uN), this.maximum.RtN(KN, HN, FN), fN[0].RtN(tN, VN, uN), fN[1].RtN(KN, HN, FN), fN[2].RtN(KN, VN, uN), fN[3].RtN(tN, HN, uN), fN[4].RtN(tN, VN, FN), fN[5].RtN(KN, HN, uN), fN[6].RtN(tN, HN, FN), fN[7].RtN(KN, VN, FN), nN.addToRef(NN, this.center).scaleInPlace(.5), nN.subtractToRef(NN, this.extendSize).scaleInPlace(.5), this._worldMatrix = eN || ON.d.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(NN) {
        const nN = uN._TmpVector3,
          eN = this.maximum.subtractToRef(this.minimum, nN[0]),
          tN = eN.length();
        eN.normalizeFromLength(tN);
        const ON = tN * NN,
          VN = eN.scaleInPlace(.5 * ON),
          KN = this.center.subtractToRef(VN, nN[1]),
          HN = this.center.addToRef(VN, nN[2]);
        return this.reConstruct(KN, HN, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(NN) {
        const nN = this.minimumWorld,
          eN = this.maximumWorld,
          tN = this.directions,
          VN = this.vectorsWorld,
          uN = this.vectors;
        if (NN.isIdentity()) {
          nN.bS(this.minimum), eN.bS(this.maximum);
          for (let NN = 0; NN < 8; ++NN) VN[NN].bS(uN[NN]);
          this.extendSizeWorld.bS(this.extendSize), this.centerWorld.bS(this.center)
        } else {
          nN.QeN(Number.MAX_VALUE), eN.QeN(-Number.MAX_VALUE);
          for (let tN = 0; tN < 8; ++tN) {
            const KN = VN[tN];
            ON.q.TransformCoordinatesToRef(uN[tN], NN, KN), nN.minimizeInPlace(KN), eN.maximizeInPlace(KN)
          }
          eN.subtractToRef(nN, this.extendSizeWorld).scaleInPlace(.5), eN.addToRef(nN, this.centerWorld).scaleInPlace(.5)
        }
        ON.q.FromArrayToRef(NN.m, 0, tN[0]), ON.q.FromArrayToRef(NN.m, 4, tN[1]), ON.q.FromArrayToRef(NN.m, 8, tN[2]), this._worldMatrix = NN
      }
      isInFrustum(NN) {
        return uN.IsInFrustum(this.vectorsWorld, NN)
      }
      isCompletelyInFrustum(NN) {
        return uN.IsCompletelyInFrustum(this.vectorsWorld, NN)
      }
      intersectsPoint(NN) {
        const nN = this.minimumWorld,
          eN = this.maximumWorld,
          tN = nN.x,
          ON = nN.y,
          uN = nN.z,
          KN = eN.x,
          HN = eN.y,
          FN = eN.z,
          fN = NN.x,
          rN = NN.y,
          dN = NN.z,
          LN = -VN.e;
        return !(KN - fN < LN || LN > fN - tN) && (!(HN - rN < LN || LN > rN - ON) && !(FN - dN < LN || LN > dN - uN))
      }
      intersectsSphere(NN) {
        return uN.IntersectsSphere(this.minimumWorld, this.maximumWorld, NN.centerWorld, NN.radiusWorld)
      }
      intersectsMinMax(NN, nN) {
        const eN = this.minimumWorld,
          tN = this.maximumWorld,
          ON = eN.x,
          VN = eN.y,
          uN = eN.z,
          KN = tN.x,
          HN = tN.y,
          FN = tN.z,
          fN = NN.x,
          rN = NN.y,
          dN = NN.z,
          LN = nN.x,
          BN = nN.y,
          jN = nN.z;
        return !(KN < fN || ON > LN) && (!(HN < rN || VN > BN) && !(FN < dN || uN > jN))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(NN, nN) {
        return NN.intersectsMinMax(nN.minimumWorld, nN.maximumWorld)
      }
      static IntersectsSphere(NN, nN, eN, tN) {
        const VN = uN._TmpVector3[0];
        ON.q.ClampToRef(eN, NN, nN, VN);
        return ON.q.DistanceSquared(eN, VN) <= tN * tN
      }
      static IsCompletelyInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; ++eN) {
          const tN = nN[eN];
          for (let nN = 0; nN < 8; ++nN)
            if (tN.dotCoordinate(NN[nN]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; ++eN) {
          let tN = !0;
          const ON = nN[eN];
          for (let nN = 0; nN < 8; ++nN)
            if (ON.dotCoordinate(NN[nN]) >= 0) {
              tN = !1;
              break
            } if (tN) return !1
        }
        return !0
      }
    }
    uN._TmpVector3 = (0, tN.e)(3, ON.q.Zero)
  },
  45083: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN
    });
    var tN = eN(41267),
      ON = eN(41256),
      VN = eN(45091);
    class uN {
      constructor(NN, nN, eN) {
        this.center = ON.q.Zero(), this.centerWorld = ON.q.Zero(), this.minimum = ON.q.Zero(), this.maximum = ON.q.Zero(), this.reConstruct(NN, nN, eN)
      }
      reConstruct(NN, nN, eN) {
        this.minimum.bS(NN), this.maximum.bS(nN);
        const tN = ON.q.Distance(NN, nN);
        nN.addToRef(NN, this.center).scaleInPlace(.5), this.radius = .5 * tN, this._update(eN || ON.d.IdentityReadOnly)
      }
      scale(NN) {
        const nN = uN._TmpVector3,
          eN = this.maximum.subtractToRef(this.minimum, nN[0]),
          tN = eN.length();
        eN.normalizeFromLength(tN);
        const ON = tN * NN,
          VN = eN.scaleInPlace(.5 * ON),
          KN = this.center.subtractToRef(VN, nN[1]),
          HN = this.center.addToRef(VN, nN[2]);
        return this.reConstruct(KN, HN, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(NN) {
        if (NN.isIdentity()) this.centerWorld.bS(this.center), this.radiusWorld = this.radius;
        else {
          ON.q.TransformCoordinatesToRef(this.center, NN, this.centerWorld);
          const nN = uN._TmpVector3[0];
          ON.q.TransformNormalFromFloatsToRef(1, 1, 1, NN, nN), this.radiusWorld = Math.max(Math.abs(nN.x), Math.abs(nN.y), Math.abs(nN.z)) * this.radius
        }
      }
      isInFrustum(NN) {
        const nN = this.centerWorld,
          eN = this.radiusWorld;
        for (let tN = 0; tN < 6; tN++)
          if (NN[tN].dotCoordinate(nN) <= -eN) return !1;
        return !0
      }
      isCenterInFrustum(NN) {
        const nN = this.centerWorld;
        for (let eN = 0; eN < 6; eN++)
          if (NN[eN].dotCoordinate(nN) < 0) return !1;
        return !0
      }
      intersectsPoint(NN) {
        const nN = ON.q.DistanceSquared(this.centerWorld, NN);
        return !(this.radiusWorld * this.radiusWorld < nN)
      }
      static Intersects(NN, nN) {
        const eN = ON.q.DistanceSquared(NN.centerWorld, nN.centerWorld),
          tN = NN.radiusWorld + nN.radiusWorld;
        return !(tN * tN < eN)
      }
      static CreateFromCenterAndRadius(NN, nN, eN) {
        this._TmpVector3[0].bS(NN), this._TmpVector3[1].RtN(0, 0, nN), this._TmpVector3[2].bS(NN), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].IFN(this._TmpVector3[1]);
        const tN = new uN(this._TmpVector3[0], this._TmpVector3[2]);
        return tN._worldMatrix = eN || ON.d.Identity(), tN
      }
    }
    uN._TmpVector3 = (0, tN.e)(3, ON.q.Zero);
    const KN = {
        min: 0,
        max: 0
      },
      HN = {
        min: 0,
        max: 0
      },
      FN = (NN, nN, eN) => {
        const tN = ON.q.Dot(nN.centerWorld, NN),
          VN = Math.abs(ON.q.Dot(nN.directions[0], NN)) * nN.extendSize.x + Math.abs(ON.q.Dot(nN.directions[1], NN)) * nN.extendSize.y + Math.abs(ON.q.Dot(nN.directions[2], NN)) * nN.extendSize.z;
        eN.min = tN - VN, eN.max = tN + VN
      },
      fN = (NN, nN, eN) => (FN(NN, nN, KN), FN(NN, eN, HN), !(KN.min > HN.max || HN.min > KN.max));
    class rN {
      constructor(NN, nN, eN) {
        this._isLocked = !1, this.boundingBox = new VN.c(NN, nN, eN), this.xFN = new uN(NN, nN, eN)
      }
      reConstruct(NN, nN, eN) {
        this.boundingBox.reConstruct(NN, nN, eN), this.xFN.reConstruct(NN, nN, eN)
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
      set isLocked(NN) {
        this._isLocked = NN
      }
      update(NN) {
        this._isLocked || (this.boundingBox._update(NN), this.xFN._update(NN))
      }
      centerOn(NN, nN) {
        const eN = rN._TmpVector3[0].bS(NN).IFN(nN),
          tN = rN._TmpVector3[1].bS(NN).addInPlace(nN);
        return this.boundingBox.reConstruct(eN, tN, this.boundingBox.getWorldMatrix()), this.xFN.reConstruct(eN, tN, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(NN) {
        const nN = ON.q.Minimize(this.minimum, NN),
          eN = ON.q.Maximize(this.maximum, NN);
        return this.reConstruct(nN, eN, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(NN) {
        const nN = ON.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(nN);
        const eN = ON.m.AB[0];
        return ON.q.TransformCoordinatesToRef(NN.boundingBox.minimumWorld, nN, eN), this.encapsulate(eN), ON.q.TransformCoordinatesToRef(NN.boundingBox.maximumWorld, nN, eN), this.encapsulate(eN), this
      }
      scale(NN) {
        return this.boundingBox.scale(NN), this.xFN.scale(NN), this
      }
      isInFrustum(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === nN || 3 === nN) && this.xFN.isCenterInFrustum(NN)) return !0;
        if (!this.xFN.isInFrustum(NN)) return !1;
        return !(1 !== nN && 3 !== nN) || this.boundingBox.isInFrustum(NN)
      }
      get diagonalLength() {
        const NN = this.boundingBox;
        return NN.maximumWorld.subtractToRef(NN.minimumWorld, rN._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(NN) {
        return this.boundingBox.isCompletelyInFrustum(NN)
      }
      _checkCollision(NN) {
        return NN._canDoCollision(this.xFN.centerWorld, this.xFN.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(NN) {
        return !!this.xFN.centerWorld && (!!this.xFN.intersectsPoint(NN) && !!this.boundingBox.intersectsPoint(NN))
      }
      intersects(NN, nN) {
        if (!uN.Intersects(this.xFN, NN.xFN)) return !1;
        if (!VN.c.Intersects(this.boundingBox, NN.boundingBox)) return !1;
        if (!nN) return !0;
        const eN = this.boundingBox,
          tN = NN.boundingBox;
        return !!fN(eN.directions[0], eN, tN) && (!!fN(eN.directions[1], eN, tN) && (!!fN(eN.directions[2], eN, tN) && (!!fN(tN.directions[0], eN, tN) && (!!fN(tN.directions[1], eN, tN) && (!!fN(tN.directions[2], eN, tN) && (!!fN(ON.q.Cross(eN.directions[0], tN.directions[0]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[0], tN.directions[1]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[0], tN.directions[2]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[1], tN.directions[0]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[1], tN.directions[1]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[1], tN.directions[2]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[2], tN.directions[0]), eN, tN) && (!!fN(ON.q.Cross(eN.directions[2], tN.directions[1]), eN, tN) && !!fN(ON.q.Cross(eN.directions[2], tN.directions[2]), eN, tN))))))))))))))
      }
    }
    rN._TmpVector3 = (0, tN.e)(2, ON.q.Zero)
  },
  45110: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      d: () => HN,
      e: () => KN,
      f: () => uN
    });
    var tN = eN(44923),
      ON = eN(41256);

    function VN(NN) {
      -1 === NN.indexOf("vClipPlane") && NN.push("vClipPlane"), -1 === NN.indexOf("vClipPlane2") && NN.push("vClipPlane2"), -1 === NN.indexOf("vClipPlane3") && NN.push("vClipPlane3"), -1 === NN.indexOf("vClipPlane4") && NN.push("vClipPlane4"), -1 === NN.indexOf("vClipPlane5") && NN.push("vClipPlane5"), -1 === NN.indexOf("vClipPlane6") && NN.push("vClipPlane6")
    }

    function uN(NN, nN, eN) {
      const tN = !!(NN.clipPlane ?? nN.clipPlane),
        ON = !!(NN.clipPlane2 ?? nN.clipPlane2),
        VN = !!(NN.clipPlane3 ?? nN.clipPlane3),
        uN = !!(NN.clipPlane4 ?? nN.clipPlane4),
        KN = !!(NN.clipPlane5 ?? nN.clipPlane5),
        HN = !!(NN.clipPlane6 ?? nN.clipPlane6);
      tN && eN.push("#define CLIPPLANE"), ON && eN.push("#define CLIPPLANE2"), VN && eN.push("#define CLIPPLANE3"), uN && eN.push("#define CLIPPLANE4"), KN && eN.push("#define CLIPPLANE5"), HN && eN.push("#define CLIPPLANE6")
    }

    function KN(NN, nN, eN) {
      let tN = !1;
      const ON = !!(NN.clipPlane ?? nN.clipPlane),
        VN = !!(NN.clipPlane2 ?? nN.clipPlane2),
        uN = !!(NN.clipPlane3 ?? nN.clipPlane3),
        KN = !!(NN.clipPlane4 ?? nN.clipPlane4),
        HN = !!(NN.clipPlane5 ?? nN.clipPlane5),
        FN = !!(NN.clipPlane6 ?? nN.clipPlane6);
      return eN.CLIPPLANE !== ON && (eN.CLIPPLANE = ON, tN = !0), eN.CLIPPLANE2 !== VN && (eN.CLIPPLANE2 = VN, tN = !0), eN.CLIPPLANE3 !== uN && (eN.CLIPPLANE3 = uN, tN = !0), eN.CLIPPLANE4 !== KN && (eN.CLIPPLANE4 = KN, tN = !0), eN.CLIPPLANE5 !== HN && (eN.CLIPPLANE5 = HN, tN = !0), eN.CLIPPLANE6 !== FN && (eN.CLIPPLANE6 = FN, tN = !0), tN
    }

    function HN(NN, nN, eN) {
      let tN = nN.clipPlane ?? eN.clipPlane;
      FN(NN, "vClipPlane", tN), tN = nN.clipPlane2 ?? eN.clipPlane2, FN(NN, "vClipPlane2", tN), tN = nN.clipPlane3 ?? eN.clipPlane3, FN(NN, "vClipPlane3", tN), tN = nN.clipPlane4 ?? eN.clipPlane4, FN(NN, "vClipPlane4", tN), tN = nN.clipPlane5 ?? eN.clipPlane5, FN(NN, "vClipPlane5", tN), tN = nN.clipPlane6 ?? eN.clipPlane6, FN(NN, "vClipPlane6", tN)
    }

    function FN(NN, nN, eN) {
      if (eN) {
        const VN = tN.c.UW()?.floatingOriginOffset || ON.q.ZeroReadOnly;
        NN.setFloat4(nN, eN.normal.x, eN.normal.y, eN.normal.z, eN.d + ON.q.Dot(eN.normal, VN))
      }
    }
  },
  45126: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(NN, nN) {
        this._defines[NN] || (NN < this._currentRank && (this._currentRank = NN), NN > this._maxRank && (this._maxRank = NN), this._defines[NN] = new Array), this._defines[NN].push(nN)
      }
      addCPUSkinningFallback(NN, nN) {
        this._mesh = nN, NN < this._currentRank && (this._currentRank = NN), NN > this._maxRank && (this._maxRank = NN)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(NN, nN) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, NN = NN.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), nN._bonesComputationForcedToCPU = !0;
          const eN = this._mesh.UW();
          for (let NN = 0; NN < eN.meshes.length; NN++) {
            const tN = eN.meshes[NN];
            if (tN.material) {
              if (tN.computeBonesUsingShaders && 0 !== tN.numBoneInfluencers)
                if (tN.material.getEffect() === nN) tN.computeBonesUsingShaders = !1;
                else if (tN.vy)
                for (const NN of tN.vy) {
                  if (NN.effect === nN) {
                    tN.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && tN.computeBonesUsingShaders && tN.numBoneInfluencers > 0 && (tN.computeBonesUsingShaders = !1)
          }
        } else {
          const nN = this._defines[this._currentRank];
          if (nN)
            for (let eN = 0; eN < nN.length; eN++) NN = NN.replace("#define " + nN[eN], "");
          this._currentRank++
        }
        return NN
      }
    }
  },
  45063: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => RN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44874),
      uN = eN(41280),
      KN = eN(41274),
      HN = eN(45069),
      FN = eN(44901),
      fN = eN(42991),
      rN = eN(41965),
      dN = eN(45098),
      LN = eN(44795);
    let BN = (() => {
      var NN;
      let nN, eN, VN, uN, KN, HN, FN, fN, rN, dN, BN, jN, TN = [];
      return NN = class {
        constructor() {
          this._func = (0, tN.m)(this, TN), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(NN) {
          this._func = NN
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(NN) {
          this._backFunc = NN
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(NN) {
          this._funcRef = NN
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(NN) {
          this._funcMask = NN
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(NN) {
          this._opStencilFail = NN
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(NN) {
          this._opDepthFail = NN
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(NN) {
          this._opStencilDepthPass = NN
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(NN) {
          this._backOpStencilFail = NN
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(NN) {
          this._backOpDepthFail = NN
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(NN) {
          this._backOpStencilDepthPass = NN
        }
        get mask() {
          return this._mask
        }
        set mask(NN) {
          this._mask = NN
        }
        get enabled() {
          return this._enabled
        }
        set enabled(NN) {
          this._enabled = NN
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(NN) {
          LN.b.Clone((() => NN), this)
        }
        serialize() {
          return LN.b.Serialize(this)
        }
        parse(NN, nN, eN) {
          LN.b.Parse((() => this), NN, nN, eN)
        }
      }, (() => {
        const LN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], VN = [(0, ON.A)()], uN = [(0, ON.A)()], KN = [(0, ON.A)()], HN = [(0, ON.A)()], FN = [(0, ON.A)()], fN = [(0, ON.A)()], rN = [(0, ON.A)()], dN = [(0, ON.A)()], BN = [(0, ON.A)()], jN = [(0, ON.A)()], (0, tN.i)(NN, null, nN, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: NN => "func" in NN,
            get: NN => NN.func
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, eN, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: NN => "backFunc" in NN,
            get: NN => NN.backFunc
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, VN, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: NN => "funcRef" in NN,
            get: NN => NN.funcRef
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, uN, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: NN => "funcMask" in NN,
            get: NN => NN.funcMask
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, KN, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: NN => "opStencilFail" in NN,
            get: NN => NN.opStencilFail
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, HN, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: NN => "opDepthFail" in NN,
            get: NN => NN.opDepthFail
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, FN, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: NN => "opStencilDepthPass" in NN,
            get: NN => NN.opStencilDepthPass
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, fN, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: NN => "backOpStencilFail" in NN,
            get: NN => NN.backOpStencilFail
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, rN, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: NN => "backOpDepthFail" in NN,
            get: NN => NN.backOpDepthFail
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, dN, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: NN => "backOpStencilDepthPass" in NN,
            get: NN => NN.backOpStencilDepthPass
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, BN, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: NN => "mask" in NN,
            get: NN => NN.mask
          },
          metadata: LN
        }, null, TN), (0, tN.i)(NN, null, jN, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "enabled" in NN,
            get: NN => NN.enabled
          },
          metadata: LN
        }, null, TN), LN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: LN
        })
      })(), NN
    })();
    var jN = eN(45104),
      TN = eN(44689),
      hN = eN(44658);
    let RN = (() => {
      var NN;
      let nN, eN, hN, RN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, aN = [],
        PN = [],
        EN = [],
        mN = [],
        WN = [],
        zN = [],
        qN = [],
        AN = [],
        Nn = [],
        nn = [],
        en = [],
        tn = [],
        On = [],
        Vn = [],
        un = [],
        Kn = [],
        Hn = [],
        Fn = [],
        fn = [],
        rn = [],
        dn = [],
        Ln = [],
        Bn = [],
        jn = [],
        Tn = [],
        hn = [],
        Rn = [],
        Xn = [],
        Yn = [],
        gn = [],
        Jn = [],
        wn = [],
        Zn = [],
        bn = [],
        Gn = [],
        sn = [],
        cn = [],
        yn = [],
        Cn = [],
        Mn = [],
        Dn = [],
        pn = [],
        vn = [],
        In = [],
        Sn = [],
        kn = [],
        Un = [],
        Qn = [],
        xn = [],
        an = [],
        Pn = [];
      return NN = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(nN) {
          this._useVertexPulling !== nN && (this._useVertexPulling = nN, this.FVN(NN.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(NN) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(nN) {
          if (this._alpha === nN) return;
          const eN = this._alpha;
          this._alpha = nN, 1 !== eN && 1 !== nN || this.FVN(NN.MiscDirtyFlag + NN.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(nN) {
          this._backFaceCulling !== nN && (this._backFaceCulling = nN, this.FVN(NN.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(nN) {
          const eN = Math.max(0, Math.min(0 | nN, 4));
          this._textureRepetitionMode !== eN && (this._textureRepetitionMode = eN, this.FVN(NN.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(nN) {
          this._cullBackFaces !== nN && (this._cullBackFaces = nN, this.FVN(NN.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(NN) {
          this._blockDirtyMechanism !== NN && (this._blockDirtyMechanism = NN, NN || this.markDirty())
        }
        atomicMaterialsUpdate(NN) {
          this.blockDirtyMechanism = !0;
          try {
            NN(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(NN) {
          this._onDisposeObserver && this.xW.remove(this._onDisposeObserver), this._onDisposeObserver = this.xW.add(NN)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new uN.c), this._onBindObservable
        }
        set onBind(NN) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(NN)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new uN.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new uN.c), this._onEffectCreatedObservable
        }
        set alphaMode(NN) {
          this._alphaMode[0] = NN
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[eN] !== nN && (this._alphaMode[eN] = nN, this.FVN(NN.TextureDirtyFlag))
        }
        set needDepthPrePass(NN) {
          this._needDepthPrePass !== NN && (this._needDepthPrePass = NN, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(nN) {
          this._fogEnabled !== nN && (this._fogEnabled = nN, this.FVN(NN.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case NN.WireFrameFillMode:
            case NN.LineListDrawMode:
            case NN.LineLoopDrawMode:
            case NN.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(nN) {
          this.fillMode = nN ? NN.WireFrameFillMode : NN.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case NN.PointFillMode:
            case NN.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(nN) {
          this.fillMode = nN ? NN.PointFillMode : NN.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(nN) {
          this._fillMode !== nN && (this._fillMode = nN, this.FVN(NN.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(NN) {
          const nN = this.UW().zB().getCaps().fragmentDepthSupported;
          NN && !nN && fN.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = NN && nN, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(NN) {
          this._isVertexOutputInvariant !== NN && (this._isVertexOutputInvariant = NN, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(NN) {
          this._drawWrapper = NN
        }
        constructor(nN, eN, ON) {
          let HN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, tN.m)(this, aN), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, tN.m)(this, PN, void 0), this.uniqueId = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, void 0)), this._loadedUniqueId = (0, tN.m)(this, WN), this.name = (0, tN.m)(this, zN, void 0), this.metadata = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, null)), this._internalMetadata = (0, tN.m)(this, Nn), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, tN.m)(this, nn, !1), this.checkReadyOnlyOnce = ((0, tN.m)(this, en), (0, tN.m)(this, tn, !1)), this.state = ((0, tN.m)(this, On), (0, tN.m)(this, Vn, "")), this._alpha = ((0, tN.m)(this, un), (0, tN.m)(this, Kn, 1)), this.inspectableCustomProperties = (0, tN.m)(this, Hn), this._backFaceCulling = (0, tN.m)(this, Fn, !0), this._textureRepetitionMode = ((0, tN.m)(this, fn), (0, tN.m)(this, rn, 0)), this.textureRepetitionHexTilingParams = ((0, tN.m)(this, dn), (0, tN.m)(this, Ln, [1, .6, 7, .5])), this._cullBackFaces = ((0, tN.m)(this, Bn), (0, tN.m)(this, jn, !0)), this._blockDirtyMechanism = ((0, tN.m)(this, Tn), !1), this.sideOrientation = (0, tN.m)(this, hn, null), this.onCompiled = ((0, tN.m)(this, Rn), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.xW = new uN.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, tN.m)(this, Xn, [2]), this._needDepthPrePass = ((0, tN.m)(this, Yn), (0, tN.m)(this, gn, !1)), this.disableDepthWrite = ((0, tN.m)(this, Jn), (0, tN.m)(this, wn, !1)), this.disableColorWrite = ((0, tN.m)(this, Zn), (0, tN.m)(this, bn, !1)), this.forceDepthWrite = ((0, tN.m)(this, Gn), (0, tN.m)(this, sn, !1)), this.depthFunction = ((0, tN.m)(this, cn), (0, tN.m)(this, yn, 0)), this.separateCullingPass = ((0, tN.m)(this, Cn), (0, tN.m)(this, Mn, !1)), this._fogEnabled = ((0, tN.m)(this, Dn), (0, tN.m)(this, pn, !0)), this.pointSize = ((0, tN.m)(this, vn), (0, tN.m)(this, In, 1)), this.zOffset = ((0, tN.m)(this, Sn), (0, tN.m)(this, kn, 0)), this.zOffsetUnits = ((0, tN.m)(this, Un), (0, tN.m)(this, Qn, 0)), this.clipPlane = (0, tN.m)(this, xn), this.stencil = new BN, this._isVertexOutputInvariant = (0, tN.m)(this, an, NN.ForceVertexOutputInvariant), this._materialContext = (0, tN.m)(this, Pn), this._useUBO = !1, this._fillMode = NN.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = nN;
          const fN = eN || KN.e.LastCreatedScene;
          fN && (this._scene = fN, this._dirtyCallbacks = {}, this._forceGLSL = HN, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = nN || VN.l.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.zB().createMaterialContext(), this._drawWrapper = new dN.c(this._scene.zB(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new FN.c(this._scene.zB(), void 0, void 0, nN), this._useUBO = this.UW().zB().supportsUniformBuffers, this._createUniformBuffer(), ON || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), NN.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const NN = this.UW().zB();
          this._uniformBuffer?.dispose(), NN.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new FN.c(NN, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new FN.c(this._scene.zB(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(NN) {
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
        isReady(NN, nN) {
          return !0
        }
        isReadyForSubMesh(NN, nN, eN) {
          const tN = nN.materialDefines;
          return !!tN && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = tN, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        UW() {
          return this._scene
        }
        _getEffectiveOrientation(NN) {
          return null !== this.sideOrientation ? this.sideOrientation : NN.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(NN) {
          this._transparencyMode = NN
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === NN.MATERIAL_ALPHABLEND || this._transparencyMode === NN.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === NN.MATERIAL_ALPHATEST || this._transparencyMode === NN.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === NN.MATERIAL_OPAQUE || this._transparencyMode === NN.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(NN) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : NN.visibility < 1 || !this._disableAlphaBlending && (NN.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(NN) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(NN) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const eN = this.UW().meshes;
          for (const NN of eN)
            if (NN.vy)
              for (const eN of NN.vy)
                if (eN.ej() === this)
                  for (const NN of eN._drawWrappers) NN && this._materialContext === NN.materialContext && (NN._wasPreviouslyReady = !1, NN._wasPreviouslyUsingInstances = null, NN._forceRebindOnNextCall = nN);
          nN && this.FVN(NN.AllDirtyFlag)
        }
        _preBind(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tN = this._scene.zB(),
            ON = (null == eN ? this.sideOrientation : eN) === NN.ClockWiseSideOrientation,
            VN = nN || this._getDrawWrapper();
          return (0, TN.d)(VN) && VN.materialContext && (VN.materialContext.useVertexPulling = this.useVertexPulling), tN.enableEffect(VN), tN.setState(this.backFaceCulling, this.zOffset, !1, ON, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), ON
        }
        bind(NN, nN) {}
        buildUniformLayout() {
          const NN = this._uniformBuffer;
          this._eventInfo.ubo = NN, this._callbackPluginEventGeneric(8, this._eventInfo), NN.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(NN, nN, eN) {
          const tN = eN._drawWrapper;
          this._eventInfo.subMesh = eN, this._callbackPluginEventBindForSubMesh(this._eventInfo), tN._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(NN) {}
        bindView(NN) {
          this._useUBO ? this._needToBindSceneUbo = !0 : NN.setMatrix("view", this.UW().getViewMatrix())
        }
        bindViewProjection(NN) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (NN.setMatrix("viewProjection", this.UW().getTransformMatrix()), NN.setMatrix("projection", this.UW().getProjectionMatrix()), NN.setMatrix("inverseProjection", this.UW().getInverseProjectionMatrix()))
        }
        bindEyePosition(NN, nN) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(NN, nN)
        }
        _afterBind(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && nN && (this._needToBindSceneUbo = !1, (0, jN.C)(nN, this.UW().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = NN ? NN.visibility : 1, this._onBindObservable && NN && this._onBindObservable.notifyObservers(NN), this.disableDepthWrite) {
            const NN = this._scene.zB();
            this._cachedDepthWriteState = NN.getDepthWrite(), NN.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const NN = this._scene.zB();
            this._cachedColorWriteState = NN.getColorWrite(), NN.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const NN = this._scene.zB();
            this._cachedDepthFunctionState = NN.getDepthFunction() || 0, NN.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.zB().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.zB().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.zB().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(NN) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = NN, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(NN) {
          return null
        }
        _clonePlugins(nN, eN) {
          const tN = {};
          if (this._serializePlugins(tN), NN._ParsePlugins(tN, nN, this._scene, eN), this.pluginManager)
            for (const NN of this.pluginManager._plugins) {
              const eN = nN.pluginManager.getPlugin(NN.name);
              eN && NN.copyTo(eN)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const NN = [];
            for (const nN in this.meshMap) {
              const eN = this.meshMap[nN];
              eN && NN.push(eN)
            }
            return NN
          }
          return this._scene.meshes.filter((NN => NN.material === this))
        }
        forceCompilation(NN, nN, eN, tN) {
          const ON = {
              clipPlane: !1,
              useInstances: !1,
              ...eN
            },
            VN = this.UW(),
            uN = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const KN = () => {
            if (!this._scene || !this._scene.zB()) return;
            const eN = VN.clipPlane;
            if (ON.clipPlane && (VN.clipPlane = new rN.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let eN = !0,
                VN = null;
              if (NN.vy) {
                const nN = new HN.d(0, 0, 0, 0, 0, NN, void 0, !1, !1);
                nN.materialDefines && (nN.materialDefines._renderId = -1), this.isReadyForSubMesh(NN, nN, ON.useInstances) || (nN.effect && nN.effect.getCompilationError() && nN.effect.allFallbacksProcessed() ? VN = nN.effect.getCompilationError() : (eN = !1, setTimeout(KN, 16)))
              }
              eN && (this.allowShaderHotSwapping = uN, VN && tN && tN(VN), nN && nN(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = uN, nN && nN(this)) : setTimeout(KN, 16);
            ON.clipPlane && (VN.clipPlane = eN)
          };
          KN()
        }
        async forceCompilationAsync(NN, nN) {
          return await new Promise(((eN, tN) => {
            this.forceCompilation(NN, (() => {
              eN()
            }), nN, (NN => {
              tN(NN)
            }))
          }))
        }
        FVN(nN) {
          this.UW().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (NN._DirtyCallbackArray.length = 0, nN & NN.ImageProcessingDirtyFlag && NN._DirtyCallbackArray.push(NN._ImageProcessingDirtyCallBack), nN & NN.TextureDirtyFlag && NN._DirtyCallbackArray.push(NN._TextureDirtyCallBack), nN & NN.LightDirtyFlag && NN._DirtyCallbackArray.push(NN._LightsDirtyCallBack), nN & NN.FresnelDirtyFlag && NN._DirtyCallbackArray.push(NN._FresnelDirtyCallBack), nN & NN.AttributesDirtyFlag && NN._DirtyCallbackArray.push(NN._AttributeDirtyCallBack), nN & NN.MiscDirtyFlag && NN._DirtyCallbackArray.push(NN._MiscDirtyCallBack), nN & NN.PrePassDirtyFlag && NN._DirtyCallbackArray.push(NN._PrePassDirtyCallBack), NN._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(NN._RunDirtyCallBacks), this.UW().resetCachedMaterial())
        }
        resetDrawCache() {
          const NN = this.UW().meshes;
          for (const nN of NN)
            if (nN.vy)
              for (const NN of nN.vy) NN.ej() === this && NN.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(NN) {
          const nN = this.UW();
          if (nN.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const eN = nN.meshes;
          for (const tN of eN)
            if (tN.vy)
              for (const eN of tN.vy) {
                if ((eN.ej() || (nN._hasDefaultMaterial ? nN.defaultMaterial : null)) === this)
                  for (const nN of eN._drawWrappers) nN && nN.defines && nN.defines.markAllAsDirty && this._materialContext === nN.materialContext && NN(nN.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.UW().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const NN = this.UW().enablePrePassRenderer();
          NN && NN.FVN()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(NN._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(NN._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(NN._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(NN._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(NN._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(NN._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(NN._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(NN._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(NN._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(NN._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const NN = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.xW.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(NN)
            }))
          }
        }
        setPrePassRenderer(NN) {
          return !1
        }
        dispose(NN, nN, eN) {
          const tN = this.UW();
          if (tN.stopAnimation(this), tN.freeProcessedMaterials(), tN.removeMaterial(this), this._eventInfo.forceDisposeTextures = nN, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const NN = this._parentContainer.materials.indexOf(this);
            NN > -1 && this._parentContainer.materials.splice(NN, 1), this._parentContainer = null
          }
          if (!0 !== eN)
            if (this.meshMap)
              for (const ON in this.meshMap) {
                const NN = this.meshMap[ON];
                this._disposeMeshResources(NN)
              } else {
                const NN = tN.meshes;
                for (const nN of NN) this._disposeMeshResources(nN)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.xW.notifyObservers(this), this.xW.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(NN) {
          if (!NN) return;
          const nN = NN.geometry,
            eN = NN._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (NN.vy && eN)
              for (const tN of NN.vy) {
                const NN = tN._drawWrappers;
                for (let ON = 0; ON < NN.length; ON++) {
                  const VN = NN[ON]?.effect;
                  if (!VN) continue;
                  eN[ON] === this && (nN?._releaseVertexArrayObject(VN), tN._removeDrawWrapper(ON, !0, !0))
                }
              }
          } else nN?._releaseVertexArrayObject(this._drawWrapper.effect);
          NN.material !== this || NN.LfN || (NN.material = null)
        }
        serialize() {
          const NN = LN.b.Serialize(this);
          return NN.stencil = this.stencil.serialize(), NN.uniqueId = this.uniqueId, this._serializePlugins(NN), NN
        }
        _serializePlugins(NN) {
          if (NN.plugins = {}, this.pluginManager)
            for (const nN of this.pluginManager._plugins) nN.doNotSerialize || (NN.plugins[nN.getClassName()] = nN.serialize())
        }
        static ParseAlphaMode(NN, nN) {
          void 0 !== NN._alphaMode ? nN._alphaMode = Array.isArray(NN._alphaMode) ? [...NN._alphaMode] : [NN._alphaMode] : void 0 !== NN.alphaMode ? nN._alphaMode = Array.isArray(NN.alphaMode) ? [...NN.alphaMode] : [NN.alphaMode] : nN._alphaMode = [2]
        }
        static Parse(nN, eN, tN) {
          if (nN.customType) {
            if ("BABYLON.PBRMaterial" === nN.customType && nN.overloadedAlbedo && (nN.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return fN.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else nN.customType = "BABYLON.StandardMaterial";
          const ON = VN.l.Instantiate(nN.customType).Parse(nN, eN, tN);
          return ON._loadedUniqueId = nN.uniqueId, NN.ParseAlphaMode(nN, ON), ON
        }
        static _ParsePlugins(NN, nN, eN, tN) {
          if (NN.plugins)
            for (const ON in NN.plugins) {
              const uN = NN.plugins[ON];
              let KN = nN.pluginManager?.getPlugin(uN.name);
              if (!KN) {
                const NN = VN.l.Instantiate("BABYLON." + ON);
                NN && (KN = new NN(nN))
              }
              KN?.parse(uN, eN, tN)
            }
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [(0, ON.A)()], eN = [(0, ON.A)()], hN = [(0, ON.A)()], RN = [(0, ON.A)()], XN = [(0, ON.A)()], YN = [(0, ON.A)()], gN = [(0, ON.A)()], JN = [(0, ON.A)("alpha")], iN = [(0, ON.A)("backFaceCulling")], wN = [(0, ON.A)("textureRepetitionMode")], ZN = [(0, ON.A)("textureRepetitionHexTilingParams")], bN = [(0, ON.A)("cullBackFaces")], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], oN = [(0, ON.A)()], yN = [(0, ON.A)()], CN = [(0, ON.A)()], MN = [(0, ON.A)()], DN = [(0, ON.A)()], pN = [(0, ON.A)("fogEnabled")], vN = [(0, ON.A)()], IN = [(0, ON.A)()], SN = [(0, ON.A)()], kN = [(0, ON.A)()], UN = [(0, ON.A)()], QN = [(0, ON.A)()], lN = [(0, ON.A)()], xN = [(0, ON.A)()], (0, tN.i)(NN, null, kN, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: NN => "pointsCloud" in NN,
            get: NN => NN.pointsCloud
          },
          metadata: VN
        }, null, aN), (0, tN.i)(NN, null, UN, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "fillMode" in NN,
            get: NN => NN.fillMode
          },
          metadata: VN
        }, null, aN), (0, tN.i)(NN, null, QN, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: NN => "useLogarithmicDepth" in NN,
            get: NN => NN.useLogarithmicDepth
          },
          metadata: VN
        }, null, aN), (0, tN.i)(NN, null, xN, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "transparencyMode" in NN,
            get: NN => NN.transparencyMode
          },
          metadata: VN
        }, null, aN), (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: NN => "id" in NN,
            get: NN => NN.id,
            set: (NN, nN) => {
              NN.id = nN
            }
          },
          metadata: VN
        }, PN, EN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: NN => "uniqueId" in NN,
            get: NN => NN.uniqueId,
            set: (NN, nN) => {
              NN.uniqueId = nN
            }
          },
          metadata: VN
        }, mN, WN), (0, tN.i)(null, null, hN, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: NN => "name" in NN,
            get: NN => NN.name,
            set: (NN, nN) => {
              NN.name = nN
            }
          },
          metadata: VN
        }, zN, qN), (0, tN.i)(null, null, RN, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: NN => "metadata" in NN,
            get: NN => NN.metadata,
            set: (NN, nN) => {
              NN.metadata = nN
            }
          },
          metadata: VN
        }, AN, Nn), (0, tN.i)(null, null, XN, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: NN => "checkReadyOnEveryCall" in NN,
            get: NN => NN.checkReadyOnEveryCall,
            set: (NN, nN) => {
              NN.checkReadyOnEveryCall = nN
            }
          },
          metadata: VN
        }, nn, en), (0, tN.i)(null, null, YN, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: NN => "checkReadyOnlyOnce" in NN,
            get: NN => NN.checkReadyOnlyOnce,
            set: (NN, nN) => {
              NN.checkReadyOnlyOnce = nN
            }
          },
          metadata: VN
        }, tn, On), (0, tN.i)(null, null, gN, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: NN => "state" in NN,
            get: NN => NN.state,
            set: (NN, nN) => {
              NN.state = nN
            }
          },
          metadata: VN
        }, Vn, un), (0, tN.i)(null, null, JN, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: NN => "_alpha" in NN,
            get: NN => NN._alpha,
            set: (NN, nN) => {
              NN._alpha = nN
            }
          },
          metadata: VN
        }, Kn, Hn), (0, tN.i)(null, null, iN, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: NN => "_backFaceCulling" in NN,
            get: NN => NN._backFaceCulling,
            set: (NN, nN) => {
              NN._backFaceCulling = nN
            }
          },
          metadata: VN
        }, Fn, fn), (0, tN.i)(null, null, wN, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "_textureRepetitionMode" in NN,
            get: NN => NN._textureRepetitionMode,
            set: (NN, nN) => {
              NN._textureRepetitionMode = nN
            }
          },
          metadata: VN
        }, rn, dn), (0, tN.i)(null, null, ZN, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: NN => "textureRepetitionHexTilingParams" in NN,
            get: NN => NN.textureRepetitionHexTilingParams,
            set: (NN, nN) => {
              NN.textureRepetitionHexTilingParams = nN
            }
          },
          metadata: VN
        }, Ln, Bn), (0, tN.i)(null, null, bN, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: NN => "_cullBackFaces" in NN,
            get: NN => NN._cullBackFaces,
            set: (NN, nN) => {
              NN._cullBackFaces = nN
            }
          },
          metadata: VN
        }, jn, Tn), (0, tN.i)(null, null, GN, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: NN => "sideOrientation" in NN,
            get: NN => NN.sideOrientation,
            set: (NN, nN) => {
              NN.sideOrientation = nN
            }
          },
          metadata: VN
        }, hn, Rn), (0, tN.i)(null, null, sN, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "_alphaMode" in NN,
            get: NN => NN._alphaMode,
            set: (NN, nN) => {
              NN._alphaMode = nN
            }
          },
          metadata: VN
        }, Xn, Yn), (0, tN.i)(null, null, cN, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: NN => "_needDepthPrePass" in NN,
            get: NN => NN._needDepthPrePass,
            set: (NN, nN) => {
              NN._needDepthPrePass = nN
            }
          },
          metadata: VN
        }, gn, Jn), (0, tN.i)(null, null, oN, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: NN => "disableDepthWrite" in NN,
            get: NN => NN.disableDepthWrite,
            set: (NN, nN) => {
              NN.disableDepthWrite = nN
            }
          },
          metadata: VN
        }, wn, Zn), (0, tN.i)(null, null, yN, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: NN => "disableColorWrite" in NN,
            get: NN => NN.disableColorWrite,
            set: (NN, nN) => {
              NN.disableColorWrite = nN
            }
          },
          metadata: VN
        }, bn, Gn), (0, tN.i)(null, null, CN, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: NN => "forceDepthWrite" in NN,
            get: NN => NN.forceDepthWrite,
            set: (NN, nN) => {
              NN.forceDepthWrite = nN
            }
          },
          metadata: VN
        }, sn, cn), (0, tN.i)(null, null, MN, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: NN => "depthFunction" in NN,
            get: NN => NN.depthFunction,
            set: (NN, nN) => {
              NN.depthFunction = nN
            }
          },
          metadata: VN
        }, yn, Cn), (0, tN.i)(null, null, DN, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: NN => "separateCullingPass" in NN,
            get: NN => NN.separateCullingPass,
            set: (NN, nN) => {
              NN.separateCullingPass = nN
            }
          },
          metadata: VN
        }, Mn, Dn), (0, tN.i)(null, null, pN, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: NN => "_fogEnabled" in NN,
            get: NN => NN._fogEnabled,
            set: (NN, nN) => {
              NN._fogEnabled = nN
            }
          },
          metadata: VN
        }, pn, vn), (0, tN.i)(null, null, vN, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: NN => "pointSize" in NN,
            get: NN => NN.pointSize,
            set: (NN, nN) => {
              NN.pointSize = nN
            }
          },
          metadata: VN
        }, In, Sn), (0, tN.i)(null, null, IN, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: NN => "zOffset" in NN,
            get: NN => NN.zOffset,
            set: (NN, nN) => {
              NN.zOffset = nN
            }
          },
          metadata: VN
        }, kn, Un), (0, tN.i)(null, null, SN, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: NN => "zOffsetUnits" in NN,
            get: NN => NN.zOffsetUnits,
            set: (NN, nN) => {
              NN.zOffsetUnits = nN
            }
          },
          metadata: VN
        }, Qn, xn), (0, tN.i)(null, null, lN, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: NN => "_isVertexOutputInvariant" in NN,
            get: NN => NN._isVertexOutputInvariant,
            set: (NN, nN) => {
              NN._isVertexOutputInvariant = nN
            }
          },
          metadata: VN
        }, an, Pn), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN.TriangleFillMode = 0, NN.WireFrameFillMode = 1, NN.PointFillMode = 2, NN.PointListDrawMode = 3, NN.LineListDrawMode = 4, NN.LineLoopDrawMode = 5, NN.LineStripDrawMode = 6, NN.TriangleStripDrawMode = 7, NN.TriangleFanDrawMode = 8, NN.ClockWiseSideOrientation = 0, NN.CounterClockWiseSideOrientation = 1, NN.ImageProcessingDirtyFlag = 64, NN.TextureDirtyFlag = 1, NN.LightDirtyFlag = 2, NN.FresnelDirtyFlag = 4, NN.AttributesDirtyFlag = 8, NN.MiscDirtyFlag = 16, NN.PrePassDirtyFlag = 32, NN.AllDirtyFlag = 127, NN.MATERIAL_OPAQUE = 0, NN.MATERIAL_ALPHATEST = 1, NN.MATERIAL_ALPHABLEND = 2, NN.MATERIAL_ALPHATESTANDBLEND = 3, NN.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, NN.MATERIAL_NORMALBLENDMETHOD_RNM = 1, NN.LIGHTFALLOFF_PHYSICAL = 0, NN.LIGHTFALLOFF_GLTF = 1, NN.LIGHTFALLOFF_STANDARD = 2, NN.OnEventObservable = new uN.c, NN.ForceVertexOutputInvariant = !1, NN._AllDirtyCallBack = NN => NN.markAllAsDirty(), NN._ImageProcessingDirtyCallBack = NN => NN.markAsImageProcessingDirty(), NN._TextureDirtyCallBack = NN => NN.markAsTexturesDirty(), NN._FresnelDirtyCallBack = NN => NN.markAsFresnelDirty(), NN._MiscDirtyCallBack = NN => NN.markAsMiscDirty(), NN._PrePassDirtyCallBack = NN => NN.markAsPrePassDirty(), NN._LightsDirtyCallBack = NN => NN.markAsLightDirty(), NN._AttributeDirtyCallBack = NN => NN.markAsAttributesDirty(), NN._FresnelAndMiscDirtyCallBack = nN => {
        NN._FresnelDirtyCallBack(nN), NN._MiscDirtyCallBack(nN)
      }, NN._TextureAndMiscDirtyCallBack = nN => {
        NN._TextureDirtyCallBack(nN), NN._MiscDirtyCallBack(nN)
      }, NN._DirtyCallbackArray = [], NN._RunDirtyCallBacks = nN => {
        for (const eN of NN._DirtyCallbackArray) eN(nN)
      }, NN
    })();
    Object.getOwnPropertyDescriptor(RN.prototype, "pluginManager") || Object.defineProperty(RN.prototype, "pluginManager", (0, hN.g)("Material", "pluginManager"))
  },
  45114: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(44672);
    class ON {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(NN) {
        this._DiffuseTextureEnabled !== NN && (this._DiffuseTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(NN) {
        this._BaseWeightTextureEnabled !== NN && (this._BaseWeightTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(NN) {
        this._BaseDiffuseRoughnessTextureEnabled !== NN && (this._BaseDiffuseRoughnessTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(NN) {
        this._DetailTextureEnabled !== NN && (this._DetailTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(NN) {
        this._DecalMapEnabled !== NN && (this._DecalMapEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(NN) {
        this._AmbientTextureEnabled !== NN && (this._AmbientTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(NN) {
        this._OpacityTextureEnabled !== NN && (this._OpacityTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(NN) {
        this._ReflectionTextureEnabled !== NN && (this._ReflectionTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(NN) {
        this._EmissiveTextureEnabled !== NN && (this._EmissiveTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(NN) {
        this._SpecularTextureEnabled !== NN && (this._SpecularTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(NN) {
        this._BumpTextureEnabled !== NN && (this._BumpTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(NN) {
        this._LightmapTextureEnabled !== NN && (this._LightmapTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(NN) {
        this._RefractionTextureEnabled !== NN && (this._RefractionTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(NN) {
        this._ColorGradingTextureEnabled !== NN && (this._ColorGradingTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(NN) {
        this._FresnelEnabled !== NN && (this._FresnelEnabled = NN, tN.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(NN) {
        this._ClearCoatTextureEnabled !== NN && (this._ClearCoatTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(NN) {
        this._ClearCoatBumpTextureEnabled !== NN && (this._ClearCoatBumpTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(NN) {
        this._ClearCoatTintTextureEnabled !== NN && (this._ClearCoatTintTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(NN) {
        this._SheenTextureEnabled !== NN && (this._SheenTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(NN) {
        this._AnisotropicTextureEnabled !== NN && (this._AnisotropicTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(NN) {
        this._ThicknessTextureEnabled !== NN && (this._ThicknessTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(NN) {
        this._RefractionIntensityTextureEnabled !== NN && (this._RefractionIntensityTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(NN) {
        this._TranslucencyIntensityTextureEnabled !== NN && (this._TranslucencyIntensityTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(NN) {
        this._TranslucencyColorTextureEnabled !== NN && (this._TranslucencyColorTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(NN) {
        this._IridescenceTextureEnabled !== NN && (this._IridescenceTextureEnabled = NN, tN.d.MarkAllMaterialsAsDirty(1))
      }
    }
    ON._DiffuseTextureEnabled = !0, ON._BaseWeightTextureEnabled = !0, ON._BaseDiffuseRoughnessTextureEnabled = !0, ON._DetailTextureEnabled = !0, ON._DecalMapEnabled = !0, ON._AmbientTextureEnabled = !0, ON._OpacityTextureEnabled = !0, ON._ReflectionTextureEnabled = !0, ON._EmissiveTextureEnabled = !0, ON._SpecularTextureEnabled = !0, ON._BumpTextureEnabled = !0, ON._LightmapTextureEnabled = !0, ON._RefractionTextureEnabled = !0, ON._ColorGradingTextureEnabled = !0, ON._FresnelEnabled = !0, ON._ClearCoatTextureEnabled = !0, ON._ClearCoatBumpTextureEnabled = !0, ON._ClearCoatTintTextureEnabled = !0, ON._SheenTextureEnabled = !0, ON._AnisotropicTextureEnabled = !0, ON._ThicknessTextureEnabled = !0, ON._RefractionIntensityTextureEnabled = !0, ON._TranslucencyIntensityTextureEnabled = !0, ON._TranslucencyColorTextureEnabled = !0, ON._IridescenceTextureEnabled = !0
  },
  45104: (NN, nN, eN) => {
    eN.d(nN, {
      $: () => MN,
      C: () => TN,
      E: () => YN,
      G: () => cN,
      H: () => gN,
      L: () => GN,
      O: () => sN,
      P: () => LN,
      S: () => dN,
      T: () => UN,
      X: () => pN,
      c: () => yN,
      cb: () => CN,
      f: () => JN,
      gb: () => XN,
      ib: () => oN,
      j: () => rN,
      kb: () => QN,
      l: () => hN,
      lb: () => lN,
      ob: () => xN,
      p: () => RN,
      qb: () => mN,
      sb: () => PN,
      t: () => bN,
      tb: () => EN,
      vb: () => BN,
      x: () => HN,
      y: () => jN
    });
    var tN = eN(42991),
      ON = eN(41274),
      VN = eN(44970),
      uN = eN(45110),
      KN = eN(45114);

    function HN(NN, nN, eN) {
      if (!NN || NN.LOGARITHMICDEPTH || NN.indexOf && NN.indexOf("LOGARITHMICDEPTH") >= 0) {
        const NN = eN.activeCamera;
        1 === NN.mode && tN.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), nN.setFloat("logarithmicDepthConstant", 2 / (Math.log(NN.maxZ + 1) / Math.LN2))
      }
    }
    const FN = {
        r: 0,
        g: 0,
        b: 0
      },
      fN = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      eN && NN.fogEnabled && (!nN || nN.applyFog) && 0 !== NN.fogMode && (eN.setFloat4("vFogInfos", NN.fogMode, NN.fogStart, NN.fogEnd, NN.fogDensity), tN ? (NN.fogColor.toLinearSpaceToRef(FN, NN.zB().useExactSrgbConversions), eN.setColor3("vFogColor", FN)) : eN.setColor3("vFogColor", NN.fogColor))
    }

    function dN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
      const rN = NN.numMaxInfluencers || NN.numInfluencers;
      return rN <= 0 ? 0 : (nN.push("#define MORPHTARGETS"), NN.hasPositions && nN.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), NN.hasNormals && nN.push("#define MORPHTARGETTEXTURE_HASNORMALS"), NN.hasTangents && nN.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), NN.hasUVs && nN.push("#define MORPHTARGETTEXTURE_HASUVS"), NN.hasUV2s && nN.push("#define MORPHTARGETTEXTURE_HASUV2S"), NN.hasColors && nN.push("#define MORPHTARGETTEXTURE_HASCOLORS"), NN.supportsPositions && ON && nN.push("#define MORPHTARGETS_POSITION"), NN.supportsNormals && VN && nN.push("#define MORPHTARGETS_NORMAL"), NN.supportsTangents && uN && nN.push("#define MORPHTARGETS_TANGENT"), NN.supportsUVs && KN && nN.push("#define MORPHTARGETS_UV"), NN.supportsUV2s && HN && nN.push("#define MORPHTARGETS_UV2"), NN.supportsColors && FN && nN.push("#define MORPHTARGETS_COLOR"), nN.push("#define NUM_MORPH_INFLUENCERS " + rN), NN.isUsingTextureForTargets && nN.push("#define MORPHTARGETS_TEXTURE"), fN.NUM_MORPH_INFLUENCERS = rN, fN.NORMAL = VN, fN.TANGENT = uN, fN.UV = KN, fN.UV2 = HN, fN.COLOR = FN, LN(eN, tN, fN, ON), rN)
    }

    function LN(NN, nN, eN) {
      let VN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const uN = eN.NUM_MORPH_INFLUENCERS;
      if (uN > 0 && ON.e.LastCreatedEngine) {
        const KN = ON.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          HN = nN.morphTargetManager;
        if (HN?.isUsingTextureForTargets) return;
        const FN = HN && HN.supportsPositions && VN,
          fN = HN && HN.supportsNormals && eN.NORMAL,
          rN = HN && HN.supportsTangents && eN.TANGENT,
          dN = HN && HN.supportsUVs && eN.UV1,
          LN = HN && HN.supportsUV2s && eN.UV2,
          BN = HN && HN.supportsColors && eN.VERTEXCOLOR;
        for (let eN = 0; eN < uN; eN++) FN && NN.push("position" + eN), fN && NN.push("normal" + eN), rN && NN.push("tangent" + eN), dN && NN.push("uv_" + eN), LN && NN.push("uv2_" + eN), BN && NN.push("color" + eN), NN.length > KN && tN.c.Error("Cannot add more vertex attributes for mesh " + nN.name)
      }
    }

    function BN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      NN.push("world0"), NN.push("world1"), NN.push("world2"), NN.push("world3"), nN && (NN.push("previousWorld0"), NN.push("previousWorld1"), NN.push("previousWorld2"), NN.push("previousWorld3"))
    }

    function jN(NN, nN) {
      const eN = NN.morphTargetManager;
      NN && eN && nN.setFloatArray("morphTargetInfluences", eN.influences)
    }

    function TN(NN, nN) {
      nN.bindToEffect(NN, "Scene")
    }

    function hN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        HN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        FN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        fN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        rN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        dN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (NN.texturesEnabled && ON && KN.d.ReflectionTextureEnabled) {
        if (eN.OtN("reflectionMatrix", ON.getReflectionTextureMatrix()), eN.updateFloat2("vReflectionInfos", ON.level * NN.iblIntensity, dN), HN && ON.boundingBoxSize) {
          const NN = ON;
          eN.updateVector3("vReflectionPosition", NN.boundingBoxPosition), eN.updateVector3("vReflectionSize", NN.boundingBoxSize)
        }
        if (VN) {
          const NN = ON.getSize().width;
          eN.updateFloat2("vReflectionFilteringInfo", NN, Math.log2(NN))
        }
        if (fN && !nN.USEIRRADIANCEMAP) {
          const NN = ON.sphericalPolynomial;
          if (nN.USESPHERICALFROMREFLECTIONMAP && NN)
            if (nN.SPHERICAL_HARMONICS) {
              const nN = NN.preScaledHarmonics;
              eN.updateVector3("vSphericalL00", nN.l00), eN.updateVector3("vSphericalL1_1", nN.l1_1), eN.updateVector3("vSphericalL10", nN.l10), eN.updateVector3("vSphericalL11", nN.l11), eN.updateVector3("vSphericalL2_2", nN.l2_2), eN.updateVector3("vSphericalL2_1", nN.l2_1), eN.updateVector3("vSphericalL20", nN.l20), eN.updateVector3("vSphericalL21", nN.l21), eN.updateVector3("vSphericalL22", nN.l22)
            } else eN.updateFloat3("vSphericalX", NN.x.x, NN.x.y, NN.x.z), eN.updateFloat3("vSphericalY", NN.y.x, NN.y.y, NN.y.z), eN.updateFloat3("vSphericalZ", NN.z.x, NN.z.y, NN.z.z), eN.updateFloat3("vSphericalXX_ZZ", NN.xx.x - NN.zz.x, NN.xx.y - NN.zz.y, NN.xx.z - NN.zz.z), eN.updateFloat3("vSphericalYY_ZZ", NN.yy.x - NN.zz.x, NN.yy.y - NN.zz.y, NN.yy.z - NN.zz.z), eN.updateFloat3("vSphericalZZ", NN.zz.x, NN.zz.y, NN.zz.z), eN.updateFloat3("vSphericalXY", NN.xy.x, NN.xy.y, NN.xy.z), eN.updateFloat3("vSphericalYZ", NN.yz.x, NN.yz.y, NN.yz.z), eN.updateFloat3("vSphericalZX", NN.zx.x, NN.zx.y, NN.zx.z)
        } else FN && nN.USEIRRADIANCEMAP && nN.USE_IRRADIANCE_DOMINANT_DIRECTION && ON.irradianceTexture && eN.updateVector3("vReflectionDominantDirection", ON.irradianceTexture._dominantDirection);
        uN && eN.updateFloat3("vReflectionMicrosurfaceInfos", ON.getSize().width, ON.lodGenerationScale, ON.lodGenerationOffset)
      }
      rN && eN.updateColor3("vReflectionColor", tN)
    }

    function RN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (tN && KN.d.ReflectionTextureEnabled) {
        nN.LODBASEDMICROSFURACE ? eN.setTexture("reflectionSampler", tN) : (eN.setTexture("reflectionSampler", tN._lodTextureMid || tN), eN.setTexture("reflectionSamplerLow", tN._lodTextureLow || tN), eN.setTexture("reflectionSamplerHigh", tN._lodTextureHigh || tN)), nN.USEIRRADIANCEMAP && eN.setTexture("irradianceSampler", tN.irradianceTexture);
        const VN = NN.iblCdfGenerator;
        ON && VN && eN.setTexture("icdfSampler", VN.getIcdfTexture())
      }
    }

    function XN(NN, nN, eN) {
      nN._needUVs = !0, nN[eN] = !0, NN.optimizeUVAllocation && NN.getTextureMatrix().isIdentityAs3x2() ? (nN[eN + "DIRECTUV"] = NN.coordinatesIndex + 1, nN["MAINUV" + (NN.coordinatesIndex + 1)] = !0) : nN[eN + "DIRECTUV"] = 0
    }

    function YN(NN, nN, eN) {
      const tN = NN.getTextureMatrix();
      nN.OtN(eN + "Matrix", tN)
    }

    function gN(NN, nN, eN) {
      eN.BAKED_VERTEX_ANIMATION_TEXTURE && eN.INSTANCES && NN.push("bakedVertexAnimationSettingsInstanced")
    }

    function JN(NN, nN, eN) {
      var tN;
      if (nN && NN && (NN.computeBonesUsingShaders && nN._bonesComputationForcedToCPU && (NN.computeBonesUsingShaders = !1), NN.useBones && NN.computeBonesUsingShaders && NN.skeleton)) {
        const ON = NN.skeleton;
        if (ON.isUsingTextureForMatrices && nN.getUniformIndex("boneTextureInfo") > -1) {
          const eN = ON.getTransformMatrixTexture(NN);
          nN.setTexture("boneSampler", eN), nN.setFloat2("boneTextureInfo", ON._textureWidth, ON._textureHeight)
        } else {
          const VN = ON.getTransformMatrices(NN);
          VN && (nN.setMatrices("mBones", VN), eN && NN.UW().prePassRenderer && NN.UW().prePassRenderer.getIndex(2) && (eN.previousBones[NN.uniqueId] || (eN.previousBones[NN.uniqueId] = VN.slice()), nN.setMatrices("mPreviousBones", eN.previousBones[NN.uniqueId]), tN = VN, eN.previousBones[NN.uniqueId].set(tN)))
        }
      }
    }

    function iN(NN, nN, eN, tN, ON) {
      let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      NN._bindLight(nN, eN, tN, ON, VN)
    }
    const wN = 4,
      ZN = new WeakMap;

    function bN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const VN = Math.min(nN.lightSources.length, ON);
      for (let uN = 0; uN < VN; uN++) {
        iN(nN.lightSources[uN], uN, NN, eN, "boolean" === typeof tN ? tN : tN.SPECULARTERM, nN.receiveShadows)
      }
    }

    function GN(NN, nN, eN, tN) {
      eN.NUM_BONE_INFLUENCERS > 0 && (tN.addCPUSkinningFallback(0, nN), NN.push("matricesIndices"), NN.push("matricesWeights"), eN.NUM_BONE_INFLUENCERS > 4 && (NN.push("matricesIndicesExtra"), NN.push("matricesWeightsExtra")))
    }

    function sN(NN, nN) {
      (nN.INSTANCES || nN.THIN_INSTANCES) && BN(NN, !!nN.PREPASS_VELOCITY), nN.INSTANCESCOLOR && NN.push("instanceColor")
    }

    function cN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ON = 0;
      for (let VN = 0; VN < eN && NN["LIGHT" + VN]; VN++) VN > 0 && (ON = tN + VN, nN.addFallback(ON, "LIGHT" + VN)), NN.SHADOWS || (NN["SHADOW" + VN] && nN.addFallback(tN, "SHADOW" + VN), NN["SHADOWPCF" + VN] && nN.addFallback(tN, "SHADOWPCF" + VN), NN["SHADOWPCSS" + VN] && nN.addFallback(tN, "SHADOWPCSS" + VN), NN["SHADOWPOISSON" + VN] && nN.addFallback(tN, "SHADOWPOISSON" + VN), NN["SHADOWESM" + VN] && nN.addFallback(tN, "SHADOWESM" + VN), NN["SHADOWCLOSEESM" + VN] && nN.addFallback(tN, "SHADOWCLOSEESM" + VN));
      return ON
    }

    function oN(NN, nN, eN, tN, ON, VN, uN) {
      let KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FN = arguments.length > 9 ? arguments[9] : void 0,
        fN = arguments.length > 10 ? arguments[10] : void 0;
      if (uN._areMiscDirty) {
        uN.LOGARITHMICDEPTH = eN, uN.POINTSIZE = tN, uN.FOG = ON && function(NN, nN) {
          return nN.fogEnabled && NN.applyFog && 0 !== nN.fogMode
        }(NN, nN), uN.NONUNIFORMSCALING = NN.nonUniformScaling, uN.ALPHATEST = VN, uN.DECAL_AFTER_DETAIL = KN, uN.USE_VERTEX_PULLING = HN, uN.RIGHT_HANDED = nN.useRightHandedSystem;
        const rN = HN ? FN?.geometry?.getIndexBuffer() : null,
          dN = !!FN && FN.isUnIndexed;
        uN.VERTEX_PULLING_USE_INDEX_BUFFER = !!rN && !dN, uN.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!rN || dN) && rN.is32Bits, uN.VERTEXOUTPUT_INVARIANT = !!fN
      }
    }

    function yN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!NN.lightsEnabled || tN) return !0;
      const ON = nN.lightSources,
        VN = Math.min(ON.length, eN);
      for (let uN = 0; uN < VN; uN++)
        if (!ON[uN].areLightTexturesReady()) return !1;
      return !0
    }

    function CN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!eN._areLightsDirty) return eN._needNormals;
      const KN = VN;
      VN = function(NN, nN) {
        const eN = NN.zB().getCaps().maxUniformBuffersPerShaderStage;
        if (null == eN) return nN;
        const tN = Math.max(eN - wN, 1);
        return Math.min(nN, tN)
      }(NN, VN);
      let HN = 0;
      const FN = {
        needNormals: eN._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (NN.lightsEnabled && !uN) {
        nN.lightSources.length > VN && VN < KN && function(NN, nN, eN, ON) {
          let VN = ZN.get(NN);
          VN || (VN = new Set, ZN.set(NN, VN)), VN.has(ON) || (VN.add(ON), tN.c.Warn(`maxSimultaneousLights is ${nN} but this engine supports at most ${eN} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${ON} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${ON+wN} uniform buffers, over the device limit of ${NN.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${eN}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${eN} or less to silence this warning.`))
        }(NN.zB(), KN, VN, Math.min(nN.lightSources.length, KN));
        for (const tN of nN.lightSources)
          if (DN(NN, nN, tN, HN, eN, ON, FN), HN++, HN === VN) break
      }
      eN.SPECULARTERM = FN.specularEnabled, eN.SHADOWS = FN.shadowEnabled;
      const fN = Math.max(VN, eN.MAXLIGHTCOUNT || 0);
      for (let tN = HN; tN < fN; tN++) void 0 !== eN["LIGHT" + tN] && (eN["LIGHT" + tN] = !1, eN["HEMILIGHT" + tN] = !1, eN["POINTLIGHT" + tN] = !1, eN["DIRLIGHT" + tN] = !1, eN["SPOTLIGHT" + tN] = !1, eN["AREALIGHT" + tN] = !1, eN["CLUSTLIGHT" + tN] = !1, eN["SHADOW" + tN] = !1, eN["SHADOWCSM" + tN] = !1, eN["SHADOWCSMDEBUG" + tN] = !1, eN["SHADOWCSMNUM_CASCADES" + tN] = !1, eN["SHADOWCSMUSESHADOWMAXZ" + tN] = !1, eN["SHADOWCSMNOBLEND" + tN] = !1, eN["SHADOWCSM_RIGHTHANDED" + tN] = !1, eN["SHADOWPCF" + tN] = !1, eN["SHADOWPCSS" + tN] = !1, eN["SHADOWPOISSON" + tN] = !1, eN["SHADOWESM" + tN] = !1, eN["SHADOWCLOSEESM" + tN] = !1, eN["SHADOWCUBE" + tN] = !1, eN["SHADOWLOWQUALITY" + tN] = !1, eN["SHADOWMEDIUMQUALITY" + tN] = !1);
      eN.LIGHTCOUNT = HN, eN.MAXLIGHTCOUNT = VN;
      const rN = NN.zB().getCaps();
      return void 0 === eN.SHADOWFLOAT && (FN.needRebuild = !0), eN.SHADOWFLOAT = FN.shadowEnabled && (rN.textureFloatRender && rN.textureFloatLinearFiltering || rN.textureHalfFloatRender && rN.textureHalfFloatLinearFiltering), eN.LIGHTMAPEXCLUDED = FN.lightmapMode, FN.needRebuild && eN.rebuild(), FN.needNormals
    }

    function MN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (nN && KN.d.ReflectionTextureEnabled) {
        if (!nN.isReadyOrNotBlocking()) return !1;
        eN._needNormals = !0, eN.REFLECTION = !0, eN.GAMMAREFLECTION = nN.gammaSpace, eN.RGBDREFLECTION = nN.isRGBD, eN.LODINREFLECTIONALPHA = nN.lodLevelInAlpha, eN.LINEARSPECULARREFLECTION = nN.linearSpecularLOD, eN.USEIRRADIANCEMAP = !1, eN.LODBASEDMICROSFURACE = NN.zB().getCaps().textureLOD;
        const uN = NN.zB();
        switch (tN && ON > 0 ? (eN.NUM_SAMPLES = "" + ON, uN._features.needTypeSuffixInShaderConstants && (eN.NUM_SAMPLES = eN.NUM_SAMPLES + "u"), eN.REALTIME_FILTERING = !0, NN.iblCdfGenerator && (eN.IBL_CDF_FILTERING = !0)) : eN.REALTIME_FILTERING = !1, eN.INVERTCUBICMAP = 6 === nN.coordinatesMode, eN.REFLECTIONMAP_3D = nN.isCube, eN.REFLECTIONMAP_OPPOSITEZ = eN.REFLECTIONMAP_3D && NN.useRightHandedSystem ? !nN.invertZ : nN.invertZ, eN.REFLECTIONMAP_CUBIC = !1, eN.REFLECTIONMAP_EXPLICIT = !1, eN.REFLECTIONMAP_PLANAR = !1, eN.REFLECTIONMAP_PROJECTION = !1, eN.REFLECTIONMAP_SKYBOX = !1, eN.REFLECTIONMAP_SPHERICAL = !1, eN.REFLECTIONMAP_EQUIRECTANGULAR = !1, eN.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, eN.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, nN.coordinatesMode) {
          case 0:
            eN.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            eN.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            eN.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            eN.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            eN.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            eN.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            eN.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            eN.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            eN.REFLECTIONMAP_CUBIC = !0, eN.USE_LOCAL_REFLECTIONMAP_CUBIC = !!nN.boundingBoxSize
        }
        5 !== nN.coordinatesMode && (nN.irradianceTexture ? (eN.USEIRRADIANCEMAP = !0, eN.USESPHERICALFROMREFLECTIONMAP = !1, eN.USESPHERICALINVERTEX = !1, nN.irradianceTexture._dominantDirection ? eN.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : eN.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : nN.isCube && (eN.USESPHERICALFROMREFLECTIONMAP = !0, eN.USEIRRADIANCEMAP = !1, eN.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, eN.USESPHERICALINVERTEX = VN))
      } else eN.REFLECTION = !1, eN.REFLECTIONMAP_3D = !1, eN.REFLECTIONMAP_SPHERICAL = !1, eN.REFLECTIONMAP_PLANAR = !1, eN.REFLECTIONMAP_CUBIC = !1, eN.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, eN.REFLECTIONMAP_PROJECTION = !1, eN.REFLECTIONMAP_SKYBOX = !1, eN.REFLECTIONMAP_EXPLICIT = !1, eN.REFLECTIONMAP_EQUIRECTANGULAR = !1, eN.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, eN.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, eN.INVERTCUBICMAP = !1, eN.USESPHERICALFROMREFLECTIONMAP = !1, eN.USEIRRADIANCEMAP = !1, eN.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, eN.USESPHERICALINVERTEX = !1, eN.REFLECTIONMAP_OPPOSITEZ = !1, eN.LODINREFLECTIONALPHA = !1, eN.GAMMAREFLECTION = !1, eN.RGBDREFLECTION = !1, eN.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function DN(NN, nN, eN, tN, ON, uN, KN) {
      switch (KN.needNormals = !0, void 0 === ON["LIGHT" + tN] && (KN.needRebuild = !0), ON["LIGHT" + tN] = !0, ON["SPOTLIGHT" + tN] = !1, ON["HEMILIGHT" + tN] = !1, ON["POINTLIGHT" + tN] = !1, ON["DIRLIGHT" + tN] = !1, ON["AREALIGHT" + tN] = !1, ON["CLUSTLIGHT" + tN] = !1, eN.prepareLightSpecificDefines(ON, tN), ON["LIGHT_FALLOFF_PHYSICAL" + tN] = !1, ON["LIGHT_FALLOFF_GLTF" + tN] = !1, ON["LIGHT_FALLOFF_STANDARD" + tN] = !1, eN.falloffType) {
        case VN.c.FALLOFF_GLTF:
          ON["LIGHT_FALLOFF_GLTF" + tN] = !0;
          break;
        case VN.c.FALLOFF_PHYSICAL:
          ON["LIGHT_FALLOFF_PHYSICAL" + tN] = !0;
          break;
        case VN.c.FALLOFF_STANDARD:
          ON["LIGHT_FALLOFF_STANDARD" + tN] = !0
      }
      if (uN && !eN.specular.equalsFloats(0, 0, 0) && (KN.specularEnabled = !0), ON["SHADOW" + tN] = !1, ON["SHADOWCSM" + tN] = !1, ON["SHADOWCSMDEBUG" + tN] = !1, ON["SHADOWCSMNUM_CASCADES" + tN] = !1, ON["SHADOWCSMUSESHADOWMAXZ" + tN] = !1, ON["SHADOWCSMNOBLEND" + tN] = !1, ON["SHADOWCSM_RIGHTHANDED" + tN] = !1, ON["SHADOWPCF" + tN] = !1, ON["SHADOWPCSS" + tN] = !1, ON["SHADOWPOISSON" + tN] = !1, ON["SHADOWESM" + tN] = !1, ON["SHADOWCLOSEESM" + tN] = !1, ON["SHADOWCUBE" + tN] = !1, ON["SHADOWLOWQUALITY" + tN] = !1, ON["SHADOWMEDIUMQUALITY" + tN] = !1, nN && nN.receiveShadows && NN.shadowsEnabled && eN.shadowEnabled) {
        const nN = eN.getShadowGenerator(NN.activeCamera) ?? eN.getShadowGenerator();
        if (nN) {
          const NN = nN.getShadowMap();
          NN && NN.renderList && NN.renderList.length > 0 && (KN.shadowEnabled = !0, nN.prepareDefines(ON, tN))
        }
      }
      eN.lightmapMode != VN.c.LIGHTMAP_DEFAULT ? (KN.lightmapMode = !0, ON["LIGHTMAPEXCLUDED" + tN] = !0, ON["LIGHTMAPNOSPECULAR" + tN] = eN.lightmapMode == VN.c.LIGHTMAP_SHADOWSONLY) : (ON["LIGHTMAPEXCLUDED" + tN] = !1, ON["LIGHTMAPNOSPECULAR" + tN] = !1)
    }

    function pN(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        KN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        HN = function(NN, nN) {
          let eN = !1;
          if (NN.activeCamera) {
            const tN = nN.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              ON = nN.CAMERA_PERSPECTIVE ? 1 : 0,
              VN = 1 === NN.activeCamera.mode ? 1 : 0,
              uN = 0 === NN.activeCamera.mode ? 1 : 0;
            (tN ^ VN || ON ^ uN) && (nN.CAMERA_ORTHOGRAPHIC = 1 === VN, nN.CAMERA_PERSPECTIVE = 1 === uN, eN = !0)
          }
          return eN
        }(NN, tN);
      !1 !== VN && (HN = (0, uN.e)(eN, NN, tN)), tN.DEPTHPREPASS !== !nN.getColorWrite() && (tN.DEPTHPREPASS = !tN.DEPTHPREPASS, HN = !0), tN.INSTANCES !== ON && (tN.INSTANCES = ON, HN = !0), tN.THIN_INSTANCES !== KN && (tN.THIN_INSTANCES = KN, HN = !0), HN && tN.markAsUnprocessed()
    }
    const vN = 40,
      IN = 64,
      SN = new WeakMap,
      kN = new WeakSet;

    function UN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        KN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!nN._areAttributesDirty && nN._needNormals === nN._normals && nN._needUVs === nN._uvs) return !1;
      nN._normals = nN._needNormals, nN._uvs = nN._needUVs, nN.NORMAL = nN._needNormals && NN.isVerticesDataPresent("normal"), nN._needNormals && NN.isVerticesDataPresent("tangent") && (nN.TANGENT = !0);
      for (let tN = 1; tN <= 6; ++tN) nN["UV" + tN] = !!nN._needUVs && NN.isVerticesDataPresent(`uv${1===tN?"":tN}`);
      if (eN) {
        const eN = NN.useVertexColors && NN.isVerticesDataPresent("color");
        nN.VERTEXCOLOR = eN, nN.VERTEXALPHA = NN.hasVertexAlpha && eN && uN
      }
      return NN.isVerticesDataPresent("instanceColor") && (NN.dfN || NN.hasThinInstances) && (nN.INSTANCESCOLOR = !0), ON && function(NN, nN) {
        if (NN.useBones && NN.computeBonesUsingShaders && NN.skeleton) {
          nN.NUM_BONE_INFLUENCERS = NN.numBoneInfluencers;
          const eN = void 0 !== nN.BONETEXTURE;
          if (NN.skeleton.isUsingTextureForMatrices && eN) nN.BONETEXTURE = !0;
          else {
            nN.BonesPerMesh = NN.skeleton.bones.length + 1, nN.BONETEXTURE = !eN && void 0;
            const ON = NN.UW(),
              VN = ON.prePassRenderer;
            if (VN && VN.enabled) {
              const eN = -1 === VN.excludedSkinnedMesh.indexOf(NN);
              nN.BONES_VELOCITY_ENABLED = eN
            }
            const uN = !0 === nN.MULTIVIEW,
              KN = 2 * nN.BonesPerMesh + (uN ? 1 : 0);
            if (SN.get(NN.skeleton) !== KN) {
              SN.set(NN.skeleton, KN);
              const eN = ON.zB().getCaps().maxVertexUniformVectors;
              if (eN && !kN.has(NN.skeleton)) {
                const ON = 4 * nN.BonesPerMesh,
                  VN = uN ? IN : vN,
                  KN = Math.max(eN - VN, 0);
                (ON > KN || uN && 3 * ON > eN) && (kN.add(NN.skeleton), tN.c.Warn(`Skeleton "${NN.skeleton.name}": ${NN.skeleton.bones.length} bones stored as vertex uniforms use ${ON} of ~${KN} usable uniform vectors${uN?" (multiview)":""} on a device reporting ${eN}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else nN.NUM_BONE_INFLUENCERS = 0, nN.BonesPerMesh = 0, void 0 !== nN.BONETEXTURE && (nN.BONETEXTURE = !1)
      }(NN, nN), VN && function(NN, nN) {
        const eN = NN.morphTargetManager;
        eN ? (nN.MORPHTARGETS_UV = eN.supportsUVs && nN.UV1, nN.MORPHTARGETS_UV2 = eN.supportsUV2s && nN.UV2, nN.MORPHTARGETS_TANGENT = eN.supportsTangents && nN.TANGENT, nN.MORPHTARGETS_NORMAL = eN.supportsNormals && nN.NORMAL, nN.MORPHTARGETS_POSITION = eN.supportsPositions, nN.MORPHTARGETS_COLOR = eN.supportsColors, nN.MORPHTARGETTEXTURE_HASUVS = eN.hasUVs, nN.MORPHTARGETTEXTURE_HASUV2S = eN.hasUV2s, nN.MORPHTARGETTEXTURE_HASTANGENTS = eN.hasTangents, nN.MORPHTARGETTEXTURE_HASNORMALS = eN.hasNormals, nN.MORPHTARGETTEXTURE_HASPOSITIONS = eN.hasPositions, nN.MORPHTARGETTEXTURE_HASCOLORS = eN.hasColors, nN.NUM_MORPH_INFLUENCERS = eN.numMaxInfluencers || eN.numInfluencers, nN.MORPHTARGETS = nN.NUM_MORPH_INFLUENCERS > 0, nN.MORPHTARGETS_TEXTURE = eN.isUsingTextureForTargets) : (nN.MORPHTARGETS_UV = !1, nN.MORPHTARGETS_UV2 = !1, nN.MORPHTARGETS_TANGENT = !1, nN.MORPHTARGETS_NORMAL = !1, nN.MORPHTARGETS_POSITION = !1, nN.MORPHTARGETS_COLOR = !1, nN.MORPHTARGETTEXTURE_HASUVS = !1, nN.MORPHTARGETTEXTURE_HASUV2S = !1, nN.MORPHTARGETTEXTURE_HASTANGENTS = !1, nN.MORPHTARGETTEXTURE_HASNORMALS = !1, nN.MORPHTARGETTEXTURE_HASPOSITIONS = !1, nN.MORPHTARGETTEXTURE_HAS_COLORS = !1, nN.MORPHTARGETS = !1, nN.NUM_MORPH_INFLUENCERS = 0)
      }(NN, nN), KN && function(NN, nN) {
        const eN = NN.bakedVertexAnimationManager;
        nN.BAKED_VERTEX_ANIMATION_TEXTURE = !(!eN || !eN.isEnabled)
      }(NN, nN), !0
    }

    function QN(NN, nN) {
      if (NN.activeCamera) {
        const eN = nN.MULTIVIEW;
        nN.MULTIVIEW = null !== NN.activeCamera.outputRenderTarget && NN.activeCamera.outputRenderTarget.getViewCount() > 1, nN.MULTIVIEW != eN && nN.markAsUnprocessed()
      }
    }

    function lN(NN, nN, eN) {
      const tN = nN.ORDER_INDEPENDENT_TRANSPARENCY,
        ON = nN.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      nN.ORDER_INDEPENDENT_TRANSPARENCY = NN.useOrderIndependentTransparency && eN, nN.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !NN.zB().getCaps().textureFloatLinearFiltering, tN === nN.ORDER_INDEPENDENT_TRANSPARENCY && ON === nN.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || nN.markAsUnprocessed()
    }

    function xN(NN, nN, eN) {
      const tN = nN.PREPASS;
      if (!nN._arePrePassDirty) return;
      const ON = [{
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
      if (NN.prePassRenderer && NN.prePassRenderer.enabled && eN) {
        nN.PREPASS = !0, nN.SCENE_MRT_COUNT = NN.prePassRenderer.mrtCount, nN.PREPASS_NORMAL_WORLDSPACE = NN.prePassRenderer.generateNormalsInWorldSpace, nN.PREPASS_COLOR = !0, nN.PREPASS_COLOR_INDEX = 0;
        for (let eN = 0; eN < ON.length; eN++) {
          const tN = NN.prePassRenderer.getIndex(ON[eN].type); - 1 !== tN ? (nN[ON[eN].define] = !0, nN[ON[eN].index] = tN) : nN[ON[eN].define] = !1
        }
      } else {
        nN.PREPASS = !1;
        for (let NN = 0; NN < ON.length; NN++) nN[ON[NN].define] = !1
      }
      nN.PREPASS != tN && (nN.markAsUnprocessed(), nN.markAsImageProcessingDirty())
    }

    function aN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        FN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      ON && ON.push("Light" + NN), VN || (nN.push("vLightData" + NN, "vLightDiffuse" + NN, "vLightSpecular" + NN, "vLightDirection" + NN, "vLightWidth" + NN, "vLightHeight" + NN, "vLightFalloff" + NN, "vLightGround" + NN, "vSliceData" + NN, "vSliceRanges" + NN, "lightMatrix" + NN, "shadowsInfo" + NN, "depthValues" + NN), eN.push("shadowTexture" + NN), eN.push("depthTexture" + NN), nN.push("viewFrustumZ" + NN, "cascadeBlendFactor" + NN, "lightSizeUVCorrection" + NN, "depthCorrection" + NN, "penumbraDarkness" + NN, "frustumLengths" + NN), tN && (eN.push("projectionLightTexture" + NN), nN.push("textureProjectionMatrix" + NN)), uN && eN.push("iesLightTexture" + NN), HN && eN.push("rectAreaLightEmissionTexture" + NN), KN && (eN.push("lightDataTexture" + NN), FN || eN.push("tileMaskTexture" + NN)))
    }

    function PN(NN, nN, eN) {
      const tN = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      eN && tN.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), NN.push(...tN);
      nN.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function EN(NN, nN, eN) {
      let tN, ON, VN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        uN = null;
      if (NN.uniformsNames) {
        const KN = NN;
        tN = KN.uniformsNames, ON = KN.uniformBuffersNames, nN = KN.samplers, eN = KN.defines, VN = KN.maxSimultaneousLights || 0, uN = KN.shaderLanguage ?? null
      } else tN = NN, nN || (nN = []);
      for (let KN = 0; KN < VN && eN["LIGHT" + KN]; KN++) aN(KN, tN, nN, eN["PROJECTEDLIGHTTEXTURE" + KN], ON, !1, eN["IESLIGHTTEXTURE" + KN], eN["CLUSTLIGHT" + KN], eN["RECTAREALIGHTEMISSIONTEXTURE" + KN], 1 === uN);
      eN.NUM_MORPH_INFLUENCERS && (tN.push("morphTargetInfluences"), tN.push("morphTargetCount")), eN.BAKED_VERTEX_ANIMATION_TEXTURE && (tN.push("bakedVertexAnimationSettings"), tN.push("bakedVertexAnimationTextureSizeInverted"), tN.push("bakedVertexAnimationTime"), nN.push("bakedVertexAnimationTexture"))
    }

    function mN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      NN.addUniform("vReflectionInfos", 2), NN.addUniform("reflectionMatrix", 16), nN && NN.addUniform("vReflectionMicrosurfaceInfos", 3), eN && (NN.addUniform("vReflectionPosition", 3), NN.addUniform("vReflectionSize", 3)), tN && (NN.addUniform("vReflectionFilteringInfo", 2), NN.addUniform("vReflectionDominantDirection", 3)), VN && NN.addUniform("vReflectionColor", 3), ON && (NN.addUniform("vSphericalL00", 3), NN.addUniform("vSphericalL1_1", 3), NN.addUniform("vSphericalL10", 3), NN.addUniform("vSphericalL11", 3), NN.addUniform("vSphericalL2_2", 3), NN.addUniform("vSphericalL2_1", 3), NN.addUniform("vSphericalL20", 3), NN.addUniform("vSphericalL21", 3), NN.addUniform("vSphericalL22", 3), NN.addUniform("vSphericalX", 3), NN.addUniform("vSphericalY", 3), NN.addUniform("vSphericalZ", 3), NN.addUniform("vSphericalXX_ZZ", 3), NN.addUniform("vSphericalYY_ZZ", 3), NN.addUniform("vSphericalZZ", 3), NN.addUniform("vSphericalXY", 3), NN.addUniform("vSphericalYZ", 3), NN.addUniform("vSphericalZX", 3))
    }
  },
  45120: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(41256),
      ON = eN(45063);
    class VN extends ON.c {
      constructor(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(NN, nN, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new tN.d, this._storeEffectOnSubMeshes = eN
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(NN, nN) {
        return !!NN && (!this._storeEffectOnSubMeshes || (!NN.vy || 0 === NN.vy.length || this.isReadyForSubMesh(NN, NN.vy[0], nN)))
      }
      _isReadyForSubMesh(NN) {
        const nN = NN.materialDefines;
        return !(this.checkReadyOnEveryCall || !NN.effect || !nN || nN._renderId !== this.UW().getRenderId())
      }
      bindOnlyWorldMatrix(NN) {
        this._activeEffect.setMatrix("world", NN)
      }
      bindOnlyNormalMatrix(NN) {
        this._activeEffect.setMatrix("normalMatrix", NN)
      }
      bind(NN, nN) {
        nN && this.bindForSubMesh(NN, nN, nN.vy[0])
      }
      _afterBind(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(NN, nN, eN), this.UW()._cachedEffect = nN, eN ? eN._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return eN._drawWrapper._forceRebindOnNextCall || NN.isCachedMaterialInvalid(this, nN, tN)
      }
      dispose(NN, nN, eN) {
        this._activeEffect = void 0, super.dispose(NN, nN, eN)
      }
    }
  },
  45135: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => ON
    });
    const tN = new WeakMap;

    function ON(NN) {
      const nN = NN.getVertexBuffers();
      if (!nN) return null;
      let eN = tN.get(NN);
      if (eN) {
        let NN = !1;
        for (const tN in nN)
          if (!eN.has(tN)) {
            NN = !0;
            break
          } if (!NN) return eN
      } else eN = new Map, tN.set(NN, eN);
      for (const tN in nN) {
        const NN = nN[tN];
        if (NN) {
          const nN = NN.byteOffset,
            ON = NN.byteStride,
            VN = NN.type,
            uN = NN.normalized;
          eN.set(tN, {
            offset: nN,
            stride: ON,
            type: VN,
            normalized: uN
          })
        }
      }
      return eN
    }

    function VN(NN, nN) {
      nN.forEach(((nN, eN) => {
        const tN = `vp_${eN}_info`;
        NN.setFloat4(tN, nN.offset, nN.stride, nN.type, nN.normalized ? 1 : 0)
      }))
    }
  },
  45093: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      d: () => HN
    });
    var tN = eN(44781),
      ON = eN(41256),
      VN = eN(44785);
    let uN = (() => {
      var NN;
      let nN, eN, ON = [];
      return NN = class {
        static extractMinAndMaxIndexed(NN, nN, eN, tN, ON, VN) {
          for (let uN = eN; uN < eN + tN; uN++) {
            const eN = 3 * nN[uN],
              tN = NN[eN],
              KN = NN[eN + 1],
              HN = NN[eN + 2];
            ON.minimizeInPlaceFromFloats(tN, KN, HN), VN.maximizeInPlaceFromFloats(tN, KN, HN)
          }
        }
        static extractMinAndMax(NN, nN, eN, tN, ON, VN) {
          for (let uN = nN, KN = nN * tN; uN < nN + eN; uN++, KN += tN) {
            const nN = NN[KN],
              eN = NN[KN + 1],
              tN = NN[KN + 2];
            ON.minimizeInPlaceFromFloats(nN, eN, tN), VN.maximizeInPlaceFromFloats(nN, eN, tN)
          }
        }
      }, (() => {
        const uN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [VN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], eN = [VN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tN.i)(NN, null, nN, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: NN => "extractMinAndMaxIndexed" in NN,
            get: NN => NN.extractMinAndMaxIndexed
          },
          metadata: uN
        }, null, ON), (0, tN.i)(NN, null, eN, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: NN => "extractMinAndMax" in NN,
            get: NN => NN.extractMinAndMax
          },
          metadata: uN
        }, null, ON), uN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uN
        }), (0, tN.m)(NN, ON)
      })(), NN
    })();

    function KN(NN, nN, eN, tN) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const KN = new ON.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        HN = new ON.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return uN.extractMinAndMaxIndexed(NN, nN, eN, tN, KN, HN), VN && (KN.x -= KN.x * VN.x + VN.y, KN.y -= KN.y * VN.x + VN.y, KN.z -= KN.z * VN.x + VN.y, HN.x += HN.x * VN.x + VN.y, HN.y += HN.y * VN.x + VN.y, HN.z += HN.z * VN.x + VN.y), {
        minimum: KN,
        maximum: HN
      }
    }

    function HN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        VN = arguments.length > 4 ? arguments[4] : void 0;
      const KN = new ON.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        HN = new ON.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return VN || (VN = 3), uN.extractMinAndMax(NN, nN, eN, VN, KN, HN), tN && (KN.x -= KN.x * tN.x + tN.y, KN.y -= KN.y * tN.x + tN.y, KN.z -= KN.z * tN.x + tN.y, HN.x += HN.x * tN.x + tN.y, HN.y += HN.y * tN.x + tN.y, HN.z += HN.z * tN.x + tN.y), {
        minimum: KN,
        maximum: HN
      }
    }
  },
  45069: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN
    });
    var tN, ON = eN(44917),
      VN = eN(45078),
      uN = eN(45083),
      KN = eN(45093),
      HN = eN(45098),
      FN = eN(44658);
    class fN {
      get materialDefines() {
        const NN = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof NN ? null : NN
      }
      set materialDefines(NN) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = NN
      }
      _getDrawWrapper(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        NN = NN ?? this._engine.currentRenderPassId;
        let eN = this._drawWrappers[NN];
        return !eN && nN && (this._drawWrappers[NN] = eN = new HN.c(this._mesh.UW().zB())), eN
      }
      _removeDrawWrapper(NN) {
        let nN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[NN]?.dispose(nN), this._drawWrappers[NN] = void 0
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
      _setMainDrawWrapperOverride(NN) {
        this._mainDrawWrapperOverride = NN
      }
      setEffect(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ON = this._drawWrapper;
        ON.setEffect(NN, nN, tN), void 0 !== eN && (ON.materialContext = eN), NN || (ON.defines = null, ON.materialContext = void 0)
      }
      resetDrawCache(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== NN) return void this._removeDrawWrapper(NN, !0, nN);
          for (const NN of this._drawWrappers) NN?.dispose(nN)
        }
        this._drawWrappers = []
      }
      static AddToMesh(NN, nN, eN, tN, ON, VN, uN) {
        return new fN(NN, nN, eN, tN, ON, VN, uN, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(NN, nN, eN, tN, ON, VN, uN) {
        let KN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          HN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = NN, this.verticesStart = nN, this.verticesCount = eN, this.indexStart = tN, this.indexCount = ON, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = VN, this._renderingMesh = uN || VN, HN && VN.vy.push(this), this._engine = this._mesh.UW().zB(), this.resetDrawCache(), this._trianglePlanes = [], this._id = VN.vy.length - 1, KN && (this.refreshBoundingInfo(), VN.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      L_() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.L_() : this._boundingInfo
      }
      setBoundingInfo(NN) {
        return this._boundingInfo = NN, this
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
        const NN = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return NN || this._renderingMesh
      }
      ej() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const nN = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!nN) return NN && this._mesh.UW()._hasDefaultMaterial ? this._mesh.UW().defaultMaterial : null;
        if (this._isMultiMaterial(nN)) {
          const NN = nN.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== NN && (this._currentMaterial = NN, this.resetDrawCache()), NN
        }
        return nN
      }
      _isMultiMaterial(NN) {
        return void 0 !== NN.getSubMaterial
      }
      refreshBoundingInfo() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (NN || (NN = this._renderingMesh.getVerticesData(ON.i.PositionKind)), !NN) return this._boundingInfo = this._mesh.L_(), this;
        const nN = this._renderingMesh.WuN();
        let eN;
        if (0 === this.indexStart && this.indexCount === nN.length) {
          const NN = this._renderingMesh.L_();
          eN = {
            minimum: NN.minimum.clone(),
            maximum: NN.maximum.clone()
          }
        } else eN = (0, KN.c)(NN, nN, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(eN.minimum, eN.maximum) : this._boundingInfo = new uN.c(eN.minimum, eN.maximum), this
      }
      _checkCollision(NN) {
        return this.L_()._checkCollision(NN)
      }
      updateBoundingInfo(NN) {
        let nN = this.L_();
        return nN || (this.refreshBoundingInfo(), nN = this.L_()), nN && nN.update(NN), this
      }
      isInFrustum(NN) {
        const nN = this.L_();
        return !!nN && nN.isInFrustum(NN, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(NN) {
        const nN = this.L_();
        return !!nN && nN.isCompletelyInFrustum(NN)
      }
      render(NN) {
        return this._renderingMesh.render(this, NN, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(NN, nN) {
        if (!this._linesIndexBuffer) {
          const eN = 6 * Math.floor(this.indexCount / 3),
            tN = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(eN) : new Uint16Array(eN);
          let ON = 0;
          if (0 === NN.length)
            for (let NN = this.indexStart; NN < this.indexStart + this.indexCount; NN += 3) tN[ON++] = NN, tN[ON++] = NN + 1, tN[ON++] = NN + 1, tN[ON++] = NN + 2, tN[ON++] = NN + 2, tN[ON++] = NN;
          else
            for (let nN = this.indexStart; nN < this.indexStart + this.indexCount; nN += 3) tN[ON++] = NN[nN], tN[ON++] = NN[nN + 1], tN[ON++] = NN[nN + 1], tN[ON++] = NN[nN + 2], tN[ON++] = NN[nN + 2], tN[ON++] = NN[nN];
          this._linesIndexBuffer = nN.createIndexBuffer(tN), this._linesIndexCount = tN.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(NN) {
        const nN = this.L_();
        return !!nN && NN.intersectsBox(nN.boundingBox)
      }
      intersects(NN, nN, eN, tN, ON) {
        const VN = this.ej();
        if (!VN) return null;
        let uN = 3,
          KN = !1;
        switch (VN.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            uN = 1, KN = !0
        }
        return 4 === VN.fillMode ? eN.length ? this._intersectLines(NN, nN, eN, this._mesh.intersectionThreshold, tN) : this._intersectUnIndexedLines(NN, nN, eN, this._mesh.intersectionThreshold, tN) : !eN.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(NN, nN, eN, tN, ON) : this._intersectTriangles(NN, nN, eN, uN, KN, tN, ON)
      }
      _intersectLines(NN, nN, eN, tN, ON) {
        let uN = null;
        for (let KN = this.indexStart; KN < this.indexStart + this.indexCount; KN += 2) {
          const HN = nN[eN[KN]],
            FN = nN[eN[KN + 1]],
            fN = NN.intersectionSegment(HN, FN, tN);
          if (!(fN < 0) && ((ON || !uN || fN < uN.fL) && (uN = new VN.c(null, null, fN), uN.faceId = KN / 2, ON))) break
        }
        return uN
      }
      _intersectUnIndexedLines(NN, nN, eN, tN, ON) {
        let uN = null;
        for (let KN = this.verticesStart; KN < this.verticesStart + this.verticesCount; KN += 2) {
          const eN = nN[KN],
            HN = nN[KN + 1],
            FN = NN.intersectionSegment(eN, HN, tN);
          if (!(FN < 0) && ((ON || !uN || FN < uN.fL) && (uN = new VN.c(null, null, FN), uN.faceId = KN / 2, ON))) break
        }
        return uN
      }
      _intersectTriangles(NN, nN, eN, tN, ON, VN, uN) {
        let KN = null,
          HN = -1;
        for (let FN = this.indexStart; FN < this.indexStart + this.indexCount - (3 - tN); FN += tN) {
          HN++;
          const tN = eN[FN],
            fN = eN[FN + 1],
            rN = eN[FN + 2];
          if (ON && 4294967295 === rN) {
            FN += 2;
            continue
          }
          const dN = nN[tN],
            LN = nN[fN],
            BN = nN[rN];
          if (!dN || !LN || !BN) continue;
          if (uN && !uN(dN, LN, BN, NN, tN, fN, rN)) continue;
          const jN = NN.intersectsTriangle(dN, LN, BN);
          if (jN) {
            if (jN.fL < 0) continue;
            if ((VN || !KN || jN.fL < KN.fL) && (KN = jN, KN.faceId = HN, VN)) break
          }
        }
        return KN
      }
      _intersectUnIndexedTriangles(NN, nN, eN, tN, ON) {
        let VN = null;
        for (let uN = this.verticesStart; uN < this.verticesStart + this.verticesCount; uN += 3) {
          const eN = nN[uN],
            KN = nN[uN + 1],
            HN = nN[uN + 2];
          if (ON && !ON(eN, KN, HN, NN, -1, -1, -1)) continue;
          const FN = NN.intersectsTriangle(eN, KN, HN);
          if (FN) {
            if (FN.fL < 0) continue;
            if ((tN || !VN || FN.fL < VN.fL) && (VN = FN, VN.faceId = uN / 3, tN)) break
          }
        }
        return VN
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(NN, nN) {
        const eN = new fN(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, NN, nN, !1);
        if (!this.IsGlobal) {
          const NN = this.L_();
          if (!NN) return eN;
          eN._boundingInfo = new uN.c(NN.minimum, NN.maximum)
        }
        return eN
      }
      dispose() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.UW().zB()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const nN = this._mesh.vy.indexOf(this);
        this._mesh.vy.splice(nN, 1), this.resetDrawCache(void 0, NN)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(NN, nN, eN, tN, ON) {
        let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = Number.MAX_VALUE,
          KN = -Number.MAX_VALUE;
        const HN = (ON || tN).WuN();
        for (let FN = nN; FN < nN + eN; FN++) {
          const NN = HN[FN];
          NN < uN && (uN = NN), NN > KN && (KN = NN)
        }
        return new fN(NN, uN, KN - uN + 1, nN, eN, tN, ON, VN)
      }
    }(tN = fN.prototype).projectToRef ?? (tN.projectToRef = (0, FN.i)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);