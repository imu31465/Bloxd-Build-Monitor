export const id = 311;
export const ids = [311];
export const modules = {
  43086: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor(rr, Lr, tr) {
        this.bu = rr, this.bv = Lr, this.distance = tr, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
      }
    }
  },
  43100: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(39296),
      sr = tr(39282),
      Kr = tr(39287);
    class Cr {
      constructor(rr, Lr, tr) {
        this.vectors = (0, pr.d)(8, sr.r.Zero), this.center = sr.r.Zero(), this.centerWorld = sr.r.Zero(), this.extendSize = sr.r.Zero(), this.extendSizeWorld = sr.r.Zero(), this.directions = (0, pr.d)(3, sr.r.Zero), this.vectorsWorld = (0, pr.d)(8, sr.r.Zero), this.minimumWorld = sr.r.Zero(), this.maximumWorld = sr.r.Zero(), this.minimum = sr.r.Zero(), this.maximum = sr.r.Zero(), this._drawWrapperFront = null, this._drawWrapperBack = null, this.reConstruct(rr, Lr, tr)
      }
      reConstruct(rr, Lr, tr) {
        const pr = rr.x,
          Kr = rr.y,
          Cr = rr.z,
          br = Lr.x,
          kr = Lr.y,
          Sr = Lr.z,
          Rr = this.vectors;
        this.minimum.jtr(pr, Kr, Cr), this.maximum.jtr(br, kr, Sr), Rr[0].jtr(pr, Kr, Cr), Rr[1].jtr(br, kr, Sr), Rr[2].jtr(br, Kr, Cr), Rr[3].jtr(pr, kr, Cr), Rr[4].jtr(pr, Kr, Sr), Rr[5].jtr(br, kr, Cr), Rr[6].jtr(pr, kr, Sr), Rr[7].jtr(br, Kr, Sr), Lr.addToRef(rr, this.center).scaleInPlace(.5), Lr.subtractToRef(rr, this.extendSize).scaleInPlace(.5), this._worldMatrix = tr || sr.c.IdentityReadOnly, this._update(this._worldMatrix)
      }
      scale(rr) {
        const Lr = Cr._TmpVector3,
          tr = this.maximum.subtractToRef(this.minimum, Lr[0]),
          pr = tr.length();
        tr.normalizeFromLength(pr);
        const sr = pr * rr,
          Kr = tr.scaleInPlace(.5 * sr),
          br = this.center.subtractToRef(Kr, Lr[1]),
          kr = this.center.addToRef(Kr, Lr[2]);
        return this.reConstruct(br, kr, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(rr) {
        const Lr = this.minimumWorld,
          tr = this.maximumWorld,
          pr = this.directions,
          Kr = this.vectorsWorld,
          Cr = this.vectors;
        if (rr.isIdentity()) {
          Lr.gJ(this.minimum), tr.gJ(this.maximum);
          for (let rr = 0; rr < 8; ++rr) Kr[rr].gJ(Cr[rr]);
          this.extendSizeWorld.gJ(this.extendSize), this.centerWorld.gJ(this.center)
        } else {
          Lr.ILr(Number.MAX_VALUE), tr.ILr(-Number.MAX_VALUE);
          for (let pr = 0; pr < 8; ++pr) {
            const br = Kr[pr];
            sr.r.TransformCoordinatesToRef(Cr[pr], rr, br), Lr.minimizeInPlace(br), tr.maximizeInPlace(br)
          }
          tr.subtractToRef(Lr, this.extendSizeWorld).scaleInPlace(.5), tr.addToRef(Lr, this.centerWorld).scaleInPlace(.5)
        }
        sr.r.FromArrayToRef(rr.m, 0, pr[0]), sr.r.FromArrayToRef(rr.m, 4, pr[1]), sr.r.FromArrayToRef(rr.m, 8, pr[2]), this._worldMatrix = rr
      }
      isInFrustum(rr) {
        return Cr.IsInFrustum(this.vectorsWorld, rr)
      }
      isCompletelyInFrustum(rr) {
        return Cr.IsCompletelyInFrustum(this.vectorsWorld, rr)
      }
      intersectsPoint(rr) {
        const Lr = this.minimumWorld,
          tr = this.maximumWorld,
          pr = Lr.x,
          sr = Lr.y,
          Cr = Lr.z,
          br = tr.x,
          kr = tr.y,
          Sr = tr.z,
          Rr = rr.x,
          Nr = rr.y,
          yr = rr.z,
          qr = -Kr.b;
        return !(br - Rr < qr || qr > Rr - pr) && (!(kr - Nr < qr || qr > Nr - sr) && !(Sr - yr < qr || qr > yr - Cr))
      }
      intersectsSphere(rr) {
        return Cr.IntersectsSphere(this.minimumWorld, this.maximumWorld, rr.centerWorld, rr.radiusWorld)
      }
      intersectsMinMax(rr, Lr) {
        const tr = this.minimumWorld,
          pr = this.maximumWorld,
          sr = tr.x,
          Kr = tr.y,
          Cr = tr.z,
          br = pr.x,
          kr = pr.y,
          Sr = pr.z,
          Rr = rr.x,
          Nr = rr.y,
          yr = rr.z,
          qr = Lr.x,
          Br = Lr.y,
          ar = Lr.z;
        return !(br < Rr || sr > qr) && (!(kr < Nr || Kr > Br) && !(Sr < yr || Cr > ar))
      }
      dispose() {
        this._drawWrapperFront?.dispose(), this._drawWrapperBack?.dispose()
      }
      static Intersects(rr, Lr) {
        return rr.intersectsMinMax(Lr.minimumWorld, Lr.maximumWorld)
      }
      static IntersectsSphere(rr, Lr, tr, pr) {
        const Kr = Cr._TmpVector3[0];
        sr.r.ClampToRef(tr, rr, Lr, Kr);
        return sr.r.DistanceSquared(tr, Kr) <= pr * pr
      }
      static IsCompletelyInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; ++tr) {
          const pr = Lr[tr];
          for (let Lr = 0; Lr < 8; ++Lr)
            if (pr.dotCoordinate(rr[Lr]) < 0) return !1
        }
        return !0
      }
      static IsInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; ++tr) {
          let pr = !0;
          const sr = Lr[tr];
          for (let Lr = 0; Lr < 8; ++Lr)
            if (sr.dotCoordinate(rr[Lr]) >= 0) {
              pr = !1;
              break
            } if (pr) return !1
        }
        return !0
      }
    }
    Cr._TmpVector3 = (0, pr.d)(3, sr.r.Zero)
  },
  43092: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr
    });
    var pr = tr(39296),
      sr = tr(39282),
      Kr = tr(43100);
    class Cr {
      constructor(rr, Lr, tr) {
        this.center = sr.r.Zero(), this.centerWorld = sr.r.Zero(), this.minimum = sr.r.Zero(), this.maximum = sr.r.Zero(), this.reConstruct(rr, Lr, tr)
      }
      reConstruct(rr, Lr, tr) {
        this.minimum.gJ(rr), this.maximum.gJ(Lr);
        const pr = sr.r.Distance(rr, Lr);
        Lr.addToRef(rr, this.center).scaleInPlace(.5), this.radius = .5 * pr, this._update(tr || sr.c.IdentityReadOnly)
      }
      scale(rr) {
        const Lr = Cr._TmpVector3,
          tr = this.maximum.subtractToRef(this.minimum, Lr[0]),
          pr = tr.length();
        tr.normalizeFromLength(pr);
        const sr = pr * rr,
          Kr = tr.scaleInPlace(.5 * sr),
          br = this.center.subtractToRef(Kr, Lr[1]),
          kr = this.center.addToRef(Kr, Lr[2]);
        return this.reConstruct(br, kr, this._worldMatrix), this
      }
      getWorldMatrix() {
        return this._worldMatrix
      }
      _update(rr) {
        if (rr.isIdentity()) this.centerWorld.gJ(this.center), this.radiusWorld = this.radius;
        else {
          sr.r.TransformCoordinatesToRef(this.center, rr, this.centerWorld);
          const Lr = Cr._TmpVector3[0];
          sr.r.TransformNormalFromFloatsToRef(1, 1, 1, rr, Lr), this.radiusWorld = Math.max(Math.abs(Lr.x), Math.abs(Lr.y), Math.abs(Lr.z)) * this.radius
        }
      }
      isInFrustum(rr) {
        const Lr = this.centerWorld,
          tr = this.radiusWorld;
        for (let pr = 0; pr < 6; pr++)
          if (rr[pr].dotCoordinate(Lr) <= -tr) return !1;
        return !0
      }
      isCenterInFrustum(rr) {
        const Lr = this.centerWorld;
        for (let tr = 0; tr < 6; tr++)
          if (rr[tr].dotCoordinate(Lr) < 0) return !1;
        return !0
      }
      intersectsPoint(rr) {
        const Lr = sr.r.DistanceSquared(this.centerWorld, rr);
        return !(this.radiusWorld * this.radiusWorld < Lr)
      }
      static Intersects(rr, Lr) {
        const tr = sr.r.DistanceSquared(rr.centerWorld, Lr.centerWorld),
          pr = rr.radiusWorld + Lr.radiusWorld;
        return !(pr * pr < tr)
      }
      static CreateFromCenterAndRadius(rr, Lr, tr) {
        this._TmpVector3[0].gJ(rr), this._TmpVector3[1].jtr(0, 0, Lr), this._TmpVector3[2].gJ(rr), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].rSr(this._TmpVector3[1]);
        const pr = new Cr(this._TmpVector3[0], this._TmpVector3[2]);
        return pr._worldMatrix = tr || sr.c.Identity(), pr
      }
    }
    Cr._TmpVector3 = (0, pr.d)(3, sr.r.Zero);
    const br = {
        min: 0,
        max: 0
      },
      kr = {
        min: 0,
        max: 0
      },
      Sr = (rr, Lr, tr) => {
        const pr = sr.r.Dot(Lr.centerWorld, rr),
          Kr = Math.abs(sr.r.Dot(Lr.directions[0], rr)) * Lr.extendSize.x + Math.abs(sr.r.Dot(Lr.directions[1], rr)) * Lr.extendSize.y + Math.abs(sr.r.Dot(Lr.directions[2], rr)) * Lr.extendSize.z;
        tr.min = pr - Kr, tr.max = pr + Kr
      },
      Rr = (rr, Lr, tr) => (Sr(rr, Lr, br), Sr(rr, tr, kr), !(br.min > kr.max || kr.min > br.max));
    class Nr {
      constructor(rr, Lr, tr) {
        this._isLocked = !1, this.boundingBox = new Kr.c(rr, Lr, tr), this.sSr = new Cr(rr, Lr, tr)
      }
      reConstruct(rr, Lr, tr) {
        this.boundingBox.reConstruct(rr, Lr, tr), this.sSr.reConstruct(rr, Lr, tr)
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
      set isLocked(rr) {
        this._isLocked = rr
      }
      update(rr) {
        this._isLocked || (this.boundingBox._update(rr), this.sSr._update(rr))
      }
      centerOn(rr, Lr) {
        const tr = Nr._TmpVector3[0].gJ(rr).rSr(Lr),
          pr = Nr._TmpVector3[1].gJ(rr).addInPlace(Lr);
        return this.boundingBox.reConstruct(tr, pr, this.boundingBox.getWorldMatrix()), this.sSr.reConstruct(tr, pr, this.boundingBox.getWorldMatrix()), this
      }
      encapsulate(rr) {
        const Lr = sr.r.Minimize(this.minimum, rr),
          tr = sr.r.Maximize(this.maximum, rr);
        return this.reConstruct(Lr, tr, this.boundingBox.getWorldMatrix()), this
      }
      encapsulateBoundingInfo(rr) {
        const Lr = sr.k.Matrix[0];
        this.boundingBox.getWorldMatrix().invertToRef(Lr);
        const tr = sr.k.ra[0];
        return sr.r.TransformCoordinatesToRef(rr.boundingBox.minimumWorld, Lr, tr), this.encapsulate(tr), sr.r.TransformCoordinatesToRef(rr.boundingBox.maximumWorld, Lr, tr), this.encapsulate(tr), this
      }
      scale(rr) {
        return this.boundingBox.scale(rr), this.sSr.scale(rr), this
      }
      isInFrustum(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if ((2 === Lr || 3 === Lr) && this.sSr.isCenterInFrustum(rr)) return !0;
        if (!this.sSr.isInFrustum(rr)) return !1;
        return !(1 !== Lr && 3 !== Lr) || this.boundingBox.isInFrustum(rr)
      }
      get diagonalLength() {
        const rr = this.boundingBox;
        return rr.maximumWorld.subtractToRef(rr.minimumWorld, Nr._TmpVector3[0]).length()
      }
      isCompletelyInFrustum(rr) {
        return this.boundingBox.isCompletelyInFrustum(rr)
      }
      _checkCollision(rr) {
        return rr._canDoCollision(this.sSr.centerWorld, this.sSr.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
      }
      intersectsPoint(rr) {
        return !!this.sSr.centerWorld && (!!this.sSr.intersectsPoint(rr) && !!this.boundingBox.intersectsPoint(rr))
      }
      intersects(rr, Lr) {
        if (!Cr.Intersects(this.sSr, rr.sSr)) return !1;
        if (!Kr.c.Intersects(this.boundingBox, rr.boundingBox)) return !1;
        if (!Lr) return !0;
        const tr = this.boundingBox,
          pr = rr.boundingBox;
        return !!Rr(tr.directions[0], tr, pr) && (!!Rr(tr.directions[1], tr, pr) && (!!Rr(tr.directions[2], tr, pr) && (!!Rr(pr.directions[0], tr, pr) && (!!Rr(pr.directions[1], tr, pr) && (!!Rr(pr.directions[2], tr, pr) && (!!Rr(sr.r.Cross(tr.directions[0], pr.directions[0]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[0], pr.directions[1]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[0], pr.directions[2]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[1], pr.directions[0]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[1], pr.directions[1]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[1], pr.directions[2]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[2], pr.directions[0]), tr, pr) && (!!Rr(sr.r.Cross(tr.directions[2], pr.directions[1]), tr, pr) && !!Rr(sr.r.Cross(tr.directions[2], pr.directions[2]), tr, pr))))))))))))))
      }
    }
    Nr._TmpVector3 = (0, pr.d)(2, sr.r.Zero)
  },
  43117: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      g: () => kr,
      i: () => br,
      j: () => Cr
    });
    var pr = tr(42916),
      sr = tr(39282);

    function Kr(rr) {
      -1 === rr.indexOf("vClipPlane") && rr.push("vClipPlane"), -1 === rr.indexOf("vClipPlane2") && rr.push("vClipPlane2"), -1 === rr.indexOf("vClipPlane3") && rr.push("vClipPlane3"), -1 === rr.indexOf("vClipPlane4") && rr.push("vClipPlane4"), -1 === rr.indexOf("vClipPlane5") && rr.push("vClipPlane5"), -1 === rr.indexOf("vClipPlane6") && rr.push("vClipPlane6")
    }

    function Cr(rr, Lr, tr) {
      const pr = !!(rr.clipPlane ?? Lr.clipPlane),
        sr = !!(rr.clipPlane2 ?? Lr.clipPlane2),
        Kr = !!(rr.clipPlane3 ?? Lr.clipPlane3),
        Cr = !!(rr.clipPlane4 ?? Lr.clipPlane4),
        br = !!(rr.clipPlane5 ?? Lr.clipPlane5),
        kr = !!(rr.clipPlane6 ?? Lr.clipPlane6);
      pr && tr.push("#define CLIPPLANE"), sr && tr.push("#define CLIPPLANE2"), Kr && tr.push("#define CLIPPLANE3"), Cr && tr.push("#define CLIPPLANE4"), br && tr.push("#define CLIPPLANE5"), kr && tr.push("#define CLIPPLANE6")
    }

    function br(rr, Lr, tr) {
      let pr = !1;
      const sr = !!(rr.clipPlane ?? Lr.clipPlane),
        Kr = !!(rr.clipPlane2 ?? Lr.clipPlane2),
        Cr = !!(rr.clipPlane3 ?? Lr.clipPlane3),
        br = !!(rr.clipPlane4 ?? Lr.clipPlane4),
        kr = !!(rr.clipPlane5 ?? Lr.clipPlane5),
        Sr = !!(rr.clipPlane6 ?? Lr.clipPlane6);
      return tr.CLIPPLANE !== sr && (tr.CLIPPLANE = sr, pr = !0), tr.CLIPPLANE2 !== Kr && (tr.CLIPPLANE2 = Kr, pr = !0), tr.CLIPPLANE3 !== Cr && (tr.CLIPPLANE3 = Cr, pr = !0), tr.CLIPPLANE4 !== br && (tr.CLIPPLANE4 = br, pr = !0), tr.CLIPPLANE5 !== kr && (tr.CLIPPLANE5 = kr, pr = !0), tr.CLIPPLANE6 !== Sr && (tr.CLIPPLANE6 = Sr, pr = !0), pr
    }

    function kr(rr, Lr, tr) {
      let pr = Lr.clipPlane ?? tr.clipPlane;
      Sr(rr, "vClipPlane", pr), pr = Lr.clipPlane2 ?? tr.clipPlane2, Sr(rr, "vClipPlane2", pr), pr = Lr.clipPlane3 ?? tr.clipPlane3, Sr(rr, "vClipPlane3", pr), pr = Lr.clipPlane4 ?? tr.clipPlane4, Sr(rr, "vClipPlane4", pr), pr = Lr.clipPlane5 ?? tr.clipPlane5, Sr(rr, "vClipPlane5", pr), pr = Lr.clipPlane6 ?? tr.clipPlane6, Sr(rr, "vClipPlane6", pr)
    }

    function Sr(rr, Lr, tr) {
      if (tr) {
        const Kr = pr.e.rM()?.floatingOriginOffset || sr.r.ZeroReadOnly;
        rr.setFloat4(Lr, tr.normal.x, tr.normal.y, tr.normal.z, tr.d + sr.r.Dot(tr.normal, Kr))
      }
    }
  },
  43135: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    class pr {
      constructor() {
        this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
      }
      unBindMesh() {
        this._mesh = null
      }
      addFallback(rr, Lr) {
        this._defines[rr] || (rr < this._currentRank && (this._currentRank = rr), rr > this._maxRank && (this._maxRank = rr), this._defines[rr] = new Array), this._defines[rr].push(Lr)
      }
      addCPUSkinningFallback(rr, Lr) {
        this._mesh = Lr, rr < this._currentRank && (this._currentRank = rr), rr > this._maxRank && (this._maxRank = rr)
      }
      get hasMoreFallbacks() {
        return this._currentRank <= this._maxRank
      }
      reduce(rr, Lr) {
        if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
          this._mesh.computeBonesUsingShaders = !1, rr = rr.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), Lr._bonesComputationForcedToCPU = !0;
          const tr = this._mesh.rM();
          for (let rr = 0; rr < tr.meshes.length; rr++) {
            const pr = tr.meshes[rr];
            if (pr.material) {
              if (pr.computeBonesUsingShaders && 0 !== pr.numBoneInfluencers)
                if (pr.material.getEffect() === Lr) pr.computeBonesUsingShaders = !1;
                else if (pr.hY)
                for (const rr of pr.hY) {
                  if (rr.effect === Lr) {
                    pr.computeBonesUsingShaders = !1;
                    break
                  }
                }
            } else !this._mesh.material && pr.computeBonesUsingShaders && pr.numBoneInfluencers > 0 && (pr.computeBonesUsingShaders = !1)
          }
        } else {
          const Lr = this._defines[this._currentRank];
          if (Lr)
            for (let tr = 0; tr < Lr.length; tr++) rr = rr.replace("#define " + Lr[tr], "");
          this._currentRank++
        }
        return rr
      }
    }
  },
  43077: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => vr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42866),
      Cr = tr(39312),
      br = tr(39303),
      kr = tr(43079),
      Sr = tr(42901),
      Rr = tr(41029),
      Nr = tr(39997),
      yr = tr(43106),
      qr = tr(42797);
    let Br = (() => {
      var rr;
      let Lr, tr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, Br, ar, er = [];
      return rr = class {
        constructor() {
          this._func = (0, pr.j)(this, er), this.reset()
        }
        reset() {
          this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpStencilDepthPass = 7681
        }
        get func() {
          return this._func
        }
        set func(rr) {
          this._func = rr
        }
        get backFunc() {
          return this._backFunc
        }
        set backFunc(rr) {
          this._backFunc = rr
        }
        get funcRef() {
          return this._funcRef
        }
        set funcRef(rr) {
          this._funcRef = rr
        }
        get funcMask() {
          return this._funcMask
        }
        set funcMask(rr) {
          this._funcMask = rr
        }
        get opStencilFail() {
          return this._opStencilFail
        }
        set opStencilFail(rr) {
          this._opStencilFail = rr
        }
        get opDepthFail() {
          return this._opDepthFail
        }
        set opDepthFail(rr) {
          this._opDepthFail = rr
        }
        get opStencilDepthPass() {
          return this._opStencilDepthPass
        }
        set opStencilDepthPass(rr) {
          this._opStencilDepthPass = rr
        }
        get backOpStencilFail() {
          return this._backOpStencilFail
        }
        set backOpStencilFail(rr) {
          this._backOpStencilFail = rr
        }
        get backOpDepthFail() {
          return this._backOpDepthFail
        }
        set backOpDepthFail(rr) {
          this._backOpDepthFail = rr
        }
        get backOpStencilDepthPass() {
          return this._backOpStencilDepthPass
        }
        set backOpStencilDepthPass(rr) {
          this._backOpStencilDepthPass = rr
        }
        get mask() {
          return this._mask
        }
        set mask(rr) {
          this._mask = rr
        }
        get enabled() {
          return this._enabled
        }
        set enabled(rr) {
          this._enabled = rr
        }
        getClassName() {
          return "MaterialStencilState"
        }
        copyTo(rr) {
          qr.e.Clone((() => rr), this)
        }
        serialize() {
          return qr.e.Serialize(this)
        }
        parse(rr, Lr, tr) {
          qr.e.Parse((() => this), rr, Lr, tr)
        }
      }, (() => {
        const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], (0, pr.h)(rr, null, Lr, {
          kind: "getter",
          name: "func",
          static: !1,
          private: !1,
          access: {
            has: rr => "func" in rr,
            get: rr => rr.func
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, tr, {
          kind: "getter",
          name: "backFunc",
          static: !1,
          private: !1,
          access: {
            has: rr => "backFunc" in rr,
            get: rr => rr.backFunc
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Kr, {
          kind: "getter",
          name: "funcRef",
          static: !1,
          private: !1,
          access: {
            has: rr => "funcRef" in rr,
            get: rr => rr.funcRef
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Cr, {
          kind: "getter",
          name: "funcMask",
          static: !1,
          private: !1,
          access: {
            has: rr => "funcMask" in rr,
            get: rr => rr.funcMask
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, br, {
          kind: "getter",
          name: "opStencilFail",
          static: !1,
          private: !1,
          access: {
            has: rr => "opStencilFail" in rr,
            get: rr => rr.opStencilFail
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, kr, {
          kind: "getter",
          name: "opDepthFail",
          static: !1,
          private: !1,
          access: {
            has: rr => "opDepthFail" in rr,
            get: rr => rr.opDepthFail
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Sr, {
          kind: "getter",
          name: "opStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: rr => "opStencilDepthPass" in rr,
            get: rr => rr.opStencilDepthPass
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Rr, {
          kind: "getter",
          name: "backOpStencilFail",
          static: !1,
          private: !1,
          access: {
            has: rr => "backOpStencilFail" in rr,
            get: rr => rr.backOpStencilFail
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Nr, {
          kind: "getter",
          name: "backOpDepthFail",
          static: !1,
          private: !1,
          access: {
            has: rr => "backOpDepthFail" in rr,
            get: rr => rr.backOpDepthFail
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, yr, {
          kind: "getter",
          name: "backOpStencilDepthPass",
          static: !1,
          private: !1,
          access: {
            has: rr => "backOpStencilDepthPass" in rr,
            get: rr => rr.backOpStencilDepthPass
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, Br, {
          kind: "getter",
          name: "mask",
          static: !1,
          private: !1,
          access: {
            has: rr => "mask" in rr,
            get: rr => rr.mask
          },
          metadata: qr
        }, null, er), (0, pr.h)(rr, null, ar, {
          kind: "getter",
          name: "enabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "enabled" in rr,
            get: rr => rr.enabled
          },
          metadata: qr
        }, null, er), qr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qr
        })
      })(), rr
    })();
    var ar = tr(43108),
      er = tr(42690),
      Zr = tr(42666);
    let vr = (() => {
      var rr;
      let Lr, tr, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr = [],
        hr = [],
        mr = [],
        Gr = [],
        Qr = [],
        Vr = [],
        zr = [],
        Ur = [],
        rL = [],
        LL = [],
        tL = [],
        pL = [],
        sL = [],
        KL = [],
        CL = [],
        bL = [],
        kL = [],
        SL = [],
        RL = [],
        NL = [],
        yL = [],
        qL = [],
        BL = [],
        aL = [],
        eL = [],
        ZL = [],
        vL = [],
        wL = [],
        xL = [],
        jL = [],
        gL = [],
        cL = [],
        lL = [],
        fL = [],
        uL = [],
        HL = [],
        EL = [],
        YL = [],
        FL = [],
        iL = [],
        nL = [],
        DL = [],
        TL = [],
        JL = [],
        WL = [],
        PL = [],
        oL = [],
        OL = [],
        AL = [],
        dL = [],
        IL = [];
      return rr = class {
        get useVertexPulling() {
          return this._useVertexPulling
        }
        set useVertexPulling(Lr) {
          this._useVertexPulling !== Lr && (this._useVertexPulling = Lr, this.Zsr(rr.MiscDirtyFlag))
        }
        get _supportGlowLayer() {
          return !1
        }
        set _glowModeEnabled(rr) {}
        get shaderLanguage() {
          return this._shaderLanguage
        }
        get canRenderToMRT() {
          return !1
        }
        set alpha(Lr) {
          if (this._alpha === Lr) return;
          const tr = this._alpha;
          this._alpha = Lr, 1 !== tr && 1 !== Lr || this.Zsr(rr.MiscDirtyFlag + rr.PrePassDirtyFlag)
        }
        get alpha() {
          return this._alpha
        }
        set backFaceCulling(Lr) {
          this._backFaceCulling !== Lr && (this._backFaceCulling = Lr, this.Zsr(rr.TextureDirtyFlag))
        }
        get backFaceCulling() {
          return this._backFaceCulling
        }
        set textureRepetitionMode(Lr) {
          const tr = Math.max(0, Math.min(0 | Lr, 4));
          this._textureRepetitionMode !== tr && (this._textureRepetitionMode = tr, this.Zsr(rr.TextureDirtyFlag))
        }
        get textureRepetitionMode() {
          return this._textureRepetitionMode
        }
        set cullBackFaces(Lr) {
          this._cullBackFaces !== Lr && (this._cullBackFaces = Lr, this.Zsr(rr.TextureDirtyFlag))
        }
        get cullBackFaces() {
          return this._cullBackFaces
        }
        get blockDirtyMechanism() {
          return this._blockDirtyMechanism
        }
        set blockDirtyMechanism(rr) {
          this._blockDirtyMechanism !== rr && (this._blockDirtyMechanism = rr, rr || this.markDirty())
        }
        atomicMaterialsUpdate(rr) {
          this.blockDirtyMechanism = !0;
          try {
            rr(this)
          } finally {
            this.blockDirtyMechanism = !1
          }
        }
        get hasRenderTargetTextures() {
          return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
        }
        set onDispose(rr) {
          this._onDisposeObserver && this.pM.remove(this._onDisposeObserver), this._onDisposeObserver = this.pM.add(rr)
        }
        get onBindObservable() {
          return this._onBindObservable || (this._onBindObservable = new Cr.c), this._onBindObservable
        }
        set onBind(rr) {
          this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(rr)
        }
        get onUnBindObservable() {
          return this._onUnBindObservable || (this._onUnBindObservable = new Cr.c), this._onUnBindObservable
        }
        get onEffectCreatedObservable() {
          return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new Cr.c), this._onEffectCreatedObservable
        }
        set alphaMode(rr) {
          this._alphaMode[0] = rr
        }
        get alphaMode() {
          return this._alphaMode[0]
        }
        get alphaModes() {
          return this._alphaMode
        }
        setAlphaMode(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          this._alphaMode[tr] !== Lr && (this._alphaMode[tr] = Lr, this.Zsr(rr.TextureDirtyFlag))
        }
        set needDepthPrePass(rr) {
          this._needDepthPrePass !== rr && (this._needDepthPrePass = rr, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
        }
        get needDepthPrePass() {
          return this._needDepthPrePass
        }
        get isPrePassCapable() {
          return !1
        }
        set fogEnabled(Lr) {
          this._fogEnabled !== Lr && (this._fogEnabled = Lr, this.Zsr(rr.MiscDirtyFlag))
        }
        get fogEnabled() {
          return this._fogEnabled
        }
        get wireframe() {
          switch (this._fillMode) {
            case rr.WireFrameFillMode:
            case rr.LineListDrawMode:
            case rr.LineLoopDrawMode:
            case rr.LineStripDrawMode:
              return !0
          }
          return this._scene.forceWireframe
        }
        set wireframe(Lr) {
          this.fillMode = Lr ? rr.WireFrameFillMode : rr.TriangleFillMode
        }
        get pointsCloud() {
          switch (this._fillMode) {
            case rr.PointFillMode:
            case rr.PointListDrawMode:
              return !0
          }
          return this._scene.forcePointsCloud
        }
        set pointsCloud(Lr) {
          this.fillMode = Lr ? rr.PointFillMode : rr.TriangleFillMode
        }
        get fillMode() {
          return this._fillMode
        }
        set fillMode(Lr) {
          this._fillMode !== Lr && (this._fillMode = Lr, this.Zsr(rr.MiscDirtyFlag))
        }
        get useLogarithmicDepth() {
          return this._useLogarithmicDepth
        }
        set useLogarithmicDepth(rr) {
          const Lr = this.rM().zB().getCaps().fragmentDepthSupported;
          rr && !Lr && Rr.b.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = rr && Lr, this._markAllSubMeshesAsMiscDirty()
        }
        get isVertexOutputInvariant() {
          return this._isVertexOutputInvariant
        }
        set isVertexOutputInvariant(rr) {
          this._isVertexOutputInvariant !== rr && (this._isVertexOutputInvariant = rr, this._markAllSubMeshesAsMiscDirty())
        }
        _getDrawWrapper() {
          return this._drawWrapper
        }
        _setDrawWrapper(rr) {
          this._drawWrapper = rr
        }
        constructor(Lr, tr, sr) {
          let kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          this.customShaderNameResolve = (0, pr.j)(this, Mr), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, pr.j)(this, hr, void 0), this.uniqueId = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, void 0)), this._loadedUniqueId = (0, pr.j)(this, Qr), this.name = (0, pr.j)(this, Vr, void 0), this.metadata = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, null)), this._internalMetadata = (0, pr.j)(this, rL), this.reservedDataStore = null, this.checkReadyOnEveryCall = (0, pr.j)(this, LL, !1), this.checkReadyOnlyOnce = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, !1)), this.state = ((0, pr.j)(this, sL), (0, pr.j)(this, KL, "")), this._alpha = ((0, pr.j)(this, CL), (0, pr.j)(this, bL, 1)), this.inspectableCustomProperties = (0, pr.j)(this, kL), this._backFaceCulling = (0, pr.j)(this, SL, !0), this._textureRepetitionMode = ((0, pr.j)(this, RL), (0, pr.j)(this, NL, 0)), this.textureRepetitionHexTilingParams = ((0, pr.j)(this, yL), (0, pr.j)(this, qL, [1, .6, 7, .5])), this._cullBackFaces = ((0, pr.j)(this, BL), (0, pr.j)(this, aL, !0)), this._blockDirtyMechanism = ((0, pr.j)(this, eL), !1), this.sideOrientation = (0, pr.j)(this, ZL, null), this.onCompiled = ((0, pr.j)(this, vL), null), this.onError = null, this.getRenderTargetTextures = null, this.doNotSerialize = !1, this._storeEffectOnSubMeshes = !1, this.animations = null, this.pM = new Cr.c, this._onDisposeObserver = null, this._onUnBindObservable = null, this._onBindObserver = null, this._alphaMode = (0, pr.j)(this, wL, [2]), this._needDepthPrePass = ((0, pr.j)(this, xL), (0, pr.j)(this, jL, !1)), this.disableDepthWrite = ((0, pr.j)(this, gL), (0, pr.j)(this, cL, !1)), this.disableColorWrite = ((0, pr.j)(this, lL), (0, pr.j)(this, fL, !1)), this.forceDepthWrite = ((0, pr.j)(this, uL), (0, pr.j)(this, HL, !1)), this.depthFunction = ((0, pr.j)(this, EL), (0, pr.j)(this, YL, 0)), this.separateCullingPass = ((0, pr.j)(this, FL), (0, pr.j)(this, iL, !1)), this._fogEnabled = ((0, pr.j)(this, nL), (0, pr.j)(this, DL, !0)), this.pointSize = ((0, pr.j)(this, TL), (0, pr.j)(this, JL, 1)), this.zOffset = ((0, pr.j)(this, WL), (0, pr.j)(this, PL, 0)), this.zOffsetUnits = ((0, pr.j)(this, oL), (0, pr.j)(this, OL, 0)), this.clipPlane = (0, pr.j)(this, AL), this.stencil = new Br, this._isVertexOutputInvariant = (0, pr.j)(this, dL, rr.ForceVertexOutputInvariant), this._materialContext = (0, pr.j)(this, IL), this._useUBO = !1, this._fillMode = rr.TriangleFillMode, this._cachedDepthWriteState = !1, this._cachedColorWriteState = !1, this._cachedDepthFunctionState = 0, this._indexInSceneMaterialArray = -1, this.meshMap = null, this._parentContainer = null, this._uniformBufferLayoutBuilt = !1, this._eventInfo = {}, this._callbackPluginEventGeneric = () => {}, this._callbackPluginEventIsReadyForSubMesh = () => {}, this._callbackPluginEventPrepareDefines = () => {}, this._callbackPluginEventPrepareDefinesBeforeAttributes = () => {}, this._callbackPluginEventHardBindForSubMesh = () => {}, this._callbackPluginEventBindForSubMesh = () => {}, this._callbackPluginEventHasRenderTargetTextures = () => {}, this._callbackPluginEventFillRenderTargetTextures = () => {}, this._transparencyMode = null, this.name = Lr;
          const Rr = tr || br.c.LastCreatedScene;
          Rr && (this._scene = Rr, this._dirtyCallbacks = {}, this._forceGLSL = kr, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this), this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this), this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this), this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this), this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this), this.id = Lr || Kr.j.RandomId(), this.uniqueId = this._scene.getUniqueId(), this._materialContext = this._scene.zB().createMaterialContext(), this._drawWrapper = new yr.c(this._scene.zB(), !1), this._drawWrapper.materialContext = this._materialContext, this._uniformBuffer = new Sr.e(this._scene.zB(), void 0, void 0, Lr), this._useUBO = this.rM().zB().supportsUniformBuffers, this._createUniformBuffer(), sr || this._scene.addMaterial(this), this._scene.useMaterialMeshMap && (this.meshMap = {}), rr.OnEventObservable.notifyObservers(this, 1))
        }
        _createUniformBuffer() {
          const rr = this.rM().zB();
          this._uniformBuffer?.dispose(), rr.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new Sr.e(rr, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new Sr.e(this._scene.zB(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt = !1
        }
        toString(rr) {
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
        isReady(rr, Lr) {
          return !0
        }
        isReadyForSubMesh(rr, Lr, tr) {
          const pr = Lr.materialDefines;
          return !!pr && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = pr, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        rM() {
          return this._scene
        }
        _getEffectiveOrientation(rr) {
          return null !== this.sideOrientation ? this.sideOrientation : rr.sideOrientation
        }
        get transparencyMode() {
          return this._transparencyMode
        }
        set transparencyMode(rr) {
          this._transparencyMode = rr
        }
        get _hasTransparencyMode() {
          return null != this._transparencyMode
        }
        get _transparencyModeIsBlend() {
          return this._transparencyMode === rr.MATERIAL_ALPHABLEND || this._transparencyMode === rr.MATERIAL_ALPHATESTANDBLEND
        }
        get _transparencyModeIsTest() {
          return this._transparencyMode === rr.MATERIAL_ALPHATEST || this._transparencyMode === rr.MATERIAL_ALPHATESTANDBLEND
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === rr.MATERIAL_OPAQUE || this._transparencyMode === rr.MATERIAL_ALPHATEST
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
        }
        needAlphaBlendingForMesh(rr) {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : rr.visibility < 1 || !this._disableAlphaBlending && (rr.hasVertexAlpha || this.needAlphaBlending())
        }
        needAlphaTesting() {
          return !!this._hasTransparencyMode && this._transparencyModeIsTest
        }
        needAlphaTestingForMesh(rr) {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(rr) && this.needAlphaTesting()
        }
        getAlphaTestTexture() {
          return null
        }
        markDirty() {
          let Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const tr = this.rM().meshes;
          for (const rr of tr)
            if (rr.hY)
              for (const tr of rr.hY)
                if (tr.Ka() === this)
                  for (const rr of tr._drawWrappers) rr && this._materialContext === rr.materialContext && (rr._wasPreviouslyReady = !1, rr._wasPreviouslyUsingInstances = null, rr._forceRebindOnNextCall = Lr);
          Lr && this.Zsr(rr.AllDirtyFlag)
        }
        _preBind(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const pr = this._scene.zB(),
            sr = (null == tr ? this.sideOrientation : tr) === rr.ClockWiseSideOrientation,
            Kr = Lr || this._getDrawWrapper();
          return (0, er.e)(Kr) && Kr.materialContext && (Kr.materialContext.useVertexPulling = this.useVertexPulling), pr.enableEffect(Kr), pr.setState(this.backFaceCulling, this.zOffset, !1, sr, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits), sr
        }
        bind(rr, Lr) {}
        buildUniformLayout() {
          const rr = this._uniformBuffer;
          this._eventInfo.ubo = rr, this._callbackPluginEventGeneric(8, this._eventInfo), rr.create(), this._uniformBufferLayoutBuilt = !0
        }
        bindForSubMesh(rr, Lr, tr) {
          const pr = tr._drawWrapper;
          this._eventInfo.subMesh = tr, this._callbackPluginEventBindForSubMesh(this._eventInfo), pr._forceRebindOnNextCall = !1
        }
        bindOnlyWorldMatrix(rr) {}
        bindView(rr) {
          this._useUBO ? this._needToBindSceneUbo = !0 : rr.setMatrix("view", this.rM().getViewMatrix())
        }
        bindViewProjection(rr) {
          this._useUBO ? this._needToBindSceneUbo = !0 : (rr.setMatrix("viewProjection", this.rM().getTransformMatrix()), rr.setMatrix("projection", this.rM().getProjectionMatrix()), rr.setMatrix("inverseProjection", this.rM().getInverseProjectionMatrix()))
        }
        bindEyePosition(rr, Lr) {
          this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(rr, Lr)
        }
        _afterBind(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Lr && (this._needToBindSceneUbo = !1, (0, ar.v)(Lr, this.rM().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = rr ? rr.visibility : 1, this._onBindObservable && rr && this._onBindObservable.notifyObservers(rr), this.disableDepthWrite) {
            const rr = this._scene.zB();
            this._cachedDepthWriteState = rr.getDepthWrite(), rr.setDepthWrite(!1)
          }
          if (this.disableColorWrite) {
            const rr = this._scene.zB();
            this._cachedColorWriteState = rr.getColorWrite(), rr.setColorWrite(!1)
          }
          if (0 !== this.depthFunction) {
            const rr = this._scene.zB();
            this._cachedDepthFunctionState = rr.getDepthFunction() || 0, rr.setDepthFunction(this.depthFunction)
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
        hasTexture(rr) {
          return this._eventInfo.hasTexture = !1, this._eventInfo.texture = rr, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
        }
        clone(rr) {
          return null
        }
        _clonePlugins(Lr, tr) {
          const pr = {};
          if (this._serializePlugins(pr), rr._ParsePlugins(pr, Lr, this._scene, tr), this.pluginManager)
            for (const rr of this.pluginManager._plugins) {
              const tr = Lr.pluginManager.getPlugin(rr.name);
              tr && rr.copyTo(tr)
            }
        }
        getBindedMeshes() {
          if (this.meshMap) {
            const rr = [];
            for (const Lr in this.meshMap) {
              const tr = this.meshMap[Lr];
              tr && rr.push(tr)
            }
            return rr
          }
          return this._scene.meshes.filter((rr => rr.material === this))
        }
        forceCompilation(rr, Lr, tr, pr) {
          const sr = {
              clipPlane: !1,
              useInstances: !1,
              ...tr
            },
            Kr = this.rM(),
            Cr = this.allowShaderHotSwapping;
          this.allowShaderHotSwapping = !1;
          const br = () => {
            if (!this._scene || !this._scene.zB()) return;
            const tr = Kr.clipPlane;
            if (sr.clipPlane && (Kr.clipPlane = new Nr.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
              let tr = !0,
                Kr = null;
              if (rr.hY) {
                const Lr = new kr.e(0, 0, 0, 0, 0, rr, void 0, !1, !1);
                Lr.materialDefines && (Lr.materialDefines._renderId = -1), this.isReadyForSubMesh(rr, Lr, sr.useInstances) || (Lr.effect && Lr.effect.getCompilationError() && Lr.effect.allFallbacksProcessed() ? Kr = Lr.effect.getCompilationError() : (tr = !1, setTimeout(br, 16)))
              }
              tr && (this.allowShaderHotSwapping = Cr, Kr && pr && pr(Kr), Lr && Lr(this))
            } else this.isReady() ? (this.allowShaderHotSwapping = Cr, Lr && Lr(this)) : setTimeout(br, 16);
            sr.clipPlane && (Kr.clipPlane = tr)
          };
          br()
        }
        async forceCompilationAsync(rr, Lr) {
          return await new Promise(((tr, pr) => {
            this.forceCompilation(rr, (() => {
              tr()
            }), Lr, (rr => {
              pr(rr)
            }))
          }))
        }
        Zsr(Lr) {
          this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (rr._DirtyCallbackArray.length = 0, Lr & rr.ImageProcessingDirtyFlag && rr._DirtyCallbackArray.push(rr._ImageProcessingDirtyCallBack), Lr & rr.TextureDirtyFlag && rr._DirtyCallbackArray.push(rr._TextureDirtyCallBack), Lr & rr.LightDirtyFlag && rr._DirtyCallbackArray.push(rr._LightsDirtyCallBack), Lr & rr.FresnelDirtyFlag && rr._DirtyCallbackArray.push(rr._FresnelDirtyCallBack), Lr & rr.AttributesDirtyFlag && rr._DirtyCallbackArray.push(rr._AttributeDirtyCallBack), Lr & rr.MiscDirtyFlag && rr._DirtyCallbackArray.push(rr._MiscDirtyCallBack), Lr & rr.PrePassDirtyFlag && rr._DirtyCallbackArray.push(rr._PrePassDirtyCallBack), rr._DirtyCallbackArray.length && this._markAllSubMeshesAsDirty(rr._RunDirtyCallBacks), this.rM().resetCachedMaterial())
        }
        resetDrawCache() {
          const rr = this.rM().meshes;
          for (const Lr of rr)
            if (Lr.hY)
              for (const rr of Lr.hY) rr.Ka() === this && rr.resetDrawCache()
        }
        _markAllSubMeshesAsDirty(rr) {
          const Lr = this.rM();
          if (Lr.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const tr = Lr.meshes;
          for (const pr of tr)
            if (pr.hY)
              for (const tr of pr.hY) {
                if ((tr.Ka() || (Lr._hasDefaultMaterial ? Lr.defaultMaterial : null)) === this)
                  for (const Lr of tr._drawWrappers) Lr && Lr.defines && Lr.defines.markAllAsDirty && this._materialContext === Lr.materialContext && rr(Lr.defines)
              }
        }
        _markScenePrePassDirty() {
          if (this.rM().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
          const rr = this.rM().enablePrePassRenderer();
          rr && rr.Zsr()
        }
        _markAllSubMeshesAsAllDirty() {
          this._markAllSubMeshesAsDirty(rr._AllDirtyCallBack)
        }
        _markAllSubMeshesAsImageProcessingDirty() {
          this._markAllSubMeshesAsDirty(rr._ImageProcessingDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._markAllSubMeshesAsDirty(rr._TextureDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelDirty() {
          this._markAllSubMeshesAsDirty(rr._FresnelDirtyCallBack)
        }
        _markAllSubMeshesAsFresnelAndMiscDirty() {
          this._markAllSubMeshesAsDirty(rr._FresnelAndMiscDirtyCallBack)
        }
        _markAllSubMeshesAsLightsDirty() {
          this._markAllSubMeshesAsDirty(rr._LightsDirtyCallBack)
        }
        _markAllSubMeshesAsAttributesDirty() {
          this._markAllSubMeshesAsDirty(rr._AttributeDirtyCallBack)
        }
        _markAllSubMeshesAsMiscDirty() {
          this._markAllSubMeshesAsDirty(rr._MiscDirtyCallBack)
        }
        _markAllSubMeshesAsPrePassDirty() {
          this._markAllSubMeshesAsDirty(rr._PrePassDirtyCallBack)
        }
        _markAllSubMeshesAsTexturesAndMiscDirty() {
          this._markAllSubMeshesAsDirty(rr._TextureAndMiscDirtyCallBack)
        }
        _checkScenePerformancePriority() {
          if (0 !== this._scene.performancePriority) {
            this.checkReadyOnlyOnce = !0;
            const rr = this._scene.onScenePerformancePriorityChangedObservable.addOnce((() => {
              this.checkReadyOnlyOnce = !1
            }));
            this.pM.add((() => {
              this._scene.onScenePerformancePriorityChangedObservable.remove(rr)
            }))
          }
        }
        setPrePassRenderer(rr) {
          return !1
        }
        dispose(rr, Lr, tr) {
          const pr = this.rM();
          if (pr.stopAnimation(this), pr.freeProcessedMaterials(), pr.removeMaterial(this), this._eventInfo.forceDisposeTextures = Lr, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
            const rr = this._parentContainer.materials.indexOf(this);
            rr > -1 && this._parentContainer.materials.splice(rr, 1), this._parentContainer = null
          }
          if (!0 !== tr)
            if (this.meshMap)
              for (const sr in this.meshMap) {
                const rr = this.meshMap[sr];
                this._disposeMeshResources(rr)
              } else {
                const rr = pr.meshes;
                for (const Lr of rr) this._disposeMeshResources(Lr)
              }
          this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.pM.notifyObservers(this), this.pM.clear(), this._onBindObservable && this._onBindObservable.clear(), this._onUnBindObservable && this._onUnBindObservable.clear(), this._onEffectCreatedObservable && this._onEffectCreatedObservable.clear(), this._eventInfo && (this._eventInfo = {})
        }
        _disposeMeshResources(rr) {
          if (!rr) return;
          const Lr = rr.geometry,
            tr = rr._internalAbstractMeshDataInfo._materialForRenderPass;
          if (this._storeEffectOnSubMeshes) {
            if (rr.hY && tr)
              for (const pr of rr.hY) {
                const rr = pr._drawWrappers;
                for (let sr = 0; sr < rr.length; sr++) {
                  const Kr = rr[sr]?.effect;
                  if (!Kr) continue;
                  tr[sr] === this && (Lr?._releaseVertexArrayObject(Kr), pr._removeDrawWrapper(sr, !0, !0))
                }
              }
          } else Lr?._releaseVertexArrayObject(this._drawWrapper.effect);
          rr.material !== this || rr.fSr || (rr.material = null)
        }
        serialize() {
          const rr = qr.e.Serialize(this);
          return rr.stencil = this.stencil.serialize(), rr.uniqueId = this.uniqueId, this._serializePlugins(rr), rr
        }
        _serializePlugins(rr) {
          if (rr.plugins = {}, this.pluginManager)
            for (const Lr of this.pluginManager._plugins) Lr.doNotSerialize || (rr.plugins[Lr.getClassName()] = Lr.serialize())
        }
        static ParseAlphaMode(rr, Lr) {
          void 0 !== rr._alphaMode ? Lr._alphaMode = Array.isArray(rr._alphaMode) ? [...rr._alphaMode] : [rr._alphaMode] : void 0 !== rr.alphaMode ? Lr._alphaMode = Array.isArray(rr.alphaMode) ? [...rr.alphaMode] : [rr.alphaMode] : Lr._alphaMode = [2]
        }
        static Parse(Lr, tr, pr) {
          if (Lr.customType) {
            if ("BABYLON.PBRMaterial" === Lr.customType && Lr.overloadedAlbedo && (Lr.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return Rr.b.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library."), null
          } else Lr.customType = "BABYLON.StandardMaterial";
          const sr = Kr.j.Instantiate(Lr.customType).Parse(Lr, tr, pr);
          return sr._loadedUniqueId = Lr.uniqueId, rr.ParseAlphaMode(Lr, sr), sr
        }
        static _ParsePlugins(rr, Lr, tr, pr) {
          if (rr.plugins)
            for (const sr in rr.plugins) {
              const Cr = rr.plugins[sr];
              let br = Lr.pluginManager?.getPlugin(Cr.name);
              if (!br) {
                const rr = Kr.j.Instantiate("BABYLON." + sr);
                rr && (br = new rr(Lr))
              }
              br?.parse(Cr, tr, pr)
            }
        }
      }, (() => {
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Zr = [(0, sr.T)()], vr = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)("alpha")], cr = [(0, sr.T)("backFaceCulling")], lr = [(0, sr.T)("textureRepetitionMode")], fr = [(0, sr.T)("textureRepetitionHexTilingParams")], ur = [(0, sr.T)("cullBackFaces")], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], Fr = [(0, sr.T)()], ir = [(0, sr.T)()], nr = [(0, sr.T)()], Dr = [(0, sr.T)()], Tr = [(0, sr.T)()], Jr = [(0, sr.T)("fogEnabled")], Wr = [(0, sr.T)()], Pr = [(0, sr.T)()], or = [(0, sr.T)()], Or = [(0, sr.T)()], Ar = [(0, sr.T)()], dr = [(0, sr.T)()], Ir = [(0, sr.T)()], Xr = [(0, sr.T)()], (0, pr.h)(rr, null, Or, {
          kind: "getter",
          name: "pointsCloud",
          static: !1,
          private: !1,
          access: {
            has: rr => "pointsCloud" in rr,
            get: rr => rr.pointsCloud
          },
          metadata: Kr
        }, null, Mr), (0, pr.h)(rr, null, Ar, {
          kind: "getter",
          name: "fillMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "fillMode" in rr,
            get: rr => rr.fillMode
          },
          metadata: Kr
        }, null, Mr), (0, pr.h)(rr, null, dr, {
          kind: "getter",
          name: "useLogarithmicDepth",
          static: !1,
          private: !1,
          access: {
            has: rr => "useLogarithmicDepth" in rr,
            get: rr => rr.useLogarithmicDepth
          },
          metadata: Kr
        }, null, Mr), (0, pr.h)(rr, null, Xr, {
          kind: "getter",
          name: "transparencyMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "transparencyMode" in rr,
            get: rr => rr.transparencyMode
          },
          metadata: Kr
        }, null, Mr), (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: rr => "id" in rr,
            get: rr => rr.id,
            set: (rr, Lr) => {
              rr.id = Lr
            }
          },
          metadata: Kr
        }, hr, mr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "uniqueId",
          static: !1,
          private: !1,
          access: {
            has: rr => "uniqueId" in rr,
            get: rr => rr.uniqueId,
            set: (rr, Lr) => {
              rr.uniqueId = Lr
            }
          },
          metadata: Kr
        }, Gr, Qr), (0, pr.h)(null, null, Zr, {
          kind: "field",
          name: "name",
          static: !1,
          private: !1,
          access: {
            has: rr => "name" in rr,
            get: rr => rr.name,
            set: (rr, Lr) => {
              rr.name = Lr
            }
          },
          metadata: Kr
        }, Vr, zr), (0, pr.h)(null, null, vr, {
          kind: "field",
          name: "metadata",
          static: !1,
          private: !1,
          access: {
            has: rr => "metadata" in rr,
            get: rr => rr.metadata,
            set: (rr, Lr) => {
              rr.metadata = Lr
            }
          },
          metadata: Kr
        }, Ur, rL), (0, pr.h)(null, null, wr, {
          kind: "field",
          name: "checkReadyOnEveryCall",
          static: !1,
          private: !1,
          access: {
            has: rr => "checkReadyOnEveryCall" in rr,
            get: rr => rr.checkReadyOnEveryCall,
            set: (rr, Lr) => {
              rr.checkReadyOnEveryCall = Lr
            }
          },
          metadata: Kr
        }, LL, tL), (0, pr.h)(null, null, xr, {
          kind: "field",
          name: "checkReadyOnlyOnce",
          static: !1,
          private: !1,
          access: {
            has: rr => "checkReadyOnlyOnce" in rr,
            get: rr => rr.checkReadyOnlyOnce,
            set: (rr, Lr) => {
              rr.checkReadyOnlyOnce = Lr
            }
          },
          metadata: Kr
        }, pL, sL), (0, pr.h)(null, null, jr, {
          kind: "field",
          name: "state",
          static: !1,
          private: !1,
          access: {
            has: rr => "state" in rr,
            get: rr => rr.state,
            set: (rr, Lr) => {
              rr.state = Lr
            }
          },
          metadata: Kr
        }, KL, CL), (0, pr.h)(null, null, gr, {
          kind: "field",
          name: "_alpha",
          static: !1,
          private: !1,
          access: {
            has: rr => "_alpha" in rr,
            get: rr => rr._alpha,
            set: (rr, Lr) => {
              rr._alpha = Lr
            }
          },
          metadata: Kr
        }, bL, kL), (0, pr.h)(null, null, cr, {
          kind: "field",
          name: "_backFaceCulling",
          static: !1,
          private: !1,
          access: {
            has: rr => "_backFaceCulling" in rr,
            get: rr => rr._backFaceCulling,
            set: (rr, Lr) => {
              rr._backFaceCulling = Lr
            }
          },
          metadata: Kr
        }, SL, RL), (0, pr.h)(null, null, lr, {
          kind: "field",
          name: "_textureRepetitionMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "_textureRepetitionMode" in rr,
            get: rr => rr._textureRepetitionMode,
            set: (rr, Lr) => {
              rr._textureRepetitionMode = Lr
            }
          },
          metadata: Kr
        }, NL, yL), (0, pr.h)(null, null, fr, {
          kind: "field",
          name: "textureRepetitionHexTilingParams",
          static: !1,
          private: !1,
          access: {
            has: rr => "textureRepetitionHexTilingParams" in rr,
            get: rr => rr.textureRepetitionHexTilingParams,
            set: (rr, Lr) => {
              rr.textureRepetitionHexTilingParams = Lr
            }
          },
          metadata: Kr
        }, qL, BL), (0, pr.h)(null, null, ur, {
          kind: "field",
          name: "_cullBackFaces",
          static: !1,
          private: !1,
          access: {
            has: rr => "_cullBackFaces" in rr,
            get: rr => rr._cullBackFaces,
            set: (rr, Lr) => {
              rr._cullBackFaces = Lr
            }
          },
          metadata: Kr
        }, aL, eL), (0, pr.h)(null, null, Hr, {
          kind: "field",
          name: "sideOrientation",
          static: !1,
          private: !1,
          access: {
            has: rr => "sideOrientation" in rr,
            get: rr => rr.sideOrientation,
            set: (rr, Lr) => {
              rr.sideOrientation = Lr
            }
          },
          metadata: Kr
        }, ZL, vL), (0, pr.h)(null, null, Er, {
          kind: "field",
          name: "_alphaMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "_alphaMode" in rr,
            get: rr => rr._alphaMode,
            set: (rr, Lr) => {
              rr._alphaMode = Lr
            }
          },
          metadata: Kr
        }, wL, xL), (0, pr.h)(null, null, Yr, {
          kind: "field",
          name: "_needDepthPrePass",
          static: !1,
          private: !1,
          access: {
            has: rr => "_needDepthPrePass" in rr,
            get: rr => rr._needDepthPrePass,
            set: (rr, Lr) => {
              rr._needDepthPrePass = Lr
            }
          },
          metadata: Kr
        }, jL, gL), (0, pr.h)(null, null, Fr, {
          kind: "field",
          name: "disableDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: rr => "disableDepthWrite" in rr,
            get: rr => rr.disableDepthWrite,
            set: (rr, Lr) => {
              rr.disableDepthWrite = Lr
            }
          },
          metadata: Kr
        }, cL, lL), (0, pr.h)(null, null, ir, {
          kind: "field",
          name: "disableColorWrite",
          static: !1,
          private: !1,
          access: {
            has: rr => "disableColorWrite" in rr,
            get: rr => rr.disableColorWrite,
            set: (rr, Lr) => {
              rr.disableColorWrite = Lr
            }
          },
          metadata: Kr
        }, fL, uL), (0, pr.h)(null, null, nr, {
          kind: "field",
          name: "forceDepthWrite",
          static: !1,
          private: !1,
          access: {
            has: rr => "forceDepthWrite" in rr,
            get: rr => rr.forceDepthWrite,
            set: (rr, Lr) => {
              rr.forceDepthWrite = Lr
            }
          },
          metadata: Kr
        }, HL, EL), (0, pr.h)(null, null, Dr, {
          kind: "field",
          name: "depthFunction",
          static: !1,
          private: !1,
          access: {
            has: rr => "depthFunction" in rr,
            get: rr => rr.depthFunction,
            set: (rr, Lr) => {
              rr.depthFunction = Lr
            }
          },
          metadata: Kr
        }, YL, FL), (0, pr.h)(null, null, Tr, {
          kind: "field",
          name: "separateCullingPass",
          static: !1,
          private: !1,
          access: {
            has: rr => "separateCullingPass" in rr,
            get: rr => rr.separateCullingPass,
            set: (rr, Lr) => {
              rr.separateCullingPass = Lr
            }
          },
          metadata: Kr
        }, iL, nL), (0, pr.h)(null, null, Jr, {
          kind: "field",
          name: "_fogEnabled",
          static: !1,
          private: !1,
          access: {
            has: rr => "_fogEnabled" in rr,
            get: rr => rr._fogEnabled,
            set: (rr, Lr) => {
              rr._fogEnabled = Lr
            }
          },
          metadata: Kr
        }, DL, TL), (0, pr.h)(null, null, Wr, {
          kind: "field",
          name: "pointSize",
          static: !1,
          private: !1,
          access: {
            has: rr => "pointSize" in rr,
            get: rr => rr.pointSize,
            set: (rr, Lr) => {
              rr.pointSize = Lr
            }
          },
          metadata: Kr
        }, JL, WL), (0, pr.h)(null, null, Pr, {
          kind: "field",
          name: "zOffset",
          static: !1,
          private: !1,
          access: {
            has: rr => "zOffset" in rr,
            get: rr => rr.zOffset,
            set: (rr, Lr) => {
              rr.zOffset = Lr
            }
          },
          metadata: Kr
        }, PL, oL), (0, pr.h)(null, null, or, {
          kind: "field",
          name: "zOffsetUnits",
          static: !1,
          private: !1,
          access: {
            has: rr => "zOffsetUnits" in rr,
            get: rr => rr.zOffsetUnits,
            set: (rr, Lr) => {
              rr.zOffsetUnits = Lr
            }
          },
          metadata: Kr
        }, OL, AL), (0, pr.h)(null, null, Ir, {
          kind: "field",
          name: "_isVertexOutputInvariant",
          static: !1,
          private: !1,
          access: {
            has: rr => "_isVertexOutputInvariant" in rr,
            get: rr => rr._isVertexOutputInvariant,
            set: (rr, Lr) => {
              rr._isVertexOutputInvariant = Lr
            }
          },
          metadata: Kr
        }, dL, IL), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr.TriangleFillMode = 0, rr.WireFrameFillMode = 1, rr.PointFillMode = 2, rr.PointListDrawMode = 3, rr.LineListDrawMode = 4, rr.LineLoopDrawMode = 5, rr.LineStripDrawMode = 6, rr.TriangleStripDrawMode = 7, rr.TriangleFanDrawMode = 8, rr.ClockWiseSideOrientation = 0, rr.CounterClockWiseSideOrientation = 1, rr.ImageProcessingDirtyFlag = 64, rr.TextureDirtyFlag = 1, rr.LightDirtyFlag = 2, rr.FresnelDirtyFlag = 4, rr.AttributesDirtyFlag = 8, rr.MiscDirtyFlag = 16, rr.PrePassDirtyFlag = 32, rr.AllDirtyFlag = 127, rr.MATERIAL_OPAQUE = 0, rr.MATERIAL_ALPHATEST = 1, rr.MATERIAL_ALPHABLEND = 2, rr.MATERIAL_ALPHATESTANDBLEND = 3, rr.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, rr.MATERIAL_NORMALBLENDMETHOD_RNM = 1, rr.LIGHTFALLOFF_PHYSICAL = 0, rr.LIGHTFALLOFF_GLTF = 1, rr.LIGHTFALLOFF_STANDARD = 2, rr.OnEventObservable = new Cr.c, rr.ForceVertexOutputInvariant = !1, rr._AllDirtyCallBack = rr => rr.markAllAsDirty(), rr._ImageProcessingDirtyCallBack = rr => rr.markAsImageProcessingDirty(), rr._TextureDirtyCallBack = rr => rr.markAsTexturesDirty(), rr._FresnelDirtyCallBack = rr => rr.markAsFresnelDirty(), rr._MiscDirtyCallBack = rr => rr.markAsMiscDirty(), rr._PrePassDirtyCallBack = rr => rr.markAsPrePassDirty(), rr._LightsDirtyCallBack = rr => rr.markAsLightDirty(), rr._AttributeDirtyCallBack = rr => rr.markAsAttributesDirty(), rr._FresnelAndMiscDirtyCallBack = Lr => {
        rr._FresnelDirtyCallBack(Lr), rr._MiscDirtyCallBack(Lr)
      }, rr._TextureAndMiscDirtyCallBack = Lr => {
        rr._TextureDirtyCallBack(Lr), rr._MiscDirtyCallBack(Lr)
      }, rr._DirtyCallbackArray = [], rr._RunDirtyCallBacks = Lr => {
        for (const tr of rr._DirtyCallbackArray) tr(Lr)
      }, rr
    })();
    Object.getOwnPropertyDescriptor(vr.prototype, "pluginManager") || Object.defineProperty(vr.prototype, "pluginManager", (0, Zr.e)("Material", "pluginManager"))
  },
  43126: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(42680);
    class sr {
      static get DiffuseTextureEnabled() {
        return this._DiffuseTextureEnabled
      }
      static set DiffuseTextureEnabled(rr) {
        this._DiffuseTextureEnabled !== rr && (this._DiffuseTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseWeightTextureEnabled() {
        return this._BaseWeightTextureEnabled
      }
      static set BaseWeightTextureEnabled(rr) {
        this._BaseWeightTextureEnabled !== rr && (this._BaseWeightTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get BaseDiffuseRoughnessTextureEnabled() {
        return this._BaseDiffuseRoughnessTextureEnabled
      }
      static set BaseDiffuseRoughnessTextureEnabled(rr) {
        this._BaseDiffuseRoughnessTextureEnabled !== rr && (this._BaseDiffuseRoughnessTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get DetailTextureEnabled() {
        return this._DetailTextureEnabled
      }
      static set DetailTextureEnabled(rr) {
        this._DetailTextureEnabled !== rr && (this._DetailTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get DecalMapEnabled() {
        return this._DecalMapEnabled
      }
      static set DecalMapEnabled(rr) {
        this._DecalMapEnabled !== rr && (this._DecalMapEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get AmbientTextureEnabled() {
        return this._AmbientTextureEnabled
      }
      static set AmbientTextureEnabled(rr) {
        this._AmbientTextureEnabled !== rr && (this._AmbientTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get OpacityTextureEnabled() {
        return this._OpacityTextureEnabled
      }
      static set OpacityTextureEnabled(rr) {
        this._OpacityTextureEnabled !== rr && (this._OpacityTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get ReflectionTextureEnabled() {
        return this._ReflectionTextureEnabled
      }
      static set ReflectionTextureEnabled(rr) {
        this._ReflectionTextureEnabled !== rr && (this._ReflectionTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get EmissiveTextureEnabled() {
        return this._EmissiveTextureEnabled
      }
      static set EmissiveTextureEnabled(rr) {
        this._EmissiveTextureEnabled !== rr && (this._EmissiveTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get SpecularTextureEnabled() {
        return this._SpecularTextureEnabled
      }
      static set SpecularTextureEnabled(rr) {
        this._SpecularTextureEnabled !== rr && (this._SpecularTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get BumpTextureEnabled() {
        return this._BumpTextureEnabled
      }
      static set BumpTextureEnabled(rr) {
        this._BumpTextureEnabled !== rr && (this._BumpTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get LightmapTextureEnabled() {
        return this._LightmapTextureEnabled
      }
      static set LightmapTextureEnabled(rr) {
        this._LightmapTextureEnabled !== rr && (this._LightmapTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionTextureEnabled() {
        return this._RefractionTextureEnabled
      }
      static set RefractionTextureEnabled(rr) {
        this._RefractionTextureEnabled !== rr && (this._RefractionTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get ColorGradingTextureEnabled() {
        return this._ColorGradingTextureEnabled
      }
      static set ColorGradingTextureEnabled(rr) {
        this._ColorGradingTextureEnabled !== rr && (this._ColorGradingTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get FresnelEnabled() {
        return this._FresnelEnabled
      }
      static set FresnelEnabled(rr) {
        this._FresnelEnabled !== rr && (this._FresnelEnabled = rr, pr.e.MarkAllMaterialsAsDirty(4))
      }
      static get ClearCoatTextureEnabled() {
        return this._ClearCoatTextureEnabled
      }
      static set ClearCoatTextureEnabled(rr) {
        this._ClearCoatTextureEnabled !== rr && (this._ClearCoatTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatBumpTextureEnabled() {
        return this._ClearCoatBumpTextureEnabled
      }
      static set ClearCoatBumpTextureEnabled(rr) {
        this._ClearCoatBumpTextureEnabled !== rr && (this._ClearCoatBumpTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get ClearCoatTintTextureEnabled() {
        return this._ClearCoatTintTextureEnabled
      }
      static set ClearCoatTintTextureEnabled(rr) {
        this._ClearCoatTintTextureEnabled !== rr && (this._ClearCoatTintTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get SheenTextureEnabled() {
        return this._SheenTextureEnabled
      }
      static set SheenTextureEnabled(rr) {
        this._SheenTextureEnabled !== rr && (this._SheenTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get AnisotropicTextureEnabled() {
        return this._AnisotropicTextureEnabled
      }
      static set AnisotropicTextureEnabled(rr) {
        this._AnisotropicTextureEnabled !== rr && (this._AnisotropicTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get ThicknessTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set ThicknessTextureEnabled(rr) {
        this._ThicknessTextureEnabled !== rr && (this._ThicknessTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get RefractionIntensityTextureEnabled() {
        return this._ThicknessTextureEnabled
      }
      static set RefractionIntensityTextureEnabled(rr) {
        this._RefractionIntensityTextureEnabled !== rr && (this._RefractionIntensityTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyIntensityTextureEnabled() {
        return this._TranslucencyIntensityTextureEnabled
      }
      static set TranslucencyIntensityTextureEnabled(rr) {
        this._TranslucencyIntensityTextureEnabled !== rr && (this._TranslucencyIntensityTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get TranslucencyColorTextureEnabled() {
        return this._TranslucencyColorTextureEnabled
      }
      static set TranslucencyColorTextureEnabled(rr) {
        this._TranslucencyColorTextureEnabled !== rr && (this._TranslucencyColorTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
      static get IridescenceTextureEnabled() {
        return this._IridescenceTextureEnabled
      }
      static set IridescenceTextureEnabled(rr) {
        this._IridescenceTextureEnabled !== rr && (this._IridescenceTextureEnabled = rr, pr.e.MarkAllMaterialsAsDirty(1))
      }
    }
    sr._DiffuseTextureEnabled = !0, sr._BaseWeightTextureEnabled = !0, sr._BaseDiffuseRoughnessTextureEnabled = !0, sr._DetailTextureEnabled = !0, sr._DecalMapEnabled = !0, sr._AmbientTextureEnabled = !0, sr._OpacityTextureEnabled = !0, sr._ReflectionTextureEnabled = !0, sr._EmissiveTextureEnabled = !0, sr._SpecularTextureEnabled = !0, sr._BumpTextureEnabled = !0, sr._LightmapTextureEnabled = !0, sr._RefractionTextureEnabled = !0, sr._ColorGradingTextureEnabled = !0, sr._FresnelEnabled = !0, sr._ClearCoatTextureEnabled = !0, sr._ClearCoatBumpTextureEnabled = !0, sr._ClearCoatTintTextureEnabled = !0, sr._SheenTextureEnabled = !0, sr._AnisotropicTextureEnabled = !0, sr._ThicknessTextureEnabled = !0, sr._RefractionIntensityTextureEnabled = !0, sr._TranslucencyIntensityTextureEnabled = !0, sr._TranslucencyColorTextureEnabled = !0, sr._IridescenceTextureEnabled = !0
  },
  43108: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => wr,
      D: () => Yr,
      F: () => jr,
      I: () => Hr,
      J: () => Er,
      M: () => qr,
      P: () => yr,
      T: () => Ar,
      U: () => Jr,
      Y: () => Dr,
      Z: () => nr,
      ab: () => Fr,
      c: () => ir,
      d: () => gr,
      db: () => dr,
      fb: () => Ir,
      g: () => Nr,
      i: () => Zr,
      ib: () => Xr,
      jb: () => Gr,
      kb: () => hr,
      m: () => vr,
      n: () => ur,
      ob: () => mr,
      p: () => kr,
      qb: () => Br,
      s: () => ar,
      v: () => er,
      z: () => xr
    });
    var pr = tr(41029),
      sr = tr(39303),
      Kr = tr(42961),
      Cr = tr(43117),
      br = tr(43126);

    function kr(rr, Lr, tr) {
      if (!rr || rr.LOGARITHMICDEPTH || rr.indexOf && rr.indexOf("LOGARITHMICDEPTH") >= 0) {
        const rr = tr.activeCamera;
        1 === rr.mode && pr.b.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Lr.setFloat("logarithmicDepthConstant", 2 / (Math.log(rr.maxZ + 1) / Math.LN2))
      }
    }
    const Sr = {
        r: 0,
        g: 0,
        b: 0
      },
      Rr = {
        NUM_MORPH_INFLUENCERS: 0,
        NORMAL: !1,
        TANGENT: !1,
        UV: !1,
        UV2: !1,
        COLOR: !1
      };

    function Nr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      tr && rr.fogEnabled && (!Lr || Lr.applyFog) && 0 !== rr.fogMode && (tr.setFloat4("vFogInfos", rr.fogMode, rr.fogStart, rr.fogEnd, rr.fogDensity), pr ? (rr.fogColor.toLinearSpaceToRef(Sr, rr.zB().useExactSrgbConversions), tr.setColor3("vFogColor", Sr)) : tr.setColor3("vFogColor", rr.fogColor))
    }

    function yr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
      const Nr = rr.numMaxInfluencers || rr.numInfluencers;
      return Nr <= 0 ? 0 : (Lr.push("#define MORPHTARGETS"), rr.hasPositions && Lr.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), rr.hasNormals && Lr.push("#define MORPHTARGETTEXTURE_HASNORMALS"), rr.hasTangents && Lr.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), rr.hasUVs && Lr.push("#define MORPHTARGETTEXTURE_HASUVS"), rr.hasUV2s && Lr.push("#define MORPHTARGETTEXTURE_HASUV2S"), rr.hasColors && Lr.push("#define MORPHTARGETTEXTURE_HASCOLORS"), rr.supportsPositions && sr && Lr.push("#define MORPHTARGETS_POSITION"), rr.supportsNormals && Kr && Lr.push("#define MORPHTARGETS_NORMAL"), rr.supportsTangents && Cr && Lr.push("#define MORPHTARGETS_TANGENT"), rr.supportsUVs && br && Lr.push("#define MORPHTARGETS_UV"), rr.supportsUV2s && kr && Lr.push("#define MORPHTARGETS_UV2"), rr.supportsColors && Sr && Lr.push("#define MORPHTARGETS_COLOR"), Lr.push("#define NUM_MORPH_INFLUENCERS " + Nr), rr.isUsingTextureForTargets && Lr.push("#define MORPHTARGETS_TEXTURE"), Rr.NUM_MORPH_INFLUENCERS = Nr, Rr.NORMAL = Kr, Rr.TANGENT = Cr, Rr.UV = br, Rr.UV2 = kr, Rr.COLOR = Sr, qr(tr, pr, Rr, sr), Nr)
    }

    function qr(rr, Lr, tr) {
      let Kr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Cr = tr.NUM_MORPH_INFLUENCERS;
      if (Cr > 0 && sr.c.LastCreatedEngine) {
        const br = sr.c.LastCreatedEngine.getCaps().maxVertexAttribs,
          kr = Lr.morphTargetManager;
        if (kr?.isUsingTextureForTargets) return;
        const Sr = kr && kr.supportsPositions && Kr,
          Rr = kr && kr.supportsNormals && tr.NORMAL,
          Nr = kr && kr.supportsTangents && tr.TANGENT,
          yr = kr && kr.supportsUVs && tr.UV1,
          qr = kr && kr.supportsUV2s && tr.UV2,
          Br = kr && kr.supportsColors && tr.VERTEXCOLOR;
        for (let tr = 0; tr < Cr; tr++) Sr && rr.push("position" + tr), Rr && rr.push("normal" + tr), Nr && rr.push("tangent" + tr), yr && rr.push("uv_" + tr), qr && rr.push("uv2_" + tr), Br && rr.push("color" + tr), rr.length > br && pr.b.Error("Cannot add more vertex attributes for mesh " + Lr.name)
      }
    }

    function Br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      rr.push("world0"), rr.push("world1"), rr.push("world2"), rr.push("world3"), Lr && (rr.push("previousWorld0"), rr.push("previousWorld1"), rr.push("previousWorld2"), rr.push("previousWorld3"))
    }

    function ar(rr, Lr) {
      const tr = rr.morphTargetManager;
      rr && tr && Lr.setFloatArray("morphTargetInfluences", tr.influences)
    }

    function er(rr, Lr) {
      Lr.bindToEffect(rr, "Scene")
    }

    function Zr(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Sr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Rr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
        Nr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
        yr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
      if (rr.texturesEnabled && sr && br.b.ReflectionTextureEnabled) {
        if (tr.Ctr("reflectionMatrix", sr.getReflectionTextureMatrix()), tr.updateFloat2("vReflectionInfos", sr.level * rr.iblIntensity, yr), kr && sr.boundingBoxSize) {
          const rr = sr;
          tr.updateVector3("vReflectionPosition", rr.boundingBoxPosition), tr.updateVector3("vReflectionSize", rr.boundingBoxSize)
        }
        if (Kr) {
          const rr = sr.getSize().width;
          tr.updateFloat2("vReflectionFilteringInfo", rr, Math.log2(rr))
        }
        if (Rr && !Lr.USEIRRADIANCEMAP) {
          const rr = sr.sphericalPolynomial;
          if (Lr.USESPHERICALFROMREFLECTIONMAP && rr)
            if (Lr.SPHERICAL_HARMONICS) {
              const Lr = rr.preScaledHarmonics;
              tr.updateVector3("vSphericalL00", Lr.l00), tr.updateVector3("vSphericalL1_1", Lr.l1_1), tr.updateVector3("vSphericalL10", Lr.l10), tr.updateVector3("vSphericalL11", Lr.l11), tr.updateVector3("vSphericalL2_2", Lr.l2_2), tr.updateVector3("vSphericalL2_1", Lr.l2_1), tr.updateVector3("vSphericalL20", Lr.l20), tr.updateVector3("vSphericalL21", Lr.l21), tr.updateVector3("vSphericalL22", Lr.l22)
            } else tr.updateFloat3("vSphericalX", rr.x.x, rr.x.y, rr.x.z), tr.updateFloat3("vSphericalY", rr.y.x, rr.y.y, rr.y.z), tr.updateFloat3("vSphericalZ", rr.z.x, rr.z.y, rr.z.z), tr.updateFloat3("vSphericalXX_ZZ", rr.xx.x - rr.zz.x, rr.xx.y - rr.zz.y, rr.xx.z - rr.zz.z), tr.updateFloat3("vSphericalYY_ZZ", rr.yy.x - rr.zz.x, rr.yy.y - rr.zz.y, rr.yy.z - rr.zz.z), tr.updateFloat3("vSphericalZZ", rr.zz.x, rr.zz.y, rr.zz.z), tr.updateFloat3("vSphericalXY", rr.xy.x, rr.xy.y, rr.xy.z), tr.updateFloat3("vSphericalYZ", rr.yz.x, rr.yz.y, rr.yz.z), tr.updateFloat3("vSphericalZX", rr.zx.x, rr.zx.y, rr.zx.z)
        } else Sr && Lr.USEIRRADIANCEMAP && Lr.USE_IRRADIANCE_DOMINANT_DIRECTION && sr.irradianceTexture && tr.updateVector3("vReflectionDominantDirection", sr.irradianceTexture._dominantDirection);
        Cr && tr.updateFloat3("vReflectionMicrosurfaceInfos", sr.getSize().width, sr.lodGenerationScale, sr.lodGenerationOffset)
      }
      Nr && tr.updateColor3("vReflectionColor", pr)
    }

    function vr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (pr && br.b.ReflectionTextureEnabled) {
        Lr.LODBASEDMICROSFURACE ? tr.setTexture("reflectionSampler", pr) : (tr.setTexture("reflectionSampler", pr._lodTextureMid || pr), tr.setTexture("reflectionSamplerLow", pr._lodTextureLow || pr), tr.setTexture("reflectionSamplerHigh", pr._lodTextureHigh || pr)), Lr.USEIRRADIANCEMAP && tr.setTexture("irradianceSampler", pr.irradianceTexture);
        const Kr = rr.iblCdfGenerator;
        sr && Kr && tr.setTexture("icdfSampler", Kr.getIcdfTexture())
      }
    }

    function wr(rr, Lr, tr) {
      Lr._needUVs = !0, Lr[tr] = !0, rr.optimizeUVAllocation && rr.getTextureMatrix().isIdentityAs3x2() ? (Lr[tr + "DIRECTUV"] = rr.coordinatesIndex + 1, Lr["MAINUV" + (rr.coordinatesIndex + 1)] = !0) : Lr[tr + "DIRECTUV"] = 0
    }

    function xr(rr, Lr, tr) {
      const pr = rr.getTextureMatrix();
      Lr.Ctr(tr + "Matrix", pr)
    }

    function jr(rr, Lr, tr) {
      tr.BAKED_VERTEX_ANIMATION_TEXTURE && tr.INSTANCES && rr.push("bakedVertexAnimationSettingsInstanced")
    }

    function gr(rr, Lr, tr) {
      var pr;
      if (Lr && rr && (rr.computeBonesUsingShaders && Lr._bonesComputationForcedToCPU && (rr.computeBonesUsingShaders = !1), rr.useBones && rr.computeBonesUsingShaders && rr.skeleton)) {
        const sr = rr.skeleton;
        if (sr.isUsingTextureForMatrices && Lr.getUniformIndex("boneTextureInfo") > -1) {
          const tr = sr.getTransformMatrixTexture(rr);
          Lr.setTexture("boneSampler", tr), Lr.setFloat2("boneTextureInfo", sr._textureWidth, sr._textureHeight)
        } else {
          const Kr = sr.getTransformMatrices(rr);
          Kr && (Lr.setMatrices("mBones", Kr), tr && rr.rM().prePassRenderer && rr.rM().prePassRenderer.getIndex(2) && (tr.previousBones[rr.uniqueId] || (tr.previousBones[rr.uniqueId] = Kr.slice()), Lr.setMatrices("mPreviousBones", tr.previousBones[rr.uniqueId]), pr = Kr, tr.previousBones[rr.uniqueId].set(pr)))
        }
      }
    }

    function cr(rr, Lr, tr, pr, sr) {
      let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      rr._bindLight(Lr, tr, pr, sr, Kr)
    }
    const lr = 4,
      fr = new WeakMap;

    function ur(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
      const Kr = Math.min(Lr.lightSources.length, sr);
      for (let Cr = 0; Cr < Kr; Cr++) {
        cr(Lr.lightSources[Cr], Cr, rr, tr, "boolean" === typeof pr ? pr : pr.SPECULARTERM, Lr.receiveShadows)
      }
    }

    function Hr(rr, Lr, tr, pr) {
      tr.NUM_BONE_INFLUENCERS > 0 && (pr.addCPUSkinningFallback(0, Lr), rr.push("matricesIndices"), rr.push("matricesWeights"), tr.NUM_BONE_INFLUENCERS > 4 && (rr.push("matricesIndicesExtra"), rr.push("matricesWeightsExtra")))
    }

    function Er(rr, Lr) {
      (Lr.INSTANCES || Lr.THIN_INSTANCES) && Br(rr, !!Lr.PREPASS_VELOCITY), Lr.INSTANCESCOLOR && rr.push("instanceColor")
    }

    function Yr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sr = 0;
      for (let Kr = 0; Kr < tr && rr["LIGHT" + Kr]; Kr++) Kr > 0 && (sr = pr + Kr, Lr.addFallback(sr, "LIGHT" + Kr)), rr.SHADOWS || (rr["SHADOW" + Kr] && Lr.addFallback(pr, "SHADOW" + Kr), rr["SHADOWPCF" + Kr] && Lr.addFallback(pr, "SHADOWPCF" + Kr), rr["SHADOWPCSS" + Kr] && Lr.addFallback(pr, "SHADOWPCSS" + Kr), rr["SHADOWPOISSON" + Kr] && Lr.addFallback(pr, "SHADOWPOISSON" + Kr), rr["SHADOWESM" + Kr] && Lr.addFallback(pr, "SHADOWESM" + Kr), rr["SHADOWCLOSEESM" + Kr] && Lr.addFallback(pr, "SHADOWCLOSEESM" + Kr));
      return sr
    }

    function Fr(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sr = arguments.length > 9 ? arguments[9] : void 0,
        Rr = arguments.length > 10 ? arguments[10] : void 0;
      if (Cr._areMiscDirty) {
        Cr.LOGARITHMICDEPTH = tr, Cr.POINTSIZE = pr, Cr.FOG = sr && function(rr, Lr) {
          return Lr.fogEnabled && rr.applyFog && 0 !== Lr.fogMode
        }(rr, Lr), Cr.NONUNIFORMSCALING = rr.nonUniformScaling, Cr.ALPHATEST = Kr, Cr.DECAL_AFTER_DETAIL = br, Cr.USE_VERTEX_PULLING = kr, Cr.RIGHT_HANDED = Lr.useRightHandedSystem;
        const Nr = kr ? Sr?.geometry?.getIndexBuffer() : null,
          yr = !!Sr && Sr.isUnIndexed;
        Cr.VERTEX_PULLING_USE_INDEX_BUFFER = !!Nr && !yr, Cr.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Nr || yr) && Nr.is32Bits, Cr.VERTEXOUTPUT_INVARIANT = !!Rr
      }
    }

    function ir(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!rr.lightsEnabled || pr) return !0;
      const sr = Lr.lightSources,
        Kr = Math.min(sr.length, tr);
      for (let Cr = 0; Cr < Kr; Cr++)
        if (!sr[Cr].areLightTexturesReady()) return !1;
      return !0
    }

    function nr(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
        Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!tr._areLightsDirty) return tr._needNormals;
      const br = Kr;
      Kr = function(rr, Lr) {
        const tr = rr.zB().getCaps().maxUniformBuffersPerShaderStage;
        if (null == tr) return Lr;
        const pr = Math.max(tr - lr, 1);
        return Math.min(Lr, pr)
      }(rr, Kr);
      let kr = 0;
      const Sr = {
        needNormals: tr._needNormals,
        needRebuild: !1,
        lightmapMode: !1,
        shadowEnabled: !1,
        specularEnabled: !1
      };
      if (rr.lightsEnabled && !Cr) {
        Lr.lightSources.length > Kr && Kr < br && function(rr, Lr, tr, sr) {
          let Kr = fr.get(rr);
          Kr || (Kr = new Set, fr.set(rr, Kr)), Kr.has(sr) || (Kr.add(sr), pr.b.Warn(`maxSimultaneousLights is ${Lr} but this engine supports at most ${tr} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${sr} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${sr+lr} uniform buffers, over the device limit of ${rr.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${tr}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${tr} or less to silence this warning.`))
        }(rr.zB(), br, Kr, Math.min(Lr.lightSources.length, br));
        for (const pr of Lr.lightSources)
          if (Tr(rr, Lr, pr, kr, tr, sr, Sr), kr++, kr === Kr) break
      }
      tr.SPECULARTERM = Sr.specularEnabled, tr.SHADOWS = Sr.shadowEnabled;
      const Rr = Math.max(Kr, tr.MAXLIGHTCOUNT || 0);
      for (let pr = kr; pr < Rr; pr++) void 0 !== tr["LIGHT" + pr] && (tr["LIGHT" + pr] = !1, tr["HEMILIGHT" + pr] = !1, tr["POINTLIGHT" + pr] = !1, tr["DIRLIGHT" + pr] = !1, tr["SPOTLIGHT" + pr] = !1, tr["AREALIGHT" + pr] = !1, tr["CLUSTLIGHT" + pr] = !1, tr["SHADOW" + pr] = !1, tr["SHADOWCSM" + pr] = !1, tr["SHADOWCSMDEBUG" + pr] = !1, tr["SHADOWCSMNUM_CASCADES" + pr] = !1, tr["SHADOWCSMUSESHADOWMAXZ" + pr] = !1, tr["SHADOWCSMNOBLEND" + pr] = !1, tr["SHADOWCSM_RIGHTHANDED" + pr] = !1, tr["SHADOWPCF" + pr] = !1, tr["SHADOWPCSS" + pr] = !1, tr["SHADOWPOISSON" + pr] = !1, tr["SHADOWESM" + pr] = !1, tr["SHADOWCLOSEESM" + pr] = !1, tr["SHADOWCUBE" + pr] = !1, tr["SHADOWLOWQUALITY" + pr] = !1, tr["SHADOWMEDIUMQUALITY" + pr] = !1);
      tr.LIGHTCOUNT = kr, tr.MAXLIGHTCOUNT = Kr;
      const Nr = rr.zB().getCaps();
      return void 0 === tr.SHADOWFLOAT && (Sr.needRebuild = !0), tr.SHADOWFLOAT = Sr.shadowEnabled && (Nr.textureFloatRender && Nr.textureFloatLinearFiltering || Nr.textureHalfFloatRender && Nr.textureHalfFloatLinearFiltering), tr.LIGHTMAPEXCLUDED = Sr.lightmapMode, Sr.needRebuild && tr.rebuild(), Sr.needNormals
    }

    function Dr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (Lr && br.b.ReflectionTextureEnabled) {
        if (!Lr.isReadyOrNotBlocking()) return !1;
        tr._needNormals = !0, tr.REFLECTION = !0, tr.GAMMAREFLECTION = Lr.gammaSpace, tr.RGBDREFLECTION = Lr.isRGBD, tr.LODINREFLECTIONALPHA = Lr.lodLevelInAlpha, tr.LINEARSPECULARREFLECTION = Lr.linearSpecularLOD, tr.USEIRRADIANCEMAP = !1, tr.LODBASEDMICROSFURACE = rr.zB().getCaps().textureLOD;
        const Cr = rr.zB();
        switch (pr && sr > 0 ? (tr.NUM_SAMPLES = "" + sr, Cr._features.needTypeSuffixInShaderConstants && (tr.NUM_SAMPLES = tr.NUM_SAMPLES + "u"), tr.REALTIME_FILTERING = !0, rr.iblCdfGenerator && (tr.IBL_CDF_FILTERING = !0)) : tr.REALTIME_FILTERING = !1, tr.INVERTCUBICMAP = 6 === Lr.coordinatesMode, tr.REFLECTIONMAP_3D = Lr.isCube, tr.REFLECTIONMAP_OPPOSITEZ = tr.REFLECTIONMAP_3D && rr.useRightHandedSystem ? !Lr.invertZ : Lr.invertZ, tr.REFLECTIONMAP_CUBIC = !1, tr.REFLECTIONMAP_EXPLICIT = !1, tr.REFLECTIONMAP_PLANAR = !1, tr.REFLECTIONMAP_PROJECTION = !1, tr.REFLECTIONMAP_SKYBOX = !1, tr.REFLECTIONMAP_SPHERICAL = !1, tr.REFLECTIONMAP_EQUIRECTANGULAR = !1, tr.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, tr.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, Lr.coordinatesMode) {
          case 0:
            tr.REFLECTIONMAP_EXPLICIT = !0;
            break;
          case 2:
            tr.REFLECTIONMAP_PLANAR = !0;
            break;
          case 4:
            tr.REFLECTIONMAP_PROJECTION = !0;
            break;
          case 5:
            tr.REFLECTIONMAP_SKYBOX = !0;
            break;
          case 1:
            tr.REFLECTIONMAP_SPHERICAL = !0;
            break;
          case 7:
            tr.REFLECTIONMAP_EQUIRECTANGULAR = !0;
            break;
          case 8:
            tr.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !0;
            break;
          case 9:
            tr.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !0;
            break;
          default:
            tr.REFLECTIONMAP_CUBIC = !0, tr.USE_LOCAL_REFLECTIONMAP_CUBIC = !!Lr.boundingBoxSize
        }
        5 !== Lr.coordinatesMode && (Lr.irradianceTexture ? (tr.USEIRRADIANCEMAP = !0, tr.USESPHERICALFROMREFLECTIONMAP = !1, tr.USESPHERICALINVERTEX = !1, Lr.irradianceTexture._dominantDirection ? tr.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : tr.USE_IRRADIANCE_DOMINANT_DIRECTION = !1) : Lr.isCube && (tr.USESPHERICALFROMREFLECTIONMAP = !0, tr.USEIRRADIANCEMAP = !1, tr.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, tr.USESPHERICALINVERTEX = Kr))
      } else tr.REFLECTION = !1, tr.REFLECTIONMAP_3D = !1, tr.REFLECTIONMAP_SPHERICAL = !1, tr.REFLECTIONMAP_PLANAR = !1, tr.REFLECTIONMAP_CUBIC = !1, tr.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, tr.REFLECTIONMAP_PROJECTION = !1, tr.REFLECTIONMAP_SKYBOX = !1, tr.REFLECTIONMAP_EXPLICIT = !1, tr.REFLECTIONMAP_EQUIRECTANGULAR = !1, tr.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, tr.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, tr.INVERTCUBICMAP = !1, tr.USESPHERICALFROMREFLECTIONMAP = !1, tr.USEIRRADIANCEMAP = !1, tr.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, tr.USESPHERICALINVERTEX = !1, tr.REFLECTIONMAP_OPPOSITEZ = !1, tr.LODINREFLECTIONALPHA = !1, tr.GAMMAREFLECTION = !1, tr.RGBDREFLECTION = !1, tr.LINEARSPECULARREFLECTION = !1;
      return !0
    }

    function Tr(rr, Lr, tr, pr, sr, Cr, br) {
      switch (br.needNormals = !0, void 0 === sr["LIGHT" + pr] && (br.needRebuild = !0), sr["LIGHT" + pr] = !0, sr["SPOTLIGHT" + pr] = !1, sr["HEMILIGHT" + pr] = !1, sr["POINTLIGHT" + pr] = !1, sr["DIRLIGHT" + pr] = !1, sr["AREALIGHT" + pr] = !1, sr["CLUSTLIGHT" + pr] = !1, tr.prepareLightSpecificDefines(sr, pr), sr["LIGHT_FALLOFF_PHYSICAL" + pr] = !1, sr["LIGHT_FALLOFF_GLTF" + pr] = !1, sr["LIGHT_FALLOFF_STANDARD" + pr] = !1, tr.falloffType) {
        case Kr.c.FALLOFF_GLTF:
          sr["LIGHT_FALLOFF_GLTF" + pr] = !0;
          break;
        case Kr.c.FALLOFF_PHYSICAL:
          sr["LIGHT_FALLOFF_PHYSICAL" + pr] = !0;
          break;
        case Kr.c.FALLOFF_STANDARD:
          sr["LIGHT_FALLOFF_STANDARD" + pr] = !0
      }
      if (Cr && !tr.specular.equalsFloats(0, 0, 0) && (br.specularEnabled = !0), sr["SHADOW" + pr] = !1, sr["SHADOWCSM" + pr] = !1, sr["SHADOWCSMDEBUG" + pr] = !1, sr["SHADOWCSMNUM_CASCADES" + pr] = !1, sr["SHADOWCSMUSESHADOWMAXZ" + pr] = !1, sr["SHADOWCSMNOBLEND" + pr] = !1, sr["SHADOWCSM_RIGHTHANDED" + pr] = !1, sr["SHADOWPCF" + pr] = !1, sr["SHADOWPCSS" + pr] = !1, sr["SHADOWPOISSON" + pr] = !1, sr["SHADOWESM" + pr] = !1, sr["SHADOWCLOSEESM" + pr] = !1, sr["SHADOWCUBE" + pr] = !1, sr["SHADOWLOWQUALITY" + pr] = !1, sr["SHADOWMEDIUMQUALITY" + pr] = !1, Lr && Lr.receiveShadows && rr.shadowsEnabled && tr.shadowEnabled) {
        const Lr = tr.getShadowGenerator(rr.activeCamera) ?? tr.getShadowGenerator();
        if (Lr) {
          const rr = Lr.getShadowMap();
          rr && rr.renderList && rr.renderList.length > 0 && (br.shadowEnabled = !0, Lr.prepareDefines(sr, pr))
        }
      }
      tr.lightmapMode != Kr.c.LIGHTMAP_DEFAULT ? (br.lightmapMode = !0, sr["LIGHTMAPEXCLUDED" + pr] = !0, sr["LIGHTMAPNOSPECULAR" + pr] = tr.lightmapMode == Kr.c.LIGHTMAP_SHADOWSONLY) : (sr["LIGHTMAPEXCLUDED" + pr] = !1, sr["LIGHTMAPNOSPECULAR" + pr] = !1)
    }

    function Jr(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kr = function(rr, Lr) {
          let tr = !1;
          if (rr.activeCamera) {
            const pr = Lr.CAMERA_ORTHOGRAPHIC ? 1 : 0,
              sr = Lr.CAMERA_PERSPECTIVE ? 1 : 0,
              Kr = 1 === rr.activeCamera.mode ? 1 : 0,
              Cr = 0 === rr.activeCamera.mode ? 1 : 0;
            (pr ^ Kr || sr ^ Cr) && (Lr.CAMERA_ORTHOGRAPHIC = 1 === Kr, Lr.CAMERA_PERSPECTIVE = 1 === Cr, tr = !0)
          }
          return tr
        }(rr, pr);
      !1 !== Kr && (kr = (0, Cr.i)(tr, rr, pr)), pr.DEPTHPREPASS !== !Lr.getColorWrite() && (pr.DEPTHPREPASS = !pr.DEPTHPREPASS, kr = !0), pr.INSTANCES !== sr && (pr.INSTANCES = sr, kr = !0), pr.THIN_INSTANCES !== br && (pr.THIN_INSTANCES = br, kr = !0), kr && pr.markAsUnprocessed()
    }
    const Wr = 40,
      Pr = 64,
      or = new WeakMap,
      Or = new WeakSet;

    function Ar(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
        br = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
      if (!Lr._areAttributesDirty && Lr._needNormals === Lr._normals && Lr._needUVs === Lr._uvs) return !1;
      Lr._normals = Lr._needNormals, Lr._uvs = Lr._needUVs, Lr.NORMAL = Lr._needNormals && rr.isVerticesDataPresent("normal"), Lr._needNormals && rr.isVerticesDataPresent("tangent") && (Lr.TANGENT = !0);
      for (let pr = 1; pr <= 6; ++pr) Lr["UV" + pr] = !!Lr._needUVs && rr.isVerticesDataPresent(`uv${1===pr?"":pr}`);
      if (tr) {
        const tr = rr.useVertexColors && rr.isVerticesDataPresent("color");
        Lr.VERTEXCOLOR = tr, Lr.VERTEXALPHA = rr.hasVertexAlpha && tr && Cr
      }
      return rr.isVerticesDataPresent("instanceColor") && (rr.lSr || rr.hasThinInstances) && (Lr.INSTANCESCOLOR = !0), sr && function(rr, Lr) {
        if (rr.useBones && rr.computeBonesUsingShaders && rr.skeleton) {
          Lr.NUM_BONE_INFLUENCERS = rr.numBoneInfluencers;
          const tr = void 0 !== Lr.BONETEXTURE;
          if (rr.skeleton.isUsingTextureForMatrices && tr) Lr.BONETEXTURE = !0;
          else {
            Lr.BonesPerMesh = rr.skeleton.bones.length + 1, Lr.BONETEXTURE = !tr && void 0;
            const sr = rr.rM(),
              Kr = sr.prePassRenderer;
            if (Kr && Kr.enabled) {
              const tr = -1 === Kr.excludedSkinnedMesh.indexOf(rr);
              Lr.BONES_VELOCITY_ENABLED = tr
            }
            const Cr = !0 === Lr.MULTIVIEW,
              br = 2 * Lr.BonesPerMesh + (Cr ? 1 : 0);
            if (or.get(rr.skeleton) !== br) {
              or.set(rr.skeleton, br);
              const tr = sr.zB().getCaps().maxVertexUniformVectors;
              if (tr && !Or.has(rr.skeleton)) {
                const sr = 4 * Lr.BonesPerMesh,
                  Kr = Cr ? Pr : Wr,
                  br = Math.max(tr - Kr, 0);
                (sr > br || Cr && 3 * sr > tr) && (Or.add(rr.skeleton), pr.b.Warn(`Skeleton "${rr.skeleton.name}": ${rr.skeleton.bones.length} bones stored as vertex uniforms use ${sr} of ~${br} usable uniform vectors${Cr?" (multiview)":""} on a device reporting ${tr}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`))
              }
            }
          }
        } else Lr.NUM_BONE_INFLUENCERS = 0, Lr.BonesPerMesh = 0, void 0 !== Lr.BONETEXTURE && (Lr.BONETEXTURE = !1)
      }(rr, Lr), Kr && function(rr, Lr) {
        const tr = rr.morphTargetManager;
        tr ? (Lr.MORPHTARGETS_UV = tr.supportsUVs && Lr.UV1, Lr.MORPHTARGETS_UV2 = tr.supportsUV2s && Lr.UV2, Lr.MORPHTARGETS_TANGENT = tr.supportsTangents && Lr.TANGENT, Lr.MORPHTARGETS_NORMAL = tr.supportsNormals && Lr.NORMAL, Lr.MORPHTARGETS_POSITION = tr.supportsPositions, Lr.MORPHTARGETS_COLOR = tr.supportsColors, Lr.MORPHTARGETTEXTURE_HASUVS = tr.hasUVs, Lr.MORPHTARGETTEXTURE_HASUV2S = tr.hasUV2s, Lr.MORPHTARGETTEXTURE_HASTANGENTS = tr.hasTangents, Lr.MORPHTARGETTEXTURE_HASNORMALS = tr.hasNormals, Lr.MORPHTARGETTEXTURE_HASPOSITIONS = tr.hasPositions, Lr.MORPHTARGETTEXTURE_HASCOLORS = tr.hasColors, Lr.NUM_MORPH_INFLUENCERS = tr.numMaxInfluencers || tr.numInfluencers, Lr.MORPHTARGETS = Lr.NUM_MORPH_INFLUENCERS > 0, Lr.MORPHTARGETS_TEXTURE = tr.isUsingTextureForTargets) : (Lr.MORPHTARGETS_UV = !1, Lr.MORPHTARGETS_UV2 = !1, Lr.MORPHTARGETS_TANGENT = !1, Lr.MORPHTARGETS_NORMAL = !1, Lr.MORPHTARGETS_POSITION = !1, Lr.MORPHTARGETS_COLOR = !1, Lr.MORPHTARGETTEXTURE_HASUVS = !1, Lr.MORPHTARGETTEXTURE_HASUV2S = !1, Lr.MORPHTARGETTEXTURE_HASTANGENTS = !1, Lr.MORPHTARGETTEXTURE_HASNORMALS = !1, Lr.MORPHTARGETTEXTURE_HASPOSITIONS = !1, Lr.MORPHTARGETTEXTURE_HAS_COLORS = !1, Lr.MORPHTARGETS = !1, Lr.NUM_MORPH_INFLUENCERS = 0)
      }(rr, Lr), br && function(rr, Lr) {
        const tr = rr.bakedVertexAnimationManager;
        Lr.BAKED_VERTEX_ANIMATION_TEXTURE = !(!tr || !tr.isEnabled)
      }(rr, Lr), !0
    }

    function dr(rr, Lr) {
      if (rr.activeCamera) {
        const tr = Lr.MULTIVIEW;
        Lr.MULTIVIEW = null !== rr.activeCamera.outputRenderTarget && rr.activeCamera.outputRenderTarget.getViewCount() > 1, Lr.MULTIVIEW != tr && Lr.markAsUnprocessed()
      }
    }

    function Ir(rr, Lr, tr) {
      const pr = Lr.ORDER_INDEPENDENT_TRANSPARENCY,
        sr = Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
      Lr.ORDER_INDEPENDENT_TRANSPARENCY = rr.useOrderIndependentTransparency && tr, Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !rr.zB().getCaps().textureFloatLinearFiltering, pr === Lr.ORDER_INDEPENDENT_TRANSPARENCY && sr === Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Lr.markAsUnprocessed()
    }

    function Xr(rr, Lr, tr) {
      const pr = Lr.PREPASS;
      if (!Lr._arePrePassDirty) return;
      const sr = [{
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
      if (rr.prePassRenderer && rr.prePassRenderer.enabled && tr) {
        Lr.PREPASS = !0, Lr.SCENE_MRT_COUNT = rr.prePassRenderer.mrtCount, Lr.PREPASS_NORMAL_WORLDSPACE = rr.prePassRenderer.generateNormalsInWorldSpace, Lr.PREPASS_COLOR = !0, Lr.PREPASS_COLOR_INDEX = 0;
        for (let tr = 0; tr < sr.length; tr++) {
          const pr = rr.prePassRenderer.getIndex(sr[tr].type); - 1 !== pr ? (Lr[sr[tr].define] = !0, Lr[sr[tr].index] = pr) : Lr[sr[tr].define] = !1
        }
      } else {
        Lr.PREPASS = !1;
        for (let rr = 0; rr < sr.length; rr++) Lr[sr[rr].define] = !1
      }
      Lr.PREPASS != pr && (Lr.markAsUnprocessed(), Lr.markAsImageProcessingDirty())
    }

    function Mr(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Sr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
      sr && sr.push("Light" + rr), Kr || (Lr.push("vLightData" + rr, "vLightDiffuse" + rr, "vLightSpecular" + rr, "vLightDirection" + rr, "vLightWidth" + rr, "vLightHeight" + rr, "vLightFalloff" + rr, "vLightGround" + rr, "vSliceData" + rr, "vSliceRanges" + rr, "lightMatrix" + rr, "shadowsInfo" + rr, "depthValues" + rr), tr.push("shadowTexture" + rr), tr.push("depthTexture" + rr), Lr.push("viewFrustumZ" + rr, "cascadeBlendFactor" + rr, "lightSizeUVCorrection" + rr, "depthCorrection" + rr, "penumbraDarkness" + rr, "frustumLengths" + rr), pr && (tr.push("projectionLightTexture" + rr), Lr.push("textureProjectionMatrix" + rr)), Cr && tr.push("iesLightTexture" + rr), kr && tr.push("rectAreaLightEmissionTexture" + rr), br && (tr.push("lightDataTexture" + rr), Sr || tr.push("tileMaskTexture" + rr)))
    }

    function hr(rr, Lr, tr) {
      const pr = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
      tr && pr.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22"), rr.push(...pr);
      Lr.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
    }

    function mr(rr, Lr, tr) {
      let pr, sr, Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
        Cr = null;
      if (rr.uniformsNames) {
        const br = rr;
        pr = br.uniformsNames, sr = br.uniformBuffersNames, Lr = br.samplers, tr = br.defines, Kr = br.maxSimultaneousLights || 0, Cr = br.shaderLanguage ?? null
      } else pr = rr, Lr || (Lr = []);
      for (let br = 0; br < Kr && tr["LIGHT" + br]; br++) Mr(br, pr, Lr, tr["PROJECTEDLIGHTTEXTURE" + br], sr, !1, tr["IESLIGHTTEXTURE" + br], tr["CLUSTLIGHT" + br], tr["RECTAREALIGHTEMISSIONTEXTURE" + br], 1 === Cr);
      tr.NUM_MORPH_INFLUENCERS && (pr.push("morphTargetInfluences"), pr.push("morphTargetCount")), tr.BAKED_VERTEX_ANIMATION_TEXTURE && (pr.push("bakedVertexAnimationSettings"), pr.push("bakedVertexAnimationTextureSizeInverted"), pr.push("bakedVertexAnimationTime"), Lr.push("bakedVertexAnimationTexture"))
    }

    function Gr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      rr.addUniform("vReflectionInfos", 2), rr.addUniform("reflectionMatrix", 16), Lr && rr.addUniform("vReflectionMicrosurfaceInfos", 3), tr && (rr.addUniform("vReflectionPosition", 3), rr.addUniform("vReflectionSize", 3)), pr && (rr.addUniform("vReflectionFilteringInfo", 2), rr.addUniform("vReflectionDominantDirection", 3)), Kr && rr.addUniform("vReflectionColor", 3), sr && (rr.addUniform("vSphericalL00", 3), rr.addUniform("vSphericalL1_1", 3), rr.addUniform("vSphericalL10", 3), rr.addUniform("vSphericalL11", 3), rr.addUniform("vSphericalL2_2", 3), rr.addUniform("vSphericalL2_1", 3), rr.addUniform("vSphericalL20", 3), rr.addUniform("vSphericalL21", 3), rr.addUniform("vSphericalL22", 3), rr.addUniform("vSphericalX", 3), rr.addUniform("vSphericalY", 3), rr.addUniform("vSphericalZ", 3), rr.addUniform("vSphericalXX_ZZ", 3), rr.addUniform("vSphericalYY_ZZ", 3), rr.addUniform("vSphericalZZ", 3), rr.addUniform("vSphericalXY", 3), rr.addUniform("vSphericalYZ", 3), rr.addUniform("vSphericalZX", 3))
    }
  },
  43131: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(39282),
      sr = tr(43077);
    class Kr extends sr.c {
      constructor(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super(rr, Lr, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new pr.c, this._storeEffectOnSubMeshes = tr
      }
      getEffect() {
        return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
      }
      isReady(rr, Lr) {
        return !!rr && (!this._storeEffectOnSubMeshes || (!rr.hY || 0 === rr.hY.length || this.isReadyForSubMesh(rr, rr.hY[0], Lr)))
      }
      _isReadyForSubMesh(rr) {
        const Lr = rr.materialDefines;
        return !(this.checkReadyOnEveryCall || !rr.effect || !Lr || Lr._renderId !== this.rM().getRenderId())
      }
      bindOnlyWorldMatrix(rr) {
        this._activeEffect.setMatrix("world", rr)
      }
      bindOnlyNormalMatrix(rr) {
        this._activeEffect.setMatrix("normalMatrix", rr)
      }
      bind(rr, Lr) {
        Lr && this.bindForSubMesh(rr, Lr, Lr.hY[0])
      }
      _afterBind(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        super._afterBind(rr, Lr, tr), this.rM()._cachedEffect = Lr, tr ? tr._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
      }
      _mustRebind(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        return tr._drawWrapper._forceRebindOnNextCall || rr.isCachedMaterialInvalid(this, Lr, pr)
      }
      dispose(rr, Lr, tr) {
        this._activeEffect = void 0, super.dispose(rr, Lr, tr)
      }
    }
  },
  43152: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => sr
    });
    const pr = new WeakMap;

    function sr(rr) {
      const Lr = rr.getVertexBuffers();
      if (!Lr) return null;
      let tr = pr.get(rr);
      if (tr) {
        let rr = !1;
        for (const pr in Lr)
          if (!tr.has(pr)) {
            rr = !0;
            break
          } if (!rr) return tr
      } else tr = new Map, pr.set(rr, tr);
      for (const pr in Lr) {
        const rr = Lr[pr];
        if (rr) {
          const Lr = rr.byteOffset,
            sr = rr.byteStride,
            Kr = rr.type,
            Cr = rr.normalized;
          tr.set(pr, {
            offset: Lr,
            stride: sr,
            type: Kr,
            normalized: Cr
          })
        }
      }
      return tr
    }

    function Kr(rr, Lr) {
      Lr.forEach(((Lr, tr) => {
        const pr = `vp_${tr}_info`;
        rr.setFloat4(pr, Lr.offset, Lr.stride, Lr.type, Lr.normalized ? 1 : 0)
      }))
    }
  },
  43103: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      c: () => kr
    });
    var pr = tr(42778),
      sr = tr(39282),
      Kr = tr(42784);
    let Cr = (() => {
      var rr;
      let Lr, tr, sr = [];
      return rr = class {
        static extractMinAndMaxIndexed(rr, Lr, tr, pr, sr, Kr) {
          for (let Cr = tr; Cr < tr + pr; Cr++) {
            const tr = 3 * Lr[Cr],
              pr = rr[tr],
              br = rr[tr + 1],
              kr = rr[tr + 2];
            sr.minimizeInPlaceFromFloats(pr, br, kr), Kr.maximizeInPlaceFromFloats(pr, br, kr)
          }
        }
        static extractMinAndMax(rr, Lr, tr, pr, sr, Kr) {
          for (let Cr = Lr, br = Lr * pr; Cr < Lr + tr; Cr++, br += pr) {
            const Lr = rr[br],
              tr = rr[br + 1],
              pr = rr[br + 2];
            sr.minimizeInPlaceFromFloats(Lr, tr, pr), Kr.maximizeInPlaceFromFloats(Lr, tr, pr)
          }
        }
      }, (() => {
        const Cr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [Kr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
        }))], tr = [Kr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, pr.h)(rr, null, Lr, {
          kind: "method",
          name: "extractMinAndMaxIndexed",
          static: !0,
          private: !1,
          access: {
            has: rr => "extractMinAndMaxIndexed" in rr,
            get: rr => rr.extractMinAndMaxIndexed
          },
          metadata: Cr
        }, null, sr), (0, pr.h)(rr, null, tr, {
          kind: "method",
          name: "extractMinAndMax",
          static: !0,
          private: !1,
          access: {
            has: rr => "extractMinAndMax" in rr,
            get: rr => rr.extractMinAndMax
          },
          metadata: Cr
        }, null, sr), Cr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Cr
        }), (0, pr.j)(rr, sr)
      })(), rr
    })();

    function br(rr, Lr, tr, pr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const br = new sr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        kr = new sr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Cr.extractMinAndMaxIndexed(rr, Lr, tr, pr, br, kr), Kr && (br.x -= br.x * Kr.x + Kr.y, br.y -= br.y * Kr.x + Kr.y, br.z -= br.z * Kr.x + Kr.y, kr.x += kr.x * Kr.x + Kr.y, kr.y += kr.y * Kr.x + Kr.y, kr.z += kr.z * Kr.x + Kr.y), {
        minimum: br,
        maximum: kr
      }
    }

    function kr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
        Kr = arguments.length > 4 ? arguments[4] : void 0;
      const br = new sr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
        kr = new sr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
      return Kr || (Kr = 3), Cr.extractMinAndMax(rr, Lr, tr, Kr, br, kr), pr && (br.x -= br.x * pr.x + pr.y, br.y -= br.y * pr.x + pr.y, br.z -= br.z * pr.x + pr.y, kr.x += kr.x * pr.x + pr.y, kr.y += kr.y * pr.x + pr.y, kr.z += kr.z * pr.x + pr.y), {
        minimum: br,
        maximum: kr
      }
    }
  },
  43079: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr
    });
    var pr, sr = tr(42911),
      Kr = tr(43086),
      Cr = tr(43092),
      br = tr(43103),
      kr = tr(43106),
      Sr = tr(42666);
    class Rr {
      get materialDefines() {
        const rr = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
        return "string" === typeof rr ? null : rr
      }
      set materialDefines(rr) {
        (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = rr
      }
      _getDrawWrapper(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        rr = rr ?? this._engine.currentRenderPassId;
        let tr = this._drawWrappers[rr];
        return !tr && Lr && (this._drawWrappers[rr] = tr = new kr.c(this._mesh.rM().zB())), tr
      }
      _removeDrawWrapper(rr) {
        let Lr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[rr]?.dispose(Lr), this._drawWrappers[rr] = void 0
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
      _setMainDrawWrapperOverride(rr) {
        this._mainDrawWrapperOverride = rr
      }
      setEffect(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sr = this._drawWrapper;
        sr.setEffect(rr, Lr, pr), void 0 !== tr && (sr.materialContext = tr), rr || (sr.defines = null, sr.materialContext = void 0)
      }
      resetDrawCache(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._drawWrappers) {
          if (void 0 !== rr) return void this._removeDrawWrapper(rr, !0, Lr);
          for (const rr of this._drawWrappers) rr?.dispose(Lr)
        }
        this._drawWrappers = []
      }
      static AddToMesh(rr, Lr, tr, pr, sr, Kr, Cr) {
        return new Rr(rr, Lr, tr, pr, sr, Kr, Cr, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
      }
      constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
        this.materialIndex = rr, this.verticesStart = Lr, this.verticesCount = tr, this.indexStart = pr, this.indexCount = sr, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastColliderTransformMatrix = null, this._wasDispatched = !1, this._renderId = 0, this._alphaIndex = 0, this._distanceToCamera = 0, this._currentMaterial = null, this._mesh = Kr, this._renderingMesh = Cr || Kr, kr && Kr.hY.push(this), this._engine = this._mesh.rM().zB(), this.resetDrawCache(), this._trianglePlanes = [], this._id = Kr.hY.length - 1, br && (this.refreshBoundingInfo(), Kr.computeWorldMatrix(!0))
      }
      get IsGlobal() {
        return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
      }
      YG() {
        return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.YG() : this._boundingInfo
      }
      setBoundingInfo(rr) {
        return this._boundingInfo = rr, this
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
        const rr = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
        return rr || this._renderingMesh
      }
      Ka() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Lr = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
        if (!Lr) return rr && this._mesh.rM()._hasDefaultMaterial ? this._mesh.rM().defaultMaterial : null;
        if (this._isMultiMaterial(Lr)) {
          const rr = Lr.getSubMaterial(this.materialIndex);
          return this._currentMaterial !== rr && (this._currentMaterial = rr, this.resetDrawCache()), rr
        }
        return Lr
      }
      _isMultiMaterial(rr) {
        return void 0 !== rr.getSubMaterial
      }
      refreshBoundingInfo() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
        if (rr || (rr = this._renderingMesh.getVerticesData(sr.m.PositionKind)), !rr) return this._boundingInfo = this._mesh.YG(), this;
        const Lr = this._renderingMesh.zKr();
        let tr;
        if (0 === this.indexStart && this.indexCount === Lr.length) {
          const rr = this._renderingMesh.YG();
          tr = {
            minimum: rr.minimum.clone(),
            maximum: rr.maximum.clone()
          }
        } else tr = (0, br.b)(rr, Lr, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
        return this._boundingInfo ? this._boundingInfo.reConstruct(tr.minimum, tr.maximum) : this._boundingInfo = new Cr.b(tr.minimum, tr.maximum), this
      }
      _checkCollision(rr) {
        return this.YG()._checkCollision(rr)
      }
      updateBoundingInfo(rr) {
        let Lr = this.YG();
        return Lr || (this.refreshBoundingInfo(), Lr = this.YG()), Lr && Lr.update(rr), this
      }
      isInFrustum(rr) {
        const Lr = this.YG();
        return !!Lr && Lr.isInFrustum(rr, this._mesh.cullingStrategy)
      }
      isCompletelyInFrustum(rr) {
        const Lr = this.YG();
        return !!Lr && Lr.isCompletelyInFrustum(rr)
      }
      render(rr) {
        return this._renderingMesh.render(this, rr, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
      }
      _getLinesIndexBuffer(rr, Lr) {
        if (!this._linesIndexBuffer) {
          const tr = 6 * Math.floor(this.indexCount / 3),
            pr = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(tr) : new Uint16Array(tr);
          let sr = 0;
          if (0 === rr.length)
            for (let rr = this.indexStart; rr < this.indexStart + this.indexCount; rr += 3) pr[sr++] = rr, pr[sr++] = rr + 1, pr[sr++] = rr + 1, pr[sr++] = rr + 2, pr[sr++] = rr + 2, pr[sr++] = rr;
          else
            for (let Lr = this.indexStart; Lr < this.indexStart + this.indexCount; Lr += 3) pr[sr++] = rr[Lr], pr[sr++] = rr[Lr + 1], pr[sr++] = rr[Lr + 1], pr[sr++] = rr[Lr + 2], pr[sr++] = rr[Lr + 2], pr[sr++] = rr[Lr];
          this._linesIndexBuffer = Lr.createIndexBuffer(pr), this._linesIndexCount = pr.length
        }
        return this._linesIndexBuffer
      }
      canIntersects(rr) {
        const Lr = this.YG();
        return !!Lr && rr.intersectsBox(Lr.boundingBox)
      }
      intersects(rr, Lr, tr, pr, sr) {
        const Kr = this.Ka();
        if (!Kr) return null;
        let Cr = 3,
          br = !1;
        switch (Kr.fillMode) {
          case 3:
          case 5:
          case 6:
          case 8:
            return null;
          case 7:
            Cr = 1, br = !0
        }
        return 4 === Kr.fillMode ? tr.length ? this._intersectLines(rr, Lr, tr, this._mesh.intersectionThreshold, pr) : this._intersectUnIndexedLines(rr, Lr, tr, this._mesh.intersectionThreshold, pr) : !tr.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(rr, Lr, tr, pr, sr) : this._intersectTriangles(rr, Lr, tr, Cr, br, pr, sr)
      }
      _intersectLines(rr, Lr, tr, pr, sr) {
        let Cr = null;
        for (let br = this.indexStart; br < this.indexStart + this.indexCount; br += 2) {
          const kr = Lr[tr[br]],
            Sr = Lr[tr[br + 1]],
            Rr = rr.intersectionSegment(kr, Sr, pr);
          if (!(Rr < 0) && ((sr || !Cr || Rr < Cr.distance) && (Cr = new Kr.e(null, null, Rr), Cr.faceId = br / 2, sr))) break
        }
        return Cr
      }
      _intersectUnIndexedLines(rr, Lr, tr, pr, sr) {
        let Cr = null;
        for (let br = this.verticesStart; br < this.verticesStart + this.verticesCount; br += 2) {
          const tr = Lr[br],
            kr = Lr[br + 1],
            Sr = rr.intersectionSegment(tr, kr, pr);
          if (!(Sr < 0) && ((sr || !Cr || Sr < Cr.distance) && (Cr = new Kr.e(null, null, Sr), Cr.faceId = br / 2, sr))) break
        }
        return Cr
      }
      _intersectTriangles(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = null,
          kr = -1;
        for (let Sr = this.indexStart; Sr < this.indexStart + this.indexCount - (3 - pr); Sr += pr) {
          kr++;
          const pr = tr[Sr],
            Rr = tr[Sr + 1],
            Nr = tr[Sr + 2];
          if (sr && 4294967295 === Nr) {
            Sr += 2;
            continue
          }
          const yr = Lr[pr],
            qr = Lr[Rr],
            Br = Lr[Nr];
          if (!yr || !qr || !Br) continue;
          if (Cr && !Cr(yr, qr, Br, rr, pr, Rr, Nr)) continue;
          const ar = rr.intersectsTriangle(yr, qr, Br);
          if (ar) {
            if (ar.distance < 0) continue;
            if ((Kr || !br || ar.distance < br.distance) && (br = ar, br.faceId = kr, Kr)) break
          }
        }
        return br
      }
      _intersectUnIndexedTriangles(rr, Lr, tr, pr, sr) {
        let Kr = null;
        for (let Cr = this.verticesStart; Cr < this.verticesStart + this.verticesCount; Cr += 3) {
          const tr = Lr[Cr],
            br = Lr[Cr + 1],
            kr = Lr[Cr + 2];
          if (sr && !sr(tr, br, kr, rr, -1, -1, -1)) continue;
          const Sr = rr.intersectsTriangle(tr, br, kr);
          if (Sr) {
            if (Sr.distance < 0) continue;
            if ((pr || !Kr || Sr.distance < Kr.distance) && (Kr = Sr, Kr.faceId = Cr / 3, pr)) break
          }
        }
        return Kr
      }
      _rebuild() {
        this._linesIndexBuffer && (this._linesIndexBuffer = null)
      }
      clone(rr, Lr) {
        const tr = new Rr(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, rr, Lr, !1);
        if (!this.IsGlobal) {
          const rr = this.YG();
          if (!rr) return tr;
          tr._boundingInfo = new Cr.b(rr.minimum, rr.maximum)
        }
        return tr
      }
      dispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._linesIndexBuffer && (this._mesh.rM().zB()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
        const Lr = this._mesh.hY.indexOf(this);
        this._mesh.hY.splice(Lr, 1), this.resetDrawCache(void 0, rr)
      }
      getClassName() {
        return "SubMesh"
      }
      static CreateFromIndices(rr, Lr, tr, pr, sr) {
        let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = Number.MAX_VALUE,
          br = -Number.MAX_VALUE;
        const kr = (sr || pr).zKr();
        for (let Sr = Lr; Sr < Lr + tr; Sr++) {
          const rr = kr[Sr];
          rr < Cr && (Cr = rr), rr > br && (br = rr)
        }
        return new Rr(rr, Cr, br - Cr + 1, Lr, tr, pr, sr, Kr)
      }
    }(pr = Rr.prototype).projectToRef ?? (pr.projectToRef = (0, Sr.h)("SubMesh", "projectToRef"))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);