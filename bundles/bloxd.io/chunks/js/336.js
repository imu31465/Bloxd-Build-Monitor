export const id = 336;
export const ids = [336];
export const modules = {
  44810: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      constructor(ss, ws, Gs) {
        this.bu = ss, this.bv = ws, this.oU = Gs, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  44816: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(41101),
      ns = Gs(41092),
      cs = Gs(41096);
    class Es {
      constructor(ss, ws, Gs) {
        this.vectors = (0, us.b)(8, ns.o.Zero), this.center = ns.o.Zero(), this.centerWorld = ns.o.Zero(), this.extendSize = ns.o.Zero(), this.extendSizeWorld = ns.o.Zero(), this.directions = (0, us.b)(3, ns.o.Zero), this.vectorsWorld = (0, us.b)(8, ns.o.Zero), this.minimumWorld = ns.o.Zero(), this.maximumWorld = ns.o.Zero(), this.minimum = ns.o.Zero(), this.maximum = ns.o.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(ss, ws, Gs)
      }
      reConstruct(ss, ws, Gs) {
        const us = ss.x,
          cs = ss.y,
          Es = ss.z,
          Ks = ws.x,
          bs = ws.y,
          os = ws.z,
          Zs = this.vectors;
        this.minimum.Hus(us, cs, Es), this.maximum.Hus(Ks, bs, os), Zs[0].Hus(us, cs, Es), Zs[1].Hus(Ks, bs, os), Zs[2].Hus(Ks, cs, Es), Zs[3].Hus(us, bs, Es), Zs[4].Hus(us, cs, os), Zs[5].Hus(Ks, bs, Es), Zs[6].Hus(us, bs, os), Zs[7].Hus(Ks, cs, os), ws.addToRef(ss, this.center).scaleInPlace(.5), ws.subtractToRef(ss, this.extendSize).scaleInPlace(.5), this._worldMatrix = Gs || ns.d.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(ss) {
        const ws = Es._TmpVector3,
          Gs = this.maximum.subtractToRef(this.minimum, ws[0]),
          us = Gs.length();
        Gs.normalizeFromLength(us);
        const ns = us * ss,
          cs = Gs.scaleInPlace(.5 * ns),
          Ks = this.center.subtractToRef(cs, ws[1]),
          bs = this.center.addToRef(cs, ws[2]);
        return this.reConstruct(Ks, bs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        const ws = this.minimumWorld,
          Gs = this.maximumWorld,
          us = this.directions,
          cs = this.vectorsWorld,
          Es = this.vectors;
        if (ss.isIdentity()) {
          ws.iW(this.minimum), Gs.iW(this.maximum);
          for (let ss = 0; ss < 8; ++ss) cs[ss].iW(Es[ss]);
          this.extendSizeWorld.iW(this.extendSize), this.centerWorld.iW(this.center)
        } else {
          ws.wus(Number.MAX_VALUE), Gs.wus(-Number.MAX_VALUE);
          for (let us = 0; us < 8; ++us) {
            const Ks = cs[us];
            ns.o.TransformCoordinatesToRef(Es[us], ss, Ks), ws.minimizeInPlace(Ks), Gs.maximizeInPlace(Ks)
          }
          Gs.subtractToRef(ws, this.extendSizeWorld).scaleInPlace(.5), Gs.addToRef(ws, this.centerWorld).scaleInPlace(.5)
        }
        ns.o.FromArrayToRef(ss.m, 0, us[0]), ns.o.FromArrayToRef(ss.m, 4, us[1]), ns.o.FromArrayToRef(ss.m, 8, us[2]), this._worldMatrix = ss
      }
      isInFrustum(ss) {
        return Es.IsInFrustum(this.vectorsWorld, ss)
      }
      isCompletelyInFrustum(ss) {
        return Es.IsCompletelyInFrustum(this.vectorsWorld, ss)
      }
      intersectsPoint(ss) {
        const ws = this.minimumWorld,
          Gs = this.maximumWorld,
          us = ws.x,
          ns = ws.y,
          Es = ws.z,
          Ks = Gs.x,
          bs = Gs.y,
          os = Gs.z,
          Zs = ss.x,
          Us = ss.y,
          Ps = ss.z,
          xs = -cs.d;
        return !(Ks - Zs < xs || xs > Zs - us) && (!(bs - Us < xs || xs > Us - ns) && !(os - Ps < xs || xs > Ps - Es))
      }
      intersectsSphere(ss) {
        return Es.IntersectsSphere(this.minimumWorld, this.maximumWorld, ss.centerWorld, ss.radiusWorld)
      }
      intersectsMinMax(ss, ws) {
        const Gs = this.minimumWorld,
          us = this.maximumWorld,
          ns = Gs.x,
          cs = Gs.y,
          Es = Gs.z,
          Ks = us.x,
          bs = us.y,
          os = us.z,
          Zs = ss.x,
          Us = ss.y,
          Ps = ss.z,
          xs = ws.x,
          qs = ws.y,
          ks = ws.z;
        return !(Ks < Zs || ns > xs) && (!(bs < Us || cs > qs) && !(os < Ps || Es > ks))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(ss, ws) {
        return ss.intersectsMinMax(ws.minimumWorld, ws.maximumWorld)
      }
      static IntersectsSphere(ss, ws, Gs, us) {
        const cs = Es._TmpVector3[0];
        ns.o.ClampToRef(Gs, ss, ws, cs);
        return ns.o.DistanceSquared(Gs, cs) <= us * us
      }
      static IsCompletelyInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; ++Gs) {
          const us = ws[Gs];
          for (let ws = 0; ws < 8; ++ws)
            if (us.dotCoordinate(ss[ws]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; ++Gs) {
          let us = !0;
          const ns = ws[Gs];
          for (let ws = 0; ws < 8; ++ws)
            if (ns.dotCoordinate(ss[ws]) >= 0) {
              us = !1;
              break
            } if (us) return !1
        }
        return !0
      }
    }
    Es._TmpVector3 = (0, us.b)(3, ns.o.Zero)
  },
  44813: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us
    });
    var us = Gs(41101),
      ns = Gs(41092),
      cs = Gs(44816);
    class Es {
      constructor(ss, ws, Gs) {
        this.center = ns.o.Zero(), this.centerWorld = ns.o.Zero(), this.minimum = ns.o.Zero(), this.maximum = ns.o.Zero(), this.reConstruct(ss, ws, Gs)
      }
      reConstruct(ss, ws, Gs) {
        this.minimum.iW(ss), this.maximum.iW(ws);
        const us = ns.o.Distance(ss, ws);
        ws.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * us, this._update(Gs || ns.d.IdentityReadOnly)
      }
      scale(ss) {
        const ws = Es._TmpVector3,
          Gs = this.maximum.subtractToRef(this.minimum, ws[0]),
          us = Gs.length();
        Gs.normalizeFromLength(us);
        const ns = us * ss,
          cs = Gs.scaleInPlace(.5 * ns),
          Ks = this.center.subtractToRef(cs, ws[1]),
          bs = this.center.addToRef(cs, ws[2]);
        return this.reConstruct(Ks, bs, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(ss) {
        if (ss.isIdentity()) this.centerWorld.iW(this.center), this.radiusWorld = this.radius;
        else {
          ns.o.TransformCoordinatesToRef(this.center, ss, this.centerWorld);
          const ws = Es._TmpVector3[0];
          ns.o.TransformNormalFromFloatsToRef(1, 1, 1, ss, ws), this.radiusWorld = Math.max(Math.abs(ws.x), Math.abs(ws.y), Math.abs(ws.z)) * this.radius
        }
      }
      isInFrustum(ss) {
        const ws = this.centerWorld,
          Gs = this.radiusWorld;
        for (let us = 0; us < 6; us++)
          if (ss[us].dotCoordinate(ws) <= -Gs) return !1;
        return !0
      }
      isCenterInFrustum(ss) {
        const ws = this.centerWorld;
        for (let Gs = 0; Gs < 6; Gs++)
          if (ss[Gs].dotCoordinate(ws) < 0) return !1;
        return !0
      }
      intersectsPoint(ss) {
        const ws = ns.o.DistanceSquared(this.centerWorld, ss);
        return !(this.radiusWorld * this.radiusWorld < ws)
      }
      static Intersects(ss, ws) {
        const Gs = ns.o.DistanceSquared(ss.centerWorld, ws.centerWorld),
          us = ss.radiusWorld + ws.radiusWorld;
        return !(us * us < Gs)
      }
      static CreateFromCenterAndRadius(ss, ws, Gs) {
        this._TmpVector3[0].iW(ss), this._TmpVector3[1].Hus(0, 0, ws), this._TmpVector3[2].iW(ss), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].Cbs(this._TmpVector3[1]);
        const us = new Es(this._TmpVector3[0], this._TmpVector3[2]);
        return us._worldMatrix = Gs || ns.d.Identity(), us
      }
    }
    Es._TmpVector3 = (0, us.b)(3, ns.o.Zero);
    const Ks = {
        min: 0,
        max: 0
      },
      bs = {
        min: 0,
        max: 0
      },
      os = (ss, ws, Gs) => {
        const us = ns.o.Dot(ws.centerWorld, ss),
          cs = Math.abs(ns.o.Dot(ws.directions[0], ss)) * ws.extendSize.x + Math.abs(ns.o.Dot(ws.directions[1], ss)) * ws.extendSize.y + Math.abs(ns.o.Dot(ws.directions[2], ss)) * ws.extendSize.z;
        Gs.min = us - cs, Gs.max = us + cs
      },
      Zs = (ss, ws, Gs) => (os(ss, ws, Ks), os(ss, Gs, bs), !(Ks.min > bs.max || bs.min > Ks.max));
    class Us {
      constructor(ss, ws, Gs) {
        this._isLocked = !1, this.boundingBox = new cs.e(ss, ws, Gs), this.ybs = new Es(ss, ws, Gs)
      }
      reConstruct(ss, ws, Gs) {
        this.boundingBox.reConstruct(ss, ws, Gs), this.ybs.reConstruct(ss, ws, Gs)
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
        this._isLocked || (this.boundingBox._update(ss), this.ybs._update(ss))
      }
      centerOn(ss, ws) {
        const Gs = Us._TmpVector3[0].iW(ss).Cbs(ws),
          us = Us._TmpVector3[1].iW(ss).addInPlace(ws);
        return this.boundingBox.reConstruct(Gs, us, this.boundingBox.getWorldMatrix()), this.ybs.reConstruct(Gs, us, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(ss) {
        const ws = ns.o.Minimize(this.minimum, ss),
          Gs = ns.o.Maximize(this.maximum, ss);
        return this.reConstruct(ws, Gs, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(ss) {
        const ws = ns.l.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(ws);
        const Gs = ns.l.AP[0];
        return ns.o.TransformCoordinatesToRef(ss.boundingBox.minimumWorld, ws, Gs), this.encapsulate(Gs), ns.o.TransformCoordinatesToRef(ss.boundingBox.maximumWorld, ws, Gs), this.encapsulate(Gs), this
      }
      scale(ss) {
        return this.boundingBox.scale(ss), this.ybs.scale(ss), this
      }
      isInFrustum(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === ws || 3 === ws) && this.ybs.isCenterInFrustum(ss)) return !0;
        if (!this.ybs.isInFrustum(ss)) return !1;
        return !(1 !== ws && 3 !== ws) || this.boundingBox.isInFrustum(ss)
      }
      get diagonalLength() {
        const ss = this.boundingBox;
        return ss.maximumWorld.subtractToRef(ss.minimumWorld, Us._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(ss) {
        return this.boundingBox.isCompletelyInFrustum(ss)
      }
      _checkCollision(ss) {
        return ss._canDoCollision(this.ybs.centerWorld, this.ybs.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(ss) {
        return !!this.ybs.centerWorld && (!!this.ybs.intersectsPoint(ss) && !!this.boundingBox.intersectsPoint(ss))
      }
      intersects(ss, ws) {
        if (!Es.Intersects(this.ybs, ss.ybs)) return !1;
        if (!cs.e.Intersects(this.boundingBox, ss.boundingBox)) return !1;
        if (!ws) return !0;
        const Gs = this.boundingBox,
          us = ss.boundingBox;
        return !!Zs(Gs.directions[0], Gs, us) && (!!Zs(Gs.directions[1], Gs, us) && (!!Zs(Gs.directions[2], Gs, us) && (!!Zs(us.directions[0], Gs, us) && (!!Zs(us.directions[1], Gs, us) && (!!Zs(us.directions[2], Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[0], us.directions[0]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[0], us.directions[1]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[0], us.directions[2]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[1], us.directions[0]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[1], us.directions[1]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[1], us.directions[2]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[2], us.directions[0]), Gs, us) && (!!Zs(ns.o.Cross(Gs.directions[2], us.directions[1]), Gs, us) && !!Zs(ns.o.Cross(Gs.directions[2], us.directions[2]), Gs, us))))))))))))))
      }
    }
    Us._TmpVector3 = (0, us.b)(2, ns.o.Zero)
  },
  44839: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      h: () => bs,
      k: () => Ks,
      o: () => Es
    });
    var us = Gs(44668),
      ns = Gs(41092);

    function cs(ss) {
      -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") && ss.push("vClipPlane5"), -1 === ss.indexOf("vClipPlane6") && ss.push("vClipPlane6")
    }

    function Es(ss, ws, Gs) {
      const us = !!(ss.clipPlane ?? ws.clipPlane),
        ns = !!(ss.clipPlane2 ?? ws.clipPlane2),
        cs = !!(ss.clipPlane3 ?? ws.clipPlane3),
        Es = !!(ss.clipPlane4 ?? ws.clipPlane4),
        Ks = !!(ss.clipPlane5 ?? ws.clipPlane5),
        bs = !!(ss.clipPlane6 ?? ws.clipPlane6);
      us && Gs.push("#define CLIPPLANE"), ns && Gs.push("#define CLIPPLANE2"), cs && Gs.push("#define CLIPPLANE3"), Es && Gs.push("#define CLIPPLANE4"), Ks && Gs.push("#define CLIPPLANE5"), bs && Gs.push("#define CLIPPLANE6")
    }

    function Ks(ss, ws, Gs) {
      let us = !1;
      const ns = !!(ss.clipPlane ?? ws.clipPlane),
        cs = !!(ss.clipPlane2 ?? ws.clipPlane2),
        Es = !!(ss.clipPlane3 ?? ws.clipPlane3),
        Ks = !!(ss.clipPlane4 ?? ws.clipPlane4),
        bs = !!(ss.clipPlane5 ?? ws.clipPlane5),
        os = !!(ss.clipPlane6 ?? ws.clipPlane6);
      return Gs.CLIPPLANE !== ns && (Gs.CLIPPLANE = ns, us = !0), Gs.CLIPPLANE2 !== cs && (Gs.CLIPPLANE2 = cs, us = !0), Gs.CLIPPLANE3 !== Es && (Gs.CLIPPLANE3 = Es, us = !0), Gs.CLIPPLANE4 !== Ks && (Gs.CLIPPLANE4 = Ks, us = !0), Gs.CLIPPLANE5 !== bs && (Gs.CLIPPLANE5 = bs, us = !0), Gs.CLIPPLANE6 !== os && (Gs.CLIPPLANE6 = os, us = !0), us
    }

    function bs(ss, ws, Gs) {
      let us = ws.clipPlane ?? Gs.clipPlane;
      os(ss, "vClipPlane", us), us = ws.clipPlane2 ?? Gs.clipPlane2, os(ss, "vClipPlane2", us), us = ws.clipPlane3 ?? Gs.clipPlane3, os(ss, "vClipPlane3", us), us = ws.clipPlane4 ?? Gs.clipPlane4, os(ss, "vClipPlane4", us), us = ws.clipPlane5 ?? Gs.clipPlane5, os(ss, "vClipPlane5", us), us = ws.clipPlane6 ?? Gs.clipPlane6, os(ss, "vClipPlane6", us)
    }

    function os(ss, ws, Gs) {
      if (Gs) {
        const cs = us.e.RY()?.floatingOriginOffset || ns.o.ZeroReadOnly;
        ss.setFloat4(ws, Gs.normal.x, Gs.normal.y, Gs.normal.z, Gs.d + ns.o.Dot(Gs.normal, cs))
      }
    }
  },
  44854: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(ss, ws) {
        this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(ws)
      }
      addCPUSkinningFallback(ss, ws) {
        this._mesh = ws, ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(ss, ws) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, ss = ss.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), ws._bonesComputationForcedToCPU = !0;
          const Gs = this._mesh.RY();
          for (let ss = 0; ss < Gs.meshes.length; ss++) {
            const us = Gs.meshes[ss];
            if (us.material) {
              if (us.computeBonesUsingShaders && 0 !== us.numBoneInfluencers)
                if (us.material.getEffect() === ws) us.computeBonesUsingShaders = !1;
                else if (us.JI)
                for (const ss of us.JI) {
                  if (ss.effect === ws) {
                    us.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && us.computeBonesUsingShaders && us.numBoneInfluencers > 0 && (us.computeBonesUsingShaders = !1)
          }
        } else {
          const ws = this._defines[this._currentRank];
          if (ws)
            for (let Gs = 0; Gs < ws.length; Gs++) ss = ss.replace("#define " + ws[Gs], "");
          this._currentRank++
        }
        return ss
      }
    }
  },
  44796: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ls
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44603),
      Es = Gs(41119),
      Ks = Gs(41116),
      bs = Gs(44803),
      os = Gs(44646),
      Zs = Gs(42727),
      Us = Gs(41747),
      Ps = Gs(44823),
      xs = Gs(44535);
    let qs = (() => {
      var ss;
      let ws, Gs, cs, Es, Ks, bs, os, Zs, Us, Ps, qs, ks, Qs = [];
      return ss = class {
        constructor() {
          this._func = (0, us.g)(this, Qs), this.reset()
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
          xs.b.Clone((() => ss), this)
        }
        serialize() {
          return xs.b.Serialize(this)
        }
        parse(ss, ws, Gs) {
          xs.b.Parse((() => this), ss, ws, Gs)
        }
      }, (() => {
        const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Es = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], (0, us.f)(ss, null, ws, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: ss => "func" in ss,
            get: ss => ss.func
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Gs, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: ss => "backFunc" in ss,
            get: ss => ss.backFunc
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, cs, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcRef" in ss,
            get: ss => ss.funcRef
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Es, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "funcMask" in ss,
            get: ss => ss.funcMask
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Ks, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilFail" in ss,
            get: ss => ss.opStencilFail
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, bs, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "opDepthFail" in ss,
            get: ss => ss.opDepthFail
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, os, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "opStencilDepthPass" in ss,
            get: ss => ss.opStencilDepthPass
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Zs, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilFail" in ss,
            get: ss => ss.backOpStencilFail
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Us, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpDepthFail" in ss,
            get: ss => ss.backOpDepthFail
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, Ps, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "backOpStencilDepthPass" in ss,
            get: ss => ss.backOpStencilDepthPass
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, qs, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: ss => "mask" in ss,
            get: ss => ss.mask
          },
          metadata: xs
        }, null, Qs), (0, us.f)(ss, null, ks, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "enabled" in ss,
            get: ss => ss.enabled
          },
          metadata: xs
        }, null, Qs), xs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: xs
        })
      })(), ss
    })();
    var ks = Gs(44832),
      Qs = Gs(44420),
      Ms = Gs(44391);
    let ls = (() => {
      var ss;
      let ws, Gs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, fs = [],
        Ns = [],
        Xs = [],
        As = [],
        ds = [],
        is = [],
        sw = [],
        ww = [],
        Gw = [],
        uw = [],
        nw = [],
        Ew = [],
        Jw = [],
        Kw = [],
        jw = [],
        bw = [],
        ow = [],
        Zw = [],
        Uw = [],
        Pw = [],
        xw = [],
        qw = [],
        kw = [],
        Qw = [],
        Mw = [],
        lw = [],
        Cw = [],
        mw = [],
        gw = [],
        rw = [],
        Dw = [],
        yw = [],
        Fw = [],
        zw = [],
        Ow = [],
        Iw = [],
        ew = [],
        Bw = [],
        Hw = [],
        Tw = [],
        hw = [],
        Sw = [],
        tw = [],
        Rw = [],
        Ww = [],
        Vw = [],
        Lw = [],
        pw = [],
        vw = [],
        Yw = [],
        aw = [];
      return ss = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(ws) {
          this._useVertexPulling !== ws && (this._useVertexPulling = ws, this.hcs(ss.MiscDirtyFlag))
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
        set alpha(ws) {
          if (this._alpha === ws) return;
          const Gs = this._alpha;
          this._alpha = ws, 1 !== Gs && 1 !== ws || this.hcs(ss.MiscDirtyFlag + ss.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(ws) {
          this._backFaceCulling !== ws && (this._backFaceCulling = ws, this.hcs(ss.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(ws) {
          const Gs = Math.max(0, Math.min(0 | ws, 4));
          this._textureRepetitionMode !== Gs && (this._textureRepetitionMode = Gs, this.hcs(ss.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(ws) {
          this._cullBackFaces !== ws && (this._cullBackFaces = ws, this.hcs(ss.TextureDirtyFlag))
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
          this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Es.b), this._onBindObservable
        }
        set onBind(ss) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(ss)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Es.b), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Es.b), this._onEffectCreatedObservable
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
        setAlphaMode(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[Gs] !== ws && (this._alphaMode[Gs] = ws, this.hcs(ss.TextureDirtyFlag))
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
        set fogEnabled(ws) {
          this._fogEnabled !== ws && (this._fogEnabled = ws, this.hcs(ss.MiscDirtyFlag))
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
        set wireframe(ws) {
          this.fillMode = ws ? ss.WireFrameFillMode : ss.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case ss.PointFillMode:
            case ss.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(ws) {
          this.fillMode = ws ? ss.PointFillMode : ss.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(ws) {
          this._fillMode !== ws && (this._fillMode = ws, this.hcs(ss.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(ss) {
          const ws = this.RY().NP().getCaps().fragmentDepthSupported;
          ss && !ws && Zs.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = ss && ws, this._markAllSubMeshesAsMiscDirty()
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
        constructor(ws, Gs, ns) {
          let bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, us.g)(this, fs), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, us.g)(this, Ns, void 0), this.uniqueId = ((0, us.g)(this, Xs), (0, us.g)(this, As, void 0)), this._loadedUniqueId = (0, us.g)(this, ds), this.name = (0, us.g)(this, is, void 0), this.metadata = ((0, us.g)(this, sw), (0, us.g)(this, ww, null)), this._internalMetadata = (0, us.g)(this, Gw), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, us.g)(this, uw, !1), this.checkReadyOnlyOnce = ((0, us.g)(this, nw), (0, us.g)(this, Ew, !1)), this.state = ((0, us.g)(this, Jw), (0, us.g)(this, Kw, "")), this._alpha = ((0, us.g)(this, jw), (0, us.g)(this, bw, 1)), this.inspectableCustomProperties = (0, us.g)(this, ow), this._backFaceCulling = (0, us.g)(this, Zw, !0), this._textureRepetitionMode = ((0, us.g)(this, Uw), (0, us.g)(this, Pw, 0)), this.textureRepetitionHexTilingParams = ((0, us.g)(this, xw), (0, us.g)(this, qw, [1, .6, 7, .5])), this._cullBackFaces = ((0, us.g)(this, kw), (0, us.g)(this, Qw, !0)), this._blockDirtyMechanism = ((0, us.g)(this, Mw), !1), this.sideOrientation = (0, us.g)(this, lw, null), this.onCompiled = ((0, us.g)(this, Cw), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.VY = new Es.b, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, us.g)(this, mw, [2]), this._needDepthPrePass = ((0, us.g)(this, gw), (0, us.g)(this, rw, !1)), this.disableDepthWrite = ((0, us.g)(this, Dw), (0, us.g)(this, yw, !1)), this.disableColorWrite = ((0, us.g)(this, Fw), (0, us.g)(this, zw, !1)), this.forceDepthWrite = ((0, us.g)(this, Ow), (0, us.g)(this, Iw, !1)), this.depthFunction = ((0, us.g)(this, ew), (0, us.g)(this, Bw, 0)), this.separateCullingPass = ((0, us.g)(this, Hw), (0, us.g)(this, Tw, !1)), this._fogEnabled = ((0, us.g)(this, hw), (0, us.g)(this, Sw, !0)), this.pointSize = ((0, us.g)(this, tw), (0, us.g)(this, Rw, 1)), this.zOffset = ((0, us.g)(this, Ww), (0, us.g)(this, Vw, 0)), this.zOffsetUnits = ((0, us.g)(this, Lw), (0, us.g)(this, pw, 0)), this.clipPlane = (0, us.g)(this, vw), this.stencil = new qs, this._isVertexOutputInvariant = (0, us.g)(this, Yw, ss.ForceVertexOutputInvariant), this._materialContext = (0, us.g)(this, aw), this._useUBO = !1, this._fillMode = ss.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = ws;
          const Zs = Gs || Ks.c.LastCreatedScene;
          Zs && (this._scene = Zs, this._dirtyCallbacks = {}, this._forceGLSL = bs, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = ws || cs.h.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.NP().createMaterialContext(), this._drawWrapper = new Ps.e(this._scene.NP(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new os.c(this._scene.NP(), void 0, void 0, ws), this._useUBO = this.RY().NP().supportsUniformBuffers, this._createUniformBuffer(), ns || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), ss.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const ss = this.RY().NP();
          this._uniformBuffer?.dispose(), ss.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new os.c(ss, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new os.c(this._scene.NP(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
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
        isReady(ss, ws) {
          return !0
        }
        isReadyForSubMesh(ss, ws, Gs) {
          const us = ws.materialDefines;
          return !!us && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = us, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        RY() {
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
          let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Gs = this.RY().meshes;
          for (const ss of Gs)
            if (ss.JI)
              for (const Gs of ss.JI)
                if (Gs.sx() === this)
                  for (const ss of Gs._drawWrappers) ss && this._materialContext === ss.materialContext && (ss._wasPreviouslyReady = !1, ss._wasPreviouslyUsingInstances = null, ss._forceRebindOnNextCall = ws);
          ws && this.hcs(ss.AllDirtyFlag)
        }
        _preBind(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const us = this._scene.NP(),
            ns = (null == Gs ? this.sideOrientation : Gs) === ss.ClockWiseSideOrientation,
            cs = ws || this._getDrawWrapper();
          return (0, Qs.b)(cs) && cs.materialContext && (cs.materialContext.useVertexPulling = this.useVertexPulling), us.enableEffect(cs), us.setState(this.backFaceCulling, this.zOffset, !1, ns, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), ns
        }
        bind(ss, ws) {}
        buildUniformLayout() {
          const ss = this._uniformBuffer;
          this._eventInfo.ubo = ss, this._callbackPluginEventGeneric(8, this._eventInfo), ss.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(ss, ws, Gs) {
          const us = Gs._drawWrapper;
          this._eventInfo.subMesh = Gs, this._callbackPluginEventBindForSubMesh(this._eventInfo), us._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(ss) {}
        bindView(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : ss.setMatrix("view", this.RY().getViewMatrix())
        }
        bindViewProjection(ss) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (ss.setMatrix("viewProjection", this.RY().getTransformMatrix()), ss.setMatrix("projection", this.RY().getProjectionMatrix()), ss.setMatrix("inverseProjection", this.RY().getInverseProjectionMatrix()))
        }
        bindEyePosition(ss, ws) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(ss, ws)
        }
        _afterBind(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && ws && (this._needToBindSceneUbo = !1, (0, ks.r)(ws, this.RY().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ss ? ss.visibility : 1, this._onBindObservable && ss && this._onBindObservable.notifyObservers(ss), this.disableDepthWrite) {
            const ss = this._scene.NP();
            this._cachedDepthWriteState = ss.getDepthWrite(), ss.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const ss = this._scene.NP();
            this._cachedColorWriteState = ss.getColorWrite(), ss.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const ss = this._scene.NP();
            this._cachedDepthFunctionState = ss.getDepthFunction() || 0, ss.setDepthFunction(this.depthFunction)
          }
        }
        unbind() {
          if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
            this._scene.NP().setDepthFunction(this._cachedDepthFunctionState)
          }
          if (this.disableDepthWrite) {
            this._scene.NP().setDepthWrite(this._cachedDepthWriteState)
          }
          if (this.disableColorWrite) {
            this._scene.NP().setColorWrite(this._cachedColorWriteState)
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
        _clonePlugins(ws, Gs) {
          const us = {};
          if (this._serializePlugins(us), ss._ParsePlugins(us, ws, this._scene, Gs), this.pluginManager)
            for (const ss of this.pluginManager._plugins) {
              const Gs = ws.pluginManager.getPlugin(ss.name);
              Gs && ss.copyTo(Gs)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const ss = [];
            for (const ws in this.meshMap) {
              const Gs = this.meshMap[ws];
              Gs && ss.push(Gs)
            }
            return ss
          }
          return this._scene.meshes.filter((ss => ss.material === this))
        }
        forceCompilation(ss, ws, Gs, us) {
          const ns = {
              clipPlane: !1,
              useInstances: !1,
              ...Gs
            },
            cs = this.RY(),
            Es = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const Ks = () => {
            if (!this._scene || !this._scene.NP()) return;
            const Gs = cs.clipPlane;
            if (ns.clipPlane && (cs.clipPlane = new Us.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let Gs = !0,
                cs = null;
              if (ss.JI) {
                const ws = new bs.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
                ws.materialDefines && (ws.materialDefines._renderId = -1), this.isReadyForSubMesh(ss, ws, ns.useInstances) || (ws.effect && ws.effect.getCompilationError() && ws.effect.allFallbacksProcessed() ? cs = ws.effect.getCompilationError() : (Gs = !1, setTimeout(Ks, 16)))
              }
              Gs && (this.allowShaderHotSwapping = Es, cs && us && us(cs), ws && ws(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Es, ws && ws(this)) : setTimeout(Ks, 16);
            ns.clipPlane && (cs.clipPlane = Gs)
          };
          Ks()
        }
        async forceCompilationAsync(ss, ws) {
          return await new Promise(((Gs, us) => {
            this.forceCompilation(ss, (() => {
              Gs()
            }), ws, (ss => {
              us(ss)
            }))
          }))
        }
        hcs(ws) {
          this.RY().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ss._DirtyCallbackArray.length = 0, ws & ss.ImageProcessingDirtyFlag && ss._DirtyCallbackArray.push(ss._ImageProcessingDirtyCallBack), ws & ss.TextureDirtyFlag && ss._DirtyCallbackArray.push(ss._TextureDirtyCallBack), ws & ss.LightDirtyFlag && ss._DirtyCallbackArray.push(ss._LightsDirtyCallBack), ws & ss.FresnelDirtyFlag && ss._DirtyCallbackArray.push(ss._FresnelDirtyCallBack), ws & ss.AttributesDirtyFlag && ss._DirtyCallbackArray.push(ss._AttributeDirtyCallBack), ws & ss.MiscDirtyFlag && ss._DirtyCallbackArray.push(ss._MiscDirtyCallBack), ws & ss.PrePassDirtyFlag && ss._DirtyCallbackArray.push(ss._PrePassDirtyCallBack), ss._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(ss._RunDirtyCallBacks), this.RY().resetCachedMaterial())
        }
        resetDrawCache() {
          const ss = this.RY().meshes;
          for (const ws of ss)
            if (ws.JI)
              for (const ss of ws.JI) ss.sx() === this && ss.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(ss) {
          const ws = this.RY();
          if (ws.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const Gs = ws.meshes;
          for (const us of Gs)
            if (us.JI)
              for (const Gs of us.JI) {
                if ((Gs.sx() || (ws._hasDefaultMaterial ? ws.defaultMaterial : null)) === this)
                  for (const ws of Gs._drawWrappers) ws && ws.defines && ws.defines.markAllAsDirty && this._materialContext === ws.materialContext && ss(ws.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.RY().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const ss = this.RY().enablePrePassRenderer();
          ss && ss.hcs()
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
            this.VY.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(ss)
            }))
          }
        }
        setPrePassRenderer(ss) {
          return !1
        }
        dispose(ss, ws, Gs) {
          const us = this.RY();
          if (us.stopAnimation(this), us.freeProcessedMaterials(), us.removeMaterial(this), this._eventInfo.forceDisposeTextures = ws, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const ss = this._parentContainer.materials.indexOf(this);
            ss > -1 && this._parentContainer.materials.splice(ss, 1), this._parentContainer = null
          }
          if (!0 !== Gs)
            if (this.meshMap)
              for (const ns in this.meshMap) {
                const ss = this.meshMap[ns];
                this._disposeMeshResources(ss)
              } else {
                const ss = us.meshes;
                for (const ws of ss) this._disposeMeshResources(ws)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.VY.notifyObservers(this), this.VY.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(ss) {
          if (!ss) return;
          const ws = ss.geometry,
            Gs = ss._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (ss.JI && Gs)
              for (const us of ss.JI) {
                const ss = us._drawWrappers;
                for (let ns = 0; ns < ss.length; ns++) {
                  const cs = ss[ns]?.effect;
                  if (!cs) continue;
                  Gs[ns] === this && (ws?._releaseVertexArrayObject(cs), us._removeDrawWrapper(ns, !0, !0))
                }
              }
          } else ws?._releaseVertexArrayObject(this._drawWrapper.effect);
          ss.material !== this || ss.dbs || (ss.material = null)
        }
        serialize() {
          const ss = xs.b.Serialize(this);
          return ss.stencil = this.stencil.serialize(), ss.uniqueId = this.uniqueId, this._serializePlugins(ss), ss
        }
        _serializePlugins(ss) {
          if (ss.plugins = {}, this.pluginManager)
            for (const ws of this.pluginManager._plugins) ws.doNotSerialize || (ss.plugins[ws.getClassName()] = ws.serialize())
        }
        static ParseAlphaMode(ss, ws) {
          void 0 !== ss._alphaMode ? ws._alphaMode = Array.isArray(ss._alphaMode) ? [...ss._alphaMode] : [ss._alphaMode] : void 0 !== ss.alphaMode ? ws._alphaMode = Array.isArray(ss.alphaMode) ? [...ss.alphaMode] : [ss.alphaMode] : ws._alphaMode = [2]
        }
        static Parse(ws, Gs, us) {
          if (ws.customType) {
            if ("BABYLON.PBRMaterial" === ws.customType && ws.overloadedAlbedo && (ws.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Zs.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else ws.customType = "BABYLON.StandardMaterial";
          const ns = cs.h.Instantiate(ws.customType).Parse(ws, Gs, us);
          return ns._loadedUniqueId = ws.uniqueId, ss.ParseAlphaMode(ws, ns), ns
        }
        static _ParsePlugins(ss, ws, Gs, us) {
          if (ss.plugins)
            for (const ns in ss.plugins) {
              const Es = ss.plugins[ns];
              let Ks = ws.pluginManager?.getPlugin(Es.name);
              if (!Ks) {
                const ss = cs.h.Instantiate("BABYLON." + ns);
                ss && (Ks = new ss(ws))
              }
              Ks?.parse(Es, Gs, us)
            }
        }
      }, (() => {
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [(0, ns.P)()], Gs = [(0, ns.P)()], Ms = [(0, ns.P)()], ls = [(0, ns.P)()], Cs = [(0, ns.P)()], ms = [(0, ns.P)()], gs = [(0, ns.P)()], rs = [(0, ns.P)("alpha")], Ds = [(0, ns.P)("backFaceCulling")], ys = [(0, ns.P)("textureRepetitionMode")], Fs = [(0, ns.P)("textureRepetitionHexTilingParams")], zs = [(0, ns.P)("cullBackFaces")], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], Bs = [(0, ns.P)()], Hs = [(0, ns.P)()], Ts = [(0, ns.P)()], hs = [(0, ns.P)()], Ss = [(0, ns.P)()], ts = [(0, ns.P)("fogEnabled")], Rs = [(0, ns.P)()], Ws = [(0, ns.P)()], Vs = [(0, ns.P)()], Ls = [(0, ns.P)()], ps = [(0, ns.P)()], vs = [(0, ns.P)()], Ys = [(0, ns.P)()], as = [(0, ns.P)()], (0, us.f)(ss, null, Ls, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointsCloud" in ss,
            get: ss => ss.pointsCloud
          },
          metadata: cs
        }, null, fs), (0, us.f)(ss, null, ps, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fillMode" in ss,
            get: ss => ss.fillMode
          },
          metadata: cs
        }, null, fs), (0, us.f)(ss, null, vs, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: ss => "useLogarithmicDepth" in ss,
            get: ss => ss.useLogarithmicDepth
          },
          metadata: cs
        }, null, fs), (0, us.f)(ss, null, as, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "transparencyMode" in ss,
            get: ss => ss.transparencyMode
          },
          metadata: cs
        }, null, fs), (0, us.f)(null, null, ws, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ss => "id" in ss,
            get: ss => ss.id,
            set: (ss, ws) => {
              ss.id = ws
            }
          },
          metadata: cs
        }, Ns, Xs), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: ss => "uniqueId" in ss,
            get: ss => ss.uniqueId,
            set: (ss, ws) => {
              ss.uniqueId = ws
            }
          },
          metadata: cs
        }, As, ds), (0, us.f)(null, null, Ms, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: ss => "name" in ss,
            get: ss => ss.name,
            set: (ss, ws) => {
              ss.name = ws
            }
          },
          metadata: cs
        }, is, sw), (0, us.f)(null, null, ls, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: ss => "metadata" in ss,
            get: ss => ss.metadata,
            set: (ss, ws) => {
              ss.metadata = ws
            }
          },
          metadata: cs
        }, ww, Gw), (0, us.f)(null, null, Cs, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnEveryCall" in ss,
            get: ss => ss.checkReadyOnEveryCall,
            set: (ss, ws) => {
              ss.checkReadyOnEveryCall = ws
            }
          },
          metadata: cs
        }, uw, nw), (0, us.f)(null, null, ms, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: ss => "checkReadyOnlyOnce" in ss,
            get: ss => ss.checkReadyOnlyOnce,
            set: (ss, ws) => {
              ss.checkReadyOnlyOnce = ws
            }
          },
          metadata: cs
        }, Ew, Jw), (0, us.f)(null, null, gs, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: ss => "state" in ss,
            get: ss => ss.state,
            set: (ss, ws) => {
              ss.state = ws
            }
          },
          metadata: cs
        }, Kw, jw), (0, us.f)(null, null, rs, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alpha" in ss,
            get: ss => ss._alpha,
            set: (ss, ws) => {
              ss._alpha = ws
            }
          },
          metadata: cs
        }, bw, ow), (0, us.f)(null, null, Ds, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_backFaceCulling" in ss,
            get: ss => ss._backFaceCulling,
            set: (ss, ws) => {
              ss._backFaceCulling = ws
            }
          },
          metadata: cs
        }, Zw, Uw), (0, us.f)(null, null, ys, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_textureRepetitionMode" in ss,
            get: ss => ss._textureRepetitionMode,
            set: (ss, ws) => {
              ss._textureRepetitionMode = ws
            }
          },
          metadata: cs
        }, Pw, xw), (0, us.f)(null, null, Fs, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: ss => "textureRepetitionHexTilingParams" in ss,
            get: ss => ss.textureRepetitionHexTilingParams,
            set: (ss, ws) => {
              ss.textureRepetitionHexTilingParams = ws
            }
          },
          metadata: cs
        }, qw, kw), (0, us.f)(null, null, zs, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: ss => "_cullBackFaces" in ss,
            get: ss => ss._cullBackFaces,
            set: (ss, ws) => {
              ss._cullBackFaces = ws
            }
          },
          metadata: cs
        }, Qw, Mw), (0, us.f)(null, null, Os, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: ss => "sideOrientation" in ss,
            get: ss => ss.sideOrientation,
            set: (ss, ws) => {
              ss.sideOrientation = ws
            }
          },
          metadata: cs
        }, lw, Cw), (0, us.f)(null, null, Is, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_alphaMode" in ss,
            get: ss => ss._alphaMode,
            set: (ss, ws) => {
              ss._alphaMode = ws
            }
          },
          metadata: cs
        }, mw, gw), (0, us.f)(null, null, es, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: ss => "_needDepthPrePass" in ss,
            get: ss => ss._needDepthPrePass,
            set: (ss, ws) => {
              ss._needDepthPrePass = ws
            }
          },
          metadata: cs
        }, rw, Dw), (0, us.f)(null, null, Bs, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableDepthWrite" in ss,
            get: ss => ss.disableDepthWrite,
            set: (ss, ws) => {
              ss.disableDepthWrite = ws
            }
          },
          metadata: cs
        }, yw, Fw), (0, us.f)(null, null, Hs, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "disableColorWrite" in ss,
            get: ss => ss.disableColorWrite,
            set: (ss, ws) => {
              ss.disableColorWrite = ws
            }
          },
          metadata: cs
        }, zw, Ow), (0, us.f)(null, null, Ts, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: ss => "forceDepthWrite" in ss,
            get: ss => ss.forceDepthWrite,
            set: (ss, ws) => {
              ss.forceDepthWrite = ws
            }
          },
          metadata: cs
        }, Iw, ew), (0, us.f)(null, null, hs, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: ss => "depthFunction" in ss,
            get: ss => ss.depthFunction,
            set: (ss, ws) => {
              ss.depthFunction = ws
            }
          },
          metadata: cs
        }, Bw, Hw), (0, us.f)(null, null, Ss, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: ss => "separateCullingPass" in ss,
            get: ss => ss.separateCullingPass,
            set: (ss, ws) => {
              ss.separateCullingPass = ws
            }
          },
          metadata: cs
        }, Tw, hw), (0, us.f)(null, null, ts, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: ss => "_fogEnabled" in ss,
            get: ss => ss._fogEnabled,
            set: (ss, ws) => {
              ss._fogEnabled = ws
            }
          },
          metadata: cs
        }, Sw, tw), (0, us.f)(null, null, Rs, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: ss => "pointSize" in ss,
            get: ss => ss.pointSize,
            set: (ss, ws) => {
              ss.pointSize = ws
            }
          },
          metadata: cs
        }, Rw, Ww), (0, us.f)(null, null, Ws, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffset" in ss,
            get: ss => ss.zOffset,
            set: (ss, ws) => {
              ss.zOffset = ws
            }
          },
          metadata: cs
        }, Vw, Lw), (0, us.f)(null, null, Vs, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: ss => "zOffsetUnits" in ss,
            get: ss => ss.zOffsetUnits,
            set: (ss, ws) => {
              ss.zOffsetUnits = ws
            }
          },
          metadata: cs
        }, pw, vw), (0, us.f)(null, null, Ys, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: ss => "_isVertexOutputInvariant" in ss,
            get: ss => ss._isVertexOutputInvariant,
            set: (ss, ws) => {
              ss._isVertexOutputInvariant = ws
            }
          },
          metadata: cs
        }, Yw, aw), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss.TriangleFillMode = 0, ss.WireFrameFillMode = 1, ss.PointFillMode = 2, ss.PointListDrawMode = 3, ss.LineListDrawMode = 4, ss.LineLoopDrawMode = 5, ss.LineStripDrawMode = 6, ss.TriangleStripDrawMode = 7, ss.TriangleFanDrawMode = 8, ss.ClockWiseSideOrientation = 0, ss.CounterClockWiseSideOrientation = 1, ss.ImageProcessingDirtyFlag = 64, ss.TextureDirtyFlag = 1, ss.LightDirtyFlag = 2, ss.FresnelDirtyFlag = 4, ss.AttributesDirtyFlag = 8, ss.MiscDirtyFlag = 16, ss.PrePassDirtyFlag = 32, ss.AllDirtyFlag = 127, ss.MATERIAL_OPAQUE = 0, ss.MATERIAL_ALPHATEST = 1, ss.MATERIAL_ALPHABLEND = 2, ss.MATERIAL_ALPHATESTANDBLEND = 3, ss.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, ss.MATERIAL_NORMALBLENDMETHOD_RNM = 1, ss.LIGHTFALLOFF_PHYSICAL = 0, ss.LIGHTFALLOFF_GLTF = 1, ss.LIGHTFALLOFF_STANDARD = 2, ss.OnEventObservable = new Es.b, ss.ForceVertexOutputInvariant = !1, ss._AllDirtyCallBack = ss => ss.markAllAsDirty(), ss._ImageProcessingDirtyCallBack = ss => ss.markAsImageProcessingDirty(), ss._TextureDirtyCallBack = ss => ss.markAsTexturesDirty(), ss._FresnelDirtyCallBack = ss => ss.markAsFresnelDirty(), ss._MiscDirtyCallBack = ss => ss.markAsMiscDirty(), ss._PrePassDirtyCallBack = ss => ss.markAsPrePassDirty(), ss._LightsDirtyCallBack = ss => ss.markAsLightDirty(), ss._AttributeDirtyCallBack = ss => ss.markAsAttributesDirty(), ss._FresnelAndMiscDirtyCallBack = ws => {
        ss._FresnelDirtyCallBack(ws), ss._MiscDirtyCallBack(ws)
      }, ss._TextureAndMiscDirtyCallBack = ws => {
        ss._TextureDirtyCallBack(ws), ss._MiscDirtyCallBack(ws)
      }, ss._DirtyCallbackArray = [], ss._RunDirtyCallBacks = ws => {
        for (const Gs of ss._DirtyCallbackArray) Gs(ws)
      }, ss
    })();
    Object.getOwnPropertyDescriptor(ls.prototype, "pluginManager") || Object.defineProperty(ls.prototype, "pluginManager", (0, Ms.f)("Material", "pluginManager"))
  },
  44846: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(44402);
    class ns {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(ss) {
        this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(ss) {
        this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(ss) {
        this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(ss) {
        this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(ss) {
        this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(ss) {
        this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(ss) {
        this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(ss) {
        this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(ss) {
        this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(ss) {
        this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(ss) {
        this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(ss) {
        this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(ss) {
        this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(ss) {
        this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(ss) {
        this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, us.c.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(ss) {
        this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(ss) {
        this._ClearCoatBumpTextureEnabled !== ss && (this._ClearCoatBumpTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(ss) {
        this._ClearCoatTintTextureEnabled !== ss && (this._ClearCoatTintTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(ss) {
        this._SheenTextureEnabled !== ss && (this._SheenTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(ss) {
        this._AnisotropicTextureEnabled !== ss && (this._AnisotropicTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(ss) {
        this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(ss) {
        this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(ss) {
        this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(ss) {
        this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(ss) {
        this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, us.c.MarkAllMaterialsAsDirty(1))
      }
    }
    ns._DiffuseTextureEnabled = !0, ns._BaseWeightTextureEnabled = !0, ns._BaseDiffuseRoughnessTextureEnabled = !0, ns._DetailTextureEnabled = !0, ns._DecalMapEnabled = !0, ns._AmbientTextureEnabled = !0, ns._OpacityTextureEnabled = !0, ns._ReflectionTextureEnabled = !0, ns._EmissiveTextureEnabled = !0, ns._SpecularTextureEnabled = !0, ns._BumpTextureEnabled = !0, ns._LightmapTextureEnabled = !0, ns._RefractionTextureEnabled = !0, ns._ColorGradingTextureEnabled = !0, ns._FresnelEnabled = !0, ns._ClearCoatTextureEnabled = !0, ns._ClearCoatBumpTextureEnabled = !0, ns._ClearCoatTintTextureEnabled = !0, ns._SheenTextureEnabled = !0, ns._AnisotropicTextureEnabled = !0, ns._ThicknessTextureEnabled = !0, ns._RefractionIntensityTextureEnabled = !0, ns._TranslucencyIntensityTextureEnabled = !0, ns._TranslucencyColorTextureEnabled = !0, ns._IridescenceTextureEnabled = !0
  },
  44832: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => Is,
      F: () => xs,
      H: () => Ps,
      I: () => ps,
      J: () => ts,
      K: () => hs,
      M: () => Ts,
      Q: () => Cs,
      U: () => Bs,
      V: () => vs,
      Y: () => Ys,
      _: () => as,
      bb: () => As,
      c: () => Hs,
      cb: () => Ns,
      fb: () => Xs,
      g: () => rs,
      h: () => Us,
      hb: () => qs,
      i: () => Ms,
      l: () => ls,
      n: () => zs,
      o: () => bs,
      p: () => ks,
      r: () => Qs,
      s: () => ms,
      v: () => es,
      y: () => gs,
      z: () => Os
    });
    var us = Gs(42727),
      ns = Gs(41116),
      cs = Gs(44713),
      Es = Gs(44839),
      Ks = Gs(44846);

    function bs(ss, ws, Gs) {
      if (!ss || ss.LOGARITHMICDEPTH || ss.indexOf && ss.indexOf("LOGARITHMICDEPTH") >= 0) {
        const ss = Gs.activeCamera;
        1 === ss.mode && us.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), ws.setFloat("logarithmicDepthConstant", 2 / (Math.log(ss.maxZ + 1) / Math.LN2))
      }
    }
    const os = {
        r: 0,
        g: 0,
        b: 0
      },
      Zs = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      Gs && ss.fogEnabled && (!ws || ws.applyFog) && 0 !== ss.fogMode && (Gs.setFloat4("vFogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), us ? (ss.fogColor.toLinearSpaceToRef(os, ss.NP().useExactSrgbConversions), Gs.setColor3("vFogColor", os)) : Gs.setColor3("vFogColor", ss.fogColor))
    }

    function Ps(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
      const Us = ss.numMaxInfluencers || ss.numInfluencers;
      return Us <= 0 ? 0 : (ws.push("#define MORPHTARGETS"), ss.hasPositions && ws.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), ss.hasNormals && ws.push("#define MORPHTARGETTEXTURE_HASNORMALS"), ss.hasTangents && ws.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), ss.hasUVs && ws.push("#define MORPHTARGETTEXTURE_HASUVS"), ss.hasUV2s && ws.push("#define MORPHTARGETTEXTURE_HASUV2S"), ss.hasColors && ws.push("#define MORPHTARGETTEXTURE_HASCOLORS"), ss.supportsPositions && ns && ws.push("#define MORPHTARGETS_POSITION"), ss.supportsNormals && cs && ws.push("#define MORPHTARGETS_NORMAL"), ss.supportsTangents && Es && ws.push("#define MORPHTARGETS_TANGENT"), ss.supportsUVs && Ks && ws.push("#define MORPHTARGETS_UV"), ss.supportsUV2s && bs && ws.push("#define MORPHTARGETS_UV2"), ss.supportsColors && os && ws.push("#define MORPHTARGETS_COLOR"), ws.push("#define NUM_MORPH_INFLUENCERS " + Us), ss.isUsingTextureForTargets && ws.push("#define MORPHTARGETS_TEXTURE"), Zs.NUM_MORPH_INFLUENCERS = Us, Zs.NORMAL = cs, Zs.TANGENT = Es, Zs.UV = Ks, Zs.UV2 = bs, Zs.COLOR = os, xs(Gs, us, Zs, ns), Us)
    }

    function xs(ss, ws, Gs) {
      let cs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Es = Gs.NUM_MORPH_INFLUENCERS;
      if (Es > 0 && ns.c.LastCreatedEngine) {
        const Ks = ns.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          bs = ws.morphTargetManager;
        if (bs?.isUsingTextureForTargets) return;
        const os = bs && bs.supportsPositions && cs,
          Zs = bs && bs.supportsNormals && Gs.NORMAL,
          Us = bs && bs.supportsTangents && Gs.TANGENT,
          Ps = bs && bs.supportsUVs && Gs.UV1,
          xs = bs && bs.supportsUV2s && Gs.UV2,
          qs = bs && bs.supportsColors && Gs.VERTEXCOLOR;
        for (let Gs = 0; Gs < Es; Gs++) os && ss.push("position" + Gs), Zs && ss.push("normal" + Gs), Us && ss.push("tangent" + Gs), Ps && ss.push("uv_" + Gs), xs && ss.push("uv2_" + Gs), qs && ss.push("color" + Gs), ss.length > Ks && us.c.Error("Cannot add more vertex attributes for mesh " + ws.name)
      }
    }

    function qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), ws && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
    }

    function ks(ss, ws) {
      const Gs = ss.morphTargetManager;
      ss && Gs && ws.setFloatArray("morphTargetInfluences", Gs.influences)
    }

    function Qs(ss, ws) {
      ws.bindToEffect(ss, "Scene")
    }

    function Ms(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        os = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Zs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Us = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        Ps = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (ss.texturesEnabled && ns && Ks.e.ReflectionTextureEnabled) {
        if (Gs.kus("reflectionMatrix", ns.getReflectionTextureMatrix()), Gs.updateFloat2("vReflectionInfos", ns.level * ss.iblIntensity, Ps), bs && ns.boundingBoxSize) {
          const ss = ns;
          Gs.updateVector3("vReflectionPosition", ss.boundingBoxPosition), Gs.updateVector3("vReflectionSize", ss.boundingBoxSize)
        }
        if (cs) {
          const ss = ns.getSize().width;
          Gs.updateFloat2("vReflectionFilteringInfo", ss, Math.log2(ss))
        }
        if (Zs && !ws.USEIRRADIANCEMAP) {
          const ss = ns.sphericalPolynomial;
          if (ws.USESPHERICALFROMREFLECTIONMAP && ss)
            if (ws.SPHERICAL_HARMONICS) {
              const ws = ss.preScaledHarmonics;
              Gs.updateVector3("vSphericalL00", ws.l00), Gs.updateVector3("vSphericalL1_1", ws.l1_1), Gs.updateVector3("vSphericalL10", ws.l10), Gs.updateVector3("vSphericalL11", ws.l11), Gs.updateVector3("vSphericalL2_2", ws.l2_2), Gs.updateVector3("vSphericalL2_1", ws.l2_1), Gs.updateVector3("vSphericalL20", ws.l20), Gs.updateVector3("vSphericalL21", ws.l21), Gs.updateVector3("vSphericalL22", ws.l22)
            } else Gs.updateFloat3("vSphericalX", ss.x.x, ss.x.y, ss.x.z), Gs.updateFloat3("vSphericalY", ss.y.x, ss.y.y, ss.y.z), Gs.updateFloat3("vSphericalZ", ss.z.x, ss.z.y, ss.z.z), Gs.updateFloat3("vSphericalXX_ZZ", ss.xx.x - ss.zz.x, ss.xx.y - ss.zz.y, ss.xx.z - ss.zz.z), Gs.updateFloat3("vSphericalYY_ZZ", ss.yy.x - ss.zz.x, ss.yy.y - ss.zz.y, ss.yy.z - ss.zz.z), Gs.updateFloat3("vSphericalZZ", ss.zz.x, ss.zz.y, ss.zz.z), Gs.updateFloat3("vSphericalXY", ss.xy.x, ss.xy.y, ss.xy.z), Gs.updateFloat3("vSphericalYZ", ss.yz.x, ss.yz.y, ss.yz.z), Gs.updateFloat3("vSphericalZX", ss.zx.x, ss.zx.y, ss.zx.z)
        } else os && ws.USEIRRADIANCEMAP && ws.USE_IRRADIANCE_DOMINANT_DIRECTION && ns.irradianceTexture && Gs.updateVector3("vReflectionDominantDirection", ns.irradianceTexture._dominantDirection);
        Es && Gs.updateFloat3("vReflectionMicrosurfaceInfos", ns.getSize().width, ns.lodGenerationScale, ns.lodGenerationOffset)
      }
      Us && Gs.updateColor3("vReflectionColor", us)
    }

    function ls(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (us && Ks.e.ReflectionTextureEnabled) {
        ws.LODBASEDMICROSFURACE ? Gs.setTexture("reflectionSampler", us) : (Gs.setTexture("reflectionSampler", us._lodTextureMid || us), Gs.setTexture("reflectionSamplerLow", us._lodTextureLow || us), Gs.setTexture("reflectionSamplerHigh", us._lodTextureHigh || us)), ws.USEIRRADIANCEMAP && Gs.setTexture("irradianceSampler", us.irradianceTexture);
        const cs = ss.iblCdfGenerator;
        ns && cs && Gs.setTexture("icdfSampler", cs.getIcdfTexture())
      }
    }

    function Cs(ss, ws, Gs) {
      ws._needUVs = !0, ws[Gs] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (ws[Gs + "DIRECTUV"] = ss.coordinatesIndex + 1, ws["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : ws[Gs + "DIRECTUV"] = 0
    }

    function ms(ss, ws, Gs) {
      const us = ss.getTextureMatrix();
      ws.kus(Gs + "Matrix", us)
    }

    function gs(ss, ws, Gs) {
      Gs.BAKED_VERTEX_ANIMATION_TEXTURE && Gs.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
    }

    function rs(ss, ws, Gs) {
      var us;
      if (ws && ss && (ss.computeBonesUsingShaders && ws._bonesComputationForcedToCPU && (ss.computeBonesUsingShaders = !1), ss.useBones && ss.computeBonesUsingShaders && ss.skeleton)) {
        const ns = ss.skeleton;
        if (ns.isUsingTextureForMatrices && ws.getUniformIndex("boneTextureInfo") > -1) {
          const Gs = ns.getTransformMatrixTexture(ss);
          ws.setTexture("boneSampler", Gs), ws.setFloat2("boneTextureInfo", ns._textureWidth, ns._textureHeight)
        } else {
          const cs = ns.getTransformMatrices(ss);
          cs && (ws.setMatrices("mBones", cs), Gs && ss.RY().prePassRenderer && ss.RY().prePassRenderer.getIndex(2) && (Gs.previousBones[ss.uniqueId] || (Gs.previousBones[ss.uniqueId] = cs.slice()), ws.setMatrices("mPreviousBones", Gs.previousBones[ss.uniqueId]), us = cs, Gs.previousBones[ss.uniqueId].set(us)))
        }
      }
    }

    function Ds(ss, ws, Gs, us, ns) {
      let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      ss._bindLight(ws, Gs, us, ns, cs)
    }
    const ys = 4,
      Fs = new WeakMap;

    function zs(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const cs = Math.min(ws.lightSources.length, ns);
      for (let Es = 0; Es < cs; Es++) {
        Ds(ws.lightSources[Es], Es, ss, Gs, "boolean" === typeof us ? us : us.SPECULARTERM, ws.receiveShadows)
      }
    }

    function Os(ss, ws, Gs, us) {
      Gs.NUM_BONE_INFLUENCERS > 0 && (us.addCPUSkinningFallback(0, ws), ss.push("matricesIndices"), ss.push("matricesWeights"), Gs.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
    }

    function Is(ss, ws) {
      (ws.INSTANCES || ws.THIN_INSTANCES) && qs(ss, !!ws.PREPASS_VELOCITY), ws.INSTANCESCOLOR && ss.push("instanceColor")
    }

    function es(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ns = 0;
      for (let cs = 0; cs < Gs && ss["LIGHT" + cs]; cs++) cs > 0 && (ns = us + cs, ws.addFallback(ns, "LIGHT" + cs)), ss.SHADOWS || (ss["SHADOW" + cs] && ws.addFallback(us, "SHADOW" + cs), ss["SHADOWPCF" + cs] && ws.addFallback(us, "SHADOWPCF" + cs), ss["SHADOWPCSS" + cs] && ws.addFallback(us, "SHADOWPCSS" + cs), ss["SHADOWPOISSON" + cs] && ws.addFallback(us, "SHADOWPOISSON" + cs), ss["SHADOWESM" + cs] && ws.addFallback(us, "SHADOWESM" + cs), ss["SHADOWCLOSEESM" + cs] && ws.addFallback(us, "SHADOWCLOSEESM" + cs));
      return ns
    }

    function Bs(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        os = arguments.length > 9 ? arguments[9] : void 0,
        Zs = arguments.length > 10 ? arguments[10] : void 0;
      if (Es._areMiscDirty) {
        Es.LOGARITHMICDEPTH = Gs, Es.POINTSIZE = us, Es.FOG = ns && function(ss, ws) {
          return ws.fogEnabled && ss.applyFog && 0 !== ws.fogMode
        }(ss, ws), Es.NONUNIFORMSCALING = ss.nonUniformScaling, Es.ALPHATEST = cs, Es.DECAL_AFTER_DETAIL = Ks, Es.USE_VERTEX_PULLING = bs, Es.RIGHT_HANDED = ws.useRightHandedSystem;
        const Us = bs ? os?.geometry?.getIndexBuffer() : null,
          Ps = !!os && os.isUnIndexed;
        Es.VERTEX_PULLING_USE_INDEX_BUFFER = !!Us && !Ps, Es.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Us || Ps) && Us.is32Bits, Es.VERTEXOUTPUT_INVARIANT = !!Zs
      }
    }

    function Hs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!ss.lightsEnabled || us) return !0;
      const ns = ws.lightSources,
        cs = Math.min(ns.length, Gs);
      for (let Es = 0; Es < cs; Es++)
        if (!ns[Es].areLightTexturesReady()) return !1;
      return !0
    }

    function Ts(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!Gs._areLightsDirty) return Gs._needNormals;
      const Ks = cs;
      cs = function(ss, ws) {
        const Gs = ss.NP().getCaps().maxUniformBuffersPerShaderStage;
        if (null == Gs) return ws;
        const us = Math.max(Gs - ys, 1);
        return Math.min(ws, us)
      }(ss, cs);
      let bs = 0;
      const os = {
        needNormals: Gs._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (ss.lightsEnabled && !Es) {
        ws.lightSources.length > cs && cs < Ks && function(ss, ws, Gs, ns) {
          let cs = Fs.get(ss);
          cs || (cs = new Set, Fs.set(ss, cs)), cs.has(ns) || (cs.add(ns), us.c.Warn(`maxSimultaneousLights is ${ws} but this engine supports at most ${Gs} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${ns} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${ns+ys} uniform buffers, over the device limit of ${ss.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${Gs}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${Gs} or less to silence this warning.`))
        }(ss.NP(), Ks, cs, Math.min(ws.lightSources.length, Ks));
        for (const us of ws.lightSources)
          if (Ss(ss, ws, us, bs, Gs, ns, os), bs++, bs === cs) break
      }
      Gs.SPECULARTERM = os.specularEnabled, Gs.SHADOWS = os.shadowEnabled;
      const Zs = Math.max(cs, Gs.MAXLIGHTCOUNT || 0);
      for (let us = bs; us < Zs; us++) void 0 !== Gs["LIGHT" + us] && (Gs["LIGHT" + us] = !1, Gs["HEMILIGHT" + us] = !1, Gs["POINTLIGHT" + us] = !1, Gs["DIRLIGHT" + us] = !1, Gs["SPOTLIGHT" + us] = !1, Gs["AREALIGHT" + us] = !1, Gs["CLUSTLIGHT" + us] = !1, Gs["SHADOW" + us] = !1, Gs["SHADOWCSM" + us] = !1, Gs["SHADOWCSMDEBUG" + us] = !1, Gs["SHADOWCSMNUM_CASCADES" + us] = !1, Gs["SHADOWCSMUSESHADOWMAXZ" + us] = !1, Gs["SHADOWCSMNOBLEND" + us] = !1, Gs["SHADOWCSM_RIGHTHANDED" + us] = !1, Gs["SHADOWPCF" + us] = !1, Gs["SHADOWPCSS" + us] = !1, Gs["SHADOWPOISSON" + us] = !1, Gs["SHADOWESM" + us] = !1, Gs["SHADOWCLOSEESM" + us] = !1, Gs["SHADOWCUBE" + us] = !1, Gs["SHADOWLOWQUALITY" + us] = !1, Gs["SHADOWMEDIUMQUALITY" + us] = !1);
      Gs.LIGHTCOUNT = bs, Gs.MAXLIGHTCOUNT = cs;
      const Us = ss.NP().getCaps();
      return void 0 === Gs.SHADOWFLOAT && (os.needRebuild = !0), Gs.SHADOWFLOAT = os.shadowEnabled && (Us.textureFloatRender && Us.textureFloatLinearFiltering || Us.textureHalfFloatRender && Us.textureHalfFloatLinearFiltering), Gs.LIGHTMAPEXCLUDED = os.lightmapMode, os.needRebuild && Gs.rebuild(), os.needNormals
    }

    function hs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (ws && Ks.e.ReflectionTextureEnabled) {
        if (!ws.isReadyOrNotBlocking()) return !1;
        Gs._needNormals = !0, Gs.REFLECTION = !0, Gs.GAMMAREFLECTION = ws.gammaSpace, Gs.RGBDREFLECTION = ws.isRGBD, Gs.LODINREFLECTIONALPHA = ws.lodLevelInAlpha, Gs.LINEARSPECULARREFLECTION = ws.linearSpecularLOD, Gs.USEIRRADIANCEMAP = !1, Gs.LODBASEDMICROSFURACE = ss.NP().getCaps().textureLOD;
        const Es = ss.NP();
        switch (us && ns > 0 ? (Gs.NUM_SAMPLES = "" + ns, Es._features.needTypeSuffixInShaderConstants && (Gs.NUM_SAMPLES = Gs.NUM_SAMPLES + "u"), Gs.REALTIME_FILTERING = !0, ss.iblCdfGenerator && (Gs.IBL_CDF_FILTERING = !0)) : Gs.REALTIME_FILTERING = !1, Gs.INVERTCUBICMAP = 6 === ws.coordinatesMode, Gs.REFLECTIONMAP_3D = ws.isCube, Gs.REFLECTIONMAP_OPPOSITEZ = Gs.REFLECTIONMAP_3D && ss.useRightHandedSystem ? !ws.invertZ : ws.invertZ, Gs.REFLECTIONMAP_CUBIC = !1, Gs.REFLECTIONMAP_EXPLICIT = !1, Gs.REFLECTIONMAP_PLANAR = !1, Gs.REFLECTIONMAP_PROJECTION = !1, Gs.REFLECTIONMAP_SKYBOX = !1, Gs.REFLECTIONMAP_SPHERICAL = !1, Gs.REFLECTIONMAP_EQUIRECTANGULAR = !1, Gs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Gs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, ws.coordinatesMode) {
          case 0:
            Gs.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            Gs.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            Gs.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            Gs.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            Gs.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            Gs.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            Gs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            Gs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            Gs.REFLECTIONMAP_CUBIC = !0, Gs.USE_LOCAL_REFLECTIONMAP_CUBIC = !!ws.boundingBoxSize
        }
        5 !== ws.coordinatesMode && (ws.irradianceTexture ? (Gs.USEIRRADIANCEMAP = !0, Gs.USESPHERICALFROMREFLECTIONMAP = !1, Gs.USESPHERICALINVERTEX = !1, ws.irradianceTexture._dominantDirection ? Gs.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : Gs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : ws.isCube && (Gs.USESPHERICALFROMREFLECTIONMAP = !0, Gs.USEIRRADIANCEMAP = !1, Gs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Gs.USESPHERICALINVERTEX = cs))
      } else Gs.REFLECTION = !1, Gs.REFLECTIONMAP_3D = !1, Gs.REFLECTIONMAP_SPHERICAL = !1, Gs.REFLECTIONMAP_PLANAR = !1, Gs.REFLECTIONMAP_CUBIC = !1, Gs.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, Gs.REFLECTIONMAP_PROJECTION = !1, Gs.REFLECTIONMAP_SKYBOX = !1, Gs.REFLECTIONMAP_EXPLICIT = !1, Gs.REFLECTIONMAP_EQUIRECTANGULAR = !1, Gs.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, Gs.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Gs.INVERTCUBICMAP = !1, Gs.USESPHERICALFROMREFLECTIONMAP = !1, Gs.USEIRRADIANCEMAP = !1, Gs.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, Gs.USESPHERICALINVERTEX = !1, Gs.REFLECTIONMAP_OPPOSITEZ = !1, Gs.LODINREFLECTIONALPHA = !1, Gs.GAMMAREFLECTION = !1, Gs.RGBDREFLECTION = !1, Gs.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Ss(ss, ws, Gs, us, ns, Es, Ks) {
      switch (Ks.needNormals = !0, void 0 === ns["LIGHT" + us] && (Ks.needRebuild = !0), ns["LIGHT" + us] = !0, ns["SPOTLIGHT" + us] = !1, ns["HEMILIGHT" + us] = !1, ns["POINTLIGHT" + us] = !1, ns["DIRLIGHT" + us] = !1, ns["AREALIGHT" + us] = !1, ns["CLUSTLIGHT" + us] = !1, Gs.prepareLightSpecificDefines(ns, us), ns["LIGHT_FALLOFF_PHYSICAL" + us] = !1, ns["LIGHT_FALLOFF_GLTF" + us] = !1, ns["LIGHT_FALLOFF_STANDARD" + us] = !1, Gs.falloffType) {
        case cs.e.FALLOFF_GLTF:
          ns["LIGHT_FALLOFF_GLTF" + us] = !0;
          break;
        case cs.e.FALLOFF_PHYSICAL:
          ns["LIGHT_FALLOFF_PHYSICAL" + us] = !0;
          break;
        case cs.e.FALLOFF_STANDARD:
          ns["LIGHT_FALLOFF_STANDARD" + us] = !0
      }
      if (Es && !Gs.specular.equalsFloats(0, 0, 0) && (Ks.specularEnabled = !0), ns["SHADOW" + us] = !1, ns["SHADOWCSM" + us] = !1, ns["SHADOWCSMDEBUG" + us] = !1, ns["SHADOWCSMNUM_CASCADES" + us] = !1, ns["SHADOWCSMUSESHADOWMAXZ" + us] = !1, ns["SHADOWCSMNOBLEND" + us] = !1, ns["SHADOWCSM_RIGHTHANDED" + us] = !1, ns["SHADOWPCF" + us] = !1, ns["SHADOWPCSS" + us] = !1, ns["SHADOWPOISSON" + us] = !1, ns["SHADOWESM" + us] = !1, ns["SHADOWCLOSEESM" + us] = !1, ns["SHADOWCUBE" + us] = !1, ns["SHADOWLOWQUALITY" + us] = !1, ns["SHADOWMEDIUMQUALITY" + us] = !1, ws && ws.receiveShadows && ss.shadowsEnabled && Gs.shadowEnabled) {
        const ws = Gs.getShadowGenerator(ss.activeCamera) ?? Gs.getShadowGenerator();
        if (ws) {
          const ss = ws.getShadowMap();
          ss && ss.renderList && ss.renderList.length > 0 && (Ks.shadowEnabled = !0, ws.prepareDefines(ns, us))
        }
      }
      Gs.lightmapMode != cs.e.LIGHTMAP_DEFAULT ? (Ks.lightmapMode = !0, ns["LIGHTMAPEXCLUDED" + us] = !0, ns["LIGHTMAPNOSPECULAR" + us] = Gs.lightmapMode == cs.e.LIGHTMAP_SHADOWSONLY) : (ns["LIGHTMAPEXCLUDED" + us] = !1, ns["LIGHTMAPNOSPECULAR" + us] = !1)
    }

    function ts(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bs = function(ss, ws) {
          let Gs = !1;
          if (ss.activeCamera) {
            const us = ws.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              ns = ws.CAMERA_PERSPECTIVE ? 1 : 0,
              cs = 1 === ss.activeCamera.mode ? 1 : 0,
              Es = 0 === ss.activeCamera.mode ? 1 : 0;
            (us ^ cs || ns ^ Es) && (ws.CAMERA_ORTHOGRAPHIC = 1 === cs, ws.CAMERA_PERSPECTIVE = 1 === Es, Gs = !0)
          }
          return Gs
        }(ss, us);
      !1 !== cs && (bs = (0, Es.k)(Gs, ss, us)), us.DEPTHPREPASS !== !ws.getColorWrite() && (us.DEPTHPREPASS = !us.DEPTHPREPASS, bs = !0), us.INSTANCES !== ns && (us.INSTANCES = ns, bs = !0), us.THIN_INSTANCES !== Ks && (us.THIN_INSTANCES = Ks, bs = !0), bs && us.markAsUnprocessed()
    }
    const Rs = 40,
      Ws = 64,
      Vs = new WeakMap,
      Ls = new WeakSet;

    function ps(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!ws._areAttributesDirty && ws._needNormals === ws._normals && ws._needUVs === ws._uvs) return !1;
      ws._normals = ws._needNormals, ws._uvs = ws._needUVs, ws.NORMAL = ws._needNormals && ss.isVerticesDataPresent("normal"), ws._needNormals && ss.isVerticesDataPresent("tangent") && (ws.TANGENT = !0);
      for (let us = 1; us <= 6; ++us) ws["UV" + us] = !!ws._needUVs && ss.isVerticesDataPresent(`uv${1===us?"":us}`);
      if (Gs) {
        const Gs = ss.useVertexColors && ss.isVerticesDataPresent("color");
        ws.VERTEXCOLOR = Gs, ws.VERTEXALPHA = ss.hasVertexAlpha && Gs && Es
      }
      return ss.isVerticesDataPresent("instanceColor") && (ss.Abs || ss.hasThinInstances) && (ws.INSTANCESCOLOR = !0), ns && function(ss, ws) {
        if (ss.useBones && ss.computeBonesUsingShaders && ss.skeleton) {
          ws.NUM_BONE_INFLUENCERS = ss.numBoneInfluencers;
          const Gs = void 0 !== ws.BONETEXTURE;
          if (ss.skeleton.isUsingTextureForMatrices && Gs) ws.BONETEXTURE = !0;
          else {
            ws.BonesPerMesh = ss.skeleton.bones.length + 1, ws.BONETEXTURE = !Gs && void 0;
            const ns = ss.RY(),
              cs = ns.prePassRenderer;
            if (cs && cs.enabled) {
              const Gs = -1 === cs.excludedSkinnedMesh.indexOf(ss);
              ws.BONES_VELOCITY_ENABLED = Gs
            }
            const Es = !0 === ws.MULTIVIEW,
              Ks = 2 * ws.BonesPerMesh + (Es ? 1 : 0);
            if (Vs.get(ss.skeleton) !== Ks) {
              Vs.set(ss.skeleton, Ks);
              const Gs = ns.NP().getCaps().maxVertexUniformVectors;
              if (Gs && !Ls.has(ss.skeleton)) {
                const ns = 4 * ws.BonesPerMesh,
                  cs = Es ? Ws : Rs,
                  Ks = Math.max(Gs - cs, 0);
                (ns > Ks || Es && 3 * ns > Gs) && (Ls.add(ss.skeleton), us.c.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${ns} of ~${Ks} usable uniform vectors${Es?" (multiview)":""} on a device reporting ${Gs}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else ws.NUM_BONE_INFLUENCERS = 0, ws.BonesPerMesh = 0, void 0 !== ws.BONETEXTURE && (ws.BONETEXTURE = !1)
      }(ss, ws), cs && function(ss, ws) {
        const Gs = ss.morphTargetManager;
        Gs ? (ws.MORPHTARGETS_UV = Gs.supportsUVs && ws.UV1, ws.MORPHTARGETS_UV2 = Gs.supportsUV2s && ws.UV2, ws.MORPHTARGETS_TANGENT = Gs.supportsTangents && ws.TANGENT, ws.MORPHTARGETS_NORMAL = Gs.supportsNormals && ws.NORMAL, ws.MORPHTARGETS_POSITION = Gs.supportsPositions, ws.MORPHTARGETS_COLOR = Gs.supportsColors, ws.MORPHTARGETTEXTURE_HASUVS = Gs.hasUVs, ws.MORPHTARGETTEXTURE_HASUV2S = Gs.hasUV2s, ws.MORPHTARGETTEXTURE_HASTANGENTS = Gs.hasTangents, ws.MORPHTARGETTEXTURE_HASNORMALS = Gs.hasNormals, ws.MORPHTARGETTEXTURE_HASPOSITIONS = Gs.hasPositions, ws.MORPHTARGETTEXTURE_HASCOLORS = Gs.hasColors, ws.NUM_MORPH_INFLUENCERS = Gs.numMaxInfluencers || Gs.numInfluencers, ws.MORPHTARGETS = ws.NUM_MORPH_INFLUENCERS > 0, ws.MORPHTARGETS_TEXTURE = Gs.isUsingTextureForTargets) : (ws.MORPHTARGETS_UV = !1, ws.MORPHTARGETS_UV2 = !1, ws.MORPHTARGETS_TANGENT = !1, ws.MORPHTARGETS_NORMAL = !1, ws.MORPHTARGETS_POSITION = !1, ws.MORPHTARGETS_COLOR = !1, ws.MORPHTARGETTEXTURE_HASUVS = !1, ws.MORPHTARGETTEXTURE_HASUV2S = !1, ws.MORPHTARGETTEXTURE_HASTANGENTS = !1, ws.MORPHTARGETTEXTURE_HASNORMALS = !1, ws.MORPHTARGETTEXTURE_HASPOSITIONS = !1, ws.MORPHTARGETTEXTURE_HAS_COLORS = !1, ws.MORPHTARGETS = !1, ws.NUM_MORPH_INFLUENCERS = 0)
      }(ss, ws), Ks && function(ss, ws) {
        const Gs = ss.bakedVertexAnimationManager;
        ws.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Gs || !Gs.isEnabled)
      }(ss, ws), !0
    }

    function vs(ss, ws) {
      if (ss.activeCamera) {
        const Gs = ws.MULTIVIEW;
        ws.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, ws.MULTIVIEW != Gs && ws.markAsUnprocessed()
      }
    }

    function Ys(ss, ws, Gs) {
      const us = ws.ORDER_INDEPENDENT_TRANSPARENCY,
        ns = ws.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      ws.ORDER_INDEPENDENT_TRANSPARENCY = ss.useOrderIndependentTransparency && Gs, ws.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ss.NP().getCaps().textureFloatLinearFiltering, us === ws.ORDER_INDEPENDENT_TRANSPARENCY && ns === ws.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || ws.markAsUnprocessed()
    }

    function as(ss, ws, Gs) {
      const us = ws.PREPASS;
      if (!ws._arePrePassDirty) return;
      const ns = [{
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
      if (ss.prePassRenderer && ss.prePassRenderer.enabled && Gs) {
        ws.PREPASS = !0, ws.SCENE_MRT_COUNT = ss.prePassRenderer.mrtCount, ws.PREPASS_NORMAL_WORLDSPACE = ss.prePassRenderer.generateNormalsInWorldSpace, ws.PREPASS_COLOR = !0, ws.PREPASS_COLOR_INDEX = 0;
        for (let Gs = 0; Gs < ns.length; Gs++) {
          const us = ss.prePassRenderer.getIndex(ns[Gs].type); - 1 !== us ? (ws[ns[Gs].define] = !0, ws[ns[Gs].index] = us) : ws[ns[Gs].define] = !1
        }
      } else {
        ws.PREPASS = !1;
        for (let ss = 0; ss < ns.length; ss++) ws[ns[ss].define] = !1
      }
      ws.PREPASS != us && (ws.markAsUnprocessed(), ws.markAsImageProcessingDirty())
    }

    function fs(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        os = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      ns && ns.push("Light" + ss), cs || (ws.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss, "shadowsInfo" + ss, "depthValues" + ss), Gs.push("shadowTexture" + ss), Gs.push("depthTexture" + ss), ws.push("viewFrustumZ" + ss, "cascadeBlendFactor" + ss, "lightSizeUVCorrection" + ss, "depthCorrection" + ss, "penumbraDarkness" + ss, "frustumLengths" + ss), us && (Gs.push("projectionLightTexture" + ss), ws.push("textureProjectionMatrix" + ss)), Es && Gs.push("iesLightTexture" + ss), bs && Gs.push("rectAreaLightEmissionTexture" + ss), Ks && (Gs.push("lightDataTexture" + ss), os || Gs.push("tileMaskTexture" + ss)))
    }

    function Ns(ss, ws, Gs) {
      const us = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      Gs && us.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), ss.push(...us);
      ws.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function Xs(ss, ws, Gs) {
      let us, ns, cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Es = null;
      if (ss.uniformsNames) {
        const Ks = ss;
        us = Ks.uniformsNames, ns = Ks.uniformBuffersNames, ws = Ks.samplers, Gs = Ks.defines, cs = Ks.maxSimultaneousLights || 0, Es = Ks.shaderLanguage ?? null
      } else us = ss, ws || (ws = []);
      for (let Ks = 0; Ks < cs && Gs["LIGHT" + Ks]; Ks++) fs(Ks, us, ws, Gs["PROJECTEDLIGHTTEXTURE" + Ks], ns, !1, Gs["IESLIGHTTEXTURE" + Ks], Gs["CLUSTLIGHT" + Ks], Gs["RECTAREALIGHTEMISSIONTEXTURE" + Ks], 1 === Es);
      Gs.NUM_MORPH_INFLUENCERS && (us.push("morphTargetInfluences"), us.push("morphTargetCount")), Gs.BAKED_VERTEX_ANIMATION_TEXTURE && (us.push("bakedVertexAnimationSettings"), us.push("bakedVertexAnimationTextureSizeInverted"), us.push("bakedVertexAnimationTime"), ws.push("bakedVertexAnimationTexture"))
    }

    function As(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      ss.addUniform("vReflectionInfos", 2), ss.addUniform("reflectionMatrix", 16), ws && ss.addUniform("vReflectionMicrosurfaceInfos", 3), Gs && (ss.addUniform("vReflectionPosition", 3), ss.addUniform("vReflectionSize", 3)), us && (ss.addUniform("vReflectionFilteringInfo", 2), ss.addUniform("vReflectionDominantDirection", 3)), cs && ss.addUniform("vReflectionColor", 3), ns && (ss.addUniform("vSphericalL00", 3), ss.addUniform("vSphericalL1_1", 3), ss.addUniform("vSphericalL10", 3), ss.addUniform("vSphericalL11", 3), ss.addUniform("vSphericalL2_2", 3), ss.addUniform("vSphericalL2_1", 3), ss.addUniform("vSphericalL20", 3), ss.addUniform("vSphericalL21", 3), ss.addUniform("vSphericalL22", 3), ss.addUniform("vSphericalX", 3), ss.addUniform("vSphericalY", 3), ss.addUniform("vSphericalZ", 3), ss.addUniform("vSphericalXX_ZZ", 3), ss.addUniform("vSphericalYY_ZZ", 3), ss.addUniform("vSphericalZZ", 3), ss.addUniform("vSphericalXY", 3), ss.addUniform("vSphericalYZ", 3), ss.addUniform("vSphericalZX", 3))
    }
  },
  44852: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(41092),
      ns = Gs(44796);
    class cs extends ns.b {
      constructor(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(ss, ws, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new us.d, this._storeEffectOnSubMeshes = Gs
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(ss, ws) {
        return !!ss && (!this._storeEffectOnSubMeshes || (!ss.JI || 0 === ss.JI.length || this.isReadyForSubMesh(ss, ss.JI[0], ws)))
      }
      _isReadyForSubMesh(ss) {
        const ws = ss.materialDefines;
        return !(this.checkReadyOnEveryCall || !ss.effect || !ws || ws._renderId !== this.RY().getRenderId())
      }
      bindOnlyWorldMatrix(ss) {
        this._activeEffect.setMatrix("world", ss)
      }
      bindOnlyNormalMatrix(ss) {
        this._activeEffect.setMatrix("normalMatrix", ss)
      }
      bind(ss, ws) {
        ws && this.bindForSubMesh(ss, ws, ws.JI[0])
      }
      _afterBind(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(ss, ws, Gs), this.RY()._cachedEffect = ws, Gs ? Gs._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return Gs._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, ws, us)
      }
      dispose(ss, ws, Gs) {
        this._activeEffect = void 0, super.dispose(ss, ws, Gs)
      }
    }
  },
  44874: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => ns
    });
    const us = new WeakMap;

    function ns(ss) {
      const ws = ss.getVertexBuffers();
      if (!ws) return null;
      let Gs = us.get(ss);
      if (Gs) {
        let ss = !1;
        for (const us in ws)
          if (!Gs.has(us)) {
            ss = !0;
            break
          } if (!ss) return Gs
      } else Gs = new Map, us.set(ss, Gs);
      for (const us in ws) {
        const ss = ws[us];
        if (ss) {
          const ws = ss.byteOffset,
            ns = ss.byteStride,
            cs = ss.type,
            Es = ss.normalized;
          Gs.set(us, {
            offset: ws,
            stride: ns,
            type: cs,
            normalized: Es
          })
        }
      }
      return Gs
    }

    function cs(ss, ws) {
      ws.forEach(((ws, Gs) => {
        const us = `vp_${Gs}_info`;
        ss.setFloat4(us, ws.offset, ws.stride, ws.type, ws.normalized ? 1 : 0)
      }))
    }
  },
  44818: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      f: () => bs
    });
    var us = Gs(44511),
      ns = Gs(41092),
      cs = Gs(44513);
    let Es = (() => {
      var ss;
      let ws, Gs, ns = [];
      return ss = class {
        static extractMinAndMaxIndexed(ss, ws, Gs, us, ns, cs) {
          for (let Es = Gs; Es < Gs + us; Es++) {
            const Gs = 3 * ws[Es],
              us = ss[Gs],
              Ks = ss[Gs + 1],
              bs = ss[Gs + 2];
            ns.minimizeInPlaceFromFloats(us, Ks, bs), cs.maximizeInPlaceFromFloats(us, Ks, bs)
          }
        }
        static extractMinAndMax(ss, ws, Gs, us, ns, cs) {
          for (let Es = ws, Ks = ws * us; Es < ws + Gs; Es++, Ks += us) {
            const ws = ss[Ks],
              Gs = ss[Ks + 1],
              us = ss[Ks + 2];
            ns.minimizeInPlaceFromFloats(ws, Gs, us), cs.maximizeInPlaceFromFloats(ws, Gs, us)
          }
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [cs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], Gs = [cs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, us.f)(ss, null, ws, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMaxIndexed" in ss,
            get: ss => ss.extractMinAndMaxIndexed
          },
          metadata: Es
        }, null, ns), (0, us.f)(ss, null, Gs, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: ss => "extractMinAndMax" in ss,
            get: ss => ss.extractMinAndMax
          },
          metadata: Es
        }, null, ns), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        }), (0, us.g)(ss, ns)
      })(), ss
    })();

    function Ks(ss, ws, Gs, us) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ks = new ns.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        bs = new ns.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Es.extractMinAndMaxIndexed(ss, ws, Gs, us, Ks, bs), cs && (Ks.x -= Ks.x * cs.x + cs.y, Ks.y -= Ks.y * cs.x + cs.y, Ks.z -= Ks.z * cs.x + cs.y, bs.x += bs.x * cs.x + cs.y, bs.y += bs.y * cs.x + cs.y, bs.z += bs.z * cs.x + cs.y), {
        minimum: Ks,
        maximum: bs
      }
    }

    function bs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        cs = arguments.length > 4 ? arguments[4] : void 0;
      const Ks = new ns.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        bs = new ns.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return cs || (cs = 3), Es.extractMinAndMax(ss, ws, Gs, cs, Ks, bs), us && (Ks.x -= Ks.x * us.x + us.y, Ks.y -= Ks.y * us.x + us.y, Ks.z -= Ks.z * us.x + us.y, bs.x += bs.x * us.x + us.y, bs.y += bs.y * us.x + us.y, bs.z += bs.z * us.x + us.y), {
        minimum: Ks,
        maximum: bs
      }
    }
  },
  44803: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs
    });
    var us, ns = Gs(44657),
      cs = Gs(44810),
      Es = Gs(44813),
      Ks = Gs(44818),
      bs = Gs(44823),
      os = Gs(44391);
    class Zs {
      get materialDefines() {
        const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof ss ? null : ss
      }
      set materialDefines(ss) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
      }
      _getDrawWrapper(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss = ss ?? this._engine.currentRenderPassId;
        let Gs = this._drawWrappers[ss];
        return !Gs && ws && (this._drawWrappers[ss] = Gs = new bs.e(this._mesh.RY().NP())), Gs
      }
      _removeDrawWrapper(ss) {
        let ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(ws), this._drawWrappers[ss] = void 0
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ns = this._drawWrapper;
        ns.setEffect(ss, ws, us), void 0 !== Gs && (ns.materialContext = Gs), ss || (ns.defines = null, ns.materialContext = void 0)
      }
      resetDrawCache(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, ws);
          for (const ss of this._drawWrappers) ss?.dispose(ws)
        }
        this._drawWrappers = []
      }
      static AddToMesh(ss, ws, Gs, us, ns, cs, Es) {
        return new Zs(ss, ws, Gs, us, ns, cs, Es, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = ss, this.verticesStart = ws, this.verticesCount = Gs, this.indexStart = us, this.indexCount = ns, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = cs, this._renderingMesh = Es || cs, bs && cs.JI.push(this), this._engine = this._mesh.RY().NP(), this.resetDrawCache(), this._trianglePlanes = [], this._id = cs.JI.length - 1, Ks && (this.refreshBoundingInfo(), cs.computeWorldMatrix(!0))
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
      sx() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ws = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!ws) return ss && this._mesh.RY()._hasDefaultMaterial ? this._mesh.RY().defaultMaterial : null;
        if (this._isMultiMaterial(ws)) {
          const ss = ws.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
        }
        return ws
      }
      _isMultiMaterial(ss) {
        return void 0 !== ss.getSubMaterial
      }
      refreshBoundingInfo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (ss || (ss = this._renderingMesh.getVerticesData(ns.h.PositionKind)), !ss) return this._boundingInfo = this._mesh.P_(), this;
        const ws = this._renderingMesh.lJs();
        let Gs;
        if (0 === this.indexStart && this.indexCount === ws.length) {
          const ss = this._renderingMesh.P_();
          Gs = {
            minimum: ss.minimum.clone(),
            maximum: ss.maximum.clone()
          }
        } else Gs = (0, Ks.d)(ss, ws, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(Gs.minimum, Gs.maximum) : this._boundingInfo = new Es.c(Gs.minimum, Gs.maximum), this
      }
      _checkCollision(ss) {
        return this.P_()._checkCollision(ss)
      }
      updateBoundingInfo(ss) {
        let ws = this.P_();
        return ws || (this.refreshBoundingInfo(), ws = this.P_()), ws && ws.update(ss), this
      }
      isInFrustum(ss) {
        const ws = this.P_();
        return !!ws && ws.isInFrustum(ss, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(ss) {
        const ws = this.P_();
        return !!ws && ws.isCompletelyInFrustum(ss)
      }
      render(ss) {
        return this._renderingMesh.render(this, ss, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(ss, ws) {
        if (!this._linesIndexBuffer) {
          const Gs = 6 * Math.floor(this.indexCount / 3),
            us = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(Gs) : new Uint16Array(Gs);
          let ns = 0;
          if (0 === ss.length)
            for (let ss = this.indexStart; ss < this.indexStart + this.indexCount; ss += 3) us[ns++] = ss, us[ns++] = ss + 1, us[ns++] = ss + 1, us[ns++] = ss + 2, us[ns++] = ss + 2, us[ns++] = ss;
          else
            for (let ws = this.indexStart; ws < this.indexStart + this.indexCount; ws += 3) us[ns++] = ss[ws], us[ns++] = ss[ws + 1], us[ns++] = ss[ws + 1], us[ns++] = ss[ws + 2], us[ns++] = ss[ws + 2], us[ns++] = ss[ws];
          this._linesIndexBuffer = ws.createIndexBuffer(us), this._linesIndexCount = us.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(ss) {
        const ws = this.P_();
        return !!ws && ss.intersectsBox(ws.boundingBox)
      }
      intersects(ss, ws, Gs, us, ns) {
        const cs = this.sx();
        if (!cs) return null;
        let Es = 3,
          Ks = !1;
        switch (cs.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Es = 1, Ks = !0
        }
        return 4 === cs.fillMode ? Gs.length ? this._intersectLines(ss, ws, Gs, this._mesh.intersectionThreshold, us) : this._intersectUnIndexedLines(ss, ws, Gs, this._mesh.intersectionThreshold, us) : !Gs.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(ss, ws, Gs, us, ns) : this._intersectTriangles(ss, ws, Gs, Es, Ks, us, ns)
      }
      _intersectLines(ss, ws, Gs, us, ns) {
        let Es = null;
        for (let Ks = this.indexStart; Ks < this.indexStart + this.indexCount; Ks += 2) {
          const bs = ws[Gs[Ks]],
            os = ws[Gs[Ks + 1]],
            Zs = ss.intersectionSegment(bs, os, us);
          if (!(Zs < 0) && ((ns || !Es || Zs < Es.oU) && (Es = new cs.c(null, null, Zs), Es.faceId = Ks / 2, ns))) break
        }
        return Es
      }
      _intersectUnIndexedLines(ss, ws, Gs, us, ns) {
        let Es = null;
        for (let Ks = this.verticesStart; Ks < this.verticesStart + this.verticesCount; Ks += 2) {
          const Gs = ws[Ks],
            bs = ws[Ks + 1],
            os = ss.intersectionSegment(Gs, bs, us);
          if (!(os < 0) && ((ns || !Es || os < Es.oU) && (Es = new cs.c(null, null, os), Es.faceId = Ks / 2, ns))) break
        }
        return Es
      }
      _intersectTriangles(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = null,
          bs = -1;
        for (let os = this.indexStart; os < this.indexStart + this.indexCount - (3 - us); os += us) {
          bs++;
          const us = Gs[os],
            Zs = Gs[os + 1],
            Us = Gs[os + 2];
          if (ns && 4294967295 === Us) {
            os += 2;
            continue
          }
          const Ps = ws[us],
            xs = ws[Zs],
            qs = ws[Us];
          if (!Ps || !xs || !qs) continue;
          if (Es && !Es(Ps, xs, qs, ss, us, Zs, Us)) continue;
          const ks = ss.intersectsTriangle(Ps, xs, qs);
          if (ks) {
            if (ks.oU < 0) continue;
            if ((cs || !Ks || ks.oU < Ks.oU) && (Ks = ks, Ks.faceId = bs, cs)) break
          }
        }
        return Ks
      }
      _intersectUnIndexedTriangles(ss, ws, Gs, us, ns) {
        let cs = null;
        for (let Es = this.verticesStart; Es < this.verticesStart + this.verticesCount; Es += 3) {
          const Gs = ws[Es],
            Ks = ws[Es + 1],
            bs = ws[Es + 2];
          if (ns && !ns(Gs, Ks, bs, ss, -1, -1, -1)) continue;
          const os = ss.intersectsTriangle(Gs, Ks, bs);
          if (os) {
            if (os.oU < 0) continue;
            if ((us || !cs || os.oU < cs.oU) && (cs = os, cs.faceId = Es / 3, us)) break
          }
        }
        return cs
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(ss, ws) {
        const Gs = new Zs(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, ws, !1);
        if (!this.IsGlobal) {
          const ss = this.P_();
          if (!ss) return Gs;
          Gs._boundingInfo = new Es.c(ss.minimum, ss.maximum)
        }
        return Gs
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.RY().NP()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const ws = this._mesh.JI.indexOf(this);
        this._mesh.JI.splice(ws, 1), this.resetDrawCache(void 0, ss)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(ss, ws, Gs, us, ns) {
        let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = Number.MAX_VALUE,
          Ks = -Number.MAX_VALUE;
        const bs = (ns || us).lJs();
        for (let os = ws; os < ws + Gs; os++) {
          const ss = bs[os];
          ss < Es && (Es = ss), ss > Ks && (Ks = ss)
        }
        return new Zs(ss, Es, Ks - Es + 1, ws, Gs, us, ns, cs)
      }
    }(us = Zs.prototype).projectToRef ?? (us.projectToRef = (0, os.j)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);