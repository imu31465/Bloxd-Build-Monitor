export const id = 310;
export const ids = [310];
export const modules = {
  43304: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    class Be {
      constructor(ee, Me, Pe) {
        this.bu = ee, this.bv = Me, this.distance = Pe, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43311: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(39564),
      fe = Pe(39549),
      Ee = Pe(39558);
    class Ne {
      constructor(ee, Me, Pe) {
        this.vectors = (0, Be.c)(8, fe.v.Zero), this.center = fe.v.Zero(), this.centerWorld = fe.v.Zero(), this.extendSize = fe.v.Zero(), this.extendSizeWorld = fe.v.Zero(), this.directions = (0, Be.c)(3, fe.v.Zero), this.vectorsWorld = (0, Be.c)(8, fe.v.Zero), this.minimumWorld = fe.v.Zero(), this.maximumWorld = fe.v.Zero(), this.minimum = fe.v.Zero(), this.maximum = fe.v.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ee, Me, Pe)
      }
      reConstruct(ee, Me, Pe) {
        const Be = ee.x,
          Ee = ee.y,
          Ne = ee.z,
          Qe = Me.x,
          Fe = Me.y,
          ge = Me.z,
          Ue = this.vectors;
        this.minimum.FPe(Be, Ee, Ne), this.maximum.FPe(Qe, Fe, ge), Ue[0].FPe(Be, Ee, Ne), Ue[1].FPe(Qe, Fe, ge), Ue[2].FPe(Qe, Ee, Ne), Ue[3].FPe(Be, Fe, Ne), Ue[4].FPe(Be, Ee, ge), Ue[5].FPe(Qe, Fe, Ne), Ue[6].FPe(Be, Fe, ge), Ue[7].FPe(Qe, Ee, ge), Me.addToRef(ee, this.center).scaleInPlace(.5), Me.subtractToRef(ee, this.extendSize).scaleInPlace(.5), this._worldMatrix = Pe || fe.e.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ee) {
        const Me = Ne._TmpVector3,
          Pe = this.maximum.subtractToRef(this.minimum, Me[0]),
          Be = Pe.length();
        Pe.normalizeFromLength(Be);
        const fe = Be * ee,
          Ee = Pe.scaleInPlace(.5 * fe),
          Qe = this.center.subtractToRef(Ee, Me[1]),
          Fe = this.center.addToRef(Ee, Me[2]);
        return this.reConstruct(Qe, Fe, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ee) {
        const Me = this.minimumWorld,
          Pe = this.maximumWorld,
          Be = this.directions,
          Ee = this.vectorsWorld,
          Ne = this.vectors;
        if (ee.isIdentity()) {
          Me.tV(this.minimum), Pe.tV(this.maximum);
          for (let ee = 0; ee < 8; ++ee) Ee[ee].tV(Ne[ee]);
          this.extendSizeWorld.tV(this.extendSize), this.centerWorld.tV(this.center)
        } else {
          Me.XMe(Number.MAX_VALUE), Pe.XMe(-Number.MAX_VALUE);
          for (let Be = 0; Be < 8; ++Be) {
            const Qe = Ee[Be];
            fe.v.TransformCoordinatesToRef(Ne[Be], ee, Qe), Me.minimizeInPlace(Qe), Pe.maximizeInPlace(Qe)
          }
          Pe.subtractToRef(Me, this.extendSizeWorld).scaleInPlace(.5), Pe.addToRef(Me, this.centerWorld).scaleInPlace(.5)
        }
        fe.v.FromArrayToRef(ee.m, 0, Be[0]), fe.v.FromArrayToRef(ee.m, 4, Be[1]), fe.v.FromArrayToRef(ee.m, 8, Be[2]), this._worldMatrix = ee
      }
      isInFrustum(ee) {
        return Ne.IsInFrustum(this.vectorsWorld, ee)
      }
      isCompletelyInFrustum(ee) {
        return Ne.IsCompletelyInFrustum(this.vectorsWorld, ee)
      }
      intersectsPoint(ee) {
        const Me = this.minimumWorld,
          Pe = this.maximumWorld,
          Be = Me.x,
          fe = Me.y,
          Ne = Me.z,
          Qe = Pe.x,
          Fe = Pe.y,
          ge = Pe.z,
          Ue = ee.x,
          Ke = ee.y,
          ke = ee.z,
          ie = -Ee.e;
        return !(Qe - Ue < ie || ie > Ue - Be) && (!(Fe - Ke < ie || ie > Ke - fe) && !(ge - ke < ie || ie > ke - Ne))
      }
      intersectsSphere(ee) {
        return Ne.IntersectsSphere(this.minimumWorld, this.maximumWorld, ee.centerWorld, ee.radiusWorld)
      }
      intersectsMinMax(ee, Me) {
        const Pe = this.minimumWorld,
          Be = this.maximumWorld,
          fe = Pe.x,
          Ee = Pe.y,
          Ne = Pe.z,
          Qe = Be.x,
          Fe = Be.y,
          ge = Be.z,
          Ue = ee.x,
          Ke = ee.y,
          ke = ee.z,
          ie = Me.x,
          de = Me.y,
          me = Me.z;
        return !(Qe < Ue || fe > ie) && (!(Fe < Ke || Ee > de) && !(ge < ke || Ne > me))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ee, Me) {
        return ee.intersectsMinMax(Me.minimumWorld, Me.maximumWorld)
      }
      static IntersectsSphere(ee, Me, Pe, Be) {
        const Ee = Ne._TmpVector3[0];
        fe.v.ClampToRef(Pe, ee, Me, Ee);
        return fe.v.DistanceSquared(Pe, Ee) <= Be * Be
      }
      static IsCompletelyInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; ++Pe) {
          const Be = Me[Pe];
          for (let Me = 0; Me < 8; ++Me)
            if (Be.dotCoordinate(ee[Me]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; ++Pe) {
          let Be = !0;
          const fe = Me[Pe];
          for (let Me = 0; Me < 8; ++Me)
            if (fe.dotCoordinate(ee[Me]) >= 0) {
              Be = !1;
              break
            } if (Be) return !1
        }
        return !0
      }
    }
    Ne._TmpVector3 = (0, Be.c)(3, fe.v.Zero)
  },
  43307: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke
    });
    var Be = Pe(39564),
      fe = Pe(39549),
      Ee = Pe(43311);
    class Ne {
      constructor(ee, Me, Pe) {
        this.center = fe.v.Zero(), this.centerWorld = fe.v.Zero(), this.minimum = fe.v.Zero(), this.maximum = fe.v.Zero(), this.reConstruct(ee, Me, Pe)
      }
      reConstruct(ee, Me, Pe) {
        this.minimum.tV(ee), this.maximum.tV(Me);
        const Be = fe.v.Distance(ee, Me);
        Me.addToRef(ee, this.center).scaleInPlace(.5), this.radius = .5 * Be, this._update(Pe || fe.e.IdentityReadOnly)
      }
      scale(ee) {
        const Me = Ne._TmpVector3,
          Pe = this.maximum.subtractToRef(this.minimum, Me[0]),
          Be = Pe.length();
        Pe.normalizeFromLength(Be);
        const fe = Be * ee,
          Ee = Pe.scaleInPlace(.5 * fe),
          Qe = this.center.subtractToRef(Ee, Me[1]),
          Fe = this.center.addToRef(Ee, Me[2]);
        return this.reConstruct(Qe, Fe, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ee) {
        if (ee.isIdentity()) this.centerWorld.tV(this.center), this.radiusWorld = this.radius;
        else {
          fe.v.TransformCoordinatesToRef(this.center, ee, this.centerWorld);
          const Me = Ne._TmpVector3[0];
          fe.v.TransformNormalFromFloatsToRef(1, 1, 1, ee, Me), this.radiusWorld = Math.max(Math.abs(Me.x), Math.abs(Me.y), Math.abs(Me.z)) * this.radius
        }
      }
      isInFrustum(ee) {
        const Me = this.centerWorld,
          Pe = this.radiusWorld;
        for (let Be = 0; Be < 6; Be++)
          if (ee[Be].dotCoordinate(Me) <= -Pe) return !1;
        return !0
      }
      isCenterInFrustum(ee) {
        const Me = this.centerWorld;
        for (let Pe = 0; Pe < 6; Pe++)
          if (ee[Pe].dotCoordinate(Me) < 0) return !1;
        return !0
      }
      intersectsPoint(ee) {
        const Me = fe.v.DistanceSquared(this.centerWorld, ee);
        return !(this.radiusWorld * this.radiusWorld < Me)
      }
      static Intersects(ee, Me) {
        const Pe = fe.v.DistanceSquared(ee.centerWorld, Me.centerWorld),
          Be = ee.radiusWorld + Me.radiusWorld;
        return !(Be * Be < Pe)
      }
      static CreateFromCenterAndRadius(ee, Me, Pe) {
        this._TmpVector3[0].tV(ee), this._TmpVector3[1].FPe(0, 0, Me), this._TmpVector3[2].tV(ee), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].wFe(this._TmpVector3[1]);
        const Be = new Ne(this._TmpVector3[0], this._TmpVector3[2]);
        return Be._worldMatrix = Pe || fe.e.Identity(), Be
      }
    }
    Ne._TmpVector3 = (0, Be.c)(3, fe.v.Zero);
    const Qe = {
        min: 0,
        max: 0
      },
      Fe = {
        min: 0,
        max: 0
      },
      ge = (ee, Me, Pe) => {
        const Be = fe.v.Dot(Me.centerWorld, ee),
          Ee = Math.abs(fe.v.Dot(Me.directions[0], ee)) * Me.extendSize.x + Math.abs(fe.v.Dot(Me.directions[1], ee)) * Me.extendSize.y + Math.abs(fe.v.Dot(Me.directions[2], ee)) * Me.extendSize.z;
        Pe.min = Be - Ee, Pe.max = Be + Ee
      },
      Ue = (ee, Me, Pe) => (ge(ee, Me, Qe), ge(ee, Pe, Fe), !(Qe.min > Fe.max || Fe.min > Qe.max));
    class Ke {
      constructor(ee, Me, Pe) {
        this._isLocked = !1, this.boundingBox = new Ee.e(ee, Me, Pe), this.GFe = new Ne(ee, Me, Pe)
      }
      reConstruct(ee, Me, Pe) {
        this.boundingBox.reConstruct(ee, Me, Pe), this.GFe.reConstruct(ee, Me, Pe)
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
      set isLocked(ee) {
        this._isLocked = ee
      }
      update(ee) {
        this._isLocked || (this.boundingBox._update(ee), this.GFe._update(ee))
      }
      centerOn(ee, Me) {
        const Pe = Ke._TmpVector3[0].tV(ee).wFe(Me),
          Be = Ke._TmpVector3[1].tV(ee).addInPlace(Me);
        return this.boundingBox.reConstruct(Pe, Be, this.boundingBox.getWorldMatrix()), this.GFe.reConstruct(Pe, Be, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ee) {
        const Me = fe.v.Minimize(this.minimum, ee),
          Pe = fe.v.Maximize(this.maximum, ee);
        return this.reConstruct(Me, Pe, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ee) {
        const Me = fe.o.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Me);
        const Pe = fe.o.qd[0];
        return fe.v.TransformCoordinatesToRef(ee.boundingBox.minimumWorld, Me, Pe), this.encapsulate(Pe), fe.v.TransformCoordinatesToRef(ee.boundingBox.maximumWorld, Me, Pe), this.encapsulate(Pe), this
      }
      scale(ee) {
        return this.boundingBox.scale(ee), this.GFe.scale(ee), this
      }
      isInFrustum(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Me || 3 === Me) && this.GFe.isCenterInFrustum(ee)) return !0;
        if (!this.GFe.isInFrustum(ee)) return !1;
        return !(1 !== Me && 3 !== Me) || this.boundingBox.isInFrustum(ee)
      }
      get diagonalLength() {
        const ee = this.boundingBox;
        return ee.maximumWorld.subtractToRef(ee.minimumWorld, Ke._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ee) {
        return this.boundingBox.isCompletelyInFrustum(ee)
      }
      _checkCollision(ee) {
        return ee._canDoCollision(this.GFe.centerWorld, this.GFe.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ee) {
        return !!this.GFe.centerWorld && (!!this.GFe.intersectsPoint(ee) && !!this.boundingBox.intersectsPoint(ee))
      }
      intersects(ee, Me) {
        if (!Ne.Intersects(this.GFe, ee.GFe)) return !1;
        if (!Ee.e.Intersects(this.boundingBox, ee.boundingBox)) return !1;
        if (!Me) return !0;
        const Pe = this.boundingBox,
          Be = ee.boundingBox;
        return !!Ue(Pe.directions[0], Pe, Be) && (!!Ue(Pe.directions[1], Pe, Be) && (!!Ue(Pe.directions[2], Pe, Be) && (!!Ue(Be.directions[0], Pe, Be) && (!!Ue(Be.directions[1], Pe, Be) && (!!Ue(Be.directions[2], Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[0], Be.directions[0]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[0], Be.directions[1]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[0], Be.directions[2]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[1], Be.directions[0]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[1], Be.directions[1]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[1], Be.directions[2]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[2], Be.directions[0]), Pe, Be) && (!!Ue(fe.v.Cross(Pe.directions[2], Be.directions[1]), Pe, Be) && !!Ue(fe.v.Cross(Pe.directions[2], Be.directions[2]), Pe, Be))))))))))))))
      }
    }
    Ke._TmpVector3 = (0, Be.c)(2, fe.v.Zero)
  },
  43338: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      e: () => Fe,
      g: () => Qe,
      k: () => Ne
    });
    var Be = Pe(43157),
      fe = Pe(39549);

    function Ee(ee) {
      -1 === ee.indexOf("vClipPlane") && ee.push("vClipPlane"), -1 === ee.indexOf("vClipPlane2") && ee.push("vClipPlane2"), -1 === ee.indexOf("vClipPlane3") && ee.push("vClipPlane3"), -1 === ee.indexOf("vClipPlane4") && ee.push("vClipPlane4"), -1 === ee.indexOf("vClipPlane5") && ee.push("vClipPlane5"), -1 === ee.indexOf("vClipPlane6") && ee.push("vClipPlane6")
    }

    function Ne(ee, Me, Pe) {
      const Be = !!(ee.clipPlane ?? Me.clipPlane),
        fe = !!(ee.clipPlane2 ?? Me.clipPlane2),
        Ee = !!(ee.clipPlane3 ?? Me.clipPlane3),
        Ne = !!(ee.clipPlane4 ?? Me.clipPlane4),
        Qe = !!(ee.clipPlane5 ?? Me.clipPlane5),
        Fe = !!(ee.clipPlane6 ?? Me.clipPlane6);
      Be && Pe.push("#define CLIPPLANE"), fe && Pe.push("#define CLIPPLANE2"), Ee && Pe.push("#define CLIPPLANE3"), Ne && Pe.push("#define CLIPPLANE4"), Qe && Pe.push("#define CLIPPLANE5"), Fe && Pe.push("#define CLIPPLANE6")
    }

    function Qe(ee, Me, Pe) {
      let Be = !1;
      const fe = !!(ee.clipPlane ?? Me.clipPlane),
        Ee = !!(ee.clipPlane2 ?? Me.clipPlane2),
        Ne = !!(ee.clipPlane3 ?? Me.clipPlane3),
        Qe = !!(ee.clipPlane4 ?? Me.clipPlane4),
        Fe = !!(ee.clipPlane5 ?? Me.clipPlane5),
        ge = !!(ee.clipPlane6 ?? Me.clipPlane6);
      return Pe.CLIPPLANE !== fe && (Pe.CLIPPLANE = fe, Be = !0), Pe.CLIPPLANE2 !== Ee && (Pe.CLIPPLANE2 = Ee, Be = !0), Pe.CLIPPLANE3 !== Ne && (Pe.CLIPPLANE3 = Ne, Be = !0), Pe.CLIPPLANE4 !== Qe && (Pe.CLIPPLANE4 = Qe, Be = !0), Pe.CLIPPLANE5 !== Fe && (Pe.CLIPPLANE5 = Fe, Be = !0), Pe.CLIPPLANE6 !== ge && (Pe.CLIPPLANE6 = ge, Be = !0), Be
    }

    function Fe(ee, Me, Pe) {
      let Be = Me.clipPlane ?? Pe.clipPlane;
      ge(ee, "vClipPlane", Be), Be = Me.clipPlane2 ?? Pe.clipPlane2, ge(ee, "vClipPlane2", Be), Be = Me.clipPlane3 ?? Pe.clipPlane3, ge(ee, "vClipPlane3", Be), Be = Me.clipPlane4 ?? Pe.clipPlane4, ge(ee, "vClipPlane4", Be), Be = Me.clipPlane5 ?? Pe.clipPlane5, ge(ee, "vClipPlane5", Be), Be = Me.clipPlane6 ?? Pe.clipPlane6, ge(ee, "vClipPlane6", Be)
    }

    function ge(ee, Me, Pe) {
      if (Pe) {
        const Ee = Be.b.oW()?.floatingOriginOffset || fe.v.ZeroReadOnly;
        ee.setFloat4(Me, Pe.normal.x, Pe.normal.y, Pe.normal.z, Pe.d + fe.v.Dot(Pe.normal, Ee))
      }
    }
  },
  43360: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ee, Me) {
        this._defines[ee] || (ee < this._currentRank && (this._currentRank = ee), ee > this._maxRank && (this._maxRank = ee), this._defines[ee] = new Array), this._defines[ee].push(Me)
      }
      addCPUSkinningFallback(ee, Me) {
        this._mesh = Me, ee < this._currentRank && (this._currentRank = ee), ee > this._maxRank && (this._maxRank = ee)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ee, Me) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ee = ee.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Me._bonesComputationForcedToCPU = !0;
          const Pe = this._mesh.oW();
          for (let ee = 0; ee < Pe.meshes.length; ee++) {
            const Be = Pe.meshes[ee];
            if (Be.material) {
              if (Be.computeBonesUsingShaders && 0 !== Be.numBoneInfluencers)
                if (Be.material.getEffect() === Me) Be.computeBonesUsingShaders = !1;
                else if (Be.aJ)
                for (const ee of Be.aJ) {
                  if (ee.effect === Me) {
                    Be.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && Be.computeBonesUsingShaders && Be.numBoneInfluencers > 0 && (Be.computeBonesUsingShaders = !1)
          }
        } else {
          const Me = this._defines[this._currentRank];
          if (Me)
            for (let Pe = 0; Pe < Me.length; Pe++) ee = ee.replace("#define " + Me[Pe], "");
          this._currentRank++
        }
        return ee
      }
    }
  },
  43297: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ue
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(43104),
      Ne = Pe(39579),
      Qe = Pe(39574),
      Fe = Pe(43302),
      ge = Pe(43134),
      Ue = Pe(41287),
      Ke = Pe(40253),
      ke = Pe(43322),
      ie = Pe(43032);
    let de = (() => {
      var ee;
      let Me, Pe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, de, me, Oe = [];
      return ee = class {
        constructor() {
          this._func = (0, Be.m)(this, Oe), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(ee) {
          this._func = ee
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(ee) {
          this._backFunc = ee
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(ee) {
          this._funcRef = ee
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(ee) {
          this._funcMask = ee
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(ee) {
          this._opStencilFail = ee
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(ee) {
          this._opDepthFail = ee
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(ee) {
          this._opStencilDepthPass = ee
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(ee) {
          this._backOpStencilFail = ee
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(ee) {
          this._backOpDepthFail = ee
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(ee) {
          this._backOpStencilDepthPass = ee
        }
        get mask() {
          return this._mask
        }
        set mask(ee) {
          this._mask = ee
        }
        get enabled() {
          return this._enabled
        }
        set enabled(ee) {
          this._enabled = ee
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(ee) {
          ie.e.Clone((() => ee), this)
        }
        serialize() {
          return ie.e.Serialize(this)
        }
        parse(ee, Me, Pe) {
          ie.e.Parse((() => this), ee, Me, Pe)
        }
      }, (() => {
        const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Ee = [(0, fe.L)()], Ne = [(0, fe.L)()], Qe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], Ue = [(0, fe.L)()], Ke = [(0, fe.L)()], ke = [(0, fe.L)()], de = [(0, fe.L)()], me = [(0, fe.L)()], (0, Be.j)(ee, null, Me, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ee => "func" in ee,
            get: ee => ee.func
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Pe, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ee => "backFunc" in ee,
            get: ee => ee.backFunc
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Ee, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ee => "funcRef" in ee,
            get: ee => ee.funcRef
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Ne, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "funcMask" in ee,
            get: ee => ee.funcMask
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Qe, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "opStencilFail" in ee,
            get: ee => ee.opStencilFail
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Fe, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "opDepthFail" in ee,
            get: ee => ee.opDepthFail
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, ge, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "opStencilDepthPass" in ee,
            get: ee => ee.opStencilDepthPass
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Ue, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpStencilFail" in ee,
            get: ee => ee.backOpStencilFail
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, Ke, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpDepthFail" in ee,
            get: ee => ee.backOpDepthFail
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, ke, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpStencilDepthPass" in ee,
            get: ee => ee.backOpStencilDepthPass
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, de, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ee => "mask" in ee,
            get: ee => ee.mask
          },
          metadata: ie
        }, null, Oe), (0, Be.j)(ee, null, me, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "enabled" in ee,
            get: ee => ee.enabled
          },
          metadata: ie
        }, null, Oe), ie && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ie
        })
      })(), ee
    })();
    var me = Pe(43331),
      Oe = Pe(42932),
      Re = Pe(42895);
    let ue = (() => {
      var ee;
      let Me, Pe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, qe = [],
        ze = [],
        pe = [],
        ce = [],
        je = [],
        se = [],
        he = [],
        te = [],
        eM = [],
        MM = [],
        PM = [],
        BM = [],
        fM = [],
        EM = [],
        NM = [],
        QM = [],
        FM = [],
        gM = [],
        UM = [],
        KM = [],
        kM = [],
        iM = [],
        dM = [],
        mM = [],
        OM = [],
        RM = [],
        uM = [],
        ZM = [],
        SM = [],
        rM = [],
        IM = [],
        DM = [],
        bM = [],
        vM = [],
        nM = [],
        AM = [],
        aM = [],
        oM = [],
        wM = [],
        JM = [],
        XM = [],
        lM = [],
        GM = [],
        VM = [],
        yM = [],
        LM = [],
        CM = [],
        WM = [],
        YM = [],
        TM = [],
        xM = [];
      return ee = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Me) {
          this._useVertexPulling !== Me && (this._useVertexPulling = Me, this.jBe(ee.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(ee) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(Me) {
          if (this._alpha === Me) return;
          const Pe = this._alpha;
          this._alpha = Me, 1 !== Pe && 1 !== Me || this.jBe(ee.MiscDirtyFlag + ee.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Me) {
          this._backFaceCulling !== Me && (this._backFaceCulling = Me, this.jBe(ee.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Me) {
          const Pe = Math.max(0, Math.min(0 | Me, 4));
          this._textureRepetitionMode !== Pe && (this._textureRepetitionMode = Pe, this.jBe(ee.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Me) {
          this._cullBackFaces !== Me && (this._cullBackFaces = Me, this.jBe(ee.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(ee) {
          this._blockDirtyMechanism !== ee && (this._blockDirtyMechanism = ee, ee || this.markDirty())
        }
        atomicMaterialsUpdate(ee) {
          this.blockDirtyMechanism = !0;
          try {
            ee(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(ee) {
          this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Ne.d), this._onBindObservable
        }
        set onBind(ee) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ee)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Ne.d), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Ne.d), this._onEffectCreatedObservable
        }
        set alphaMode(ee) {
          this._alphaMode[0] = ee
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[Pe] !== Me && (this._alphaMode[Pe] = Me, this.jBe(ee.TextureDirtyFlag))
        }
        set needDepthPrePass(ee) {
          this._needDepthPrePass !== ee && (this._needDepthPrePass = ee, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(Me) {
          this._fogEnabled !== Me && (this._fogEnabled = Me, this.jBe(ee.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case ee.WireFrameFillMode:
            case ee.LineListDrawMode:
            case ee.LineLoopDrawMode:
            case ee.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(Me) {
          this.fillMode = Me ? ee.WireFrameFillMode : ee.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ee.PointFillMode:
            case ee.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Me) {
          this.fillMode = Me ? ee.PointFillMode : ee.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Me) {
          this._fillMode !== Me && (this._fillMode = Me, this.jBe(ee.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ee) {
          const Me = this.oW().xd().getCaps().fragmentDepthSupported;
          ee && !Me && Ue.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ee && Me, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(ee) {
          this._isVertexOutputInvariant !== ee && (this._isVertexOutputInvariant = ee, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(ee) {
          this._drawWrapper = ee
        }
        constructor(Me, Pe, fe) {
          let Fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, Be.m)(this, qe), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Be.m)(this, ze, void 0), this.uniqueId = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, void 0)), this._loadedUniqueId = (0, Be.m)(this, je), this.name = (0, Be.m)(this, se, void 0), this.metadata = ((0, Be.m)(this, he), (0, Be.m)(this, te, null)), this._internalMetadata = (0, Be.m)(this, eM), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, Be.m)(this, MM, !1), this.checkReadyOnlyOnce = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, !1)), this.state = ((0, Be.m)(this, fM), (0, Be.m)(this, EM, "")), this._alpha = ((0, Be.m)(this, NM), (0, Be.m)(this, QM, 1)), this.inspectableCustomProperties = (0, Be.m)(this, FM), this._backFaceCulling = (0, Be.m)(this, gM, !0), this._textureRepetitionMode = ((0, Be.m)(this, UM), (0, Be.m)(this, KM, 0)), this.textureRepetitionHexTilingParams = ((0, Be.m)(this, kM), (0, Be.m)(this, iM, [1, .6, 7, .5])), this._cullBackFaces = ((0, Be.m)(this, dM), (0, Be.m)(this, mM, !0)), this._blockDirtyMechanism = ((0, Be.m)(this, OM), !1), this.sideOrientation = (0, Be.m)(this, RM, null), this.onCompiled = ((0, Be.m)(this, uM), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.zW = new Ne.d, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, Be.m)(this, ZM, [2]), this._needDepthPrePass = ((0, Be.m)(this, SM), (0, Be.m)(this, rM, !1)), this.disableDepthWrite = ((0, Be.m)(this, IM), (0, Be.m)(this, DM, !1)), this.disableColorWrite = ((0, Be.m)(this, bM), (0, Be.m)(this, vM, !1)), this.forceDepthWrite = ((0, Be.m)(this, nM), (0, Be.m)(this, AM, !1)), this.depthFunction = ((0, Be.m)(this, aM), (0, Be.m)(this, oM, 0)), this.separateCullingPass = ((0, Be.m)(this, wM), (0, Be.m)(this, JM, !1)), this._fogEnabled = ((0, Be.m)(this, XM), (0, Be.m)(this, lM, !0)), this.pointSize = ((0, Be.m)(this, GM), (0, Be.m)(this, VM, 1)), this.zOffset = ((0, Be.m)(this, yM), (0, Be.m)(this, LM, 0)), this.zOffsetUnits = ((0, Be.m)(this, CM), (0, Be.m)(this, WM, 0)), this.clipPlane = (0, Be.m)(this, YM), this.stencil = new de, this._isVertexOutputInvariant = (0, Be.m)(this, TM, ee.ForceVertexOutputInvariant), this._materialContext = (0, Be.m)(this, xM), this._useUBO = !1, this._fillMode = ee.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Me;
          const Ue = Pe || Qe.c.LastCreatedScene;
          Ue && (this._scene = Ue, this._dirtyCallbacks = {}, this._forceGLSL = Fe, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Me || Ee.f.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.xd().createMaterialContext(), this._drawWrapper = new ke.b(this._scene.xd(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new ge.c(this._scene.xd(), void 0, void 0, Me), this._useUBO = this.oW().xd().supportsUniformBuffers, this._createUniformBuffer(), fe || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ee.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ee = this.oW().xd();
          this._uniformBuffer?.dispose(), ee.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new ge.c(ee, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new ge.c(this._scene.xd(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(ee) {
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
        isReady(ee, Me) {
          return !0
        }
        isReadyForSubMesh(ee, Me, Pe) {
          const Be = Me.materialDefines;
          return !!Be && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Be, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        oW() {
          return this._scene
        }
        _getEffectiveOrientation(ee) {
          return null !== this.sideOrientation ? this.sideOrientation : ee.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(ee) {
          this._transparencyMode = ee
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === ee.MATERIAL_ALPHABLEND || this._transparencyMode === ee.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === ee.MATERIAL_ALPHATEST || this._transparencyMode === ee.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === ee.MATERIAL_OPAQUE || this._transparencyMode === ee.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(ee) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : ee.visibility < 1 || !this._disableAlphaBlending && (ee.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(ee) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(ee) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Pe = this.oW().meshes;
          for (const ee of Pe)
            if (ee.aJ)
              for (const Pe of ee.aJ)
                if (Pe.jd() === this)
                  for (const ee of Pe._drawWrappers) ee && this._materialContext === ee.materialContext && (ee._wasPreviouslyReady = !1, ee._wasPreviouslyUsingInstances = null, ee._forceRebindOnNextCall = Me);
          Me && this.jBe(ee.AllDirtyFlag)
        }
        _preBind(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Be = this._scene.xd(),
            fe = (null == Pe ? this.sideOrientation : Pe) === ee.ClockWiseSideOrientation,
            Ee = Me || this._getDrawWrapper();
          return (0, Oe.b)(Ee) && Ee.materialContext && (Ee.materialContext.useVertexPulling = this.useVertexPulling), Be.enableEffect(Ee), Be.setState(this.backFaceCulling, this.zOffset, !1, fe, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), fe
        }
        bind(ee, Me) {}
        buildUniformLayout() {
          const ee = this._uniformBuffer;
          this._eventInfo.ubo = ee, this._callbackPluginEventGeneric(8, this._eventInfo), ee.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ee, Me, Pe) {
          const Be = Pe._drawWrapper;
          this._eventInfo.subMesh = Pe, this._callbackPluginEventBindForSubMesh(this._eventInfo), Be._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ee) {}
        bindView(ee) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ee.setMatrix("view", this.oW().getViewMatrix())
        }
        bindViewProjection(ee) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ee.setMatrix("viewProjection", this.oW().getTransformMatrix()), ee.setMatrix("projection", this.oW().getProjectionMatrix()), ee.setMatrix("inverseProjection", this.oW().getInverseProjectionMatrix()))
        }
        bindEyePosition(ee, Me) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ee, Me)
        }
        _afterBind(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Me && (this._needToBindSceneUbo = !1, (0, me.v)(Me, this.oW().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ee ? ee.visibility : 1, this._onBindObservable && ee && this._onBindObservable.notifyObservers(ee), this.disableDepthWrite) {
            const ee = this._scene.xd();
            this._cachedDepthWriteState = ee.getDepthWrite(), ee.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ee = this._scene.xd();
            this._cachedColorWriteState = ee.getColorWrite(), ee.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ee = this._scene.xd();
            this._cachedDepthFunctionState = ee.getDepthFunction() || 0, ee.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.xd().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.xd().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.xd().setColorWrite(this._cachedColorWriteState)
          }
        }
        getAnimatables() {
          return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
        }
        getActiveTextures() {
          return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
        }
        hasTexture(ee) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = ee, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(ee) {
          return null
        }
        _clonePlugins(Me, Pe) {
          const Be = {};
          if (this._serializePlugins(Be), ee._ParsePlugins(Be, Me, this._scene, Pe), this.pluginManager)
            for (const ee of this.pluginManager._plugins) {
              const Pe = Me.pluginManager.getPlugin(ee.name);
              Pe && ee.copyTo(Pe)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ee = [];
            for (const Me in this.meshMap) {
              const Pe = this.meshMap[Me];
              Pe && ee.push(Pe)
            }
            return ee
          }
          return this._scene.meshes.filter((ee => ee.material === this))
        }
        forceCompilation(ee, Me, Pe, Be) {
          const fe = {
              clipPlane: !1,
              useInstances: !1,
              ...Pe
            },
            Ee = this.oW(),
            Ne = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Qe = () => {
            if (!this._scene || !this._scene.xd()) return;
            const Pe = Ee.clipPlane;
            if (fe.clipPlane && (Ee.clipPlane = new Ke.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let Pe = !0,
                Ee = null;
              if (ee.aJ) {
                const Me = new Fe.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
                Me.materialDefines && (Me.materialDefines._renderId = -1), this.isReadyForSubMesh(ee, Me, fe.useInstances) || (Me.effect && Me.effect.getCompilationError() && Me.effect.allFallbacksProcessed() ? Ee = Me.effect.getCompilationError() : (Pe = !1, setTimeout(Qe, 16)))
              }
              Pe && (this.allowShaderHotSwapping = Ne, Ee && Be && Be(Ee), Me && Me(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Ne, Me && Me(this)) : setTimeout(Qe, 16);
            fe.clipPlane && (Ee.clipPlane = Pe)
          };
          Qe()
        }
        async forceCompilationAsync(ee, Me) {
          return await new Promise(((Pe, Be) => {
            this.forceCompilation(ee, (() => {
              Pe()
            }), Me, (ee => {
              Be(ee)
            }))
          }))
        }
        jBe(Me) {
          this.oW().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ee._DirtyCallbackArray.length = 0, Me & ee.ImageProcessingDirtyFlag && ee._DirtyCallbackArray.push(ee._ImageProcessingDirtyCallBack), Me & ee.TextureDirtyFlag && ee._DirtyCallbackArray.push(ee._TextureDirtyCallBack), Me & ee.LightDirtyFlag && ee._DirtyCallbackArray.push(ee._LightsDirtyCallBack), Me & ee.FresnelDirtyFlag && ee._DirtyCallbackArray.push(ee._FresnelDirtyCallBack), Me & ee.AttributesDirtyFlag && ee._DirtyCallbackArray.push(ee._AttributeDirtyCallBack), Me & ee.MiscDirtyFlag && ee._DirtyCallbackArray.push(ee._MiscDirtyCallBack), Me & ee.PrePassDirtyFlag && ee._DirtyCallbackArray.push(ee._PrePassDirtyCallBack), ee._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ee._RunDirtyCallBacks), this.oW().resetCachedMaterial())
        }
        resetDrawCache() {
          const ee = this.oW().meshes;
          for (const Me of ee)
            if (Me.aJ)
              for (const ee of Me.aJ) ee.jd() === this && ee.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ee) {
          const Me = this.oW();
          if (Me.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const Pe = Me.meshes;
          for (const Be of Pe)
            if (Be.aJ)
              for (const Pe of Be.aJ) {
                if ((Pe.jd() || (Me._hasDefaultMaterial ? Me.defaultMaterial : null)) === this)
                  for (const Me of Pe._drawWrappers) Me && Me.defines && Me.defines.markAllAsDirty && this._materialContext === Me.materialContext && ee(Me.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.oW().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ee = this.oW().enablePrePassRenderer();
          ee && ee.jBe()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(ee._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(ee._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(ee._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(ee._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ee._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(ee._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(ee._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(ee._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(ee._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(ee._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const ee = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.zW.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ee)
            }))
          }
        }
        setPrePassRenderer(ee) {
          return !1
        }
        dispose(ee, Me, Pe) {
          const Be = this.oW();
          if (Be.stopAnimation(this), Be.freeProcessedMaterials(), Be.removeMaterial(this), this._eventInfo.forceDisposeTextures = Me, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ee = this._parentContainer.materials.indexOf(this);
            ee > -1 && this._parentContainer.materials.splice(ee, 1), this._parentContainer = null
          }
          if (!0 !== Pe)
            if (this.meshMap)
              for (const fe in this.meshMap) {
                const ee = this.meshMap[fe];
                this._disposeMeshResources(ee)
              } else {
                const ee = Be.meshes;
                for (const Me of ee) this._disposeMeshResources(Me)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.zW.notifyObservers(this), this.zW.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ee) {
          if (!ee) return;
          const Me = ee.geometry,
            Pe = ee._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ee.aJ && Pe)
              for (const Be of ee.aJ) {
                const ee = Be._drawWrappers;
                for (let fe = 0; fe < ee.length; fe++) {
                  const Ee = ee[fe]?.effect;
                  if (!Ee) continue;
                  Pe[fe] === this && (Me?._releaseVertexArrayObject(Ee), Be._removeDrawWrapper(fe, !0, !0))
                }
              }
          } else Me?._releaseVertexArrayObject(this._drawWrapper.effect);
          ee.material !== this || ee.Bge || (ee.material = null)
        }
        serialize() {
          const ee = ie.e.Serialize(this);
          return ee.stencil = this.stencil.serialize(), ee.uniqueId = this.uniqueId, this._serializePlugins(ee), ee
        }
        _serializePlugins(ee) {
          if (ee.plugins = {}, this.pluginManager)
            for (const Me of this.pluginManager._plugins) Me.doNotSerialize || (ee.plugins[Me.getClassName()] = Me.serialize())
        }
        static ParseAlphaMode(ee, Me) {
          void 0 !== ee._alphaMode ? Me._alphaMode = Array.isArray(ee._alphaMode) ? [...ee._alphaMode] : [ee._alphaMode] : void 0 !== ee.alphaMode ? Me._alphaMode = Array.isArray(ee.alphaMode) ? [...ee.alphaMode] : [ee.alphaMode] : Me._alphaMode = [2]
        }
        static Parse(Me, Pe, Be) {
          if (Me.customType) {
            if ("BABYLON.PBRMaterial" === Me.customType && Me.overloadedAlbedo && (Me.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Ue.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Me.customType = "BABYLON.StandardMaterial";
          const fe = Ee.f.Instantiate(Me.customType).Parse(Me, Pe, Be);
          return fe._loadedUniqueId = Me.uniqueId, ee.ParseAlphaMode(Me, fe), fe
        }
        static _ParsePlugins(ee, Me, Pe, Be) {
          if (ee.plugins)
            for (const fe in ee.plugins) {
              const Ne = ee.plugins[fe];
              let Qe = Me.pluginManager?.getPlugin(Ne.name);
              if (!Qe) {
                const ee = Ee.f.Instantiate("BABYLON." + fe);
                ee && (Qe = new ee(Me))
              }
              Qe?.parse(Ne, Pe, Be)
            }
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)("alpha")], De = [(0, fe.L)("backFaceCulling")], be = [(0, fe.L)("textureRepetitionMode")], ve = [(0, fe.L)("textureRepetitionHexTilingParams")], ne = [(0, fe.L)("cullBackFaces")], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], we = [(0, fe.L)()], Je = [(0, fe.L)()], Xe = [(0, fe.L)()], le = [(0, fe.L)()], Ge = [(0, fe.L)()], Ve = [(0, fe.L)("fogEnabled")], ye = [(0, fe.L)()], Le = [(0, fe.L)()], Ce = [(0, fe.L)()], We = [(0, fe.L)()], Ye = [(0, fe.L)()], Te = [(0, fe.L)()], xe = [(0, fe.L)()], He = [(0, fe.L)()], (0, Be.j)(ee, null, We, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ee => "pointsCloud" in ee,
            get: ee => ee.pointsCloud
          },
          metadata: Ee
        }, null, qe), (0, Be.j)(ee, null, Ye, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "fillMode" in ee,
            get: ee => ee.fillMode
          },
          metadata: Ee
        }, null, qe), (0, Be.j)(ee, null, Te, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLogarithmicDepth" in ee,
            get: ee => ee.useLogarithmicDepth
          },
          metadata: Ee
        }, null, qe), (0, Be.j)(ee, null, He, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "transparencyMode" in ee,
            get: ee => ee.transparencyMode
          },
          metadata: Ee
        }, null, qe), (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Me) => {
              ee.id = Me
            }
          },
          metadata: Ee
        }, ze, pe), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Me) => {
              ee.uniqueId = Me
            }
          },
          metadata: Ee
        }, ce, je), (0, Be.j)(null, null, Re, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Me) => {
              ee.name = Me
            }
          },
          metadata: Ee
        }, se, he), (0, Be.j)(null, null, ue, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Me) => {
              ee.metadata = Me
            }
          },
          metadata: Ee
        }, te, eM), (0, Be.j)(null, null, Ze, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ee => "checkReadyOnEveryCall" in ee,
            get: ee => ee.checkReadyOnEveryCall,
            set: (ee, Me) => {
              ee.checkReadyOnEveryCall = Me
            }
          },
          metadata: Ee
        }, MM, PM), (0, Be.j)(null, null, Se, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ee => "checkReadyOnlyOnce" in ee,
            get: ee => ee.checkReadyOnlyOnce,
            set: (ee, Me) => {
              ee.checkReadyOnlyOnce = Me
            }
          },
          metadata: Ee
        }, BM, fM), (0, Be.j)(null, null, re, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ee => "state" in ee,
            get: ee => ee.state,
            set: (ee, Me) => {
              ee.state = Me
            }
          },
          metadata: Ee
        }, EM, NM), (0, Be.j)(null, null, Ie, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "_alpha" in ee,
            get: ee => ee._alpha,
            set: (ee, Me) => {
              ee._alpha = Me
            }
          },
          metadata: Ee
        }, QM, FM), (0, Be.j)(null, null, De, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ee => "_backFaceCulling" in ee,
            get: ee => ee._backFaceCulling,
            set: (ee, Me) => {
              ee._backFaceCulling = Me
            }
          },
          metadata: Ee
        }, gM, UM), (0, Be.j)(null, null, be, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_textureRepetitionMode" in ee,
            get: ee => ee._textureRepetitionMode,
            set: (ee, Me) => {
              ee._textureRepetitionMode = Me
            }
          },
          metadata: Ee
        }, KM, kM), (0, Be.j)(null, null, ve, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRepetitionHexTilingParams" in ee,
            get: ee => ee.textureRepetitionHexTilingParams,
            set: (ee, Me) => {
              ee.textureRepetitionHexTilingParams = Me
            }
          },
          metadata: Ee
        }, iM, dM), (0, Be.j)(null, null, ne, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ee => "_cullBackFaces" in ee,
            get: ee => ee._cullBackFaces,
            set: (ee, Me) => {
              ee._cullBackFaces = Me
            }
          },
          metadata: Ee
        }, mM, OM), (0, Be.j)(null, null, Ae, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ee => "sideOrientation" in ee,
            get: ee => ee.sideOrientation,
            set: (ee, Me) => {
              ee.sideOrientation = Me
            }
          },
          metadata: Ee
        }, RM, uM), (0, Be.j)(null, null, ae, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_alphaMode" in ee,
            get: ee => ee._alphaMode,
            set: (ee, Me) => {
              ee._alphaMode = Me
            }
          },
          metadata: Ee
        }, ZM, SM), (0, Be.j)(null, null, oe, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ee => "_needDepthPrePass" in ee,
            get: ee => ee._needDepthPrePass,
            set: (ee, Me) => {
              ee._needDepthPrePass = Me
            }
          },
          metadata: Ee
        }, rM, IM), (0, Be.j)(null, null, we, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableDepthWrite" in ee,
            get: ee => ee.disableDepthWrite,
            set: (ee, Me) => {
              ee.disableDepthWrite = Me
            }
          },
          metadata: Ee
        }, DM, bM), (0, Be.j)(null, null, Je, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableColorWrite" in ee,
            get: ee => ee.disableColorWrite,
            set: (ee, Me) => {
              ee.disableColorWrite = Me
            }
          },
          metadata: Ee
        }, vM, nM), (0, Be.j)(null, null, Xe, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceDepthWrite" in ee,
            get: ee => ee.forceDepthWrite,
            set: (ee, Me) => {
              ee.forceDepthWrite = Me
            }
          },
          metadata: Ee
        }, AM, aM), (0, Be.j)(null, null, le, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ee => "depthFunction" in ee,
            get: ee => ee.depthFunction,
            set: (ee, Me) => {
              ee.depthFunction = Me
            }
          },
          metadata: Ee
        }, oM, wM), (0, Be.j)(null, null, Ge, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "separateCullingPass" in ee,
            get: ee => ee.separateCullingPass,
            set: (ee, Me) => {
              ee.separateCullingPass = Me
            }
          },
          metadata: Ee
        }, JM, XM), (0, Be.j)(null, null, Ve, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "_fogEnabled" in ee,
            get: ee => ee._fogEnabled,
            set: (ee, Me) => {
              ee._fogEnabled = Me
            }
          },
          metadata: Ee
        }, lM, GM), (0, Be.j)(null, null, ye, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ee => "pointSize" in ee,
            get: ee => ee.pointSize,
            set: (ee, Me) => {
              ee.pointSize = Me
            }
          },
          metadata: Ee
        }, VM, yM), (0, Be.j)(null, null, Le, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "zOffset" in ee,
            get: ee => ee.zOffset,
            set: (ee, Me) => {
              ee.zOffset = Me
            }
          },
          metadata: Ee
        }, LM, CM), (0, Be.j)(null, null, Ce, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ee => "zOffsetUnits" in ee,
            get: ee => ee.zOffsetUnits,
            set: (ee, Me) => {
              ee.zOffsetUnits = Me
            }
          },
          metadata: Ee
        }, WM, YM), (0, Be.j)(null, null, xe, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ee => "_isVertexOutputInvariant" in ee,
            get: ee => ee._isVertexOutputInvariant,
            set: (ee, Me) => {
              ee._isVertexOutputInvariant = Me
            }
          },
          metadata: Ee
        }, TM, xM), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee.TriangleFillMode = 0, ee.WireFrameFillMode = 1, ee.PointFillMode = 2, ee.PointListDrawMode = 3, ee.LineListDrawMode = 4, ee.LineLoopDrawMode = 5, ee.LineStripDrawMode = 6, ee.TriangleStripDrawMode = 7, ee.TriangleFanDrawMode = 8, ee.ClockWiseSideOrientation = 0, ee.CounterClockWiseSideOrientation = 1, ee.ImageProcessingDirtyFlag = 64, ee.TextureDirtyFlag = 1, ee.LightDirtyFlag = 2, ee.FresnelDirtyFlag = 4, ee.AttributesDirtyFlag = 8, ee.MiscDirtyFlag = 16, ee.PrePassDirtyFlag = 32, ee.AllDirtyFlag = 127, ee.MATERIAL_OPAQUE = 0, ee.MATERIAL_ALPHATEST = 1, ee.MATERIAL_ALPHABLEND = 2, ee.MATERIAL_ALPHATESTANDBLEND = 3, ee.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ee.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ee.LIGHTFALLOFF_PHYSICAL = 0, ee.LIGHTFALLOFF_GLTF = 1, ee.LIGHTFALLOFF_STANDARD = 2, ee.OnEventObservable = new Ne.d, ee.ForceVertexOutputInvariant = !1, ee._AllDirtyCallBack = ee => ee.markAllAsDirty(), ee._ImageProcessingDirtyCallBack = ee => ee.markAsImageProcessingDirty(), ee._TextureDirtyCallBack = ee => ee.markAsTexturesDirty(), ee._FresnelDirtyCallBack = ee => ee.markAsFresnelDirty(), ee._MiscDirtyCallBack = ee => ee.markAsMiscDirty(), ee._PrePassDirtyCallBack = ee => ee.markAsPrePassDirty(), ee._LightsDirtyCallBack = ee => ee.markAsLightDirty(), ee._AttributeDirtyCallBack = ee => ee.markAsAttributesDirty(), ee._FresnelAndMiscDirtyCallBack = Me => {
        ee._FresnelDirtyCallBack(Me), ee._MiscDirtyCallBack(Me)
      }, ee._TextureAndMiscDirtyCallBack = Me => {
        ee._TextureDirtyCallBack(Me), ee._MiscDirtyCallBack(Me)
      }, ee._DirtyCallbackArray = [], ee._RunDirtyCallBacks = Me => {
        for (const Pe of ee._DirtyCallbackArray) Pe(Me)
      }, ee
    })();
    Object.getOwnPropertyDescriptor(ue.prototype, "pluginManager") || Object.defineProperty(ue.prototype, "pluginManager", (0, Re.f)("Material", "pluginManager"))
  },
  43347: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(42912);
    class fe {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ee) {
        this._DiffuseTextureEnabled !== ee && (this._DiffuseTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ee) {
        this._BaseWeightTextureEnabled !== ee && (this._BaseWeightTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ee) {
        this._BaseDiffuseRoughnessTextureEnabled !== ee && (this._BaseDiffuseRoughnessTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ee) {
        this._DetailTextureEnabled !== ee && (this._DetailTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ee) {
        this._DecalMapEnabled !== ee && (this._DecalMapEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ee) {
        this._AmbientTextureEnabled !== ee && (this._AmbientTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ee) {
        this._OpacityTextureEnabled !== ee && (this._OpacityTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ee) {
        this._ReflectionTextureEnabled !== ee && (this._ReflectionTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ee) {
        this._EmissiveTextureEnabled !== ee && (this._EmissiveTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ee) {
        this._SpecularTextureEnabled !== ee && (this._SpecularTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ee) {
        this._BumpTextureEnabled !== ee && (this._BumpTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ee) {
        this._LightmapTextureEnabled !== ee && (this._LightmapTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ee) {
        this._RefractionTextureEnabled !== ee && (this._RefractionTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ee) {
        this._ColorGradingTextureEnabled !== ee && (this._ColorGradingTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ee) {
        this._FresnelEnabled !== ee && (this._FresnelEnabled = ee, Be.b.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ee) {
        this._ClearCoatTextureEnabled !== ee && (this._ClearCoatTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ee) {
        this._ClearCoatBumpTextureEnabled !== ee && (this._ClearCoatBumpTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ee) {
        this._ClearCoatTintTextureEnabled !== ee && (this._ClearCoatTintTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ee) {
        this._SheenTextureEnabled !== ee && (this._SheenTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ee) {
        this._AnisotropicTextureEnabled !== ee && (this._AnisotropicTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ee) {
        this._ThicknessTextureEnabled !== ee && (this._ThicknessTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ee) {
        this._RefractionIntensityTextureEnabled !== ee && (this._RefractionIntensityTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ee) {
        this._TranslucencyIntensityTextureEnabled !== ee && (this._TranslucencyIntensityTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ee) {
        this._TranslucencyColorTextureEnabled !== ee && (this._TranslucencyColorTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ee) {
        this._IridescenceTextureEnabled !== ee && (this._IridescenceTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
      }
    }
    fe._DiffuseTextureEnabled = !0, fe._BaseWeightTextureEnabled = !0, fe._BaseDiffuseRoughnessTextureEnabled = !0, fe._DetailTextureEnabled = !0, fe._DecalMapEnabled = !0, fe._AmbientTextureEnabled = !0, fe._OpacityTextureEnabled = !0, fe._ReflectionTextureEnabled = !0, fe._EmissiveTextureEnabled = !0, fe._SpecularTextureEnabled = !0, fe._BumpTextureEnabled = !0, fe._LightmapTextureEnabled = !0, fe._RefractionTextureEnabled = !0, fe._ColorGradingTextureEnabled = !0, fe._FresnelEnabled = !0, fe._ClearCoatTextureEnabled = !0, fe._ClearCoatBumpTextureEnabled = !0, fe._ClearCoatTintTextureEnabled = !0, fe._SheenTextureEnabled = !0, fe._AnisotropicTextureEnabled = !0, fe._ThicknessTextureEnabled = !0, fe._RefractionIntensityTextureEnabled = !0, fe._TranslucencyIntensityTextureEnabled = !0, fe._TranslucencyColorTextureEnabled = !0, fe._IridescenceTextureEnabled = !0
  },
  43331: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => oe,
      E: () => re,
      H: () => Ae,
      I: () => ae,
      K: () => ie,
      N: () => ke,
      R: () => Ye,
      U: () => Ve,
      V: () => le,
      Y: () => Xe,
      ab: () => Ze,
      db: () => we,
      e: () => Je,
      eb: () => Te,
      h: () => Ie,
      hb: () => xe,
      j: () => Ke,
      kb: () => He,
      l: () => Re,
      n: () => ue,
      o: () => ne,
      ob: () => ce,
      pb: () => ze,
      r: () => Fe,
      rb: () => pe,
      t: () => me,
      v: () => Oe,
      vb: () => de,
      y: () => Se
    });
    var Be = Pe(41287),
      fe = Pe(39574),
      Ee = Pe(43197),
      Ne = Pe(43338),
      Qe = Pe(43347);

    function Fe(ee, Me, Pe) {
      if (!ee || ee.LOGARITHMICDEPTH || ee.indexOf && ee.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ee = Pe.activeCamera;
        1 === ee.mode && Be.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Me.setFloat("logarithmicDepthConstant", 2 / (Math.log(ee.maxZ + 1) / Math.LN2))
      }
    }
    const ge = {
        r: 0,
        g: 0,
        b: 0
      },
      Ue = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      Pe && ee.fogEnabled && (!Me || Me.applyFog) && 0 !== ee.fogMode && (Pe.setFloat4("vFogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), Be ? (ee.fogColor.toLinearSpaceToRef(ge, ee.xd().useExactSrgbConversions), Pe.setColor3("vFogColor", ge)) : Pe.setColor3("vFogColor", ee.fogColor))
    }

    function ke(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
      const Ke = ee.numMaxInfluencers || ee.numInfluencers;
      return Ke <= 0 ? 0 : (Me.push("#define MORPHTARGETS"), ee.hasPositions && Me.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ee.hasNormals && Me.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ee.hasTangents && Me.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ee.hasUVs && Me.push("#define MORPHTARGETTEXTURE_HASUVS"), ee.hasUV2s && Me.push("#define MORPHTARGETTEXTURE_HASUV2S"), ee.hasColors && Me.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ee.supportsPositions && fe && Me.push("#define MORPHTARGETS_POSITION"), ee.supportsNormals && Ee && Me.push("#define MORPHTARGETS_NORMAL"), ee.supportsTangents && Ne && Me.push("#define MORPHTARGETS_TANGENT"), ee.supportsUVs && Qe && Me.push("#define MORPHTARGETS_UV"), ee.supportsUV2s && Fe && Me.push("#define MORPHTARGETS_UV2"), ee.supportsColors && ge && Me.push("#define MORPHTARGETS_COLOR"), Me.push("#define NUM_MORPH_INFLUENCERS " + Ke), ee.isUsingTextureForTargets && Me.push("#define MORPHTARGETS_TEXTURE"), Ue.NUM_MORPH_INFLUENCERS = Ke, Ue.NORMAL = Ee, Ue.TANGENT = Ne, Ue.UV = Qe, Ue.UV2 = Fe, Ue.COLOR = ge, ie(Pe, Be, Ue, fe), Ke)
    }

    function ie(ee, Me, Pe) {
      let Ee = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ne = Pe.NUM_MORPH_INFLUENCERS;
      if (Ne > 0 && fe.c.LastCreatedEngine) {
        const Qe = fe.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          Fe = Me.morphTargetManager;
        if (Fe?.isUsingTextureForTargets) return;
        const ge = Fe && Fe.supportsPositions && Ee,
          Ue = Fe && Fe.supportsNormals && Pe.NORMAL,
          Ke = Fe && Fe.supportsTangents && Pe.TANGENT,
          ke = Fe && Fe.supportsUVs && Pe.UV1,
          ie = Fe && Fe.supportsUV2s && Pe.UV2,
          de = Fe && Fe.supportsColors && Pe.VERTEXCOLOR;
        for (let Pe = 0; Pe < Ne; Pe++) ge && ee.push("position" + Pe), Ue && ee.push("normal" + Pe), Ke && ee.push("tangent" + Pe), ke && ee.push("uv_" + Pe), ie && ee.push("uv2_" + Pe), de && ee.push("color" + Pe), ee.length > Qe && Be.d.Error("Cannot add more vertex attributes for mesh " + Me.name)
      }
    }

    function de(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ee.push("world0"), ee.push("world1"), ee.push("world2"), ee.push("world3"), Me && (ee.push("previousWorld0"), ee.push("previousWorld1"), ee.push("previousWorld2"), ee.push("previousWorld3"))
    }

    function me(ee, Me) {
      const Pe = ee.morphTargetManager;
      ee && Pe && Me.setFloatArray("morphTargetInfluences", Pe.influences)
    }

    function Oe(ee, Me) {
      Me.bindToEffect(ee, "Scene")
    }

    function Re(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        ge = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ue = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Ke = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        ke = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ee.texturesEnabled && fe && Qe.e.ReflectionTextureEnabled) {
        if (Pe.pMe("reflectionMatrix", fe.getReflectionTextureMatrix()), Pe.updateFloat2("vReflectionInfos", fe.level * ee.iblIntensity, ke), Fe && fe.boundingBoxSize) {
          const ee = fe;
          Pe.updateVector3("vReflectionPosition", ee.boundingBoxPosition), Pe.updateVector3("vReflectionSize", ee.boundingBoxSize)
        }
        if (Ee) {
          const ee = fe.getSize().width;
          Pe.updateFloat2("vReflectionFilteringInfo", ee, Math.log2(ee))
        }
        if (Ue && !Me.USEIRRADIANCEMAP) {
          const ee = fe.sphericalPolynomial;
          if (Me.USESPHERICALFROMREFLECTIONMAP && ee)
            if (Me.SPHERICAL_HARMONICS) {
              const Me = ee.preScaledHarmonics;
              Pe.updateVector3("vSphericalL00", Me.l00), Pe.updateVector3("vSphericalL1_1", Me.l1_1), Pe.updateVector3("vSphericalL10", Me.l10), Pe.updateVector3("vSphericalL11", Me.l11), Pe.updateVector3("vSphericalL2_2", Me.l2_2), Pe.updateVector3("vSphericalL2_1", Me.l2_1), Pe.updateVector3("vSphericalL20", Me.l20), Pe.updateVector3("vSphericalL21", Me.l21), Pe.updateVector3("vSphericalL22", Me.l22)
            } else Pe.updateFloat3("vSphericalX", ee.x.x, ee.x.y, ee.x.z), Pe.updateFloat3("vSphericalY", ee.y.x, ee.y.y, ee.y.z), Pe.updateFloat3("vSphericalZ", ee.z.x, ee.z.y, ee.z.z), Pe.updateFloat3("vSphericalXX_ZZ", ee.xx.x - ee.zz.x, ee.xx.y - ee.zz.y, ee.xx.z - ee.zz.z), Pe.updateFloat3("vSphericalYY_ZZ", ee.yy.x - ee.zz.x, ee.yy.y - ee.zz.y, ee.yy.z - ee.zz.z), Pe.updateFloat3("vSphericalZZ", ee.zz.x, ee.zz.y, ee.zz.z), Pe.updateFloat3("vSphericalXY", ee.xy.x, ee.xy.y, ee.xy.z), Pe.updateFloat3("vSphericalYZ", ee.yz.x, ee.yz.y, ee.yz.z), Pe.updateFloat3("vSphericalZX", ee.zx.x, ee.zx.y, ee.zx.z)
        } else ge && Me.USEIRRADIANCEMAP && Me.USE_IRRADIANCE_DOMINANT_DIRECTION && fe.irradianceTexture && Pe.updateVector3("vReflectionDominantDirection", fe.irradianceTexture._dominantDirection);
        Ne && Pe.updateFloat3("vReflectionMicrosurfaceInfos", fe.getSize().width, fe.lodGenerationScale, fe.lodGenerationOffset)
      }
      Ke && Pe.updateColor3("vReflectionColor", Be)
    }

    function ue(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Be && Qe.e.ReflectionTextureEnabled) {
        Me.LODBASEDMICROSFURACE ? Pe.setTexture("reflectionSampler", Be) : (Pe.setTexture("reflectionSampler", Be._lodTextureMid || Be), Pe.setTexture("reflectionSamplerLow", Be._lodTextureLow || Be), Pe.setTexture("reflectionSamplerHigh", Be._lodTextureHigh || Be)), Me.USEIRRADIANCEMAP && Pe.setTexture("irradianceSampler", Be.irradianceTexture);
        const Ee = ee.iblCdfGenerator;
        fe && Ee && Pe.setTexture("icdfSampler", Ee.getIcdfTexture())
      }
    }

    function Ze(ee, Me, Pe) {
      Me._needUVs = !0, Me[Pe] = !0, ee.optimizeUVAllocation && ee.getTextureMatrix().isIdentityAs3x2() ? (Me[Pe + "DIRECTUV"] = ee.coordinatesIndex + 1, Me["MAINUV" + (ee.coordinatesIndex + 1)] = !0) : Me[Pe + "DIRECTUV"] = 0
    }

    function Se(ee, Me, Pe) {
      const Be = ee.getTextureMatrix();
      Me.pMe(Pe + "Matrix", Be)
    }

    function re(ee, Me, Pe) {
      Pe.BAKED_VERTEX_ANIMATION_TEXTURE && Pe.INSTANCES && ee.push("bakedVertexAnimationSettingsInstanced")
    }

    function Ie(ee, Me, Pe) {
      var Be;
      if (Me && ee && (ee.computeBonesUsingShaders && Me._bonesComputationForcedToCPU && (ee.computeBonesUsingShaders = !1), ee.useBones && ee.computeBonesUsingShaders && ee.skeleton)) {
        const fe = ee.skeleton;
        if (fe.isUsingTextureForMatrices && Me.getUniformIndex("boneTextureInfo") > -1) {
          const Pe = fe.getTransformMatrixTexture(ee);
          Me.setTexture("boneSampler", Pe), Me.setFloat2("boneTextureInfo", fe._textureWidth, fe._textureHeight)
        } else {
          const Ee = fe.getTransformMatrices(ee);
          Ee && (Me.setMatrices("mBones", Ee), Pe && ee.oW().prePassRenderer && ee.oW().prePassRenderer.getIndex(2) && (Pe.previousBones[ee.uniqueId] || (Pe.previousBones[ee.uniqueId] = Ee.slice()), Me.setMatrices("mPreviousBones", Pe.previousBones[ee.uniqueId]), Be = Ee, Pe.previousBones[ee.uniqueId].set(Be)))
        }
      }
    }

    function De(ee, Me, Pe, Be, fe) {
      let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ee._bindLight(Me, Pe, Be, fe, Ee)
    }
    const be = 4,
      ve = new WeakMap;

    function ne(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Ee = Math.min(Me.lightSources.length, fe);
      for (let Ne = 0; Ne < Ee; Ne++) {
        De(Me.lightSources[Ne], Ne, ee, Pe, "boolean" === typeof Be ? Be : Be.SPECULARTERM, Me.receiveShadows)
      }
    }

    function Ae(ee, Me, Pe, Be) {
      Pe.NUM_BONE_INFLUENCERS > 0 && (Be.addCPUSkinningFallback(0, Me), ee.push("matricesIndices"), ee.push("matricesWeights"), Pe.NUM_BONE_INFLUENCERS > 4 && (ee.push("matricesIndicesExtra"), ee.push("matricesWeightsExtra")))
    }

    function ae(ee, Me) {
      (Me.INSTANCES || Me.THIN_INSTANCES) && de(ee, !!Me.PREPASS_VELOCITY), Me.INSTANCESCOLOR && ee.push("instanceColor")
    }

    function oe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fe = 0;
      for (let Ee = 0; Ee < Pe && ee["LIGHT" + Ee]; Ee++) Ee > 0 && (fe = Be + Ee, Me.addFallback(fe, "LIGHT" + Ee)), ee.SHADOWS || (ee["SHADOW" + Ee] && Me.addFallback(Be, "SHADOW" + Ee), ee["SHADOWPCF" + Ee] && Me.addFallback(Be, "SHADOWPCF" + Ee), ee["SHADOWPCSS" + Ee] && Me.addFallback(Be, "SHADOWPCSS" + Ee), ee["SHADOWPOISSON" + Ee] && Me.addFallback(Be, "SHADOWPOISSON" + Ee), ee["SHADOWESM" + Ee] && Me.addFallback(Be, "SHADOWESM" + Ee), ee["SHADOWCLOSEESM" + Ee] && Me.addFallback(Be, "SHADOWCLOSEESM" + Ee));
      return fe
    }

    function we(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ge = arguments.length > 9 ? arguments[9] : void 0,
        Ue = arguments.length > 10 ? arguments[10] : void 0;
      if (Ne._areMiscDirty) {
        Ne.LOGARITHMICDEPTH = Pe, Ne.POINTSIZE = Be, Ne.FOG = fe && function(ee, Me) {
          return Me.fogEnabled && ee.applyFog && 0 !== Me.fogMode
        }(ee, Me), Ne.NONUNIFORMSCALING = ee.nonUniformScaling, Ne.ALPHATEST = Ee, Ne.DECAL_AFTER_DETAIL = Qe, Ne.USE_VERTEX_PULLING = Fe, Ne.RIGHT_HANDED = Me.useRightHandedSystem;
        const Ke = Fe ? ge?.geometry?.getIndexBuffer() : null,
          ke = !!ge && ge.isUnIndexed;
        Ne.VERTEX_PULLING_USE_INDEX_BUFFER = !!Ke && !ke, Ne.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Ke || ke) && Ke.is32Bits, Ne.VERTEXOUTPUT_INVARIANT = !!Ue
      }
    }

    function Je(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ee.lightsEnabled || Be) return !0;
      const fe = Me.lightSources,
        Ee = Math.min(fe.length, Pe);
      for (let Ne = 0; Ne < Ee; Ne++)
        if (!fe[Ne].areLightTexturesReady()) return !1;
      return !0
    }

    function Xe(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!Pe._areLightsDirty) return Pe._needNormals;
      const Qe = Ee;
      Ee = function(ee, Me) {
        const Pe = ee.xd().getCaps().maxUniformBuffersPerShaderStage;
        if (null == Pe) return Me;
        const Be = Math.max(Pe - be, 1);
        return Math.min(Me, Be)
      }(ee, Ee);
      let Fe = 0;
      const ge = {
        needNormals: Pe._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ee.lightsEnabled && !Ne) {
        Me.lightSources.length > Ee && Ee < Qe && function(ee, Me, Pe, fe) {
          let Ee = ve.get(ee);
          Ee || (Ee = new Set, ve.set(ee, Ee)), Ee.has(fe) || (Ee.add(fe), Be.d.Warn(`maxSimultaneousLights is ${Me} but this engine supports at most ${Pe} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${fe} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${fe+be} uniform buffers, over the device limit of ${ee.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${Pe}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${Pe} or less to silence this warning.`))
        }(ee.xd(), Qe, Ee, Math.min(Me.lightSources.length, Qe));
        for (const Be of Me.lightSources)
          if (Ge(ee, Me, Be, Fe, Pe, fe, ge), Fe++, Fe === Ee) break
      }
      Pe.SPECULARTERM = ge.specularEnabled, Pe.SHADOWS = ge.shadowEnabled;
      const Ue = Math.max(Ee, Pe.MAXLIGHTCOUNT || 0);
      for (let Be = Fe; Be < Ue; Be++) void 0 !== Pe["LIGHT" + Be] && (Pe["LIGHT" + Be] = !1, Pe["HEMILIGHT" + Be] = !1, Pe["POINTLIGHT" + Be] = !1, Pe["DIRLIGHT" + Be] = !1, Pe["SPOTLIGHT" + Be] = !1, Pe["AREALIGHT" + Be] = !1, Pe["CLUSTLIGHT" + Be] = !1, Pe["SHADOW" + Be] = !1, Pe["SHADOWCSM" + Be] = !1, Pe["SHADOWCSMDEBUG" + Be] = !1, Pe["SHADOWCSMNUM_CASCADES" + Be] = !1, Pe["SHADOWCSMUSESHADOWMAXZ" + Be] = !1, Pe["SHADOWCSMNOBLEND" + Be] = !1, Pe["SHADOWCSM_RIGHTHANDED" + Be] = !1, Pe["SHADOWPCF" + Be] = !1, Pe["SHADOWPCSS" + Be] = !1, Pe["SHADOWPOISSON" + Be] = !1, Pe["SHADOWESM" + Be] = !1, Pe["SHADOWCLOSEESM" + Be] = !1, Pe["SHADOWCUBE" + Be] = !1, Pe["SHADOWLOWQUALITY" + Be] = !1, Pe["SHADOWMEDIUMQUALITY" + Be] = !1);
      Pe.LIGHTCOUNT = Fe, Pe.MAXLIGHTCOUNT = Ee;
      const Ke = ee.xd().getCaps();
      return void 0 === Pe.SHADOWFLOAT && (ge.needRebuild = !0), Pe.SHADOWFLOAT = ge.shadowEnabled && (Ke.textureFloatRender && Ke.textureFloatLinearFiltering || Ke.textureHalfFloatRender && Ke.textureHalfFloatLinearFiltering), Pe.LIGHTMAPEXCLUDED = ge.lightmapMode, ge.needRebuild && Pe.rebuild(), ge.needNormals
    }

    function le(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Me && Qe.e.ReflectionTextureEnabled) {
        if (!Me.isReadyOrNotBlocking()) return !1;
        Pe._needNormals = !0, Pe.REFLECTION = !0, Pe.GAMMAREFLECTION = Me.gammaSpace, Pe.RGBDREFLECTION = Me.isRGBD, Pe.LODINREFLECTIONALPHA = Me.lodLevelInAlpha, Pe.LINEARSPECULARREFLECTION = Me.linearSpecularLOD, Pe.USEIRRADIANCEMAP = !1, Pe.LODBASEDMICROSFURACE = ee.xd().getCaps().textureLOD;
        const Ne = ee.xd();
        switch (Be && fe > 0 ? (Pe.NUM_SAMPLES = "" + fe, Ne._features.needTypeSuffixInShaderConstants && (Pe.NUM_SAMPLES = Pe.NUM_SAMPLES + "u"), Pe.REALTIME_FILTERING = !0, ee.iblCdfGenerator && (Pe.IBL_CDF_FILTERING = !0)) : Pe.REALTIME_FILTERING = !1, Pe.INVERTCUBICMAP = 6 === Me.coordinatesMode, Pe.REFLECTIONMAP_3D = Me.isCube, Pe.REFLECTIONMAP_OPPOSITEZ = Pe.REFLECTIONMAP_3D && ee.useRightHandedSystem ? !Me.invertZ : Me.invertZ, Pe.REFLECTIONMAP_CUBIC = !1, Pe.REFLECTIONMAP_EXPLICIT = !1, Pe.REFLECTIONMAP_PLANAR = !1, Pe.REFLECTIONMAP_PROJECTION = !1, Pe.REFLECTIONMAP_SKYBOX = !1, Pe.REFLECTIONMAP_SPHERICAL = !1, Pe.REFLECTIONMAP_EQUIRECTANGULAR = !1, Pe.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Pe.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Me.coordinatesMode) {
          case 0:
            Pe.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            Pe.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            Pe.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            Pe.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            Pe.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            Pe.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            Pe.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            Pe.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            Pe.REFLECTIONMAP_CUBIC = !0, Pe.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Me.boundingBoxSize
        }
        5 !== Me.coordinatesMode && (Me.irradianceTexture ? (Pe.USEIRRADIANCEMAP = !0, Pe.USESPHERICALFROMREFLECTIONMAP = !1, Pe.USESPHERICALINVERTEX = !1, Me.irradianceTexture._dominantDirection ? Pe.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : Pe.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Me.isCube && (Pe.USESPHERICALFROMREFLECTIONMAP = !0, Pe.USEIRRADIANCEMAP = !1, Pe.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Pe.USESPHERICALINVERTEX = Ee))
      } else Pe.REFLECTION = !1, Pe.REFLECTIONMAP_3D = !1, Pe.REFLECTIONMAP_SPHERICAL = !1, Pe.REFLECTIONMAP_PLANAR = !1, Pe.REFLECTIONMAP_CUBIC = !1, Pe.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, Pe.REFLECTIONMAP_PROJECTION = !1, Pe.REFLECTIONMAP_SKYBOX = !1, Pe.REFLECTIONMAP_EXPLICIT = !1, Pe.REFLECTIONMAP_EQUIRECTANGULAR = !1, Pe.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Pe.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Pe.INVERTCUBICMAP = !1, Pe.USESPHERICALFROMREFLECTIONMAP = !1, Pe.USEIRRADIANCEMAP = !1, Pe.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Pe.USESPHERICALINVERTEX = !1, Pe.REFLECTIONMAP_OPPOSITEZ = !1, Pe.LODINREFLECTIONALPHA = !1, Pe.GAMMAREFLECTION = !1, Pe.RGBDREFLECTION = !1, Pe.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Ge(ee, Me, Pe, Be, fe, Ne, Qe) {
      switch (Qe.needNormals = !0, void 0 === fe["LIGHT" + Be] && (Qe.needRebuild = !0), fe["LIGHT" + Be] = !0, fe["SPOTLIGHT" + Be] = !1, fe["HEMILIGHT" + Be] = !1, fe["POINTLIGHT" + Be] = !1, fe["DIRLIGHT" + Be] = !1, fe["AREALIGHT" + Be] = !1, fe["CLUSTLIGHT" + Be] = !1, Pe.prepareLightSpecificDefines(fe, Be), fe["LIGHT_FALLOFF_PHYSICAL" + Be] = !1, fe["LIGHT_FALLOFF_GLTF" + Be] = !1, fe["LIGHT_FALLOFF_STANDARD" + Be] = !1, Pe.falloffType) {
        case Ee.e.FALLOFF_GLTF:
          fe["LIGHT_FALLOFF_GLTF" + Be] = !0;
          break;
        case Ee.e.FALLOFF_PHYSICAL:
          fe["LIGHT_FALLOFF_PHYSICAL" + Be] = !0;
          break;
        case Ee.e.FALLOFF_STANDARD:
          fe["LIGHT_FALLOFF_STANDARD" + Be] = !0
      }
      if (Ne && !Pe.specular.equalsFloats(0, 0, 0) && (Qe.specularEnabled = !0), fe["SHADOW" + Be] = !1, fe["SHADOWCSM" + Be] = !1, fe["SHADOWCSMDEBUG" + Be] = !1, fe["SHADOWCSMNUM_CASCADES" + Be] = !1, fe["SHADOWCSMUSESHADOWMAXZ" + Be] = !1, fe["SHADOWCSMNOBLEND" + Be] = !1, fe["SHADOWCSM_RIGHTHANDED" + Be] = !1, fe["SHADOWPCF" + Be] = !1, fe["SHADOWPCSS" + Be] = !1, fe["SHADOWPOISSON" + Be] = !1, fe["SHADOWESM" + Be] = !1, fe["SHADOWCLOSEESM" + Be] = !1, fe["SHADOWCUBE" + Be] = !1, fe["SHADOWLOWQUALITY" + Be] = !1, fe["SHADOWMEDIUMQUALITY" + Be] = !1, Me && Me.receiveShadows && ee.shadowsEnabled && Pe.shadowEnabled) {
        const Me = Pe.getShadowGenerator(ee.activeCamera) ?? Pe.getShadowGenerator();
        if (Me) {
          const ee = Me.getShadowMap();
          ee && ee.renderList && ee.renderList.length > 0 && (Qe.shadowEnabled = !0, Me.prepareDefines(fe, Be))
        }
      }
      Pe.lightmapMode != Ee.e.LIGHTMAP_DEFAULT ? (Qe.lightmapMode = !0, fe["LIGHTMAPEXCLUDED" + Be] = !0, fe["LIGHTMAPNOSPECULAR" + Be] = Pe.lightmapMode == Ee.e.LIGHTMAP_SHADOWSONLY) : (fe["LIGHTMAPEXCLUDED" + Be] = !1, fe["LIGHTMAPNOSPECULAR" + Be] = !1)
    }

    function Ve(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fe = function(ee, Me) {
          let Pe = !1;
          if (ee.activeCamera) {
            const Be = Me.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              fe = Me.CAMERA_PERSPECTIVE ? 1 : 0,
              Ee = 1 === ee.activeCamera.mode ? 1 : 0,
              Ne = 0 === ee.activeCamera.mode ? 1 : 0;
            (Be ^ Ee || fe ^ Ne) && (Me.CAMERA_ORTHOGRAPHIC = 1 === Ee, Me.CAMERA_PERSPECTIVE = 1 === Ne, Pe = !0)
          }
          return Pe
        }(ee, Be);
      !1 !== Ee && (Fe = (0, Ne.g)(Pe, ee, Be)), Be.DEPTHPREPASS !== !Me.getColorWrite() && (Be.DEPTHPREPASS = !Be.DEPTHPREPASS, Fe = !0), Be.INSTANCES !== fe && (Be.INSTANCES = fe, Fe = !0), Be.THIN_INSTANCES !== Qe && (Be.THIN_INSTANCES = Qe, Fe = !0), Fe && Be.markAsUnprocessed()
    }
    const ye = 40,
      Le = 64,
      Ce = new WeakMap,
      We = new WeakSet;

    function Ye(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Me._areAttributesDirty && Me._needNormals === Me._normals && Me._needUVs === Me._uvs) return !1;
      Me._normals = Me._needNormals, Me._uvs = Me._needUVs, Me.NORMAL = Me._needNormals && ee.isVerticesDataPresent("normal"), Me._needNormals && ee.isVerticesDataPresent("tangent") && (Me.TANGENT = !0);
      for (let Be = 1; Be <= 6; ++Be) Me["UV" + Be] = !!Me._needUVs && ee.isVerticesDataPresent(`uv${1===Be?"":Be}`);
      if (Pe) {
        const Pe = ee.useVertexColors && ee.isVerticesDataPresent("color");
        Me.VERTEXCOLOR = Pe, Me.VERTEXALPHA = ee.hasVertexAlpha && Pe && Ne
      }
      return ee.isVerticesDataPresent("instanceColor") && (ee.Pge || ee.hasThinInstances) && (Me.INSTANCESCOLOR = !0), fe && function(ee, Me) {
        if (ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
          Me.NUM_BONE_INFLUENCERS = ee.numBoneInfluencers;
          const Pe = void 0 !== Me.BONETEXTURE;
          if (ee.skeleton.isUsingTextureForMatrices && Pe) Me.BONETEXTURE = !0;
          else {
            Me.BonesPerMesh = ee.skeleton.bones.length + 1, Me.BONETEXTURE = !Pe && void 0;
            const fe = ee.oW(),
              Ee = fe.prePassRenderer;
            if (Ee && Ee.enabled) {
              const Pe = -1 === Ee.excludedSkinnedMesh.indexOf(ee);
              Me.BONES_VELOCITY_ENABLED = Pe
            }
            const Ne = !0 === Me.MULTIVIEW,
              Qe = 2 * Me.BonesPerMesh + (Ne ? 1 : 0);
            if (Ce.get(ee.skeleton) !== Qe) {
              Ce.set(ee.skeleton, Qe);
              const Pe = fe.xd().getCaps().maxVertexUniformVectors;
              if (Pe && !We.has(ee.skeleton)) {
                const fe = 4 * Me.BonesPerMesh,
                  Ee = Ne ? Le : ye,
                  Qe = Math.max(Pe - Ee, 0);
                (fe > Qe || Ne && 3 * fe > Pe) && (We.add(ee.skeleton), Be.d.Warn(`Skeleton "${ee.skeleton.name}": ${ee.skeleton.bones.length} bones stored as vertex uniforms use ${fe} of ~${Qe} usable uniform vectors${Ne?" (multiview)":""} on a device reporting ${Pe}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Me.NUM_BONE_INFLUENCERS = 0, Me.BonesPerMesh = 0, void 0 !== Me.BONETEXTURE && (Me.BONETEXTURE = !1)
      }(ee, Me), Ee && function(ee, Me) {
        const Pe = ee.morphTargetManager;
        Pe ? (Me.MORPHTARGETS_UV = Pe.supportsUVs && Me.UV1, Me.MORPHTARGETS_UV2 = Pe.supportsUV2s && Me.UV2, Me.MORPHTARGETS_TANGENT = Pe.supportsTangents && Me.TANGENT, Me.MORPHTARGETS_NORMAL = Pe.supportsNormals && Me.NORMAL, Me.MORPHTARGETS_POSITION = Pe.supportsPositions, Me.MORPHTARGETS_COLOR = Pe.supportsColors, Me.MORPHTARGETTEXTURE_HASUVS = Pe.hasUVs, Me.MORPHTARGETTEXTURE_HASUV2S = Pe.hasUV2s, Me.MORPHTARGETTEXTURE_HASTANGENTS = Pe.hasTangents, Me.MORPHTARGETTEXTURE_HASNORMALS = Pe.hasNormals, Me.MORPHTARGETTEXTURE_HASPOSITIONS = Pe.hasPositions, Me.MORPHTARGETTEXTURE_HASCOLORS = Pe.hasColors, Me.NUM_MORPH_INFLUENCERS = Pe.numMaxInfluencers || Pe.numInfluencers, Me.MORPHTARGETS = Me.NUM_MORPH_INFLUENCERS > 0, Me.MORPHTARGETS_TEXTURE = Pe.isUsingTextureForTargets) : (Me.MORPHTARGETS_UV = !1, Me.MORPHTARGETS_UV2 = !1, Me.MORPHTARGETS_TANGENT = !1, Me.MORPHTARGETS_NORMAL = !1, Me.MORPHTARGETS_POSITION = !1, Me.MORPHTARGETS_COLOR = !1, Me.MORPHTARGETTEXTURE_HASUVS = !1, Me.MORPHTARGETTEXTURE_HASUV2S = !1, Me.MORPHTARGETTEXTURE_HASTANGENTS = !1, Me.MORPHTARGETTEXTURE_HASNORMALS = !1, Me.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Me.MORPHTARGETTEXTURE_HAS_COLORS = !1, Me.MORPHTARGETS = !1, Me.NUM_MORPH_INFLUENCERS = 0)
      }(ee, Me), Qe && function(ee, Me) {
        const Pe = ee.bakedVertexAnimationManager;
        Me.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Pe || !Pe.isEnabled)
      }(ee, Me), !0
    }

    function Te(ee, Me) {
      if (ee.activeCamera) {
        const Pe = Me.MULTIVIEW;
        Me.MULTIVIEW = null !== ee.activeCamera.outputRenderTarget && ee.activeCamera.outputRenderTarget.getViewCount() > 1, Me.MULTIVIEW != Pe && Me.markAsUnprocessed()
      }
    }

    function xe(ee, Me, Pe) {
      const Be = Me.ORDER_INDEPENDENT_TRANSPARENCY,
        fe = Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Me.ORDER_INDEPENDENT_TRANSPARENCY = ee.useOrderIndependentTransparency && Pe, Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ee.xd().getCaps().textureFloatLinearFiltering, Be === Me.ORDER_INDEPENDENT_TRANSPARENCY && fe === Me.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Me.markAsUnprocessed()
    }

    function He(ee, Me, Pe) {
      const Be = Me.PREPASS;
      if (!Me._arePrePassDirty) return;
      const fe = [{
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
      if (ee.prePassRenderer && ee.prePassRenderer.enabled && Pe) {
        Me.PREPASS = !0, Me.SCENE_MRT_COUNT = ee.prePassRenderer.mrtCount, Me.PREPASS_NORMAL_WORLDSPACE = ee.prePassRenderer.generateNormalsInWorldSpace, Me.PREPASS_COLOR = !0, Me.PREPASS_COLOR_INDEX = 0;
        for (let Pe = 0; Pe < fe.length; Pe++) {
          const Be = ee.prePassRenderer.getIndex(fe[Pe].type); - 1 !== Be ? (Me[fe[Pe].define] = !0, Me[fe[Pe].index] = Be) : Me[fe[Pe].define] = !1
        }
      } else {
        Me.PREPASS = !1;
        for (let ee = 0; ee < fe.length; ee++) Me[fe[ee].define] = !1
      }
      Me.PREPASS != Be && (Me.markAsUnprocessed(), Me.markAsImageProcessingDirty())
    }

    function qe(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      fe && fe.push("Light" + ee), Ee || (Me.push("vLightData" + ee, "vLightDiffuse" + ee, "vLightSpecular" + ee, "vLightDirection" + ee, "vLightWidth" + ee, "vLightHeight" + ee, "vLightFalloff" + ee, "vLightGround" + ee, "vSliceData" + ee, "vSliceRanges" + ee, "lightMatrix" + ee, "shadowsInfo" + ee, "depthValues" + ee), Pe.push("shadowTexture" + ee), Pe.push("depthTexture" + ee), Me.push("viewFrustumZ" + ee, "cascadeBlendFactor" + ee, "lightSizeUVCorrection" + ee, "depthCorrection" + ee, "penumbraDarkness" + ee, "frustumLengths" + ee), Be && (Pe.push("projectionLightTexture" + ee), Me.push("textureProjectionMatrix" + ee)), Ne && Pe.push("iesLightTexture" + ee), Fe && Pe.push("rectAreaLightEmissionTexture" + ee), Qe && (Pe.push("lightDataTexture" + ee), ge || Pe.push("tileMaskTexture" + ee)))
    }

    function ze(ee, Me, Pe) {
      const Be = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      Pe && Be.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ee.push(...Be);
      Me.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function pe(ee, Me, Pe) {
      let Be, fe, Ee = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Ne = null;
      if (ee.uniformsNames) {
        const Qe = ee;
        Be = Qe.uniformsNames, fe = Qe.uniformBuffersNames, Me = Qe.samplers, Pe = Qe.defines, Ee = Qe.maxSimultaneousLights || 0, Ne = Qe.shaderLanguage ?? null
      } else Be = ee, Me || (Me = []);
      for (let Qe = 0; Qe < Ee && Pe["LIGHT" + Qe]; Qe++) qe(Qe, Be, Me, Pe["PROJECTEDLIGHTTEXTURE" + Qe], fe, !1, Pe["IESLIGHTTEXTURE" + Qe], Pe["CLUSTLIGHT" + Qe], Pe["RECTAREALIGHTEMISSIONTEXTURE" + Qe], 1 === Ne);
      Pe.NUM_MORPH_INFLUENCERS && (Be.push("morphTargetInfluences"), Be.push("morphTargetCount")), Pe.BAKED_VERTEX_ANIMATION_TEXTURE && (Be.push("bakedVertexAnimationSettings"), Be.push("bakedVertexAnimationTextureSizeInverted"), Be.push("bakedVertexAnimationTime"), Me.push("bakedVertexAnimationTexture"))
    }

    function ce(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ee.addUniform("vReflectionInfos", 2), ee.addUniform("reflectionMatrix", 16), Me && ee.addUniform("vReflectionMicrosurfaceInfos", 3), Pe && (ee.addUniform("vReflectionPosition", 3), ee.addUniform("vReflectionSize", 3)), Be && (ee.addUniform("vReflectionFilteringInfo", 2), ee.addUniform("vReflectionDominantDirection", 3)), Ee && ee.addUniform("vReflectionColor", 3), fe && (ee.addUniform("vSphericalL00", 3), ee.addUniform("vSphericalL1_1", 3), ee.addUniform("vSphericalL10", 3), ee.addUniform("vSphericalL11", 3), ee.addUniform("vSphericalL2_2", 3), ee.addUniform("vSphericalL2_1", 3), ee.addUniform("vSphericalL20", 3), ee.addUniform("vSphericalL21", 3), ee.addUniform("vSphericalL22", 3), ee.addUniform("vSphericalX", 3), ee.addUniform("vSphericalY", 3), ee.addUniform("vSphericalZ", 3), ee.addUniform("vSphericalXX_ZZ", 3), ee.addUniform("vSphericalYY_ZZ", 3), ee.addUniform("vSphericalZZ", 3), ee.addUniform("vSphericalXY", 3), ee.addUniform("vSphericalYZ", 3), ee.addUniform("vSphericalZX", 3))
    }
  },
  43356: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(39549),
      fe = Pe(43297);
    class Ee extends fe.b {
      constructor(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ee, Me, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Be.e, this._storeEffectOnSubMeshes = Pe
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ee, Me) {
        return !!ee && (!this._storeEffectOnSubMeshes || (!ee.aJ || 0 === ee.aJ.length || this.isReadyForSubMesh(ee, ee.aJ[0], Me)))
      }
      _isReadyForSubMesh(ee) {
        const Me = ee.materialDefines;
        return !(this.checkReadyOnEveryCall || !ee.effect || !Me || Me._renderId !== this.oW().getRenderId())
      }
      bindOnlyWorldMatrix(ee) {
        this._activeEffect.setMatrix("world", ee)
      }
      bindOnlyNormalMatrix(ee) {
        this._activeEffect.setMatrix("normalMatrix", ee)
      }
      bind(ee, Me) {
        Me && this.bindForSubMesh(ee, Me, Me.aJ[0])
      }
      _afterBind(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ee, Me, Pe), this.oW()._cachedEffect = Me, Pe ? Pe._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return Pe._drawWrapper._forceRebindOnNextCall || ee.isCachedMaterialInvalid(this, Me, Be)
      }
      dispose(ee, Me, Pe) {
        this._activeEffect = void 0, super.dispose(ee, Me, Pe)
      }
    }
  },
  43371: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => fe
    });
    const Be = new WeakMap;

    function fe(ee) {
      const Me = ee.getVertexBuffers();
      if (!Me) return null;
      let Pe = Be.get(ee);
      if (Pe) {
        let ee = !1;
        for (const Be in Me)
          if (!Pe.has(Be)) {
            ee = !0;
            break
          } if (!ee) return Pe
      } else Pe = new Map, Be.set(ee, Pe);
      for (const Be in Me) {
        const ee = Me[Be];
        if (ee) {
          const Me = ee.byteOffset,
            fe = ee.byteStride,
            Ee = ee.type,
            Ne = ee.normalized;
          Pe.set(Be, {
            offset: Me,
            stride: fe,
            type: Ee,
            normalized: Ne
          })
        }
      }
      return Pe
    }

    function Ee(ee, Me) {
      Me.forEach(((Me, Pe) => {
        const Be = `vp_${Pe}_info`;
        ee.setFloat4(Be, Me.offset, Me.stride, Me.type, Me.normalized ? 1 : 0)
      }))
    }
  },
  43319: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      f: () => Fe
    });
    var Be = Pe(43010),
      fe = Pe(39549),
      Ee = Pe(43017);
    let Ne = (() => {
      var ee;
      let Me, Pe, fe = [];
      return ee = class {
        static extractMinAndMaxIndexed(ee, Me, Pe, Be, fe, Ee) {
          for (let Ne = Pe; Ne < Pe + Be; Ne++) {
            const Pe = 3 * Me[Ne],
              Be = ee[Pe],
              Qe = ee[Pe + 1],
              Fe = ee[Pe + 2];
            fe.minimizeInPlaceFromFloats(Be, Qe, Fe), Ee.maximizeInPlaceFromFloats(Be, Qe, Fe)
          }
        }
        static extractMinAndMax(ee, Me, Pe, Be, fe, Ee) {
          for (let Ne = Me, Qe = Me * Be; Ne < Me + Pe; Ne++, Qe += Be) {
            const Me = ee[Qe],
              Pe = ee[Qe + 1],
              Be = ee[Qe + 2];
            fe.minimizeInPlaceFromFloats(Me, Pe, Be), Ee.maximizeInPlaceFromFloats(Me, Pe, Be)
          }
        }
      }, (() => {
        const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [Ee.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], Pe = [Ee.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Be.j)(ee, null, Me, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ee => "extractMinAndMaxIndexed" in ee,
            get: ee => ee.extractMinAndMaxIndexed
          },
          metadata: Ne
        }, null, fe), (0, Be.j)(ee, null, Pe, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ee => "extractMinAndMax" in ee,
            get: ee => ee.extractMinAndMax
          },
          metadata: Ne
        }, null, fe), Ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ne
        }), (0, Be.m)(ee, fe)
      })(), ee
    })();

    function Qe(ee, Me, Pe, Be) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Qe = new fe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Fe = new fe.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ne.extractMinAndMaxIndexed(ee, Me, Pe, Be, Qe, Fe), Ee && (Qe.x -= Qe.x * Ee.x + Ee.y, Qe.y -= Qe.y * Ee.x + Ee.y, Qe.z -= Qe.z * Ee.x + Ee.y, Fe.x += Fe.x * Ee.x + Ee.y, Fe.y += Fe.y * Ee.x + Ee.y, Fe.z += Fe.z * Ee.x + Ee.y), {
        minimum: Qe,
        maximum: Fe
      }
    }

    function Fe(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Ee = arguments.length > 4 ? arguments[4] : void 0;
      const Qe = new fe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Fe = new fe.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ee || (Ee = 3), Ne.extractMinAndMax(ee, Me, Pe, Ee, Qe, Fe), Be && (Qe.x -= Qe.x * Be.x + Be.y, Qe.y -= Qe.y * Be.x + Be.y, Qe.z -= Qe.z * Be.x + Be.y, Fe.x += Fe.x * Be.x + Be.y, Fe.y += Fe.y * Be.x + Be.y, Fe.z += Fe.z * Be.x + Be.y), {
        minimum: Qe,
        maximum: Fe
      }
    }
  },
  43302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue
    });
    var Be, fe = Pe(43146),
      Ee = Pe(43304),
      Ne = Pe(43307),
      Qe = Pe(43319),
      Fe = Pe(43322),
      ge = Pe(42895);
    class Ue {
      get materialDefines() {
        const ee = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ee ? null : ee
      }
      set materialDefines(ee) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ee
      }
      _getDrawWrapper(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee = ee ?? this._engine.currentRenderPassId;
        let Pe = this._drawWrappers[ee];
        return !Pe && Me && (this._drawWrappers[ee] = Pe = new Fe.b(this._mesh.oW().xd())), Pe
      }
      _removeDrawWrapper(ee) {
        let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ee]?.dispose(Me), this._drawWrappers[ee] = void 0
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
      _setMainDrawWrapperOverride(ee) {
        this._mainDrawWrapperOverride = ee
      }
      setEffect(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fe = this._drawWrapper;
        fe.setEffect(ee, Me, Be), void 0 !== Pe && (fe.materialContext = Pe), ee || (fe.defines = null, fe.materialContext = void 0)
      }
      resetDrawCache(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ee) return void this._removeDrawWrapper(ee, !0, Me);
          for (const ee of this._drawWrappers) ee?.dispose(Me)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ee, Me, Pe, Be, fe, Ee, Ne) {
        return new Ue(ee, Me, Pe, Be, fe, Ee, Ne, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fe = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ee, this.verticesStart = Me, this.verticesCount = Pe, this.indexStart = Be, this.indexCount = fe, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Ee, this._renderingMesh = Ne || Ee, Fe && Ee.aJ.push(this), this._engine = this._mesh.oW().xd(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Ee.aJ.length - 1, Qe && (this.refreshBoundingInfo(), Ee.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      TY() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.TY() : this._boundingInfo
      }
      setBoundingInfo(ee) {
        return this._boundingInfo = ee, this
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
        const ee = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return ee || this._renderingMesh
      }
      jd() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Me = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Me) return ee && this._mesh.oW()._hasDefaultMaterial ? this._mesh.oW().defaultMaterial : null;
        if (this._isMultiMaterial(Me)) {
          const ee = Me.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ee && (this._currentMaterial = ee, this.resetDrawCache()), ee
        }
        return Me
      }
      _isMultiMaterial(ee) {
        return void 0 !== ee.getSubMaterial
      }
      refreshBoundingInfo() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ee || (ee = this._renderingMesh.getVerticesData(fe.k.PositionKind)), !ee) return this._boundingInfo = this._mesh.TY(), this;
        const Me = this._renderingMesh.VEe();
        let Pe;
        if (0 === this.indexStart && this.indexCount === Me.length) {
          const ee = this._renderingMesh.TY();
          Pe = {
            minimum: ee.minimum.clone(),
            maximum: ee.maximum.clone()
          }
        } else Pe = (0, Qe.c)(ee, Me, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(Pe.minimum, Pe.maximum) : this._boundingInfo = new Ne.d(Pe.minimum, Pe.maximum), this
      }
      _checkCollision(ee) {
        return this.TY()._checkCollision(ee)
      }
      updateBoundingInfo(ee) {
        let Me = this.TY();
        return Me || (this.refreshBoundingInfo(), Me = this.TY()), Me && Me.update(ee), this
      }
      isInFrustum(ee) {
        const Me = this.TY();
        return !!Me && Me.isInFrustum(ee, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ee) {
        const Me = this.TY();
        return !!Me && Me.isCompletelyInFrustum(ee)
      }
      render(ee) {
        return this._renderingMesh.render(this, ee, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ee, Me) {
        if (!this._linesIndexBuffer) {
          const Pe = 6 * Math.floor(this.indexCount / 3),
            Be = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(Pe) : new Uint16Array(Pe);
          let fe = 0;
          if (0 === ee.length)
            for (let ee = this.indexStart; ee < this.indexStart + this.indexCount; ee += 3) Be[fe++] = ee, Be[fe++] = ee + 1, Be[fe++] = ee + 1, Be[fe++] = ee + 2, Be[fe++] = ee + 2, Be[fe++] = ee;
          else
            for (let Me = this.indexStart; Me < this.indexStart + this.indexCount; Me += 3) Be[fe++] = ee[Me], Be[fe++] = ee[Me + 1], Be[fe++] = ee[Me + 1], Be[fe++] = ee[Me + 2], Be[fe++] = ee[Me + 2], Be[fe++] = ee[Me];
          this._linesIndexBuffer = Me.createIndexBuffer(Be), this._linesIndexCount = Be.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ee) {
        const Me = this.TY();
        return !!Me && ee.intersectsBox(Me.boundingBox)
      }
      intersects(ee, Me, Pe, Be, fe) {
        const Ee = this.jd();
        if (!Ee) return null;
        let Ne = 3,
          Qe = !1;
        switch (Ee.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Ne = 1, Qe = !0
        }
        return 4 === Ee.fillMode ? Pe.length ? this._intersectLines(ee, Me, Pe, this._mesh.intersectionThreshold, Be) : this._intersectUnIndexedLines(ee, Me, Pe, this._mesh.intersectionThreshold, Be) : !Pe.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ee, Me, Pe, Be, fe) : this._intersectTriangles(ee, Me, Pe, Ne, Qe, Be, fe)
      }
      _intersectLines(ee, Me, Pe, Be, fe) {
        let Ne = null;
        for (let Qe = this.indexStart; Qe < this.indexStart + this.indexCount; Qe += 2) {
          const Fe = Me[Pe[Qe]],
            ge = Me[Pe[Qe + 1]],
            Ue = ee.intersectionSegment(Fe, ge, Be);
          if (!(Ue < 0) && ((fe || !Ne || Ue < Ne.distance) && (Ne = new Ee.c(null, null, Ue), Ne.faceId = Qe / 2, fe))) break
        }
        return Ne
      }
      _intersectUnIndexedLines(ee, Me, Pe, Be, fe) {
        let Ne = null;
        for (let Qe = this.verticesStart; Qe < this.verticesStart + this.verticesCount; Qe += 2) {
          const Pe = Me[Qe],
            Fe = Me[Qe + 1],
            ge = ee.intersectionSegment(Pe, Fe, Be);
          if (!(ge < 0) && ((fe || !Ne || ge < Ne.distance) && (Ne = new Ee.c(null, null, ge), Ne.faceId = Qe / 2, fe))) break
        }
        return Ne
      }
      _intersectTriangles(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = null,
          Fe = -1;
        for (let ge = this.indexStart; ge < this.indexStart + this.indexCount - (3 - Be); ge += Be) {
          Fe++;
          const Be = Pe[ge],
            Ue = Pe[ge + 1],
            Ke = Pe[ge + 2];
          if (fe && 4294967295 === Ke) {
            ge += 2;
            continue
          }
          const ke = Me[Be],
            ie = Me[Ue],
            de = Me[Ke];
          if (!ke || !ie || !de) continue;
          if (Ne && !Ne(ke, ie, de, ee, Be, Ue, Ke)) continue;
          const me = ee.intersectsTriangle(ke, ie, de);
          if (me) {
            if (me.distance < 0) continue;
            if ((Ee || !Qe || me.distance < Qe.distance) && (Qe = me, Qe.faceId = Fe, Ee)) break
          }
        }
        return Qe
      }
      _intersectUnIndexedTriangles(ee, Me, Pe, Be, fe) {
        let Ee = null;
        for (let Ne = this.verticesStart; Ne < this.verticesStart + this.verticesCount; Ne += 3) {
          const Pe = Me[Ne],
            Qe = Me[Ne + 1],
            Fe = Me[Ne + 2];
          if (fe && !fe(Pe, Qe, Fe, ee, -1, -1, -1)) continue;
          const ge = ee.intersectsTriangle(Pe, Qe, Fe);
          if (ge) {
            if (ge.distance < 0) continue;
            if ((Be || !Ee || ge.distance < Ee.distance) && (Ee = ge, Ee.faceId = Ne / 3, Be)) break
          }
        }
        return Ee
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ee, Me) {
        const Pe = new Ue(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ee, Me, !1);
        if (!this.IsGlobal) {
          const ee = this.TY();
          if (!ee) return Pe;
          Pe._boundingInfo = new Ne.d(ee.minimum, ee.maximum)
        }
        return Pe
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.oW().xd()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Me = this._mesh.aJ.indexOf(this);
        this._mesh.aJ.splice(Me, 1), this.resetDrawCache(void 0, ee)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ee, Me, Pe, Be, fe) {
        let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = Number.MAX_VALUE,
          Qe = -Number.MAX_VALUE;
        const Fe = (fe || Be).VEe();
        for (let ge = Me; ge < Me + Pe; ge++) {
          const ee = Fe[ge];
          ee < Ne && (Ne = ee), ee > Qe && (Qe = ee)
        }
        return new Ue(ee, Ne, Qe - Ne + 1, Me, Pe, Be, fe, Ee)
      }
    }(Be = Ue.prototype).projectToRef ?? (Be.projectToRef = (0, ge.g)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);