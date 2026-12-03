export const id = 324;
export const ids = [324];
export const modules = {
  43944: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    class WI {
      constructor(II, RI, sI) {
        this.bu = II, this.bv = RI, this.distance = sI, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43954: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(40251),
      QI = sI(40244),
      TI = sI(40249);
    class eI {
      constructor(II, RI, sI) {
        this.vectors = (0, WI.c)(8, QI.n.Zero), this.center = QI.n.Zero(), this.centerWorld = QI.n.Zero(), this.extendSize = QI.n.Zero(), this.extendSizeWorld = QI.n.Zero(), this.directions = (0, WI.c)(3, QI.n.Zero), this.vectorsWorld = (0, WI.c)(8, QI.n.Zero), this.minimumWorld = QI.n.Zero(), this.maximumWorld = QI.n.Zero(), this.minimum = QI.n.Zero(), this.maximum = QI.n.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(II, RI, sI)
      }
      reConstruct(II, RI, sI) {
        const WI = II.x,
          TI = II.y,
          eI = II.z,
          gI = RI.x,
          MI = RI.y,
          OI = RI.z,
          lI = this.vectors;
        this.minimum.GsI(WI, TI, eI), this.maximum.GsI(gI, MI, OI), lI[0].GsI(WI, TI, eI), lI[1].GsI(gI, MI, OI), lI[2].GsI(gI, TI, eI), lI[3].GsI(WI, MI, eI), lI[4].GsI(WI, TI, OI), lI[5].GsI(gI, MI, eI), lI[6].GsI(WI, MI, OI), lI[7].GsI(gI, TI, OI), RI.addToRef(II, this.center).scaleInPlace(.5), RI.subtractToRef(II, this.extendSize).scaleInPlace(.5), this._worldMatrix = sI || QI.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(II) {
        const RI = eI._TmpVector3,
          sI = this.maximum.subtractToRef(this.minimum, RI[0]),
          WI = sI.length();
        sI.normalizeFromLength(WI);
        const QI = WI * II,
          TI = sI.scaleInPlace(.5 * QI),
          gI = this.center.subtractToRef(TI, RI[1]),
          MI = this.center.addToRef(TI, RI[2]);
        return this.reConstruct(gI, MI, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(II) {
        const RI = this.minimumWorld,
          sI = this.maximumWorld,
          WI = this.directions,
          TI = this.vectorsWorld,
          eI = this.vectors;
        if (II.isIdentity()) {
          RI.VV(this.minimum), sI.VV(this.maximum);
          for (let II = 0; II < 8; ++II) TI[II].VV(eI[II]);
          this.extendSizeWorld.VV(this.extendSize), this.centerWorld.VV(this.center)
        } else {
          RI.qsI(Number.MAX_VALUE), sI.qsI(-Number.MAX_VALUE);
          for (let WI = 0; WI < 8; ++WI) {
            const gI = TI[WI];
            QI.n.TransformCoordinatesToRef(eI[WI], II, gI), RI.minimizeInPlace(gI), sI.maximizeInPlace(gI)
          }
          sI.subtractToRef(RI, this.extendSizeWorld).scaleInPlace(.5), sI.addToRef(RI, this.centerWorld).scaleInPlace(.5)
        }
        QI.n.FromArrayToRef(II.m, 0, WI[0]), QI.n.FromArrayToRef(II.m, 4, WI[1]), QI.n.FromArrayToRef(II.m, 8, WI[2]), this._worldMatrix = II
      }
      isInFrustum(II) {
        return eI.IsInFrustum(this.vectorsWorld, II)
      }
      isCompletelyInFrustum(II) {
        return eI.IsCompletelyInFrustum(this.vectorsWorld, II)
      }
      intersectsPoint(II) {
        const RI = this.minimumWorld,
          sI = this.maximumWorld,
          WI = RI.x,
          QI = RI.y,
          eI = RI.z,
          gI = sI.x,
          MI = sI.y,
          OI = sI.z,
          lI = II.x,
          AI = II.y,
          cI = II.z,
          zI = -TI.c;
        return !(gI - lI < zI || zI > lI - WI) && (!(MI - AI < zI || zI > AI - QI) && !(OI - cI < zI || zI > cI - eI))
      }
      intersectsSphere(II) {
        return eI.IntersectsSphere(this.minimumWorld, this.maximumWorld, II.centerWorld, II.radiusWorld)
      }
      intersectsMinMax(II, RI) {
        const sI = this.minimumWorld,
          WI = this.maximumWorld,
          QI = sI.x,
          TI = sI.y,
          eI = sI.z,
          gI = WI.x,
          MI = WI.y,
          OI = WI.z,
          lI = II.x,
          AI = II.y,
          cI = II.z,
          zI = RI.x,
          JI = RI.y,
          qI = RI.z;
        return !(gI < lI || QI > zI) && (!(MI < AI || TI > JI) && !(OI < cI || eI > qI))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(II, RI) {
        return II.intersectsMinMax(RI.minimumWorld, RI.maximumWorld)
      }
      static IntersectsSphere(II, RI, sI, WI) {
        const TI = eI._TmpVector3[0];
        QI.n.ClampToRef(sI, II, RI, TI);
        return QI.n.DistanceSquared(sI, TI) <= WI * WI
      }
      static IsCompletelyInFrustum(II, RI) {
        for (let sI = 0; sI < 6; ++sI) {
          const WI = RI[sI];
          for (let RI = 0; RI < 8; ++RI)
            if (WI.dotCoordinate(II[RI]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(II, RI) {
        for (let sI = 0; sI < 6; ++sI) {
          let WI = !0;
          const QI = RI[sI];
          for (let RI = 0; RI < 8; ++RI)
            if (QI.dotCoordinate(II[RI]) >= 0) {
              WI = !1;
              break
            } if (WI) return !1
        }
        return !0
      }
    }
    eI._TmpVector3 = (0, WI.c)(3, QI.n.Zero)
  },
  43951: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI
    });
    var WI = sI(40251),
      QI = sI(40244),
      TI = sI(43954);
    class eI {
      constructor(II, RI, sI) {
        this.center = QI.n.Zero(), this.centerWorld = QI.n.Zero(), this.minimum = QI.n.Zero(), this.maximum = QI.n.Zero(), this.reConstruct(II, RI, sI)
      }
      reConstruct(II, RI, sI) {
        this.minimum.VV(II), this.maximum.VV(RI);
        const WI = QI.n.Distance(II, RI);
        RI.addToRef(II, this.center).scaleInPlace(.5), this.radius = .5 * WI, this._update(sI || QI.c.IdentityReadOnly)
      }
      scale(II) {
        const RI = eI._TmpVector3,
          sI = this.maximum.subtractToRef(this.minimum, RI[0]),
          WI = sI.length();
        sI.normalizeFromLength(WI);
        const QI = WI * II,
          TI = sI.scaleInPlace(.5 * QI),
          gI = this.center.subtractToRef(TI, RI[1]),
          MI = this.center.addToRef(TI, RI[2]);
        return this.reConstruct(gI, MI, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(II) {
        if (II.isIdentity()) this.centerWorld.VV(this.center), this.radiusWorld = this.radius;
        else {
          QI.n.TransformCoordinatesToRef(this.center, II, this.centerWorld);
          const RI = eI._TmpVector3[0];
          QI.n.TransformNormalFromFloatsToRef(1, 1, 1, II, RI), this.radiusWorld = Math.max(Math.abs(RI.x), Math.abs(RI.y), Math.abs(RI.z)) * this.radius
        }
      }
      isInFrustum(II) {
        const RI = this.centerWorld,
          sI = this.radiusWorld;
        for (let WI = 0; WI < 6; WI++)
          if (II[WI].dotCoordinate(RI) <= -sI) return !1;
        return !0
      }
      isCenterInFrustum(II) {
        const RI = this.centerWorld;
        for (let sI = 0; sI < 6; sI++)
          if (II[sI].dotCoordinate(RI) < 0) return !1;
        return !0
      }
      intersectsPoint(II) {
        const RI = QI.n.DistanceSquared(this.centerWorld, II);
        return !(this.radiusWorld * this.radiusWorld < RI)
      }
      static Intersects(II, RI) {
        const sI = QI.n.DistanceSquared(II.centerWorld, RI.centerWorld),
          WI = II.radiusWorld + RI.radiusWorld;
        return !(WI * WI < sI)
      }
      static CreateFromCenterAndRadius(II, RI, sI) {
        this._TmpVector3[0].VV(II), this._TmpVector3[1].GsI(0, 0, RI), this._TmpVector3[2].VV(II), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].MOI(this._TmpVector3[1]);
        const WI = new eI(this._TmpVector3[0], this._TmpVector3[2]);
        return WI._worldMatrix = sI || QI.c.Identity(), WI
      }
    }
    eI._TmpVector3 = (0, WI.c)(3, QI.n.Zero);
    const gI = {
        min: 0,
        max: 0
      },
      MI = {
        min: 0,
        max: 0
      },
      OI = (II, RI, sI) => {
        const WI = QI.n.Dot(RI.centerWorld, II),
          TI = Math.abs(QI.n.Dot(RI.directions[0], II)) * RI.extendSize.x + Math.abs(QI.n.Dot(RI.directions[1], II)) * RI.extendSize.y + Math.abs(QI.n.Dot(RI.directions[2], II)) * RI.extendSize.z;
        sI.min = WI - TI, sI.max = WI + TI
      },
      lI = (II, RI, sI) => (OI(II, RI, gI), OI(II, sI, MI), !(gI.min > MI.max || MI.min > gI.max));
    class AI {
      constructor(II, RI, sI) {
        this._isLocked = !1, this.boundingBox = new TI.d(II, RI, sI), this.zOI = new eI(II, RI, sI)
      }
      reConstruct(II, RI, sI) {
        this.boundingBox.reConstruct(II, RI, sI), this.zOI.reConstruct(II, RI, sI)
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
      set isLocked(II) {
        this._isLocked = II
      }
      update(II) {
        this._isLocked || (this.boundingBox._update(II), this.zOI._update(II))
      }
      centerOn(II, RI) {
        const sI = AI._TmpVector3[0].VV(II).MOI(RI),
          WI = AI._TmpVector3[1].VV(II).addInPlace(RI);
        return this.boundingBox.reConstruct(sI, WI, this.boundingBox.getWorldMatrix()), this.zOI.reConstruct(sI, WI, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(II) {
        const RI = QI.n.Minimize(this.minimum, II),
          sI = QI.n.Maximize(this.maximum, II);
        return this.reConstruct(RI, sI, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(II) {
        const RI = QI.i.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(RI);
        const sI = QI.i.VJ[0];
        return QI.n.TransformCoordinatesToRef(II.boundingBox.minimumWorld, RI, sI), this.encapsulate(sI), QI.n.TransformCoordinatesToRef(II.boundingBox.maximumWorld, RI, sI), this.encapsulate(sI), this
      }
      scale(II) {
        return this.boundingBox.scale(II), this.zOI.scale(II), this
      }
      isInFrustum(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === RI || 3 === RI) && this.zOI.isCenterInFrustum(II)) return !0;
        if (!this.zOI.isInFrustum(II)) return !1;
        return !(1 !== RI && 3 !== RI) || this.boundingBox.isInFrustum(II)
      }
      get diagonalLength() {
        const II = this.boundingBox;
        return II.maximumWorld.subtractToRef(II.minimumWorld, AI._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(II) {
        return this.boundingBox.isCompletelyInFrustum(II)
      }
      _checkCollision(II) {
        return II._canDoCollision(this.zOI.centerWorld, this.zOI.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(II) {
        return !!this.zOI.centerWorld && (!!this.zOI.intersectsPoint(II) && !!this.boundingBox.intersectsPoint(II))
      }
      intersects(II, RI) {
        if (!eI.Intersects(this.zOI, II.zOI)) return !1;
        if (!TI.d.Intersects(this.boundingBox, II.boundingBox)) return !1;
        if (!RI) return !0;
        const sI = this.boundingBox,
          WI = II.boundingBox;
        return !!lI(sI.directions[0], sI, WI) && (!!lI(sI.directions[1], sI, WI) && (!!lI(sI.directions[2], sI, WI) && (!!lI(WI.directions[0], sI, WI) && (!!lI(WI.directions[1], sI, WI) && (!!lI(WI.directions[2], sI, WI) && (!!lI(QI.n.Cross(sI.directions[0], WI.directions[0]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[0], WI.directions[1]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[0], WI.directions[2]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[1], WI.directions[0]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[1], WI.directions[1]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[1], WI.directions[2]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[2], WI.directions[0]), sI, WI) && (!!lI(QI.n.Cross(sI.directions[2], WI.directions[1]), sI, WI) && !!lI(QI.n.Cross(sI.directions[2], WI.directions[2]), sI, WI))))))))))))))
      }
    }
    AI._TmpVector3 = (0, WI.c)(2, QI.n.Zero)
  },
  43982: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      h: () => MI,
      j: () => gI,
      m: () => eI
    });
    var WI = sI(43785),
      QI = sI(40244);

    function TI(II) {
      -1 === II.indexOf("vClipPlane") && II.push("vClipPlane"), -1 === II.indexOf("vClipPlane2") && II.push("vClipPlane2"), -1 === II.indexOf("vClipPlane3") && II.push("vClipPlane3"), -1 === II.indexOf("vClipPlane4") && II.push("vClipPlane4"), -1 === II.indexOf("vClipPlane5") && II.push("vClipPlane5"), -1 === II.indexOf("vClipPlane6") && II.push("vClipPlane6")
    }

    function eI(II, RI, sI) {
      const WI = !!(II.clipPlane ?? RI.clipPlane),
        QI = !!(II.clipPlane2 ?? RI.clipPlane2),
        TI = !!(II.clipPlane3 ?? RI.clipPlane3),
        eI = !!(II.clipPlane4 ?? RI.clipPlane4),
        gI = !!(II.clipPlane5 ?? RI.clipPlane5),
        MI = !!(II.clipPlane6 ?? RI.clipPlane6);
      WI && sI.push("#define CLIPPLANE"), QI && sI.push("#define CLIPPLANE2"), TI && sI.push("#define CLIPPLANE3"), eI && sI.push("#define CLIPPLANE4"), gI && sI.push("#define CLIPPLANE5"), MI && sI.push("#define CLIPPLANE6")
    }

    function gI(II, RI, sI) {
      let WI = !1;
      const QI = !!(II.clipPlane ?? RI.clipPlane),
        TI = !!(II.clipPlane2 ?? RI.clipPlane2),
        eI = !!(II.clipPlane3 ?? RI.clipPlane3),
        gI = !!(II.clipPlane4 ?? RI.clipPlane4),
        MI = !!(II.clipPlane5 ?? RI.clipPlane5),
        OI = !!(II.clipPlane6 ?? RI.clipPlane6);
      return sI.CLIPPLANE !== QI && (sI.CLIPPLANE = QI, WI = !0), sI.CLIPPLANE2 !== TI && (sI.CLIPPLANE2 = TI, WI = !0), sI.CLIPPLANE3 !== eI && (sI.CLIPPLANE3 = eI, WI = !0), sI.CLIPPLANE4 !== gI && (sI.CLIPPLANE4 = gI, WI = !0), sI.CLIPPLANE5 !== MI && (sI.CLIPPLANE5 = MI, WI = !0), sI.CLIPPLANE6 !== OI && (sI.CLIPPLANE6 = OI, WI = !0), WI
    }

    function MI(II, RI, sI) {
      let WI = RI.clipPlane ?? sI.clipPlane;
      OI(II, "vClipPlane", WI), WI = RI.clipPlane2 ?? sI.clipPlane2, OI(II, "vClipPlane2", WI), WI = RI.clipPlane3 ?? sI.clipPlane3, OI(II, "vClipPlane3", WI), WI = RI.clipPlane4 ?? sI.clipPlane4, OI(II, "vClipPlane4", WI), WI = RI.clipPlane5 ?? sI.clipPlane5, OI(II, "vClipPlane5", WI), WI = RI.clipPlane6 ?? sI.clipPlane6, OI(II, "vClipPlane6", WI)
    }

    function OI(II, RI, sI) {
      if (sI) {
        const TI = WI.d.rU()?.floatingOriginOffset || QI.n.ZeroReadOnly;
        II.setFloat4(RI, sI.normal.x, sI.normal.y, sI.normal.z, sI.d + QI.n.Dot(sI.normal, TI))
      }
    }
  },
  44e3: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(II, RI) {
        this._defines[II] || (II < this._currentRank && (this._currentRank = II), II > this._maxRank && (this._maxRank = II), this._defines[II] = new Array), this._defines[II].push(RI)
      }
      addCPUSkinningFallback(II, RI) {
        this._mesh = RI, II < this._currentRank && (this._currentRank = II), II > this._maxRank && (this._maxRank = II)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(II, RI) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, II = II.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), RI._bonesComputationForcedToCPU = !0;
          const sI = this._mesh.rU();
          for (let II = 0; II < sI.meshes.length; II++) {
            const WI = sI.meshes[II];
            if (WI.material) {
              if (WI.computeBonesUsingShaders && 0 !== WI.numBoneInfluencers)
                if (WI.material.getEffect() === RI) WI.computeBonesUsingShaders = !1;
                else if (WI.HZ)
                for (const II of WI.HZ) {
                  if (II.effect === RI) {
                    WI.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && WI.computeBonesUsingShaders && WI.numBoneInfluencers > 0 && (WI.computeBonesUsingShaders = !1)
          }
        } else {
          const RI = this._defines[this._currentRank];
          if (RI)
            for (let sI = 0; sI < RI.length; sI++) II = II.replace("#define " + RI[sI], "");
          this._currentRank++
        }
        return II
      }
    }
  },
  43932: (II, RI, sI) => {
    sI.d(RI, {
      d: () => EI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(43721),
      eI = sI(40266),
      gI = sI(40261),
      MI = sI(43939),
      OI = sI(43763),
      lI = sI(41907),
      AI = sI(40938),
      cI = sI(43965),
      zI = sI(43645);
    let JI = (() => {
      var II;
      let RI, sI, TI, eI, gI, MI, OI, lI, AI, cI, JI, qI, XI = [];
      return II = class {
        constructor() {
          this._func = (0, WI.l)(this, XI), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(II) {
          this._func = II
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(II) {
          this._backFunc = II
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(II) {
          this._funcRef = II
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(II) {
          this._funcMask = II
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(II) {
          this._opStencilFail = II
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(II) {
          this._opDepthFail = II
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(II) {
          this._opStencilDepthPass = II
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(II) {
          this._backOpStencilFail = II
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(II) {
          this._backOpDepthFail = II
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(II) {
          this._backOpStencilDepthPass = II
        }
        get mask() {
          return this._mask
        }
        set mask(II) {
          this._mask = II
        }
        get enabled() {
          return this._enabled
        }
        set enabled(II) {
          this._enabled = II
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(II) {
          zI.c.Clone((() => II), this)
        }
        serialize() {
          return zI.c.Serialize(this)
        }
        parse(II, RI, sI) {
          zI.c.Parse((() => this), II, RI, sI)
        }
      }, (() => {
        const zI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], eI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], JI = [(0, QI.D)()], qI = [(0, QI.D)()], (0, WI.k)(II, null, RI, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: II => "func" in II,
            get: II => II.func
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, sI, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: II => "backFunc" in II,
            get: II => II.backFunc
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, TI, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: II => "funcRef" in II,
            get: II => II.funcRef
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, eI, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: II => "funcMask" in II,
            get: II => II.funcMask
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, gI, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: II => "opStencilFail" in II,
            get: II => II.opStencilFail
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, MI, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: II => "opDepthFail" in II,
            get: II => II.opDepthFail
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, OI, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: II => "opStencilDepthPass" in II,
            get: II => II.opStencilDepthPass
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, lI, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: II => "backOpStencilFail" in II,
            get: II => II.backOpStencilFail
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, AI, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: II => "backOpDepthFail" in II,
            get: II => II.backOpDepthFail
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, cI, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: II => "backOpStencilDepthPass" in II,
            get: II => II.backOpStencilDepthPass
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, JI, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: II => "mask" in II,
            get: II => II.mask
          },
          metadata: zI
        }, null, XI), (0, WI.k)(II, null, qI, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: II => "enabled" in II,
            get: II => II.enabled
          },
          metadata: zI
        }, null, XI), zI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zI
        })
      })(), II
    })();
    var qI = sI(43974),
      XI = sI(43544),
      wI = sI(43516);
    let EI = (() => {
      var II;
      let RI, sI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI = [],
        uI = [],
        NI = [],
        aI = [],
        oI = [],
        PI = [],
        yI = [],
        hI = [],
        IR = [],
        RR = [],
        sR = [],
        WR = [],
        QR = [],
        TR = [],
        eR = [],
        gR = [],
        MR = [],
        OR = [],
        lR = [],
        AR = [],
        cR = [],
        zR = [],
        JR = [],
        qR = [],
        XR = [],
        wR = [],
        ER = [],
        kR = [],
        bR = [],
        xR = [],
        SR = [],
        HR = [],
        pR = [],
        vR = [],
        KR = [],
        rR = [],
        dR = [],
        jR = [],
        nR = [],
        ZR = [],
        LR = [],
        CR = [],
        FR = [],
        iR = [],
        mR = [],
        VR = [],
        DR = [],
        BR = [],
        tR = [],
        fR = [],
        YR = [];
      return II = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(RI) {
          this._useVertexPulling !== RI && (this._useVertexPulling = RI, this.ZQI(II.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(II) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(RI) {
          if (this._alpha === RI) return;
          const sI = this._alpha;
          this._alpha = RI, 1 !== sI && 1 !== RI || this.ZQI(II.MiscDirtyFlag + II.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(RI) {
          this._backFaceCulling !== RI && (this._backFaceCulling = RI, this.ZQI(II.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(RI) {
          const sI = Math.max(0, Math.min(0 | RI, 4));
          this._textureRepetitionMode !== sI && (this._textureRepetitionMode = sI, this.ZQI(II.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(RI) {
          this._cullBackFaces !== RI && (this._cullBackFaces = RI, this.ZQI(II.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(II) {
          this._blockDirtyMechanism !== II && (this._blockDirtyMechanism = II, II || this.markDirty())
        }
        atomicMaterialsUpdate(II) {
          this.blockDirtyMechanism = !0;
          try {
            II(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(II) {
          this._onDisposeObserver && this.aU.remove(this._onDisposeObserver), this._onDisposeObserver = this.aU.add(II)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new eI.d), this._onBindObservable
        }
        set onBind(II) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(II)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new eI.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new eI.d), this._onEffectCreatedObservable
        }
        set alphaMode(II) {
          this._alphaMode[0] = II
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[sI] !== RI && (this._alphaMode[sI] = RI, this.ZQI(II.TextureDirtyFlag))
        }
        set needDepthPrePass(II) {
          this._needDepthPrePass !== II && (this._needDepthPrePass = II, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(RI) {
          this._fogEnabled !== RI && (this._fogEnabled = RI, this.ZQI(II.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case II.WireFrameFillMode:
            case II.LineListDrawMode:
            case II.LineLoopDrawMode:
            case II.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(RI) {
          this.fillMode = RI ? II.WireFrameFillMode : II.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case II.PointFillMode:
            case II.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(RI) {
          this.fillMode = RI ? II.PointFillMode : II.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(RI) {
          this._fillMode !== RI && (this._fillMode = RI, this.ZQI(II.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(II) {
          const RI = this.rU().iJ().getCaps().fragmentDepthSupported;
          II && !RI && lI.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = II && RI, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(II) {
          this._isVertexOutputInvariant !== II && (this._isVertexOutputInvariant = II, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(II) {
          this._drawWrapper = II
        }
        constructor(RI, sI, QI) {
          let MI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, WI.l)(this, GI), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, WI.l)(this, uI, void 0), this.uniqueId = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, void 0)), this._loadedUniqueId = (0, WI.l)(this, oI), this.name = (0, WI.l)(this, PI, void 0), this.metadata = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, null)), this._internalMetadata = (0, WI.l)(this, IR), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, WI.l)(this, RR, !1), this.checkReadyOnlyOnce = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, !1)), this.state = ((0, WI.l)(this, QR), (0, WI.l)(this, TR, "")), this._alpha = ((0, WI.l)(this, eR), (0, WI.l)(this, gR, 1)), this.inspectableCustomProperties = (0, WI.l)(this, MR), this._backFaceCulling = (0, WI.l)(this, OR, !0), this._textureRepetitionMode = ((0, WI.l)(this, lR), (0, WI.l)(this, AR, 0)), this.textureRepetitionHexTilingParams = ((0, WI.l)(this, cR), (0, WI.l)(this, zR, [1, .6, 7, .5])), this._cullBackFaces = ((0, WI.l)(this, JR), (0, WI.l)(this, qR, !0)), this._blockDirtyMechanism = ((0, WI.l)(this, XR), !1), this.sideOrientation = (0, WI.l)(this, wR, null), this.onCompiled = ((0, WI.l)(this, ER), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.aU = new eI.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, WI.l)(this, kR, [2]), this._needDepthPrePass = ((0, WI.l)(this, bR), (0, WI.l)(this, xR, !1)), this.disableDepthWrite = ((0, WI.l)(this, SR), (0, WI.l)(this, HR, !1)), this.disableColorWrite = ((0, WI.l)(this, pR), (0, WI.l)(this, vR, !1)), this.forceDepthWrite = ((0, WI.l)(this, KR), (0, WI.l)(this, rR, !1)), this.depthFunction = ((0, WI.l)(this, dR), (0, WI.l)(this, jR, 0)), this.separateCullingPass = ((0, WI.l)(this, nR), (0, WI.l)(this, ZR, !1)), this._fogEnabled = ((0, WI.l)(this, LR), (0, WI.l)(this, CR, !0)), this.pointSize = ((0, WI.l)(this, FR), (0, WI.l)(this, iR, 1)), this.zOffset = ((0, WI.l)(this, mR), (0, WI.l)(this, VR, 0)), this.zOffsetUnits = ((0, WI.l)(this, DR), (0, WI.l)(this, BR, 0)), this.clipPlane = (0, WI.l)(this, tR), this.stencil = new JI, this._isVertexOutputInvariant = (0, WI.l)(this, fR, II.ForceVertexOutputInvariant), this._materialContext = (0, WI.l)(this, YR), this._useUBO = !1, this._fillMode = II.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = RI;
          const lI = sI || gI.e.LastCreatedScene;
          lI && (this._scene = lI, this._dirtyCallbacks = {}, this._forceGLSL = MI, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = RI || TI.j.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.iJ().createMaterialContext(), this._drawWrapper = new cI.e(this._scene.iJ(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new OI.b(this._scene.iJ(), void 0, void 0, RI), this._useUBO = this.rU().iJ().supportsUniformBuffers, this._createUniformBuffer(), QI || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), II.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const II = this.rU().iJ();
          this._uniformBuffer?.dispose(), II.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new OI.b(II, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new OI.b(this._scene.iJ(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(II) {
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
        isReady(II, RI) {
          return !0
        }
        isReadyForSubMesh(II, RI, sI) {
          const WI = RI.materialDefines;
          return !!WI && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = WI, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        rU() {
          return this._scene
        }
        _getEffectiveOrientation(II) {
          return null !== this.sideOrientation ? this.sideOrientation : II.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(II) {
          this._transparencyMode = II
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === II.MATERIAL_ALPHABLEND || this._transparencyMode === II.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === II.MATERIAL_ALPHATEST || this._transparencyMode === II.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === II.MATERIAL_OPAQUE || this._transparencyMode === II.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(II) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : II.visibility < 1 || !this._disableAlphaBlending && (II.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(II) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(II) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const sI = this.rU().meshes;
          for (const II of sI)
            if (II.HZ)
              for (const sI of II.HZ)
                if (sI.tJ() === this)
                  for (const II of sI._drawWrappers) II && this._materialContext === II.materialContext && (II._wasPreviouslyReady = !1, II._wasPreviouslyUsingInstances = null, II._forceRebindOnNextCall = RI);
          RI && this.ZQI(II.AllDirtyFlag)
        }
        _preBind(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const WI = this._scene.iJ(),
            QI = (null == sI ? this.sideOrientation : sI) === II.ClockWiseSideOrientation,
            TI = RI || this._getDrawWrapper();
          return (0, XI.d)(TI) && TI.materialContext && (TI.materialContext.useVertexPulling = this.useVertexPulling), WI.enableEffect(TI), WI.setState(this.backFaceCulling, this.zOffset, !1, QI, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), QI
        }
        bind(II, RI) {}
        buildUniformLayout() {
          const II = this._uniformBuffer;
          this._eventInfo.ubo = II, this._callbackPluginEventGeneric(8, this._eventInfo), II.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(II, RI, sI) {
          const WI = sI._drawWrapper;
          this._eventInfo.subMesh = sI, this._callbackPluginEventBindForSubMesh(this._eventInfo), WI._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(II) {}
        bindView(II) {
          this._useUBO ? this._needToBindSceneUbo = !0 : II.setMatrix("view", this.rU().getViewMatrix())
        }
        bindViewProjection(II) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (II.setMatrix("viewProjection", this.rU().getTransformMatrix()), II.setMatrix("projection", this.rU().getProjectionMatrix()), II.setMatrix("inverseProjection", this.rU().getInverseProjectionMatrix()))
        }
        bindEyePosition(II, RI) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(II, RI)
        }
        _afterBind(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && RI && (this._needToBindSceneUbo = !1, (0, qI.u)(RI, this.rU().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = II ? II.visibility : 1, this._onBindObservable && II && this._onBindObservable.notifyObservers(II), this.disableDepthWrite) {
            const II = this._scene.iJ();
            this._cachedDepthWriteState = II.getDepthWrite(), II.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const II = this._scene.iJ();
            this._cachedColorWriteState = II.getColorWrite(), II.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const II = this._scene.iJ();
            this._cachedDepthFunctionState = II.getDepthFunction() || 0, II.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.iJ().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.iJ().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.iJ().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(II) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = II, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(II) {
          return null
        }
        _clonePlugins(RI, sI) {
          const WI = {};
          if (this._serializePlugins(WI), II._ParsePlugins(WI, RI, this._scene, sI), this.pluginManager)
            for (const II of this.pluginManager._plugins) {
              const sI = RI.pluginManager.getPlugin(II.name);
              sI && II.copyTo(sI)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const II = [];
            for (const RI in this.meshMap) {
              const sI = this.meshMap[RI];
              sI && II.push(sI)
            }
            return II
          }
          return this._scene.meshes.filter((II => II.material === this))
        }
        forceCompilation(II, RI, sI, WI) {
          const QI = {
              clipPlane: !1,
              useInstances: !1,
              ...sI
            },
            TI = this.rU(),
            eI = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const gI = () => {
            if (!this._scene || !this._scene.iJ()) return;
            const sI = TI.clipPlane;
            if (QI.clipPlane && (TI.clipPlane = new AI.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let sI = !0,
                TI = null;
              if (II.HZ) {
                const RI = new MI.b(0, 0, 0, 0, 0, II, void 0, !1, !1);
                RI.materialDefines && (RI.materialDefines._renderId = -1), this.isReadyForSubMesh(II, RI, QI.useInstances) || (RI.effect && RI.effect.getCompilationError() && RI.effect.allFallbacksProcessed() ? TI = RI.effect.getCompilationError() : (sI = !1, setTimeout(gI, 16)))
              }
              sI && (this.allowShaderHotSwapping = eI, TI && WI && WI(TI), RI && RI(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = eI, RI && RI(this)) : setTimeout(gI, 16);
            QI.clipPlane && (TI.clipPlane = sI)
          };
          gI()
        }
        async forceCompilationAsync(II, RI) {
          return await new Promise(((sI, WI) => {
            this.forceCompilation(II, (() => {
              sI()
            }), RI, (II => {
              WI(II)
            }))
          }))
        }
        ZQI(RI) {
          this.rU().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (II._DirtyCallbackArray.length = 0, RI & II.ImageProcessingDirtyFlag && II._DirtyCallbackArray.push(II._ImageProcessingDirtyCallBack), RI & II.TextureDirtyFlag && II._DirtyCallbackArray.push(II._TextureDirtyCallBack), RI & II.LightDirtyFlag && II._DirtyCallbackArray.push(II._LightsDirtyCallBack), RI & II.FresnelDirtyFlag && II._DirtyCallbackArray.push(II._FresnelDirtyCallBack), RI & II.AttributesDirtyFlag && II._DirtyCallbackArray.push(II._AttributeDirtyCallBack), RI & II.MiscDirtyFlag && II._DirtyCallbackArray.push(II._MiscDirtyCallBack), RI & II.PrePassDirtyFlag && II._DirtyCallbackArray.push(II._PrePassDirtyCallBack), II._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(II._RunDirtyCallBacks), this.rU().resetCachedMaterial())
        }
        resetDrawCache() {
          const II = this.rU().meshes;
          for (const RI of II)
            if (RI.HZ)
              for (const II of RI.HZ) II.tJ() === this && II.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(II) {
          const RI = this.rU();
          if (RI.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const sI = RI.meshes;
          for (const WI of sI)
            if (WI.HZ)
              for (const sI of WI.HZ) {
                if ((sI.tJ() || (RI._hasDefaultMaterial ? RI.defaultMaterial : null)) === this)
                  for (const RI of sI._drawWrappers) RI && RI.defines && RI.defines.markAllAsDirty && this._materialContext === RI.materialContext && II(RI.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.rU().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const II = this.rU().enablePrePassRenderer();
          II && II.ZQI()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(II._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(II._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(II._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(II._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(II._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(II._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(II._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(II._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(II._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(II._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const II = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.aU.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(II)
            }))
          }
        }
        setPrePassRenderer(II) {
          return !1
        }
        dispose(II, RI, sI) {
          const WI = this.rU();
          if (WI.stopAnimation(this), WI.freeProcessedMaterials(), WI.removeMaterial(this), this._eventInfo.forceDisposeTextures = RI, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const II = this._parentContainer.materials.indexOf(this);
            II > -1 && this._parentContainer.materials.splice(II, 1), this._parentContainer = null
          }
          if (!0 !== sI)
            if (this.meshMap)
              for (const QI in this.meshMap) {
                const II = this.meshMap[QI];
                this._disposeMeshResources(II)
              } else {
                const II = WI.meshes;
                for (const RI of II) this._disposeMeshResources(RI)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.aU.notifyObservers(this), this.aU.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(II) {
          if (!II) return;
          const RI = II.geometry,
            sI = II._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (II.HZ && sI)
              for (const WI of II.HZ) {
                const II = WI._drawWrappers;
                for (let QI = 0; QI < II.length; QI++) {
                  const TI = II[QI]?.effect;
                  if (!TI) continue;
                  sI[QI] === this && (RI?._releaseVertexArrayObject(TI), WI._removeDrawWrapper(QI, !0, !0))
                }
              }
          } else RI?._releaseVertexArrayObject(this._drawWrapper.effect);
          II.material !== this || II.FOI || (II.material = null)
        }
        serialize() {
          const II = zI.c.Serialize(this);
          return II.stencil = this.stencil.serialize(), II.uniqueId = this.uniqueId, this._serializePlugins(II), II
        }
        _serializePlugins(II) {
          if (II.plugins = {}, this.pluginManager)
            for (const RI of this.pluginManager._plugins) RI.doNotSerialize || (II.plugins[RI.getClassName()] = RI.serialize())
        }
        static ParseAlphaMode(II, RI) {
          void 0 !== II._alphaMode ? RI._alphaMode = Array.isArray(II._alphaMode) ? [...II._alphaMode] : [II._alphaMode] : void 0 !== II.alphaMode ? RI._alphaMode = Array.isArray(II.alphaMode) ? [...II.alphaMode] : [II.alphaMode] : RI._alphaMode = [2]
        }
        static Parse(RI, sI, WI) {
          if (RI.customType) {
            if ("BABYLON.PBRMaterial" === RI.customType && RI.overloadedAlbedo && (RI.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return lI.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else RI.customType = "BABYLON.StandardMaterial";
          const QI = TI.j.Instantiate(RI.customType).Parse(RI, sI, WI);
          return QI._loadedUniqueId = RI.uniqueId, II.ParseAlphaMode(RI, QI), QI
        }
        static _ParsePlugins(II, RI, sI, WI) {
          if (II.plugins)
            for (const QI in II.plugins) {
              const eI = II.plugins[QI];
              let gI = RI.pluginManager?.getPlugin(eI.name);
              if (!gI) {
                const II = TI.j.Instantiate("BABYLON." + QI);
                II && (gI = new II(RI))
              }
              gI?.parse(eI, sI, WI)
            }
        }
      }, (() => {
        const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [(0, QI.D)()], sI = [(0, QI.D)()], wI = [(0, QI.D)()], EI = [(0, QI.D)()], kI = [(0, QI.D)()], bI = [(0, QI.D)()], xI = [(0, QI.D)()], SI = [(0, QI.D)("alpha")], HI = [(0, QI.D)("backFaceCulling")], pI = [(0, QI.D)("textureRepetitionMode")], vI = [(0, QI.D)("textureRepetitionHexTilingParams")], KI = [(0, QI.D)("cullBackFaces")], rI = [(0, QI.D)()], dI = [(0, QI.D)()], jI = [(0, QI.D)()], nI = [(0, QI.D)()], ZI = [(0, QI.D)()], LI = [(0, QI.D)()], CI = [(0, QI.D)()], FI = [(0, QI.D)()], iI = [(0, QI.D)("fogEnabled")], mI = [(0, QI.D)()], VI = [(0, QI.D)()], DI = [(0, QI.D)()], BI = [(0, QI.D)()], tI = [(0, QI.D)()], fI = [(0, QI.D)()], YI = [(0, QI.D)()], UI = [(0, QI.D)()], (0, WI.k)(II, null, BI, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: II => "pointsCloud" in II,
            get: II => II.pointsCloud
          },
          metadata: TI
        }, null, GI), (0, WI.k)(II, null, tI, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: II => "fillMode" in II,
            get: II => II.fillMode
          },
          metadata: TI
        }, null, GI), (0, WI.k)(II, null, fI, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: II => "useLogarithmicDepth" in II,
            get: II => II.useLogarithmicDepth
          },
          metadata: TI
        }, null, GI), (0, WI.k)(II, null, UI, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: II => "transparencyMode" in II,
            get: II => II.transparencyMode
          },
          metadata: TI
        }, null, GI), (0, WI.k)(null, null, RI, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: II => "id" in II,
            get: II => II.id,
            set: (II, RI) => {
              II.id = RI
            }
          },
          metadata: TI
        }, uI, NI), (0, WI.k)(null, null, sI, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: II => "uniqueId" in II,
            get: II => II.uniqueId,
            set: (II, RI) => {
              II.uniqueId = RI
            }
          },
          metadata: TI
        }, aI, oI), (0, WI.k)(null, null, wI, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: II => "name" in II,
            get: II => II.name,
            set: (II, RI) => {
              II.name = RI
            }
          },
          metadata: TI
        }, PI, yI), (0, WI.k)(null, null, EI, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: II => "metadata" in II,
            get: II => II.metadata,
            set: (II, RI) => {
              II.metadata = RI
            }
          },
          metadata: TI
        }, hI, IR), (0, WI.k)(null, null, kI, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: II => "checkReadyOnEveryCall" in II,
            get: II => II.checkReadyOnEveryCall,
            set: (II, RI) => {
              II.checkReadyOnEveryCall = RI
            }
          },
          metadata: TI
        }, RR, sR), (0, WI.k)(null, null, bI, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: II => "checkReadyOnlyOnce" in II,
            get: II => II.checkReadyOnlyOnce,
            set: (II, RI) => {
              II.checkReadyOnlyOnce = RI
            }
          },
          metadata: TI
        }, WR, QR), (0, WI.k)(null, null, xI, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: II => "state" in II,
            get: II => II.state,
            set: (II, RI) => {
              II.state = RI
            }
          },
          metadata: TI
        }, TR, eR), (0, WI.k)(null, null, SI, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: II => "_alpha" in II,
            get: II => II._alpha,
            set: (II, RI) => {
              II._alpha = RI
            }
          },
          metadata: TI
        }, gR, MR), (0, WI.k)(null, null, HI, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: II => "_backFaceCulling" in II,
            get: II => II._backFaceCulling,
            set: (II, RI) => {
              II._backFaceCulling = RI
            }
          },
          metadata: TI
        }, OR, lR), (0, WI.k)(null, null, pI, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: II => "_textureRepetitionMode" in II,
            get: II => II._textureRepetitionMode,
            set: (II, RI) => {
              II._textureRepetitionMode = RI
            }
          },
          metadata: TI
        }, AR, cR), (0, WI.k)(null, null, vI, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: II => "textureRepetitionHexTilingParams" in II,
            get: II => II.textureRepetitionHexTilingParams,
            set: (II, RI) => {
              II.textureRepetitionHexTilingParams = RI
            }
          },
          metadata: TI
        }, zR, JR), (0, WI.k)(null, null, KI, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: II => "_cullBackFaces" in II,
            get: II => II._cullBackFaces,
            set: (II, RI) => {
              II._cullBackFaces = RI
            }
          },
          metadata: TI
        }, qR, XR), (0, WI.k)(null, null, rI, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: II => "sideOrientation" in II,
            get: II => II.sideOrientation,
            set: (II, RI) => {
              II.sideOrientation = RI
            }
          },
          metadata: TI
        }, wR, ER), (0, WI.k)(null, null, dI, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: II => "_alphaMode" in II,
            get: II => II._alphaMode,
            set: (II, RI) => {
              II._alphaMode = RI
            }
          },
          metadata: TI
        }, kR, bR), (0, WI.k)(null, null, jI, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: II => "_needDepthPrePass" in II,
            get: II => II._needDepthPrePass,
            set: (II, RI) => {
              II._needDepthPrePass = RI
            }
          },
          metadata: TI
        }, xR, SR), (0, WI.k)(null, null, nI, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: II => "disableDepthWrite" in II,
            get: II => II.disableDepthWrite,
            set: (II, RI) => {
              II.disableDepthWrite = RI
            }
          },
          metadata: TI
        }, HR, pR), (0, WI.k)(null, null, ZI, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: II => "disableColorWrite" in II,
            get: II => II.disableColorWrite,
            set: (II, RI) => {
              II.disableColorWrite = RI
            }
          },
          metadata: TI
        }, vR, KR), (0, WI.k)(null, null, LI, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: II => "forceDepthWrite" in II,
            get: II => II.forceDepthWrite,
            set: (II, RI) => {
              II.forceDepthWrite = RI
            }
          },
          metadata: TI
        }, rR, dR), (0, WI.k)(null, null, CI, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: II => "depthFunction" in II,
            get: II => II.depthFunction,
            set: (II, RI) => {
              II.depthFunction = RI
            }
          },
          metadata: TI
        }, jR, nR), (0, WI.k)(null, null, FI, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: II => "separateCullingPass" in II,
            get: II => II.separateCullingPass,
            set: (II, RI) => {
              II.separateCullingPass = RI
            }
          },
          metadata: TI
        }, ZR, LR), (0, WI.k)(null, null, iI, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: II => "_fogEnabled" in II,
            get: II => II._fogEnabled,
            set: (II, RI) => {
              II._fogEnabled = RI
            }
          },
          metadata: TI
        }, CR, FR), (0, WI.k)(null, null, mI, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: II => "pointSize" in II,
            get: II => II.pointSize,
            set: (II, RI) => {
              II.pointSize = RI
            }
          },
          metadata: TI
        }, iR, mR), (0, WI.k)(null, null, VI, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: II => "zOffset" in II,
            get: II => II.zOffset,
            set: (II, RI) => {
              II.zOffset = RI
            }
          },
          metadata: TI
        }, VR, DR), (0, WI.k)(null, null, DI, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: II => "zOffsetUnits" in II,
            get: II => II.zOffsetUnits,
            set: (II, RI) => {
              II.zOffsetUnits = RI
            }
          },
          metadata: TI
        }, BR, tR), (0, WI.k)(null, null, YI, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: II => "_isVertexOutputInvariant" in II,
            get: II => II._isVertexOutputInvariant,
            set: (II, RI) => {
              II._isVertexOutputInvariant = RI
            }
          },
          metadata: TI
        }, fR, YR), TI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: TI
        })
      })(), II.TriangleFillMode = 0, II.WireFrameFillMode = 1, II.PointFillMode = 2, II.PointListDrawMode = 3, II.LineListDrawMode = 4, II.LineLoopDrawMode = 5, II.LineStripDrawMode = 6, II.TriangleStripDrawMode = 7, II.TriangleFanDrawMode = 8, II.ClockWiseSideOrientation = 0, II.CounterClockWiseSideOrientation = 1, II.ImageProcessingDirtyFlag = 64, II.TextureDirtyFlag = 1, II.LightDirtyFlag = 2, II.FresnelDirtyFlag = 4, II.AttributesDirtyFlag = 8, II.MiscDirtyFlag = 16, II.PrePassDirtyFlag = 32, II.AllDirtyFlag = 127, II.MATERIAL_OPAQUE = 0, II.MATERIAL_ALPHATEST = 1, II.MATERIAL_ALPHABLEND = 2, II.MATERIAL_ALPHATESTANDBLEND = 3, II.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, II.MATERIAL_NORMALBLENDMETHOD_RNM = 1, II.LIGHTFALLOFF_PHYSICAL = 0, II.LIGHTFALLOFF_GLTF = 1, II.LIGHTFALLOFF_STANDARD = 2, II.OnEventObservable = new eI.d, II.ForceVertexOutputInvariant = !1, II._AllDirtyCallBack = II => II.markAllAsDirty(), II._ImageProcessingDirtyCallBack = II => II.markAsImageProcessingDirty(), II._TextureDirtyCallBack = II => II.markAsTexturesDirty(), II._FresnelDirtyCallBack = II => II.markAsFresnelDirty(), II._MiscDirtyCallBack = II => II.markAsMiscDirty(), II._PrePassDirtyCallBack = II => II.markAsPrePassDirty(), II._LightsDirtyCallBack = II => II.markAsLightDirty(), II._AttributeDirtyCallBack = II => II.markAsAttributesDirty(), II._FresnelAndMiscDirtyCallBack = RI => {
        II._FresnelDirtyCallBack(RI), II._MiscDirtyCallBack(RI)
      }, II._TextureAndMiscDirtyCallBack = RI => {
        II._TextureDirtyCallBack(RI), II._MiscDirtyCallBack(RI)
      }, II._DirtyCallbackArray = [], II._RunDirtyCallBacks = RI => {
        for (const sI of II._DirtyCallbackArray) sI(RI)
      }, II
    })();
    Object.getOwnPropertyDescriptor(EI.prototype, "pluginManager") || Object.defineProperty(EI.prototype, "pluginManager", (0, wI.g)("Material", "pluginManager"))
  },
  43985: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(43527);
    class QI {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(II) {
        this._DiffuseTextureEnabled !== II && (this._DiffuseTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(II) {
        this._BaseWeightTextureEnabled !== II && (this._BaseWeightTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(II) {
        this._BaseDiffuseRoughnessTextureEnabled !== II && (this._BaseDiffuseRoughnessTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(II) {
        this._DetailTextureEnabled !== II && (this._DetailTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(II) {
        this._DecalMapEnabled !== II && (this._DecalMapEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(II) {
        this._AmbientTextureEnabled !== II && (this._AmbientTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(II) {
        this._OpacityTextureEnabled !== II && (this._OpacityTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(II) {
        this._ReflectionTextureEnabled !== II && (this._ReflectionTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(II) {
        this._EmissiveTextureEnabled !== II && (this._EmissiveTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(II) {
        this._SpecularTextureEnabled !== II && (this._SpecularTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(II) {
        this._BumpTextureEnabled !== II && (this._BumpTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(II) {
        this._LightmapTextureEnabled !== II && (this._LightmapTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(II) {
        this._RefractionTextureEnabled !== II && (this._RefractionTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(II) {
        this._ColorGradingTextureEnabled !== II && (this._ColorGradingTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(II) {
        this._FresnelEnabled !== II && (this._FresnelEnabled = II, WI.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(II) {
        this._ClearCoatTextureEnabled !== II && (this._ClearCoatTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(II) {
        this._ClearCoatBumpTextureEnabled !== II && (this._ClearCoatBumpTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(II) {
        this._ClearCoatTintTextureEnabled !== II && (this._ClearCoatTintTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(II) {
        this._SheenTextureEnabled !== II && (this._SheenTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(II) {
        this._AnisotropicTextureEnabled !== II && (this._AnisotropicTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(II) {
        this._ThicknessTextureEnabled !== II && (this._ThicknessTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(II) {
        this._RefractionIntensityTextureEnabled !== II && (this._RefractionIntensityTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(II) {
        this._TranslucencyIntensityTextureEnabled !== II && (this._TranslucencyIntensityTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(II) {
        this._TranslucencyColorTextureEnabled !== II && (this._TranslucencyColorTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(II) {
        this._IridescenceTextureEnabled !== II && (this._IridescenceTextureEnabled = II, WI.e.MarkAllMaterialsAsDirty(1))
      }
    }
    QI._DiffuseTextureEnabled = !0, QI._BaseWeightTextureEnabled = !0, QI._BaseDiffuseRoughnessTextureEnabled = !0, QI._DetailTextureEnabled = !0, QI._DecalMapEnabled = !0, QI._AmbientTextureEnabled = !0, QI._OpacityTextureEnabled = !0, QI._ReflectionTextureEnabled = !0, QI._EmissiveTextureEnabled = !0, QI._SpecularTextureEnabled = !0, QI._BumpTextureEnabled = !0, QI._LightmapTextureEnabled = !0, QI._RefractionTextureEnabled = !0, QI._ColorGradingTextureEnabled = !0, QI._FresnelEnabled = !0, QI._ClearCoatTextureEnabled = !0, QI._ClearCoatBumpTextureEnabled = !0, QI._ClearCoatTintTextureEnabled = !0, QI._SheenTextureEnabled = !0, QI._AnisotropicTextureEnabled = !0, QI._ThicknessTextureEnabled = !0, QI._RefractionIntensityTextureEnabled = !0, QI._TranslucencyIntensityTextureEnabled = !0, QI._TranslucencyColorTextureEnabled = !0, QI._IridescenceTextureEnabled = !0
  },
  43974: (II, RI, sI) => {
    sI.d(RI, {
      $: () => LI,
      A: () => jI,
      D: () => xI,
      H: () => rI,
      L: () => dI,
      O: () => zI,
      P: () => cI,
      T: () => tI,
      X: () => iI,
      _: () => CI,
      bb: () => kI,
      cb: () => nI,
      d: () => ZI,
      e: () => SI,
      eb: () => fI,
      fb: () => YI,
      g: () => AI,
      i: () => wI,
      ib: () => UI,
      k: () => EI,
      kb: () => aI,
      mb: () => uI,
      o: () => KI,
      ob: () => NI,
      p: () => MI,
      q: () => qI,
      sb: () => JI,
      u: () => XI,
      x: () => bI
    });
    var WI = sI(41907),
      QI = sI(40261),
      TI = sI(43833),
      eI = sI(43982),
      gI = sI(43985);

    function MI(II, RI, sI) {
      if (!II || II.LOGARITHMICDEPTH || II.indexOf && II.indexOf("LOGARITHMICDEPTH") >= 0) {
        const II = sI.activeCamera;
        1 === II.mode && WI.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), RI.setFloat("logarithmicDepthConstant", 2 / (Math.log(II.maxZ + 1) / Math.LN2))
      }
    }
    const OI = {
        r: 0,
        g: 0,
        b: 0
      },
      lI = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function AI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      sI && II.fogEnabled && (!RI || RI.applyFog) && 0 !== II.fogMode && (sI.setFloat4("vFogInfos", II.fogMode, II.fogStart, II.fogEnd, II.fogDensity), WI ? (II.fogColor.toLinearSpaceToRef(OI, II.iJ().useExactSrgbConversions), sI.setColor3("vFogColor", OI)) : sI.setColor3("vFogColor", II.fogColor))
    }

    function cI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
      const AI = II.numMaxInfluencers || II.numInfluencers;
      return AI <= 0 ? 0 : (RI.push("#define MORPHTARGETS"), II.hasPositions && RI.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), II.hasNormals && RI.push("#define MORPHTARGETTEXTURE_HASNORMALS"), II.hasTangents && RI.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), II.hasUVs && RI.push("#define MORPHTARGETTEXTURE_HASUVS"), II.hasUV2s && RI.push("#define MORPHTARGETTEXTURE_HASUV2S"), II.hasColors && RI.push("#define MORPHTARGETTEXTURE_HASCOLORS"), II.supportsPositions && QI && RI.push("#define MORPHTARGETS_POSITION"), II.supportsNormals && TI && RI.push("#define MORPHTARGETS_NORMAL"), II.supportsTangents && eI && RI.push("#define MORPHTARGETS_TANGENT"), II.supportsUVs && gI && RI.push("#define MORPHTARGETS_UV"), II.supportsUV2s && MI && RI.push("#define MORPHTARGETS_UV2"), II.supportsColors && OI && RI.push("#define MORPHTARGETS_COLOR"), RI.push("#define NUM_MORPH_INFLUENCERS " + AI), II.isUsingTextureForTargets && RI.push("#define MORPHTARGETS_TEXTURE"), lI.NUM_MORPH_INFLUENCERS = AI, lI.NORMAL = TI, lI.TANGENT = eI, lI.UV = gI, lI.UV2 = MI, lI.COLOR = OI, zI(sI, WI, lI, QI), AI)
    }

    function zI(II, RI, sI) {
      let TI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const eI = sI.NUM_MORPH_INFLUENCERS;
      if (eI > 0 && QI.e.LastCreatedEngine) {
        const gI = QI.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          MI = RI.morphTargetManager;
        if (MI?.isUsingTextureForTargets) return;
        const OI = MI && MI.supportsPositions && TI,
          lI = MI && MI.supportsNormals && sI.NORMAL,
          AI = MI && MI.supportsTangents && sI.TANGENT,
          cI = MI && MI.supportsUVs && sI.UV1,
          zI = MI && MI.supportsUV2s && sI.UV2,
          JI = MI && MI.supportsColors && sI.VERTEXCOLOR;
        for (let sI = 0; sI < eI; sI++) OI && II.push("position" + sI), lI && II.push("normal" + sI), AI && II.push("tangent" + sI), cI && II.push("uv_" + sI), zI && II.push("uv2_" + sI), JI && II.push("color" + sI), II.length > gI && WI.c.Error("Cannot add more vertex attributes for mesh " + RI.name)
      }
    }

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      II.push("world0"), II.push("world1"), II.push("world2"), II.push("world3"), RI && (II.push("previousWorld0"), II.push("previousWorld1"), II.push("previousWorld2"), II.push("previousWorld3"))
    }

    function qI(II, RI) {
      const sI = II.morphTargetManager;
      II && sI && RI.setFloatArray("morphTargetInfluences", sI.influences)
    }

    function XI(II, RI) {
      RI.bindToEffect(II, "Scene")
    }

    function wI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        OI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        lI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        AI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        cI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (II.texturesEnabled && QI && gI.e.ReflectionTextureEnabled) {
        if (sI.nsI("reflectionMatrix", QI.getReflectionTextureMatrix()), sI.updateFloat2("vReflectionInfos", QI.level * II.iblIntensity, cI), MI && QI.boundingBoxSize) {
          const II = QI;
          sI.updateVector3("vReflectionPosition", II.boundingBoxPosition), sI.updateVector3("vReflectionSize", II.boundingBoxSize)
        }
        if (TI) {
          const II = QI.getSize().width;
          sI.updateFloat2("vReflectionFilteringInfo", II, Math.log2(II))
        }
        if (lI && !RI.USEIRRADIANCEMAP) {
          const II = QI.sphericalPolynomial;
          if (RI.USESPHERICALFROMREFLECTIONMAP && II)
            if (RI.SPHERICAL_HARMONICS) {
              const RI = II.preScaledHarmonics;
              sI.updateVector3("vSphericalL00", RI.l00), sI.updateVector3("vSphericalL1_1", RI.l1_1), sI.updateVector3("vSphericalL10", RI.l10), sI.updateVector3("vSphericalL11", RI.l11), sI.updateVector3("vSphericalL2_2", RI.l2_2), sI.updateVector3("vSphericalL2_1", RI.l2_1), sI.updateVector3("vSphericalL20", RI.l20), sI.updateVector3("vSphericalL21", RI.l21), sI.updateVector3("vSphericalL22", RI.l22)
            } else sI.updateFloat3("vSphericalX", II.x.x, II.x.y, II.x.z), sI.updateFloat3("vSphericalY", II.y.x, II.y.y, II.y.z), sI.updateFloat3("vSphericalZ", II.z.x, II.z.y, II.z.z), sI.updateFloat3("vSphericalXX_ZZ", II.xx.x - II.zz.x, II.xx.y - II.zz.y, II.xx.z - II.zz.z), sI.updateFloat3("vSphericalYY_ZZ", II.yy.x - II.zz.x, II.yy.y - II.zz.y, II.yy.z - II.zz.z), sI.updateFloat3("vSphericalZZ", II.zz.x, II.zz.y, II.zz.z), sI.updateFloat3("vSphericalXY", II.xy.x, II.xy.y, II.xy.z), sI.updateFloat3("vSphericalYZ", II.yz.x, II.yz.y, II.yz.z), sI.updateFloat3("vSphericalZX", II.zx.x, II.zx.y, II.zx.z)
        } else OI && RI.USEIRRADIANCEMAP && RI.USE_IRRADIANCE_DOMINANT_DIRECTION && QI.irradianceTexture && sI.updateVector3("vReflectionDominantDirection", QI.irradianceTexture._dominantDirection);
        eI && sI.updateFloat3("vReflectionMicrosurfaceInfos", QI.getSize().width, QI.lodGenerationScale, QI.lodGenerationOffset)
      }
      AI && sI.updateColor3("vReflectionColor", WI)
    }

    function EI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (WI && gI.e.ReflectionTextureEnabled) {
        RI.LODBASEDMICROSFURACE ? sI.setTexture("reflectionSampler", WI) : (sI.setTexture("reflectionSampler", WI._lodTextureMid || WI), sI.setTexture("reflectionSamplerLow", WI._lodTextureLow || WI), sI.setTexture("reflectionSamplerHigh", WI._lodTextureHigh || WI)), RI.USEIRRADIANCEMAP && sI.setTexture("irradianceSampler", WI.irradianceTexture);
        const TI = II.iblCdfGenerator;
        QI && TI && sI.setTexture("icdfSampler", TI.getIcdfTexture())
      }
    }

    function kI(II, RI, sI) {
      RI._needUVs = !0, RI[sI] = !0, II.optimizeUVAllocation && II.getTextureMatrix().isIdentityAs3x2() ? (RI[sI + "DIRECTUV"] = II.coordinatesIndex + 1, RI["MAINUV" + (II.coordinatesIndex + 1)] = !0) : RI[sI + "DIRECTUV"] = 0
    }

    function bI(II, RI, sI) {
      const WI = II.getTextureMatrix();
      RI.nsI(sI + "Matrix", WI)
    }

    function xI(II, RI, sI) {
      sI.BAKED_VERTEX_ANIMATION_TEXTURE && sI.INSTANCES && II.push("bakedVertexAnimationSettingsInstanced")
    }

    function SI(II, RI, sI) {
      var WI;
      if (RI && II && (II.computeBonesUsingShaders && RI._bonesComputationForcedToCPU && (II.computeBonesUsingShaders = !1), II.useBones && II.computeBonesUsingShaders && II.skeleton)) {
        const QI = II.skeleton;
        if (QI.isUsingTextureForMatrices && RI.getUniformIndex("boneTextureInfo") > -1) {
          const sI = QI.getTransformMatrixTexture(II);
          RI.setTexture("boneSampler", sI), RI.setFloat2("boneTextureInfo", QI._textureWidth, QI._textureHeight)
        } else {
          const TI = QI.getTransformMatrices(II);
          TI && (RI.setMatrices("mBones", TI), sI && II.rU().prePassRenderer && II.rU().prePassRenderer.getIndex(2) && (sI.previousBones[II.uniqueId] || (sI.previousBones[II.uniqueId] = TI.slice()), RI.setMatrices("mPreviousBones", sI.previousBones[II.uniqueId]), WI = TI, sI.previousBones[II.uniqueId].set(WI)))
        }
      }
    }

    function HI(II, RI, sI, WI, QI) {
      let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      II._bindLight(RI, sI, WI, QI, TI)
    }
    const pI = 4,
      vI = new WeakMap;

    function KI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const TI = Math.min(RI.lightSources.length, QI);
      for (let eI = 0; eI < TI; eI++) {
        HI(RI.lightSources[eI], eI, II, sI, "boolean" === typeof WI ? WI : WI.SPECULARTERM, RI.receiveShadows)
      }
    }

    function rI(II, RI, sI, WI) {
      sI.NUM_BONE_INFLUENCERS > 0 && (WI.addCPUSkinningFallback(0, RI), II.push("matricesIndices"), II.push("matricesWeights"), sI.NUM_BONE_INFLUENCERS > 4 && (II.push("matricesIndicesExtra"), II.push("matricesWeightsExtra")))
    }

    function dI(II, RI) {
      (RI.INSTANCES || RI.THIN_INSTANCES) && JI(II, !!RI.PREPASS_VELOCITY), RI.INSTANCESCOLOR && II.push("instanceColor")
    }

    function jI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        QI = 0;
      for (let TI = 0; TI < sI && II["LIGHT" + TI]; TI++) TI > 0 && (QI = WI + TI, RI.addFallback(QI, "LIGHT" + TI)), II.SHADOWS || (II["SHADOW" + TI] && RI.addFallback(WI, "SHADOW" + TI), II["SHADOWPCF" + TI] && RI.addFallback(WI, "SHADOWPCF" + TI), II["SHADOWPCSS" + TI] && RI.addFallback(WI, "SHADOWPCSS" + TI), II["SHADOWPOISSON" + TI] && RI.addFallback(WI, "SHADOWPOISSON" + TI), II["SHADOWESM" + TI] && RI.addFallback(WI, "SHADOWESM" + TI), II["SHADOWCLOSEESM" + TI] && RI.addFallback(WI, "SHADOWCLOSEESM" + TI));
      return QI
    }

    function nI(II, RI, sI, WI, QI, TI, eI) {
      let gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        OI = arguments.length > 9 ? arguments[9] : void 0,
        lI = arguments.length > 10 ? arguments[10] : void 0;
      if (eI._areMiscDirty) {
        eI.LOGARITHMICDEPTH = sI, eI.POINTSIZE = WI, eI.FOG = QI && function(II, RI) {
          return RI.fogEnabled && II.applyFog && 0 !== RI.fogMode
        }(II, RI), eI.NONUNIFORMSCALING = II.nonUniformScaling, eI.ALPHATEST = TI, eI.DECAL_AFTER_DETAIL = gI, eI.USE_VERTEX_PULLING = MI, eI.RIGHT_HANDED = RI.useRightHandedSystem;
        const AI = MI ? OI?.geometry?.getIndexBuffer() : null,
          cI = !!OI && OI.isUnIndexed;
        eI.VERTEX_PULLING_USE_INDEX_BUFFER = !!AI && !cI, eI.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!AI || cI) && AI.is32Bits, eI.VERTEXOUTPUT_INVARIANT = !!lI
      }
    }

    function ZI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!II.lightsEnabled || WI) return !0;
      const QI = RI.lightSources,
        TI = Math.min(QI.length, sI);
      for (let eI = 0; eI < TI; eI++)
        if (!QI[eI].areLightTexturesReady()) return !1;
      return !0
    }

    function LI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!sI._areLightsDirty) return sI._needNormals;
      const gI = TI;
      TI = function(II, RI) {
        const sI = II.iJ().getCaps().maxUniformBuffersPerShaderStage;
        if (null == sI) return RI;
        const WI = Math.max(sI - pI, 1);
        return Math.min(RI, WI)
      }(II, TI);
      let MI = 0;
      const OI = {
        needNormals: sI._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (II.lightsEnabled && !eI) {
        RI.lightSources.length > TI && TI < gI && function(II, RI, sI, QI) {
          let TI = vI.get(II);
          TI || (TI = new Set, vI.set(II, TI)), TI.has(QI) || (TI.add(QI), WI.c.Warn(`maxSimultaneousLights is ${RI} but this engine supports at most ${sI} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${QI} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${QI+pI} uniform buffers, over the device limit of ${II.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${sI}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${sI} or less to silence this warning.`))
        }(II.iJ(), gI, TI, Math.min(RI.lightSources.length, gI));
        for (const WI of RI.lightSources)
          if (FI(II, RI, WI, MI, sI, QI, OI), MI++, MI === TI) break
      }
      sI.SPECULARTERM = OI.specularEnabled, sI.SHADOWS = OI.shadowEnabled;
      const lI = Math.max(TI, sI.MAXLIGHTCOUNT || 0);
      for (let WI = MI; WI < lI; WI++) void 0 !== sI["LIGHT" + WI] && (sI["LIGHT" + WI] = !1, sI["HEMILIGHT" + WI] = !1, sI["POINTLIGHT" + WI] = !1, sI["DIRLIGHT" + WI] = !1, sI["SPOTLIGHT" + WI] = !1, sI["AREALIGHT" + WI] = !1, sI["CLUSTLIGHT" + WI] = !1, sI["SHADOW" + WI] = !1, sI["SHADOWCSM" + WI] = !1, sI["SHADOWCSMDEBUG" + WI] = !1, sI["SHADOWCSMNUM_CASCADES" + WI] = !1, sI["SHADOWCSMUSESHADOWMAXZ" + WI] = !1, sI["SHADOWCSMNOBLEND" + WI] = !1, sI["SHADOWCSM_RIGHTHANDED" + WI] = !1, sI["SHADOWPCF" + WI] = !1, sI["SHADOWPCSS" + WI] = !1, sI["SHADOWPOISSON" + WI] = !1, sI["SHADOWESM" + WI] = !1, sI["SHADOWCLOSEESM" + WI] = !1, sI["SHADOWCUBE" + WI] = !1, sI["SHADOWLOWQUALITY" + WI] = !1, sI["SHADOWMEDIUMQUALITY" + WI] = !1);
      sI.LIGHTCOUNT = MI, sI.MAXLIGHTCOUNT = TI;
      const AI = II.iJ().getCaps();
      return void 0 === sI.SHADOWFLOAT && (OI.needRebuild = !0), sI.SHADOWFLOAT = OI.shadowEnabled && (AI.textureFloatRender && AI.textureFloatLinearFiltering || AI.textureHalfFloatRender && AI.textureHalfFloatLinearFiltering), sI.LIGHTMAPEXCLUDED = OI.lightmapMode, OI.needRebuild && sI.rebuild(), OI.needNormals
    }

    function CI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (RI && gI.e.ReflectionTextureEnabled) {
        if (!RI.isReadyOrNotBlocking()) return !1;
        sI._needNormals = !0, sI.REFLECTION = !0, sI.GAMMAREFLECTION = RI.gammaSpace, sI.RGBDREFLECTION = RI.isRGBD, sI.LODINREFLECTIONALPHA = RI.lodLevelInAlpha, sI.LINEARSPECULARREFLECTION = RI.linearSpecularLOD, sI.USEIRRADIANCEMAP = !1, sI.LODBASEDMICROSFURACE = II.iJ().getCaps().textureLOD;
        const eI = II.iJ();
        switch (WI && QI > 0 ? (sI.NUM_SAMPLES = "" + QI, eI._features.needTypeSuffixInShaderConstants && (sI.NUM_SAMPLES = sI.NUM_SAMPLES + "u"), sI.REALTIME_FILTERING = !0, II.iblCdfGenerator && (sI.IBL_CDF_FILTERING = !0)) : sI.REALTIME_FILTERING = !1, sI.INVERTCUBICMAP = 6 === RI.coordinatesMode, sI.REFLECTIONMAP_3D = RI.isCube, sI.REFLECTIONMAP_OPPOSITEZ = sI.REFLECTIONMAP_3D && II.useRightHandedSystem ? !RI.invertZ : RI.invertZ, sI.REFLECTIONMAP_CUBIC = !1, sI.REFLECTIONMAP_EXPLICIT = !1, sI.REFLECTIONMAP_PLANAR = !1, sI.REFLECTIONMAP_PROJECTION = !1, sI.REFLECTIONMAP_SKYBOX = !1, sI.REFLECTIONMAP_SPHERICAL = !1, sI.REFLECTIONMAP_EQUIRECTANGULAR = !1, sI.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, sI.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, RI.coordinatesMode) {
          case 0:
            sI.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            sI.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            sI.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            sI.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            sI.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            sI.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            sI.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            sI.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            sI.REFLECTIONMAP_CUBIC = !0, sI.USE_LOCAL_REFLECTIONMAP_CUBIC = !!RI.boundingBoxSize
        }
        5 !== RI.coordinatesMode && (RI.irradianceTexture ? (sI.USEIRRADIANCEMAP = !0, sI.USESPHERICALFROMREFLECTIONMAP = !1, sI.USESPHERICALINVERTEX = !1, RI.irradianceTexture._dominantDirection ? sI.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : sI.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : RI.isCube && (sI.USESPHERICALFROMREFLECTIONMAP = !0, sI.USEIRRADIANCEMAP = !1, sI.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, sI.USESPHERICALINVERTEX = TI))
      } else sI.REFLECTION = !1, sI.REFLECTIONMAP_3D = !1, sI.REFLECTIONMAP_SPHERICAL = !1, sI.REFLECTIONMAP_PLANAR = !1, sI.REFLECTIONMAP_CUBIC = !1, sI.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, sI.REFLECTIONMAP_PROJECTION = !1, sI.REFLECTIONMAP_SKYBOX = !1, sI.REFLECTIONMAP_EXPLICIT = !1, sI.REFLECTIONMAP_EQUIRECTANGULAR = !1, sI.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, sI.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, sI.INVERTCUBICMAP = !1, sI.USESPHERICALFROMREFLECTIONMAP = !1, sI.USEIRRADIANCEMAP = !1, sI.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, sI.USESPHERICALINVERTEX = !1, sI.REFLECTIONMAP_OPPOSITEZ = !1, sI.LODINREFLECTIONALPHA = !1, sI.GAMMAREFLECTION = !1, sI.RGBDREFLECTION = !1, sI.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function FI(II, RI, sI, WI, QI, eI, gI) {
      switch (gI.needNormals = !0, void 0 === QI["LIGHT" + WI] && (gI.needRebuild = !0), QI["LIGHT" + WI] = !0, QI["SPOTLIGHT" + WI] = !1, QI["HEMILIGHT" + WI] = !1, QI["POINTLIGHT" + WI] = !1, QI["DIRLIGHT" + WI] = !1, QI["AREALIGHT" + WI] = !1, QI["CLUSTLIGHT" + WI] = !1, sI.prepareLightSpecificDefines(QI, WI), QI["LIGHT_FALLOFF_PHYSICAL" + WI] = !1, QI["LIGHT_FALLOFF_GLTF" + WI] = !1, QI["LIGHT_FALLOFF_STANDARD" + WI] = !1, sI.falloffType) {
        case TI.e.FALLOFF_GLTF:
          QI["LIGHT_FALLOFF_GLTF" + WI] = !0;
          break;
        case TI.e.FALLOFF_PHYSICAL:
          QI["LIGHT_FALLOFF_PHYSICAL" + WI] = !0;
          break;
        case TI.e.FALLOFF_STANDARD:
          QI["LIGHT_FALLOFF_STANDARD" + WI] = !0
      }
      if (eI && !sI.specular.equalsFloats(0, 0, 0) && (gI.specularEnabled = !0), QI["SHADOW" + WI] = !1, QI["SHADOWCSM" + WI] = !1, QI["SHADOWCSMDEBUG" + WI] = !1, QI["SHADOWCSMNUM_CASCADES" + WI] = !1, QI["SHADOWCSMUSESHADOWMAXZ" + WI] = !1, QI["SHADOWCSMNOBLEND" + WI] = !1, QI["SHADOWCSM_RIGHTHANDED" + WI] = !1, QI["SHADOWPCF" + WI] = !1, QI["SHADOWPCSS" + WI] = !1, QI["SHADOWPOISSON" + WI] = !1, QI["SHADOWESM" + WI] = !1, QI["SHADOWCLOSEESM" + WI] = !1, QI["SHADOWCUBE" + WI] = !1, QI["SHADOWLOWQUALITY" + WI] = !1, QI["SHADOWMEDIUMQUALITY" + WI] = !1, RI && RI.receiveShadows && II.shadowsEnabled && sI.shadowEnabled) {
        const RI = sI.getShadowGenerator(II.activeCamera) ?? sI.getShadowGenerator();
        if (RI) {
          const II = RI.getShadowMap();
          II && II.renderList && II.renderList.length > 0 && (gI.shadowEnabled = !0, RI.prepareDefines(QI, WI))
        }
      }
      sI.lightmapMode != TI.e.LIGHTMAP_DEFAULT ? (gI.lightmapMode = !0, QI["LIGHTMAPEXCLUDED" + WI] = !0, QI["LIGHTMAPNOSPECULAR" + WI] = sI.lightmapMode == TI.e.LIGHTMAP_SHADOWSONLY) : (QI["LIGHTMAPEXCLUDED" + WI] = !1, QI["LIGHTMAPNOSPECULAR" + WI] = !1)
    }

    function iI(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        gI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        MI = function(II, RI) {
          let sI = !1;
          if (II.activeCamera) {
            const WI = RI.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              QI = RI.CAMERA_PERSPECTIVE ? 1 : 0,
              TI = 1 === II.activeCamera.mode ? 1 : 0,
              eI = 0 === II.activeCamera.mode ? 1 : 0;
            (WI ^ TI || QI ^ eI) && (RI.CAMERA_ORTHOGRAPHIC = 1 === TI, RI.CAMERA_PERSPECTIVE = 1 === eI, sI = !0)
          }
          return sI
        }(II, WI);
      !1 !== TI && (MI = (0, eI.j)(sI, II, WI)), WI.DEPTHPREPASS !== !RI.getColorWrite() && (WI.DEPTHPREPASS = !WI.DEPTHPREPASS, MI = !0), WI.INSTANCES !== QI && (WI.INSTANCES = QI, MI = !0), WI.THIN_INSTANCES !== gI && (WI.THIN_INSTANCES = gI, MI = !0), MI && WI.markAsUnprocessed()
    }
    const mI = 40,
      VI = 64,
      DI = new WeakMap,
      BI = new WeakSet;

    function tI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        eI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        gI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!RI._areAttributesDirty && RI._needNormals === RI._normals && RI._needUVs === RI._uvs) return !1;
      RI._normals = RI._needNormals, RI._uvs = RI._needUVs, RI.NORMAL = RI._needNormals && II.isVerticesDataPresent("normal"), RI._needNormals && II.isVerticesDataPresent("tangent") && (RI.TANGENT = !0);
      for (let WI = 1; WI <= 6; ++WI) RI["UV" + WI] = !!RI._needUVs && II.isVerticesDataPresent(`uv${1===WI?"":WI}`);
      if (sI) {
        const sI = II.useVertexColors && II.isVerticesDataPresent("color");
        RI.VERTEXCOLOR = sI, RI.VERTEXALPHA = II.hasVertexAlpha && sI && eI
      }
      return II.isVerticesDataPresent("instanceColor") && (II.COI || II.hasThinInstances) && (RI.INSTANCESCOLOR = !0), QI && function(II, RI) {
        if (II.useBones && II.computeBonesUsingShaders && II.skeleton) {
          RI.NUM_BONE_INFLUENCERS = II.numBoneInfluencers;
          const sI = void 0 !== RI.BONETEXTURE;
          if (II.skeleton.isUsingTextureForMatrices && sI) RI.BONETEXTURE = !0;
          else {
            RI.BonesPerMesh = II.skeleton.bones.length + 1, RI.BONETEXTURE = !sI && void 0;
            const QI = II.rU(),
              TI = QI.prePassRenderer;
            if (TI && TI.enabled) {
              const sI = -1 === TI.excludedSkinnedMesh.indexOf(II);
              RI.BONES_VELOCITY_ENABLED = sI
            }
            const eI = !0 === RI.MULTIVIEW,
              gI = 2 * RI.BonesPerMesh + (eI ? 1 : 0);
            if (DI.get(II.skeleton) !== gI) {
              DI.set(II.skeleton, gI);
              const sI = QI.iJ().getCaps().maxVertexUniformVectors;
              if (sI && !BI.has(II.skeleton)) {
                const QI = 4 * RI.BonesPerMesh,
                  TI = eI ? VI : mI,
                  gI = Math.max(sI - TI, 0);
                (QI > gI || eI && 3 * QI > sI) && (BI.add(II.skeleton), WI.c.Warn(`Skeleton "${II.skeleton.name}": ${II.skeleton.bones.length} bones stored as vertex uniforms use ${QI} of ~${gI} usable uniform vectors${eI?" (multiview)":""} on a device reporting ${sI}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else RI.NUM_BONE_INFLUENCERS = 0, RI.BonesPerMesh = 0, void 0 !== RI.BONETEXTURE && (RI.BONETEXTURE = !1)
      }(II, RI), TI && function(II, RI) {
        const sI = II.morphTargetManager;
        sI ? (RI.MORPHTARGETS_UV = sI.supportsUVs && RI.UV1, RI.MORPHTARGETS_UV2 = sI.supportsUV2s && RI.UV2, RI.MORPHTARGETS_TANGENT = sI.supportsTangents && RI.TANGENT, RI.MORPHTARGETS_NORMAL = sI.supportsNormals && RI.NORMAL, RI.MORPHTARGETS_POSITION = sI.supportsPositions, RI.MORPHTARGETS_COLOR = sI.supportsColors, RI.MORPHTARGETTEXTURE_HASUVS = sI.hasUVs, RI.MORPHTARGETTEXTURE_HASUV2S = sI.hasUV2s, RI.MORPHTARGETTEXTURE_HASTANGENTS = sI.hasTangents, RI.MORPHTARGETTEXTURE_HASNORMALS = sI.hasNormals, RI.MORPHTARGETTEXTURE_HASPOSITIONS = sI.hasPositions, RI.MORPHTARGETTEXTURE_HASCOLORS = sI.hasColors, RI.NUM_MORPH_INFLUENCERS = sI.numMaxInfluencers || sI.numInfluencers, RI.MORPHTARGETS = RI.NUM_MORPH_INFLUENCERS > 0, RI.MORPHTARGETS_TEXTURE = sI.isUsingTextureForTargets) : (RI.MORPHTARGETS_UV = !1, RI.MORPHTARGETS_UV2 = !1, RI.MORPHTARGETS_TANGENT = !1, RI.MORPHTARGETS_NORMAL = !1, RI.MORPHTARGETS_POSITION = !1, RI.MORPHTARGETS_COLOR = !1, RI.MORPHTARGETTEXTURE_HASUVS = !1, RI.MORPHTARGETTEXTURE_HASUV2S = !1, RI.MORPHTARGETTEXTURE_HASTANGENTS = !1, RI.MORPHTARGETTEXTURE_HASNORMALS = !1, RI.MORPHTARGETTEXTURE_HASPOSITIONS = !1, RI.MORPHTARGETTEXTURE_HAS_COLORS = !1, RI.MORPHTARGETS = !1, RI.NUM_MORPH_INFLUENCERS = 0)
      }(II, RI), gI && function(II, RI) {
        const sI = II.bakedVertexAnimationManager;
        RI.BAKED_VERTEX_ANIMATION_TEXTURE = !(!sI || !sI.isEnabled)
      }(II, RI), !0
    }

    function fI(II, RI) {
      if (II.activeCamera) {
        const sI = RI.MULTIVIEW;
        RI.MULTIVIEW = null !== II.activeCamera.outputRenderTarget && II.activeCamera.outputRenderTarget.getViewCount() > 1, RI.MULTIVIEW != sI && RI.markAsUnprocessed()
      }
    }

    function YI(II, RI, sI) {
      const WI = RI.ORDER_INDEPENDENT_TRANSPARENCY,
        QI = RI.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      RI.ORDER_INDEPENDENT_TRANSPARENCY = II.useOrderIndependentTransparency && sI, RI.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !II.iJ().getCaps().textureFloatLinearFiltering, WI === RI.ORDER_INDEPENDENT_TRANSPARENCY && QI === RI.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || RI.markAsUnprocessed()
    }

    function UI(II, RI, sI) {
      const WI = RI.PREPASS;
      if (!RI._arePrePassDirty) return;
      const QI = [{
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
      if (II.prePassRenderer && II.prePassRenderer.enabled && sI) {
        RI.PREPASS = !0, RI.SCENE_MRT_COUNT = II.prePassRenderer.mrtCount, RI.PREPASS_NORMAL_WORLDSPACE = II.prePassRenderer.generateNormalsInWorldSpace, RI.PREPASS_COLOR = !0, RI.PREPASS_COLOR_INDEX = 0;
        for (let sI = 0; sI < QI.length; sI++) {
          const WI = II.prePassRenderer.getIndex(QI[sI].type); - 1 !== WI ? (RI[QI[sI].define] = !0, RI[QI[sI].index] = WI) : RI[QI[sI].define] = !1
        }
      } else {
        RI.PREPASS = !1;
        for (let II = 0; II < QI.length; II++) RI[QI[II].define] = !1
      }
      RI.PREPASS != WI && (RI.markAsUnprocessed(), RI.markAsImageProcessingDirty())
    }

    function GI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        OI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      QI && QI.push("Light" + II), TI || (RI.push("vLightData" + II, "vLightDiffuse" + II, "vLightSpecular" + II, "vLightDirection" + II, "vLightWidth" + II, "vLightHeight" + II, "vLightFalloff" + II, "vLightGround" + II, "vSliceData" + II, "vSliceRanges" + II, "lightMatrix" + II, "shadowsInfo" + II, "depthValues" + II), sI.push("shadowTexture" + II), sI.push("depthTexture" + II), RI.push("viewFrustumZ" + II, "cascadeBlendFactor" + II, "lightSizeUVCorrection" + II, "depthCorrection" + II, "penumbraDarkness" + II, "frustumLengths" + II), WI && (sI.push("projectionLightTexture" + II), RI.push("textureProjectionMatrix" + II)), eI && sI.push("iesLightTexture" + II), MI && sI.push("rectAreaLightEmissionTexture" + II), gI && (sI.push("lightDataTexture" + II), OI || sI.push("tileMaskTexture" + II)))
    }

    function uI(II, RI, sI) {
      const WI = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      sI && WI.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), II.push(...WI);
      RI.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function NI(II, RI, sI) {
      let WI, QI, TI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        eI = null;
      if (II.uniformsNames) {
        const gI = II;
        WI = gI.uniformsNames, QI = gI.uniformBuffersNames, RI = gI.samplers, sI = gI.defines, TI = gI.maxSimultaneousLights || 0, eI = gI.shaderLanguage ?? null
      } else WI = II, RI || (RI = []);
      for (let gI = 0; gI < TI && sI["LIGHT" + gI]; gI++) GI(gI, WI, RI, sI["PROJECTEDLIGHTTEXTURE" + gI], QI, !1, sI["IESLIGHTTEXTURE" + gI], sI["CLUSTLIGHT" + gI], sI["RECTAREALIGHTEMISSIONTEXTURE" + gI], 1 === eI);
      sI.NUM_MORPH_INFLUENCERS && (WI.push("morphTargetInfluences"), WI.push("morphTargetCount")), sI.BAKED_VERTEX_ANIMATION_TEXTURE && (WI.push("bakedVertexAnimationSettings"), WI.push("bakedVertexAnimationTextureSizeInverted"), WI.push("bakedVertexAnimationTime"), RI.push("bakedVertexAnimationTexture"))
    }

    function aI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      II.addUniform("vReflectionInfos", 2), II.addUniform("reflectionMatrix", 16), RI && II.addUniform("vReflectionMicrosurfaceInfos", 3), sI && (II.addUniform("vReflectionPosition", 3), II.addUniform("vReflectionSize", 3)), WI && (II.addUniform("vReflectionFilteringInfo", 2), II.addUniform("vReflectionDominantDirection", 3)), TI && II.addUniform("vReflectionColor", 3), QI && (II.addUniform("vSphericalL00", 3), II.addUniform("vSphericalL1_1", 3), II.addUniform("vSphericalL10", 3), II.addUniform("vSphericalL11", 3), II.addUniform("vSphericalL2_2", 3), II.addUniform("vSphericalL2_1", 3), II.addUniform("vSphericalL20", 3), II.addUniform("vSphericalL21", 3), II.addUniform("vSphericalL22", 3), II.addUniform("vSphericalX", 3), II.addUniform("vSphericalY", 3), II.addUniform("vSphericalZ", 3), II.addUniform("vSphericalXX_ZZ", 3), II.addUniform("vSphericalYY_ZZ", 3), II.addUniform("vSphericalZZ", 3), II.addUniform("vSphericalXY", 3), II.addUniform("vSphericalYZ", 3), II.addUniform("vSphericalZX", 3))
    }
  },
  43993: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(40244),
      QI = sI(43932);
    class TI extends QI.d {
      constructor(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(II, RI, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new WI.c, this._storeEffectOnSubMeshes = sI
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(II, RI) {
        return !!II && (!this._storeEffectOnSubMeshes || (!II.HZ || 0 === II.HZ.length || this.isReadyForSubMesh(II, II.HZ[0], RI)))
      }
      _isReadyForSubMesh(II) {
        const RI = II.materialDefines;
        return !(this.checkReadyOnEveryCall || !II.effect || !RI || RI._renderId !== this.rU().getRenderId())
      }
      bindOnlyWorldMatrix(II) {
        this._activeEffect.setMatrix("world", II)
      }
      bindOnlyNormalMatrix(II) {
        this._activeEffect.setMatrix("normalMatrix", II)
      }
      bind(II, RI) {
        RI && this.bindForSubMesh(II, RI, RI.HZ[0])
      }
      _afterBind(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(II, RI, sI), this.rU()._cachedEffect = RI, sI ? sI._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return sI._drawWrapper._forceRebindOnNextCall || II.isCachedMaterialInvalid(this, RI, WI)
      }
      dispose(II, RI, sI) {
        this._activeEffect = void 0, super.dispose(II, RI, sI)
      }
    }
  },
  44018: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => QI
    });
    const WI = new WeakMap;

    function QI(II) {
      const RI = II.getVertexBuffers();
      if (!RI) return null;
      let sI = WI.get(II);
      if (sI) {
        let II = !1;
        for (const WI in RI)
          if (!sI.has(WI)) {
            II = !0;
            break
          } if (!II) return sI
      } else sI = new Map, WI.set(II, sI);
      for (const WI in RI) {
        const II = RI[WI];
        if (II) {
          const RI = II.byteOffset,
            QI = II.byteStride,
            TI = II.type,
            eI = II.normalized;
          sI.set(WI, {
            offset: RI,
            stride: QI,
            type: TI,
            normalized: eI
          })
        }
      }
      return sI
    }

    function TI(II, RI) {
      RI.forEach(((RI, sI) => {
        const WI = `vp_${sI}_info`;
        II.setFloat4(WI, RI.offset, RI.stride, RI.type, RI.normalized ? 1 : 0)
      }))
    }
  },
  43959: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => MI
    });
    var WI = sI(43623),
      QI = sI(40244),
      TI = sI(43626);
    let eI = (() => {
      var II;
      let RI, sI, QI = [];
      return II = class {
        static extractMinAndMaxIndexed(II, RI, sI, WI, QI, TI) {
          for (let eI = sI; eI < sI + WI; eI++) {
            const sI = 3 * RI[eI],
              WI = II[sI],
              gI = II[sI + 1],
              MI = II[sI + 2];
            QI.minimizeInPlaceFromFloats(WI, gI, MI), TI.maximizeInPlaceFromFloats(WI, gI, MI)
          }
        }
        static extractMinAndMax(II, RI, sI, WI, QI, TI) {
          for (let eI = RI, gI = RI * WI; eI < RI + sI; eI++, gI += WI) {
            const RI = II[gI],
              sI = II[gI + 1],
              WI = II[gI + 2];
            QI.minimizeInPlaceFromFloats(RI, sI, WI), TI.maximizeInPlaceFromFloats(RI, sI, WI)
          }
        }
      }, (() => {
        const eI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [TI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], sI = [TI.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, WI.k)(II, null, RI, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: II => "extractMinAndMaxIndexed" in II,
            get: II => II.extractMinAndMaxIndexed
          },
          metadata: eI
        }, null, QI), (0, WI.k)(II, null, sI, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: II => "extractMinAndMax" in II,
            get: II => II.extractMinAndMax
          },
          metadata: eI
        }, null, QI), eI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eI
        }), (0, WI.l)(II, QI)
      })(), II
    })();

    function gI(II, RI, sI, WI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const gI = new QI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        MI = new QI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return eI.extractMinAndMaxIndexed(II, RI, sI, WI, gI, MI), TI && (gI.x -= gI.x * TI.x + TI.y, gI.y -= gI.y * TI.x + TI.y, gI.z -= gI.z * TI.x + TI.y, MI.x += MI.x * TI.x + TI.y, MI.y += MI.y * TI.x + TI.y, MI.z += MI.z * TI.x + TI.y), {
        minimum: gI,
        maximum: MI
      }
    }

    function MI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        TI = arguments.length > 4 ? arguments[4] : void 0;
      const gI = new QI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        MI = new QI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return TI || (TI = 3), eI.extractMinAndMax(II, RI, sI, TI, gI, MI), WI && (gI.x -= gI.x * WI.x + WI.y, gI.y -= gI.y * WI.x + WI.y, gI.z -= gI.z * WI.x + WI.y, MI.x += MI.x * WI.x + WI.y, MI.y += MI.y * WI.x + WI.y, MI.z += MI.z * WI.x + WI.y), {
        minimum: gI,
        maximum: MI
      }
    }
  },
  43939: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI
    });
    var WI, QI = sI(43774),
      TI = sI(43944),
      eI = sI(43951),
      gI = sI(43959),
      MI = sI(43965),
      OI = sI(43516);
    class lI {
      get materialDefines() {
        const II = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof II ? null : II
      }
      set materialDefines(II) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = II
      }
      _getDrawWrapper(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        II = II ?? this._engine.currentRenderPassId;
        let sI = this._drawWrappers[II];
        return !sI && RI && (this._drawWrappers[II] = sI = new MI.e(this._mesh.rU().iJ())), sI
      }
      _removeDrawWrapper(II) {
        let RI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[II]?.dispose(RI), this._drawWrappers[II] = void 0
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
      _setMainDrawWrapperOverride(II) {
        this._mainDrawWrapperOverride = II
      }
      setEffect(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const QI = this._drawWrapper;
        QI.setEffect(II, RI, WI), void 0 !== sI && (QI.materialContext = sI), II || (QI.defines = null, QI.materialContext = void 0)
      }
      resetDrawCache(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== II) return void this._removeDrawWrapper(II, !0, RI);
          for (const II of this._drawWrappers) II?.dispose(RI)
        }
        this._drawWrappers = []
      }
      static AddToMesh(II, RI, sI, WI, QI, TI, eI) {
        return new lI(II, RI, sI, WI, QI, TI, eI, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(II, RI, sI, WI, QI, TI, eI) {
        let gI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          MI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = II, this.verticesStart = RI, this.verticesCount = sI, this.indexStart = WI, this.indexCount = QI, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = TI, this._renderingMesh = eI || TI, MI && TI.HZ.push(this), this._engine = this._mesh.rU().iJ(), this.resetDrawCache(), this._trianglePlanes = [], this._id = TI.HZ.length - 1, gI && (this.refreshBoundingInfo(), TI.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      kN() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.kN() : this._boundingInfo
      }
      setBoundingInfo(II) {
        return this._boundingInfo = II, this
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
        const II = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return II || this._renderingMesh
      }
      tJ() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const RI = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!RI) return II && this._mesh.rU()._hasDefaultMaterial ? this._mesh.rU().defaultMaterial : null;
        if (this._isMultiMaterial(RI)) {
          const II = RI.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== II && (this._currentMaterial = II, this.resetDrawCache()), II
        }
        return RI
      }
      _isMultiMaterial(II) {
        return void 0 !== II.getSubMaterial
      }
      refreshBoundingInfo() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (II || (II = this._renderingMesh.getVerticesData(QI.i.PositionKind)), !II) return this._boundingInfo = this._mesh.kN(), this;
        const RI = this._renderingMesh.ceI();
        let sI;
        if (0 === this.indexStart && this.indexCount === RI.length) {
          const II = this._renderingMesh.kN();
          sI = {
            minimum: II.minimum.clone(),
            maximum: II.maximum.clone()
          }
        } else sI = (0, gI.e)(II, RI, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(sI.minimum, sI.maximum) : this._boundingInfo = new eI.e(sI.minimum, sI.maximum), this
      }
      _checkCollision(II) {
        return this.kN()._checkCollision(II)
      }
      updateBoundingInfo(II) {
        let RI = this.kN();
        return RI || (this.refreshBoundingInfo(), RI = this.kN()), RI && RI.update(II), this
      }
      isInFrustum(II) {
        const RI = this.kN();
        return !!RI && RI.isInFrustum(II, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(II) {
        const RI = this.kN();
        return !!RI && RI.isCompletelyInFrustum(II)
      }
      render(II) {
        return this._renderingMesh.render(this, II, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(II, RI) {
        if (!this._linesIndexBuffer) {
          const sI = 6 * Math.floor(this.indexCount / 3),
            WI = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(sI) : new Uint16Array(sI);
          let QI = 0;
          if (0 === II.length)
            for (let II = this.indexStart; II < this.indexStart + this.indexCount; II += 3) WI[QI++] = II, WI[QI++] = II + 1, WI[QI++] = II + 1, WI[QI++] = II + 2, WI[QI++] = II + 2, WI[QI++] = II;
          else
            for (let RI = this.indexStart; RI < this.indexStart + this.indexCount; RI += 3) WI[QI++] = II[RI], WI[QI++] = II[RI + 1], WI[QI++] = II[RI + 1], WI[QI++] = II[RI + 2], WI[QI++] = II[RI + 2], WI[QI++] = II[RI];
          this._linesIndexBuffer = RI.createIndexBuffer(WI), this._linesIndexCount = WI.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(II) {
        const RI = this.kN();
        return !!RI && II.intersectsBox(RI.boundingBox)
      }
      intersects(II, RI, sI, WI, QI) {
        const TI = this.tJ();
        if (!TI) return null;
        let eI = 3,
          gI = !1;
        switch (TI.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            eI = 1, gI = !0
        }
        return 4 === TI.fillMode ? sI.length ? this._intersectLines(II, RI, sI, this._mesh.intersectionThreshold, WI) : this._intersectUnIndexedLines(II, RI, sI, this._mesh.intersectionThreshold, WI) : !sI.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(II, RI, sI, WI, QI) : this._intersectTriangles(II, RI, sI, eI, gI, WI, QI)
      }
      _intersectLines(II, RI, sI, WI, QI) {
        let eI = null;
        for (let gI = this.indexStart; gI < this.indexStart + this.indexCount; gI += 2) {
          const MI = RI[sI[gI]],
            OI = RI[sI[gI + 1]],
            lI = II.intersectionSegment(MI, OI, WI);
          if (!(lI < 0) && ((QI || !eI || lI < eI.distance) && (eI = new TI.e(null, null, lI), eI.faceId = gI / 2, QI))) break
        }
        return eI
      }
      _intersectUnIndexedLines(II, RI, sI, WI, QI) {
        let eI = null;
        for (let gI = this.verticesStart; gI < this.verticesStart + this.verticesCount; gI += 2) {
          const sI = RI[gI],
            MI = RI[gI + 1],
            OI = II.intersectionSegment(sI, MI, WI);
          if (!(OI < 0) && ((QI || !eI || OI < eI.distance) && (eI = new TI.e(null, null, OI), eI.faceId = gI / 2, QI))) break
        }
        return eI
      }
      _intersectTriangles(II, RI, sI, WI, QI, TI, eI) {
        let gI = null,
          MI = -1;
        for (let OI = this.indexStart; OI < this.indexStart + this.indexCount - (3 - WI); OI += WI) {
          MI++;
          const WI = sI[OI],
            lI = sI[OI + 1],
            AI = sI[OI + 2];
          if (QI && 4294967295 === AI) {
            OI += 2;
            continue
          }
          const cI = RI[WI],
            zI = RI[lI],
            JI = RI[AI];
          if (!cI || !zI || !JI) continue;
          if (eI && !eI(cI, zI, JI, II, WI, lI, AI)) continue;
          const qI = II.intersectsTriangle(cI, zI, JI);
          if (qI) {
            if (qI.distance < 0) continue;
            if ((TI || !gI || qI.distance < gI.distance) && (gI = qI, gI.faceId = MI, TI)) break
          }
        }
        return gI
      }
      _intersectUnIndexedTriangles(II, RI, sI, WI, QI) {
        let TI = null;
        for (let eI = this.verticesStart; eI < this.verticesStart + this.verticesCount; eI += 3) {
          const sI = RI[eI],
            gI = RI[eI + 1],
            MI = RI[eI + 2];
          if (QI && !QI(sI, gI, MI, II, -1, -1, -1)) continue;
          const OI = II.intersectsTriangle(sI, gI, MI);
          if (OI) {
            if (OI.distance < 0) continue;
            if ((WI || !TI || OI.distance < TI.distance) && (TI = OI, TI.faceId = eI / 3, WI)) break
          }
        }
        return TI
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(II, RI) {
        const sI = new lI(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, II, RI, !1);
        if (!this.IsGlobal) {
          const II = this.kN();
          if (!II) return sI;
          sI._boundingInfo = new eI.e(II.minimum, II.maximum)
        }
        return sI
      }
      dispose() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.rU().iJ()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const RI = this._mesh.HZ.indexOf(this);
        this._mesh.HZ.splice(RI, 1), this.resetDrawCache(void 0, II)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(II, RI, sI, WI, QI) {
        let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = Number.MAX_VALUE,
          gI = -Number.MAX_VALUE;
        const MI = (QI || WI).ceI();
        for (let OI = RI; OI < RI + sI; OI++) {
          const II = MI[OI];
          II < eI && (eI = II), II > gI && (gI = II)
        }
        return new lI(II, eI, gI - eI + 1, RI, sI, WI, QI, TI)
      }
    }(WI = lI.prototype).projectToRef ?? (WI.projectToRef = (0, OI.h)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);