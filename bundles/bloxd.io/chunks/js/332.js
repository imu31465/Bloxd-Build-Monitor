export const id = 332;
export const ids = [332];
export const modules = {
  44722: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      constructor(ee, Qe, je) {
        this.bu = ee, this.bv = Qe, this.distance = je, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44733: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(40924),
      Me = je(40916),
      ae = je(40920);
    class Re {
      constructor(ee, Qe, je) {
        this.vectors = (0, le.b)(8, Me.q.Zero), this.center = Me.q.Zero(), this.centerWorld = Me.q.Zero(), this.extendSize = Me.q.Zero(), this.extendSizeWorld = Me.q.Zero(), this.directions = (0, le.b)(3, Me.q.Zero), this.vectorsWorld = (0, le.b)(8, Me.q.Zero), this.minimumWorld = Me.q.Zero(), this.maximumWorld = Me.q.Zero(), this.minimum = Me.q.Zero(), this.maximum = Me.q.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ee, Qe, je)
      }
      reConstruct(ee, Qe, je) {
        const le = ee.x,
          ae = ee.y,
          Re = ee.z,
          ne = Qe.x,
          Ye = Qe.y,
          re = Qe.z,
          oe = this.vectors;
        this.minimum.fle(le, ae, Re), this.maximum.fle(ne, Ye, re), oe[0].fle(le, ae, Re), oe[1].fle(ne, Ye, re), oe[2].fle(ne, ae, Re), oe[3].fle(le, Ye, Re), oe[4].fle(le, ae, re), oe[5].fle(ne, Ye, Re), oe[6].fle(le, Ye, re), oe[7].fle(ne, ae, re), Qe.addToRef(ee, this.center).scaleInPlace(.5), Qe.subtractToRef(ee, this.extendSize).scaleInPlace(.5), this._worldMatrix = je || Me.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ee) {
        const Qe = Re._TmpVector3,
          je = this.maximum.subtractToRef(this.minimum, Qe[0]),
          le = je.length();
        je.normalizeFromLength(le);
        const Me = le * ee,
          ae = je.scaleInPlace(.5 * Me),
          ne = this.center.subtractToRef(ae, Qe[1]),
          Ye = this.center.addToRef(ae, Qe[2]);
        return this.reConstruct(ne, Ye, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ee) {
        const Qe = this.minimumWorld,
          je = this.maximumWorld,
          le = this.directions,
          ae = this.vectorsWorld,
          Re = this.vectors;
        if (ee.isIdentity()) {
          Qe.fC(this.minimum), je.fC(this.maximum);
          for (let ee = 0; ee < 8; ++ee) ae[ee].fC(Re[ee]);
          this.extendSizeWorld.fC(this.extendSize), this.centerWorld.fC(this.center)
        } else {
          Qe.yje(Number.MAX_VALUE), je.yje(-Number.MAX_VALUE);
          for (let le = 0; le < 8; ++le) {
            const ne = ae[le];
            Me.q.TransformCoordinatesToRef(Re[le], ee, ne), Qe.minimizeInPlace(ne), je.maximizeInPlace(ne)
          }
          je.subtractToRef(Qe, this.extendSizeWorld).scaleInPlace(.5), je.addToRef(Qe, this.centerWorld).scaleInPlace(.5)
        }
        Me.q.FromArrayToRef(ee.m, 0, le[0]), Me.q.FromArrayToRef(ee.m, 4, le[1]), Me.q.FromArrayToRef(ee.m, 8, le[2]), this._worldMatrix = ee
      }
      isInFrustum(ee) {
        return Re.IsInFrustum(this.vectorsWorld, ee)
      }
      isCompletelyInFrustum(ee) {
        return Re.IsCompletelyInFrustum(this.vectorsWorld, ee)
      }
      intersectsPoint(ee) {
        const Qe = this.minimumWorld,
          je = this.maximumWorld,
          le = Qe.x,
          Me = Qe.y,
          Re = Qe.z,
          ne = je.x,
          Ye = je.y,
          re = je.z,
          oe = ee.x,
          Ke = ee.y,
          ie = ee.z,
          Ae = -ae.c;
        return !(ne - oe < Ae || Ae > oe - le) && (!(Ye - Ke < Ae || Ae > Ke - Me) && !(re - ie < Ae || Ae > ie - Re))
      }
      intersectsSphere(ee) {
        return Re.IntersectsSphere(this.minimumWorld, this.maximumWorld, ee.centerWorld, ee.radiusWorld)
      }
      intersectsMinMax(ee, Qe) {
        const je = this.minimumWorld,
          le = this.maximumWorld,
          Me = je.x,
          ae = je.y,
          Re = je.z,
          ne = le.x,
          Ye = le.y,
          re = le.z,
          oe = ee.x,
          Ke = ee.y,
          ie = ee.z,
          Ae = Qe.x,
          we = Qe.y,
          fe = Qe.z;
        return !(ne < oe || Me > Ae) && (!(Ye < Ke || ae > we) && !(re < ie || Re > fe))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ee, Qe) {
        return ee.intersectsMinMax(Qe.minimumWorld, Qe.maximumWorld)
      }
      static IntersectsSphere(ee, Qe, je, le) {
        const ae = Re._TmpVector3[0];
        Me.q.ClampToRef(je, ee, Qe, ae);
        return Me.q.DistanceSquared(je, ae) <= le * le
      }
      static IsCompletelyInFrustum(ee, Qe) {
        for (let je = 0; je < 6; ++je) {
          const le = Qe[je];
          for (let Qe = 0; Qe < 8; ++Qe)
            if (le.dotCoordinate(ee[Qe]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ee, Qe) {
        for (let je = 0; je < 6; ++je) {
          let le = !0;
          const Me = Qe[je];
          for (let Qe = 0; Qe < 8; ++Qe)
            if (Me.dotCoordinate(ee[Qe]) >= 0) {
              le = !1;
              break
            } if (le) return !1
        }
        return !0
      }
    }
    Re._TmpVector3 = (0, le.b)(3, Me.q.Zero)
  },
  44725: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke
    });
    var le = je(40924),
      Me = je(40916),
      ae = je(44733);
    class Re {
      constructor(ee, Qe, je) {
        this.center = Me.q.Zero(), this.centerWorld = Me.q.Zero(), this.minimum = Me.q.Zero(), this.maximum = Me.q.Zero(), this.reConstruct(ee, Qe, je)
      }
      reConstruct(ee, Qe, je) {
        this.minimum.fC(ee), this.maximum.fC(Qe);
        const le = Me.q.Distance(ee, Qe);
        Qe.addToRef(ee, this.center).scaleInPlace(.5), this.radius = .5 * le, this._update(je || Me.b.IdentityReadOnly)
      }
      scale(ee) {
        const Qe = Re._TmpVector3,
          je = this.maximum.subtractToRef(this.minimum, Qe[0]),
          le = je.length();
        je.normalizeFromLength(le);
        const Me = le * ee,
          ae = je.scaleInPlace(.5 * Me),
          ne = this.center.subtractToRef(ae, Qe[1]),
          Ye = this.center.addToRef(ae, Qe[2]);
        return this.reConstruct(ne, Ye, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ee) {
        if (ee.isIdentity()) this.centerWorld.fC(this.center), this.radiusWorld = this.radius;
        else {
          Me.q.TransformCoordinatesToRef(this.center, ee, this.centerWorld);
          const Qe = Re._TmpVector3[0];
          Me.q.TransformNormalFromFloatsToRef(1, 1, 1, ee, Qe), this.radiusWorld = Math.max(Math.abs(Qe.x), Math.abs(Qe.y), Math.abs(Qe.z)) * this.radius
        }
      }
      isInFrustum(ee) {
        const Qe = this.centerWorld,
          je = this.radiusWorld;
        for (let le = 0; le < 6; le++)
          if (ee[le].dotCoordinate(Qe) <= -je) return !1;
        return !0
      }
      isCenterInFrustum(ee) {
        const Qe = this.centerWorld;
        for (let je = 0; je < 6; je++)
          if (ee[je].dotCoordinate(Qe) < 0) return !1;
        return !0
      }
      intersectsPoint(ee) {
        const Qe = Me.q.DistanceSquared(this.centerWorld, ee);
        return !(this.radiusWorld * this.radiusWorld < Qe)
      }
      static Intersects(ee, Qe) {
        const je = Me.q.DistanceSquared(ee.centerWorld, Qe.centerWorld),
          le = ee.radiusWorld + Qe.radiusWorld;
        return !(le * le < je)
      }
      static CreateFromCenterAndRadius(ee, Qe, je) {
        this._TmpVector3[0].fC(ee), this._TmpVector3[1].fle(0, 0, Qe), this._TmpVector3[2].fC(ee), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].Zre(this._TmpVector3[1]);
        const le = new Re(this._TmpVector3[0], this._TmpVector3[2]);
        return le._worldMatrix = je || Me.b.Identity(), le
      }
    }
    Re._TmpVector3 = (0, le.b)(3, Me.q.Zero);
    const ne = {
        min: 0,
        max: 0
      },
      Ye = {
        min: 0,
        max: 0
      },
      re = (ee, Qe, je) => {
        const le = Me.q.Dot(Qe.centerWorld, ee),
          ae = Math.abs(Me.q.Dot(Qe.directions[0], ee)) * Qe.extendSize.x + Math.abs(Me.q.Dot(Qe.directions[1], ee)) * Qe.extendSize.y + Math.abs(Me.q.Dot(Qe.directions[2], ee)) * Qe.extendSize.z;
        je.min = le - ae, je.max = le + ae
      },
      oe = (ee, Qe, je) => (re(ee, Qe, ne), re(ee, je, Ye), !(ne.min > Ye.max || Ye.min > ne.max));
    class Ke {
      constructor(ee, Qe, je) {
        this._isLocked = !1, this.boundingBox = new ae.e(ee, Qe, je), this.loe = new Re(ee, Qe, je)
      }
      reConstruct(ee, Qe, je) {
        this.boundingBox.reConstruct(ee, Qe, je), this.loe.reConstruct(ee, Qe, je)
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
        this._isLocked || (this.boundingBox._update(ee), this.loe._update(ee))
      }
      centerOn(ee, Qe) {
        const je = Ke._TmpVector3[0].fC(ee).Zre(Qe),
          le = Ke._TmpVector3[1].fC(ee).addInPlace(Qe);
        return this.boundingBox.reConstruct(je, le, this.boundingBox.getWorldMatrix()), this.loe.reConstruct(je, le, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ee) {
        const Qe = Me.q.Minimize(this.minimum, ee),
          je = Me.q.Maximize(this.maximum, ee);
        return this.reConstruct(Qe, je, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ee) {
        const Qe = Me.m.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Qe);
        const je = Me.m.Qf[0];
        return Me.q.TransformCoordinatesToRef(ee.boundingBox.minimumWorld, Qe, je), this.encapsulate(je), Me.q.TransformCoordinatesToRef(ee.boundingBox.maximumWorld, Qe, je), this.encapsulate(je), this
      }
      scale(ee) {
        return this.boundingBox.scale(ee), this.loe.scale(ee), this
      }
      isInFrustum(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Qe || 3 === Qe) && this.loe.isCenterInFrustum(ee)) return !0;
        if (!this.loe.isInFrustum(ee)) return !1;
        return !(1 !== Qe && 3 !== Qe) || this.boundingBox.isInFrustum(ee)
      }
      get diagonalLength() {
        const ee = this.boundingBox;
        return ee.maximumWorld.subtractToRef(ee.minimumWorld, Ke._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ee) {
        return this.boundingBox.isCompletelyInFrustum(ee)
      }
      _checkCollision(ee) {
        return ee._canDoCollision(this.loe.centerWorld, this.loe.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ee) {
        return !!this.loe.centerWorld && (!!this.loe.intersectsPoint(ee) && !!this.boundingBox.intersectsPoint(ee))
      }
      intersects(ee, Qe) {
        if (!Re.Intersects(this.loe, ee.loe)) return !1;
        if (!ae.e.Intersects(this.boundingBox, ee.boundingBox)) return !1;
        if (!Qe) return !0;
        const je = this.boundingBox,
          le = ee.boundingBox;
        return !!oe(je.directions[0], je, le) && (!!oe(je.directions[1], je, le) && (!!oe(je.directions[2], je, le) && (!!oe(le.directions[0], je, le) && (!!oe(le.directions[1], je, le) && (!!oe(le.directions[2], je, le) && (!!oe(Me.q.Cross(je.directions[0], le.directions[0]), je, le) && (!!oe(Me.q.Cross(je.directions[0], le.directions[1]), je, le) && (!!oe(Me.q.Cross(je.directions[0], le.directions[2]), je, le) && (!!oe(Me.q.Cross(je.directions[1], le.directions[0]), je, le) && (!!oe(Me.q.Cross(je.directions[1], le.directions[1]), je, le) && (!!oe(Me.q.Cross(je.directions[1], le.directions[2]), je, le) && (!!oe(Me.q.Cross(je.directions[2], le.directions[0]), je, le) && (!!oe(Me.q.Cross(je.directions[2], le.directions[1]), je, le) && !!oe(Me.q.Cross(je.directions[2], le.directions[2]), je, le))))))))))))))
      }
    }
    Ke._TmpVector3 = (0, le.b)(2, Me.q.Zero)
  },
  44756: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      h: () => Ye,
      i: () => ne,
      j: () => Re
    });
    var le = je(44568),
      Me = je(40916);

    function ae(ee) {
      -1 === ee.indexOf("vClipPlane") && ee.push("vClipPlane"), -1 === ee.indexOf("vClipPlane2") && ee.push("vClipPlane2"), -1 === ee.indexOf("vClipPlane3") && ee.push("vClipPlane3"), -1 === ee.indexOf("vClipPlane4") && ee.push("vClipPlane4"), -1 === ee.indexOf("vClipPlane5") && ee.push("vClipPlane5"), -1 === ee.indexOf("vClipPlane6") && ee.push("vClipPlane6")
    }

    function Re(ee, Qe, je) {
      const le = !!(ee.clipPlane ?? Qe.clipPlane),
        Me = !!(ee.clipPlane2 ?? Qe.clipPlane2),
        ae = !!(ee.clipPlane3 ?? Qe.clipPlane3),
        Re = !!(ee.clipPlane4 ?? Qe.clipPlane4),
        ne = !!(ee.clipPlane5 ?? Qe.clipPlane5),
        Ye = !!(ee.clipPlane6 ?? Qe.clipPlane6);
      le && je.push("#define CLIPPLANE"), Me && je.push("#define CLIPPLANE2"), ae && je.push("#define CLIPPLANE3"), Re && je.push("#define CLIPPLANE4"), ne && je.push("#define CLIPPLANE5"), Ye && je.push("#define CLIPPLANE6")
    }

    function ne(ee, Qe, je) {
      let le = !1;
      const Me = !!(ee.clipPlane ?? Qe.clipPlane),
        ae = !!(ee.clipPlane2 ?? Qe.clipPlane2),
        Re = !!(ee.clipPlane3 ?? Qe.clipPlane3),
        ne = !!(ee.clipPlane4 ?? Qe.clipPlane4),
        Ye = !!(ee.clipPlane5 ?? Qe.clipPlane5),
        re = !!(ee.clipPlane6 ?? Qe.clipPlane6);
      return je.CLIPPLANE !== Me && (je.CLIPPLANE = Me, le = !0), je.CLIPPLANE2 !== ae && (je.CLIPPLANE2 = ae, le = !0), je.CLIPPLANE3 !== Re && (je.CLIPPLANE3 = Re, le = !0), je.CLIPPLANE4 !== ne && (je.CLIPPLANE4 = ne, le = !0), je.CLIPPLANE5 !== Ye && (je.CLIPPLANE5 = Ye, le = !0), je.CLIPPLANE6 !== re && (je.CLIPPLANE6 = re, le = !0), le
    }

    function Ye(ee, Qe, je) {
      let le = Qe.clipPlane ?? je.clipPlane;
      re(ee, "vClipPlane", le), le = Qe.clipPlane2 ?? je.clipPlane2, re(ee, "vClipPlane2", le), le = Qe.clipPlane3 ?? je.clipPlane3, re(ee, "vClipPlane3", le), le = Qe.clipPlane4 ?? je.clipPlane4, re(ee, "vClipPlane4", le), le = Qe.clipPlane5 ?? je.clipPlane5, re(ee, "vClipPlane5", le), le = Qe.clipPlane6 ?? je.clipPlane6, re(ee, "vClipPlane6", le)
    }

    function re(ee, Qe, je) {
      if (je) {
        const ae = le.c.yE()?.floatingOriginOffset || Me.q.ZeroReadOnly;
        ee.setFloat4(Qe, je.normal.x, je.normal.y, je.normal.z, je.d + Me.q.Dot(je.normal, ae))
      }
    }
  },
  44770: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ee, Qe) {
        this._defines[ee] || (ee < this._currentRank && (this._currentRank = ee), ee > this._maxRank && (this._maxRank = ee), this._defines[ee] = new Array), this._defines[ee].push(Qe)
      }
      addCPUSkinningFallback(ee, Qe) {
        this._mesh = Qe, ee < this._currentRank && (this._currentRank = ee), ee > this._maxRank && (this._maxRank = ee)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ee, Qe) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ee = ee.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Qe._bonesComputationForcedToCPU = !0;
          const je = this._mesh.yE();
          for (let ee = 0; ee < je.meshes.length; ee++) {
            const le = je.meshes[ee];
            if (le.material) {
              if (le.computeBonesUsingShaders && 0 !== le.numBoneInfluencers)
                if (le.material.getEffect() === Qe) le.computeBonesUsingShaders = !1;
                else if (le.fT)
                for (const ee of le.fT) {
                  if (ee.effect === Qe) {
                    le.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && le.computeBonesUsingShaders && le.numBoneInfluencers > 0 && (le.computeBonesUsingShaders = !1)
          }
        } else {
          const Qe = this._defines[this._currentRank];
          if (Qe)
            for (let je = 0; je < Qe.length; je++) ee = ee.replace("#define " + Qe[je], "");
          this._currentRank++
        }
        return ee
      }
    }
  },
  44709: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => me
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44522),
      Re = je(40942),
      ne = je(40933),
      Ye = je(44718),
      re = je(44550),
      oe = je(42668),
      Ke = je(41618),
      ie = je(44746),
      Ae = je(44441);
    let we = (() => {
      var ee;
      let Qe, je, ae, Re, ne, Ye, re, oe, Ke, ie, we, fe, Ne = [];
      return ee = class {
        constructor() {
          this._func = (0, le.k)(this, Ne), this.reset()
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
          Ae.c.Clone((() => ee), this)
        }
        serialize() {
          return Ae.c.Serialize(this)
        }
        parse(ee, Qe, je) {
          Ae.c.Parse((() => this), ee, Qe, je)
        }
      }, (() => {
        const Ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], ae = [(0, Me.J)()], Re = [(0, Me.J)()], ne = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)()], Ke = [(0, Me.J)()], ie = [(0, Me.J)()], we = [(0, Me.J)()], fe = [(0, Me.J)()], (0, le.h)(ee, null, Qe, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ee => "func" in ee,
            get: ee => ee.func
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, je, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ee => "backFunc" in ee,
            get: ee => ee.backFunc
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, ae, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ee => "funcRef" in ee,
            get: ee => ee.funcRef
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, Re, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "funcMask" in ee,
            get: ee => ee.funcMask
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, ne, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "opStencilFail" in ee,
            get: ee => ee.opStencilFail
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, Ye, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "opDepthFail" in ee,
            get: ee => ee.opDepthFail
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, re, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "opStencilDepthPass" in ee,
            get: ee => ee.opStencilDepthPass
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, oe, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpStencilFail" in ee,
            get: ee => ee.backOpStencilFail
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, Ke, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpDepthFail" in ee,
            get: ee => ee.backOpDepthFail
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, ie, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "backOpStencilDepthPass" in ee,
            get: ee => ee.backOpStencilDepthPass
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, we, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ee => "mask" in ee,
            get: ee => ee.mask
          },
          metadata: Ae
        }, null, Ne), (0, le.h)(ee, null, fe, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "enabled" in ee,
            get: ee => ee.enabled
          },
          metadata: Ae
        }, null, Ne), Ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ae
        })
      })(), ee
    })();
    var fe = je(44748),
      Ne = je(44346),
      Pe = je(44307);
    let me = (() => {
      var ee;
      let Qe, je, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, He, se, be, de, ke, Oe = [],
        Xe = [],
        xe = [],
        Ee = [],
        Ve = [],
        ue = [],
        Ze = [],
        De = [],
        eQ = [],
        QQ = [],
        jQ = [],
        lQ = [],
        MQ = [],
        aQ = [],
        RQ = [],
        nQ = [],
        YQ = [],
        rQ = [],
        oQ = [],
        KQ = [],
        iQ = [],
        AQ = [],
        wQ = [],
        fQ = [],
        NQ = [],
        PQ = [],
        mQ = [],
        pQ = [],
        cQ = [],
        vQ = [],
        SQ = [],
        hQ = [],
        GQ = [],
        FQ = [],
        gQ = [],
        tQ = [],
        BQ = [],
        zQ = [],
        LQ = [],
        TQ = [],
        UQ = [],
        qQ = [],
        JQ = [],
        WQ = [],
        CQ = [],
        yQ = [],
        IQ = [],
        HQ = [],
        sQ = [],
        bQ = [],
        dQ = [];
      return ee = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Qe) {
          this._useVertexPulling !== Qe && (this._useVertexPulling = Qe, this.Yae(ee.MiscDirtyFlag))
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
        set alpha(Qe) {
          if (this._alpha === Qe) return;
          const je = this._alpha;
          this._alpha = Qe, 1 !== je && 1 !== Qe || this.Yae(ee.MiscDirtyFlag + ee.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Qe) {
          this._backFaceCulling !== Qe && (this._backFaceCulling = Qe, this.Yae(ee.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Qe) {
          const je = Math.max(0, Math.min(0 | Qe, 4));
          this._textureRepetitionMode !== je && (this._textureRepetitionMode = je, this.Yae(ee.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Qe) {
          this._cullBackFaces !== Qe && (this._cullBackFaces = Qe, this.Yae(ee.TextureDirtyFlag))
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
          this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Re.e), this._onBindObservable
        }
        set onBind(ee) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ee)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Re.e), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Re.e), this._onEffectCreatedObservable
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
        setAlphaMode(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[je] !== Qe && (this._alphaMode[je] = Qe, this.Yae(ee.TextureDirtyFlag))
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
        set fogEnabled(Qe) {
          this._fogEnabled !== Qe && (this._fogEnabled = Qe, this.Yae(ee.MiscDirtyFlag))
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
        set wireframe(Qe) {
          this.fillMode = Qe ? ee.WireFrameFillMode : ee.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ee.PointFillMode:
            case ee.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Qe) {
          this.fillMode = Qe ? ee.PointFillMode : ee.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Qe) {
          this._fillMode !== Qe && (this._fillMode = Qe, this.Yae(ee.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ee) {
          const Qe = this.yE().Dw().getCaps().fragmentDepthSupported;
          ee && !Qe && oe.d.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ee && Qe, this._markAllSubMeshesAsMiscDirty()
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
        constructor(Qe, je, Me) {
          let Ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, le.k)(this, Oe), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, le.k)(this, Xe, void 0), this.uniqueId = ((0, le.k)(this, xe), (0, le.k)(this, Ee, void 0)), this._loadedUniqueId = (0, le.k)(this, Ve), this.name = (0, le.k)(this, ue, void 0), this.metadata = ((0, le.k)(this, Ze), (0, le.k)(this, De, null)), this._internalMetadata = (0, le.k)(this, eQ), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, le.k)(this, QQ, !1), this.checkReadyOnlyOnce = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, !1)), this.state = ((0, le.k)(this, MQ), (0, le.k)(this, aQ, "")), this._alpha = ((0, le.k)(this, RQ), (0, le.k)(this, nQ, 1)), this.inspectableCustomProperties = (0, le.k)(this, YQ), this._backFaceCulling = (0, le.k)(this, rQ, !0), this._textureRepetitionMode = ((0, le.k)(this, oQ), (0, le.k)(this, KQ, 0)), this.textureRepetitionHexTilingParams = ((0, le.k)(this, iQ), (0, le.k)(this, AQ, [1, .6, 7, .5])), this._cullBackFaces = ((0, le.k)(this, wQ), (0, le.k)(this, fQ, !0)), this._blockDirtyMechanism = ((0, le.k)(this, NQ), !1), this.sideOrientation = (0, le.k)(this, PQ, null), this.onCompiled = ((0, le.k)(this, mQ), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.sE = new Re.e, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, le.k)(this, pQ, [2]), this._needDepthPrePass = ((0, le.k)(this, cQ), (0, le.k)(this, vQ, !1)), this.disableDepthWrite = ((0, le.k)(this, SQ), (0, le.k)(this, hQ, !1)), this.disableColorWrite = ((0, le.k)(this, GQ), (0, le.k)(this, FQ, !1)), this.forceDepthWrite = ((0, le.k)(this, gQ), (0, le.k)(this, tQ, !1)), this.depthFunction = ((0, le.k)(this, BQ), (0, le.k)(this, zQ, 0)), this.separateCullingPass = ((0, le.k)(this, LQ), (0, le.k)(this, TQ, !1)), this._fogEnabled = ((0, le.k)(this, UQ), (0, le.k)(this, qQ, !0)), this.pointSize = ((0, le.k)(this, JQ), (0, le.k)(this, WQ, 1)), this.zOffset = ((0, le.k)(this, CQ), (0, le.k)(this, yQ, 0)), this.zOffsetUnits = ((0, le.k)(this, IQ), (0, le.k)(this, HQ, 0)), this.clipPlane = (0, le.k)(this, sQ), this.stencil = new we, this._isVertexOutputInvariant = (0, le.k)(this, bQ, ee.ForceVertexOutputInvariant), this._materialContext = (0, le.k)(this, dQ), this._useUBO = !1, this._fillMode = ee.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Qe;
          const oe = je || ne.b.LastCreatedScene;
          oe && (this._scene = oe, this._dirtyCallbacks = {}, this._forceGLSL = Ye, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Qe || ae.f.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.Dw().createMaterialContext(), this._drawWrapper = new ie.d(this._scene.Dw(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new re.b(this._scene.Dw(), void 0, void 0, Qe), this._useUBO = this.yE().Dw().supportsUniformBuffers, this._createUniformBuffer(), Me || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ee.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ee = this.yE().Dw();
          this._uniformBuffer?.dispose(), ee.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new re.b(ee, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new re.b(this._scene.Dw(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(ee, Qe) {
          return !0
        }
        isReadyForSubMesh(ee, Qe, je) {
          const le = Qe.materialDefines;
          return !!le && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = le, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        yE() {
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
          let Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const je = this.yE().meshes;
          for (const ee of je)
            if (ee.fT)
              for (const je of ee.fT)
                if (je.Mf() === this)
                  for (const ee of je._drawWrappers) ee && this._materialContext === ee.materialContext && (ee._wasPreviouslyReady = !1, ee._wasPreviouslyUsingInstances = null, ee._forceRebindOnNextCall = Qe);
          Qe && this.Yae(ee.AllDirtyFlag)
        }
        _preBind(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const le = this._scene.Dw(),
            Me = (null == je ? this.sideOrientation : je) === ee.ClockWiseSideOrientation,
            ae = Qe || this._getDrawWrapper();
          return (0, Ne.d)(ae) && ae.materialContext && (ae.materialContext.useVertexPulling = this.useVertexPulling), le.enableEffect(ae), le.setState(this.backFaceCulling, this.zOffset, !1, Me, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), Me
        }
        bind(ee, Qe) {}
        buildUniformLayout() {
          const ee = this._uniformBuffer;
          this._eventInfo.ubo = ee, this._callbackPluginEventGeneric(8, this._eventInfo), ee.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ee, Qe, je) {
          const le = je._drawWrapper;
          this._eventInfo.subMesh = je, this._callbackPluginEventBindForSubMesh(this._eventInfo), le._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ee) {}
        bindView(ee) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ee.setMatrix("view", this.yE().getViewMatrix())
        }
        bindViewProjection(ee) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ee.setMatrix("viewProjection", this.yE().getTransformMatrix()), ee.setMatrix("projection", this.yE().getProjectionMatrix()), ee.setMatrix("inverseProjection", this.yE().getInverseProjectionMatrix()))
        }
        bindEyePosition(ee, Qe) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ee, Qe)
        }
        _afterBind(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Qe && (this._needToBindSceneUbo = !1, (0, fe.r)(Qe, this.yE().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ee ? ee.visibility : 1, this._onBindObservable && ee && this._onBindObservable.notifyObservers(ee), this.disableDepthWrite) {
            const ee = this._scene.Dw();
            this._cachedDepthWriteState = ee.getDepthWrite(), ee.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ee = this._scene.Dw();
            this._cachedColorWriteState = ee.getColorWrite(), ee.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ee = this._scene.Dw();
            this._cachedDepthFunctionState = ee.getDepthFunction() || 0, ee.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.Dw().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.Dw().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.Dw().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(Qe, je) {
          const le = {};
          if (this._serializePlugins(le), ee._ParsePlugins(le, Qe, this._scene, je), this.pluginManager)
            for (const ee of this.pluginManager._plugins) {
              const je = Qe.pluginManager.getPlugin(ee.name);
              je && ee.copyTo(je)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ee = [];
            for (const Qe in this.meshMap) {
              const je = this.meshMap[Qe];
              je && ee.push(je)
            }
            return ee
          }
          return this._scene.meshes.filter((ee => ee.material === this))
        }
        forceCompilation(ee, Qe, je, le) {
          const Me = {
              clipPlane: !1,
              useInstances: !1,
              ...je
            },
            ae = this.yE(),
            Re = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const ne = () => {
            if (!this._scene || !this._scene.Dw()) return;
            const je = ae.clipPlane;
            if (Me.clipPlane && (ae.clipPlane = new Ke.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let je = !0,
                ae = null;
              if (ee.fT) {
                const Qe = new Ye.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
                Qe.materialDefines && (Qe.materialDefines._renderId = -1), this.isReadyForSubMesh(ee, Qe, Me.useInstances) || (Qe.effect && Qe.effect.getCompilationError() && Qe.effect.allFallbacksProcessed() ? ae = Qe.effect.getCompilationError() : (je = !1, setTimeout(ne, 16)))
              }
              je && (this.allowShaderHotSwapping = Re, ae && le && le(ae), Qe && Qe(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Re, Qe && Qe(this)) : setTimeout(ne, 16);
            Me.clipPlane && (ae.clipPlane = je)
          };
          ne()
        }
        async forceCompilationAsync(ee, Qe) {
          return await new Promise(((je, le) => {
            this.forceCompilation(ee, (() => {
              je()
            }), Qe, (ee => {
              le(ee)
            }))
          }))
        }
        Yae(Qe) {
          this.yE().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ee._DirtyCallbackArray.length = 0, Qe & ee.ImageProcessingDirtyFlag && ee._DirtyCallbackArray.push(ee._ImageProcessingDirtyCallBack), Qe & ee.TextureDirtyFlag && ee._DirtyCallbackArray.push(ee._TextureDirtyCallBack), Qe & ee.LightDirtyFlag && ee._DirtyCallbackArray.push(ee._LightsDirtyCallBack), Qe & ee.FresnelDirtyFlag && ee._DirtyCallbackArray.push(ee._FresnelDirtyCallBack), Qe & ee.AttributesDirtyFlag && ee._DirtyCallbackArray.push(ee._AttributeDirtyCallBack), Qe & ee.MiscDirtyFlag && ee._DirtyCallbackArray.push(ee._MiscDirtyCallBack), Qe & ee.PrePassDirtyFlag && ee._DirtyCallbackArray.push(ee._PrePassDirtyCallBack), ee._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ee._RunDirtyCallBacks), this.yE().resetCachedMaterial())
        }
        resetDrawCache() {
          const ee = this.yE().meshes;
          for (const Qe of ee)
            if (Qe.fT)
              for (const ee of Qe.fT) ee.Mf() === this && ee.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ee) {
          const Qe = this.yE();
          if (Qe.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const je = Qe.meshes;
          for (const le of je)
            if (le.fT)
              for (const je of le.fT) {
                if ((je.Mf() || (Qe._hasDefaultMaterial ? Qe.defaultMaterial : null)) === this)
                  for (const Qe of je._drawWrappers) Qe && Qe.defines && Qe.defines.markAllAsDirty && this._materialContext === Qe.materialContext && ee(Qe.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.yE().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ee = this.yE().enablePrePassRenderer();
          ee && ee.Yae()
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
            this.sE.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ee)
            }))
          }
        }
        setPrePassRenderer(ee) {
          return !1
        }
        dispose(ee, Qe, je) {
          const le = this.yE();
          if (le.stopAnimation(this), le.freeProcessedMaterials(), le.removeMaterial(this), this._eventInfo.forceDisposeTextures = Qe, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ee = this._parentContainer.materials.indexOf(this);
            ee > -1 && this._parentContainer.materials.splice(ee, 1), this._parentContainer = null
          }
          if (!0 !== je)
            if (this.meshMap)
              for (const Me in this.meshMap) {
                const ee = this.meshMap[Me];
                this._disposeMeshResources(ee)
              } else {
                const ee = le.meshes;
                for (const Qe of ee) this._disposeMeshResources(Qe)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.sE.notifyObservers(this), this.sE.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ee) {
          if (!ee) return;
          const Qe = ee.geometry,
            je = ee._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ee.fT && je)
              for (const le of ee.fT) {
                const ee = le._drawWrappers;
                for (let Me = 0; Me < ee.length; Me++) {
                  const ae = ee[Me]?.effect;
                  if (!ae) continue;
                  je[Me] === this && (Qe?._releaseVertexArrayObject(ae), le._removeDrawWrapper(Me, !0, !0))
                }
              }
          } else Qe?._releaseVertexArrayObject(this._drawWrapper.effect);
          ee.material !== this || ee.Foe || (ee.material = null)
        }
        serialize() {
          const ee = Ae.c.Serialize(this);
          return ee.stencil = this.stencil.serialize(), ee.uniqueId = this.uniqueId, this._serializePlugins(ee), ee
        }
        _serializePlugins(ee) {
          if (ee.plugins = {}, this.pluginManager)
            for (const Qe of this.pluginManager._plugins) Qe.doNotSerialize || (ee.plugins[Qe.getClassName()] = Qe.serialize())
        }
        static ParseAlphaMode(ee, Qe) {
          void 0 !== ee._alphaMode ? Qe._alphaMode = Array.isArray(ee._alphaMode) ? [...ee._alphaMode] : [ee._alphaMode] : void 0 !== ee.alphaMode ? Qe._alphaMode = Array.isArray(ee.alphaMode) ? [...ee.alphaMode] : [ee.alphaMode] : Qe._alphaMode = [2]
        }
        static Parse(Qe, je, le) {
          if (Qe.customType) {
            if ("BABYLON.PBRMaterial" === Qe.customType && Qe.overloadedAlbedo && (Qe.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return oe.d.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Qe.customType = "BABYLON.StandardMaterial";
          const Me = ae.f.Instantiate(Qe.customType).Parse(Qe, je, le);
          return Me._loadedUniqueId = Qe.uniqueId, ee.ParseAlphaMode(Qe, Me), Me
        }
        static _ParsePlugins(ee, Qe, je, le) {
          if (ee.plugins)
            for (const Me in ee.plugins) {
              const Re = ee.plugins[Me];
              let ne = Qe.pluginManager?.getPlugin(Re.name);
              if (!ne) {
                const ee = ae.f.Instantiate("BABYLON." + Me);
                ee && (ne = new ee(Qe))
              }
              ne?.parse(Re, je, le)
            }
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [(0, Me.J)()], je = [(0, Me.J)()], Pe = [(0, Me.J)()], me = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)("alpha")], he = [(0, Me.J)("backFaceCulling")], Ge = [(0, Me.J)("textureRepetitionMode")], Fe = [(0, Me.J)("textureRepetitionHexTilingParams")], ge = [(0, Me.J)("cullBackFaces")], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], Le = [(0, Me.J)()], Te = [(0, Me.J)()], Ue = [(0, Me.J)()], qe = [(0, Me.J)()], Je = [(0, Me.J)()], We = [(0, Me.J)("fogEnabled")], Ce = [(0, Me.J)()], ye = [(0, Me.J)()], Ie = [(0, Me.J)()], He = [(0, Me.J)()], se = [(0, Me.J)()], be = [(0, Me.J)()], de = [(0, Me.J)()], ke = [(0, Me.J)()], (0, le.h)(ee, null, He, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ee => "pointsCloud" in ee,
            get: ee => ee.pointsCloud
          },
          metadata: ae
        }, null, Oe), (0, le.h)(ee, null, se, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "fillMode" in ee,
            get: ee => ee.fillMode
          },
          metadata: ae
        }, null, Oe), (0, le.h)(ee, null, be, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLogarithmicDepth" in ee,
            get: ee => ee.useLogarithmicDepth
          },
          metadata: ae
        }, null, Oe), (0, le.h)(ee, null, ke, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "transparencyMode" in ee,
            get: ee => ee.transparencyMode
          },
          metadata: ae
        }, null, Oe), (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Qe) => {
              ee.id = Qe
            }
          },
          metadata: ae
        }, Xe, xe), (0, le.h)(null, null, je, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ee => "uniqueId" in ee,
            get: ee => ee.uniqueId,
            set: (ee, Qe) => {
              ee.uniqueId = Qe
            }
          },
          metadata: ae
        }, Ee, Ve), (0, le.h)(null, null, Pe, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ee => "name" in ee,
            get: ee => ee.name,
            set: (ee, Qe) => {
              ee.name = Qe
            }
          },
          metadata: ae
        }, ue, Ze), (0, le.h)(null, null, me, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ee => "metadata" in ee,
            get: ee => ee.metadata,
            set: (ee, Qe) => {
              ee.metadata = Qe
            }
          },
          metadata: ae
        }, De, eQ), (0, le.h)(null, null, pe, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ee => "checkReadyOnEveryCall" in ee,
            get: ee => ee.checkReadyOnEveryCall,
            set: (ee, Qe) => {
              ee.checkReadyOnEveryCall = Qe
            }
          },
          metadata: ae
        }, QQ, jQ), (0, le.h)(null, null, ce, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ee => "checkReadyOnlyOnce" in ee,
            get: ee => ee.checkReadyOnlyOnce,
            set: (ee, Qe) => {
              ee.checkReadyOnlyOnce = Qe
            }
          },
          metadata: ae
        }, lQ, MQ), (0, le.h)(null, null, ve, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ee => "state" in ee,
            get: ee => ee.state,
            set: (ee, Qe) => {
              ee.state = Qe
            }
          },
          metadata: ae
        }, aQ, RQ), (0, le.h)(null, null, Se, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "_alpha" in ee,
            get: ee => ee._alpha,
            set: (ee, Qe) => {
              ee._alpha = Qe
            }
          },
          metadata: ae
        }, nQ, YQ), (0, le.h)(null, null, he, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ee => "_backFaceCulling" in ee,
            get: ee => ee._backFaceCulling,
            set: (ee, Qe) => {
              ee._backFaceCulling = Qe
            }
          },
          metadata: ae
        }, rQ, oQ), (0, le.h)(null, null, Ge, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_textureRepetitionMode" in ee,
            get: ee => ee._textureRepetitionMode,
            set: (ee, Qe) => {
              ee._textureRepetitionMode = Qe
            }
          },
          metadata: ae
        }, KQ, iQ), (0, le.h)(null, null, Fe, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRepetitionHexTilingParams" in ee,
            get: ee => ee.textureRepetitionHexTilingParams,
            set: (ee, Qe) => {
              ee.textureRepetitionHexTilingParams = Qe
            }
          },
          metadata: ae
        }, AQ, wQ), (0, le.h)(null, null, ge, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ee => "_cullBackFaces" in ee,
            get: ee => ee._cullBackFaces,
            set: (ee, Qe) => {
              ee._cullBackFaces = Qe
            }
          },
          metadata: ae
        }, fQ, NQ), (0, le.h)(null, null, te, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ee => "sideOrientation" in ee,
            get: ee => ee.sideOrientation,
            set: (ee, Qe) => {
              ee.sideOrientation = Qe
            }
          },
          metadata: ae
        }, PQ, mQ), (0, le.h)(null, null, Be, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_alphaMode" in ee,
            get: ee => ee._alphaMode,
            set: (ee, Qe) => {
              ee._alphaMode = Qe
            }
          },
          metadata: ae
        }, pQ, cQ), (0, le.h)(null, null, ze, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ee => "_needDepthPrePass" in ee,
            get: ee => ee._needDepthPrePass,
            set: (ee, Qe) => {
              ee._needDepthPrePass = Qe
            }
          },
          metadata: ae
        }, vQ, SQ), (0, le.h)(null, null, Le, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableDepthWrite" in ee,
            get: ee => ee.disableDepthWrite,
            set: (ee, Qe) => {
              ee.disableDepthWrite = Qe
            }
          },
          metadata: ae
        }, hQ, GQ), (0, le.h)(null, null, Te, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableColorWrite" in ee,
            get: ee => ee.disableColorWrite,
            set: (ee, Qe) => {
              ee.disableColorWrite = Qe
            }
          },
          metadata: ae
        }, FQ, gQ), (0, le.h)(null, null, Ue, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceDepthWrite" in ee,
            get: ee => ee.forceDepthWrite,
            set: (ee, Qe) => {
              ee.forceDepthWrite = Qe
            }
          },
          metadata: ae
        }, tQ, BQ), (0, le.h)(null, null, qe, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ee => "depthFunction" in ee,
            get: ee => ee.depthFunction,
            set: (ee, Qe) => {
              ee.depthFunction = Qe
            }
          },
          metadata: ae
        }, zQ, LQ), (0, le.h)(null, null, Je, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ee => "separateCullingPass" in ee,
            get: ee => ee.separateCullingPass,
            set: (ee, Qe) => {
              ee.separateCullingPass = Qe
            }
          },
          metadata: ae
        }, TQ, UQ), (0, le.h)(null, null, We, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "_fogEnabled" in ee,
            get: ee => ee._fogEnabled,
            set: (ee, Qe) => {
              ee._fogEnabled = Qe
            }
          },
          metadata: ae
        }, qQ, JQ), (0, le.h)(null, null, Ce, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ee => "pointSize" in ee,
            get: ee => ee.pointSize,
            set: (ee, Qe) => {
              ee.pointSize = Qe
            }
          },
          metadata: ae
        }, WQ, CQ), (0, le.h)(null, null, ye, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "zOffset" in ee,
            get: ee => ee.zOffset,
            set: (ee, Qe) => {
              ee.zOffset = Qe
            }
          },
          metadata: ae
        }, yQ, IQ), (0, le.h)(null, null, Ie, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ee => "zOffsetUnits" in ee,
            get: ee => ee.zOffsetUnits,
            set: (ee, Qe) => {
              ee.zOffsetUnits = Qe
            }
          },
          metadata: ae
        }, HQ, sQ), (0, le.h)(null, null, de, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ee => "_isVertexOutputInvariant" in ee,
            get: ee => ee._isVertexOutputInvariant,
            set: (ee, Qe) => {
              ee._isVertexOutputInvariant = Qe
            }
          },
          metadata: ae
        }, bQ, dQ), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee.TriangleFillMode = 0, ee.WireFrameFillMode = 1, ee.PointFillMode = 2, ee.PointListDrawMode = 3, ee.LineListDrawMode = 4, ee.LineLoopDrawMode = 5, ee.LineStripDrawMode = 6, ee.TriangleStripDrawMode = 7, ee.TriangleFanDrawMode = 8, ee.ClockWiseSideOrientation = 0, ee.CounterClockWiseSideOrientation = 1, ee.ImageProcessingDirtyFlag = 64, ee.TextureDirtyFlag = 1, ee.LightDirtyFlag = 2, ee.FresnelDirtyFlag = 4, ee.AttributesDirtyFlag = 8, ee.MiscDirtyFlag = 16, ee.PrePassDirtyFlag = 32, ee.AllDirtyFlag = 127, ee.MATERIAL_OPAQUE = 0, ee.MATERIAL_ALPHATEST = 1, ee.MATERIAL_ALPHABLEND = 2, ee.MATERIAL_ALPHATESTANDBLEND = 3, ee.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ee.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ee.LIGHTFALLOFF_PHYSICAL = 0, ee.LIGHTFALLOFF_GLTF = 1, ee.LIGHTFALLOFF_STANDARD = 2, ee.OnEventObservable = new Re.e, ee.ForceVertexOutputInvariant = !1, ee._AllDirtyCallBack = ee => ee.markAllAsDirty(), ee._ImageProcessingDirtyCallBack = ee => ee.markAsImageProcessingDirty(), ee._TextureDirtyCallBack = ee => ee.markAsTexturesDirty(), ee._FresnelDirtyCallBack = ee => ee.markAsFresnelDirty(), ee._MiscDirtyCallBack = ee => ee.markAsMiscDirty(), ee._PrePassDirtyCallBack = ee => ee.markAsPrePassDirty(), ee._LightsDirtyCallBack = ee => ee.markAsLightDirty(), ee._AttributeDirtyCallBack = ee => ee.markAsAttributesDirty(), ee._FresnelAndMiscDirtyCallBack = Qe => {
        ee._FresnelDirtyCallBack(Qe), ee._MiscDirtyCallBack(Qe)
      }, ee._TextureAndMiscDirtyCallBack = Qe => {
        ee._TextureDirtyCallBack(Qe), ee._MiscDirtyCallBack(Qe)
      }, ee._DirtyCallbackArray = [], ee._RunDirtyCallBacks = Qe => {
        for (const je of ee._DirtyCallbackArray) je(Qe)
      }, ee
    })();
    Object.getOwnPropertyDescriptor(me.prototype, "pluginManager") || Object.defineProperty(me.prototype, "pluginManager", (0, Pe.h)("Material", "pluginManager"))
  },
  44762: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(44325);
    class Me {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ee) {
        this._DiffuseTextureEnabled !== ee && (this._DiffuseTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ee) {
        this._BaseWeightTextureEnabled !== ee && (this._BaseWeightTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ee) {
        this._BaseDiffuseRoughnessTextureEnabled !== ee && (this._BaseDiffuseRoughnessTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ee) {
        this._DetailTextureEnabled !== ee && (this._DetailTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ee) {
        this._DecalMapEnabled !== ee && (this._DecalMapEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ee) {
        this._AmbientTextureEnabled !== ee && (this._AmbientTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ee) {
        this._OpacityTextureEnabled !== ee && (this._OpacityTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ee) {
        this._ReflectionTextureEnabled !== ee && (this._ReflectionTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ee) {
        this._EmissiveTextureEnabled !== ee && (this._EmissiveTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ee) {
        this._SpecularTextureEnabled !== ee && (this._SpecularTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ee) {
        this._BumpTextureEnabled !== ee && (this._BumpTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ee) {
        this._LightmapTextureEnabled !== ee && (this._LightmapTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ee) {
        this._RefractionTextureEnabled !== ee && (this._RefractionTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ee) {
        this._ColorGradingTextureEnabled !== ee && (this._ColorGradingTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ee) {
        this._FresnelEnabled !== ee && (this._FresnelEnabled = ee, le.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ee) {
        this._ClearCoatTextureEnabled !== ee && (this._ClearCoatTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ee) {
        this._ClearCoatBumpTextureEnabled !== ee && (this._ClearCoatBumpTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ee) {
        this._ClearCoatTintTextureEnabled !== ee && (this._ClearCoatTintTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ee) {
        this._SheenTextureEnabled !== ee && (this._SheenTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ee) {
        this._AnisotropicTextureEnabled !== ee && (this._AnisotropicTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ee) {
        this._ThicknessTextureEnabled !== ee && (this._ThicknessTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ee) {
        this._RefractionIntensityTextureEnabled !== ee && (this._RefractionIntensityTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ee) {
        this._TranslucencyIntensityTextureEnabled !== ee && (this._TranslucencyIntensityTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ee) {
        this._TranslucencyColorTextureEnabled !== ee && (this._TranslucencyColorTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ee) {
        this._IridescenceTextureEnabled !== ee && (this._IridescenceTextureEnabled = ee, le.c.MarkAllMaterialsAsDirty(1))
      }
    }
    Me._DiffuseTextureEnabled = !0, Me._BaseWeightTextureEnabled = !0, Me._BaseDiffuseRoughnessTextureEnabled = !0, Me._DetailTextureEnabled = !0, Me._DecalMapEnabled = !0, Me._AmbientTextureEnabled = !0, Me._OpacityTextureEnabled = !0, Me._ReflectionTextureEnabled = !0, Me._EmissiveTextureEnabled = !0, Me._SpecularTextureEnabled = !0, Me._BumpTextureEnabled = !0, Me._LightmapTextureEnabled = !0, Me._RefractionTextureEnabled = !0, Me._ColorGradingTextureEnabled = !0, Me._FresnelEnabled = !0, Me._ClearCoatTextureEnabled = !0, Me._ClearCoatBumpTextureEnabled = !0, Me._ClearCoatTintTextureEnabled = !0, Me._SheenTextureEnabled = !0, Me._AnisotropicTextureEnabled = !0, Me._ThicknessTextureEnabled = !0, Me._RefractionIntensityTextureEnabled = !0, Me._TranslucencyIntensityTextureEnabled = !0, Me._TranslucencyColorTextureEnabled = !0, Me._IridescenceTextureEnabled = !0
  },
  44748: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => te,
      B: () => Be,
      D: () => Ae,
      H: () => ie,
      L: () => se,
      N: () => We,
      O: () => qe,
      Q: () => Ue,
      R: () => pe,
      V: () => Le,
      X: () => be,
      _: () => de,
      ab: () => ke,
      bb: () => Ee,
      c: () => Te,
      d: () => Se,
      f: () => Ke,
      fb: () => Xe,
      i: () => Pe,
      ib: () => xe,
      j: () => me,
      l: () => ge,
      m: () => Ye,
      mb: () => we,
      q: () => fe,
      r: () => Ne,
      s: () => ce,
      w: () => ze,
      z: () => ve
    });
    var le = je(42668),
      Me = je(40933),
      ae = je(44623),
      Re = je(44756),
      ne = je(44762);

    function Ye(ee, Qe, je) {
      if (!ee || ee.LOGARITHMICDEPTH || ee.indexOf && ee.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ee = je.activeCamera;
        1 === ee.mode && le.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Qe.setFloat("logarithmicDepthConstant", 2 / (Math.log(ee.maxZ + 1) / Math.LN2))
      }
    }
    const re = {
        r: 0,
        g: 0,
        b: 0
      },
      oe = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Ke(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      je && ee.fogEnabled && (!Qe || Qe.applyFog) && 0 !== ee.fogMode && (je.setFloat4("vFogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), le ? (ee.fogColor.toLinearSpaceToRef(re, ee.Dw().useExactSrgbConversions), je.setColor3("vFogColor", re)) : je.setColor3("vFogColor", ee.fogColor))
    }

    function ie(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
      const Ke = ee.numMaxInfluencers || ee.numInfluencers;
      return Ke <= 0 ? 0 : (Qe.push("#define MORPHTARGETS"), ee.hasPositions && Qe.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ee.hasNormals && Qe.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ee.hasTangents && Qe.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ee.hasUVs && Qe.push("#define MORPHTARGETTEXTURE_HASUVS"), ee.hasUV2s && Qe.push("#define MORPHTARGETTEXTURE_HASUV2S"), ee.hasColors && Qe.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ee.supportsPositions && Me && Qe.push("#define MORPHTARGETS_POSITION"), ee.supportsNormals && ae && Qe.push("#define MORPHTARGETS_NORMAL"), ee.supportsTangents && Re && Qe.push("#define MORPHTARGETS_TANGENT"), ee.supportsUVs && ne && Qe.push("#define MORPHTARGETS_UV"), ee.supportsUV2s && Ye && Qe.push("#define MORPHTARGETS_UV2"), ee.supportsColors && re && Qe.push("#define MORPHTARGETS_COLOR"), Qe.push("#define NUM_MORPH_INFLUENCERS " + Ke), ee.isUsingTextureForTargets && Qe.push("#define MORPHTARGETS_TEXTURE"), oe.NUM_MORPH_INFLUENCERS = Ke, oe.NORMAL = ae, oe.TANGENT = Re, oe.UV = ne, oe.UV2 = Ye, oe.COLOR = re, Ae(je, le, oe, Me), Ke)
    }

    function Ae(ee, Qe, je) {
      let ae = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Re = je.NUM_MORPH_INFLUENCERS;
      if (Re > 0 && Me.b.LastCreatedEngine) {
        const ne = Me.b.LastCreatedEngine.getCaps().maxVertexAttribs,
          Ye = Qe.morphTargetManager;
        if (Ye?.isUsingTextureForTargets) return;
        const re = Ye && Ye.supportsPositions && ae,
          oe = Ye && Ye.supportsNormals && je.NORMAL,
          Ke = Ye && Ye.supportsTangents && je.TANGENT,
          ie = Ye && Ye.supportsUVs && je.UV1,
          Ae = Ye && Ye.supportsUV2s && je.UV2,
          we = Ye && Ye.supportsColors && je.VERTEXCOLOR;
        for (let je = 0; je < Re; je++) re && ee.push("position" + je), oe && ee.push("normal" + je), Ke && ee.push("tangent" + je), ie && ee.push("uv_" + je), Ae && ee.push("uv2_" + je), we && ee.push("color" + je), ee.length > ne && le.d.Error("Cannot add more vertex attributes for mesh " + Qe.name)
      }
    }

    function we(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ee.push("world0"), ee.push("world1"), ee.push("world2"), ee.push("world3"), Qe && (ee.push("previousWorld0"), ee.push("previousWorld1"), ee.push("previousWorld2"), ee.push("previousWorld3"))
    }

    function fe(ee, Qe) {
      const je = ee.morphTargetManager;
      ee && je && Qe.setFloatArray("morphTargetInfluences", je.influences)
    }

    function Ne(ee, Qe) {
      Qe.bindToEffect(ee, "Scene")
    }

    function Pe(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        re = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        oe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Ke = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        ie = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ee.texturesEnabled && Me && ne.e.ReflectionTextureEnabled) {
        if (je.Zje("reflectionMatrix", Me.getReflectionTextureMatrix()), je.updateFloat2("vReflectionInfos", Me.level * ee.iblIntensity, ie), Ye && Me.boundingBoxSize) {
          const ee = Me;
          je.updateVector3("vReflectionPosition", ee.boundingBoxPosition), je.updateVector3("vReflectionSize", ee.boundingBoxSize)
        }
        if (ae) {
          const ee = Me.getSize().width;
          je.updateFloat2("vReflectionFilteringInfo", ee, Math.log2(ee))
        }
        if (oe && !Qe.USEIRRADIANCEMAP) {
          const ee = Me.sphericalPolynomial;
          if (Qe.USESPHERICALFROMREFLECTIONMAP && ee)
            if (Qe.SPHERICAL_HARMONICS) {
              const Qe = ee.preScaledHarmonics;
              je.updateVector3("vSphericalL00", Qe.l00), je.updateVector3("vSphericalL1_1", Qe.l1_1), je.updateVector3("vSphericalL10", Qe.l10), je.updateVector3("vSphericalL11", Qe.l11), je.updateVector3("vSphericalL2_2", Qe.l2_2), je.updateVector3("vSphericalL2_1", Qe.l2_1), je.updateVector3("vSphericalL20", Qe.l20), je.updateVector3("vSphericalL21", Qe.l21), je.updateVector3("vSphericalL22", Qe.l22)
            } else je.updateFloat3("vSphericalX", ee.x.x, ee.x.y, ee.x.z), je.updateFloat3("vSphericalY", ee.y.x, ee.y.y, ee.y.z), je.updateFloat3("vSphericalZ", ee.z.x, ee.z.y, ee.z.z), je.updateFloat3("vSphericalXX_ZZ", ee.xx.x - ee.zz.x, ee.xx.y - ee.zz.y, ee.xx.z - ee.zz.z), je.updateFloat3("vSphericalYY_ZZ", ee.yy.x - ee.zz.x, ee.yy.y - ee.zz.y, ee.yy.z - ee.zz.z), je.updateFloat3("vSphericalZZ", ee.zz.x, ee.zz.y, ee.zz.z), je.updateFloat3("vSphericalXY", ee.xy.x, ee.xy.y, ee.xy.z), je.updateFloat3("vSphericalYZ", ee.yz.x, ee.yz.y, ee.yz.z), je.updateFloat3("vSphericalZX", ee.zx.x, ee.zx.y, ee.zx.z)
        } else re && Qe.USEIRRADIANCEMAP && Qe.USE_IRRADIANCE_DOMINANT_DIRECTION && Me.irradianceTexture && je.updateVector3("vReflectionDominantDirection", Me.irradianceTexture._dominantDirection);
        Re && je.updateFloat3("vReflectionMicrosurfaceInfos", Me.getSize().width, Me.lodGenerationScale, Me.lodGenerationOffset)
      }
      Ke && je.updateColor3("vReflectionColor", le)
    }

    function me(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (le && ne.e.ReflectionTextureEnabled) {
        Qe.LODBASEDMICROSFURACE ? je.setTexture("reflectionSampler", le) : (je.setTexture("reflectionSampler", le._lodTextureMid || le), je.setTexture("reflectionSamplerLow", le._lodTextureLow || le), je.setTexture("reflectionSamplerHigh", le._lodTextureHigh || le)), Qe.USEIRRADIANCEMAP && je.setTexture("irradianceSampler", le.irradianceTexture);
        const ae = ee.iblCdfGenerator;
        Me && ae && je.setTexture("icdfSampler", ae.getIcdfTexture())
      }
    }

    function pe(ee, Qe, je) {
      Qe._needUVs = !0, Qe[je] = !0, ee.optimizeUVAllocation && ee.getTextureMatrix().isIdentityAs3x2() ? (Qe[je + "DIRECTUV"] = ee.coordinatesIndex + 1, Qe["MAINUV" + (ee.coordinatesIndex + 1)] = !0) : Qe[je + "DIRECTUV"] = 0
    }

    function ce(ee, Qe, je) {
      const le = ee.getTextureMatrix();
      Qe.Zje(je + "Matrix", le)
    }

    function ve(ee, Qe, je) {
      je.BAKED_VERTEX_ANIMATION_TEXTURE && je.INSTANCES && ee.push("bakedVertexAnimationSettingsInstanced")
    }

    function Se(ee, Qe, je) {
      var le;
      if (Qe && ee && (ee.computeBonesUsingShaders && Qe._bonesComputationForcedToCPU && (ee.computeBonesUsingShaders = !1), ee.useBones && ee.computeBonesUsingShaders && ee.skeleton)) {
        const Me = ee.skeleton;
        if (Me.isUsingTextureForMatrices && Qe.getUniformIndex("boneTextureInfo") > -1) {
          const je = Me.getTransformMatrixTexture(ee);
          Qe.setTexture("boneSampler", je), Qe.setFloat2("boneTextureInfo", Me._textureWidth, Me._textureHeight)
        } else {
          const ae = Me.getTransformMatrices(ee);
          ae && (Qe.setMatrices("mBones", ae), je && ee.yE().prePassRenderer && ee.yE().prePassRenderer.getIndex(2) && (je.previousBones[ee.uniqueId] || (je.previousBones[ee.uniqueId] = ae.slice()), Qe.setMatrices("mPreviousBones", je.previousBones[ee.uniqueId]), le = ae, je.previousBones[ee.uniqueId].set(le)))
        }
      }
    }

    function he(ee, Qe, je, le, Me) {
      let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ee._bindLight(Qe, je, le, Me, ae)
    }
    const Ge = 4,
      Fe = new WeakMap;

    function ge(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const ae = Math.min(Qe.lightSources.length, Me);
      for (let Re = 0; Re < ae; Re++) {
        he(Qe.lightSources[Re], Re, ee, je, "boolean" === typeof le ? le : le.SPECULARTERM, Qe.receiveShadows)
      }
    }

    function te(ee, Qe, je, le) {
      je.NUM_BONE_INFLUENCERS > 0 && (le.addCPUSkinningFallback(0, Qe), ee.push("matricesIndices"), ee.push("matricesWeights"), je.NUM_BONE_INFLUENCERS > 4 && (ee.push("matricesIndicesExtra"), ee.push("matricesWeightsExtra")))
    }

    function Be(ee, Qe) {
      (Qe.INSTANCES || Qe.THIN_INSTANCES) && we(ee, !!Qe.PREPASS_VELOCITY), Qe.INSTANCESCOLOR && ee.push("instanceColor")
    }

    function ze(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Me = 0;
      for (let ae = 0; ae < je && ee["LIGHT" + ae]; ae++) ae > 0 && (Me = le + ae, Qe.addFallback(Me, "LIGHT" + ae)), ee.SHADOWS || (ee["SHADOW" + ae] && Qe.addFallback(le, "SHADOW" + ae), ee["SHADOWPCF" + ae] && Qe.addFallback(le, "SHADOWPCF" + ae), ee["SHADOWPCSS" + ae] && Qe.addFallback(le, "SHADOWPCSS" + ae), ee["SHADOWPOISSON" + ae] && Qe.addFallback(le, "SHADOWPOISSON" + ae), ee["SHADOWESM" + ae] && Qe.addFallback(le, "SHADOWESM" + ae), ee["SHADOWCLOSEESM" + ae] && Qe.addFallback(le, "SHADOWCLOSEESM" + ae));
      return Me
    }

    function Le(ee, Qe, je, le, Me, ae, Re) {
      let ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        re = arguments.length > 9 ? arguments[9] : void 0,
        oe = arguments.length > 10 ? arguments[10] : void 0;
      if (Re._areMiscDirty) {
        Re.LOGARITHMICDEPTH = je, Re.POINTSIZE = le, Re.FOG = Me && function(ee, Qe) {
          return Qe.fogEnabled && ee.applyFog && 0 !== Qe.fogMode
        }(ee, Qe), Re.NONUNIFORMSCALING = ee.nonUniformScaling, Re.ALPHATEST = ae, Re.DECAL_AFTER_DETAIL = ne, Re.USE_VERTEX_PULLING = Ye, Re.RIGHT_HANDED = Qe.useRightHandedSystem;
        const Ke = Ye ? re?.geometry?.getIndexBuffer() : null,
          ie = !!re && re.isUnIndexed;
        Re.VERTEX_PULLING_USE_INDEX_BUFFER = !!Ke && !ie, Re.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Ke || ie) && Ke.is32Bits, Re.VERTEXOUTPUT_INVARIANT = !!oe
      }
    }

    function Te(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ee.lightsEnabled || le) return !0;
      const Me = Qe.lightSources,
        ae = Math.min(Me.length, je);
      for (let Re = 0; Re < ae; Re++)
        if (!Me[Re].areLightTexturesReady()) return !1;
      return !0
    }

    function Ue(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!je._areLightsDirty) return je._needNormals;
      const ne = ae;
      ae = function(ee, Qe) {
        const je = ee.Dw().getCaps().maxUniformBuffersPerShaderStage;
        if (null == je) return Qe;
        const le = Math.max(je - Ge, 1);
        return Math.min(Qe, le)
      }(ee, ae);
      let Ye = 0;
      const re = {
        needNormals: je._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ee.lightsEnabled && !Re) {
        Qe.lightSources.length > ae && ae < ne && function(ee, Qe, je, Me) {
          let ae = Fe.get(ee);
          ae || (ae = new Set, Fe.set(ee, ae)), ae.has(Me) || (ae.add(Me), le.d.Warn(`maxSimultaneousLights is ${Qe} but this engine supports at most ${je} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${Me} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${Me+Ge} uniform buffers, over the device limit of ${ee.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${je}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${je} or less to silence this warning.`))
        }(ee.Dw(), ne, ae, Math.min(Qe.lightSources.length, ne));
        for (const le of Qe.lightSources)
          if (Je(ee, Qe, le, Ye, je, Me, re), Ye++, Ye === ae) break
      }
      je.SPECULARTERM = re.specularEnabled, je.SHADOWS = re.shadowEnabled;
      const oe = Math.max(ae, je.MAXLIGHTCOUNT || 0);
      for (let le = Ye; le < oe; le++) void 0 !== je["LIGHT" + le] && (je["LIGHT" + le] = !1, je["HEMILIGHT" + le] = !1, je["POINTLIGHT" + le] = !1, je["DIRLIGHT" + le] = !1, je["SPOTLIGHT" + le] = !1, je["AREALIGHT" + le] = !1, je["CLUSTLIGHT" + le] = !1, je["SHADOW" + le] = !1, je["SHADOWCSM" + le] = !1, je["SHADOWCSMDEBUG" + le] = !1, je["SHADOWCSMNUM_CASCADES" + le] = !1, je["SHADOWCSMUSESHADOWMAXZ" + le] = !1, je["SHADOWCSMNOBLEND" + le] = !1, je["SHADOWCSM_RIGHTHANDED" + le] = !1, je["SHADOWPCF" + le] = !1, je["SHADOWPCSS" + le] = !1, je["SHADOWPOISSON" + le] = !1, je["SHADOWESM" + le] = !1, je["SHADOWCLOSEESM" + le] = !1, je["SHADOWCUBE" + le] = !1, je["SHADOWLOWQUALITY" + le] = !1, je["SHADOWMEDIUMQUALITY" + le] = !1);
      je.LIGHTCOUNT = Ye, je.MAXLIGHTCOUNT = ae;
      const Ke = ee.Dw().getCaps();
      return void 0 === je.SHADOWFLOAT && (re.needRebuild = !0), je.SHADOWFLOAT = re.shadowEnabled && (Ke.textureFloatRender && Ke.textureFloatLinearFiltering || Ke.textureHalfFloatRender && Ke.textureHalfFloatLinearFiltering), je.LIGHTMAPEXCLUDED = re.lightmapMode, re.needRebuild && je.rebuild(), re.needNormals
    }

    function qe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Qe && ne.e.ReflectionTextureEnabled) {
        if (!Qe.isReadyOrNotBlocking()) return !1;
        je._needNormals = !0, je.REFLECTION = !0, je.GAMMAREFLECTION = Qe.gammaSpace, je.RGBDREFLECTION = Qe.isRGBD, je.LODINREFLECTIONALPHA = Qe.lodLevelInAlpha, je.LINEARSPECULARREFLECTION = Qe.linearSpecularLOD, je.USEIRRADIANCEMAP = !1, je.LODBASEDMICROSFURACE = ee.Dw().getCaps().textureLOD;
        const Re = ee.Dw();
        switch (le && Me > 0 ? (je.NUM_SAMPLES = "" + Me, Re._features.needTypeSuffixInShaderConstants && (je.NUM_SAMPLES = je.NUM_SAMPLES + "u"), je.REALTIME_FILTERING = !0, ee.iblCdfGenerator && (je.IBL_CDF_FILTERING = !0)) : je.REALTIME_FILTERING = !1, je.INVERTCUBICMAP = 6 === Qe.coordinatesMode, je.REFLECTIONMAP_3D = Qe.isCube, je.REFLECTIONMAP_OPPOSITEZ = je.REFLECTIONMAP_3D && ee.useRightHandedSystem ? !Qe.invertZ : Qe.invertZ, je.REFLECTIONMAP_CUBIC = !1, je.REFLECTIONMAP_EXPLICIT = !1, je.REFLECTIONMAP_PLANAR = !1, je.REFLECTIONMAP_PROJECTION = !1, je.REFLECTIONMAP_SKYBOX = !1, je.REFLECTIONMAP_SPHERICAL = !1, je.REFLECTIONMAP_EQUIRECTANGULAR = !1, je.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, je.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Qe.coordinatesMode) {
          case 0:
            je.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            je.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            je.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            je.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            je.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            je.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            je.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            je.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            je.REFLECTIONMAP_CUBIC = !0, je.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Qe.boundingBoxSize
        }
        5 !== Qe.coordinatesMode && (Qe.irradianceTexture ? (je.USEIRRADIANCEMAP = !0, je.USESPHERICALFROMREFLECTIONMAP = !1, je.USESPHERICALINVERTEX = !1, Qe.irradianceTexture._dominantDirection ? je.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : je.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Qe.isCube && (je.USESPHERICALFROMREFLECTIONMAP = !0, je.USEIRRADIANCEMAP = !1, je.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, je.USESPHERICALINVERTEX = ae))
      } else je.REFLECTION = !1, je.REFLECTIONMAP_3D = !1, je.REFLECTIONMAP_SPHERICAL = !1, je.REFLECTIONMAP_PLANAR = !1, je.REFLECTIONMAP_CUBIC = !1, je.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, je.REFLECTIONMAP_PROJECTION = !1, je.REFLECTIONMAP_SKYBOX = !1, je.REFLECTIONMAP_EXPLICIT = !1, je.REFLECTIONMAP_EQUIRECTANGULAR = !1, je.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, je.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, je.INVERTCUBICMAP = !1, je.USESPHERICALFROMREFLECTIONMAP = !1, je.USEIRRADIANCEMAP = !1, je.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, je.USESPHERICALINVERTEX = !1, je.REFLECTIONMAP_OPPOSITEZ = !1, je.LODINREFLECTIONALPHA = !1, je.GAMMAREFLECTION = !1, je.RGBDREFLECTION = !1, je.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Je(ee, Qe, je, le, Me, Re, ne) {
      switch (ne.needNormals = !0, void 0 === Me["LIGHT" + le] && (ne.needRebuild = !0), Me["LIGHT" + le] = !0, Me["SPOTLIGHT" + le] = !1, Me["HEMILIGHT" + le] = !1, Me["POINTLIGHT" + le] = !1, Me["DIRLIGHT" + le] = !1, Me["AREALIGHT" + le] = !1, Me["CLUSTLIGHT" + le] = !1, je.prepareLightSpecificDefines(Me, le), Me["LIGHT_FALLOFF_PHYSICAL" + le] = !1, Me["LIGHT_FALLOFF_GLTF" + le] = !1, Me["LIGHT_FALLOFF_STANDARD" + le] = !1, je.falloffType) {
        case ae.b.FALLOFF_GLTF:
          Me["LIGHT_FALLOFF_GLTF" + le] = !0;
          break;
        case ae.b.FALLOFF_PHYSICAL:
          Me["LIGHT_FALLOFF_PHYSICAL" + le] = !0;
          break;
        case ae.b.FALLOFF_STANDARD:
          Me["LIGHT_FALLOFF_STANDARD" + le] = !0
      }
      if (Re && !je.specular.equalsFloats(0, 0, 0) && (ne.specularEnabled = !0), Me["SHADOW" + le] = !1, Me["SHADOWCSM" + le] = !1, Me["SHADOWCSMDEBUG" + le] = !1, Me["SHADOWCSMNUM_CASCADES" + le] = !1, Me["SHADOWCSMUSESHADOWMAXZ" + le] = !1, Me["SHADOWCSMNOBLEND" + le] = !1, Me["SHADOWCSM_RIGHTHANDED" + le] = !1, Me["SHADOWPCF" + le] = !1, Me["SHADOWPCSS" + le] = !1, Me["SHADOWPOISSON" + le] = !1, Me["SHADOWESM" + le] = !1, Me["SHADOWCLOSEESM" + le] = !1, Me["SHADOWCUBE" + le] = !1, Me["SHADOWLOWQUALITY" + le] = !1, Me["SHADOWMEDIUMQUALITY" + le] = !1, Qe && Qe.receiveShadows && ee.shadowsEnabled && je.shadowEnabled) {
        const Qe = je.getShadowGenerator(ee.activeCamera) ?? je.getShadowGenerator();
        if (Qe) {
          const ee = Qe.getShadowMap();
          ee && ee.renderList && ee.renderList.length > 0 && (ne.shadowEnabled = !0, Qe.prepareDefines(Me, le))
        }
      }
      je.lightmapMode != ae.b.LIGHTMAP_DEFAULT ? (ne.lightmapMode = !0, Me["LIGHTMAPEXCLUDED" + le] = !0, Me["LIGHTMAPNOSPECULAR" + le] = je.lightmapMode == ae.b.LIGHTMAP_SHADOWSONLY) : (Me["LIGHTMAPEXCLUDED" + le] = !1, Me["LIGHTMAPNOSPECULAR" + le] = !1)
    }

    function We(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ye = function(ee, Qe) {
          let je = !1;
          if (ee.activeCamera) {
            const le = Qe.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              Me = Qe.CAMERA_PERSPECTIVE ? 1 : 0,
              ae = 1 === ee.activeCamera.mode ? 1 : 0,
              Re = 0 === ee.activeCamera.mode ? 1 : 0;
            (le ^ ae || Me ^ Re) && (Qe.CAMERA_ORTHOGRAPHIC = 1 === ae, Qe.CAMERA_PERSPECTIVE = 1 === Re, je = !0)
          }
          return je
        }(ee, le);
      !1 !== ae && (Ye = (0, Re.i)(je, ee, le)), le.DEPTHPREPASS !== !Qe.getColorWrite() && (le.DEPTHPREPASS = !le.DEPTHPREPASS, Ye = !0), le.INSTANCES !== Me && (le.INSTANCES = Me, Ye = !0), le.THIN_INSTANCES !== ne && (le.THIN_INSTANCES = ne, Ye = !0), Ye && le.markAsUnprocessed()
    }
    const Ce = 40,
      ye = 64,
      Ie = new WeakMap,
      He = new WeakSet;

    function se(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Qe._areAttributesDirty && Qe._needNormals === Qe._normals && Qe._needUVs === Qe._uvs) return !1;
      Qe._normals = Qe._needNormals, Qe._uvs = Qe._needUVs, Qe.NORMAL = Qe._needNormals && ee.isVerticesDataPresent("normal"), Qe._needNormals && ee.isVerticesDataPresent("tangent") && (Qe.TANGENT = !0);
      for (let le = 1; le <= 6; ++le) Qe["UV" + le] = !!Qe._needUVs && ee.isVerticesDataPresent(`uv${1===le?"":le}`);
      if (je) {
        const je = ee.useVertexColors && ee.isVerticesDataPresent("color");
        Qe.VERTEXCOLOR = je, Qe.VERTEXALPHA = ee.hasVertexAlpha && je && Re
      }
      return ee.isVerticesDataPresent("instanceColor") && (ee.Goe || ee.hasThinInstances) && (Qe.INSTANCESCOLOR = !0), Me && function(ee, Qe) {
        if (ee.useBones && ee.computeBonesUsingShaders && ee.skeleton) {
          Qe.NUM_BONE_INFLUENCERS = ee.numBoneInfluencers;
          const je = void 0 !== Qe.BONETEXTURE;
          if (ee.skeleton.isUsingTextureForMatrices && je) Qe.BONETEXTURE = !0;
          else {
            Qe.BonesPerMesh = ee.skeleton.bones.length + 1, Qe.BONETEXTURE = !je && void 0;
            const Me = ee.yE(),
              ae = Me.prePassRenderer;
            if (ae && ae.enabled) {
              const je = -1 === ae.excludedSkinnedMesh.indexOf(ee);
              Qe.BONES_VELOCITY_ENABLED = je
            }
            const Re = !0 === Qe.MULTIVIEW,
              ne = 2 * Qe.BonesPerMesh + (Re ? 1 : 0);
            if (Ie.get(ee.skeleton) !== ne) {
              Ie.set(ee.skeleton, ne);
              const je = Me.Dw().getCaps().maxVertexUniformVectors;
              if (je && !He.has(ee.skeleton)) {
                const Me = 4 * Qe.BonesPerMesh,
                  ae = Re ? ye : Ce,
                  ne = Math.max(je - ae, 0);
                (Me > ne || Re && 3 * Me > je) && (He.add(ee.skeleton), le.d.Warn(`Skeleton "${ee.skeleton.name}": ${ee.skeleton.bones.length} bones stored as vertex uniforms use ${Me} of ~${ne} usable uniform vectors${Re?" (multiview)":""} on a device reporting ${je}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Qe.NUM_BONE_INFLUENCERS = 0, Qe.BonesPerMesh = 0, void 0 !== Qe.BONETEXTURE && (Qe.BONETEXTURE = !1)
      }(ee, Qe), ae && function(ee, Qe) {
        const je = ee.morphTargetManager;
        je ? (Qe.MORPHTARGETS_UV = je.supportsUVs && Qe.UV1, Qe.MORPHTARGETS_UV2 = je.supportsUV2s && Qe.UV2, Qe.MORPHTARGETS_TANGENT = je.supportsTangents && Qe.TANGENT, Qe.MORPHTARGETS_NORMAL = je.supportsNormals && Qe.NORMAL, Qe.MORPHTARGETS_POSITION = je.supportsPositions, Qe.MORPHTARGETS_COLOR = je.supportsColors, Qe.MORPHTARGETTEXTURE_HASUVS = je.hasUVs, Qe.MORPHTARGETTEXTURE_HASUV2S = je.hasUV2s, Qe.MORPHTARGETTEXTURE_HASTANGENTS = je.hasTangents, Qe.MORPHTARGETTEXTURE_HASNORMALS = je.hasNormals, Qe.MORPHTARGETTEXTURE_HASPOSITIONS = je.hasPositions, Qe.MORPHTARGETTEXTURE_HASCOLORS = je.hasColors, Qe.NUM_MORPH_INFLUENCERS = je.numMaxInfluencers || je.numInfluencers, Qe.MORPHTARGETS = Qe.NUM_MORPH_INFLUENCERS > 0, Qe.MORPHTARGETS_TEXTURE = je.isUsingTextureForTargets) : (Qe.MORPHTARGETS_UV = !1, Qe.MORPHTARGETS_UV2 = !1, Qe.MORPHTARGETS_TANGENT = !1, Qe.MORPHTARGETS_NORMAL = !1, Qe.MORPHTARGETS_POSITION = !1, Qe.MORPHTARGETS_COLOR = !1, Qe.MORPHTARGETTEXTURE_HASUVS = !1, Qe.MORPHTARGETTEXTURE_HASUV2S = !1, Qe.MORPHTARGETTEXTURE_HASTANGENTS = !1, Qe.MORPHTARGETTEXTURE_HASNORMALS = !1, Qe.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Qe.MORPHTARGETTEXTURE_HAS_COLORS = !1, Qe.MORPHTARGETS = !1, Qe.NUM_MORPH_INFLUENCERS = 0)
      }(ee, Qe), ne && function(ee, Qe) {
        const je = ee.bakedVertexAnimationManager;
        Qe.BAKED_VERTEX_ANIMATION_TEXTURE = !(!je || !je.isEnabled)
      }(ee, Qe), !0
    }

    function be(ee, Qe) {
      if (ee.activeCamera) {
        const je = Qe.MULTIVIEW;
        Qe.MULTIVIEW = null !== ee.activeCamera.outputRenderTarget && ee.activeCamera.outputRenderTarget.getViewCount() > 1, Qe.MULTIVIEW != je && Qe.markAsUnprocessed()
      }
    }

    function de(ee, Qe, je) {
      const le = Qe.ORDER_INDEPENDENT_TRANSPARENCY,
        Me = Qe.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Qe.ORDER_INDEPENDENT_TRANSPARENCY = ee.useOrderIndependentTransparency && je, Qe.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ee.Dw().getCaps().textureFloatLinearFiltering, le === Qe.ORDER_INDEPENDENT_TRANSPARENCY && Me === Qe.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Qe.markAsUnprocessed()
    }

    function ke(ee, Qe, je) {
      const le = Qe.PREPASS;
      if (!Qe._arePrePassDirty) return;
      const Me = [{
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
      if (ee.prePassRenderer && ee.prePassRenderer.enabled && je) {
        Qe.PREPASS = !0, Qe.SCENE_MRT_COUNT = ee.prePassRenderer.mrtCount, Qe.PREPASS_NORMAL_WORLDSPACE = ee.prePassRenderer.generateNormalsInWorldSpace, Qe.PREPASS_COLOR = !0, Qe.PREPASS_COLOR_INDEX = 0;
        for (let je = 0; je < Me.length; je++) {
          const le = ee.prePassRenderer.getIndex(Me[je].type); - 1 !== le ? (Qe[Me[je].define] = !0, Qe[Me[je].index] = le) : Qe[Me[je].define] = !1
        }
      } else {
        Qe.PREPASS = !1;
        for (let ee = 0; ee < Me.length; ee++) Qe[Me[ee].define] = !1
      }
      Qe.PREPASS != le && (Qe.markAsUnprocessed(), Qe.markAsImageProcessingDirty())
    }

    function Oe(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      Me && Me.push("Light" + ee), ae || (Qe.push("vLightData" + ee, "vLightDiffuse" + ee, "vLightSpecular" + ee, "vLightDirection" + ee, "vLightWidth" + ee, "vLightHeight" + ee, "vLightFalloff" + ee, "vLightGround" + ee, "vSliceData" + ee, "vSliceRanges" + ee, "lightMatrix" + ee, "shadowsInfo" + ee, "depthValues" + ee), je.push("shadowTexture" + ee), je.push("depthTexture" + ee), Qe.push("viewFrustumZ" + ee, "cascadeBlendFactor" + ee, "lightSizeUVCorrection" + ee, "depthCorrection" + ee, "penumbraDarkness" + ee, "frustumLengths" + ee), le && (je.push("projectionLightTexture" + ee), Qe.push("textureProjectionMatrix" + ee)), Re && je.push("iesLightTexture" + ee), Ye && je.push("rectAreaLightEmissionTexture" + ee), ne && (je.push("lightDataTexture" + ee), re || je.push("tileMaskTexture" + ee)))
    }

    function Xe(ee, Qe, je) {
      const le = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      je && le.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ee.push(...le);
      Qe.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function xe(ee, Qe, je) {
      let le, Me, ae = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Re = null;
      if (ee.uniformsNames) {
        const ne = ee;
        le = ne.uniformsNames, Me = ne.uniformBuffersNames, Qe = ne.samplers, je = ne.defines, ae = ne.maxSimultaneousLights || 0, Re = ne.shaderLanguage ?? null
      } else le = ee, Qe || (Qe = []);
      for (let ne = 0; ne < ae && je["LIGHT" + ne]; ne++) Oe(ne, le, Qe, je["PROJECTEDLIGHTTEXTURE" + ne], Me, !1, je["IESLIGHTTEXTURE" + ne], je["CLUSTLIGHT" + ne], je["RECTAREALIGHTEMISSIONTEXTURE" + ne], 1 === Re);
      je.NUM_MORPH_INFLUENCERS && (le.push("morphTargetInfluences"), le.push("morphTargetCount")), je.BAKED_VERTEX_ANIMATION_TEXTURE && (le.push("bakedVertexAnimationSettings"), le.push("bakedVertexAnimationTextureSizeInverted"), le.push("bakedVertexAnimationTime"), Qe.push("bakedVertexAnimationTexture"))
    }

    function Ee(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ee.addUniform("vReflectionInfos", 2), ee.addUniform("reflectionMatrix", 16), Qe && ee.addUniform("vReflectionMicrosurfaceInfos", 3), je && (ee.addUniform("vReflectionPosition", 3), ee.addUniform("vReflectionSize", 3)), le && (ee.addUniform("vReflectionFilteringInfo", 2), ee.addUniform("vReflectionDominantDirection", 3)), ae && ee.addUniform("vReflectionColor", 3), Me && (ee.addUniform("vSphericalL00", 3), ee.addUniform("vSphericalL1_1", 3), ee.addUniform("vSphericalL10", 3), ee.addUniform("vSphericalL11", 3), ee.addUniform("vSphericalL2_2", 3), ee.addUniform("vSphericalL2_1", 3), ee.addUniform("vSphericalL20", 3), ee.addUniform("vSphericalL21", 3), ee.addUniform("vSphericalL22", 3), ee.addUniform("vSphericalX", 3), ee.addUniform("vSphericalY", 3), ee.addUniform("vSphericalZ", 3), ee.addUniform("vSphericalXX_ZZ", 3), ee.addUniform("vSphericalYY_ZZ", 3), ee.addUniform("vSphericalZZ", 3), ee.addUniform("vSphericalXY", 3), ee.addUniform("vSphericalYZ", 3), ee.addUniform("vSphericalZX", 3))
    }
  },
  44764: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(40916),
      Me = je(44709);
    class ae extends Me.b {
      constructor(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ee, Qe, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new le.b, this._storeEffectOnSubMeshes = je
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ee, Qe) {
        return !!ee && (!this._storeEffectOnSubMeshes || (!ee.fT || 0 === ee.fT.length || this.isReadyForSubMesh(ee, ee.fT[0], Qe)))
      }
      _isReadyForSubMesh(ee) {
        const Qe = ee.materialDefines;
        return !(this.checkReadyOnEveryCall || !ee.effect || !Qe || Qe._renderId !== this.yE().getRenderId())
      }
      bindOnlyWorldMatrix(ee) {
        this._activeEffect.setMatrix("world", ee)
      }
      bindOnlyNormalMatrix(ee) {
        this._activeEffect.setMatrix("normalMatrix", ee)
      }
      bind(ee, Qe) {
        Qe && this.bindForSubMesh(ee, Qe, Qe.fT[0])
      }
      _afterBind(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ee, Qe, je), this.yE()._cachedEffect = Qe, je ? je._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return je._drawWrapper._forceRebindOnNextCall || ee.isCachedMaterialInvalid(this, Qe, le)
      }
      dispose(ee, Qe, je) {
        this._activeEffect = void 0, super.dispose(ee, Qe, je)
      }
    }
  },
  44788: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => Me
    });
    const le = new WeakMap;

    function Me(ee) {
      const Qe = ee.getVertexBuffers();
      if (!Qe) return null;
      let je = le.get(ee);
      if (je) {
        let ee = !1;
        for (const le in Qe)
          if (!je.has(le)) {
            ee = !0;
            break
          } if (!ee) return je
      } else je = new Map, le.set(ee, je);
      for (const le in Qe) {
        const ee = Qe[le];
        if (ee) {
          const Qe = ee.byteOffset,
            Me = ee.byteStride,
            ae = ee.type,
            Re = ee.normalized;
          je.set(le, {
            offset: Qe,
            stride: Me,
            type: ae,
            normalized: Re
          })
        }
      }
      return je
    }

    function ae(ee, Qe) {
      Qe.forEach(((Qe, je) => {
        const le = `vp_${je}_info`;
        ee.setFloat4(le, Qe.offset, Qe.stride, Qe.type, Qe.normalized ? 1 : 0)
      }))
    }
  },
  44741: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => Ye
    });
    var le = je(44416),
      Me = je(40916),
      ae = je(44419);
    let Re = (() => {
      var ee;
      let Qe, je, Me = [];
      return ee = class {
        static extractMinAndMaxIndexed(ee, Qe, je, le, Me, ae) {
          for (let Re = je; Re < je + le; Re++) {
            const je = 3 * Qe[Re],
              le = ee[je],
              ne = ee[je + 1],
              Ye = ee[je + 2];
            Me.minimizeInPlaceFromFloats(le, ne, Ye), ae.maximizeInPlaceFromFloats(le, ne, Ye)
          }
        }
        static extractMinAndMax(ee, Qe, je, le, Me, ae) {
          for (let Re = Qe, ne = Qe * le; Re < Qe + je; Re++, ne += le) {
            const Qe = ee[ne],
              je = ee[ne + 1],
              le = ee[ne + 2];
            Me.minimizeInPlaceFromFloats(Qe, je, le), ae.maximizeInPlaceFromFloats(Qe, je, le)
          }
        }
      }, (() => {
        const Re = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [ae.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], je = [ae.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, le.h)(ee, null, Qe, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ee => "extractMinAndMaxIndexed" in ee,
            get: ee => ee.extractMinAndMaxIndexed
          },
          metadata: Re
        }, null, Me), (0, le.h)(ee, null, je, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ee => "extractMinAndMax" in ee,
            get: ee => ee.extractMinAndMax
          },
          metadata: Re
        }, null, Me), Re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Re
        }), (0, le.k)(ee, Me)
      })(), ee
    })();

    function ne(ee, Qe, je, le) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const ne = new Me.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Ye = new Me.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Re.extractMinAndMaxIndexed(ee, Qe, je, le, ne, Ye), ae && (ne.x -= ne.x * ae.x + ae.y, ne.y -= ne.y * ae.x + ae.y, ne.z -= ne.z * ae.x + ae.y, Ye.x += Ye.x * ae.x + ae.y, Ye.y += Ye.y * ae.x + ae.y, Ye.z += Ye.z * ae.x + ae.y), {
        minimum: ne,
        maximum: Ye
      }
    }

    function Ye(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        ae = arguments.length > 4 ? arguments[4] : void 0;
      const ne = new Me.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        Ye = new Me.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return ae || (ae = 3), Re.extractMinAndMax(ee, Qe, je, ae, ne, Ye), le && (ne.x -= ne.x * le.x + le.y, ne.y -= ne.y * le.x + le.y, ne.z -= ne.z * le.x + le.y, Ye.x += Ye.x * le.x + le.y, Ye.y += Ye.y * le.x + le.y, Ye.z += Ye.z * le.x + le.y), {
        minimum: ne,
        maximum: Ye
      }
    }
  },
  44718: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe
    });
    var le, Me = je(44558),
      ae = je(44722),
      Re = je(44725),
      ne = je(44741),
      Ye = je(44746),
      re = je(44307);
    class oe {
      get materialDefines() {
        const ee = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ee ? null : ee
      }
      set materialDefines(ee) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ee
      }
      _getDrawWrapper(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee = ee ?? this._engine.currentRenderPassId;
        let je = this._drawWrappers[ee];
        return !je && Qe && (this._drawWrappers[ee] = je = new Ye.d(this._mesh.yE().Dw())), je
      }
      _removeDrawWrapper(ee) {
        let Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ee]?.dispose(Qe), this._drawWrappers[ee] = void 0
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Me = this._drawWrapper;
        Me.setEffect(ee, Qe, le), void 0 !== je && (Me.materialContext = je), ee || (Me.defines = null, Me.materialContext = void 0)
      }
      resetDrawCache(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ee) return void this._removeDrawWrapper(ee, !0, Qe);
          for (const ee of this._drawWrappers) ee?.dispose(Qe)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ee, Qe, je, le, Me, ae, Re) {
        return new oe(ee, Qe, je, le, Me, ae, Re, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ee, Qe, je, le, Me, ae, Re) {
        let ne = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ye = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ee, this.verticesStart = Qe, this.verticesCount = je, this.indexStart = le, this.indexCount = Me, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = ae, this._renderingMesh = Re || ae, Ye && ae.fT.push(this), this._engine = this._mesh.yE().Dw(), this.resetDrawCache(), this._trianglePlanes = [], this._id = ae.fT.length - 1, ne && (this.refreshBoundingInfo(), ae.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      wZ() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.wZ() : this._boundingInfo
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
      Mf() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Qe = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Qe) return ee && this._mesh.yE()._hasDefaultMaterial ? this._mesh.yE().defaultMaterial : null;
        if (this._isMultiMaterial(Qe)) {
          const ee = Qe.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ee && (this._currentMaterial = ee, this.resetDrawCache()), ee
        }
        return Qe
      }
      _isMultiMaterial(ee) {
        return void 0 !== ee.getSubMaterial
      }
      refreshBoundingInfo() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ee || (ee = this._renderingMesh.getVerticesData(Me.m.PositionKind)), !ee) return this._boundingInfo = this._mesh.wZ(), this;
        const Qe = this._renderingMesh.xRe();
        let je;
        if (0 === this.indexStart && this.indexCount === Qe.length) {
          const ee = this._renderingMesh.wZ();
          je = {
            minimum: ee.minimum.clone(),
            maximum: ee.maximum.clone()
          }
        } else je = (0, ne.d)(ee, Qe, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(je.minimum, je.maximum) : this._boundingInfo = new Re.d(je.minimum, je.maximum), this
      }
      _checkCollision(ee) {
        return this.wZ()._checkCollision(ee)
      }
      updateBoundingInfo(ee) {
        let Qe = this.wZ();
        return Qe || (this.refreshBoundingInfo(), Qe = this.wZ()), Qe && Qe.update(ee), this
      }
      isInFrustum(ee) {
        const Qe = this.wZ();
        return !!Qe && Qe.isInFrustum(ee, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ee) {
        const Qe = this.wZ();
        return !!Qe && Qe.isCompletelyInFrustum(ee)
      }
      render(ee) {
        return this._renderingMesh.render(this, ee, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ee, Qe) {
        if (!this._linesIndexBuffer) {
          const je = 6 * Math.floor(this.indexCount / 3),
            le = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(je) : new Uint16Array(je);
          let Me = 0;
          if (0 === ee.length)
            for (let ee = this.indexStart; ee < this.indexStart + this.indexCount; ee += 3) le[Me++] = ee, le[Me++] = ee + 1, le[Me++] = ee + 1, le[Me++] = ee + 2, le[Me++] = ee + 2, le[Me++] = ee;
          else
            for (let Qe = this.indexStart; Qe < this.indexStart + this.indexCount; Qe += 3) le[Me++] = ee[Qe], le[Me++] = ee[Qe + 1], le[Me++] = ee[Qe + 1], le[Me++] = ee[Qe + 2], le[Me++] = ee[Qe + 2], le[Me++] = ee[Qe];
          this._linesIndexBuffer = Qe.createIndexBuffer(le), this._linesIndexCount = le.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ee) {
        const Qe = this.wZ();
        return !!Qe && ee.intersectsBox(Qe.boundingBox)
      }
      intersects(ee, Qe, je, le, Me) {
        const ae = this.Mf();
        if (!ae) return null;
        let Re = 3,
          ne = !1;
        switch (ae.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Re = 1, ne = !0
        }
        return 4 === ae.fillMode ? je.length ? this._intersectLines(ee, Qe, je, this._mesh.intersectionThreshold, le) : this._intersectUnIndexedLines(ee, Qe, je, this._mesh.intersectionThreshold, le) : !je.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ee, Qe, je, le, Me) : this._intersectTriangles(ee, Qe, je, Re, ne, le, Me)
      }
      _intersectLines(ee, Qe, je, le, Me) {
        let Re = null;
        for (let ne = this.indexStart; ne < this.indexStart + this.indexCount; ne += 2) {
          const Ye = Qe[je[ne]],
            re = Qe[je[ne + 1]],
            oe = ee.intersectionSegment(Ye, re, le);
          if (!(oe < 0) && ((Me || !Re || oe < Re.distance) && (Re = new ae.e(null, null, oe), Re.faceId = ne / 2, Me))) break
        }
        return Re
      }
      _intersectUnIndexedLines(ee, Qe, je, le, Me) {
        let Re = null;
        for (let ne = this.verticesStart; ne < this.verticesStart + this.verticesCount; ne += 2) {
          const je = Qe[ne],
            Ye = Qe[ne + 1],
            re = ee.intersectionSegment(je, Ye, le);
          if (!(re < 0) && ((Me || !Re || re < Re.distance) && (Re = new ae.e(null, null, re), Re.faceId = ne / 2, Me))) break
        }
        return Re
      }
      _intersectTriangles(ee, Qe, je, le, Me, ae, Re) {
        let ne = null,
          Ye = -1;
        for (let re = this.indexStart; re < this.indexStart + this.indexCount - (3 - le); re += le) {
          Ye++;
          const le = je[re],
            oe = je[re + 1],
            Ke = je[re + 2];
          if (Me && 4294967295 === Ke) {
            re += 2;
            continue
          }
          const ie = Qe[le],
            Ae = Qe[oe],
            we = Qe[Ke];
          if (!ie || !Ae || !we) continue;
          if (Re && !Re(ie, Ae, we, ee, le, oe, Ke)) continue;
          const fe = ee.intersectsTriangle(ie, Ae, we);
          if (fe) {
            if (fe.distance < 0) continue;
            if ((ae || !ne || fe.distance < ne.distance) && (ne = fe, ne.faceId = Ye, ae)) break
          }
        }
        return ne
      }
      _intersectUnIndexedTriangles(ee, Qe, je, le, Me) {
        let ae = null;
        for (let Re = this.verticesStart; Re < this.verticesStart + this.verticesCount; Re += 3) {
          const je = Qe[Re],
            ne = Qe[Re + 1],
            Ye = Qe[Re + 2];
          if (Me && !Me(je, ne, Ye, ee, -1, -1, -1)) continue;
          const re = ee.intersectsTriangle(je, ne, Ye);
          if (re) {
            if (re.distance < 0) continue;
            if ((le || !ae || re.distance < ae.distance) && (ae = re, ae.faceId = Re / 3, le)) break
          }
        }
        return ae
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ee, Qe) {
        const je = new oe(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ee, Qe, !1);
        if (!this.IsGlobal) {
          const ee = this.wZ();
          if (!ee) return je;
          je._boundingInfo = new Re.d(ee.minimum, ee.maximum)
        }
        return je
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.yE().Dw()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Qe = this._mesh.fT.indexOf(this);
        this._mesh.fT.splice(Qe, 1), this.resetDrawCache(void 0, ee)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ee, Qe, je, le, Me) {
        let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = Number.MAX_VALUE,
          ne = -Number.MAX_VALUE;
        const Ye = (Me || le).xRe();
        for (let re = Qe; re < Qe + je; re++) {
          const ee = Ye[re];
          ee < Re && (Re = ee), ee > ne && (ne = ee)
        }
        return new oe(ee, Re, ne - Re + 1, Qe, je, le, Me, ae)
      }
    }(le = oe.prototype).projectToRef ?? (le.projectToRef = (0, re.k)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);