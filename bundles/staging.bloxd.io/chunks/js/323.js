export const id = 323;
export const ids = [323];
export const modules = {
  43856: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor(ss, Cs, ts) {
        this.bu = ss, this.bv = Cs, this.distance = ts, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43863: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(40182),
      os = ts(40170),
      Es = ts(40179);
    class Ps {
      constructor(ss, Cs, ts) {
        this.vectors = (0, ks.b)(8, os.r.Zero), this.center = os.r.Zero(), this.centerWorld = os.r.Zero(), this.extendSize = os.r.Zero(), this.extendSizeWorld = os.r.Zero(), this.directions = (0, ks.b)(3, os.r.Zero), this.vectorsWorld = (0, ks.b)(8, os.r.Zero), this.minimumWorld = os.r.Zero(), this.maximumWorld = os.r.Zero(), this.minimum = os.r.Zero(), this.maximum = os.r.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ss, Cs, ts)
      }
      reConstruct(ss, Cs, ts) {
        const ks = ss.x,
          Es = ss.y,
          Ps = ss.z,
          Os = Cs.x,
          zs = Cs.y,
          hs = Cs.z,
          ps = this.vectors;
        this.minimum.Bks(ks, Es, Ps), this.maximum.Bks(Os, zs, hs), ps[0].Bks(ks, Es, Ps), ps[1].Bks(Os, zs, hs), ps[2].Bks(Os, Es, Ps), ps[3].Bks(ks, zs, Ps), ps[4].Bks(ks, Es, hs), ps[5].Bks(Os, zs, Ps), ps[6].Bks(ks, zs, hs), ps[7].Bks(Os, Es, hs), Cs.addToRef(ss, this.center).scaleInPlace(.5), Cs.subtractToRef(ss, this.extendSize).scaleInPlace(.5), this._worldMatrix = ts || os.b.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ss) {
        const Cs = Ps._TmpVector3,
          ts = this.maximum.subtractToRef(this.minimum, Cs[0]),
          ks = ts.length();
        ts.normalizeFromLength(ks);
        const os = ks * ss,
          Es = ts.scaleInPlace(.5 * os),
          Os = this.center.subtractToRef(Es, Cs[1]),
          zs = this.center.addToRef(Es, Cs[2]);
        return this.reConstruct(Os, zs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        const Cs = this.minimumWorld,
          ts = this.maximumWorld,
          ks = this.directions,
          Es = this.vectorsWorld,
          Ps = this.vectors;
        if (ss.isIdentity()) {
          Cs.UW(this.minimum), ts.UW(this.maximum);
          for (let ss = 0; ss < 8; ++ss) Es[ss].UW(Ps[ss]);
          this.extendSizeWorld.UW(this.extendSize), this.centerWorld.UW(this.center)
        } else {
          Cs.tks(Number.MAX_VALUE), ts.tks(-Number.MAX_VALUE);
          for (let ks = 0; ks < 8; ++ks) {
            const Os = Es[ks];
            os.r.TransformCoordinatesToRef(Ps[ks], ss, Os), Cs.minimizeInPlace(Os), ts.maximizeInPlace(Os)
          }
          ts.subtractToRef(Cs, this.extendSizeWorld).scaleInPlace(.5), ts.addToRef(Cs, this.centerWorld).scaleInPlace(.5)
        }
        os.r.FromArrayToRef(ss.m, 0, ks[0]), os.r.FromArrayToRef(ss.m, 4, ks[1]), os.r.FromArrayToRef(ss.m, 8, ks[2]), this._worldMatrix = ss
      }
      isInFrustum(ss) {
        return Ps.IsInFrustum(this.vectorsWorld, ss)
      }
      isCompletelyInFrustum(ss) {
        return Ps.IsCompletelyInFrustum(this.vectorsWorld, ss)
      }
      intersectsPoint(ss) {
        const Cs = this.minimumWorld,
          ts = this.maximumWorld,
          ks = Cs.x,
          os = Cs.y,
          Ps = Cs.z,
          Os = ts.x,
          zs = ts.y,
          hs = ts.z,
          ps = ss.x,
          xs = ss.y,
          Ds = ss.z,
          qs = -Es.d;
        return !(Os - ps < qs || qs > ps - ks) && (!(zs - xs < qs || qs > xs - os) && !(hs - Ds < qs || qs > Ds - Ps))
      }
      intersectsSphere(ss) {
        return Ps.IntersectsSphere(this.minimumWorld, this.maximumWorld, ss.centerWorld, ss.radiusWorld)
      }
      intersectsMinMax(ss, Cs) {
        const ts = this.minimumWorld,
          ks = this.maximumWorld,
          os = ts.x,
          Es = ts.y,
          Ps = ts.z,
          Os = ks.x,
          zs = ks.y,
          hs = ks.z,
          ps = ss.x,
          xs = ss.y,
          Ds = ss.z,
          qs = Cs.x,
          fs = Cs.y,
          Hs = Cs.z;
        return !(Os < ps || os > qs) && (!(zs < xs || Es > fs) && !(hs < Ds || Ps > Hs))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ss, Cs) {
        return ss.intersectsMinMax(Cs.minimumWorld, Cs.maximumWorld)
      }
      static IntersectsSphere(ss, Cs, ts, ks) {
        const Es = Ps._TmpVector3[0];
        os.r.ClampToRef(ts, ss, Cs, Es);
        return os.r.DistanceSquared(ts, Es) <= ks * ks
      }
      static IsCompletelyInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ++ts) {
          const ks = Cs[ts];
          for (let Cs = 0; Cs < 8; ++Cs)
            if (ks.dotCoordinate(ss[Cs]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ++ts) {
          let ks = !0;
          const os = Cs[ts];
          for (let Cs = 0; Cs < 8; ++Cs)
            if (os.dotCoordinate(ss[Cs]) >= 0) {
              ks = !1;
              break
            } if (ks) return !1
        }
        return !0
      }
    }
    Ps._TmpVector3 = (0, ks.b)(3, os.r.Zero)
  },
  43860: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs
    });
    var ks = ts(40182),
      os = ts(40170),
      Es = ts(43863);
    class Ps {
      constructor(ss, Cs, ts) {
        this.center = os.r.Zero(), this.centerWorld = os.r.Zero(), this.minimum = os.r.Zero(), this.maximum = os.r.Zero(), this.reConstruct(ss, Cs, ts)
      }
      reConstruct(ss, Cs, ts) {
        this.minimum.UW(ss), this.maximum.UW(Cs);
        const ks = os.r.Distance(ss, Cs);
        Cs.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * ks, this._update(ts || os.b.IdentityReadOnly)
      }
      scale(ss) {
        const Cs = Ps._TmpVector3,
          ts = this.maximum.subtractToRef(this.minimum, Cs[0]),
          ks = ts.length();
        ts.normalizeFromLength(ks);
        const os = ks * ss,
          Es = ts.scaleInPlace(.5 * os),
          Os = this.center.subtractToRef(Es, Cs[1]),
          zs = this.center.addToRef(Es, Cs[2]);
        return this.reConstruct(Os, zs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        if (ss.isIdentity()) this.centerWorld.UW(this.center), this.radiusWorld = this.radius;
        else {
          os.r.TransformCoordinatesToRef(this.center, ss, this.centerWorld);
          const Cs = Ps._TmpVector3[0];
          os.r.TransformNormalFromFloatsToRef(1, 1, 1, ss, Cs), this.radiusWorld = Math.max(Math.abs(Cs.x), Math.abs(Cs.y), Math.abs(Cs.z)) * this.radius
        }
      }
      isInFrustum(ss) {
        const Cs = this.centerWorld,
          ts = this.radiusWorld;
        for (let ks = 0; ks < 6; ks++)
          if (ss[ks].dotCoordinate(Cs) <= -ts) return !1;
        return !0
      }
      isCenterInFrustum(ss) {
        const Cs = this.centerWorld;
        for (let ts = 0; ts < 6; ts++)
          if (ss[ts].dotCoordinate(Cs) < 0) return !1;
        return !0
      }
      intersectsPoint(ss) {
        const Cs = os.r.DistanceSquared(this.centerWorld, ss);
        return !(this.radiusWorld * this.radiusWorld < Cs)
      }
      static Intersects(ss, Cs) {
        const ts = os.r.DistanceSquared(ss.centerWorld, Cs.centerWorld),
          ks = ss.radiusWorld + Cs.radiusWorld;
        return !(ks * ks < ts)
      }
      static CreateFromCenterAndRadius(ss, Cs, ts) {
        this._TmpVector3[0].UW(ss), this._TmpVector3[1].Bks(0, 0, Cs), this._TmpVector3[2].UW(ss), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].Sps(this._TmpVector3[1]);
        const ks = new Ps(this._TmpVector3[0], this._TmpVector3[2]);
        return ks._worldMatrix = ts || os.b.Identity(), ks
      }
    }
    Ps._TmpVector3 = (0, ks.b)(3, os.r.Zero);
    const Os = {
        min: 0,
        max: 0
      },
      zs = {
        min: 0,
        max: 0
      },
      hs = (ss, Cs, ts) => {
        const ks = os.r.Dot(Cs.centerWorld, ss),
          Es = Math.abs(os.r.Dot(Cs.directions[0], ss)) * Cs.extendSize.x + Math.abs(os.r.Dot(Cs.directions[1], ss)) * Cs.extendSize.y + Math.abs(os.r.Dot(Cs.directions[2], ss)) * Cs.extendSize.z;
        ts.min = ks - Es, ts.max = ks + Es
      },
      ps = (ss, Cs, ts) => (hs(ss, Cs, Os), hs(ss, ts, zs), !(Os.min > zs.max || zs.min > Os.max));
    class xs {
      constructor(ss, Cs, ts) {
        this._isLocked = !1, this.boundingBox = new Es.c(ss, Cs, ts), this.Vps = new Ps(ss, Cs, ts)
      }
      reConstruct(ss, Cs, ts) {
        this.boundingBox.reConstruct(ss, Cs, ts), this.Vps.reConstruct(ss, Cs, ts)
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
        this._isLocked || (this.boundingBox._update(ss), this.Vps._update(ss))
      }
      centerOn(ss, Cs) {
        const ts = xs._TmpVector3[0].UW(ss).Sps(Cs),
          ks = xs._TmpVector3[1].UW(ss).addInPlace(Cs);
        return this.boundingBox.reConstruct(ts, ks, this.boundingBox.getWorldMatrix()), this.Vps.reConstruct(ts, ks, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ss) {
        const Cs = os.r.Minimize(this.minimum, ss),
          ts = os.r.Maximize(this.maximum, ss);
        return this.reConstruct(Cs, ts, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ss) {
        const Cs = os.j.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Cs);
        const ts = os.j.pH[0];
        return os.r.TransformCoordinatesToRef(ss.boundingBox.minimumWorld, Cs, ts), this.encapsulate(ts), os.r.TransformCoordinatesToRef(ss.boundingBox.maximumWorld, Cs, ts), this.encapsulate(ts), this
      }
      scale(ss) {
        return this.boundingBox.scale(ss), this.Vps.scale(ss), this
      }
      isInFrustum(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Cs || 3 === Cs) && this.Vps.isCenterInFrustum(ss)) return !0;
        if (!this.Vps.isInFrustum(ss)) return !1;
        return !(1 !== Cs && 3 !== Cs) || this.boundingBox.isInFrustum(ss)
      }
      get diagonalLength() {
        const ss = this.boundingBox;
        return ss.maximumWorld.subtractToRef(ss.minimumWorld, xs._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ss) {
        return this.boundingBox.isCompletelyInFrustum(ss)
      }
      _checkCollision(ss) {
        return ss._canDoCollision(this.Vps.centerWorld, this.Vps.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ss) {
        return !!this.Vps.centerWorld && (!!this.Vps.intersectsPoint(ss) && !!this.boundingBox.intersectsPoint(ss))
      }
      intersects(ss, Cs) {
        if (!Ps.Intersects(this.Vps, ss.Vps)) return !1;
        if (!Es.c.Intersects(this.boundingBox, ss.boundingBox)) return !1;
        if (!Cs) return !0;
        const ts = this.boundingBox,
          ks = ss.boundingBox;
        return !!ps(ts.directions[0], ts, ks) && (!!ps(ts.directions[1], ts, ks) && (!!ps(ts.directions[2], ts, ks) && (!!ps(ks.directions[0], ts, ks) && (!!ps(ks.directions[1], ts, ks) && (!!ps(ks.directions[2], ts, ks) && (!!ps(os.r.Cross(ts.directions[0], ks.directions[0]), ts, ks) && (!!ps(os.r.Cross(ts.directions[0], ks.directions[1]), ts, ks) && (!!ps(os.r.Cross(ts.directions[0], ks.directions[2]), ts, ks) && (!!ps(os.r.Cross(ts.directions[1], ks.directions[0]), ts, ks) && (!!ps(os.r.Cross(ts.directions[1], ks.directions[1]), ts, ks) && (!!ps(os.r.Cross(ts.directions[1], ks.directions[2]), ts, ks) && (!!ps(os.r.Cross(ts.directions[2], ks.directions[0]), ts, ks) && (!!ps(os.r.Cross(ts.directions[2], ks.directions[1]), ts, ks) && !!ps(os.r.Cross(ts.directions[2], ks.directions[2]), ts, ks))))))))))))))
      }
    }
    xs._TmpVector3 = (0, ks.b)(2, os.r.Zero)
  },
  43883: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      e: () => zs,
      i: () => Os,
      j: () => Ps
    });
    var ks = ts(43726),
      os = ts(40170);

    function Es(ss) {
      -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") && ss.push("vClipPlane5"), -1 === ss.indexOf("vClipPlane6") && ss.push("vClipPlane6")
    }

    function Ps(ss, Cs, ts) {
      const ks = !!(ss.clipPlane ?? Cs.clipPlane),
        os = !!(ss.clipPlane2 ?? Cs.clipPlane2),
        Es = !!(ss.clipPlane3 ?? Cs.clipPlane3),
        Ps = !!(ss.clipPlane4 ?? Cs.clipPlane4),
        Os = !!(ss.clipPlane5 ?? Cs.clipPlane5),
        zs = !!(ss.clipPlane6 ?? Cs.clipPlane6);
      ks && ts.push("#define CLIPPLANE"), os && ts.push("#define CLIPPLANE2"), Es && ts.push("#define CLIPPLANE3"), Ps && ts.push("#define CLIPPLANE4"), Os && ts.push("#define CLIPPLANE5"), zs && ts.push("#define CLIPPLANE6")
    }

    function Os(ss, Cs, ts) {
      let ks = !1;
      const os = !!(ss.clipPlane ?? Cs.clipPlane),
        Es = !!(ss.clipPlane2 ?? Cs.clipPlane2),
        Ps = !!(ss.clipPlane3 ?? Cs.clipPlane3),
        Os = !!(ss.clipPlane4 ?? Cs.clipPlane4),
        zs = !!(ss.clipPlane5 ?? Cs.clipPlane5),
        hs = !!(ss.clipPlane6 ?? Cs.clipPlane6);
      return ts.CLIPPLANE !== os && (ts.CLIPPLANE = os, ks = !0), ts.CLIPPLANE2 !== Es && (ts.CLIPPLANE2 = Es, ks = !0), ts.CLIPPLANE3 !== Ps && (ts.CLIPPLANE3 = Ps, ks = !0), ts.CLIPPLANE4 !== Os && (ts.CLIPPLANE4 = Os, ks = !0), ts.CLIPPLANE5 !== zs && (ts.CLIPPLANE5 = zs, ks = !0), ts.CLIPPLANE6 !== hs && (ts.CLIPPLANE6 = hs, ks = !0), ks
    }

    function zs(ss, Cs, ts) {
      let ks = Cs.clipPlane ?? ts.clipPlane;
      hs(ss, "vClipPlane", ks), ks = Cs.clipPlane2 ?? ts.clipPlane2, hs(ss, "vClipPlane2", ks), ks = Cs.clipPlane3 ?? ts.clipPlane3, hs(ss, "vClipPlane3", ks), ks = Cs.clipPlane4 ?? ts.clipPlane4, hs(ss, "vClipPlane4", ks), ks = Cs.clipPlane5 ?? ts.clipPlane5, hs(ss, "vClipPlane5", ks), ks = Cs.clipPlane6 ?? ts.clipPlane6, hs(ss, "vClipPlane6", ks)
    }

    function hs(ss, Cs, ts) {
      if (ts) {
        const Es = ks.c.JY()?.floatingOriginOffset || os.r.ZeroReadOnly;
        ss.setFloat4(Cs, ts.normal.x, ts.normal.y, ts.normal.z, ts.d + os.r.Dot(ts.normal, Es))
      }
    }
  },
  43900: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    class ks {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ss, Cs) {
        this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(Cs)
      }
      addCPUSkinningFallback(ss, Cs) {
        this._mesh = Cs, ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ss, Cs) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ss = ss.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Cs._bonesComputationForcedToCPU = !0;
          const ts = this._mesh.JY();
          for (let ss = 0; ss < ts.meshes.length; ss++) {
            const ks = ts.meshes[ss];
            if (ks.material) {
              if (ks.computeBonesUsingShaders && 0 !== ks.numBoneInfluencers)
                if (ks.material.getEffect() === Cs) ks.computeBonesUsingShaders = !1;
                else if (ks.sK)
                for (const ss of ks.sK) {
                  if (ss.effect === Cs) {
                    ks.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && ks.computeBonesUsingShaders && ks.numBoneInfluencers > 0 && (ks.computeBonesUsingShaders = !1)
          }
        } else {
          const Cs = this._defines[this._currentRank];
          if (Cs)
            for (let ts = 0; ts < Cs.length; ts++) ss = ss.replace("#define " + Cs[ts], "");
          this._currentRank++
        }
        return ss
      }
    }
  },
  43845: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ws
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43686),
      Ps = ts(40199),
      Os = ts(40194),
      zs = ts(43852),
      hs = ts(43710),
      ps = ts(41872),
      xs = ts(40841),
      Ds = ts(43875),
      qs = ts(43608);
    let fs = (() => {
      var ss;
      let Cs, ts, Es, Ps, Os, zs, hs, ps, xs, Ds, fs, Hs, Ts = [];
      return ss = class {
        constructor() {
          this._func = (0, ks.k)(this, Ts), this.reset()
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
          qs.c.Clone((() => ss), this)
        }
        serialize() {
          return qs.c.Serialize(this)
        }
        parse(ss, Cs, ts) {
          qs.c.Parse((() => this), ss, Cs, ts)
        }
      }, (() => {
        const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Es = [(0, os.C)()], Ps = [(0, os.C)()], Os = [(0, os.C)()], zs = [(0, os.C)()], hs = [(0, os.C)()], ps = [(0, os.C)()], xs = [(0, os.C)()], Ds = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], (0, ks.h)(ss, null, Cs, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ss => "func" in ss,
            get: ss => ss.func
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, ts, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ss => "backFunc" in ss,
            get: ss => ss.backFunc
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, Es, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcRef" in ss,
            get: ss => ss.funcRef
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, Ps, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcMask" in ss,
            get: ss => ss.funcMask
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, Os, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilFail" in ss,
            get: ss => ss.opStencilFail
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, zs, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opDepthFail" in ss,
            get: ss => ss.opDepthFail
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, hs, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilDepthPass" in ss,
            get: ss => ss.opStencilDepthPass
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, ps, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilFail" in ss,
            get: ss => ss.backOpStencilFail
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, xs, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpDepthFail" in ss,
            get: ss => ss.backOpDepthFail
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, Ds, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilDepthPass" in ss,
            get: ss => ss.backOpStencilDepthPass
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, fs, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ss => "mask" in ss,
            get: ss => ss.mask
          },
          metadata: qs
        }, null, Ts), (0, ks.h)(ss, null, Hs, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "enabled" in ss,
            get: ss => ss.enabled
          },
          metadata: qs
        }, null, Ts), qs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qs
        })
      })(), ss
    })();
    var Hs = ts(43881),
      Ts = ts(43505),
      Ms = ts(43468);
    let ws = (() => {
      var ss;
      let Cs, ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is = [],
        Ys = [],
        ds = [],
        es = [],
        Ns = [],
        ms = [],
        sC = [],
        CC = [],
        tC = [],
        kC = [],
        oC = [],
        EC = [],
        PC = [],
        OC = [],
        zC = [],
        hC = [],
        pC = [],
        xC = [],
        DC = [],
        qC = [],
        fC = [],
        HC = [],
        TC = [],
        MC = [],
        wC = [],
        XC = [],
        AC = [],
        SC = [],
        uC = [],
        nC = [],
        vC = [],
        lC = [],
        VC = [],
        GC = [],
        aC = [],
        FC = [],
        BC = [],
        bC = [],
        cC = [],
        KC = [],
        RC = [],
        LC = [],
        gC = [],
        UC = [],
        yC = [],
        WC = [],
        iC = [],
        rC = [],
        ZC = [],
        QC = [],
        JC = [];
      return ss = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Cs) {
          this._useVertexPulling !== Cs && (this._useVertexPulling = Cs, this.FEs(ss.MiscDirtyFlag))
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
        set alpha(Cs) {
          if (this._alpha === Cs) return;
          const ts = this._alpha;
          this._alpha = Cs, 1 !== ts && 1 !== Cs || this.FEs(ss.MiscDirtyFlag + ss.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Cs) {
          this._backFaceCulling !== Cs && (this._backFaceCulling = Cs, this.FEs(ss.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Cs) {
          const ts = Math.max(0, Math.min(0 | Cs, 4));
          this._textureRepetitionMode !== ts && (this._textureRepetitionMode = ts, this.FEs(ss.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Cs) {
          this._cullBackFaces !== Cs && (this._cullBackFaces = Cs, this.FEs(ss.TextureDirtyFlag))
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
          this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Ps.e), this._onBindObservable
        }
        set onBind(ss) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ss)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Ps.e), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Ps.e), this._onEffectCreatedObservable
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
        setAlphaMode(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[ts] !== Cs && (this._alphaMode[ts] = Cs, this.FEs(ss.TextureDirtyFlag))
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
        set fogEnabled(Cs) {
          this._fogEnabled !== Cs && (this._fogEnabled = Cs, this.FEs(ss.MiscDirtyFlag))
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
        set wireframe(Cs) {
          this.fillMode = Cs ? ss.WireFrameFillMode : ss.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ss.PointFillMode:
            case ss.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Cs) {
          this.fillMode = Cs ? ss.PointFillMode : ss.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Cs) {
          this._fillMode !== Cs && (this._fillMode = Cs, this.FEs(ss.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ss) {
          const Cs = this.JY().zH().getCaps().fragmentDepthSupported;
          ss && !Cs && ps.e.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ss && Cs, this._markAllSubMeshesAsMiscDirty()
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
        constructor(Cs, ts, os) {
          let zs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, ks.k)(this, Is), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, ks.k)(this, Ys, void 0), this.uniqueId = ((0, ks.k)(this, ds), (0, ks.k)(this, es, void 0)), this._loadedUniqueId = (0, ks.k)(this, Ns), this.name = (0, ks.k)(this, ms, void 0), this.metadata = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, null)), this._internalMetadata = (0, ks.k)(this, tC), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, ks.k)(this, kC, !1), this.checkReadyOnlyOnce = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, !1)), this.state = ((0, ks.k)(this, PC), (0, ks.k)(this, OC, "")), this._alpha = ((0, ks.k)(this, zC), (0, ks.k)(this, hC, 1)), this.inspectableCustomProperties = (0, ks.k)(this, pC), this._backFaceCulling = (0, ks.k)(this, xC, !0), this._textureRepetitionMode = ((0, ks.k)(this, DC), (0, ks.k)(this, qC, 0)), this.textureRepetitionHexTilingParams = ((0, ks.k)(this, fC), (0, ks.k)(this, HC, [1, .6, 7, .5])), this._cullBackFaces = ((0, ks.k)(this, TC), (0, ks.k)(this, MC, !0)), this._blockDirtyMechanism = ((0, ks.k)(this, wC), !1), this.sideOrientation = (0, ks.k)(this, XC, null), this.onCompiled = ((0, ks.k)(this, AC), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.mY = new Ps.e, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, ks.k)(this, SC, [2]), this._needDepthPrePass = ((0, ks.k)(this, uC), (0, ks.k)(this, nC, !1)), this.disableDepthWrite = ((0, ks.k)(this, vC), (0, ks.k)(this, lC, !1)), this.disableColorWrite = ((0, ks.k)(this, VC), (0, ks.k)(this, GC, !1)), this.forceDepthWrite = ((0, ks.k)(this, aC), (0, ks.k)(this, FC, !1)), this.depthFunction = ((0, ks.k)(this, BC), (0, ks.k)(this, bC, 0)), this.separateCullingPass = ((0, ks.k)(this, cC), (0, ks.k)(this, KC, !1)), this._fogEnabled = ((0, ks.k)(this, RC), (0, ks.k)(this, LC, !0)), this.pointSize = ((0, ks.k)(this, gC), (0, ks.k)(this, UC, 1)), this.zOffset = ((0, ks.k)(this, yC), (0, ks.k)(this, WC, 0)), this.zOffsetUnits = ((0, ks.k)(this, iC), (0, ks.k)(this, rC, 0)), this.clipPlane = (0, ks.k)(this, ZC), this.stencil = new fs, this._isVertexOutputInvariant = (0, ks.k)(this, QC, ss.ForceVertexOutputInvariant), this._materialContext = (0, ks.k)(this, JC), this._useUBO = !1, this._fillMode = ss.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Cs;
          const ps = ts || Os.e.LastCreatedScene;
          ps && (this._scene = ps, this._dirtyCallbacks = {}, this._forceGLSL = zs, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Cs || Es.h.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.zH().createMaterialContext(), this._drawWrapper = new Ds.e(this._scene.zH(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new hs.e(this._scene.zH(), void 0, void 0, Cs), this._useUBO = this.JY().zH().supportsUniformBuffers, this._createUniformBuffer(), os || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ss.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ss = this.JY().zH();
          this._uniformBuffer?.dispose(), ss.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new hs.e(ss, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new hs.e(this._scene.zH(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(ss, Cs) {
          return !0
        }
        isReadyForSubMesh(ss, Cs, ts) {
          const ks = Cs.materialDefines;
          return !!ks && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = ks, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        JY() {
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
          let Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ts = this.JY().meshes;
          for (const ss of ts)
            if (ss.sK)
              for (const ts of ss.sK)
                if (ts.qH() === this)
                  for (const ss of ts._drawWrappers) ss && this._materialContext === ss.materialContext && (ss._wasPreviouslyReady = !1, ss._wasPreviouslyUsingInstances = null, ss._forceRebindOnNextCall = Cs);
          Cs && this.FEs(ss.AllDirtyFlag)
        }
        _preBind(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const ks = this._scene.zH(),
            os = (null == ts ? this.sideOrientation : ts) === ss.ClockWiseSideOrientation,
            Es = Cs || this._getDrawWrapper();
          return (0, Ts.d)(Es) && Es.materialContext && (Es.materialContext.useVertexPulling = this.useVertexPulling), ks.enableEffect(Es), ks.setState(this.backFaceCulling, this.zOffset, !1, os, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), os
        }
        bind(ss, Cs) {}
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          this._eventInfo.ubo = ss, this._callbackPluginEventGeneric(8, this._eventInfo), ss.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ss, Cs, ts) {
          const ks = ts._drawWrapper;
          this._eventInfo.subMesh = ts, this._callbackPluginEventBindForSubMesh(this._eventInfo), ks._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ss) {}
        bindView(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ss.setMatrix("view", this.JY().getViewMatrix())
        }
        bindViewProjection(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ss.setMatrix("viewProjection", this.JY().getTransformMatrix()), ss.setMatrix("projection", this.JY().getProjectionMatrix()), ss.setMatrix("inverseProjection", this.JY().getInverseProjectionMatrix()))
        }
        bindEyePosition(ss, Cs) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ss, Cs)
        }
        _afterBind(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Cs && (this._needToBindSceneUbo = !1, (0, Hs.q)(Cs, this.JY().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ss ? ss.visibility : 1, this._onBindObservable && ss && this._onBindObservable.notifyObservers(ss), this.disableDepthWrite) {
            const ss = this._scene.zH();
            this._cachedDepthWriteState = ss.getDepthWrite(), ss.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ss = this._scene.zH();
            this._cachedColorWriteState = ss.getColorWrite(), ss.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ss = this._scene.zH();
            this._cachedDepthFunctionState = ss.getDepthFunction() || 0, ss.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.zH().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.zH().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.zH().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(Cs, ts) {
          const ks = {};
          if (this._serializePlugins(ks), ss._ParsePlugins(ks, Cs, this._scene, ts), this.pluginManager)
            for (const ss of this.pluginManager._plugins) {
              const ts = Cs.pluginManager.getPlugin(ss.name);
              ts && ss.copyTo(ts)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ss = [];
            for (const Cs in this.meshMap) {
              const ts = this.meshMap[Cs];
              ts && ss.push(ts)
            }
            return ss
          }
          return this._scene.meshes.filter((ss => ss.material === this))
        }
        forceCompilation(ss, Cs, ts, ks) {
          const os = {
              clipPlane: !1,
              useInstances: !1,
              ...ts
            },
            Es = this.JY(),
            Ps = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Os = () => {
            if (!this._scene || !this._scene.zH()) return;
            const ts = Es.clipPlane;
            if (os.clipPlane && (Es.clipPlane = new xs.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let ts = !0,
                Es = null;
              if (ss.sK) {
                const Cs = new zs.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
                Cs.materialDefines && (Cs.materialDefines._renderId = -1), this.isReadyForSubMesh(ss, Cs, os.useInstances) || (Cs.effect && Cs.effect.getCompilationError() && Cs.effect.allFallbacksProcessed() ? Es = Cs.effect.getCompilationError() : (ts = !1, setTimeout(Os, 16)))
              }
              ts && (this.allowShaderHotSwapping = Ps, Es && ks && ks(Es), Cs && Cs(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Ps, Cs && Cs(this)) : setTimeout(Os, 16);
            os.clipPlane && (Es.clipPlane = ts)
          };
          Os()
        }
        async forceCompilationAsync(ss, Cs) {
          return await new Promise(((ts, ks) => {
            this.forceCompilation(ss, (() => {
              ts()
            }), Cs, (ss => {
              ks(ss)
            }))
          }))
        }
        FEs(Cs) {
          this.JY().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ss._DirtyCallbackArray.length = 0, Cs & ss.ImageProcessingDirtyFlag && ss._DirtyCallbackArray.push(ss._ImageProcessingDirtyCallBack), Cs & ss.TextureDirtyFlag && ss._DirtyCallbackArray.push(ss._TextureDirtyCallBack), Cs & ss.LightDirtyFlag && ss._DirtyCallbackArray.push(ss._LightsDirtyCallBack), Cs & ss.FresnelDirtyFlag && ss._DirtyCallbackArray.push(ss._FresnelDirtyCallBack), Cs & ss.AttributesDirtyFlag && ss._DirtyCallbackArray.push(ss._AttributeDirtyCallBack), Cs & ss.MiscDirtyFlag && ss._DirtyCallbackArray.push(ss._MiscDirtyCallBack), Cs & ss.PrePassDirtyFlag && ss._DirtyCallbackArray.push(ss._PrePassDirtyCallBack), ss._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ss._RunDirtyCallBacks), this.JY().resetCachedMaterial())
        }
        resetDrawCache() {
          const ss = this.JY().meshes;
          for (const Cs of ss)
            if (Cs.sK)
              for (const ss of Cs.sK) ss.qH() === this && ss.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ss) {
          const Cs = this.JY();
          if (Cs.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ts = Cs.meshes;
          for (const ks of ts)
            if (ks.sK)
              for (const ts of ks.sK) {
                if ((ts.qH() || (Cs._hasDefaultMaterial ? Cs.defaultMaterial : null)) === this)
                  for (const Cs of ts._drawWrappers) Cs && Cs.defines && Cs.defines.markAllAsDirty && this._materialContext === Cs.materialContext && ss(Cs.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.JY().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ss = this.JY().enablePrePassRenderer();
          ss && ss.FEs()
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
            this.mY.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ss)
            }))
          }
        }
        setPrePassRenderer(ss) {
          return !1
        }
        dispose(ss, Cs, ts) {
          const ks = this.JY();
          if (ks.stopAnimation(this), ks.freeProcessedMaterials(), ks.removeMaterial(this), this._eventInfo.forceDisposeTextures = Cs, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ss = this._parentContainer.materials.indexOf(this);
            ss > -1 && this._parentContainer.materials.splice(ss, 1), this._parentContainer = null
          }
          if (!0 !== ts)
            if (this.meshMap)
              for (const os in this.meshMap) {
                const ss = this.meshMap[os];
                this._disposeMeshResources(ss)
              } else {
                const ss = ks.meshes;
                for (const Cs of ss) this._disposeMeshResources(Cs)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.mY.notifyObservers(this), this.mY.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ss) {
          if (!ss) return;
          const Cs = ss.geometry,
            ts = ss._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ss.sK && ts)
              for (const ks of ss.sK) {
                const ss = ks._drawWrappers;
                for (let os = 0; os < ss.length; os++) {
                  const Es = ss[os]?.effect;
                  if (!Es) continue;
                  ts[os] === this && (Cs?._releaseVertexArrayObject(Es), ks._removeDrawWrapper(os, !0, !0))
                }
              }
          } else Cs?._releaseVertexArrayObject(this._drawWrapper.effect);
          ss.material !== this || ss.jps || (ss.material = null)
        }
        serialize() {
          const ss = qs.c.Serialize(this);
          return ss.stencil = this.stencil.serialize(), ss.uniqueId = this.uniqueId, this._serializePlugins(ss), ss
        }
        _serializePlugins(ss) {
          if (ss.plugins = {}, this.pluginManager)
            for (const Cs of this.pluginManager._plugins) Cs.doNotSerialize || (ss.plugins[Cs.getClassName()] = Cs.serialize())
        }
        static ParseAlphaMode(ss, Cs) {
          void 0 !== ss._alphaMode ? Cs._alphaMode = Array.isArray(ss._alphaMode) ? [...ss._alphaMode] : [ss._alphaMode] : void 0 !== ss.alphaMode ? Cs._alphaMode = Array.isArray(ss.alphaMode) ? [...ss.alphaMode] : [ss.alphaMode] : Cs._alphaMode = [2]
        }
        static Parse(Cs, ts, ks) {
          if (Cs.customType) {
            if ("BABYLON.PBRMaterial" === Cs.customType && Cs.overloadedAlbedo && (Cs.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return ps.e.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Cs.customType = "BABYLON.StandardMaterial";
          const os = Es.h.Instantiate(Cs.customType).Parse(Cs, ts, ks);
          return os._loadedUniqueId = Cs.uniqueId, ss.ParseAlphaMode(Cs, os), os
        }
        static _ParsePlugins(ss, Cs, ts, ks) {
          if (ss.plugins)
            for (const os in ss.plugins) {
              const Ps = ss.plugins[os];
              let Os = Cs.pluginManager?.getPlugin(Ps.name);
              if (!Os) {
                const ss = Es.h.Instantiate("BABYLON." + os);
                ss && (Os = new ss(Cs))
              }
              Os?.parse(Ps, ts, ks)
            }
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [(0, os.C)()], ts = [(0, os.C)()], Ms = [(0, os.C)()], ws = [(0, os.C)()], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)("alpha")], ns = [(0, os.C)("backFaceCulling")], vs = [(0, os.C)("textureRepetitionMode")], ls = [(0, os.C)("textureRepetitionHexTilingParams")], Vs = [(0, os.C)("cullBackFaces")], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], Bs = [(0, os.C)()], bs = [(0, os.C)()], cs = [(0, os.C)()], Ks = [(0, os.C)()], Rs = [(0, os.C)()], Ls = [(0, os.C)("fogEnabled")], gs = [(0, os.C)()], Us = [(0, os.C)()], ys = [(0, os.C)()], Ws = [(0, os.C)()], is = [(0, os.C)()], rs = [(0, os.C)()], Zs = [(0, os.C)()], Qs = [(0, os.C)()], (0, ks.h)(ss, null, Ws, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointsCloud" in ss,
            get: ss => ss.pointsCloud
          },
          metadata: Es
        }, null, Is), (0, ks.h)(ss, null, is, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fillMode" in ss,
            get: ss => ss.fillMode
          },
          metadata: Es
        }, null, Is), (0, ks.h)(ss, null, rs, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLogarithmicDepth" in ss,
            get: ss => ss.useLogarithmicDepth
          },
          metadata: Es
        }, null, Is), (0, ks.h)(ss, null, Qs, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "transparencyMode" in ss,
            get: ss => ss.transparencyMode
          },
          metadata: Es
        }, null, Is), (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, Cs) => {
              ss.id = Cs
            }
          },
          metadata: Es
        }, Ys, ds), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, Cs) => {
              ss.uniqueId = Cs
            }
          },
          metadata: Es
        }, es, Ns), (0, ks.h)(null, null, Ms, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, Cs) => {
              ss.name = Cs
            }
          },
          metadata: Es
        }, ms, sC), (0, ks.h)(null, null, ws, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, Cs) => {
              ss.metadata = Cs
            }
          },
          metadata: Es
        }, CC, tC), (0, ks.h)(null, null, Xs, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnEveryCall" in ss,
            get: ss => ss.checkReadyOnEveryCall,
            set: (ss, Cs) => {
              ss.checkReadyOnEveryCall = Cs
            }
          },
          metadata: Es
        }, kC, oC), (0, ks.h)(null, null, As, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnlyOnce" in ss,
            get: ss => ss.checkReadyOnlyOnce,
            set: (ss, Cs) => {
              ss.checkReadyOnlyOnce = Cs
            }
          },
          metadata: Es
        }, EC, PC), (0, ks.h)(null, null, Ss, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, Cs) => {
              ss.state = Cs
            }
          },
          metadata: Es
        }, OC, zC), (0, ks.h)(null, null, us, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alpha" in ss,
            get: ss => ss._alpha,
            set: (ss, Cs) => {
              ss._alpha = Cs
            }
          },
          metadata: Es
        }, hC, pC), (0, ks.h)(null, null, ns, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_backFaceCulling" in ss,
            get: ss => ss._backFaceCulling,
            set: (ss, Cs) => {
              ss._backFaceCulling = Cs
            }
          },
          metadata: Es
        }, xC, DC), (0, ks.h)(null, null, vs, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_textureRepetitionMode" in ss,
            get: ss => ss._textureRepetitionMode,
            set: (ss, Cs) => {
              ss._textureRepetitionMode = Cs
            }
          },
          metadata: Es
        }, qC, fC), (0, ks.h)(null, null, ls, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRepetitionHexTilingParams" in ss,
            get: ss => ss.textureRepetitionHexTilingParams,
            set: (ss, Cs) => {
              ss.textureRepetitionHexTilingParams = Cs
            }
          },
          metadata: Es
        }, HC, TC), (0, ks.h)(null, null, Vs, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ss => "_cullBackFaces" in ss,
            get: ss => ss._cullBackFaces,
            set: (ss, Cs) => {
              ss._cullBackFaces = Cs
            }
          },
          metadata: Es
        }, MC, wC), (0, ks.h)(null, null, Gs, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ss => "sideOrientation" in ss,
            get: ss => ss.sideOrientation,
            set: (ss, Cs) => {
              ss.sideOrientation = Cs
            }
          },
          metadata: Es
        }, XC, AC), (0, ks.h)(null, null, as, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alphaMode" in ss,
            get: ss => ss._alphaMode,
            set: (ss, Cs) => {
              ss._alphaMode = Cs
            }
          },
          metadata: Es
        }, SC, uC), (0, ks.h)(null, null, Fs, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ss => "_needDepthPrePass" in ss,
            get: ss => ss._needDepthPrePass,
            set: (ss, Cs) => {
              ss._needDepthPrePass = Cs
            }
          },
          metadata: Es
        }, nC, vC), (0, ks.h)(null, null, Bs, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableDepthWrite" in ss,
            get: ss => ss.disableDepthWrite,
            set: (ss, Cs) => {
              ss.disableDepthWrite = Cs
            }
          },
          metadata: Es
        }, lC, VC), (0, ks.h)(null, null, bs, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableColorWrite" in ss,
            get: ss => ss.disableColorWrite,
            set: (ss, Cs) => {
              ss.disableColorWrite = Cs
            }
          },
          metadata: Es
        }, GC, aC), (0, ks.h)(null, null, cs, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceDepthWrite" in ss,
            get: ss => ss.forceDepthWrite,
            set: (ss, Cs) => {
              ss.forceDepthWrite = Cs
            }
          },
          metadata: Es
        }, FC, BC), (0, ks.h)(null, null, Ks, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ss => "depthFunction" in ss,
            get: ss => ss.depthFunction,
            set: (ss, Cs) => {
              ss.depthFunction = Cs
            }
          },
          metadata: Es
        }, bC, cC), (0, ks.h)(null, null, Rs, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "separateCullingPass" in ss,
            get: ss => ss.separateCullingPass,
            set: (ss, Cs) => {
              ss.separateCullingPass = Cs
            }
          },
          metadata: Es
        }, KC, RC), (0, ks.h)(null, null, Ls, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_fogEnabled" in ss,
            get: ss => ss._fogEnabled,
            set: (ss, Cs) => {
              ss._fogEnabled = Cs
            }
          },
          metadata: Es
        }, LC, gC), (0, ks.h)(null, null, gs, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointSize" in ss,
            get: ss => ss.pointSize,
            set: (ss, Cs) => {
              ss.pointSize = Cs
            }
          },
          metadata: Es
        }, UC, yC), (0, ks.h)(null, null, Us, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffset" in ss,
            get: ss => ss.zOffset,
            set: (ss, Cs) => {
              ss.zOffset = Cs
            }
          },
          metadata: Es
        }, WC, iC), (0, ks.h)(null, null, ys, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffsetUnits" in ss,
            get: ss => ss.zOffsetUnits,
            set: (ss, Cs) => {
              ss.zOffsetUnits = Cs
            }
          },
          metadata: Es
        }, rC, ZC), (0, ks.h)(null, null, Zs, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ss => "_isVertexOutputInvariant" in ss,
            get: ss => ss._isVertexOutputInvariant,
            set: (ss, Cs) => {
              ss._isVertexOutputInvariant = Cs
            }
          },
          metadata: Es
        }, QC, JC), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss.TriangleFillMode = 0, ss.WireFrameFillMode = 1, ss.PointFillMode = 2, ss.PointListDrawMode = 3, ss.LineListDrawMode = 4, ss.LineLoopDrawMode = 5, ss.LineStripDrawMode = 6, ss.TriangleStripDrawMode = 7, ss.TriangleFanDrawMode = 8, ss.ClockWiseSideOrientation = 0, ss.CounterClockWiseSideOrientation = 1, ss.ImageProcessingDirtyFlag = 64, ss.TextureDirtyFlag = 1, ss.LightDirtyFlag = 2, ss.FresnelDirtyFlag = 4, ss.AttributesDirtyFlag = 8, ss.MiscDirtyFlag = 16, ss.PrePassDirtyFlag = 32, ss.AllDirtyFlag = 127, ss.MATERIAL_OPAQUE = 0, ss.MATERIAL_ALPHATEST = 1, ss.MATERIAL_ALPHABLEND = 2, ss.MATERIAL_ALPHATESTANDBLEND = 3, ss.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ss.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.OnEventObservable = new Ps.e, ss.ForceVertexOutputInvariant = !1, ss._AllDirtyCallBack = ss => ss.markAllAsDirty(), ss._ImageProcessingDirtyCallBack = ss => ss.markAsImageProcessingDirty(), ss._TextureDirtyCallBack = ss => ss.markAsTexturesDirty(), ss._FresnelDirtyCallBack = ss => ss.markAsFresnelDirty(), ss._MiscDirtyCallBack = ss => ss.markAsMiscDirty(), ss._PrePassDirtyCallBack = ss => ss.markAsPrePassDirty(), ss._LightsDirtyCallBack = ss => ss.markAsLightDirty(), ss._AttributeDirtyCallBack = ss => ss.markAsAttributesDirty(), ss._FresnelAndMiscDirtyCallBack = Cs => {
        ss._FresnelDirtyCallBack(Cs), ss._MiscDirtyCallBack(Cs)
      }, ss._TextureAndMiscDirtyCallBack = Cs => {
        ss._TextureDirtyCallBack(Cs), ss._MiscDirtyCallBack(Cs)
      }, ss._DirtyCallbackArray = [], ss._RunDirtyCallBacks = Cs => {
        for (const ts of ss._DirtyCallbackArray) ts(Cs)
      }, ss
    })();
    Object.getOwnPropertyDescriptor(ws.prototype, "pluginManager") || Object.defineProperty(ws.prototype, "pluginManager", (0, Ms.g)("Material", "pluginManager"))
  },
  43886: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(43484);
    class os {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ss) {
        this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ss) {
        this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ss) {
        this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ss) {
        this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ss) {
        this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ss) {
        this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ss) {
        this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ss) {
        this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ss) {
        this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ss) {
        this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ss) {
        this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ss) {
        this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ss) {
        this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ss) {
        this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ss) {
        this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, ks.d.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ss) {
        this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ss) {
        this._ClearCoatBumpTextureEnabled !== ss && (this._ClearCoatBumpTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ss) {
        this._ClearCoatTintTextureEnabled !== ss && (this._ClearCoatTintTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ss) {
        this._SheenTextureEnabled !== ss && (this._SheenTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ss) {
        this._AnisotropicTextureEnabled !== ss && (this._AnisotropicTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ss) {
        this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ss) {
        this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ss) {
        this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ss) {
        this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ss) {
        this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
      }
    }
    os._DiffuseTextureEnabled = !0, os._BaseWeightTextureEnabled = !0, os._BaseDiffuseRoughnessTextureEnabled = !0, os._DetailTextureEnabled = !0, os._DecalMapEnabled = !0, os._AmbientTextureEnabled = !0, os._OpacityTextureEnabled = !0, os._ReflectionTextureEnabled = !0, os._EmissiveTextureEnabled = !0, os._SpecularTextureEnabled = !0, os._BumpTextureEnabled = !0, os._LightmapTextureEnabled = !0, os._RefractionTextureEnabled = !0, os._ColorGradingTextureEnabled = !0, os._FresnelEnabled = !0, os._ClearCoatTextureEnabled = !0, os._ClearCoatBumpTextureEnabled = !0, os._ClearCoatTintTextureEnabled = !0, os._SheenTextureEnabled = !0, os._AnisotropicTextureEnabled = !0, os._ThicknessTextureEnabled = !0, os._RefractionIntensityTextureEnabled = !0, os._TranslucencyIntensityTextureEnabled = !0, os._TranslucencyColorTextureEnabled = !0, os._IridescenceTextureEnabled = !0
  },
  43881: (ss, Cs, ts) => {
    ts.d(Cs, {
      $: () => Zs,
      B: () => as,
      E: () => qs,
      G: () => Ds,
      J: () => is,
      M: () => Ls,
      O: () => Ks,
      R: () => cs,
      T: () => Xs,
      W: () => Bs,
      _: () => rs,
      c: () => bs,
      cb: () => Qs,
      d: () => us,
      e: () => xs,
      fb: () => es,
      h: () => Ms,
      hb: () => Ys,
      ib: () => ds,
      jb: () => fs,
      l: () => ws,
      m: () => Vs,
      n: () => zs,
      p: () => Hs,
      q: () => Ts,
      s: () => As,
      t: () => Fs,
      v: () => Ss,
      z: () => Gs
    });
    var ks = ts(41872),
      os = ts(40194),
      Es = ts(43765),
      Ps = ts(43883),
      Os = ts(43886);

    function zs(ss, Cs, ts) {
      if (!ss || ss.LOGARITHMICDEPTH || ss.indexOf && ss.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ss = ts.activeCamera;
        1 === ss.mode && ks.e.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Cs.setFloat("logarithmicDepthConstant", 2 / (Math.log(ss.maxZ + 1) / Math.LN2))
      }
    }
    const hs = {
        r: 0,
        g: 0,
        b: 0
      },
      ps = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      ts && ss.fogEnabled && (!Cs || Cs.applyFog) && 0 !== ss.fogMode && (ts.setFloat4("vFogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), ks ? (ss.fogColor.toLinearSpaceToRef(hs, ss.zH().useExactSrgbConversions), ts.setColor3("vFogColor", hs)) : ts.setColor3("vFogColor", ss.fogColor))
    }

    function Ds(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
      const xs = ss.numMaxInfluencers || ss.numInfluencers;
      return xs <= 0 ? 0 : (Cs.push("#define MORPHTARGETS"), ss.hasPositions && Cs.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ss.hasNormals && Cs.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ss.hasTangents && Cs.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ss.hasUVs && Cs.push("#define MORPHTARGETTEXTURE_HASUVS"), ss.hasUV2s && Cs.push("#define MORPHTARGETTEXTURE_HASUV2S"), ss.hasColors && Cs.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ss.supportsPositions && os && Cs.push("#define MORPHTARGETS_POSITION"), ss.supportsNormals && Es && Cs.push("#define MORPHTARGETS_NORMAL"), ss.supportsTangents && Ps && Cs.push("#define MORPHTARGETS_TANGENT"), ss.supportsUVs && Os && Cs.push("#define MORPHTARGETS_UV"), ss.supportsUV2s && zs && Cs.push("#define MORPHTARGETS_UV2"), ss.supportsColors && hs && Cs.push("#define MORPHTARGETS_COLOR"), Cs.push("#define NUM_MORPH_INFLUENCERS " + xs), ss.isUsingTextureForTargets && Cs.push("#define MORPHTARGETS_TEXTURE"), ps.NUM_MORPH_INFLUENCERS = xs, ps.NORMAL = Es, ps.TANGENT = Ps, ps.UV = Os, ps.UV2 = zs, ps.COLOR = hs, qs(ts, ks, ps, os), xs)
    }

    function qs(ss, Cs, ts) {
      let Es = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ps = ts.NUM_MORPH_INFLUENCERS;
      if (Ps > 0 && os.e.LastCreatedEngine) {
        const Os = os.e.LastCreatedEngine.getCaps().maxVertexAttribs,
          zs = Cs.morphTargetManager;
        if (zs?.isUsingTextureForTargets) return;
        const hs = zs && zs.supportsPositions && Es,
          ps = zs && zs.supportsNormals && ts.NORMAL,
          xs = zs && zs.supportsTangents && ts.TANGENT,
          Ds = zs && zs.supportsUVs && ts.UV1,
          qs = zs && zs.supportsUV2s && ts.UV2,
          fs = zs && zs.supportsColors && ts.VERTEXCOLOR;
        for (let ts = 0; ts < Ps; ts++) hs && ss.push("position" + ts), ps && ss.push("normal" + ts), xs && ss.push("tangent" + ts), Ds && ss.push("uv_" + ts), qs && ss.push("uv2_" + ts), fs && ss.push("color" + ts), ss.length > Os && ks.e.Error("Cannot add more vertex attributes for mesh " + Cs.name)
      }
    }

    function fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), Cs && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
    }

    function Hs(ss, Cs) {
      const ts = ss.morphTargetManager;
      ss && ts && Cs.setFloatArray("morphTargetInfluences", ts.influences)
    }

    function Ts(ss, Cs) {
      Cs.bindToEffect(ss, "Scene")
    }

    function Ms(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        zs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        hs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        ps = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        xs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        Ds = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ss.texturesEnabled && os && Os.e.ReflectionTextureEnabled) {
        if (ts.Hks("reflectionMatrix", os.getReflectionTextureMatrix()), ts.updateFloat2("vReflectionInfos", os.level * ss.iblIntensity, Ds), zs && os.boundingBoxSize) {
          const ss = os;
          ts.updateVector3("vReflectionPosition", ss.boundingBoxPosition), ts.updateVector3("vReflectionSize", ss.boundingBoxSize)
        }
        if (Es) {
          const ss = os.getSize().width;
          ts.updateFloat2("vReflectionFilteringInfo", ss, Math.log2(ss))
        }
        if (ps && !Cs.USEIRRADIANCEMAP) {
          const ss = os.sphericalPolynomial;
          if (Cs.USESPHERICALFROMREFLECTIONMAP && ss)
            if (Cs.SPHERICAL_HARMONICS) {
              const Cs = ss.preScaledHarmonics;
              ts.updateVector3("vSphericalL00", Cs.l00), ts.updateVector3("vSphericalL1_1", Cs.l1_1), ts.updateVector3("vSphericalL10", Cs.l10), ts.updateVector3("vSphericalL11", Cs.l11), ts.updateVector3("vSphericalL2_2", Cs.l2_2), ts.updateVector3("vSphericalL2_1", Cs.l2_1), ts.updateVector3("vSphericalL20", Cs.l20), ts.updateVector3("vSphericalL21", Cs.l21), ts.updateVector3("vSphericalL22", Cs.l22)
            } else ts.updateFloat3("vSphericalX", ss.x.x, ss.x.y, ss.x.z), ts.updateFloat3("vSphericalY", ss.y.x, ss.y.y, ss.y.z), ts.updateFloat3("vSphericalZ", ss.z.x, ss.z.y, ss.z.z), ts.updateFloat3("vSphericalXX_ZZ", ss.xx.x - ss.zz.x, ss.xx.y - ss.zz.y, ss.xx.z - ss.zz.z), ts.updateFloat3("vSphericalYY_ZZ", ss.yy.x - ss.zz.x, ss.yy.y - ss.zz.y, ss.yy.z - ss.zz.z), ts.updateFloat3("vSphericalZZ", ss.zz.x, ss.zz.y, ss.zz.z), ts.updateFloat3("vSphericalXY", ss.xy.x, ss.xy.y, ss.xy.z), ts.updateFloat3("vSphericalYZ", ss.yz.x, ss.yz.y, ss.yz.z), ts.updateFloat3("vSphericalZX", ss.zx.x, ss.zx.y, ss.zx.z)
        } else hs && Cs.USEIRRADIANCEMAP && Cs.USE_IRRADIANCE_DOMINANT_DIRECTION && os.irradianceTexture && ts.updateVector3("vReflectionDominantDirection", os.irradianceTexture._dominantDirection);
        Ps && ts.updateFloat3("vReflectionMicrosurfaceInfos", os.getSize().width, os.lodGenerationScale, os.lodGenerationOffset)
      }
      xs && ts.updateColor3("vReflectionColor", ks)
    }

    function ws(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (ks && Os.e.ReflectionTextureEnabled) {
        Cs.LODBASEDMICROSFURACE ? ts.setTexture("reflectionSampler", ks) : (ts.setTexture("reflectionSampler", ks._lodTextureMid || ks), ts.setTexture("reflectionSamplerLow", ks._lodTextureLow || ks), ts.setTexture("reflectionSamplerHigh", ks._lodTextureHigh || ks)), Cs.USEIRRADIANCEMAP && ts.setTexture("irradianceSampler", ks.irradianceTexture);
        const Es = ss.iblCdfGenerator;
        os && Es && ts.setTexture("icdfSampler", Es.getIcdfTexture())
      }
    }

    function Xs(ss, Cs, ts) {
      Cs._needUVs = !0, Cs[ts] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (Cs[ts + "DIRECTUV"] = ss.coordinatesIndex + 1, Cs["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : Cs[ts + "DIRECTUV"] = 0
    }

    function As(ss, Cs, ts) {
      const ks = ss.getTextureMatrix();
      Cs.Hks(ts + "Matrix", ks)
    }

    function Ss(ss, Cs, ts) {
      ts.BAKED_VERTEX_ANIMATION_TEXTURE && ts.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
    }

    function us(ss, Cs, ts) {
      var ks;
      if (Cs && ss && (ss.computeBonesUsingShaders && Cs._bonesComputationForcedToCPU && (ss.computeBonesUsingShaders = !1), ss.useBones && ss.computeBonesUsingShaders && ss.skeleton)) {
        const os = ss.skeleton;
        if (os.isUsingTextureForMatrices && Cs.getUniformIndex("boneTextureInfo") > -1) {
          const ts = os.getTransformMatrixTexture(ss);
          Cs.setTexture("boneSampler", ts), Cs.setFloat2("boneTextureInfo", os._textureWidth, os._textureHeight)
        } else {
          const Es = os.getTransformMatrices(ss);
          Es && (Cs.setMatrices("mBones", Es), ts && ss.JY().prePassRenderer && ss.JY().prePassRenderer.getIndex(2) && (ts.previousBones[ss.uniqueId] || (ts.previousBones[ss.uniqueId] = Es.slice()), Cs.setMatrices("mPreviousBones", ts.previousBones[ss.uniqueId]), ks = Es, ts.previousBones[ss.uniqueId].set(ks)))
        }
      }
    }

    function ns(ss, Cs, ts, ks, os) {
      let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ss._bindLight(Cs, ts, ks, os, Es)
    }
    const vs = 4,
      ls = new WeakMap;

    function Vs(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Es = Math.min(Cs.lightSources.length, os);
      for (let Ps = 0; Ps < Es; Ps++) {
        ns(Cs.lightSources[Ps], Ps, ss, ts, "boolean" === typeof ks ? ks : ks.SPECULARTERM, Cs.receiveShadows)
      }
    }

    function Gs(ss, Cs, ts, ks) {
      ts.NUM_BONE_INFLUENCERS > 0 && (ks.addCPUSkinningFallback(0, Cs), ss.push("matricesIndices"), ss.push("matricesWeights"), ts.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
    }

    function as(ss, Cs) {
      (Cs.INSTANCES || Cs.THIN_INSTANCES) && fs(ss, !!Cs.PREPASS_VELOCITY), Cs.INSTANCESCOLOR && ss.push("instanceColor")
    }

    function Fs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        os = 0;
      for (let Es = 0; Es < ts && ss["LIGHT" + Es]; Es++) Es > 0 && (os = ks + Es, Cs.addFallback(os, "LIGHT" + Es)), ss.SHADOWS || (ss["SHADOW" + Es] && Cs.addFallback(ks, "SHADOW" + Es), ss["SHADOWPCF" + Es] && Cs.addFallback(ks, "SHADOWPCF" + Es), ss["SHADOWPCSS" + Es] && Cs.addFallback(ks, "SHADOWPCSS" + Es), ss["SHADOWPOISSON" + Es] && Cs.addFallback(ks, "SHADOWPOISSON" + Es), ss["SHADOWESM" + Es] && Cs.addFallback(ks, "SHADOWESM" + Es), ss["SHADOWCLOSEESM" + Es] && Cs.addFallback(ks, "SHADOWCLOSEESM" + Es));
      return os
    }

    function Bs(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        hs = arguments.length > 9 ? arguments[9] : void 0,
        ps = arguments.length > 10 ? arguments[10] : void 0;
      if (Ps._areMiscDirty) {
        Ps.LOGARITHMICDEPTH = ts, Ps.POINTSIZE = ks, Ps.FOG = os && function(ss, Cs) {
          return Cs.fogEnabled && ss.applyFog && 0 !== Cs.fogMode
        }(ss, Cs), Ps.NONUNIFORMSCALING = ss.nonUniformScaling, Ps.ALPHATEST = Es, Ps.DECAL_AFTER_DETAIL = Os, Ps.USE_VERTEX_PULLING = zs, Ps.RIGHT_HANDED = Cs.useRightHandedSystem;
        const xs = zs ? hs?.geometry?.getIndexBuffer() : null,
          Ds = !!hs && hs.isUnIndexed;
        Ps.VERTEX_PULLING_USE_INDEX_BUFFER = !!xs && !Ds, Ps.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!xs || Ds) && xs.is32Bits, Ps.VERTEXOUTPUT_INVARIANT = !!ps
      }
    }

    function bs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ss.lightsEnabled || ks) return !0;
      const os = Cs.lightSources,
        Es = Math.min(os.length, ts);
      for (let Ps = 0; Ps < Es; Ps++)
        if (!os[Ps].areLightTexturesReady()) return !1;
      return !0
    }

    function cs(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ts._areLightsDirty) return ts._needNormals;
      const Os = Es;
      Es = function(ss, Cs) {
        const ts = ss.zH().getCaps().maxUniformBuffersPerShaderStage;
        if (null == ts) return Cs;
        const ks = Math.max(ts - vs, 1);
        return Math.min(Cs, ks)
      }(ss, Es);
      let zs = 0;
      const hs = {
        needNormals: ts._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ss.lightsEnabled && !Ps) {
        Cs.lightSources.length > Es && Es < Os && function(ss, Cs, ts, os) {
          let Es = ls.get(ss);
          Es || (Es = new Set, ls.set(ss, Es)), Es.has(os) || (Es.add(os), ks.e.Warn(`maxSimultaneousLights is ${Cs} but this engine supports at most ${ts} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${os} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${os+vs} uniform buffers, over the device limit of ${ss.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${ts}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${ts} or less to silence this warning.`))
        }(ss.zH(), Os, Es, Math.min(Cs.lightSources.length, Os));
        for (const ks of Cs.lightSources)
          if (Rs(ss, Cs, ks, zs, ts, os, hs), zs++, zs === Es) break
      }
      ts.SPECULARTERM = hs.specularEnabled, ts.SHADOWS = hs.shadowEnabled;
      const ps = Math.max(Es, ts.MAXLIGHTCOUNT || 0);
      for (let ks = zs; ks < ps; ks++) void 0 !== ts["LIGHT" + ks] && (ts["LIGHT" + ks] = !1, ts["HEMILIGHT" + ks] = !1, ts["POINTLIGHT" + ks] = !1, ts["DIRLIGHT" + ks] = !1, ts["SPOTLIGHT" + ks] = !1, ts["AREALIGHT" + ks] = !1, ts["CLUSTLIGHT" + ks] = !1, ts["SHADOW" + ks] = !1, ts["SHADOWCSM" + ks] = !1, ts["SHADOWCSMDEBUG" + ks] = !1, ts["SHADOWCSMNUM_CASCADES" + ks] = !1, ts["SHADOWCSMUSESHADOWMAXZ" + ks] = !1, ts["SHADOWCSMNOBLEND" + ks] = !1, ts["SHADOWCSM_RIGHTHANDED" + ks] = !1, ts["SHADOWPCF" + ks] = !1, ts["SHADOWPCSS" + ks] = !1, ts["SHADOWPOISSON" + ks] = !1, ts["SHADOWESM" + ks] = !1, ts["SHADOWCLOSEESM" + ks] = !1, ts["SHADOWCUBE" + ks] = !1, ts["SHADOWLOWQUALITY" + ks] = !1, ts["SHADOWMEDIUMQUALITY" + ks] = !1);
      ts.LIGHTCOUNT = zs, ts.MAXLIGHTCOUNT = Es;
      const xs = ss.zH().getCaps();
      return void 0 === ts.SHADOWFLOAT && (hs.needRebuild = !0), ts.SHADOWFLOAT = hs.shadowEnabled && (xs.textureFloatRender && xs.textureFloatLinearFiltering || xs.textureHalfFloatRender && xs.textureHalfFloatLinearFiltering), ts.LIGHTMAPEXCLUDED = hs.lightmapMode, hs.needRebuild && ts.rebuild(), hs.needNormals
    }

    function Ks(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Cs && Os.e.ReflectionTextureEnabled) {
        if (!Cs.isReadyOrNotBlocking()) return !1;
        ts._needNormals = !0, ts.REFLECTION = !0, ts.GAMMAREFLECTION = Cs.gammaSpace, ts.RGBDREFLECTION = Cs.isRGBD, ts.LODINREFLECTIONALPHA = Cs.lodLevelInAlpha, ts.LINEARSPECULARREFLECTION = Cs.linearSpecularLOD, ts.USEIRRADIANCEMAP = !1, ts.LODBASEDMICROSFURACE = ss.zH().getCaps().textureLOD;
        const Ps = ss.zH();
        switch (ks && os > 0 ? (ts.NUM_SAMPLES = "" + os, Ps._features.needTypeSuffixInShaderConstants && (ts.NUM_SAMPLES = ts.NUM_SAMPLES + "u"), ts.REALTIME_FILTERING = !0, ss.iblCdfGenerator && (ts.IBL_CDF_FILTERING = !0)) : ts.REALTIME_FILTERING = !1, ts.INVERTCUBICMAP = 6 === Cs.coordinatesMode, ts.REFLECTIONMAP_3D = Cs.isCube, ts.REFLECTIONMAP_OPPOSITEZ = ts.REFLECTIONMAP_3D && ss.useRightHandedSystem ? !Cs.invertZ : Cs.invertZ, ts.REFLECTIONMAP_CUBIC = !1, ts.REFLECTIONMAP_EXPLICIT = !1, ts.REFLECTIONMAP_PLANAR = !1, ts.REFLECTIONMAP_PROJECTION = !1, ts.REFLECTIONMAP_SKYBOX = !1, ts.REFLECTIONMAP_SPHERICAL = !1, ts.REFLECTIONMAP_EQUIRECTANGULAR = !1, ts.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, ts.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Cs.coordinatesMode) {
          case 0:
            ts.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            ts.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            ts.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            ts.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            ts.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            ts.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            ts.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            ts.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            ts.REFLECTIONMAP_CUBIC = !0, ts.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Cs.boundingBoxSize
        }
        5 !== Cs.coordinatesMode && (Cs.irradianceTexture ? (ts.USEIRRADIANCEMAP = !0, ts.USESPHERICALFROMREFLECTIONMAP = !1, ts.USESPHERICALINVERTEX = !1, Cs.irradianceTexture._dominantDirection ? ts.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : ts.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Cs.isCube && (ts.USESPHERICALFROMREFLECTIONMAP = !0, ts.USEIRRADIANCEMAP = !1, ts.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, ts.USESPHERICALINVERTEX = Es))
      } else ts.REFLECTION = !1, ts.REFLECTIONMAP_3D = !1, ts.REFLECTIONMAP_SPHERICAL = !1, ts.REFLECTIONMAP_PLANAR = !1, ts.REFLECTIONMAP_CUBIC = !1, ts.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, ts.REFLECTIONMAP_PROJECTION = !1, ts.REFLECTIONMAP_SKYBOX = !1, ts.REFLECTIONMAP_EXPLICIT = !1, ts.REFLECTIONMAP_EQUIRECTANGULAR = !1, ts.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, ts.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, ts.INVERTCUBICMAP = !1, ts.USESPHERICALFROMREFLECTIONMAP = !1, ts.USEIRRADIANCEMAP = !1, ts.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, ts.USESPHERICALINVERTEX = !1, ts.REFLECTIONMAP_OPPOSITEZ = !1, ts.LODINREFLECTIONALPHA = !1, ts.GAMMAREFLECTION = !1, ts.RGBDREFLECTION = !1, ts.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Rs(ss, Cs, ts, ks, os, Ps, Os) {
      switch (Os.needNormals = !0, void 0 === os["LIGHT" + ks] && (Os.needRebuild = !0), os["LIGHT" + ks] = !0, os["SPOTLIGHT" + ks] = !1, os["HEMILIGHT" + ks] = !1, os["POINTLIGHT" + ks] = !1, os["DIRLIGHT" + ks] = !1, os["AREALIGHT" + ks] = !1, os["CLUSTLIGHT" + ks] = !1, ts.prepareLightSpecificDefines(os, ks), os["LIGHT_FALLOFF_PHYSICAL" + ks] = !1, os["LIGHT_FALLOFF_GLTF" + ks] = !1, os["LIGHT_FALLOFF_STANDARD" + ks] = !1, ts.falloffType) {
        case Es.d.FALLOFF_GLTF:
          os["LIGHT_FALLOFF_GLTF" + ks] = !0;
          break;
        case Es.d.FALLOFF_PHYSICAL:
          os["LIGHT_FALLOFF_PHYSICAL" + ks] = !0;
          break;
        case Es.d.FALLOFF_STANDARD:
          os["LIGHT_FALLOFF_STANDARD" + ks] = !0
      }
      if (Ps && !ts.specular.equalsFloats(0, 0, 0) && (Os.specularEnabled = !0), os["SHADOW" + ks] = !1, os["SHADOWCSM" + ks] = !1, os["SHADOWCSMDEBUG" + ks] = !1, os["SHADOWCSMNUM_CASCADES" + ks] = !1, os["SHADOWCSMUSESHADOWMAXZ" + ks] = !1, os["SHADOWCSMNOBLEND" + ks] = !1, os["SHADOWCSM_RIGHTHANDED" + ks] = !1, os["SHADOWPCF" + ks] = !1, os["SHADOWPCSS" + ks] = !1, os["SHADOWPOISSON" + ks] = !1, os["SHADOWESM" + ks] = !1, os["SHADOWCLOSEESM" + ks] = !1, os["SHADOWCUBE" + ks] = !1, os["SHADOWLOWQUALITY" + ks] = !1, os["SHADOWMEDIUMQUALITY" + ks] = !1, Cs && Cs.receiveShadows && ss.shadowsEnabled && ts.shadowEnabled) {
        const Cs = ts.getShadowGenerator(ss.activeCamera) ?? ts.getShadowGenerator();
        if (Cs) {
          const ss = Cs.getShadowMap();
          ss && ss.renderList && ss.renderList.length > 0 && (Os.shadowEnabled = !0, Cs.prepareDefines(os, ks))
        }
      }
      ts.lightmapMode != Es.d.LIGHTMAP_DEFAULT ? (Os.lightmapMode = !0, os["LIGHTMAPEXCLUDED" + ks] = !0, os["LIGHTMAPNOSPECULAR" + ks] = ts.lightmapMode == Es.d.LIGHTMAP_SHADOWSONLY) : (os["LIGHTMAPEXCLUDED" + ks] = !1, os["LIGHTMAPNOSPECULAR" + ks] = !1)
    }

    function Ls(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        zs = function(ss, Cs) {
          let ts = !1;
          if (ss.activeCamera) {
            const ks = Cs.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              os = Cs.CAMERA_PERSPECTIVE ? 1 : 0,
              Es = 1 === ss.activeCamera.mode ? 1 : 0,
              Ps = 0 === ss.activeCamera.mode ? 1 : 0;
            (ks ^ Es || os ^ Ps) && (Cs.CAMERA_ORTHOGRAPHIC = 1 === Es, Cs.CAMERA_PERSPECTIVE = 1 === Ps, ts = !0)
          }
          return ts
        }(ss, ks);
      !1 !== Es && (zs = (0, Ps.i)(ts, ss, ks)), ks.DEPTHPREPASS !== !Cs.getColorWrite() && (ks.DEPTHPREPASS = !ks.DEPTHPREPASS, zs = !0), ks.INSTANCES !== os && (ks.INSTANCES = os, zs = !0), ks.THIN_INSTANCES !== Os && (ks.THIN_INSTANCES = Os, zs = !0), zs && ks.markAsUnprocessed()
    }
    const gs = 40,
      Us = 64,
      ys = new WeakMap,
      Ws = new WeakSet;

    function is(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Os = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Cs._areAttributesDirty && Cs._needNormals === Cs._normals && Cs._needUVs === Cs._uvs) return !1;
      Cs._normals = Cs._needNormals, Cs._uvs = Cs._needUVs, Cs.NORMAL = Cs._needNormals && ss.isVerticesDataPresent("normal"), Cs._needNormals && ss.isVerticesDataPresent("tangent") && (Cs.TANGENT = !0);
      for (let ks = 1; ks <= 6; ++ks) Cs["UV" + ks] = !!Cs._needUVs && ss.isVerticesDataPresent(`uv${1===ks?"":ks}`);
      if (ts) {
        const ts = ss.useVertexColors && ss.isVerticesDataPresent("color");
        Cs.VERTEXCOLOR = ts, Cs.VERTEXALPHA = ss.hasVertexAlpha && ts && Ps
      }
      return ss.isVerticesDataPresent("instanceColor") && (ss.mps || ss.hasThinInstances) && (Cs.INSTANCESCOLOR = !0), os && function(ss, Cs) {
        if (ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          Cs.NUM_BONE_INFLUENCERS = ss.numBoneInfluencers;
          const ts = void 0 !== Cs.BONETEXTURE;
          if (ss.skeleton.isUsingTextureForMatrices && ts) Cs.BONETEXTURE = !0;
          else {
            Cs.BonesPerMesh = ss.skeleton.bones.length + 1, Cs.BONETEXTURE = !ts && void 0;
            const os = ss.JY(),
              Es = os.prePassRenderer;
            if (Es && Es.enabled) {
              const ts = -1 === Es.excludedSkinnedMesh.indexOf(ss);
              Cs.BONES_VELOCITY_ENABLED = ts
            }
            const Ps = !0 === Cs.MULTIVIEW,
              Os = 2 * Cs.BonesPerMesh + (Ps ? 1 : 0);
            if (ys.get(ss.skeleton) !== Os) {
              ys.set(ss.skeleton, Os);
              const ts = os.zH().getCaps().maxVertexUniformVectors;
              if (ts && !Ws.has(ss.skeleton)) {
                const os = 4 * Cs.BonesPerMesh,
                  Es = Ps ? Us : gs,
                  Os = Math.max(ts - Es, 0);
                (os > Os || Ps && 3 * os > ts) && (Ws.add(ss.skeleton), ks.e.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${os} of ~${Os} usable uniform vectors${Ps?" (multiview)":""} on a device reporting ${ts}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Cs.NUM_BONE_INFLUENCERS = 0, Cs.BonesPerMesh = 0, void 0 !== Cs.BONETEXTURE && (Cs.BONETEXTURE = !1)
      }(ss, Cs), Es && function(ss, Cs) {
        const ts = ss.morphTargetManager;
        ts ? (Cs.MORPHTARGETS_UV = ts.supportsUVs && Cs.UV1, Cs.MORPHTARGETS_UV2 = ts.supportsUV2s && Cs.UV2, Cs.MORPHTARGETS_TANGENT = ts.supportsTangents && Cs.TANGENT, Cs.MORPHTARGETS_NORMAL = ts.supportsNormals && Cs.NORMAL, Cs.MORPHTARGETS_POSITION = ts.supportsPositions, Cs.MORPHTARGETS_COLOR = ts.supportsColors, Cs.MORPHTARGETTEXTURE_HASUVS = ts.hasUVs, Cs.MORPHTARGETTEXTURE_HASUV2S = ts.hasUV2s, Cs.MORPHTARGETTEXTURE_HASTANGENTS = ts.hasTangents, Cs.MORPHTARGETTEXTURE_HASNORMALS = ts.hasNormals, Cs.MORPHTARGETTEXTURE_HASPOSITIONS = ts.hasPositions, Cs.MORPHTARGETTEXTURE_HASCOLORS = ts.hasColors, Cs.NUM_MORPH_INFLUENCERS = ts.numMaxInfluencers || ts.numInfluencers, Cs.MORPHTARGETS = Cs.NUM_MORPH_INFLUENCERS > 0, Cs.MORPHTARGETS_TEXTURE = ts.isUsingTextureForTargets) : (Cs.MORPHTARGETS_UV = !1, Cs.MORPHTARGETS_UV2 = !1, Cs.MORPHTARGETS_TANGENT = !1, Cs.MORPHTARGETS_NORMAL = !1, Cs.MORPHTARGETS_POSITION = !1, Cs.MORPHTARGETS_COLOR = !1, Cs.MORPHTARGETTEXTURE_HASUVS = !1, Cs.MORPHTARGETTEXTURE_HASUV2S = !1, Cs.MORPHTARGETTEXTURE_HASTANGENTS = !1, Cs.MORPHTARGETTEXTURE_HASNORMALS = !1, Cs.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Cs.MORPHTARGETTEXTURE_HAS_COLORS = !1, Cs.MORPHTARGETS = !1, Cs.NUM_MORPH_INFLUENCERS = 0)
      }(ss, Cs), Os && function(ss, Cs) {
        const ts = ss.bakedVertexAnimationManager;
        Cs.BAKED_VERTEX_ANIMATION_TEXTURE = !(!ts || !ts.isEnabled)
      }(ss, Cs), !0
    }

    function rs(ss, Cs) {
      if (ss.activeCamera) {
        const ts = Cs.MULTIVIEW;
        Cs.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, Cs.MULTIVIEW != ts && Cs.markAsUnprocessed()
      }
    }

    function Zs(ss, Cs, ts) {
      const ks = Cs.ORDER_INDEPENDENT_TRANSPARENCY,
        os = Cs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Cs.ORDER_INDEPENDENT_TRANSPARENCY = ss.useOrderIndependentTransparency && ts, Cs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ss.zH().getCaps().textureFloatLinearFiltering, ks === Cs.ORDER_INDEPENDENT_TRANSPARENCY && os === Cs.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Cs.markAsUnprocessed()
    }

    function Qs(ss, Cs, ts) {
      const ks = Cs.PREPASS;
      if (!Cs._arePrePassDirty) return;
      const os = [{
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
      if (ss.prePassRenderer && ss.prePassRenderer.enabled && ts) {
        Cs.PREPASS = !0, Cs.SCENE_MRT_COUNT = ss.prePassRenderer.mrtCount, Cs.PREPASS_NORMAL_WORLDSPACE = ss.prePassRenderer.generateNormalsInWorldSpace, Cs.PREPASS_COLOR = !0, Cs.PREPASS_COLOR_INDEX = 0;
        for (let ts = 0; ts < os.length; ts++) {
          const ks = ss.prePassRenderer.getIndex(os[ts].type); - 1 !== ks ? (Cs[os[ts].define] = !0, Cs[os[ts].index] = ks) : Cs[os[ts].define] = !1
        }
      } else {
        Cs.PREPASS = !1;
        for (let ss = 0; ss < os.length; ss++) Cs[os[ss].define] = !1
      }
      Cs.PREPASS != ks && (Cs.markAsUnprocessed(), Cs.markAsImageProcessingDirty())
    }

    function Is(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        hs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      os && os.push("Light" + ss), Es || (Cs.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss, "shadowsInfo" + ss, "depthValues" + ss), ts.push("shadowTexture" + ss), ts.push("depthTexture" + ss), Cs.push("viewFrustumZ" + ss, "cascadeBlendFactor" + ss, "lightSizeUVCorrection" + ss, "depthCorrection" + ss, "penumbraDarkness" + ss, "frustumLengths" + ss), ks && (ts.push("projectionLightTexture" + ss), Cs.push("textureProjectionMatrix" + ss)), Ps && ts.push("iesLightTexture" + ss), zs && ts.push("rectAreaLightEmissionTexture" + ss), Os && (ts.push("lightDataTexture" + ss), hs || ts.push("tileMaskTexture" + ss)))
    }

    function Ys(ss, Cs, ts) {
      const ks = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      ts && ks.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ss.push(...ks);
      Cs.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function ds(ss, Cs, ts) {
      let ks, os, Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Ps = null;
      if (ss.uniformsNames) {
        const Os = ss;
        ks = Os.uniformsNames, os = Os.uniformBuffersNames, Cs = Os.samplers, ts = Os.defines, Es = Os.maxSimultaneousLights || 0, Ps = Os.shaderLanguage ?? null
      } else ks = ss, Cs || (Cs = []);
      for (let Os = 0; Os < Es && ts["LIGHT" + Os]; Os++) Is(Os, ks, Cs, ts["PROJECTEDLIGHTTEXTURE" + Os], os, !1, ts["IESLIGHTTEXTURE" + Os], ts["CLUSTLIGHT" + Os], ts["RECTAREALIGHTEMISSIONTEXTURE" + Os], 1 === Ps);
      ts.NUM_MORPH_INFLUENCERS && (ks.push("morphTargetInfluences"), ks.push("morphTargetCount")), ts.BAKED_VERTEX_ANIMATION_TEXTURE && (ks.push("bakedVertexAnimationSettings"), ks.push("bakedVertexAnimationTextureSizeInverted"), ks.push("bakedVertexAnimationTime"), Cs.push("bakedVertexAnimationTexture"))
    }

    function es(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ss.addUniform("vReflectionInfos", 2), ss.addUniform("reflectionMatrix", 16), Cs && ss.addUniform("vReflectionMicrosurfaceInfos", 3), ts && (ss.addUniform("vReflectionPosition", 3), ss.addUniform("vReflectionSize", 3)), ks && (ss.addUniform("vReflectionFilteringInfo", 2), ss.addUniform("vReflectionDominantDirection", 3)), Es && ss.addUniform("vReflectionColor", 3), os && (ss.addUniform("vSphericalL00", 3), ss.addUniform("vSphericalL1_1", 3), ss.addUniform("vSphericalL10", 3), ss.addUniform("vSphericalL11", 3), ss.addUniform("vSphericalL2_2", 3), ss.addUniform("vSphericalL2_1", 3), ss.addUniform("vSphericalL20", 3), ss.addUniform("vSphericalL21", 3), ss.addUniform("vSphericalL22", 3), ss.addUniform("vSphericalX", 3), ss.addUniform("vSphericalY", 3), ss.addUniform("vSphericalZ", 3), ss.addUniform("vSphericalXX_ZZ", 3), ss.addUniform("vSphericalYY_ZZ", 3), ss.addUniform("vSphericalZZ", 3), ss.addUniform("vSphericalXY", 3), ss.addUniform("vSphericalYZ", 3), ss.addUniform("vSphericalZX", 3))
    }
  },
  43895: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(40170),
      os = ts(43845);
    class Es extends os.e {
      constructor(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ss, Cs, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new ks.b, this._storeEffectOnSubMeshes = ts
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ss, Cs) {
        return !!ss && (!this._storeEffectOnSubMeshes || (!ss.sK || 0 === ss.sK.length || this.isReadyForSubMesh(ss, ss.sK[0], Cs)))
      }
      _isReadyForSubMesh(ss) {
        const Cs = ss.materialDefines;
        return !(this.checkReadyOnEveryCall || !ss.effect || !Cs || Cs._renderId !== this.JY().getRenderId())
      }
      bindOnlyWorldMatrix(ss) {
        this._activeEffect.setMatrix("world", ss)
      }
      bindOnlyNormalMatrix(ss) {
        this._activeEffect.setMatrix("normalMatrix", ss)
      }
      bind(ss, Cs) {
        Cs && this.bindForSubMesh(ss, Cs, Cs.sK[0])
      }
      _afterBind(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ss, Cs, ts), this.JY()._cachedEffect = Cs, ts ? ts._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return ts._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, Cs, ks)
      }
      dispose(ss, Cs, ts) {
        this._activeEffect = void 0, super.dispose(ss, Cs, ts)
      }
    }
  },
  43913: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    const ks = new WeakMap;

    function os(ss) {
      const Cs = ss.getVertexBuffers();
      if (!Cs) return null;
      let ts = ks.get(ss);
      if (ts) {
        let ss = !1;
        for (const ks in Cs)
          if (!ts.has(ks)) {
            ss = !0;
            break
          } if (!ss) return ts
      } else ts = new Map, ks.set(ss, ts);
      for (const ks in Cs) {
        const ss = Cs[ks];
        if (ss) {
          const Cs = ss.byteOffset,
            os = ss.byteStride,
            Es = ss.type,
            Ps = ss.normalized;
          ts.set(ks, {
            offset: Cs,
            stride: os,
            type: Es,
            normalized: Ps
          })
        }
      }
      return ts
    }

    function Es(ss, Cs) {
      Cs.forEach(((Cs, ts) => {
        const ks = `vp_${ts}_info`;
        ss.setFloat4(ks, Cs.offset, Cs.stride, Cs.type, Cs.normalized ? 1 : 0)
      }))
    }
  },
  43872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      f: () => zs
    });
    var ks = ts(43585),
      os = ts(40170),
      Es = ts(43588);
    let Ps = (() => {
      var ss;
      let Cs, ts, os = [];
      return ss = class {
        static extractMinAndMaxIndexed(ss, Cs, ts, ks, os, Es) {
          for (let Ps = ts; Ps < ts + ks; Ps++) {
            const ts = 3 * Cs[Ps],
              ks = ss[ts],
              Os = ss[ts + 1],
              zs = ss[ts + 2];
            os.minimizeInPlaceFromFloats(ks, Os, zs), Es.maximizeInPlaceFromFloats(ks, Os, zs)
          }
        }
        static extractMinAndMax(ss, Cs, ts, ks, os, Es) {
          for (let Ps = Cs, Os = Cs * ks; Ps < Cs + ts; Ps++, Os += ks) {
            const Cs = ss[Os],
              ts = ss[Os + 1],
              ks = ss[Os + 2];
            os.minimizeInPlaceFromFloats(Cs, ts, ks), Es.maximizeInPlaceFromFloats(Cs, ts, ks)
          }
        }
      }, (() => {
        const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [Es.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], ts = [Es.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, ks.h)(ss, null, Cs, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMaxIndexed" in ss,
            get: ss => ss.extractMinAndMaxIndexed
          },
          metadata: Ps
        }, null, os), (0, ks.h)(ss, null, ts, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMax" in ss,
            get: ss => ss.extractMinAndMax
          },
          metadata: Ps
        }, null, os), Ps && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ps
        }), (0, ks.k)(ss, os)
      })(), ss
    })();

    function Os(ss, Cs, ts, ks) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Os = new os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        zs = new os.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Ps.extractMinAndMaxIndexed(ss, Cs, ts, ks, Os, zs), Es && (Os.x -= Os.x * Es.x + Es.y, Os.y -= Os.y * Es.x + Es.y, Os.z -= Os.z * Es.x + Es.y, zs.x += zs.x * Es.x + Es.y, zs.y += zs.y * Es.x + Es.y, zs.z += zs.z * Es.x + Es.y), {
        minimum: Os,
        maximum: zs
      }
    }

    function zs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Es = arguments.length > 4 ? arguments[4] : void 0;
      const Os = new os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        zs = new os.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Es || (Es = 3), Ps.extractMinAndMax(ss, Cs, ts, Es, Os, zs), ks && (Os.x -= Os.x * ks.x + ks.y, Os.y -= Os.y * ks.x + ks.y, Os.z -= Os.z * ks.x + ks.y, zs.x += zs.x * ks.x + ks.y, zs.y += zs.y * ks.x + ks.y, zs.z += zs.z * ks.x + ks.y), {
        minimum: Os,
        maximum: zs
      }
    }
  },
  43852: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps
    });
    var ks, os = ts(43716),
      Es = ts(43856),
      Ps = ts(43860),
      Os = ts(43872),
      zs = ts(43875),
      hs = ts(43468);
    class ps {
      get materialDefines() {
        const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ss ? null : ss
      }
      set materialDefines(ss) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
      }
      _getDrawWrapper(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss = ss ?? this._engine.currentRenderPassId;
        let ts = this._drawWrappers[ss];
        return !ts && Cs && (this._drawWrappers[ss] = ts = new zs.e(this._mesh.JY().zH())), ts
      }
      _removeDrawWrapper(ss) {
        let Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(Cs), this._drawWrappers[ss] = void 0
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const os = this._drawWrapper;
        os.setEffect(ss, Cs, ks), void 0 !== ts && (os.materialContext = ts), ss || (os.defines = null, os.materialContext = void 0)
      }
      resetDrawCache(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, Cs);
          for (const ss of this._drawWrappers) ss?.dispose(Cs)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ss, Cs, ts, ks, os, Es, Ps) {
        return new ps(ss, Cs, ts, ks, os, Es, Ps, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ss, this.verticesStart = Cs, this.verticesCount = ts, this.indexStart = ks, this.indexCount = os, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Es, this._renderingMesh = Ps || Es, zs && Es.sK.push(this), this._engine = this._mesh.JY().zH(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Es.sK.length - 1, Os && (this.refreshBoundingInfo(), Es.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      P_() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.P_() : this._boundingInfo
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
      qH() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Cs = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Cs) return ss && this._mesh.JY()._hasDefaultMaterial ? this._mesh.JY().defaultMaterial : null;
        if (this._isMultiMaterial(Cs)) {
          const ss = Cs.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
        }
        return Cs
      }
      _isMultiMaterial(ss) {
        return void 0 !== ss.getSubMaterial
      }
      refreshBoundingInfo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ss || (ss = this._renderingMesh.getVerticesData(os.m.PositionKind)), !ss) return this._boundingInfo = this._mesh.P_(), this;
        const Cs = this._renderingMesh.DOs();
        let ts;
        if (0 === this.indexStart && this.indexCount === Cs.length) {
          const ss = this._renderingMesh.P_();
          ts = {
            minimum: ss.minimum.clone(),
            maximum: ss.maximum.clone()
          }
        } else ts = (0, Os.e)(ss, Cs, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(ts.minimum, ts.maximum) : this._boundingInfo = new Ps.b(ts.minimum, ts.maximum), this
      }
      _checkCollision(ss) {
        return this.P_()._checkCollision(ss)
      }
      updateBoundingInfo(ss) {
        let Cs = this.P_();
        return Cs || (this.refreshBoundingInfo(), Cs = this.P_()), Cs && Cs.update(ss), this
      }
      isInFrustum(ss) {
        const Cs = this.P_();
        return !!Cs && Cs.isInFrustum(ss, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ss) {
        const Cs = this.P_();
        return !!Cs && Cs.isCompletelyInFrustum(ss)
      }
      render(ss) {
        return this._renderingMesh.render(this, ss, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ss, Cs) {
        if (!this._linesIndexBuffer) {
          const ts = 6 * Math.floor(this.indexCount / 3),
            ks = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(ts) : new Uint16Array(ts);
          let os = 0;
          if (0 === ss.length)
            for (let ss = this.indexStart; ss < this.indexStart + this.indexCount; ss += 3) ks[os++] = ss, ks[os++] = ss + 1, ks[os++] = ss + 1, ks[os++] = ss + 2, ks[os++] = ss + 2, ks[os++] = ss;
          else
            for (let Cs = this.indexStart; Cs < this.indexStart + this.indexCount; Cs += 3) ks[os++] = ss[Cs], ks[os++] = ss[Cs + 1], ks[os++] = ss[Cs + 1], ks[os++] = ss[Cs + 2], ks[os++] = ss[Cs + 2], ks[os++] = ss[Cs];
          this._linesIndexBuffer = Cs.createIndexBuffer(ks), this._linesIndexCount = ks.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ss) {
        const Cs = this.P_();
        return !!Cs && ss.intersectsBox(Cs.boundingBox)
      }
      intersects(ss, Cs, ts, ks, os) {
        const Es = this.qH();
        if (!Es) return null;
        let Ps = 3,
          Os = !1;
        switch (Es.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Ps = 1, Os = !0
        }
        return 4 === Es.fillMode ? ts.length ? this._intersectLines(ss, Cs, ts, this._mesh.intersectionThreshold, ks) : this._intersectUnIndexedLines(ss, Cs, ts, this._mesh.intersectionThreshold, ks) : !ts.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ss, Cs, ts, ks, os) : this._intersectTriangles(ss, Cs, ts, Ps, Os, ks, os)
      }
      _intersectLines(ss, Cs, ts, ks, os) {
        let Ps = null;
        for (let Os = this.indexStart; Os < this.indexStart + this.indexCount; Os += 2) {
          const zs = Cs[ts[Os]],
            hs = Cs[ts[Os + 1]],
            ps = ss.intersectionSegment(zs, hs, ks);
          if (!(ps < 0) && ((os || !Ps || ps < Ps.distance) && (Ps = new Es.e(null, null, ps), Ps.faceId = Os / 2, os))) break
        }
        return Ps
      }
      _intersectUnIndexedLines(ss, Cs, ts, ks, os) {
        let Ps = null;
        for (let Os = this.verticesStart; Os < this.verticesStart + this.verticesCount; Os += 2) {
          const ts = Cs[Os],
            zs = Cs[Os + 1],
            hs = ss.intersectionSegment(ts, zs, ks);
          if (!(hs < 0) && ((os || !Ps || hs < Ps.distance) && (Ps = new Es.e(null, null, hs), Ps.faceId = Os / 2, os))) break
        }
        return Ps
      }
      _intersectTriangles(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = null,
          zs = -1;
        for (let hs = this.indexStart; hs < this.indexStart + this.indexCount - (3 - ks); hs += ks) {
          zs++;
          const ks = ts[hs],
            ps = ts[hs + 1],
            xs = ts[hs + 2];
          if (os && 4294967295 === xs) {
            hs += 2;
            continue
          }
          const Ds = Cs[ks],
            qs = Cs[ps],
            fs = Cs[xs];
          if (!Ds || !qs || !fs) continue;
          if (Ps && !Ps(Ds, qs, fs, ss, ks, ps, xs)) continue;
          const Hs = ss.intersectsTriangle(Ds, qs, fs);
          if (Hs) {
            if (Hs.distance < 0) continue;
            if ((Es || !Os || Hs.distance < Os.distance) && (Os = Hs, Os.faceId = zs, Es)) break
          }
        }
        return Os
      }
      _intersectUnIndexedTriangles(ss, Cs, ts, ks, os) {
        let Es = null;
        for (let Ps = this.verticesStart; Ps < this.verticesStart + this.verticesCount; Ps += 3) {
          const ts = Cs[Ps],
            Os = Cs[Ps + 1],
            zs = Cs[Ps + 2];
          if (os && !os(ts, Os, zs, ss, -1, -1, -1)) continue;
          const hs = ss.intersectsTriangle(ts, Os, zs);
          if (hs) {
            if (hs.distance < 0) continue;
            if ((ks || !Es || hs.distance < Es.distance) && (Es = hs, Es.faceId = Ps / 3, ks)) break
          }
        }
        return Es
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ss, Cs) {
        const ts = new ps(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, Cs, !1);
        if (!this.IsGlobal) {
          const ss = this.P_();
          if (!ss) return ts;
          ts._boundingInfo = new Ps.b(ss.minimum, ss.maximum)
        }
        return ts
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.JY().zH()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Cs = this._mesh.sK.indexOf(this);
        this._mesh.sK.splice(Cs, 1), this.resetDrawCache(void 0, ss)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ss, Cs, ts, ks, os) {
        let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = Number.MAX_VALUE,
          Os = -Number.MAX_VALUE;
        const zs = (os || ks).DOs();
        for (let hs = Cs; hs < Cs + ts; hs++) {
          const ss = zs[hs];
          ss < Ps && (Ps = ss), ss > Os && (Os = ss)
        }
        return new ps(ss, Ps, Os - Ps + 1, Cs, ts, ks, os, Es)
      }
    }(ks = ps.prototype).projectToRef ?? (ks.projectToRef = (0, hs.i)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);