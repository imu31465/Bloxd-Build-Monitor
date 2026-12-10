export const id = 362;
export const ids = [362];
export const modules = {
  64055: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(41452),
      ef = If(64059);
    class Lf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = If, this.CIf = [], this._maxBlockCapacity = tf || 64, this._selectionContent = new bf.c(1024), this._creationFunc = ff
      }
      update(ff, tf, If) {
        ef.b._CreateBlocks(ff, tf, If, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Wtf(ff) {
        for (let tf = 0; tf < this.blocks.length; tf++) {
          this.blocks[tf].addEntry(ff)
        }
      }
      kIf(ff) {
        for (let tf = 0; tf < this.blocks.length; tf++) {
          this.blocks[tf].removeEntry(ff)
        }
      }
      select(ff, tf) {
        this._selectionContent.reset();
        for (let If = 0; If < this.blocks.length; If++) {
          this.blocks[If].select(ff, this._selectionContent, tf)
        }
        return tf ? this._selectionContent.concat(this.CIf) : this._selectionContent.concatWithNoDuplicate(this.CIf), this._selectionContent
      }
      intersects(ff, tf, If) {
        this._selectionContent.reset();
        for (let bf = 0; bf < this.blocks.length; bf++) {
          this.blocks[bf].intersects(ff, tf, this._selectionContent, If)
        }
        return If ? this._selectionContent.concat(this.CIf) : this._selectionContent.concatWithNoDuplicate(this.CIf), this._selectionContent
      }
      intersectsRay(ff) {
        this._selectionContent.reset();
        for (let tf = 0; tf < this.blocks.length; tf++) {
          this.blocks[tf].intersectsRay(ff, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.CIf), this._selectionContent
      }
    }
    Lf.CreationFuncForMeshes = (ff, tf) => {
      const If = ff.FW();
      !ff.isBlocked && If.boundingBox.intersectsMinMax(tf.jtf, tf.Vtf) && tf.entries.push(ff)
    }, Lf.CreationFuncForSubMeshes = (ff, tf) => {
      ff.FW().boundingBox.intersectsMinMax(tf.jtf, tf.Vtf) && tf.entries.push(ff)
    }
  },
  64059: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf
    });
    var bf = If(41332),
      ef = If(41653);
    class Lf {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.entries = [], this.wIf = new Array, this._capacity = If, this._depth = bf, this._maxDepth = ef, this._creationFunc = Lf, this._minPoint = ff, this._maxPoint = tf, this.wIf.push(ff.clone()), this.wIf.push(tf.clone()), this.wIf.push(ff.clone()), this.wIf[2].x = tf.x, this.wIf.push(ff.clone()), this.wIf[3].y = tf.y, this.wIf.push(ff.clone()), this.wIf[4].z = tf.z, this.wIf.push(tf.clone()), this.wIf[5].z = ff.z, this.wIf.push(tf.clone()), this.wIf[6].x = ff.x, this.wIf.push(tf.clone()), this.wIf[7].y = ff.y
      }
      get capacity() {
        return this._capacity
      }
      get jtf() {
        return this._minPoint
      }
      get Vtf() {
        return this._maxPoint
      }
      addEntry(ff) {
        if (this.blocks)
          for (let tf = 0; tf < this.blocks.length; tf++) {
            this.blocks[tf].addEntry(ff)
          } else this._creationFunc(ff, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ff) {
        if (this.blocks) {
          for (let tf = 0; tf < this.blocks.length; tf++) {
            this.blocks[tf].removeEntry(ff)
          }
          return
        }
        const tf = this.entries.indexOf(ff);
        tf > -1 && this.entries.splice(tf, 1)
      }
      addEntries(ff) {
        for (let tf = 0; tf < ff.length; tf++) {
          const If = ff[tf];
          this.addEntry(If)
        }
      }
      select(ff, tf, If) {
        if (ef.b.IsInFrustum(this.wIf, ff)) {
          if (this.blocks) {
            for (let bf = 0; bf < this.blocks.length; bf++) {
              this.blocks[bf].select(ff, tf, If)
            }
            return
          }
          If ? tf.concat(this.entries) : tf.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ff, tf, If, bf) {
        if (ef.b.IntersectsSphere(this._minPoint, this._maxPoint, ff, tf)) {
          if (this.blocks) {
            for (let ef = 0; ef < this.blocks.length; ef++) {
              this.blocks[ef].intersects(ff, tf, If, bf)
            }
            return
          }
          bf ? If.concat(this.entries) : If.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ff, tf) {
        if (ff.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let If = 0; If < this.blocks.length; If++) {
              this.blocks[If].intersectsRay(ff, tf)
            }
            return
          }
          tf.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Lf._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ff, tf, If, ef, nf, Ef, af, df) {
        af.blocks = new Array;
        const sf = new bf.o((tf.x - ff.x) / 2, (tf.y - ff.y) / 2, (tf.z - ff.z) / 2);
        for (let bf = 0; bf < 2; bf++)
          for (let tf = 0; tf < 2; tf++)
            for (let Df = 0; Df < 2; Df++) {
              const zf = ff.add(sf.multiplyByFloats(bf, tf, Df)),
                uf = ff.add(sf.multiplyByFloats(bf + 1, tf + 1, Df + 1)),
                Xf = new Lf(zf, uf, ef, nf + 1, Ef, df);
              Xf.addEntries(If), af.blocks.push(Xf)
            }
      }
    }
  },
  64064: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf
    });
    var bf = If(41434),
      ef = If(41332),
      Lf = If(41771),
      nf = If(64e3),
      Ef = If(41507),
      af = If(41175),
      df = If(64055);
    class sf {
      constructor(ff) {
        this.name = Ef.c.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new nf.s(ef.o.Zero(), new ef.o(1, 1, 1)), (ff = ff || af.c.LastCreatedScene) && (this.ED = ff, this.ED.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.ED.getActiveSubMeshCandidates = ff => this.getActiveSubMeshCandidates(ff), this.ED.getCollidingSubMeshCandidates = (ff, tf) => this.getCollidingSubMeshCandidates(ff, tf), this.ED.getIntersectingSubMeshCandidates = (ff, tf) => this.getIntersectingSubMeshCandidates(ff, tf))
      }
      register() {
        this.ED.onMeshRemovedObservable.add((ff => {
          const tf = this.ED.selectionOctree;
          if (void 0 !== tf && null !== tf) {
            const If = tf.CIf.indexOf(ff); - 1 !== If && tf.CIf.splice(If, 1)
          }
        })), this.ED.onMeshImportedObservable.add((ff => {
          const tf = this.ED.selectionOctree;
          void 0 !== tf && null !== tf && tf.Wtf(ff)
        }))
      }
      getActiveMeshCandidates() {
        return this.ED.YIf?.select(this.ED.frustumPlanes) || this.ED._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ff) {
        if (ff._submeshesOctree && ff.useOctreeForRenderingSelection) {
          return ff._submeshesOctree.select(this.ED.frustumPlanes)
        }
        return this.ED._getDefaultSubMeshCandidates(ff)
      }
      getIntersectingSubMeshCandidates(ff, tf) {
        if (ff._submeshesOctree && ff.useOctreeForPicking) {
          nf.s.TransformToRef(tf, ff.getWorldMatrix(), this._tempRay);
          return ff._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.ED._getDefaultSubMeshCandidates(ff)
      }
      getCollidingSubMeshCandidates(ff, tf) {
        if (ff._submeshesOctree && ff.useOctreeForCollisions) {
          const If = tf._velocityWorldLength + Math.max(tf._radius.x, tf._radius.y, tf._radius.z);
          return ff._submeshesOctree.intersects(tf._basePointWorld, If)
        }
        return this.ED._getDefaultSubMeshCandidates(ff)
      }
      rebuild() {}
      dispose() {}
    }
    let Df = !1;
    Df || (Df = !0, bf.e.prototype.createOrUpdateSelectionOctree = function() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        If = this._getComponent(Ef.c.NAME_OCTREE);
      If || (If = new sf(this), this.JN(If)), this.YIf || (this.YIf = new df.c(df.c.CreationFuncForMeshes, ff, tf));
      const bf = this.getWorldExtends();
      return this.YIf.update(bf.min, bf.max, this.meshes), this.YIf
    }, Object.defineProperty(bf.e.prototype, "selectionOctree", {
      get: function() {
        return this.YIf
      },
      enumerable: !0,
      configurable: !0
    }), Lf.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const If = this.pW();
      let bf = If._getComponent(Ef.c.NAME_OCTREE);
      bf || (bf = new sf(If), If.JN(bf)), this._submeshesOctree || (this._submeshesOctree = new df.c(df.c.CreationFuncForSubMeshes, ff, tf)), this.computeWorldMatrix(!0);
      const ef = this.FW().boundingBox;
      return this._submeshesOctree.update(ef.minimumWorld, ef.maximumWorld, this.sK), this._submeshesOctree
    })
  },
  64e3: (ff, tf, If) => {
    If.d(tf, {
      b: () => Af,
      c: () => of,
      d: () => Xf,
      e: () => uf,
      g: () => Qf,
      h: () => Bf,
      i: () => kf,
      m: () => lf,
      q: () => Kf,
      s: () => Df
    });
    var bf = If(41339),
      ef = If(41332),
      Lf = If(41342),
      nf = If(41644),
      Ef = If(41475),
      af = If(41175),
      df = If(41532);
    const sf = {
      internalPickerForMesh: void 0
    };
    class Df {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bf.c;
        this.origin = ff, this.direction = tf, this.length = If, this.epsilon = ef
      }
      clone() {
        return new Df(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const bf = Df._TmpVector3[0].Ptf(ff.x - If, ff.y - If, ff.z - If),
          ef = Df._TmpVector3[1].Ptf(tf.x + If, tf.y + If, tf.z + If);
        let Lf, nf, Ef, af, df = 0,
          sf = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < bf.x || this.origin.x > ef.x) return !1
        } else if (Lf = 1 / this.direction.x, nf = (bf.x - this.origin.x) * Lf, Ef = (ef.x - this.origin.x) * Lf, Ef === -1 / 0 && (Ef = 1 / 0), nf > Ef && (af = nf, nf = Ef, Ef = af), df = Math.max(nf, df), sf = Math.min(Ef, sf), df > sf) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < bf.y || this.origin.y > ef.y) return !1
        } else if (Lf = 1 / this.direction.y, nf = (bf.y - this.origin.y) * Lf, Ef = (ef.y - this.origin.y) * Lf, Ef === -1 / 0 && (Ef = 1 / 0), nf > Ef && (af = nf, nf = Ef, Ef = af), df = Math.max(nf, df), sf = Math.min(Ef, sf), df > sf) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < bf.z || this.origin.z > ef.z) return !1
        } else if (Lf = 1 / this.direction.z, nf = (bf.z - this.origin.z) * Lf, Ef = (ef.z - this.origin.z) * Lf, Ef === -1 / 0 && (Ef = 1 / 0), nf > Ef && (af = nf, nf = Ef, Ef = af), df = Math.max(nf, df), sf = Math.min(Ef, sf), df > sf) return !1;
        return !0
      }
      intersectsBox(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ff.minimum, ff.maximum, tf)
      }
      intersectsSphere(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = ff.center.x - this.origin.x,
          bf = ff.center.y - this.origin.y,
          ef = ff.center.z - this.origin.z,
          Lf = If * If + bf * bf + ef * ef,
          nf = ff.radius + tf,
          Ef = nf * nf;
        if (Lf <= Ef) return !0;
        const af = If * this.direction.x + bf * this.direction.y + ef * this.direction.z;
        if (af < 0) return !1;
        return Lf - af * af <= Ef
      }
      intersectsTriangle(ff, tf, If) {
        const bf = Df._TmpVector3[0],
          Lf = Df._TmpVector3[1],
          Ef = Df._TmpVector3[2],
          af = Df._TmpVector3[3],
          df = Df._TmpVector3[4];
        tf.subtractToRef(ff, bf), If.subtractToRef(ff, Lf), ef.o.CrossToRef(this.direction, Lf, Ef);
        const sf = ef.o.Dot(bf, Ef);
        if (0 === sf) return null;
        const zf = 1 / sf;
        this.origin.subtractToRef(ff, af);
        const uf = ef.o.Dot(af, Ef) * zf;
        if (uf < -this.epsilon || uf > 1 + this.epsilon) return null;
        ef.o.CrossToRef(af, bf, df);
        const Xf = ef.o.Dot(this.direction, df) * zf;
        if (Xf < -this.epsilon || uf + Xf > 1 + this.epsilon) return null;
        const of = ef.o.Dot(Lf, df) * zf;
        return of > this.length || of < 0 ? null : new nf.c(1 - uf - Xf, uf, of)
      }
      intersectsPlane(ff) {
        let tf;
        const If = ef.o.Dot(ff.normal, this.direction);
        if (Math.abs(If) < 9.99999997475243e-7) return null;
        {
          const bf = ef.o.Dot(ff.normal, this.origin);
          return tf = (-ff.d - bf) / If, tf < 0 ? tf < -9.99999997475243e-7 ? null : 0 : tf
        }
      }
      intersectsAxis(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ff) {
          case "y": {
            const ff = (this.origin.y - tf) / this.direction.y;
            return ff > 0 ? null : new ef.o(this.origin.x + this.direction.x * -ff, tf, this.origin.z + this.direction.z * -ff)
          }
          case "x": {
            const ff = (this.origin.x - tf) / this.direction.x;
            return ff > 0 ? null : new ef.o(tf, this.origin.y + this.direction.y * -ff, this.origin.z + this.direction.z * -ff)
          }
          case "z": {
            const ff = (this.origin.z - tf) / this.direction.z;
            return ff > 0 ? null : new ef.o(this.origin.x + this.direction.x * -ff, this.origin.y + this.direction.y * -ff, tf)
          }
          default:
            return null
        }
      }
      qIf(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Lf = arguments.length > 4 ? arguments[4] : void 0,
          nf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ef = ef.l.Matrix[0];
        return ff.getWorldMatrix().invertToRef(Ef), this._tmpRay ? Df.TransformToRef(this, Ef, this._tmpRay) : this._tmpRay = Df.Transform(this, Ef), ff.intersects(this._tmpRay, tf, If, bf, Lf, nf)
      }
      intersectsMeshes(ff, tf, If) {
        If ? If.length = 0 : If = [];
        for (let bf = 0; bf < ff.length; bf++) {
          const ef = this.qIf(ff[bf], tf);
          ef.hit && If.push(ef)
        }
        return If.sort(this._comparePickingInfo), If
      }
      _comparePickingInfo(ff, tf) {
        return ff.UD < tf.UD ? -1 : ff.UD > tf.UD ? 1 : 0
      }
      intersectionSegment(ff, tf, If) {
        const bf = this.origin,
          Lf = ef.l.Wk[0],
          nf = ef.l.Wk[1],
          Ef = ef.l.Wk[2],
          af = ef.l.Wk[3];
        tf.subtractToRef(ff, Lf), this.direction.scaleToRef(Df._Rayl, Ef), bf.addToRef(Ef, nf), ff.subtractToRef(bf, af);
        const df = ef.o.Dot(Lf, Lf),
          sf = ef.o.Dot(Lf, Ef),
          zf = ef.o.Dot(Ef, Ef),
          uf = ef.o.Dot(Lf, af),
          Xf = ef.o.Dot(Ef, af),
          of = df * zf - sf * sf;
        let Cf, wf, Uf = of,
          Jf = of;
        of < Df._Smallnum ? (Cf = 0, Uf = 1, wf = Xf, Jf = zf) : (Cf = sf * Xf - zf * uf, wf = df * Xf - sf * uf, Cf < 0 ? (Cf = 0, wf = Xf, Jf = zf) : Cf > Uf && (Cf = Uf, wf = Xf + sf, Jf = zf)), wf < 0 ? (wf = 0, -uf < 0 ? Cf = 0 : -uf > df ? Cf = Uf : (Cf = -uf, Uf = df)) : wf > Jf && (wf = Jf, -uf + sf < 0 ? Cf = 0 : -uf + sf > df ? Cf = Uf : (Cf = -uf + sf, Uf = df));
        const rf = Math.abs(Cf) < Df._Smallnum ? 0 : Cf / Uf,
          Tf = Math.abs(wf) < Df._Smallnum ? 0 : wf / Jf,
          Of = ef.l.Wk[4];
        Ef.scaleToRef(Tf, Of);
        const kf = ef.l.Wk[5];
        Lf.scaleToRef(rf, kf), kf.addInPlace(af);
        const Kf = ef.l.Wk[6];
        kf.subtractToRef(Of, Kf);
        return Tf > 0 && Tf <= this.length && Kf.lengthSquared() < If * If ? kf.length() : -1
      }
      update(ff, tf, If, bf, Lf, nf, Ef) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Df._RayDistant || (Df._RayDistant = Df.Zero()), Df._RayDistant.unprojectRayToRef(ff, tf, If, bf, ef.e.IdentityReadOnly, nf, Ef);
          const af = ef.l.Matrix[0];
          Lf.invertToRef(af), Df.TransformToRef(Df._RayDistant, af, this)
        } else this.unprojectRayToRef(ff, tf, If, bf, Lf, nf, Ef);
        return this
      }
      static Zero() {
        return new Df(ef.o.Zero(), ef.o.Zero())
      }
      static CreateNew(ff, tf, If, bf, ef, Lf, nf) {
        return Df.Zero().update(ff, tf, If, bf, ef, Lf, nf)
      }
      static CreateNewFromTo(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ef.e.IdentityReadOnly;
        const bf = new Df(new ef.o(0, 0, 0), new ef.o(0, 0, 0));
        return Df.CreateFromToToRef(ff, tf, bf, If)
      }
      static CreateFromToToRef(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ef.e.IdentityReadOnly;
        If.origin.Bx(ff);
        const Lf = tf.subtractToRef(ff, If.direction),
          nf = Math.sqrt(Lf.x * Lf.x + Lf.y * Lf.y + Lf.z * Lf.z);
        return If.length = nf, If.direction.normalize(), Df.TransformToRef(If, bf, If)
      }
      static Transform(ff, tf) {
        const If = new Df(new ef.o(0, 0, 0), new ef.o(0, 0, 0));
        return Df.TransformToRef(ff, tf, If), If
      }
      static TransformToRef(ff, tf, If) {
        ef.o.TransformCoordinatesToRef(ff.origin, tf, If.origin), ef.o.TransformNormalToRef(ff.direction, tf, If.direction), If.length = ff.length, If.epsilon = ff.epsilon;
        const bf = If.direction,
          Lf = bf.length();
        if (0 !== Lf && 1 !== Lf) {
          const ff = 1 / Lf;
          bf.x *= ff, bf.y *= ff, bf.z *= ff, If.length *= Lf
        }
        return If
      }
      unprojectRayToRef(ff, tf, If, bf, Lf, nf, Ef) {
        const df = ef.l.Matrix[0];
        Lf.multiplyToRef(nf, df), df.multiplyToRef(Ef, df), df.invert();
        const sf = af.c.LastCreatedEngine,
          Df = ef.l.Wk[0];
        Df.x = ff / If * 2 - 1, Df.y = -(tf / bf * 2 - 1), Df.z = sf?.Kx ? 1 : sf?.isNDCHalfZRange ? 0 : -1;
        const zf = ef.l.Wk[1].Ptf(Df.x, Df.y, 1 - 1e-8),
          uf = ef.l.Wk[2],
          Xf = ef.l.Wk[3];
        ef.o.TransformCoordinatesToRef(Df, df, uf), ef.o.TransformCoordinatesToRef(zf, df, Xf), this.origin.Bx(uf), Xf.subtractToRef(uf, this.direction), this.direction.normalize()
      }
    }

    function zf(ff, tf, If, bf, ef) {
      let Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const nf = Df.Zero();
      return uf(ff, tf, If, bf, nf, ef, Lf), nf
    }

    function uf(ff, tf, If, bf, Lf, nf) {
      let Ef = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        af = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const df = ff.mC();
      if (!nf && !(nf = ff.activeCamera) && !(nf = ff.cameraToUseForPointers)) return ff;
      const sf = nf.viewport,
        Df = df.getRenderHeight(),
        {
          x: zf,
          y: uf,
          width: Xf,
          height: of
        } = sf.toGlobal(df.getRenderWidth(), Df),
        Cf = 1 / df.getHardwareScalingLevel();
      return tf = tf * Cf - zf, If = If * Cf - (Df - uf - of), Lf.update(tf, If, Xf, of, bf || ef.e.IdentityReadOnly, Ef ? ef.e.IdentityReadOnly : nf.getViewMatrix(), nf.getProjectionMatrix(), af), ff
    }

    function Xf(ff, tf, If, bf) {
      const ef = Df.Zero();
      return of(ff, tf, If, ef, bf), ef
    }

    function of(ff, tf, If, bf, Lf) {
      if (!Ef.e) return ff;
      const nf = ff.mC();
      if (!Lf && !(Lf = ff.activeCamera) && !(Lf = ff.cameraToUseForPointers)) throw new Error("Active camera not set");
      const af = Lf.viewport,
        df = nf.getRenderHeight(),
        {
          x: sf,
          y: Df,
          width: zf,
          height: uf
        } = af.toGlobal(nf.getRenderWidth(), df),
        Xf = ef.e.Identity(),
        of = 1 / nf.getHardwareScalingLevel();
      return tf = tf * of - sf, If = If * of - (df - Df - uf), bf.update(tf, If, zf, uf, Xf, Xf, Lf.getProjectionMatrix()), ff
    }

    function Cf(ff, tf, If, bf, ef, Lf, nf, Ef) {
      return wf(ff, If, bf, tf(bf, If.enableDistantPicking), ef, Lf, nf, Ef)
    }

    function wf(ff, tf, If, bf, ef, Lf, nf, Ef) {
      const af = tf.intersects(bf, ef, nf, Lf, If, Ef);
      return af && af.hit ? !ef && null != ff && af.UD >= ff.UD ? null : af : null
    }

    function Uf(ff, tf) {
      return "InstancedLinesMesh" === ff || "LinesMesh" === ff ? tf.intersectionThreshold : 0
    }

    function Jf(ff) {
      const tf = ff.getClassName();
      if ("GreasedLineMesh" === tf) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const If = ff.rawBoundingInfo;
      return {
        rawBoundingInfo: If,
        intersectionThreshold: If ? Uf(tf, ff) : 0
      }
    }

    function rf(ff, tf, If, bf, ef) {
      const Lf = ff(If, tf.enableDistantPicking);
      return Lf.intersectsSphere(bf.VIf, ef) && Lf.intersectsBox(bf.boundingBox, ef) ? Lf : null
    }

    function Tf(ff, tf, If, bf, Lf, nf) {
      let af = null;
      const df = !!(ff.activeCameras && ff.activeCameras.length > 1 && ff.cameraToUseForPointers !== ff.activeCamera),
        Df = ff.cameraToUseForPointers || ff.activeCamera,
        zf = sf.internalPickerForMesh || Cf,
        uf = zf === Cf;
      for (let Ef = 0; Ef < ff.meshes.length; Ef++) {
        const sf = ff.meshes[Ef];
        if (If) {
          if (!If(sf, -1)) continue
        } else if (!sf.isEnabled() || !sf.isVisible || !sf.Uy) continue;
        const Xf = df && sf.isWorldMatrixCameraDependent(),
          of = sf.computeWorldMatrix(Xf, Df);
        if (sf.hasThinInstances && sf.Jbf) {
          const ff = zf(af, tf, sf, of, !0, !0, nf);
          if (ff) {
            if (Lf) return ff;
            const {
              rawBoundingInfo: Ef,
              intersectionThreshold: df
            } = Jf(sf), Df = sf._thinInstanceDataStorage.matrixData;
            if (Df) {
              const ff = ef.l.Matrix[0],
                Xf = ef.l.Matrix[1],
                Cf = Math.min(sf.Tbf, Df.length >> 4);
              for (let Uf = 0; Uf < Cf; Uf++) {
                if (If && !If(sf, Uf)) continue;
                ef.e.FromArrayToRef(Df, Uf << 4, ff), ff.multiplyToRef(of, Xf);
                const Cf = uf && Ef ? rf(tf, sf, Xf, Ef, df) : null;
                if (uf && Ef && !Cf) continue;
                const Jf = uf && Cf ? wf(af, sf, Xf, Cf, bf, Lf, nf, !0) : zf(af, tf, sf, Xf, bf, Lf, nf, !0);
                if (Jf && (af = Jf, af.thinInstanceIndex = Uf, bf)) return af
              }
            }
          }
        } else {
          const ff = zf(af, tf, sf, of, bf, Lf, nf);
          if (ff && (af = ff, bf)) return af
        }
      }
      return af || new Ef.e
    }

    function Of(ff, tf, If, bf) {
      if (!Ef.e) return null;
      const Lf = [],
        nf = !!(ff.activeCameras && ff.activeCameras.length > 1 && ff.cameraToUseForPointers !== ff.activeCamera),
        af = ff.cameraToUseForPointers || ff.activeCamera,
        df = sf.internalPickerForMesh || Cf,
        Df = df === Cf;
      for (let Ef = 0; Ef < ff.meshes.length; Ef++) {
        const sf = ff.meshes[Ef];
        if (If) {
          if (!If(sf, -1)) continue
        } else if (!sf.isEnabled() || !sf.isVisible || !sf.Uy) continue;
        const zf = nf && sf.isWorldMatrixCameraDependent(),
          uf = sf.computeWorldMatrix(zf, af);
        if (sf.hasThinInstances && sf.Jbf) {
          if (df(null, tf, sf, uf, !0, !0, bf)) {
            const {
              rawBoundingInfo: ff,
              intersectionThreshold: nf
            } = Jf(sf), Ef = sf._thinInstanceDataStorage.matrixData;
            if (Ef) {
              const af = ef.l.Matrix[0],
                zf = ef.l.Matrix[1],
                Xf = Math.min(sf.Tbf, Ef.length >> 4);
              for (let of = 0; of < Xf; of ++) {
                if (If && !If(sf, of)) continue;
                ef.e.FromArrayToRef(Ef, of << 4, af), af.multiplyToRef(uf, zf);
                const Xf = Df && ff ? rf(tf, sf, zf, ff, nf) : null;
                if (Df && ff && !Xf) continue;
                const Cf = Df && Xf ? wf(null, sf, zf, Xf, !1, !1, bf, !0) : df(null, tf, sf, zf, !1, !1, bf, !0);
                Cf && (Cf.thinInstanceIndex = of, Lf.push(Cf))
              }
            }
          }
        } else {
          const ff = df(null, tf, sf, uf, !1, !1, bf);
          ff && Lf.push(ff)
        }
      }
      return Lf
    }

    function kf(ff, tf, If, bf, Lf, nf) {
      if (!Ef.e) return null;
      const af = Tf(ff, (bf => (ff._tempPickingRay || (ff._tempPickingRay = Df.Zero()), uf(ff, tf, If, bf, ff._tempPickingRay, nf || null), ff._tempPickingRay)), bf, Lf, !0);
      return af && (af.ray = zf(ff, tf, If, ef.e.Identity(), nf || null)), af
    }

    function Kf(ff, tf, If, bf, Lf, nf, Ef) {
      const af = Tf(ff, ((bf, ef) => (ff._tempPickingRay || (ff._tempPickingRay = Df.Zero()), uf(ff, tf, If, bf, ff._tempPickingRay, nf || null, !1, ef), ff._tempPickingRay)), bf, Lf, !1, Ef);
      return af && (af.ray = zf(ff, tf, If, ef.e.Identity(), nf || null)), af
    }

    function lf(ff, tf, If, bf, Lf) {
      const nf = Tf(ff, (If => (ff._pickWithRayInverseMatrix || (ff._pickWithRayInverseMatrix = ef.e.Identity()), If.invertToRef(ff._pickWithRayInverseMatrix), ff._cachedRayForTransform || (ff._cachedRayForTransform = Df.Zero()), Df.TransformToRef(tf, ff._pickWithRayInverseMatrix, ff._cachedRayForTransform), ff._cachedRayForTransform)), If, bf, !1, Lf);
      return nf && (nf.ray = tf), nf
    }

    function Bf(ff, tf, If, bf, ef, Lf) {
      return Of(ff, (bf => zf(ff, tf, If, bf, ef || null)), bf, Lf)
    }

    function Qf(ff, tf, If, bf) {
      return Of(ff, (If => (ff._pickWithRayInverseMatrix || (ff._pickWithRayInverseMatrix = ef.e.Identity()), If.invertToRef(ff._pickWithRayInverseMatrix), ff._cachedRayForTransform || (ff._cachedRayForTransform = Df.Zero()), Df.TransformToRef(tf, ff._pickWithRayInverseMatrix, ff._cachedRayForTransform), ff._cachedRayForTransform)), If, bf)
    }

    function Yf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        bf = arguments.length > 3 ? arguments[3] : void 0,
        Lf = arguments.length > 4 ? arguments[4] : void 0;
      bf || (bf = ff.getWorldMatrix()), tf.length = If, Lf ? tf.origin.Bx(Lf) : tf.origin.Bx(ff.position);
      const nf = ef.l.Wk[2];
      nf.set(0, 0, ff._scene.useRightHandedSystem ? -1 : 1);
      const Ef = ef.l.Wk[3];
      return ef.o.TransformNormalToRef(nf, bf, Ef), ef.o.NormalizeToRef(Ef, tf.direction), tf
    }

    function Af(ff, tf) {
      tf && (tf.prototype.getForwardRay = function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          tf = arguments.length > 1 ? arguments[1] : void 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        return Yf(this, new Df(ef.o.Zero(), ef.o.Zero(), ff), ff, tf, If)
      }, tf.prototype.getForwardRayToRef = function(ff) {
        return Yf(this, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ff && (df.c._IsPickingAvailable = !0, ff.prototype.createPickingRay = function(ff, tf, If, bf) {
        return zf(this, ff, tf, If, bf, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Df._TmpVector3 = (0, Lf.c)(6, ef.o.Zero), Df._RayDistant = Df.Zero(), Df._Smallnum = 1e-8, Df._Rayl = 1e9
  },
  63998: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf.s
    });
    var bf = If(41434),
      ef = If(41564),
      Lf = If(64e3);
    let nf = !1;
    nf || (nf = !0, (0, Lf.b)(bf.e, ef.d), bf.e.prototype.createPickingRayToRef = function(ff, tf, If, bf, ef) {
      let nf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ef = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Lf.e)(this, ff, tf, If, bf, ef, nf, Ef)
    }, bf.e.prototype.createPickingRayInCameraSpace = function(ff, tf, If) {
      return (0, Lf.d)(this, ff, tf, If)
    }, bf.e.prototype.createPickingRayInCameraSpaceToRef = function(ff, tf, If, bf) {
      return (0, Lf.c)(this, ff, tf, If, bf)
    }, bf.e.prototype.pickWithBoundingInfo = function(ff, tf, If, bf, ef) {
      return (0, Lf.i)(this, ff, tf, If, bf, ef)
    }, bf.e.prototype.wz = function(ff, tf, If, bf, ef, nf) {
      let Ef = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Lf.q)(this, ff, tf, If, bf, ef, nf, Ef)
    }, bf.e.prototype.pickWithRay = function(ff, tf, If, bf) {
      return (0, Lf.m)(this, ff, tf, If, bf)
    }, bf.e.prototype.multiPick = function(ff, tf, If, bf, ef) {
      return (0, Lf.h)(this, ff, tf, If, bf, ef)
    }, bf.e.prototype.multiPickWithRay = function(ff, tf, If) {
      return (0, Lf.g)(this, ff, tf, If)
    })
  },
  64046: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    class bf {}
    bf.AUTOSAMPLERSUFFIX = "Sampler", bf.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", bf.ALPHA_DISABLE = 0, bf.ALPHA_ADD = 1, bf.ALPHA_COMBINE = 2, bf.ALPHA_SUBTRACT = 3, bf.ALPHA_MULTIPLY = 4, bf.ALPHA_MAXIMIZED = 5, bf.ALPHA_ONEONE = 6, bf.ALPHA_PREMULTIPLIED = 7, bf.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, bf.ALPHA_INTERPOLATE = 9, bf.ALPHA_SCREENMODE = 10, bf.ALPHA_ONEONE_ONEONE = 11, bf.ALPHA_ALPHATOCOLOR = 12, bf.ALPHA_REVERSEONEMINUS = 13, bf.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, bf.ALPHA_ONEONE_ONEZERO = 15, bf.ALPHA_EXCLUSION = 16, bf.ALPHA_LAYER_ACCUMULATE = 17, bf.ALPHA_MIN = 18, bf.ALPHA_MAX = 19, bf.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, bf.ALPHA_REPLACE_COLOR = 21, bf.ALPHA_EQUATION_ADD = 0, bf.ALPHA_EQUATION_SUBSTRACT = 1, bf.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, bf.ALPHA_EQUATION_MAX = 3, bf.ALPHA_EQUATION_MIN = 4, bf.ALPHA_EQUATION_DARKEN = 5, bf.DELAYLOADSTATE_NONE = 0, bf.DELAYLOADSTATE_LOADED = 1, bf.DELAYLOADSTATE_LOADING = 2, bf.DELAYLOADSTATE_NOTLOADED = 4, bf.NEVER = 512, bf.ALWAYS = 519, bf.LESS = 513, bf.EQUAL = 514, bf.LEQUAL = 515, bf.GREATER = 516, bf.GEQUAL = 518, bf.NOTEQUAL = 517, bf.KEEP = 7680, bf.ZERO = 0, bf.REPLACE = 7681, bf.INCR = 7682, bf.DECR = 7683, bf.INVERT = 5386, bf.INCR_WRAP = 34055, bf.DECR_WRAP = 34056, bf.TEXTURE_CLAMP_ADDRESSMODE = 0, bf.TEXTURE_WRAP_ADDRESSMODE = 1, bf.TEXTURE_MIRROR_ADDRESSMODE = 2, bf.TEXTURE_REPETITION_NONE = 0, bf.TEXTURE_REPETITION_NOISE_BLEND = 1, bf.TEXTURE_REPETITION_HEX_TILING = 2, bf.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, bf.TEXTURE_REPETITION_VORONOI_BOMBING = 4, bf.TEXTURE_CREATIONFLAG_STORAGE = 1, bf.TEXTUREFORMAT_ALPHA = 0, bf.TEXTUREFORMAT_LUMINANCE = 1, bf.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, bf.TEXTUREFORMAT_RGB = 4, bf.TEXTUREFORMAT_RGBA = 5, bf.TEXTUREFORMAT_RED = 6, bf.TEXTUREFORMAT_R = 6, bf.TEXTUREFORMAT_R16_UNORM = 33322, bf.TEXTUREFORMAT_RG16_UNORM = 33324, bf.TEXTUREFORMAT_RGB16_UNORM = 32852, bf.TEXTUREFORMAT_RGBA16_UNORM = 32859, bf.TEXTUREFORMAT_R16_SNORM = 36760, bf.TEXTUREFORMAT_RG16_SNORM = 36761, bf.TEXTUREFORMAT_RGB16_SNORM = 36762, bf.TEXTUREFORMAT_RGBA16_SNORM = 36763, bf.TEXTUREFORMAT_RG = 7, bf.TEXTUREFORMAT_RED_INTEGER = 8, bf.TEXTUREFORMAT_R_INTEGER = 8, bf.TEXTUREFORMAT_RG_INTEGER = 9, bf.TEXTUREFORMAT_RGB_INTEGER = 10, bf.TEXTUREFORMAT_RGBA_INTEGER = 11, bf.TEXTUREFORMAT_BGRA = 12, bf.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, bf.TEXTUREFORMAT_DEPTH32_FLOAT = 14, bf.TEXTUREFORMAT_DEPTH16 = 15, bf.TEXTUREFORMAT_DEPTH24 = 16, bf.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, bf.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, bf.TEXTUREFORMAT_STENCIL8 = 19, bf.TEXTUREFORMAT_UNDEFINED = 4294967295, bf.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, bf.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, bf.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, bf.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, bf.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, bf.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, bf.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, bf.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, bf.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, bf.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, bf.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, bf.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, bf.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, bf.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, bf.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, bf.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, bf.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, bf.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, bf.TEXTURETYPE_UNSIGNED_BYTE = 0, bf.TEXTURETYPE_UNSIGNED_INT = 0, bf.TEXTURETYPE_FLOAT = 1, bf.TEXTURETYPE_HALF_FLOAT = 2, bf.TEXTURETYPE_BYTE = 3, bf.TEXTURETYPE_SHORT = 4, bf.TEXTURETYPE_UNSIGNED_SHORT = 5, bf.TEXTURETYPE_INT = 6, bf.TEXTURETYPE_UNSIGNED_INTEGER = 7, bf.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, bf.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, bf.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, bf.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, bf.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, bf.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, bf.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, bf.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, bf.TEXTURETYPE_UNDEFINED = 16, bf.TEXTURE_2D = 3553, bf.TEXTURE_2D_ARRAY = 35866, bf.TEXTURE_CUBE_MAP = 34067, bf.TEXTURE_CUBE_MAP_ARRAY = 3735928559, bf.TEXTURE_3D = 32879, bf.TEXTURE_NEAREST_SAMPLINGMODE = 1, bf.TEXTURE_NEAREST_NEAREST = 1, bf.TEXTURE_BILINEAR_SAMPLINGMODE = 2, bf.TEXTURE_LINEAR_LINEAR = 2, bf.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, bf.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, bf.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, bf.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, bf.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, bf.TEXTURE_NEAREST_LINEAR = 7, bf.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, bf.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, bf.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, bf.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, bf.TEXTURE_LINEAR_NEAREST = 12, bf.TEXTURE_EXPLICIT_MODE = 0, bf.TEXTURE_SPHERICAL_MODE = 1, bf.TEXTURE_PLANAR_MODE = 2, bf.TEXTURE_CUBIC_MODE = 3, bf.TEXTURE_PROJECTION_MODE = 4, bf.TEXTURE_SKYBOX_MODE = 5, bf.TEXTURE_INVCUBIC_MODE = 6, bf.TEXTURE_EQUIRECTANGULAR_MODE = 7, bf.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, bf.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, bf.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, bf.TEXTURE_FILTERING_QUALITY_HIGH = 64, bf.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, bf.TEXTURE_FILTERING_QUALITY_LOW = 8, bf.SCALEMODE_FLOOR = 1, bf.SCALEMODE_NEAREST = 2, bf.SCALEMODE_CEILING = 3, bf.MATERIAL_TextureDirtyFlag = 1, bf.MATERIAL_LightDirtyFlag = 2, bf.MATERIAL_FresnelDirtyFlag = 4, bf.MATERIAL_AttributesDirtyFlag = 8, bf.MATERIAL_MiscDirtyFlag = 16, bf.MATERIAL_PrePassDirtyFlag = 32, bf.MATERIAL_ImageProcessingDirtyFlag = 64, bf.MATERIAL_AllDirtyFlag = 127, bf.MATERIAL_TriangleFillMode = 0, bf.MATERIAL_WireFrameFillMode = 1, bf.MATERIAL_PointFillMode = 2, bf.MATERIAL_PointListDrawMode = 3, bf.MATERIAL_LineListDrawMode = 4, bf.MATERIAL_LineLoopDrawMode = 5, bf.MATERIAL_LineStripDrawMode = 6, bf.MATERIAL_TriangleStripDrawMode = 7, bf.MATERIAL_TriangleFanDrawMode = 8, bf.MATERIAL_ClockWiseSideOrientation = 0, bf.MATERIAL_CounterClockWiseSideOrientation = 1, bf.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, bf.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, bf.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, bf.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, bf.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, bf.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, bf.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, bf.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, bf.ACTION_NothingTrigger = 0, bf.ACTION_OnPickTrigger = 1, bf.ACTION_OnLeftPickTrigger = 2, bf.ACTION_OnRightPickTrigger = 3, bf.ACTION_OnCenterPickTrigger = 4, bf.ACTION_OnPickDownTrigger = 5, bf.ACTION_OnDoublePickTrigger = 6, bf.ACTION_OnPickUpTrigger = 7, bf.ACTION_OnPickOutTrigger = 16, bf.ACTION_OnLongPressTrigger = 8, bf.ACTION_OnPointerOverTrigger = 9, bf.ACTION_OnPointerOutTrigger = 10, bf.ACTION_OnEveryFrameTrigger = 11, bf.ACTION_OnIntersectionEnterTrigger = 12, bf.ACTION_OnIntersectionExitTrigger = 13, bf.ACTION_OnKeyDownTrigger = 14, bf.ACTION_OnKeyUpTrigger = 15, bf.PARTICLES_BILLBOARDMODE_Y = 2, bf.PARTICLES_BILLBOARDMODE_ALL = 7, bf.PARTICLES_BILLBOARDMODE_STRETCHED = 8, bf.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, bf.MESHES_CULLINGSTRATEGY_STANDARD = 0, bf.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, bf.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, bf.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, bf.SCENELOADER_NO_LOGGING = 0, bf.SCENELOADER_MINIMAL_LOGGING = 1, bf.SCENELOADER_SUMMARY_LOGGING = 2, bf.SCENELOADER_DETAILED_LOGGING = 3, bf.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, bf.PREPASS_POSITION_TEXTURE_TYPE = 1, bf.PREPASS_VELOCITY_TEXTURE_TYPE = 2, bf.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, bf.PREPASS_COLOR_TEXTURE_TYPE = 4, bf.PREPASS_DEPTH_TEXTURE_TYPE = 5, bf.PREPASS_NORMAL_TEXTURE_TYPE = 6, bf.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, bf.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, bf.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, bf.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, bf.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, bf.PREPASS_ALBEDO_TEXTURE_TYPE = 12, bf.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, bf.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, bf.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, bf.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, bf.BUFFER_CREATIONFLAG_READ = 1, bf.BUFFER_CREATIONFLAG_WRITE = 2, bf.BUFFER_CREATIONFLAG_READWRITE = 3, bf.BUFFER_CREATIONFLAG_UNIFORM = 4, bf.BUFFER_CREATIONFLAG_VERTEX = 8, bf.BUFFER_CREATIONFLAG_INDEX = 16, bf.BUFFER_CREATIONFLAG_STORAGE = 32, bf.BUFFER_CREATIONFLAG_INDIRECT = 64, bf.RENDERPASS_MAIN = 0, bf.INPUT_ALT_KEY = 18, bf.INPUT_CTRL_KEY = 17, bf.INPUT_META_KEY1 = 91, bf.INPUT_META_KEY2 = 92, bf.INPUT_META_KEY3 = 93, bf.INPUT_SHIFT_KEY = 16, bf.SNAPSHOTRENDERING_STANDARD = 0, bf.SNAPSHOTRENDERING_FAST = 1, bf.PERSPECTIVE_CAMERA = 0, bf.ORTHOGRAPHIC_CAMERA = 1, bf.FOVMODE_VERTICAL_FIXED = 0, bf.FOVMODE_HORIZONTAL_FIXED = 1, bf.RIG_MODE_NONE = 0, bf.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, bf.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, bf.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, bf.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, bf.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, bf.RIG_MODE_VR = 20, bf.RIG_MODE_CUSTOM = 22, bf.MAX_SUPPORTED_UV_SETS = 6, bf.GL_ALPHA_EQUATION_ADD = 32774, bf.GL_ALPHA_EQUATION_MIN = 32775, bf.GL_ALPHA_EQUATION_MAX = 32776, bf.GL_ALPHA_EQUATION_SUBTRACT = 32778, bf.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, bf.GL_ALPHA_FUNCTION_SRC = 768, bf.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, bf.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, bf.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, bf.GL_ALPHA_FUNCTION_DST_ALPHA = 772, bf.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, bf.GL_ALPHA_FUNCTION_DST_COLOR = 774, bf.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, bf.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, bf.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, bf.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, bf.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, bf.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, bf.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, bf.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, bf.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, bf.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, bf.SnippetUrl = "https://snippet.babylonjs.com", bf.FOGMODE_NONE = 0, bf.FOGMODE_EXP = 1, bf.FOGMODE_EXP2 = 2, bf.FOGMODE_LINEAR = 3, bf.BYTE = 5120, bf.UNSIGNED_BYTE = 5121, bf.SHORT = 5122, bf.UNSIGNED_SHORT = 5123, bf.INT = 5124, bf.UNSIGNED_INT = 5125, bf.FLOAT = 5126, bf.HALF_FLOAT = 5131, bf.PositionKind = "position", bf.NormalKind = "normal", bf.TangentKind = "tangent", bf.UVKind = "uv", bf.UV2Kind = "uv2", bf.UV3Kind = "uv3", bf.UV4Kind = "uv4", bf.UV5Kind = "uv5", bf.UV6Kind = "uv6", bf.ColorKind = "color", bf.ColorInstanceKind = "instanceColor", bf.MatricesIndicesKind = "matricesIndices", bf.MatricesWeightsKind = "matricesWeights", bf.MatricesIndicesExtraKind = "matricesIndicesExtra", bf.MatricesWeightsExtraKind = "matricesWeightsExtra", bf.ANIMATIONTYPE_FLOAT = 0, bf.ANIMATIONTYPE_VECTOR3 = 1, bf.ANIMATIONTYPE_QUATERNION = 2, bf.ANIMATIONTYPE_MATRIX = 3, bf.ANIMATIONTYPE_COLOR3 = 4, bf.ANIMATIONTYPE_COLOR4 = 7, bf.ANIMATIONTYPE_VECTOR2 = 5, bf.ANIMATIONTYPE_SIZE = 6, bf.ShadowMinZ = 0, bf.ShadowMaxZ = 1e4, bf.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, bf.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  64007: (ff, tf, If) => {
    If.d(tf, {
      c: () => Df
    });
    var bf = If(41363),
      ef = If(41365),
      Lf = If(41332),
      nf = If(41607),
      Ef = If(41581);
    let af = (() => {
      var ff;
      let tf, If, af, df, sf = nf.d,
        Df = [];
      return ff = class extends sf {
        constructor() {
          super(...arguments), this._position = (0, bf.l)(this, Df), this._needProjectionMatrixCompute = !0, this._viewMatrix = Lf.e.Identity(), this._projectionMatrix = Lf.e.Identity()
        }
        _setPosition(ff) {
          this._position = ff
        }
        get position() {
          return this._position
        }
        set position(ff) {
          this._setPosition(ff)
        }
        _setDirection(ff) {
          this._direction = ff
        }
        get direction() {
          return this._direction
        }
        set direction(ff) {
          this._setDirection(ff)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(ff) {
          this._shadowMinZ = ff, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(ff) {
          this._shadowMaxZ = ff, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Lf.o.Zero()), Lf.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Lf.o.Zero()), Lf.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(ff) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(ff) {
          return this.direction = Lf.o.Normalize(ff.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ff = Lf.o.Cross(this.direction, Ef.e.Y),
            tf = Lf.o.Cross(ff, this.direction);
          return Lf.o.RotationFromAxis(ff, tf, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = Lf.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ff) {
          return !ff && this.isSynchronized() ? (this._currentRenderId = this.pW().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Bx(this.position), this._worldMatrix || (this._worldMatrix = Lf.e.Identity()), Lf.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ff) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ff?.minZ || 0
        }
        getDepthMaxZ(ff) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ff?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ff, tf, If) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(tf, If, ff) : this._setDefaultShadowProjectionMatrix(ff, tf, If), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ff) {
          const tf = Lf.l.Wk[0];
          let If = this.position;
          this.computeTransformedInformation() && (If = this.transformedPosition), Lf.o.NormalizeToRef(this.getShadowDirection(ff), tf), 1 === Math.abs(Lf.o.Dot(tf, Lf.o.Up())) && (tf.z = 1e-13);
          const bf = Lf.l.Wk[1];
          return If.addToRef(tf, bf), Lf.e.LookAtLHToRef(If, bf, Lf.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ff, tf) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ff ?? this._viewMatrix, tf ?? []), this._projectionMatrix
        }
      }, (() => {
        const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(sf[Symbol.metadata] ?? null) : void 0;
        tf = [(0, ef.I)()], If = [(0, ef.I)()], af = [(0, ef.J)()], df = [(0, ef.J)()], (0, bf.j)(ff, null, tf, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ff => "position" in ff,
            get: ff => ff.position
          },
          metadata: Lf
        }, null, Df), (0, bf.j)(ff, null, If, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ff => "direction" in ff,
            get: ff => ff.direction
          },
          metadata: Lf
        }, null, Df), (0, bf.j)(ff, null, af, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ff => "shadowMinZ" in ff,
            get: ff => ff.shadowMinZ
          },
          metadata: Lf
        }, null, Df), (0, bf.j)(ff, null, df, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ff => "shadowMaxZ" in ff,
            get: ff => ff.shadowMaxZ
          },
          metadata: Lf
        }, null, Df), Lf && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Lf
        })
      })(), ff
    })();
    var df = If(41570),
      sf = If(41357);
    let Df = (() => {
        var ff;
        let tf, If, Ef, df, sf, Df, zf, uf, Xf = af,
          of = [],
          Cf = [],
          wf = [],
          Uf = [],
          Jf = [],
          rf = [],
          Tf = [],
          Of = [],
          kf = [],
          Kf = [],
          lf = [],
          Bf = [],
          Qf = [];
        return ff = class extends Xf {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(ff) {
            this._shadowFrustumSize = ff, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(ff) {
            this._shadowOrthoScale = ff, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(ff) {
            this._orthoLeft = ff
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(ff) {
            this._orthoRight = ff
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(ff) {
            this._orthoTop = ff
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(ff) {
            this._orthoBottom = ff
          }
          constructor(ff, tf, If, ef) {
            super(ff, If, ef), this._shadowFrustumSize = ((0, bf.l)(this, of), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, bf.l)(this, Cf, !0), this.autoCalcShadowZBounds = ((0, bf.l)(this, wf), (0, bf.l)(this, Uf, !1)), this._orthoLeft = ((0, bf.l)(this, Jf), (0, bf.l)(this, rf, Number.MAX_VALUE)), this._orthoRight = ((0, bf.l)(this, Tf), (0, bf.l)(this, Of, Number.MIN_VALUE)), this._orthoTop = ((0, bf.l)(this, kf), (0, bf.l)(this, Kf, Number.MIN_VALUE)), this._orthoBottom = ((0, bf.l)(this, lf), (0, bf.l)(this, Bf, Number.MAX_VALUE)), (0, bf.l)(this, Qf), this.position = tf.scale(-1), this.direction = tf
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return nf.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ff, tf, If) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ff) : this._setDefaultAutoExtendShadowProjectionMatrix(ff, tf, If)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ff) {
            const tf = this.pW().activeCamera;
            Lf.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : tf ? tf.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tf ? tf.maxZ : 1e4, ff, this.pW().mC().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ff, tf, If) {
            const bf = this.pW().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ff = Lf.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let bf = Number.MAX_VALUE,
                ef = -Number.MAX_VALUE;
              for (let nf = 0; nf < If.length; nf++) {
                const Ef = If[nf];
                if (!Ef) continue;
                const af = Ef.FW().boundingBox;
                for (let If = 0; If < af.vectorsWorld.length; If++) Lf.o.TransformCoordinatesToRef(af.vectorsWorld[If], tf, ff), ff.x < this._orthoLeft && (this._orthoLeft = ff.x), ff.y < this._orthoBottom && (this._orthoBottom = ff.y), ff.x > this._orthoRight && (this._orthoRight = ff.x), ff.y > this._orthoTop && (this._orthoTop = ff.y), this.autoCalcShadowZBounds && (ff.z < bf && (bf = ff.z), ff.z > ef && (ef = ff.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = bf, this._shadowMaxZ = ef)
            }
            const ef = this._orthoRight - this._orthoLeft,
              nf = this._orthoTop - this._orthoBottom,
              Ef = void 0 !== this.shadowMinZ ? this.shadowMinZ : bf?.minZ || 0,
              af = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : bf?.maxZ || 1e4,
              df = this.pW().mC().Kx;
            Lf.e.OrthoOffCenterLHToRef(this._orthoLeft - ef * this.shadowOrthoScale, this._orthoRight + ef * this.shadowOrthoScale, this._orthoBottom - nf * this.shadowOrthoScale, this._orthoTop + nf * this.shadowOrthoScale, df ? af : Ef, df ? Ef : af, ff, this.pW().mC().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ff, tf) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, tf), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, tf), this)
          }
          transferToNodeMaterialEffect(ff, tf) {
            return this.computeTransformedInformation() ? (ff.setFloat3(tf, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ff.setFloat3(tf, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ff) {
            const tf = this._scene.mC();
            return !tf.Kx && tf.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ff) {
            const tf = this._scene.mC();
            return tf.Kx && tf.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ff, tf) {
            ff["DIRLIGHT" + tf] = !0
          }
        }, (() => {
          const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xf[Symbol.metadata] ?? null) : void 0;
          tf = [(0, ef.J)()], If = [(0, ef.J)()], Ef = [(0, ef.J)()], df = [(0, ef.J)()], sf = [(0, ef.J)("orthoLeft")], Df = [(0, ef.J)("orthoRight")], zf = [(0, ef.J)("orthoTop")], uf = [(0, ef.J)("orthoBottom")], (0, bf.j)(ff, null, tf, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ff => "shadowFrustumSize" in ff,
              get: ff => ff.shadowFrustumSize
            },
            metadata: Lf
          }, null, of), (0, bf.j)(ff, null, If, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ff => "shadowOrthoScale" in ff,
              get: ff => ff.shadowOrthoScale
            },
            metadata: Lf
          }, null, of), (0, bf.j)(null, null, Ef, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ff => "autoUpdateExtends" in ff,
              get: ff => ff.autoUpdateExtends,
              set: (ff, tf) => {
                ff.autoUpdateExtends = tf
              }
            },
            metadata: Lf
          }, Cf, wf), (0, bf.j)(null, null, df, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ff => "autoCalcShadowZBounds" in ff,
              get: ff => ff.autoCalcShadowZBounds,
              set: (ff, tf) => {
                ff.autoCalcShadowZBounds = tf
              }
            },
            metadata: Lf
          }, Uf, Jf), (0, bf.j)(null, null, sf, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ff => "_orthoLeft" in ff,
              get: ff => ff._orthoLeft,
              set: (ff, tf) => {
                ff._orthoLeft = tf
              }
            },
            metadata: Lf
          }, rf, Tf), (0, bf.j)(null, null, Df, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ff => "_orthoRight" in ff,
              get: ff => ff._orthoRight,
              set: (ff, tf) => {
                ff._orthoRight = tf
              }
            },
            metadata: Lf
          }, Of, kf), (0, bf.j)(null, null, zf, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ff => "_orthoTop" in ff,
              get: ff => ff._orthoTop,
              set: (ff, tf) => {
                ff._orthoTop = tf
              }
            },
            metadata: Lf
          }, Kf, lf), (0, bf.j)(null, null, uf, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ff => "_orthoBottom" in ff,
              get: ff => ff._orthoBottom,
              set: (ff, tf) => {
                ff._orthoBottom = tf
              }
            },
            metadata: Lf
          }, Bf, Qf), Lf && Object.defineProperty(ff, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Lf
          })
        })(), ff
      })(),
      zf = !1;
    zf || (zf = !0, df.d.AddNodeConstructor("Light_Type_1", ((ff, tf) => () => new Df(ff, Lf.o.Zero(), tf))), (0, sf.d)("BABYLON.DirectionalLight", Df))
  },
  64033: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(43400);
    class ef extends bf.d {
      constructor(ff, tf, If, ef, Lf) {
        let nf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ef = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          af = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          df = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          sf = arguments.length > 9 ? arguments[9] : void 0,
          Df = arguments.length > 10 ? arguments[10] : void 0,
          zf = arguments.length > 11 ? arguments[11] : void 0,
          uf = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Lf, !nf, Ef, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, sf), this.format = ef, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== df || (af = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== df || (af = 1), this._texture = this._engine.createRawTexture(ff, tf, If, ef, nf, Ef, af, null, df, sf ?? 0, Df ?? !1, uf), this.wrapU = bf.d.CLAMP_ADDRESSMODE, this.wrapV = bf.d.CLAMP_ADDRESSMODE, this._waitingForData = !!zf && !ff)
      }
      update(ff) {
        this.updateMipLevel(ff, 0)
      }
      updateMipLevel(ff, tf) {
        this._getEngine().updateRawTexture(this._texture, ff, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, tf), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ff = new ef(null, this.getSize().width, this.getSize().height, this.format, this.pW(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ff._texture = this._texture, this._texture.incrementReferences(), ff
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 1, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 2, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 0, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 4, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 5, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ff, tf, If, bf) {
        return new ef(ff, tf, If, 5, bf, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ff, tf, If, Lf) {
        let nf = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ef = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          af = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bf.d.TRILINEAR_SAMPLINGMODE;
        return new ef(ff, tf, If, 6, Lf, nf, Ef, af, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ff, tf, If, Lf) {
        let nf = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ef = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          af = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bf.d.TRILINEAR_SAMPLINGMODE;
        return new ef(ff, tf, If, 6, Lf, nf, Ef, af, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  64071: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf.b
    });
    var bf = If(41771);
    (0, bf.e)()
  },
  64014: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf.e
    });
    var bf = If(41777);
    (0, bf.h)()
  },
  64026: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      f: () => Lf,
      i: () => nf,
      m: () => Ef
    });
    var bf = If(41393);
    class ef {
      constructor(ff, tf, If) {
        this.gradient = ff, this.color1 = tf, this.color2 = If
      }
      getColorToRef(ff) {
        this.color2 ? bf.f.LerpToRef(this.color1, this.color2, Math.random(), ff) : ff.Bx(this.color1)
      }
    }
    class Lf {
      constructor(ff, tf) {
        this.gradient = ff, this.color = tf
      }
    }
    class nf {
      constructor(ff, tf, If) {
        this.gradient = ff, this.factor1 = tf, this.factor2 = If
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Ef {
      static GetCurrentGradient(ff, tf, If) {
        if (tf[0].gradient > ff) return void If(tf[0], tf[0], 1);
        for (let ef = 0; ef < tf.length - 1; ef++) {
          const bf = tf[ef],
            Lf = tf[ef + 1];
          if (ff >= bf.gradient && ff <= Lf.gradient) {
            return void If(bf, Lf, (ff - bf.gradient) / (Lf.gradient - bf.gradient))
          }
        }
        const bf = tf.length - 1;
        If(tf[bf], tf[bf], 1)
      }
    }
  },
  64040: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(41332),
      ef = If(41350),
      Lf = If(41443);
    class nf {
      constructor() {
        this.direction1 = new bf.o(0, 1, 0), this.direction2 = new bf.o(0, 1, 0), this.minEmitBox = new bf.o(-.5, -.5, -.5), this.maxEmitBox = new bf.o(.5, .5, .5)
      }
      startDirectionFunction(ff, tf, If, Lf) {
        const nf = (0, ef.m)(this.direction1.x, this.direction2.x),
          Ef = (0, ef.m)(this.direction1.y, this.direction2.y),
          af = (0, ef.m)(this.direction1.z, this.direction2.z);
        if (Lf) return tf.x = nf, tf.y = Ef, void(tf.z = af);
        bf.o.TransformNormalFromFloatsToRef(nf, Ef, af, ff, tf)
      }
      startPositionFunction(ff, tf, If, Lf) {
        const nf = (0, ef.m)(this.minEmitBox.x, this.maxEmitBox.x),
          Ef = (0, ef.m)(this.minEmitBox.y, this.maxEmitBox.y),
          af = (0, ef.m)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Lf) return tf.x = nf, tf.y = Ef, void(tf.z = af);
        bf.o.TransformCoordinatesFromFloatsToRef(nf, Ef, af, ff, tf)
      }
      clone() {
        const ff = new nf;
        return Lf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2), ff.setVector3("minEmitBox", this.minEmitBox), ff.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ff) {
        ff.addUniform("direction1", 3), ff.addUniform("direction2", 3), ff.addUniform("minEmitBox", 3), ff.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff.minEmitBox = this.minEmitBox.Stf(), ff.maxEmitBox = this.maxEmitBox.Stf(), ff
      }
      parse(ff) {
        bf.o.FromArrayToRef(ff.direction1, 0, this.direction1), bf.o.FromArrayToRef(ff.direction2, 0, this.direction2), bf.o.FromArrayToRef(ff.minEmitBox, 0, this.minEmitBox), bf.o.FromArrayToRef(ff.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  64023: (ff, tf, If) => {
    If.d(tf, {
      b: () => gt
    });
    var bf = If(64026),
      ef = If(41167),
      Lf = If(41332),
      nf = If(41479),
      Ef = If(64033),
      af = If(41175),
      df = If(41618),
      sf = If(41393),
      Df = If(64040),
      zf = If(41443),
      uf = If(41350);
    class Xf {
      constructor() {
        this.direction1 = new Lf.o(0, 1, 0), this.direction2 = new Lf.o(0, 1, 0)
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(this.direction1.x, this.direction2.x),
          nf = (0, uf.m)(this.direction1.y, this.direction2.y),
          Ef = (0, uf.m)(this.direction1.z, this.direction2.z);
        bf ? tf.Ptf(ef, nf, Ef) : Lf.o.TransformNormalFromFloatsToRef(ef, nf, Ef, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        bf ? tf.Ptf(0, 0, 0) : Lf.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, ff, tf)
      }
      clone() {
        const ff = new Xf;
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ff) {
        ff.addUniform("direction1", 3), ff.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff
      }
      parse(ff) {
        Lf.o.FromArrayToRef(ff.direction1, 0, this.direction1), Lf.o.FromArrayToRef(ff.direction2, 0, this.direction2)
      }
    }
    class of {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ff, this.radiusRange = tf, this.directionRandomizer = If
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = If.position.subtract(ff.getTranslation()).normalize(),
          nf = (0, uf.m)(0, this.directionRandomizer),
          Ef = (0, uf.m)(0, this.directionRandomizer),
          af = (0, uf.m)(0, this.directionRandomizer);
        ef.x += nf, ef.y += Ef, ef.z += af, ef.normalize(), bf ? tf.Bx(ef) : Lf.o.TransformNormalFromFloatsToRef(ef.x, ef.y, ef.z, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        const ef = this.radius - (0, uf.m)(0, this.radius * this.radiusRange),
          nf = (0, uf.m)(0, 1),
          Ef = (0, uf.m)(0, 2 * Math.PI),
          af = Math.acos(2 * nf - 1),
          df = ef * Math.cos(Ef) * Math.sin(af),
          sf = ef * Math.cos(af),
          Df = ef * Math.sin(Ef) * Math.sin(af);
        bf ? tf.Ptf(df, Math.abs(sf), Df) : Lf.o.TransformCoordinatesFromFloatsToRef(df, Math.abs(sf), Df, ff, tf)
      }
      clone() {
        const ff = new of(this.radius, this.directionRandomizer);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat("radius", this.radius), ff.setFloat("radiusRange", this.radiusRange), ff.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 1), ff.addUniform("radiusRange", 1), ff.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.radius = this.radius, ff.radiusRange = this.radiusRange, ff.directionRandomizer = this.directionRandomizer, ff
      }
      parse(ff) {
        this.radius = ff.radius, this.radiusRange = ff.radiusRange, this.directionRandomizer = ff.directionRandomizer
      }
    }
    class Cf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ff, this.radiusRange = tf, this.directionRandomizer = If
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = If.position.subtract(ff.getTranslation()).normalize(),
          nf = (0, uf.m)(0, this.directionRandomizer),
          Ef = (0, uf.m)(0, this.directionRandomizer),
          af = (0, uf.m)(0, this.directionRandomizer);
        ef.x += nf, ef.y += Ef, ef.z += af, ef.normalize(), bf ? tf.Bx(ef) : Lf.o.TransformNormalFromFloatsToRef(ef.x, ef.y, ef.z, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        const ef = this.radius - (0, uf.m)(0, this.radius * this.radiusRange),
          nf = (0, uf.m)(0, 1),
          Ef = (0, uf.m)(0, 2 * Math.PI),
          af = Math.acos(2 * nf - 1),
          df = ef * Math.cos(Ef) * Math.sin(af),
          sf = ef * Math.cos(af),
          Df = ef * Math.sin(Ef) * Math.sin(af);
        bf ? tf.Ptf(df, sf, Df) : Lf.o.TransformCoordinatesFromFloatsToRef(df, sf, Df, ff, tf)
      }
      clone() {
        const ff = new Cf(this.radius, this.directionRandomizer);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat("radius", this.radius), ff.setFloat("radiusRange", this.radiusRange), ff.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 1), ff.addUniform("radiusRange", 1), ff.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.radius = this.radius, ff.radiusRange = this.radiusRange, ff.directionRandomizer = this.directionRandomizer, ff
      }
      parse(ff) {
        this.radius = ff.radius, this.radiusRange = ff.radiusRange, this.directionRandomizer = ff.directionRandomizer
      }
    }
    class wf extends Cf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Lf.o(0, 1, 0),
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0);
        super(ff), this.direction1 = tf, this.direction2 = If
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(this.direction1.x, this.direction2.x),
          nf = (0, uf.m)(this.direction1.y, this.direction2.y),
          Ef = (0, uf.m)(this.direction1.z, this.direction2.z);
        bf ? tf.Ptf(ef, nf, Ef) : Lf.o.TransformNormalFromFloatsToRef(ef, nf, Ef, ff, tf)
      }
      clone() {
        const ff = new wf(this.radius, this.direction1, this.direction2);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat("radius", this.radius), ff.setFloat("radiusRange", this.radiusRange), ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 1), ff.addUniform("radiusRange", 1), ff.addUniform("direction1", 3), ff.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const ff = super.serialize();
        return ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff
      }
      parse(ff) {
        super.parse(ff), Lf.o.FromArrayToRef(ff.direction1, 0, this.direction1), Lf.o.FromArrayToRef(ff.direction2, 0, this.direction2)
      }
    }
    class Uf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ff, this.height = tf, this.radiusRange = If, this.directionRandomizer = bf, this._tempVector = Lf.o.Zero()
      }
      startDirectionFunction(ff, tf, If, bf, ef) {
        If.position.subtractToRef(ff.getTranslation(), this._tempVector), this._tempVector.normalize(), Lf.o.TransformNormalToRef(this._tempVector, ef, this._tempVector);
        const nf = (0, uf.m)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Ef = Math.atan2(this._tempVector.x, this._tempVector.z);
        Ef += (0, uf.m)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = nf, this._tempVector.x = Math.sin(Ef), this._tempVector.z = Math.cos(Ef), this._tempVector.normalize(), bf ? tf.Bx(this._tempVector) : Lf.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(-this.height / 2, this.height / 2),
          nf = (0, uf.m)(0, 2 * Math.PI),
          Ef = (0, uf.m)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          af = Math.sqrt(Ef) * this.radius,
          df = af * Math.cos(nf),
          sf = af * Math.sin(nf);
        bf ? tf.Ptf(df, ef, sf) : Lf.o.TransformCoordinatesFromFloatsToRef(df, ef, sf, ff, tf)
      }
      clone() {
        const ff = new Uf(this.radius, this.directionRandomizer);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat("radius", this.radius), ff.setFloat("height", this.height), ff.setFloat("radiusRange", this.radiusRange), ff.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 1), ff.addUniform("height", 1), ff.addUniform("radiusRange", 1), ff.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.radius = this.radius, ff.height = this.height, ff.radiusRange = this.radiusRange, ff.directionRandomizer = this.directionRandomizer, ff
      }
      parse(ff) {
        this.radius = ff.radius, this.height = ff.height, this.radiusRange = ff.radiusRange, this.directionRandomizer = ff.directionRandomizer
      }
    }
    class Jf extends Uf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0),
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Lf.o(0, 1, 0);
        super(ff, tf, If), this.direction1 = bf, this.direction2 = ef
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(this.direction1.x, this.direction2.x),
          nf = (0, uf.m)(this.direction1.y, this.direction2.y),
          Ef = (0, uf.m)(this.direction1.z, this.direction2.z);
        bf ? tf.Ptf(ef, nf, Ef) : Lf.o.TransformNormalFromFloatsToRef(ef, nf, Ef, ff, tf)
      }
      clone() {
        const ff = new Jf(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat("radius", this.radius), ff.setFloat("height", this.height), ff.setFloat("radiusRange", this.radiusRange), ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 1), ff.addUniform("height", 1), ff.addUniform("radiusRange", 1), ff.addUniform("direction1", 3), ff.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ff = super.serialize();
        return ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff
      }
      parse(ff) {
        super.parse(ff), Lf.o.FromArrayToRef(ff.direction1, 0, this.direction1), Lf.o.FromArrayToRef(ff.direction2, 0, this.direction2)
      }
    }
    class rf {
      get radius() {
        return this._radius
      }
      set radius(ff) {
        this._radius = ff, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(ff) {
        this._angle = ff, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = If, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = tf, this.radius = ff
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = If.position.subtract(ff.getTranslation()).normalize(),
          nf = (0, uf.m)(0, this.directionRandomizer),
          Ef = (0, uf.m)(0, this.directionRandomizer),
          af = (0, uf.m)(0, this.directionRandomizer);
        ef.x += nf, ef.y += Ef, ef.z += af, ef.normalize(), bf ? tf.Bx(ef) : Lf.o.TransformNormalFromFloatsToRef(ef.x, ef.y, ef.z, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(0, 2 * Math.PI);
        let nf;
        this.emitFromSpawnPointOnly ? nf = 1e-4 : (nf = (0, uf.m)(0, this.heightRange), nf = 1 - nf * nf);
        let Ef = this._radius - (0, uf.m)(0, this._radius * this.radiusRange);
        Ef *= nf;
        const af = Ef * Math.sin(ef),
          df = Ef * Math.cos(ef),
          sf = nf * this._height;
        if (bf) return tf.x = af, tf.y = sf, void(tf.z = df);
        Lf.o.TransformCoordinatesFromFloatsToRef(af, sf, df, ff, tf)
      }
      clone() {
        const ff = new rf(this._radius, this._angle, this.directionRandomizer);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setFloat2("radius", this._radius, this.radiusRange), ff.setFloat("coneAngle", this._angle), ff.setFloat2("height", this._height, this.heightRange), ff.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ff) {
        ff.addUniform("radius", 2), ff.addUniform("coneAngle", 1), ff.addUniform("height", 2), ff.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let ff = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (ff += "\n#define CONEEMITTERSPAWNPOINT"), ff
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.radius = this._radius, ff.angle = this._angle, ff.directionRandomizer = this.directionRandomizer, ff.radiusRange = this.radiusRange, ff.heightRange = this.heightRange, ff.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, ff
      }
      parse(ff) {
        this.radius = ff.radius, this.angle = ff.angle, this.directionRandomizer = ff.directionRandomizer, this.radiusRange = void 0 !== ff.radiusRange ? ff.radiusRange : 1, this.heightRange = void 0 !== ff.heightRange ? ff.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== ff.emitFromSpawnPointOnly && ff.emitFromSpawnPointOnly
      }
    }
    class Tf extends rf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0),
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0);
        super(ff, tf), this.direction1 = If, this.direction2 = bf
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = (0, uf.m)(this.direction1.x, this.direction2.x),
          nf = (0, uf.m)(this.direction1.y, this.direction2.y),
          Ef = (0, uf.m)(this.direction1.z, this.direction2.z);
        bf ? tf.Ptf(ef, nf, Ef) : Lf.o.TransformNormalFromFloatsToRef(ef, nf, Ef, ff, tf)
      }
      clone() {
        const ff = new Tf(this.radius, this.angle, this.direction1, this.direction2);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        super.applyToShader(ff), ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ff) {
        super.buildUniformLayout(ff), ff.addUniform("direction1", 3), ff.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const ff = super.serialize();
        return ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff
      }
      parse(ff) {
        super.parse(ff), Lf.o.FromArrayToRef(ff.direction1, 0, this.direction1), Lf.o.FromArrayToRef(ff.direction2, 0, this.direction2)
      }
    }
    class Of {
      get mesh() {
        return this._mesh
      }
      set mesh(ff) {
        this._mesh !== ff && (this._mesh = ff, ff ? (this._indices = ff.abf(), this._positions = ff.getVerticesData(nf.l.PositionKind), this._normals = ff.getVerticesData(nf.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Lf.o.Zero(), this._mesh = null, this.direction1 = new Lf.o(0, 1, 0), this.direction2 = new Lf.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ff
      }
      startDirectionFunction(ff, tf, If, bf) {
        if (this.useMeshNormalsForDirection && this._normals) return void Lf.o.TransformNormalToRef(this._storedNormal, ff, tf);
        const ef = (0, uf.m)(this.direction1.x, this.direction2.x),
          nf = (0, uf.m)(this.direction1.y, this.direction2.y),
          Ef = (0, uf.m)(this.direction1.z, this.direction2.z);
        bf ? tf.Ptf(ef, nf, Ef) : Lf.o.TransformNormalFromFloatsToRef(ef, nf, Ef, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        if (!this._indices || !this._positions) return;
        const ef = 3 * (Math.random() * (this._indices.length / 3) | 0),
          nf = Math.random(),
          Ef = Math.random() * (1 - nf),
          af = 1 - nf - Ef,
          df = this._indices[ef],
          sf = this._indices[ef + 1],
          Df = this._indices[ef + 2],
          zf = Lf.l.Wk[0],
          uf = Lf.l.Wk[1],
          Xf = Lf.l.Wk[2],
          of = Lf.l.Wk[3];
        Lf.o.FromArrayToRef(this._positions, 3 * df, zf), Lf.o.FromArrayToRef(this._positions, 3 * sf, uf), Lf.o.FromArrayToRef(this._positions, 3 * Df, Xf), of.x = nf * zf.x + Ef * uf.x + af * Xf.x, of.y = nf * zf.y + Ef * uf.y + af * Xf.y, of.z = nf * zf.z + Ef * uf.z + af * Xf.z, bf ? tf.Ptf(of.x, of.y, of.z) : Lf.o.TransformCoordinatesFromFloatsToRef(of.x, of.y, of.z, ff, tf), this.useMeshNormalsForDirection && this._normals && (Lf.o.FromArrayToRef(this._normals, 3 * df, zf), Lf.o.FromArrayToRef(this._normals, 3 * sf, uf), Lf.o.FromArrayToRef(this._normals, 3 * Df, Xf), this._storedNormal.x = nf * zf.x + Ef * uf.x + af * Xf.x, this._storedNormal.y = nf * zf.y + Ef * uf.y + af * Xf.y, this._storedNormal.z = nf * zf.z + Ef * uf.z + af * Xf.z)
      }
      clone() {
        const ff = new Of(this.mesh);
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {
        ff.setVector3("direction1", this.direction1), ff.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ff) {
        ff.addUniform("direction1", 3), ff.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.direction1 = this.direction1.Stf(), ff.direction2 = this.direction2.Stf(), ff.meshId = this.mesh?.id, ff.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ff
      }
      parse(ff, tf) {
        Lf.o.FromArrayToRef(ff.direction1, 0, this.direction1), Lf.o.FromArrayToRef(ff.direction2, 0, this.direction2), ff.meshId && tf && (this.mesh = tf.getLastMeshById(ff.meshId)), this.useMeshNormalsForDirection = ff.useMeshNormalsForDirection
      }
    }
    class kf {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ff) {
        this._targetStopDuration !== ff && (this._targetStopDuration = ff)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ff) {
        this._noiseTexture !== ff && (this._noiseTexture = ff, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(ff) {
        this._attractors.push(ff)
      }
      removeAttractor(ff) {
        const tf = this._attractors.indexOf(ff); - 1 !== tf && this._attractors.splice(tf, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ff) {
        this._animationSheetEnabled !== ff && (this._animationSheetEnabled = ff)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(ff) {
        this._isAnimationSheetEnabled != ff && (this._isAnimationSheetEnabled = ff, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(ff) {
        this._useLogarithmicDepth = ff && this.pW().mC().getCaps().fragmentDepthSupported
      }
      pW() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ff) {
        switch (ff) {
          case kf.BLENDMODE_MULTIPLYADD:
            return;
          case kf.BLENDMODE_ADD:
            ff = 1;
            break;
          case kf.BLENDMODE_ONEONE:
            ff = 6;
            break;
          case kf.BLENDMODE_STANDARD:
            ff = 2;
            break;
          case kf.BLENDMODE_MULTIPLY:
            ff = 4;
            break;
          case kf.BLENDMODE_SUBTRACT:
            ff = 3
        }
        this._engine.setAlphaMode(ff)
      }
      getDragGradients() {
        return this._dragGradients
      }
      getLimitVelocityGradients() {
        return this._limitVelocityGradients
      }
      getColorGradients() {
        return this._colorGradients
      }
      getSizeGradients() {
        return this._sizeGradients
      }
      getColorRemapGradients() {
        return this._colorRemapGradients
      }
      getAlphaRemapGradients() {
        return this._alphaRemapGradients
      }
      getLifeTimeGradients() {
        return this._lifeTimeGradients
      }
      getAngularSpeedGradients() {
        return this._angularSpeedGradients
      }
      getVelocityGradients() {
        return this._velocityGradients
      }
      getStartSizeGradients() {
        return this._startSizeGradients
      }
      getEmitRateGradients() {
        return this._emitRateGradients
      }
      addEmitRateGradient(ff, tf, If) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ff, tf, If), this
      }
      removeEmitRateGradient(ff) {
        return this._removeFactorGradient(this._emitRateGradients, ff), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Lf.o.Zero()
      }
      set direction1(ff) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ff)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Lf.o.Zero()
      }
      set direction2(ff) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ff)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Lf.o.Zero()
      }
      set minEmitBox(ff) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ff)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Lf.o.Zero()
      }
      set maxEmitBox(ff) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = ff)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(ff) {
        this._billboardMode !== ff && (this._billboardMode = ff, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(ff) {
        this._isBillboardBased !== ff && (this._isBillboardBased = ff, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(ff) {
        this._attachImageProcessingConfiguration(ff)
      }
      _attachImageProcessingConfiguration(ff) {
        ff !== this._imageProcessingConfiguration && (!ff && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = ff)
      }
      _reset() {}
      _addFactorGradient(ff, tf, If, ef) {
        const Lf = new bf.i(tf, If, ef);
        ff.push(Lf), ff.sort(((ff, tf) => ff.gradient < tf.gradient ? -1 : ff.gradient > tf.gradient ? 1 : 0))
      }
      _removeFactorGradient(ff, tf) {
        if (!ff) return;
        let If = 0;
        for (const bf of ff) {
          if (bf.gradient === tf) {
            ff.splice(If, 1);
            break
          }
          If++
        }
      }
      _removeGradientAndTexture(ff, tf, If) {
        if (!tf) return this;
        let bf = 0;
        for (const ef of tf) {
          if (ef.gradient === ff) {
            tf.splice(bf, 1);
            break
          }
          bf++
        }
        return If && If.dispose(), this
      }
      constructor(ff) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Lf.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Lf.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = kf.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Lf.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Lf.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Lf.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new sf.f(1, 1, 1, 1), this.color2 = new sf.f(1, 1, 1, 1), this.colorDead = new sf.f(0, 0, 0, 1), this.textureMask = new sf.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new df.c, this.id = ff, this.name = ff
      }
      createPointEmitter(ff, tf) {
        const If = function(ff, tf) {
          const If = new Xf;
          return If.direction1 = ff, If.direction2 = tf, If
        }(ff, tf);
        return this.particleEmitterType = If, If
      }
      createHemisphericEmitter() {
        const ff = function() {
          return new of(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ff, ff
      }
      createSphereEmitter() {
        const ff = function() {
          return new Cf(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ff, ff
      }
      createDirectedSphereEmitter() {
        const ff = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Lf.o(0, 1, 0),
            If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0);
          return new wf(ff, tf, If)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Lf.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0));
        return this.particleEmitterType = ff, ff
      }
      createCylinderEmitter() {
        const ff = function() {
          return new Uf(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ff, ff
      }
      createDirectedCylinderEmitter() {
        const ff = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0),
            ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Lf.o(0, 1, 0);
          return new Jf(ff, tf, If, bf, ef)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Lf.o(0, 1, 0));
        return this.particleEmitterType = ff, ff
      }
      createConeEmitter() {
        const ff = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new rf(ff, tf)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ff, ff
      }
      createDirectedConeEmitter() {
        const ff = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0),
            bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0);
          return new Tf(ff, tf, If, bf)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lf.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lf.o(0, 1, 0));
        return this.particleEmitterType = ff, ff
      }
      createBoxEmitter(ff, tf, If, bf) {
        const ef = new Df.c;
        return this.particleEmitterType = ef, this.direction1 = ff, this.direction2 = tf, this.minEmitBox = If, this.maxEmitBox = bf, ef
      }
      createMeshEmitter() {
        const ff = function() {
          return new Of(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ff, ff
      }
    }
    kf.BLENDMODE_ONEONE = 0, kf.BLENDMODE_STANDARD = 1, kf.BLENDMODE_ADD = 2, kf.BLENDMODE_MULTIPLY = 3, kf.BLENDMODE_MULTIPLYADD = 4, kf.BLENDMODE_SUBTRACT = -1;
    class Kf {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new sf.f(0, 0, 0, 0), this.currentColor2 = new sf.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Lf.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class lf {
      constructor(ff) {
        this.particleSystem = ff, this.position = Lf.o.Zero(), this.direction = Lf.o.Zero(), this.color = new sf.f(0, 0, 0, 0), this.colorStep = new sf.f(0, 0, 0, 0), this.initialColor = new sf.f(0, 0, 0, 0), this.colorDead = new sf.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Lf.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Kf, this.id = lf._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ff = this.age,
          tf = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === tf ? (tf = 1, ff = this._properties.randomCellOffset) : ff += this._properties.randomCellOffset);
        const If = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let bf;
        bf = this._properties.initialSpriteCellLoop ? (0, uf.b)(ff * tf % this.lifeTime / this.lifeTime) : (0, uf.b)(ff * tf / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + bf * If | 0
      }
      _inheritParticleInfoToSubEmitter(ff) {
        if (ff.particleSystem.emitter.position) {
          const tf = ff.particleSystem.emitter;
          if (tf.position.Bx(this.position), ff.inheritDirection) {
            const ff = Lf.l.Wk[0];
            this.direction.normalizeToRef(ff), tf.setDirection(ff, 0, Math.PI / 2)
          }
        } else {
          ff.particleSystem.emitter.Bx(this.position)
        }
        this.direction.scaleToRef(ff.inheritedVelocityAmount / 2, Lf.l.Wk[0]), ff.particleSystem._inheritedVelocityOffset.Bx(Lf.l.Wk[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ff of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ff)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = lf._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ff) {
        ff.position.Bx(this.position), this._properties.initialDirection ? ff._properties.initialDirection ? ff._properties.initialDirection.Bx(this._properties.initialDirection) : ff._properties.initialDirection = this._properties.initialDirection.clone() : ff._properties.initialDirection = null, ff.direction.Bx(this.direction), this._properties.localPosition && (ff._properties.localPosition ? ff._properties.localPosition.Bx(this._properties.localPosition) : ff._properties.localPosition = this._properties.localPosition.clone()), ff.color.Bx(this.color), ff.colorStep.Bx(this.colorStep), ff.initialColor.Bx(this.initialColor), ff.colorDead.Bx(this.colorDead), ff.lifeTime = this.lifeTime, ff.age = this.age, ff._properties.randomCellOffset = this._properties.randomCellOffset, ff.size = this.size, ff.scale.Bx(this.scale), ff.angle = this.angle, ff.angularSpeed = this.angularSpeed, ff.particleSystem = this.particleSystem, ff.cellIndex = this.cellIndex, ff.id = this.id, ff._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ff._properties.currentColorGradient = this._properties.currentColorGradient, ff._properties.currentColor1.Bx(this._properties.currentColor1), ff._properties.currentColor2.Bx(this._properties.currentColor2)), this._properties.currentSizeGradient && (ff._properties.currentSizeGradient = this._properties.currentSizeGradient, ff._properties.currentSize1 = this._properties.currentSize1, ff._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ff._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ff._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ff._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ff._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ff._properties.currentVelocity1 = this._properties.currentVelocity1, ff._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ff._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ff._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ff._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ff._properties.currentDragGradient = this._properties.currentDragGradient, ff._properties.currentDrag1 = this._properties.currentDrag1, ff._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ff._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ff._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ff._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ff.remapData && this.remapData ? ff.remapData.Bx(this.remapData) : ff.remapData = new Lf.p(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ff._properties.randomNoiseCoordinates1 && ff._properties.randomNoiseCoordinates2 ? (ff._properties.randomNoiseCoordinates1.Bx(this._properties.randomNoiseCoordinates1), ff._properties.randomNoiseCoordinates2.Bx(this._properties.randomNoiseCoordinates2)) : (ff._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ff._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ff.metadata = this.metadata
      }
    }
    lf._Count = 0;
    var Bf = If(42452);
    class Qf {
      get currentFrame() {
        return this._currentFrame
      }
      get _evaluatedFrom() {
        return this._playbackFrom
      }
      get _evaluatedTo() {
        return this._playbackTo
      }
      get _evaluatedProgress() {
        return this._playbackProgress
      }
      get _evaluatedSyncRoot() {
        return this._playbackSyncRoot
      }
      get _evaluatedJump() {
        return this._playbackJumped
      }
      get weight() {
        return this._weight
      }
      get currentValue() {
        return this._currentValue
      }
      get targetPath() {
        return this._targetPath
      }
      get target() {
        return this._currentActiveTarget
      }
      get isAdditive() {
        return this._host && this._host.isAdditive
      }
      constructor(ff, tf, If, bf) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = tf, this.bD = ff, this._scene = If, this._host = bf, this._activeTargets = [], tf._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            fn: this._getCorrectLoopMode()
          }, this._animation.dataType === Bf.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Lf.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ff = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ff)
        }
        if (this.bD instanceof Array) {
          let ff = 0;
          for (const tf of this.bD) this._preparePath(tf, ff), this._getOriginalValues(ff), ff++;
          this._targetIsArray = !0
        } else this._preparePath(this.bD), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const ef = tf.getEvents();
        if (ef && ef.length > 0)
          for (const Lf of ef) this._events.push(Lf._clone());
        this._enableBlending = ff && ff.animationPropertiesOverride ? ff.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = this._animation.targetPropertyPath;
        if (If.length > 1) {
          let bf = ff;
          for (let ff = 0; ff < If.length - 1; ff++) {
            const tf = If[ff];
            if (bf = bf[tf], void 0 === bf) throw new Error(`Invalid property (${tf}) in property path (${If.join(".")})`)
          }
          this._targetPath = If[If.length - 1], this._activeTargets[tf] = bf
        } else this._targetPath = If[0], this._activeTargets[tf] = ff;
        if (void 0 === this._activeTargets[tf][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${If.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.bD instanceof Array) {
            let ff = 0;
            for (const tf of this.bD) void 0 !== this._originalValue[ff] && this._setValue(tf, this._activeTargets[ff], this._originalValue[ff], -1, ff), ff++
          } else void 0 !== this._originalValue[0] && this._setValue(this.bD, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let ff = 0; ff < this._events.length; ff++) this._events[ff].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const ff = this._animation.runtimeAnimations.indexOf(this);
        ff > -1 && this._animation.runtimeAnimations.splice(ff, 1)
      }
      setValue(ff, tf) {
        if (this._targetIsArray)
          for (let If = 0; If < this.bD.length; If++) {
            const bf = this.bD[If];
            this._setValue(bf, this._activeTargets[If], ff, tf, If)
          } else this._setValue(this.bD, this._directTarget, ff, tf, 0)
      }
      _getOriginalValues() {
        let ff, tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const If = this._activeTargets[tf];
        if (Bf.e.InheritOriginalValueFromActiveAnimations) {
          const ff = this._scene._activeAnimatables;
          for (let bf = 0; bf < ff.length; bf++) {
            const ef = ff[bf]._runtimeAnimations;
            for (let ff = 0; ff < ef.length; ff++) {
              const bf = ef[ff];
              if (bf !== this && bf._targetPath === this._targetPath)
                for (let ff = 0; ff < bf._activeTargets.length; ff++)
                  if (bf._activeTargets[ff] === If && void 0 !== bf._originalValue[ff]) return void(bf._originalValue[ff] && bf._originalValue[ff].clone ? this._originalValue[tf] = bf._originalValue[ff].clone() : this._originalValue[tf] = bf._originalValue[ff])
            }
          }
        }
        ff = If.getLocalMatrix && "_matrix" === this._targetPath ? If.getLocalMatrix() : If[this._targetPath], ff && ff.clone ? this._originalValue[tf] = ff.clone() : this._originalValue[tf] = ff
      }
      _registerTargetForLateAnimationBinding(ff, tf) {
        const If = ff.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(If), If._lateAnimationHolders || (If._lateAnimationHolders = {}), If._lateAnimationHolders[ff.targetPath] || (If._lateAnimationHolders[ff.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: tf
        }), ff.isAdditive ? (If._lateAnimationHolders[ff.targetPath].additiveAnimations.push(ff), If._lateAnimationHolders[ff.targetPath].totalAdditiveWeight += ff.weight) : (If._lateAnimationHolders[ff.targetPath].animations.push(ff), If._lateAnimationHolders[ff.targetPath].totalWeight += ff.weight)
      }
      _setValue(ff, tf, If, bf, ef) {
        const nf = this._scene._animationWrites,
          Ef = this._scene._animationWriteCount++;
        let af = nf[Ef];
        if (af || (af = nf[Ef] = {
            runtimeAnimation: this,
            target: ff,
            weight: bf,
            additive: !1,
            blendingFactor: 1,
            cz: !1
          }), af.runtimeAnimation = this, af.target = ff, af.weight = bf, af.additive = this.isAdditive, af.cz = !1, this._currentActiveTarget = tf, this._weight = bf, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ff = tf[this._targetPath];
            ff.clone ? this._originalBlendValue = ff.clone() : this._originalBlendValue = ff
          }
          this._originalBlendValue.m ? Bf.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Lf.e.DecomposeLerpToRef(this._originalBlendValue, If, this._blendingFactor, this._currentValue) : this._currentValue = Lf.e.DecomposeLerp(this._originalBlendValue, If, this._blendingFactor) : this._currentValue ? Lf.e.LerpToRef(this._originalBlendValue, If, this._blendingFactor, this._currentValue) : this._currentValue = Lf.e.Lerp(this._originalBlendValue, If, this._blendingFactor) : this._currentValue = Bf.e._UniversalLerp(this._originalBlendValue, If, this._blendingFactor);
          const bf = ff && ff.animationPropertiesOverride ? ff.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          af.blendingFactor = this._blendingFactor, this._blendingFactor += bf
        } else af.blendingFactor = 1, this._currentValue ? this._currentValue.Bx ? this._currentValue.Bx(If) : this._currentValue = If : this._currentValue = If?.clone ? If.clone() : If; - 1 !== bf ? this._registerTargetForLateAnimationBinding(this, this._originalValue[ef]) : this._animationState.fn === Bf.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[ef], tf[this._targetPath]) : tf[this._targetPath] = this._originalValue[ef] + this._currentValue : tf[this._targetPath] = this._currentValue, ff.Ibf && ff.Ibf(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.bD && this.bD.animationPropertiesOverride) {
          return "MorphTarget" === this.bD.getClassName?.() && null == this.bD._animationPropertiesOverride ? this._animation.fn : this.bD.animationPropertiesOverride.fn
        }
        return this._animation.fn
      }
      goToFrame(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const If = this._animation.getKeys();
        ff < If[0].frame ? ff = If[0].frame : ff > If[If.length - 1].frame && (ff = If[If.length - 1].frame);
        const bf = this._events;
        if (bf.length)
          for (let Lf = 0; Lf < bf.length; Lf++) bf[Lf].onlyOnce || (bf[Lf].isDone = bf[Lf].frame < ff);
        this._currentFrame = ff;
        const ef = this._animation._interpolate(ff, this._animationState);
        this.setValue(ef, tf)
      }
      _prepareForSpeedRatioChange(ff) {
        const tf = this._previousElapsedTime * (this._animation.framePerSecond * ff) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - tf
      }
      animate(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const nf = this._animation,
          Ef = nf.targetPropertyPath;
        if (!Ef || Ef.length < 1) return this._stopped = !0, !1;
        let af, df = !0;
        const sf = this._events;
        let Df;
        if (this._coreRuntimeAnimation) Df = If - tf, af = this._coreRuntimeAnimation.currentFrame, this._currentFrame = af, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Lf;
          (tf < this._minFrame || tf > this._maxFrame) && (tf = this._minFrame), (If < this._minFrame || If > this._maxFrame) && (If = this._maxFrame), Df = If - tf;
          let Ef = ff * (nf.framePerSecond * ef) / 1e3 + this._absoluteFrameOffset,
            zf = 0,
            uf = !1;
          const Xf = bf && this._animationState.fn === Bf.e.ANIMATIONLOOPMODE_YOYO;
          if (Xf) {
            const ff = (Ef - tf) / Df,
              If = Math.sin(ff * Math.PI);
            Ef = Math.abs(If) * Df + tf;
            const bf = If >= 0 ? 1 : -1;
            this._yoyoDirection !== bf && (uf = !0), this._yoyoDirection = bf
          }
          if (this._previousElapsedTime = ff, this._previousAbsoluteFrame = Ef, !bf && If >= tf && (Ef >= Df && ef > 0 || Ef <= 0 && ef < 0)) df = !1, zf = nf.evaluate(If);
          else if (!bf && tf >= If && (Ef <= Df && ef < 0 || Ef >= 0 && ef > 0)) df = !1, zf = nf.evaluate(tf);
          else if (this._animationState.fn !== Bf.e.ANIMATIONLOOPMODE_CYCLE) {
            const ff = If.toString() + tf.toString();
            if (!this._offsetsCache[ff]) {
              this._animationState.repeatCount = 0, this._animationState.fn = Bf.e.ANIMATIONLOOPMODE_CYCLE;
              const bf = nf._interpolate(tf, this._animationState),
                ef = nf._interpolate(If, this._animationState);
              switch (this._animationState.fn = this._getCorrectLoopMode(), nf.dataType) {
                case Bf.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ff] = ef - bf;
                  break;
                case Bf.e.ANIMATIONTYPE_QUATERNION:
                case Bf.e.ANIMATIONTYPE_VECTOR3:
                case Bf.e.ANIMATIONTYPE_VECTOR2:
                case Bf.e.ANIMATIONTYPE_SIZE:
                case Bf.e.ANIMATIONTYPE_COLOR3:
                case Bf.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ff] = ef.subtract(bf)
              }
              this._highLimitsCache[ff] = ef
            }
            zf = this._highLimitsCache[ff], Lf = this._offsetsCache[ff]
          }
          if (void 0 === Lf) switch (nf.dataType) {
            case Bf.e.ANIMATIONTYPE_FLOAT:
              Lf = 0;
              break;
            case Bf.e.ANIMATIONTYPE_QUATERNION:
              Lf = Bf.o;
              break;
            case Bf.e.ANIMATIONTYPE_VECTOR3:
              Lf = Bf.v;
              break;
            case Bf.e.ANIMATIONTYPE_VECTOR2:
              Lf = Bf.s;
              break;
            case Bf.e.ANIMATIONTYPE_SIZE:
              Lf = Bf.r;
              break;
            case Bf.e.ANIMATIONTYPE_COLOR3:
              Lf = Bf.i;
              break;
            case Bf.e.ANIMATIONTYPE_COLOR4:
              Lf = Bf.l
          }
          const of = this._host ? this._host.syncRoot : null;
          let Cf, wf = this._playbackFrames,
            Uf = !1;
          if (of) {
            const ff = of.toFrame - of.fromFrame,
              If = of.masterFrame,
              bf = (If - of.fromFrame) / ff;
            af = tf + Df * bf;
            const ef = of.getAnimations()[0];
            if (ef && 0 !== ff) {
              const ff = Df * bf,
                tf = ef._playbackTo - ef._playbackFrom;
              if (0 !== tf && ef._playbackFrom <= of.fromFrame && ef._playbackTo >= of.toFrame) {
                wf = Df * Math.round((ef._playbackFrames - (ef._currentFrame - ef._playbackFrom)) / tf) + ff
              } else Uf = (If - this._playbackSyncMasterFrame) * (ef._playbackFrames - this._playbackSyncMasterPlayed) < 0, wf = ff;
              Uf = Uf || ef._playbackJumped, this._playbackSyncMasterPlayed = ef._playbackFrames, this._playbackSyncMasterFrame = If
            }
          } else af = Ef > 0 && tf > If || Ef < 0 && tf < If ? df && 0 !== Df ? If + Ef % Df : tf : df && 0 !== Df ? tf + Ef % Df : If;
          if (!Xf && (ef > 0 && this.currentFrame > af || ef < 0 && this.currentFrame < af) || Xf && uf) {
            this._onLoop();
            for (let ff = 0; ff < sf.length; ff++) sf[ff].onlyOnce || (sf[ff].isDone = !1);
            this._animationState.key = ef > 0 ? 0 : nf.getKeys().length - 1
          }
          if (this._currentFrame = af, this._animationState.repeatCount = 0 === Df ? 0 : Ef / Df | 0, this._animationState.highLimitValue = zf, this._animationState.offsetValue = Lf, this._playbackFrom = tf, this._playbackTo = If, this._playbackJumped = Uf, this._playbackSyncRoot = of, of) Cf = wf;
          else if (df) Cf = Xf ? af === tf && Ef === If ? Df : af - tf : Ef;
          else {
            const ff = 0 !== Df ? Math.floor(this._playbackFrames / Df) : 0;
            Cf = (af === If ? ff + 1 : ff) * Df
          }
          this._playbackFrames = Cf, this._playbackProgress = this._animationState.fn === Bf.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Df : Cf
        }
        const zf = nf._interpolate(af, this._animationState);
        if (this.setValue(zf, Lf), sf.length)
          for (let uf = 0; uf < sf.length; uf++)
            if (Df >= 0 && af >= sf[uf].frame && sf[uf].frame >= tf || Df < 0 && af <= sf[uf].frame && sf[uf].frame <= tf) {
              const ff = sf[uf];
              ff.isDone || (ff.onlyOnce && (sf.splice(uf, 1), uf--), ff.isDone = !0, ff.action(af))
            } return df || (this._stopped = !0), df
      }
    }
    var Yf = If(41259);
    class Af {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(ff) {
        this._weight = -1 !== ff ? Math.min(Math.max(ff, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(ff) {
        for (let tf = 0; tf < this._runtimeAnimations.length; tf++) {
          this._runtimeAnimations[tf]._prepareForSpeedRatioChange(ff)
        }
        this._speedRatio = ff, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ef = arguments.length > 6 ? arguments[6] : void 0,
          af = arguments.length > 7 ? arguments[7] : void 0,
          df = arguments.length > 8 ? arguments[8] : void 0,
          sf = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Df = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = tf, this.fromFrame = If, this.toFrame = bf, this.loopAnimation = Lf, this.onAnimationEnd = Ef, this.onAnimationLoop = df, this.isAdditive = sf, this.playOrder = Df, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.fD = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new ef.e, this.onAnimationLoopObservable = new ef.e, this._scene = ff, af && this.appendAnimations(tf, af), this._speedRatio = nf, ff._activeAnimatables.push(this)
      }
      syncWith(ff) {
        if (this._syncRoot = ff, ff) {
          const ff = this._scene._activeAnimatables.indexOf(this);
          ff > -1 && (this._scene._activeAnimatables.splice(ff, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(ff, tf) {
        for (let If = 0; If < tf.length; If++) {
          const bf = tf[If],
            ef = new Qf(ff, bf, this._scene, this);
          ef._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(ef)
        }
      }
      getAnimationByTargetProperty(ff) {
        const tf = this._runtimeAnimations;
        for (let If = 0; If < tf.length; If++)
          if (tf[If].animation.targetProperty === ff) return tf[If].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ff) {
        const tf = this._runtimeAnimations;
        for (let If = 0; If < tf.length; If++)
          if (tf[If].animation.targetProperty === ff) return tf[If];
        return null
      }
      reset() {
        const ff = this._runtimeAnimations;
        for (let tf = 0; tf < ff.length; tf++) ff[tf].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ff) {
        const tf = this._runtimeAnimations;
        for (let If = 0; If < tf.length; If++) tf[If].animation.enableBlending = !0, tf[If].animation.blendingSpeed = ff
      }
      disableBlending() {
        const ff = this._runtimeAnimations;
        for (let tf = 0; tf < ff.length; tf++) ff[tf].animation.enableBlending = !1
      }
      goToFrame(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this._runtimeAnimations;
        if (If[0]) {
          const tf = If[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? If[0].currentFrame;
          const bf = 0 === this.speedRatio ? 0 : (ff - this._frameToSyncFromJump) / tf * 1e3 / this.speedRatio;
          this._manualJumpDelay = -bf
        }
        for (let bf = 0; bf < If.length; bf++) If[bf].goToFrame(ff, tf ? this._weight : -1);
        this._goToFrame = ff
      }
      get paused() {
        return this.fD
      }
      pause() {
        this.fD || (this.fD = !0)
      }
      restart() {
        this.fD = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ff || tf) {
          const ef = this._scene._activeAnimatables.indexOf(this);
          if (ef > -1) {
            const Lf = this._runtimeAnimations;
            for (let If = Lf.length - 1; If >= 0; If--) {
              const bf = Lf[If];
              ff && bf.animation.name != ff || (tf && !tf(bf.target) || (bf.dispose(), Lf.splice(If, 1)))
            }
            0 == Lf.length && (If || this._scene._activeAnimatables.splice(ef, 1), bf || this._raiseOnAnimationEnd())
          }
        } else {
          const ff = this._scene._activeAnimatables.indexOf(this);
          if (ff > -1) {
            If || this._scene._activeAnimatables.splice(ff, 1);
            const tf = this._runtimeAnimations;
            for (let ff = 0; ff < tf.length; ff++) tf[ff].dispose();
            this._runtimeAnimations.length = 0, bf || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((ff => {
          this.onAnimationEndObservable.add((() => {
            ff(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(ff) {
        if (this.fD) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ff), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ff, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ff - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Af.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let tf = !1;
        const If = this._runtimeAnimations;
        let bf;
        for (bf = 0; bf < If.length; bf++) {
          const ef = If[bf].animate(ff - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          tf = tf || ef
        }
        if (this.animationStarted = tf, !tf) {
          if (this.disposeOnEnd)
            for (bf = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(bf, 1), bf = 0; bf < If.length; bf++) If[bf].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return tf
      }
    }

    function Sf(ff) {
      if (0 === ff.totalWeight && 0 === ff.totalAdditiveWeight) return ff.originalValue;
      let tf = 1;
      const If = Lf.l.Wk[0],
        bf = Lf.l.Wk[1],
        ef = Lf.l.Quaternion[0];
      let nf = 0;
      const Ef = ff.animations[0],
        af = ff.originalValue;
      let df, sf = !1;
      if (ff.totalWeight < 1) df = 1 - ff.totalWeight, af.decompose(bf, ef, If);
      else {
        if (nf = 1, tf = ff.totalWeight, df = Ef.weight / tf, 1 == df) {
          if (!ff.totalAdditiveWeight) return Ef.currentValue;
          sf = !0
        }
        Ef.currentValue.decompose(bf, ef, If)
      }
      if (!sf) {
        bf.scaleInPlace(df), If.scaleInPlace(df), ef.scaleInPlace(df);
        for (let Ef = nf; Ef < ff.animations.length; Ef++) {
          const nf = ff.animations[Ef];
          if (0 === nf.weight) continue;
          df = nf.weight / tf;
          const af = Lf.l.Wk[2],
            sf = Lf.l.Wk[3],
            Df = Lf.l.Quaternion[1];
          nf.currentValue.decompose(sf, Df, af), sf.scaleAndAddToRef(df, bf), Df.scaleAndAddToRef(Lf.h.Dot(ef, Df) > 0 ? df : -df, ef), af.scaleAndAddToRef(df, If)
        }
        ef.normalize()
      }
      for (let zf = 0; zf < ff.additiveAnimations.length; zf++) {
        const tf = ff.additiveAnimations[zf];
        if (0 === tf.weight) continue;
        const nf = Lf.l.Wk[2],
          Ef = Lf.l.Wk[3],
          af = Lf.l.Quaternion[1];
        tf.currentValue.decompose(Ef, af, nf), Ef.multiplyToRef(bf, Ef), Lf.o.LerpToRef(bf, Ef, tf.weight, bf), ef.multiplyToRef(af, af), Lf.h.SlerpToRef(ef, af, tf.weight, ef), nf.scaleAndAddToRef(tf.weight, If)
      }
      const Df = Ef ? Ef._animationState.workValue : Lf.l.Matrix[0].clone();
      return Lf.e.ComposeToRef(bf, ef, If, Df), Df
    }

    function Vf(ff, tf) {
      if (0 === ff.totalWeight && 0 === ff.totalAdditiveWeight) return tf;
      const If = ff.animations[0],
        bf = ff.originalValue;
      let ef = tf;
      if (0 === ff.totalWeight && ff.totalAdditiveWeight > 0) ef.Bx(bf);
      else if (1 === ff.animations.length) {
        if (Lf.h.SlerpToRef(bf, If.currentValue, Math.min(1, ff.totalWeight), ef), 0 === ff.totalAdditiveWeight) return ef
      } else if (ff.animations.length > 1) {
        let If, nf, Ef = 1;
        if (ff.totalWeight < 1) {
          const tf = 1 - ff.totalWeight;
          If = [], nf = [], If.push(bf), nf.push(tf)
        } else {
          if (2 === ff.animations.length && (Lf.h.SlerpToRef(ff.animations[0].currentValue, ff.animations[1].currentValue, ff.animations[1].weight / ff.totalWeight, tf), 0 === ff.totalAdditiveWeight)) return tf;
          If = [], nf = [], Ef = ff.totalWeight
        }
        for (let tf = 0; tf < ff.animations.length; tf++) {
          const bf = ff.animations[tf];
          If.push(bf.currentValue), nf.push(bf.weight / Ef)
        }
        let af = 0;
        for (let ff = 0; ff < If.length;) ff ? (af += nf[ff], Lf.h.SlerpToRef(ef, If[ff], nf[ff] / af, ef), ff++) : (Lf.h.SlerpToRef(If[ff], If[ff + 1], nf[ff + 1] / (nf[ff] + nf[ff + 1]), tf), ef = tf, af = nf[ff] + nf[ff + 1], ff += 2)
      }
      for (let nf = 0; nf < ff.additiveAnimations.length; nf++) {
        const tf = ff.additiveAnimations[nf];
        0 !== tf.weight && (ef.multiplyToRef(tf.currentValue, Lf.l.Quaternion[0]), Lf.h.SlerpToRef(ef, Lf.l.Quaternion[0], tf.weight, ef))
      }
      return ef
    }

    function jf(ff, tf) {
      tf && (tf.prototype.copyAnimationRange = function(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Bf.e(this.name, "_matrix", ff.animations[0].framePerSecond, Bf.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Lf = ff.animations[0].getRange(tf);
        if (!Lf) return !1;
        const nf = Lf.from,
          Ef = Lf.to,
          af = ff.animations[0].getKeys(),
          df = ff.length,
          sf = ff.getParent(),
          Df = this.getParent(),
          zf = bf && sf && df && this.length && df !== this.length,
          uf = zf && Df && sf ? Df.length / sf.length : 1,
          Xf = bf && !Df && ef && (1 !== ef.x || 1 !== ef.y || 1 !== ef.z),
          of = this.animations[0].getKeys();
        let Cf, wf, Uf;
        for (let Jf = 0, rf = af.length; Jf < rf; Jf++) Cf = af[Jf], Cf.frame >= nf && Cf.frame <= Ef && (bf ? (Uf = Cf.value.clone(), zf ? (wf = Uf.getTranslation(), Uf.setTranslation(wf.scaleInPlace(uf))) : Xf && ef ? (wf = Uf.getTranslation(), Uf.setTranslation(wf.multiplyInPlace(ef))) : Uf = Cf.value) : Uf = Cf.value, of.push({
          frame: Cf.frame + If,
          value: Uf
        }));
        return this.animations[0].createRange(tf, nf + If, Ef + If), !0
      }), ff && (ff.prototype._animate = function(ff) {
        const tf = this._animationWrites,
          If = this._animationWriteCount;
        let bf = 0;
        for (let Lf = this._animationStepWriteCount; Lf < If; Lf++) {
          const ff = tf[Lf];
          ff.cz && -1 === ff.weight || (ff.cz = !0, tf[Lf] = tf[bf], tf[bf] = ff, bf++)
        }
        for (let Lf = bf; Lf < If; Lf++) {
          const ff = tf[Lf];
          ff.runtimeAnimation = null, ff.target = null
        }
        if (this._animationWriteCount = bf, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const ef = Yf.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = ef
        }
        this.deltaTime = void 0 !== ff ? ff : this.useConstantAnimationDeltaTime ? 16 : (ef - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = ef;
        const nf = this._activeAnimatables;
        if (0 === nf.length) return;
        this._animationTime += this.deltaTime;
        const Ef = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Lf = 0; Lf < nf.length; Lf++) {
          const ff = nf[Lf];
          !ff._animate(Ef) && ff.disposeOnEnd && Lf--
        }! function(ff) {
          if (ff._registeredForLateAnimationBindings.length) {
            for (let tf = 0; tf < ff._registeredForLateAnimationBindings.length; tf++) {
              const If = ff._registeredForLateAnimationBindings.data[tf];
              for (const ff in If._lateAnimationHolders) {
                const tf = If._lateAnimationHolders[ff],
                  bf = tf.animations[0],
                  ef = tf.originalValue;
                if (void 0 === ef || null === ef) continue;
                const nf = Bf.e.AllowMatrixDecomposeForInterpolation && ef.m;
                let Ef = If[ff];
                if (nf) Ef = Sf(tf);
                else if (void 0 !== ef.w) Ef = Vf(tf, Ef || Lf.h.Identity());
                else {
                  let ff = 0,
                    If = 1;
                  const Lf = bf && bf._animationState.fn === Bf.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (tf.totalWeight < 1) Ef = Lf ? ef.clone ? ef.clone() : ef : bf && ef.scale ? ef.scale(1 - tf.totalWeight) : bf ? ef * (1 - tf.totalWeight) : ef.clone ? ef.clone() : ef;
                  else if (bf) {
                    If = tf.totalWeight;
                    const nf = bf.weight / If;
                    Ef = 1 !== nf ? bf.currentValue.scale ? bf.currentValue.scale(nf) : bf.currentValue * nf : (tf.animations.length > 1 || tf.additiveAnimations.length > 0) && bf.currentValue.clone ? bf.currentValue.clone() : bf.currentValue, Lf && (Ef.addToRef ? Ef.addToRef(ef, Ef) : Ef += ef), ff = 1
                  }
                  for (let bf = ff; bf < tf.animations.length; bf++) {
                    const ff = tf.animations[bf],
                      ef = ff.weight / If;
                    ef && (ff.currentValue.scaleAndAddToRef ? ff.currentValue.scaleAndAddToRef(ef, Ef) : Ef += ff.currentValue * ef)
                  }
                  for (let bf = 0; bf < tf.additiveAnimations.length; bf++) {
                    const ff = tf.additiveAnimations[bf],
                      If = ff.weight;
                    If && (ff.currentValue.scaleAndAddToRef ? ff.currentValue.scaleAndAddToRef(If, Ef) : Ef += ff.currentValue * If)
                  }
                }
                If[ff] = Ef
              }
              If._lateAnimationHolders = {}
            }
            ff._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ff.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ff, tf) => ff.playOrder - tf.playOrder))
      }, ff.prototype.beginWeightedAnimation = function(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ef = arguments.length > 4 ? arguments[4] : void 0,
          Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          nf = arguments.length > 6 ? arguments[6] : void 0,
          Ef = arguments.length > 7 ? arguments[7] : void 0,
          af = arguments.length > 8 ? arguments[8] : void 0,
          df = arguments.length > 9 ? arguments[9] : void 0,
          sf = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Df = this.beginAnimation(ff, tf, If, ef, Lf, nf, Ef, !1, af, df, sf);
        return Df.weight = bf, Df
      }, ff.prototype.beginAnimation = function(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Lf = arguments.length > 5 ? arguments[5] : void 0,
          nf = arguments.length > 6 ? arguments[6] : void 0,
          Ef = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          af = arguments.length > 8 ? arguments[8] : void 0,
          df = arguments.length > 9 ? arguments[9] : void 0,
          sf = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (ef < 0) {
          const ff = tf;
          tf = If, If = ff, ef = -ef
        }
        tf > If && (ef = -ef), Ef && this.stopAnimation(ff, void 0, af), nf || (nf = new Af(this, ff, tf, If, bf, ef, Lf, void 0, df, sf));
        const Df = !af || af(ff);
        if (ff.animations && Df && nf.appendAnimations(ff, ff.animations), ff.getAnimatables) {
          const sf = ff.getAnimatables();
          for (let ff = 0; ff < sf.length; ff++) this.beginAnimation(sf[ff], tf, If, bf, ef, Lf, nf, Ef, af, df)
        }
        return nf.reset(), nf
      }, ff.prototype.beginHierarchyAnimation = function(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          nf = arguments.length > 6 ? arguments[6] : void 0,
          Ef = arguments.length > 7 ? arguments[7] : void 0,
          af = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          df = arguments.length > 9 ? arguments[9] : void 0,
          sf = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Df = ff.getDescendants(tf),
          zf = [];
        zf.push(this.beginAnimation(ff, If, bf, ef, Lf, nf, Ef, af, df, void 0, sf));
        for (const uf of Df) zf.push(this.beginAnimation(uf, If, bf, ef, Lf, nf, Ef, af, df, void 0, sf));
        return zf
      }, ff.prototype.beginDirectAnimation = function(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Lf < 0) {
          const ff = If;
          If = bf, bf = ff, Lf = -Lf
        }
        If > bf && (Lf = -Lf);
        return new Af(this, ff, If, bf, ef, Lf, arguments.length > 6 ? arguments[6] : void 0, tf, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ff.prototype.beginDirectHierarchyAnimation = function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        let df = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const sf = ff.getDescendants(tf),
          Df = [];
        Df.push(this.beginDirectAnimation(ff, If, bf, ef, Lf, nf, Ef, af, df));
        for (const zf of sf) Df.push(this.beginDirectAnimation(zf, If, bf, ef, Lf, nf, Ef, af, df));
        return Df
      }, ff.prototype.getAnimatableByTarget = function(ff) {
        for (let tf = 0; tf < this._activeAnimatables.length; tf++)
          if (this._activeAnimatables[tf].target === ff) return this._activeAnimatables[tf];
        return null
      }, ff.prototype.getAllAnimatablesByTarget = function(ff) {
        const tf = [];
        for (let If = 0; If < this._activeAnimatables.length; If++) this._activeAnimatables[If].target === ff && tf.push(this._activeAnimatables[If]);
        return tf
      }, ff.prototype.stopAnimation = function(ff, tf, If) {
        const bf = this.getAllAnimatablesByTarget(ff);
        for (const ef of bf) ef.stop(tf, If)
      }, ff.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ff = 0; ff < this._activeAnimatables.length; ff++) this._activeAnimatables[ff].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ff of this.animationGroups) ff.stop()
      })
    }
    Af.ProcessPausedAnimatables = !1;
    var Rf, Pf = If(41342),
      yf = If(41570),
      mf = If(41225);
    class hf extends yf.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ff) {
        (ff.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Bx(ff), this._markAsDirtyAndDecompose())
      }
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ef = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ff, tf.pW(), !1), this.name = ff, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = tf, this._localMatrix = bf?.clone() ?? Lf.e.Identity(), this._restMatrix = ef ?? this._localMatrix.clone(), this._bindMatrix = nf ?? this._localMatrix.clone(), this._index = Ef, this._absoluteMatrix = new Lf.e, this._absoluteBindMatrix = new Lf.e, this._absoluteInverseBindMatrix = new Lf.e, this._finalMatrix = new Lf.e, tf.bones.push(this), this.setParent(If, !1), this._updateAbsoluteBindMatrices()
      }
      getClassName() {
        return "Bone"
      }
      getSkeleton() {
        return this._skeleton
      }
      get parent() {
        return this._parentNode
      }
      getParent() {
        return this.parent
      }
      getChildren() {
        return this.children
      }
      getIndex() {
        return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
      }
      set parent(ff) {
        this.setParent(ff)
      }
      setParent(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ff) {
          if (this.parent) {
            const ff = this.parent.children.indexOf(this); - 1 !== ff && this.parent.children.splice(ff, 1)
          }
          this._parentNode = ff, this.parent && this.parent.children.push(this), tf && this._updateAbsoluteBindMatrices(), this.Ibf()
        }
      }
      getLocalMatrix() {
        return this._compose(), this._localMatrix
      }
      getBindMatrix() {
        return this._bindMatrix
      }
      getBaseMatrix() {
        return this.getBindMatrix()
      }
      getRestMatrix() {
        return this._restMatrix
      }
      getRestPose() {
        return this.getRestMatrix()
      }
      setRestMatrix(ff) {
        this._restMatrix.Bx(ff)
      }
      setRestPose(ff) {
        this.setRestMatrix(ff)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ff) {
        this.cbf(ff)
      }
      setBindPose(ff) {
        this.setBindMatrix(ff)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const ff = Lf.l.Wk[0],
            tf = Lf.l.Quaternion[0],
            If = Lf.l.Wk[1];
          this.getRestMatrix().decompose(ff, tf, If), this._linkedTransformNode.position.Bx(If), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Lf.h.Identity(), this._linkedTransformNode.rotationQuaternion.Bx(tf), this._linkedTransformNode.ps.Bx(ff)
        } else this._matrix = this._restMatrix
      }
      getAbsoluteInverseBindMatrix() {
        return this._absoluteInverseBindMatrix
      }
      getInvertedAbsoluteTransform() {
        return this.getAbsoluteInverseBindMatrix()
      }
      getAbsoluteMatrix() {
        return this._skeleton.computeAbsoluteMatrices(), this._absoluteMatrix
      }
      getAbsoluteTransform() {
        return this.getAbsoluteMatrix()
      }
      linkTransformNode(ff) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = ff, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.Pbf
      }
      set position(ff) {
        this._decompose(), this.Pbf.Bx(ff), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(ff) {
        this.setRotation(ff)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(ff) {
        this.setRotationQuaternion(ff)
      }
      get ps() {
        return this.getScale()
      }
      set ps(ff) {
        this.setScale(ff)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Lf.o.Zero(), this._localRotation = Lf.h.Zero(), this.Pbf = Lf.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.Pbf))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Lf.e.ComposeToRef(this._localScaling, this._localRotation, this.Pbf, this._localMatrix)) : this._needToCompose = !1)
      }
      cbf(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Bx(ff), tf && this._updateAbsoluteBindMatrices(), If ? this._matrix = ff : this.Ibf()
      }
      _updateAbsoluteBindMatrices(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ff || (ff = this._bindMatrix), this.parent ? ff.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Bx(ff), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), tf)
          for (let If = 0; If < this.children.length; If++) this.children[If]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      Ibf() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.Ibf(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.Ibf(), this._needToDecompose = !0
      }
      _updatePosition(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0,
          bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ef = this.getLocalMatrix();
        if (0 == tf) bf ? (ef.addAtIndex(12, ff.x), ef.addAtIndex(13, ff.y), ef.addAtIndex(14, ff.z)) : ef.setTranslationFromFloats(ff.x, ff.y, ff.z);
        else {
          const tf = hf._TmpMats[0],
            nf = hf._TmpVecs[0];
          this.parent ? (tf.Bx(this.parent.getAbsoluteMatrix()), If && tf.multiplyToRef(If.getWorldMatrix(), tf)) : Lf.e.IdentityToRef(tf), bf && tf.setTranslationFromFloats(0, 0, 0), tf.invert(), Lf.o.TransformCoordinatesToRef(ff, tf, nf), bf ? (ef.addAtIndex(12, nf.x), ef.addAtIndex(13, nf.y), ef.addAtIndex(14, nf.z)) : ef.setTranslationFromFloats(nf.x, nf.y, nf.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ff, tf, If, !0)
      }
      setPosition(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ff, tf, If, !1)
      }
      setAbsolutePosition(ff, tf) {
        this.setPosition(ff, 1, tf)
      }
      scale(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ef = this.getLocalMatrix(),
          nf = hf._TmpMats[0];
        Lf.e.ScalingToRef(ff, tf, If, nf), nf.multiplyToRef(ef, ef), nf.invert();
        for (const Lf of this.children) {
          const bf = Lf.getLocalMatrix();
          bf.multiplyToRef(nf, bf), bf.multiplyAtIndex(12, ff), bf.multiplyAtIndex(13, tf), bf.multiplyAtIndex(14, If), Lf._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), bf)
          for (const Lf of this.children) Lf.scale(ff, tf, If, bf)
      }
      setScale(ff) {
        this._decompose(), this._localScaling.Bx(ff), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ff) {
        this._decompose(), ff.Bx(this._localScaling)
      }
      setYawPitchRoll(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ef = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === bf) {
          const nf = hf._TmpQuat;
          return Lf.h.RotationYawPitchRollToRef(ff, tf, If, nf), void this.setRotationQuaternion(nf, bf, ef)
        }
        const nf = hf._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(nf, ef)) return;
        const Ef = hf._TmpMats[1];
        Lf.e.RotationYawPitchRollToRef(ff, tf, If, Ef), nf.multiplyToRef(Ef, Ef), this._rotateWithMatrix(Ef, bf, ef)
      }
      rotate(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 ? arguments[3] : void 0;
        const ef = hf._TmpMats[0];
        ef.setTranslationFromFloats(0, 0, 0), Lf.e.RotationAxisToRef(ff, tf, ef), this._rotateWithMatrix(ef, If, bf)
      }
      setAxisAngle(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === If) {
          const ef = hf._TmpQuat;
          return Lf.h.RotationAxisToRef(ff, tf, ef), void this.setRotationQuaternion(ef, If, bf)
        }
        const ef = hf._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ef, bf)) return;
        const nf = hf._TmpMats[1];
        Lf.e.RotationAxisToRef(ff, tf, nf), ef.multiplyToRef(nf, nf), this._rotateWithMatrix(nf, If, bf)
      }
      setRotation(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ff.y, ff.x, ff.z, tf, If)
      }
      setRotationQuaternion(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === tf) return this._decompose(), this._localRotation.Bx(ff), void this._markAsDirtyAndCompose();
        const bf = hf._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(bf, If)) return;
        const ef = hf._TmpMats[1];
        Lf.e.FromQuaternionToRef(ff, ef), bf.multiplyToRef(ef, ef), this._rotateWithMatrix(ef, tf, If)
      }
      setRotationMatrix(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === tf) {
          const bf = hf._TmpQuat;
          return Lf.h.FromRotationMatrixToRef(ff, bf), void this.setRotationQuaternion(bf, tf, If)
        }
        const bf = hf._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(bf, If)) return;
        const ef = hf._TmpMats[1];
        ef.Bx(ff), bf.multiplyToRef(ff, ef), this._rotateWithMatrix(ef, tf, If)
      }
      _rotateWithMatrix(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = this.getLocalMatrix(),
          ef = bf.m[12],
          Lf = bf.m[13],
          nf = bf.m[14],
          Ef = this.getParent(),
          af = hf._TmpMats[3],
          df = hf._TmpMats[4];
        Ef && 1 == tf ? (If ? (af.Bx(If.getWorldMatrix()), Ef.getAbsoluteMatrix().multiplyToRef(af, af)) : af.Bx(Ef.getAbsoluteMatrix()), df.Bx(af), df.invert(), bf.multiplyToRef(af, bf), bf.multiplyToRef(ff, bf), bf.multiplyToRef(df, bf)) : 1 == tf && If ? (af.Bx(If.getWorldMatrix()), df.Bx(af), df.invert(), bf.multiplyToRef(af, bf), bf.multiplyToRef(ff, bf), bf.multiplyToRef(df, bf)) : bf.multiplyToRef(ff, bf), bf.setTranslationFromFloats(ef, Lf, nf), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ff, tf) {
        const If = hf._TmpMats[2];
        return ff.Bx(this.getAbsoluteMatrix()), tf ? (ff.multiplyToRef(tf.getWorldMatrix(), ff), Lf.e.ScalingToRef(tf.ps.x, tf.ps.y, tf.ps.z, If)) : Lf.e.IdentityToRef(If), ff.invert(), !isNaN(ff.m[0]) && (If.multiplyAtIndex(0, this._scalingDeterminant), ff.multiplyToRef(If, ff), !0)
      }
      PU() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.o.Zero();
        return this.getPositionToRef(ff, tf, If), If
      }
      getPositionToRef() {
        let ff = arguments.length > 1 ? arguments[1] : void 0,
          tf = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ff = this.getLocalMatrix();
          tf.x = ff.m[12], tf.y = ff.m[13], tf.z = ff.m[14]
        } else {
          const If = hf._TmpMats[0].Bx(this.getAbsoluteMatrix());
          ff && If.multiplyToRef(ff.getWorldMatrix(), If), tf.x = If.m[12], tf.y = If.m[13], tf.z = If.m[14]
        }
      }
      getAbsolutePosition() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const tf = Lf.o.Zero();
        return this.getPositionToRef(1, ff, tf), tf
      }
      getAbsolutePositionToRef(ff, tf) {
        this.getPositionToRef(1, ff, tf)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Bx(this._localMatrix);
          const ff = this._skeleton.getPoseMatrix();
          ff && this._absoluteMatrix.multiplyToRef(ff, this._absoluteMatrix)
        }
        const ff = this.children,
          tf = ff.length;
        for (let If = 0; If < tf; If++) ff[If].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Lbf(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.o.Zero();
        return this.getDirectionToRef(ff, tf, If), If
      }
      getDirectionToRef(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = hf._TmpMats[0].Bx(this.getAbsoluteMatrix());
        tf && bf.multiplyToRef(tf.getWorldMatrix(), bf), Lf.o.TransformNormalToRef(ff, bf, If), If.normalize()
      }
      getRotation() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.o.Zero();
        return this.getRotationToRef(ff, tf, If), If
      }
      getRotationToRef() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = hf._TmpQuat;
        this.getRotationQuaternionToRef(ff, tf, bf), bf.toEulerAnglesToRef(If)
      }
      getRotationQuaternion() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.h.Identity();
        return this.getRotationQuaternionToRef(ff, tf, If), If
      }
      getRotationQuaternionToRef() {
        let ff = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tf = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), tf.Bx(this._localRotation);
        else {
          const If = hf._TmpMats[0],
            bf = this.getAbsoluteMatrix();
          ff ? bf.multiplyToRef(ff.getWorldMatrix(), If) : If.Bx(bf), If.multiplyAtIndex(0, this._scalingDeterminant), If.multiplyAtIndex(1, this._scalingDeterminant), If.multiplyAtIndex(2, this._scalingDeterminant), If.decompose(void 0, tf, void 0)
        }
      }
      getRotationMatrix() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 ? arguments[1] : void 0;
        const If = Lf.e.Identity();
        return this.getRotationMatrixToRef(ff, tf, If), If
      }
      getRotationMatrixToRef() {
        let ff = arguments.length > 1 ? arguments[1] : void 0,
          tf = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(tf);
        else {
          const If = hf._TmpMats[0],
            bf = this.getAbsoluteMatrix();
          ff ? bf.multiplyToRef(ff.getWorldMatrix(), If) : If.Bx(bf), If.multiplyAtIndex(0, this._scalingDeterminant), If.multiplyAtIndex(1, this._scalingDeterminant), If.multiplyAtIndex(2, this._scalingDeterminant), If.getRotationMatrixToRef(tf)
        }
      }
      getAbsolutePositionFromLocal(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(ff, tf, If), If
      }
      getAbsolutePositionFromLocalToRef(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = hf._TmpMats[0].Bx(this.getAbsoluteMatrix());
        tf && bf.multiplyToRef(tf.getWorldMatrix(), bf), Lf.o.TransformCoordinatesToRef(ff, bf, If)
      }
      getLocalPositionFromAbsolute(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = Lf.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ff, tf, If), If
      }
      getLocalPositionFromAbsoluteToRef(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 ? arguments[2] : void 0;
        const bf = hf._TmpMats[0].Bx(this.getAbsoluteMatrix());
        tf && bf.multiplyToRef(tf.getWorldMatrix(), bf), bf.invert(), Lf.o.TransformCoordinatesToRef(ff, bf, If)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ff = this._skeleton.bones.indexOf(this);
        if (-1 !== ff && this._skeleton.bones.splice(ff, 1), this._parentNode && this._parentNode.children) {
          const ff = this._parentNode.children,
            tf = ff.indexOf(this); - 1 !== tf && ff.splice(tf, 1)
        }
        super.dispose()
      }
    }
    hf._TmpVecs = (0, Pf.c)(2, Lf.o.Zero), hf._TmpQuat = Lf.h.Identity(), hf._TmpMats = (0, Pf.c)(5, Lf.e.Identity), (Rf = hf.prototype).copyAnimationRange ?? (Rf.copyAnimationRange = (0, mf.f)("Bone", "copyAnimationRange"));
    var vf = If(41434);
    let Nf = !1;
    var Gf = If(41311),
      Zf = If(41670),
      xf = If(41679),
      Mf = If(41672),
      Wf = If(41462);

    function qf(ff, tf) {
      const If = (0, uf.m)(0, 1);
      sf.f.LerpToRef(tf.color1, tf.color2, If, ff.color)
    }

    function gf(ff, tf) {
      tf.colorDead.subtractToRef(ff.color, tf._colorDiff), tf._colorDiff.scaleToRef(1 / ff.lifeTime, ff.colorStep)
    }

    function pf(ff, tf) {
      ff._properties.currentColorGradient = tf._colorGradients[0], ff._properties.currentColorGradient.getColorToRef(ff.color), ff._properties.currentColor1.Bx(ff.color), tf._colorGradients.length > 1 ? tf._colorGradients[1].getColorToRef(ff._properties.currentColor2) : ff._properties.currentColor2.Bx(ff.color)
    }

    function Ff(ff, tf) {
      const If = tf._colorGradients;
      bf.m.GetCurrentGradient(tf._ratio, If, ((tf, If, bf) => {
        tf !== ff._properties.currentColorGradient && (ff._properties.currentColor1.Bx(ff._properties.currentColor2), If.getColorToRef(ff._properties.currentColor2), ff._properties.currentColorGradient = tf), sf.f.LerpToRef(ff._properties.currentColor1, ff._properties.currentColor2, bf, ff.color), ff.color.a < 0 && (ff.color.a = 0)
      }))
    }

    function Hf(ff, tf) {
      ff.colorStep.scaleToRef(tf._scaledUpdateSpeed, tf._scaledColorStep), ff.color.addInPlace(tf._scaledColorStep), ff.color.a < 0 && (ff.color.a = 0)
    }

    function ft(ff, tf) {
      bf.m.GetCurrentGradient(tf._ratio, tf._angularSpeedGradients, ((tf, If, bf) => {
        tf !== ff._properties.currentAngularSpeedGradient && (ff._properties.currentAngularSpeed1 = ff._properties.currentAngularSpeed2, ff._properties.currentAngularSpeed2 = If.getFactor(), ff._properties.currentAngularSpeedGradient = tf), ff.angularSpeed = (0, uf.j)(ff._properties.currentAngularSpeed1, ff._properties.currentAngularSpeed2, bf)
      }))
    }

    function tt(ff, tf) {
      ff.angle += ff.angularSpeed * tf._scaledUpdateSpeed
    }

    function It(ff, tf) {
      tf.particleEmitterType.startDirectionFunction(tf._emitterWorldMatrix, ff.direction, ff, tf.isLocal, tf._emitterInverseWorldMatrix)
    }

    function bt(ff, tf) {
      tf.startDirectionFunction(tf._emitterWorldMatrix, ff.direction, ff, tf.isLocal)
    }

    function et(ff, tf) {
      ff._properties.currentVelocityGradient = tf._velocityGradients[0], ff._properties.currentVelocity1 = ff._properties.currentVelocityGradient.getFactor(), tf._velocityGradients.length > 1 ? ff._properties.currentVelocity2 = tf._velocityGradients[1].getFactor() : ff._properties.currentVelocity2 = ff._properties.currentVelocity1
    }

    function Lt(ff, tf) {
      ff._properties.currentLimitVelocityGradient = tf._limitVelocityGradients[0], ff._properties.currentLimitVelocity1 = ff._properties.currentLimitVelocityGradient.getFactor(), tf._limitVelocityGradients.length > 1 ? ff._properties.currentLimitVelocity2 = tf._limitVelocityGradients[1].getFactor() : ff._properties.currentLimitVelocity2 = ff._properties.currentLimitVelocity1
    }

    function nt(ff, tf) {
      bf.m.GetCurrentGradient(tf._ratio, tf._velocityGradients, ((tf, If, bf) => {
        tf !== ff._properties.currentVelocityGradient && (ff._properties.currentVelocity1 = ff._properties.currentVelocity2, ff._properties.currentVelocity2 = If.getFactor(), ff._properties.currentVelocityGradient = tf), ff._properties.directionScale *= (0, uf.j)(ff._properties.currentVelocity1, ff._properties.currentVelocity2, bf)
      }))
    }

    function Et(ff, tf) {
      bf.m.GetCurrentGradient(tf._ratio, tf._limitVelocityGradients, ((If, bf, ef) => {
        If !== ff._properties.currentLimitVelocityGradient && (ff._properties.currentLimitVelocity1 = ff._properties.currentLimitVelocity2, ff._properties.currentLimitVelocity2 = bf.getFactor(), ff._properties.currentLimitVelocityGradient = If);
        const Lf = (0, uf.j)(ff._properties.currentLimitVelocity1, ff._properties.currentLimitVelocity2, ef);
        ff.direction.length() > Lf && ff.direction.scaleInPlace(tf.limitVelocityDamping)
      }))
    }

    function dt(ff) {
      ff.direction.scaleToRef(ff._properties.directionScale, ff._properties.scaledDirection)
    }

    function ct(ff, tf) {
      tf.particleEmitterType.startPositionFunction(tf._emitterWorldMatrix, ff.position, ff, tf.isLocal)
    }

    function st(ff, tf) {
      tf.startPositionFunction(tf._emitterWorldMatrix, ff.position, ff, tf.isLocal)
    }

    function Dt(ff, tf) {
      ff._properties.localPosition ? ff._properties.localPosition.Bx(ff.position) : ff._properties.localPosition = ff.position.clone(), Lf.o.TransformCoordinatesToRef(ff._properties.localPosition, tf._emitterWorldMatrix, ff.position)
    }

    function zt(ff, tf) {
      tf.isLocal && ff._properties.localPosition ? (ff._properties.localPosition.addInPlace(ff._properties.scaledDirection), Lf.o.TransformCoordinatesToRef(ff._properties.localPosition, tf._emitterWorldMatrix, ff.position)) : ff.position.addInPlace(ff._properties.scaledDirection)
    }

    function ut(ff, tf) {
      ff._properties.currentDragGradient = tf._dragGradients[0], ff._properties.currentDrag1 = ff._properties.currentDragGradient.getFactor(), tf._dragGradients.length > 1 ? ff._properties.currentDrag2 = tf._dragGradients[1].getFactor() : ff._properties.currentDrag2 = ff._properties.currentDrag1
    }

    function Xt(ff, tf) {
      bf.m.GetCurrentGradient(tf._ratio, tf._dragGradients, ((tf, If, bf) => {
        tf !== ff._properties.currentDragGradient && (ff._properties.currentDrag1 = ff._properties.currentDrag2, ff._properties.currentDrag2 = If.getFactor(), ff._properties.currentDragGradient = tf);
        const ef = (0, uf.j)(ff._properties.currentDrag1, ff._properties.currentDrag2, bf);
        ff._properties.scaledDirection.scaleInPlace(1 - ef)
      }))
    }

    function ot(ff, tf) {
      ff._properties.randomNoiseCoordinates1 && ff._properties.randomNoiseCoordinates2 ? (ff._properties.randomNoiseCoordinates1.Ptf(Math.random(), Math.random(), Math.random()), ff._properties.randomNoiseCoordinates2.Ptf(Math.random(), Math.random(), Math.random())) : (ff._properties.randomNoiseCoordinates1 = new Lf.o(Math.random(), Math.random(), Math.random()), ff._properties.randomNoiseCoordinates2 = new Lf.o(Math.random(), Math.random(), Math.random()))
    }

    function Ct(ff, tf) {
      const If = tf._noiseTextureData,
        bf = tf._noiseTextureSize;
      if (If && bf && ff._properties.randomNoiseCoordinates1 && ff._properties.randomNoiseCoordinates2) {
        const ef = tf._fetchR(ff._properties.randomNoiseCoordinates1.x, ff._properties.randomNoiseCoordinates1.y, bf.width, bf.height, If),
          nf = tf._fetchR(ff._properties.randomNoiseCoordinates1.z, ff._properties.randomNoiseCoordinates2.x, bf.width, bf.height, If),
          Ef = tf._fetchR(ff._properties.randomNoiseCoordinates2.y, ff._properties.randomNoiseCoordinates2.z, bf.width, bf.height, If),
          af = Lf.l.Wk[0],
          df = Lf.l.Wk[1];
        af.Ptf((2 * ef - 1) * tf.noiseStrength.x, (2 * nf - 1) * tf.noiseStrength.y, (2 * Ef - 1) * tf.noiseStrength.z), af.scaleToRef(tf._tempScaledUpdateSpeed, df), ff.direction.addInPlace(df)
      }
    }

    function wt(ff, tf) {
      tf.gravity.scaleToRef(tf._tempScaledUpdateSpeed, tf._scaledGravity), ff.direction.addInPlace(tf._scaledGravity)
    }

    function Ut(ff, tf) {
      ff.size = (0, uf.m)(tf.minSize, tf.maxSize), ff.scale.Ptf((0, uf.m)(tf.minScaleX, tf.maxScaleX), (0, uf.m)(tf.minScaleY, tf.maxScaleY))
    }

    function Jt(ff, tf) {
      ff._properties.currentSizeGradient = tf._sizeGradients[0], ff._properties.currentSize1 = ff._properties.currentSizeGradient.getFactor(), ff.size = ff._properties.currentSize1, tf._sizeGradients.length > 1 ? ff._properties.currentSize2 = tf._sizeGradients[1].getFactor() : ff._properties.currentSize2 = ff._properties.currentSize1, ff.scale.Ptf((0, uf.m)(tf.minScaleX, tf.maxScaleX), (0, uf.m)(tf.minScaleY, tf.maxScaleY))
    }

    function rt(ff, tf) {
      const If = tf._actualFrame / tf.targetStopDuration;
      bf.m.GetCurrentGradient(If, tf._startSizeGradients, ((If, bf, ef) => {
        If !== tf._currentStartSizeGradient && (tf._currentStartSize1 = tf._currentStartSize2, tf._currentStartSize2 = bf.getFactor(), tf._currentStartSizeGradient = If);
        const Lf = (0, uf.j)(tf._currentStartSize1, tf._currentStartSize2, ef);
        ff.scale.scaleInPlace(Lf)
      }))
    }

    function Tt(ff, tf) {
      bf.m.GetCurrentGradient(tf._ratio, tf._sizeGradients, ((tf, If, bf) => {
        tf !== ff._properties.currentSizeGradient && (ff._properties.currentSize1 = ff._properties.currentSize2, ff._properties.currentSize2 = If.getFactor(), ff._properties.currentSizeGradient = tf), ff.size = (0, uf.j)(ff._properties.currentSize1, ff._properties.currentSize2, bf)
      }))
    }

    function Ot(ff, tf) {
      ff.remapData = new Lf.p(0, 1, 0, 1)
    }

    function kt(ff, tf) {
      tf._colorRemapGradients && tf._colorRemapGradients.length > 0 && bf.m.GetCurrentGradient(tf._ratio, tf._colorRemapGradients, ((tf, If, bf) => {
        const ef = (0, uf.j)(tf.factor1, If.factor1, bf),
          Lf = (0, uf.j)(tf.factor2, If.factor2, bf);
        ff.remapData.x = ef, ff.remapData.y = Lf - ef
      })), tf._alphaRemapGradients && tf._alphaRemapGradients.length > 0 && bf.m.GetCurrentGradient(tf._ratio, tf._alphaRemapGradients, ((tf, If, bf) => {
        const ef = (0, uf.j)(tf.factor1, If.factor1, bf),
          Lf = (0, uf.j)(tf.factor2, If.factor2, bf);
        ff.remapData.z = ef, ff.remapData.w = Lf - ef
      }))
    }

    function Kt(ff, tf) {
      const If = (0, uf.b)(tf._actualFrame / tf.targetStopDuration);
      bf.m.GetCurrentGradient(If, tf._lifeTimeGradients, ((tf, bf) => {
        const ef = tf,
          Lf = bf,
          nf = ef.getFactor(),
          Ef = Lf.getFactor(),
          af = (If - ef.gradient) / (Lf.gradient - ef.gradient);
        ff.lifeTime = (0, uf.j)(nf, Ef, af)
      })), tf._emitPower = (0, uf.m)(tf.minEmitPower, tf.maxEmitPower)
    }

    function lt(ff, tf) {
      ff.lifeTime = (0, uf.m)(tf.minLifeTime, tf.maxLifeTime), tf._emitPower = (0, uf.m)(tf.minEmitPower, tf.maxEmitPower)
    }

    function Bt(ff, tf) {
      0 === tf._emitPower ? (ff._properties.initialDirection ? ff._properties.initialDirection.Bx(ff.direction) : ff._properties.initialDirection = ff.direction.clone(), ff.direction.set(0, 0, 0)) : (ff._properties.initialDirection = null, ff.direction.scaleInPlace(tf._emitPower)), ff.direction.addInPlace(tf._inheritedVelocityOffset)
    }

    function Qt(ff, tf) {
      ff.angularSpeed = (0, uf.m)(tf.minAngularSpeed, tf.maxAngularSpeed), ff.angle = (0, uf.m)(tf.minInitialRotation, tf.maxInitialRotation)
    }

    function Yt(ff, tf) {
      ff._properties.currentAngularSpeedGradient = tf._angularSpeedGradients[0], ff.angularSpeed = ff._properties.currentAngularSpeedGradient.getFactor(), ff._properties.currentAngularSpeed1 = ff.angularSpeed, tf._angularSpeedGradients.length > 1 ? ff._properties.currentAngularSpeed2 = tf._angularSpeedGradients[1].getFactor() : ff._properties.currentAngularSpeed2 = ff._properties.currentAngularSpeed1, ff.angle = (0, uf.m)(tf.minInitialRotation, tf.maxInitialRotation)
    }

    function At(ff, tf) {
      ff._properties.initialStartSpriteCellId = tf.startSpriteCellID, ff._properties.initialEndSpriteCellId = tf.endSpriteCellID, ff._properties.initialSpriteCellLoop = tf.spriteCellLoop
    }

    function St(ff, tf) {
      ff.previousItem = tf.previousItem, ff.nextItem = tf, tf.previousItem && (tf.previousItem.nextItem = ff), tf.previousItem = ff
    }

    function Vt(ff, tf) {
      ff.previousItem = tf, ff.nextItem = tf.nextItem, tf.nextItem && (tf.nextItem.previousItem = ff), tf.nextItem = ff
    }

    function jt(ff) {
      ff.previousItem && (ff.previousItem.nextItem = ff.nextItem), ff.nextItem && (ff.nextItem.previousItem = ff.previousItem)
    }
    var Rt = If(41717);
    class Pt extends kf {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ff) {
        this._startDirectionFunction !== ff && (this._startDirectionFunction = ff, this._directionCreation.process = ff ? bt : It)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ff) {
        this._startPositionFunction !== ff && (this._startPositionFunction = ff, this._positionCreation.process = ff ? st : ct)
      }
      set onDispose(ff) {
        this._onDisposeObserver && this.mq.remove(this._onDisposeObserver), this._onDisposeObserver = this.mq.add(ff)
      }
      get XM() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ff) {
        this._useRampGradients !== ff && (this._useRampGradients = ff, this._resetEffect(), ff ? (this._rampCreation = {
          process: Ot,
          previousItem: null,
          nextItem: null
        }, Vt(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: kt,
          previousItem: null,
          nextItem: null
        }, Vt(this._remapGradientProcessing, this._gravityProcessing))) : (jt(this._rampCreation), jt(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ff) {
        this._isLocal !== ff && (this._isLocal = ff, ff ? (this._isLocalCreation = {
          process: Dt,
          previousItem: null,
          nextItem: null
        }, Vt(this._isLocalCreation, this._positionCreation)) : jt(this._isLocalCreation))
      }
      get particles() {
        return this._particles
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ff) {
        this._animationSheetEnabled !== ff && (this._animationSheetEnabled = ff, ff ? (this._sheetCreation = {
          process: At,
          previousItem: null,
          nextItem: null
        }, Vt(this._sheetCreation, this._colorDeadCreation)) : jt(this._sheetCreation), this._reset())
      }
      getActiveCount() {
        return this._particles.length
      }
      getClassName() {
        return "ParticleSystem"
      }
      isStopping() {
        return this._stopped && this.isAlive()
      }
      getCustomEffect() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ff]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ff] ?? this._customWrappers[0]
      }
      setCustomEffect(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[tf] = new Zf.c(this._engine), this._customWrappers[tf].effect = ff, this._customWrappers[tf].drawContext && (this._customWrappers[tf].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new ef.e), this._onBeforeDrawParticlesObservable
      }
      get vertexShaderName() {
        return "particles"
      }
      get vertexBuffers() {
        return this._vertexBuffers
      }
      get indexBuffer() {
        return this._indexBuffer
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ff) {
        if (this.noiseTexture !== ff) {
          if (this._noiseTexture = ff, !ff) return jt(this._noiseCreation), void jt(this._noiseProcessing);
          this._noiseCreation = {
            process: ot,
            previousItem: null,
            nextItem: null
          }, Vt(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Ct,
            previousItem: null,
            nextItem: null
          }, Vt(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ef = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          df = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Nf || (Nf = !0, jf(vf.e, hf)), (0, Gf.e)(), super(ff), this._emitterInverseWorldMatrix = Lf.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Lf.o, this.mq = new ef.e, this.onStoppedObservable = new ef.e, this.onStartedObservable = new ef.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new sf.f(0, 0, 0, 0), this._colorDiff = new sf.f(0, 0, 0, 0), this._scaledGravity = Lf.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ff => {}, this.recycleParticle = ff => {
          const tf = this._particles.pop();
          tf !== ff && tf.copyTo(ff), tf.metadata = null, this._stockParticles.push(tf)
        }, this._createParticle = () => {
          let ff;
          return 0 !== this._stockParticles.length ? (ff = this._stockParticles.pop(), ff._reset()) : ff = new lf(this), this._prepareParticle(ff), ff
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = tf, this._epsilon = Ef, If && "Scene" !== If.getClassName() ? (this._engine = If, this.defaultProjectionMatrix = Lf.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = If || af.c.LastCreatedScene, this._engine = this._scene.mC(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.zK.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: lt,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: ct,
          previousItem: null,
          nextItem: null
        }, Vt(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: It,
          previousItem: null,
          nextItem: null
        }, Vt(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Bt,
          previousItem: null,
          nextItem: null
        }, Vt(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Ut,
          previousItem: null,
          nextItem: null
        }, Vt(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Qt,
          previousItem: null,
          nextItem: null
        }, Vt(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: qf,
          previousItem: null,
          nextItem: null
        }, Vt(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: gf,
          previousItem: null,
          nextItem: null
        }, Vt(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, df || (this._colorProcessing = {
          process: Hf,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: tt,
          previousItem: null,
          nextItem: null
        }, Vt(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: dt,
          previousItem: null,
          nextItem: null
        }, Vt(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: zt,
          previousItem: null,
          nextItem: null
        }, Vt(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: wt,
          previousItem: null,
          nextItem: null
        }, Vt(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = nf, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Zf.c(this._engine)
        }, this._customWrappers[0].effect = bf, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Df.c, this.updateFunction = ff => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ff => {
            this._noiseTextureData = ff
          })));
          const tf = ff === this._particles;
          for (let If = 0; If < ff.length; If++) {
            const bf = ff[If];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const ef = bf.age;
            if (bf.age += this._tempScaledUpdateSpeed, bf.age > bf.lifeTime) {
              const ff = bf.age - ef,
                tf = bf.lifeTime - ef;
              this._tempScaledUpdateSpeed = tf * this._tempScaledUpdateSpeed / ff, bf.age = bf.lifeTime
            }
            this._ratio = bf.age / bf.lifeTime, bf._properties.directionScale = this._tempScaledUpdateSpeed;
            let Lf = this._updateQueueStart;
            for (; Lf;) Lf.process(bf, this), Lf = Lf.nextItem;
            if (this._isAnimationSheetEnabled && !df && bf.updateCellIndex(), bf._inheritParticleInfoToSubEmitters(), bf.age >= bf.lifeTime) {
              if (this._emitFromParticle(bf), bf._properties.attachedSubEmitters) {
                for (const ff of bf._properties.attachedSubEmitters) ff.particleSystem.disposeOnStop = !0, ff.particleSystem.stop();
                bf._properties.attachedSubEmitters = null
              }
              this.recycleParticle(bf), tf && If--
            } else;
          }
        }
      }
      serialize(ff) {
        throw new Error("Method not implemented.")
      }
      clone(ff, tf) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Kt : this._lifeTimeCreation.process = lt
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: rt,
          previousItem: null,
          nextItem: null
        }, Vt(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (jt(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ff) {
        this.targetStopDuration !== ff && (this._targetStopDuration = ff, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ff, tf, If) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ff, tf, If), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ff) {
        return this._removeFactorGradient(this._lifeTimeGradients, ff), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ff, tf, If) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Jt, this._sizeGradientProcessing = {
          process: Tt,
          previousItem: null,
          nextItem: null
        }, St(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ff, tf, If), this
      }
      removeSizeGradient(ff) {
        return this._removeFactorGradient(this._sizeGradients, ff), 0 === this._sizeGradients?.length && (jt(this._sizeGradientProcessing), this._sizeCreation.process = Ut), this
      }
      addColorRemapGradient(ff, tf, If) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ff, tf, If), this
      }
      removeColorRemapGradient(ff) {
        return this._removeFactorGradient(this._colorRemapGradients, ff), this
      }
      addAlphaRemapGradient(ff, tf, If) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ff, tf, If), this
      }
      removeAlphaRemapGradient(ff) {
        return this._removeFactorGradient(this._alphaRemapGradients, ff), this
      }
      addAngularSpeedGradient(ff, tf, If) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Yt, this._angularSpeedGradientProcessing = {
          process: ft,
          previousItem: null,
          nextItem: null
        }, St(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ff, tf, If), this
      }
      removeAngularSpeedGradient(ff) {
        return this._removeFactorGradient(this._angularSpeedGradients, ff), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Qt, jt(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ff, tf, If) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: et,
          previousItem: null,
          nextItem: null
        }, Vt(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: nt,
          previousItem: null,
          nextItem: null
        }, St(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ff, tf, If), this
      }
      removeVelocityGradient(ff) {
        return this._removeFactorGradient(this._velocityGradients, ff), 0 === this._velocityGradients?.length && (jt(this._velocityCreation), jt(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ff, tf, If) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: Lt,
          previousItem: null,
          nextItem: null
        }, Vt(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Et,
          previousItem: null,
          nextItem: null
        }, Vt(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ff, tf, If), this
      }
      removeLimitVelocityGradient(ff) {
        return this._removeFactorGradient(this._limitVelocityGradients, ff), 0 === this._limitVelocityGradients?.length && (jt(this._limitVelocityCreation), jt(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ff, tf, If) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: ut,
          previousItem: null,
          nextItem: null
        }, St(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Xt,
          previousItem: null,
          nextItem: null
        }, St(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ff, tf, If), this
      }
      removeDragGradient(ff) {
        return this._removeFactorGradient(this._dragGradients, ff), 0 === this._dragGradients?.length && (jt(this._dragCreation), jt(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ff, tf, If) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ff, tf, If), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ff) {
        return this._removeFactorGradient(this._startSizeGradients, ff), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ff = new Uint8Array(4 * this._rawTextureWidth),
          tf = sf.j.Color3[0];
        for (let If = 0; If < this._rawTextureWidth; If++) {
          const ef = If / this._rawTextureWidth;
          bf.m.GetCurrentGradient(ef, this._rampGradients, ((bf, ef, Lf) => {
            sf.e.LerpToRef(bf.color, ef.color, Lf, tf), ff[4 * If] = 255 * tf.r, ff[4 * If + 1] = 255 * tf.g, ff[4 * If + 2] = 255 * tf.b, ff[4 * If + 3] = 255
          }))
        }
        this._rampGradientsTexture = Ef.e.CreateRGBATexture(ff, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ff, tf) => ff.gradient < tf.gradient ? -1 : ff.gradient > tf.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ff, tf) {
        this._rampGradients || (this._rampGradients = []);
        const If = new bf.f(ff, tf);
        return this._rampGradients.push(If), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ff) {
        return this._removeGradientAndTexture(ff, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ff, tf, If) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = pf, this._colorProcessing.process = Ff);
        const ef = new bf.e(ff, tf, If);
        return this._colorGradients.push(ef), this._colorGradients.sort(((ff, tf) => ff.gradient < tf.gradient ? -1 : ff.gradient > tf.gradient ? 1 : 0)), this
      }
      removeColorGradient(ff) {
        if (!this._colorGradients) return this;
        let tf = 0;
        for (const If of this._colorGradients) {
          if (If.gradient === ff) {
            this._colorGradients.splice(tf, 1);
            break
          }
          tf++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = qf, this._colorProcessing.process = Hf), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ff of this._drawWrappers)
            if (ff)
              for (const tf of ff) tf?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ff, tf, If, bf, ef) {
        return ef[4 * (((ff = .5 * Math.abs(ff) + .5) * If % If | 0) + ((tf = .5 * Math.abs(tf) + .5) * bf % bf | 0) * If)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const ff = this._engine,
          tf = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * tf), this._vertexBuffer = new nf.c(ff, this._vertexData, !0, tf);
        let If = 0;
        const bf = this._vertexBuffer.createVertexBuffer(nf.l.PositionKind, If, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[nf.l.PositionKind] = bf, If += 3;
        const ef = this._vertexBuffer.createVertexBuffer(nf.l.ColorKind, If, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[nf.l.ColorKind] = ef, If += 4;
        const Lf = this._vertexBuffer.createVertexBuffer("angle", If, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Lf, If += 1;
        const Ef = this._vertexBuffer.createVertexBuffer("size", If, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Ef, If += 2, this._isAnimationSheetEnabled) {
          const ff = this._vertexBuffer.createVertexBuffer("cellIndex", If, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ff, If += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ff = this._vertexBuffer.createVertexBuffer("direction", If, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ff, If += 3
        }
        if (this._useRampGradients) {
          const ff = this._vertexBuffer.createVertexBuffer("remapData", If, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ff, If += 4
        }
        let af;
        if (this._useInstancing) {
          const tf = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new nf.c(ff, tf, !1, 2), af = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else af = this._vertexBuffer.createVertexBuffer("offset", If, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = af, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ff = [],
          tf = [];
        let If = 0;
        for (let bf = 0; bf < this._capacity; bf++) ff.push(If), ff.push(If + 1), ff.push(If + 2), ff.push(If), ff.push(If + 2), ff.push(If + 3), tf.push(If, If + 1, If + 1, If + 2, If + 2, If + 3, If + 3, If, If, If + 3), If += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ff), this._linesIndexBuffer = this._engine.createIndexBuffer(tf)
      }
      getCapacity() {
        return this._capacity
      }
      isAlive() {
        return this._alive
      }
      isStarted() {
        return this._started
      }
      _preStart() {}
      start() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (ff) return this.startDelay = ff, void setTimeout((() => {
          this.start(0)
        }), ff);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const ff = this.noiseTexture;
          if (ff && ff.onGeneratedObservable) ff.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let tf = 0; tf < this.preWarmCycles; tf++) this.animate(!0), ff.render()
            }))
          }));
          else
            for (let tf = 0; tf < this.preWarmCycles; tf++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(ff))
      }
      _postStop(ff) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(ff, tf, If, bf) {
        let ef = ff * this._vertexBufferSize;
        const nf = Lf.l.Wk[0].Bx(this._scene?.floatingOriginOffset || Lf.o.ZeroReadOnly);
        if (this._vertexData[ef++] = tf.position.x + this.worldOffset.x - nf.x, this._vertexData[ef++] = tf.position.y + this.worldOffset.y - nf.y, this._vertexData[ef++] = tf.position.z + this.worldOffset.z - nf.z, this._vertexData[ef++] = tf.color.r, this._vertexData[ef++] = tf.color.g, this._vertexData[ef++] = tf.color.b, this._vertexData[ef++] = tf.color.a, this._vertexData[ef++] = tf.angle, this._vertexData[ef++] = tf.scale.x * tf.size, this._vertexData[ef++] = tf.scale.y * tf.size, this._isAnimationSheetEnabled && (this._vertexData[ef++] = tf.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[ef++] = tf.direction.x, this._vertexData[ef++] = tf.direction.y, this._vertexData[ef++] = tf.direction.z);
        else if (tf._properties.initialDirection) {
          let ff = tf._properties.initialDirection;
          this.isLocal && (Lf.o.TransformNormalToRef(ff, this._emitterWorldMatrix, Lf.l.Wk[0]), ff = Lf.l.Wk[0]), 0 === ff.x && 0 === ff.z && (ff.x = .001), this._vertexData[ef++] = ff.x, this._vertexData[ef++] = ff.y, this._vertexData[ef++] = ff.z
        } else {
          let ff = tf.direction;
          this.isLocal && (Lf.o.TransformNormalToRef(ff, this._emitterWorldMatrix, Lf.l.Wk[0]), ff = Lf.l.Wk[0]), 0 === ff.x && 0 === ff.z && (ff.x = .001), this._vertexData[ef++] = ff.x, this._vertexData[ef++] = ff.y, this._vertexData[ef++] = ff.z
        }
        this._useRampGradients && tf.remapData && (this._vertexData[ef++] = tf.remapData.x, this._vertexData[ef++] = tf.remapData.y, this._vertexData[ef++] = tf.remapData.z, this._vertexData[ef++] = tf.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === If ? If = this._epsilon : 1 === If && (If = 1 - this._epsilon), 0 === bf ? bf = this._epsilon : 1 === bf && (bf = 1 - this._epsilon)), this._vertexData[ef++] = If, this._vertexData[ef] = bf)
      }
      _prepareParticle(ff) {}
      _createNewOnes(ff) {
        let tf;
        for (let If = 0; If < ff && this._particles.length !== this._capacity; If++) {
          tf = this._createParticle(), this._particles.push(tf);
          let ff = this._createQueueStart;
          for (; ff;) ff.process(tf, this), ff = ff.nextItem;
          tf._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ff) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ff = this.emitter;
          this._emitterWorldMatrix = ff.getWorldMatrix()
        } else {
          const ff = this.emitter;
          this._emitterWorldMatrix = Lf.e.Translation(ff.x, ff.y, ff.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ff)
      }
      static _GetAttributeNamesOrOptions() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = [nf.l.PositionKind, nf.l.ColorKind, "angle", "offset", "size"];
        return ff && bf.push("cellIndex"), tf || bf.push("direction"), If && bf.push("remapData"), bf
      }
      static _GetEffectCreationOptions() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, xf.c)(bf), ff && bf.push("particlesInfos"), tf && bf.push("logarithmicDepthConstant"), If && (bf.push("vFogInfos"), bf.push("vFogColor")), bf
      }
      fillDefines(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, xf.l)(this, this._scene, ff), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ff.push("#define FOG")), this._isAnimationSheetEnabled && ff.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ff.push("#define LOGARITHMICDEPTH"), tf === kf.BLENDMODE_MULTIPLY && ff.push("#define BLENDMULTIPLYMODE"), this.isLocal && ff.push("#define LOCAL"), this._useRampGradients && ff.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ff.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            ff.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            ff.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && ff.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            ff.push("#define BILLBOARDMODE_ALL")
        }
        If && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ff.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ff, tf, If) {
        tf.push(...Pt._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ff.push(...Pt._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), If.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Wf.d)(ff, this._imageProcessingConfigurationDefines), (0, Wf.c)(If, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ff) {
        var tf;
        const If = this._getCustomDrawWrapper(ff);
        if (If?.effect) return If;
        const bf = [];
        this.fillDefines(bf, ff);
        const Lf = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          nf = Rt.c._PrepareStringDefines(Lf, bf),
          Ef = nf ? Rt.c.GetConfiguration(Lf) : void 0;
        let af = this._drawWrappers[Lf];
        af || (af = this._drawWrappers[Lf] = [], 0 === Lf || this._renderPassObserver || (this._renderPassObserver = ((tf = this._engine)._onReleaseRenderPassObservable ?? (tf._onReleaseRenderPassObservable = new ef.e)).add((ff => {
          const tf = this._drawWrappers[ff];
          if (tf) {
            for (const ff of tf) ff?.dispose();
            delete this._drawWrappers[ff]
          }
        }))));
        let df = af[ff];
        df || (df = new Zf.c(this._engine), df.drawContext && (df.drawContext.useInstancing = this._useInstancing), af[ff] = df);
        const sf = bf.join("\n");
        if (df.defines !== sf) {
          const ff = [],
            tf = [],
            If = [];
          this.fillUniformsAttributesAndSamplerNames(tf, ff, If), nf && (tf.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Ef?.defines.PREPASS_LOCAL_POSITION_INDEX && tf.push("inverseEmitterWM", "geometryWorldOffset")), df.setEffect(this._engine.createEffect("particles", {
            attributes: ff,
            uniformsNames: tf,
            samplers: If,
            defines: sf,
            shaderLanguage: this._shaderLanguage,
            multiTarget: nf,
            indexParameters: nf ? {
              buffersCount: Ef?._mrtCount ?? 0
            } : void 0
          }, this._engine), sf)
        }
        return df
      }
      _bindGeometryRendering(ff) {
        const tf = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          If = Rt.c.GetConfiguration(tf);
        if (!If?._defines) return;
        ff.setFloat("objectId", 0), ff.setInt("meshBlendTag", 0);
        const bf = this._scene?.activeCamera;
        if (ff.setFloat2("cameraInfo", bf?.minZ ?? 0, bf?.maxZ ?? 1), this.isLocal && void 0 !== If.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ff.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const tf = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Lf.o.ZeroReadOnly, Lf.l.Wk[0]);
          ff.setVector3("geometryWorldOffset", tf)
        }
      }
      animate() {
        let ff, tf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!tf && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (tf ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ff = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const tf = this._calculateEmitRate();
            ff = tf * this._scaledUpdateSpeed | 0, this._newPartsExcess += tf * this._scaledUpdateSpeed - ff
          }
          if (this._newPartsExcess > 1 && (ff += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ff = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ff), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !tf) {
            let ff = 0;
            for (let tf = 0; tf < this._particles.length; tf++) {
              const If = this._particles[tf];
              this._appendParticleVertices(ff, If), ff += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ff = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  tf = this._particles.length;
                tf < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, tf * ff, this._fixedCapacityHighWaterMark * ff), this._fixedCapacityHighWaterMark = tf, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
              } else this._vertexBuffer.updateDirectly(this._vertexData, 0, this._particles.length)
          }
          0 === this.manualEmitCount && this.disposeOnStop && this.stop()
        }
      }
      _initFixedCapacitySnapshotData() {
        return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
      }
      _clearFixedCapacitySnapshotData() {
        if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
        const ff = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * ff), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let ff = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const tf = this._actualFrame / this.targetStopDuration;
          bf.m.GetCurrentGradient(tf, this._emitRateGradients, ((tf, If, bf) => {
            tf !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = If.getFactor(), this._currentEmitRateGradient = tf), ff = (0, uf.j)(this._currentEmitRate1, this._currentEmitRate2, bf)
          }))
        }
        return ff
      }
      _appendParticleVertices(ff, tf) {
        this._appendParticleVertex(ff++, tf, 0, 0), this._useInstancing || (this._appendParticleVertex(ff++, tf, 1, 0), this._appendParticleVertex(ff++, tf, 1, 1), this._appendParticleVertex(ff, tf, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Pt.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([If.e(358).then((() => If(66610))), If.e(353).then((() => If(66613)))])) : await Promise.all([If.e(348).then((() => If(66621))), Promise.all([If.e(343), If.e(680)]).then((() => If(66630)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== kf.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(kf.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(kf.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ff) {
        const tf = this._getWrapper(ff),
          If = tf.effect,
          bf = this._engine;
        bf.enableEffect(tf);
        const ef = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        If.setTexture("diffuseSampler", this.particleTexture), If.setMatrix("view", ef);
        const nf = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (If.setMatrix("projection", nf), this._isAnimationSheetEnabled && this.particleTexture) {
          const ff = this.particleTexture.getBaseSize();
          If.setFloat3("particlesInfos", this.spriteCellWidth / ff.width, this.spriteCellHeight / ff.height, this.spriteCellWidth / ff.width)
        }
        if (If.setVector2("translationPivot", this.translationPivot), If.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ff = this._scene.activeCamera;
          If.setVector3("eyePosition", ff.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), If.setTexture("rampSampler", this._rampGradientsTexture));
        const Ef = If.defines;
        this._scene && ((0, xf.f)(If, this, this._scene), this.applyFog && (0, Mf.g)(this._scene, void 0, If)), Ef.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (ef.invertToRef(Lf.l.Matrix[0]), If.setMatrix("invView", Lf.l.Matrix[0])), If._multiTarget && this._bindGeometryRendering(If), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? bf.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, If) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, If)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? bf.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, If) : bf.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, If), this.useLogarithmicDepth && this._scene && (0, Mf.q)(Ef, If, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(If), this._setEngineBasedOnBlendMode(ff), If._multiTarget && Rt.c._BindZeroAlphaDiscard(bf, If);
        let af = !1;
        try {
          Rt.c._BindAttachmentsForEffect(bf, If) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(If), this._useInstancing ? this._scene?.forceWireframe ? bf.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : bf.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? bf.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : bf.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), af = !0)
        } finally {
          Rt.c._RestoreAttachments(bf)
        }
        return af ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ff = this._engine;
        let tf;
        return ff.setState && (ff.setState(!1), this.forceDepthWrite && ff.setDepthWrite(!0)), tf = this.blendMode === kf.BLENDMODE_MULTIPLYADD ? this._render(kf.BLENDMODE_MULTIPLY) + this._render(kf.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), tf
      }
      _onDispose() {}
      dispose() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ff && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ff && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(tf, If), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ff = this._scene.zK.indexOf(this);
          ff > -1 && this._scene.zK.splice(ff, 1), this._scene._activeParticleSystems.dispose()
        }
        this.mq.notifyObservers(this), this.mq.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Pt.ForceGLSL = !1;
    var yt, mt = If(41357);
    ! function(ff) {
      ff[ff.ATTACHED = 0] = "ATTACHED", ff[ff.END = 1] = "END"
    }(yt || (yt = {}));
    class ht {
      constructor(ff) {
        if (this.particleSystem = ff, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ff.emitter || !ff.emitter.dispose) {
          const tf = (0, mt.b)("BABYLON.AbstractMesh");
          ff.emitter = new tf("SubemitterSystemEmitter", ff.pW()), ff._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ff = this.particleSystem.emitter;
        if (ff) {
          if (ff instanceof Lf.o) ff = ff.clone();
          else if (-1 !== ff.getClassName().indexOf("Mesh")) {
            ff = new((0, mt.b)("BABYLON.Mesh"))("", ff.pW()), ff.isVisible = !1
          }
        } else ff = new Lf.o;
        const tf = new ht(this.particleSystem.clone(this.particleSystem.name, ff));
        return tf.particleSystem.name += "Clone", tf.type = this.type, tf.inheritDirection = this.inheritDirection, tf.inheritedVelocityAmount = this.inheritedVelocityAmount, tf.particleSystem._disposeEmitterOnDispose = !0, tf.particleSystem.disposeOnStop = !0, tf
      }
      serialize() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = {};
        return tf.type = this.type, tf.inheritDirection = this.inheritDirection, tf.inheritedVelocityAmount = this.inheritedVelocityAmount, tf.particleSystem = this.particleSystem.serialize(ff), tf
      }
      static _ParseParticleSystem(ff, tf, If) {
        throw (0, mf.h)("ParseParticle")
      }
      static Parse(ff, tf, If) {
        const bf = ff.particleSystem,
          ef = new ht(ht._ParseParticleSystem(bf, tf, If, !0));
        return ef.type = ff.type, ef.inheritDirection = ff.inheritDirection, ef.inheritedVelocityAmount = ff.inheritedVelocityAmount, ef.particleSystem._isSubEmitter = !0, ef
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var vt = If(41242),
      Nt = If(41379);
    const Gt = () => {};
    class Zt {
      constructor() {
        this.particlePositionGenerator = Gt, this.particleDestinationGenerator = Gt, this.particleDirectionGenerator = Gt
      }
      startDirectionFunction(ff, tf, If, bf) {
        const ef = Lf.l.Wk[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== Gt) this.particleDirectionGenerator(-1, If, ef);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== Gt) {
          this.particleDestinationGenerator(-1, If, ef);
          const ff = Lf.l.Wk[1];
          ef.subtractToRef(If.position, ff), ff.scaleToRef(1 / If.lifeTime, ef)
        } else ef.set(0, 0, 0);
        bf ? tf.Bx(ef) : Lf.o.TransformNormalToRef(ef, ff, tf)
      }
      startPositionFunction(ff, tf, If, bf) {
        const ef = Lf.l.Wk[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== Gt ? this.particlePositionGenerator(-1, If, ef) : ef.set(0, 0, 0), bf ? tf.Bx(ef) : Lf.o.TransformCoordinatesToRef(ef, ff, tf)
      }
      clone() {
        const ff = new Zt;
        return zf.e.DeepCopy(this, ff), ff
      }
      applyToShader(ff) {}
      buildUniformLayout(ff) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const ff = {};
        return ff.type = this.getClassName(), ff.particlePositionGenerator = this.particlePositionGenerator, ff.particleDestinationGenerator = this.particleDestinationGenerator, ff
      }
      parse(ff) {
        ff.particlePositionGenerator && (this.particlePositionGenerator = ff.particlePositionGenerator), ff.particleDestinationGenerator && (this.particleDestinationGenerator = ff.particleDestinationGenerator)
      }
    }
    const xt = Lf.o.Zero(),
      it = Lf.o.Zero(),
      Mt = Lf.o.Zero();
    class Wt {
      constructor() {
        this.strength = 0, this.position = Lf.o.Zero()
      }
      _processParticle(ff, tf) {
        this.position.subtractToRef(ff.position, xt);
        const If = xt.lengthSquared() + 1;
        xt.normalize().scaleToRef(this.strength / If, it), it.scaleToRef(tf._tempScaledUpdateSpeed, Mt), ff.direction.addInPlace(Mt)
      }
      serialize() {
        return {
          position: this.position.Stf(),
          strength: this.strength
        }
      }
    }
    const qt = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class gt extends Pt {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ff => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const tf = Math.floor(Math.random() * this._subEmitters.length);
          for (const If of this._subEmitters[tf])
            if (1 === If.type) {
              const tf = If.clone();
              ff._inheritParticleInfoToSubEmitter(tf), tf.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(tf.particleSystem), tf.particleSystem.start()
            }
        }
      }
      get source() {
        return this._source
      }
      get isNodeGenerated() {
        return null !== this._source
      }
      get flowMap() {
        return this._flowMap
      }
      set flowMap(ff) {
        this._flowMap !== ff && (this._flowMap = ff, this._flowMapUpdate && (jt(this._flowMapUpdate), this._flowMapUpdate = null), ff && (this._flowMapUpdate = {
          process: ff => {
            const tf = this.pW()?.getTransformMatrix();
            this._flowMap._processParticle(ff, this.flowMapStrength * this._tempScaledUpdateSpeed, tf)
          },
          previousItem: null,
          nextItem: null
        }, Vt(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ff) {
        super.addAttractor(ff), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ff => {
            for (const tf of this._attractors) tf._processParticle(ff, this)
          },
          previousItem: null,
          nextItem: null
        }, Vt(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ff) {
        super.removeAttractor(ff), 0 === this._attractors.length && this._attractorUpdate && jt(this._attractorUpdate)
      }
      start() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ff)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ff of this.subEmitters) ff instanceof gt ? this._subEmitters.push([new ht(ff)]) : ff instanceof ht ? this._subEmitters.push([ff]) : ff instanceof Array && this._subEmitters.push(ff)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const ff of this.activeSubSystems) ff.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const ff = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== ff && this._rootParticleSystem.activeSubSystems.splice(ff, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(ff) {
        ff && this._stopSubEmitters()
      }
      _prepareParticle(ff) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const tf = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ff._properties.attachedSubEmitters = [];
          for (const If of tf)
            if (0 === If.type) {
              const tf = If.clone();
              ff._properties.attachedSubEmitters.push(tf), tf.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ff && this.particles)
          for (const If of this.particles)
            if (If._properties.attachedSubEmitters)
              for (let ff = If._properties.attachedSubEmitters.length - 1; ff >= 0; ff -= 1) If._properties.attachedSubEmitters[ff].dispose();
        if (tf && this.activeSubSystems)
          for (let If = this.activeSubSystems.length - 1; If >= 0; If -= 1) this.activeSubSystems[If].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ff = 0; ff < this._subEmitters.length; ff++)
            for (const tf of this._subEmitters[ff]) tf.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ff, tf, If, bf) {
        let ef;
        ef = If instanceof vt.e ? null : If;
        const nf = (0, mt.b)("BABYLON.Texture");
        if (nf && ef)
          if (ff.texture) tf.particleTexture = nf.Parse(ff.texture, ef, bf);
          else if (ff.textureName) {
          const If = ff.textureSettings;
          if (tf.particleTexture = new nf(bf + ff.textureName, ef, !1, void 0 === ff.invertY || ff.invertY, If ? If.samplingMode : void 0), tf.particleTexture.name = ff.textureName, If) {
            const ff = tf.particleTexture;
            for (const tf of qt) void 0 !== If[tf] && (ff[tf] = If[tf])
          }
        }
        if (ff.emitterId || 0 === ff.emitterId || void 0 !== ff.emitter ? (ff.emitterId || 0 === ff.emitterId) && ef ? (tf.emitter = ef.getLastMeshById(ff.emitterId), tf.emitter || (tf.emitter = Lf.o.Zero())) : tf.emitter = Lf.o.FromArray(ff.emitter) : tf.emitter = Lf.o.Zero(), tf.isLocal = !!ff.isLocal, void 0 !== ff.renderingGroupId && (tf.renderingGroupId = ff.renderingGroupId), void 0 !== ff.isBillboardBased && (tf.isBillboardBased = ff.isBillboardBased), void 0 !== ff.billboardMode && (tf.billboardMode = ff.billboardMode), void 0 !== ff.useLogarithmicDepth && (tf.useLogarithmicDepth = ff.useLogarithmicDepth), ff.animations) {
          for (let If = 0; If < ff.animations.length; If++) {
            const bf = ff.animations[If],
              ef = (0, mt.b)("BABYLON.Animation");
            ef && tf.animations.push(ef.Parse(bf))
          }
          tf.beginAnimationOnStart = ff.beginAnimationOnStart, tf.beginAnimationFrom = ff.beginAnimationFrom, tf.beginAnimationTo = ff.beginAnimationTo, tf.beginAnimationLoop = ff.beginAnimationLoop
        }
        if (ff.autoAnimate && ef && ef.beginAnimation(tf, ff.autoAnimateFrom, ff.autoAnimateTo, ff.autoAnimateLoop, ff.autoAnimateSpeed || 1), tf.startDelay = 0 | ff.startDelay, tf.minAngularSpeed = ff.minAngularSpeed, tf.maxAngularSpeed = ff.maxAngularSpeed, tf.minSize = ff.minSize, tf.maxSize = ff.maxSize, ff.minScaleX && (tf.minScaleX = ff.minScaleX, tf.maxScaleX = ff.maxScaleX, tf.minScaleY = ff.minScaleY, tf.maxScaleY = ff.maxScaleY), void 0 !== ff.preWarmCycles && (tf.preWarmCycles = ff.preWarmCycles, tf.preWarmStepOffset = ff.preWarmStepOffset), void 0 !== ff.minInitialRotation && (tf.minInitialRotation = ff.minInitialRotation, tf.maxInitialRotation = ff.maxInitialRotation), tf.minLifeTime = ff.minLifeTime, tf.maxLifeTime = ff.maxLifeTime, tf.minEmitPower = ff.minEmitPower, tf.maxEmitPower = ff.maxEmitPower, tf.emitRate = ff.emitRate, tf.gravity = Lf.o.FromArray(ff.gravity), ff.noiseStrength && (tf.noiseStrength = Lf.o.FromArray(ff.noiseStrength)), tf.color1 = sf.f.FromArray(ff.color1), tf.color2 = sf.f.FromArray(ff.color2), tf.colorDead = sf.f.FromArray(ff.colorDead), tf.updateSpeed = ff.updateSpeed, tf.targetStopDuration = ff.targetStopDuration, tf.blendMode = ff.blendMode, ff.colorGradients)
          for (const Lf of ff.colorGradients) tf.addColorGradient(Lf.gradient, sf.f.FromArray(Lf.color1), Lf.color2 ? sf.f.FromArray(Lf.color2) : void 0);
        if (ff.rampGradients) {
          for (const If of ff.rampGradients) tf.addRampGradient(If.gradient, sf.e.FromArray(If.color));
          tf.useRampGradients = ff.useRampGradients
        }
        if (ff.colorRemapGradients)
          for (const Lf of ff.colorRemapGradients) tf.addColorRemapGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.alphaRemapGradients)
          for (const Lf of ff.alphaRemapGradients) tf.addAlphaRemapGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.sizeGradients)
          for (const Lf of ff.sizeGradients) tf.addSizeGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.angularSpeedGradients)
          for (const Lf of ff.angularSpeedGradients) tf.addAngularSpeedGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.velocityGradients)
          for (const Lf of ff.velocityGradients) tf.addVelocityGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.dragGradients)
          for (const Lf of ff.dragGradients) tf.addDragGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.emitRateGradients)
          for (const Lf of ff.emitRateGradients) tf.addEmitRateGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.startSizeGradients)
          for (const Lf of ff.startSizeGradients) tf.addStartSizeGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.lifeTimeGradients)
          for (const Lf of ff.lifeTimeGradients) tf.addLifeTimeGradient(Lf.gradient, void 0 !== Lf.factor1 ? Lf.factor1 : Lf.factor, Lf.factor2);
        if (ff.limitVelocityGradients) {
          for (const If of ff.limitVelocityGradients) tf.addLimitVelocityGradient(If.gradient, void 0 !== If.factor1 ? If.factor1 : If.factor, If.factor2);
          tf.limitVelocityDamping = ff.limitVelocityDamping
        }
        if (ff.noiseTexture && ef) {
          const If = (0, mt.b)("BABYLON.ProceduralTexture");
          tf.noiseTexture = If.Parse(ff.noiseTexture, ef, bf)
        }
        let Ef;
        if (ff.particleEmitterType) {
          switch (ff.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Ef = new Cf;
              break;
            case "SphereDirectedParticleEmitter":
              Ef = new wf;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Ef = new rf;
              break;
            case "ConeDirectedParticleEmitter":
              Ef = new Tf;
              break;
            case "CylinderParticleEmitter":
              Ef = new Uf;
              break;
            case "CylinderDirectedParticleEmitter":
              Ef = new Jf;
              break;
            case "HemisphericParticleEmitter":
              Ef = new of;
              break;
            case "PointParticleEmitter":
              Ef = new Xf;
              break;
            case "MeshParticleEmitter":
              Ef = new Of;
              break;
            case "CustomParticleEmitter":
              Ef = new Zt;
              break;
            default:
              Ef = new Df.c
          }
          Ef.parse(ff.particleEmitterType, ef)
        } else Ef = new Df.c, Ef.parse(ff, ef);
        tf.particleEmitterType = Ef, tf.startSpriteCellID = ff.startSpriteCellID, tf.endSpriteCellID = ff.endSpriteCellID, tf.spriteCellLoop = ff.spriteCellLoop ?? !0, tf.spriteCellWidth = ff.spriteCellWidth, tf.spriteCellHeight = ff.spriteCellHeight, tf.spriteCellChangeSpeed = ff.spriteCellChangeSpeed, tf.spriteRandomStartCell = ff.spriteRandomStartCell, tf.disposeOnStop = ff.disposeOnStop ?? !1, tf.manualEmitCount = ff.manualEmitCount ?? -1
      }
      static Parse(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ef = arguments.length > 4 ? arguments[4] : void 0;
        const nf = ff.name;
        let Ef, af, df = null,
          Df = null;
        if (tf instanceof vt.e ? Ef = tf : (af = tf, Ef = af.mC()), ff.customShader && (0, mf.b)(Ef.createEffectForParticles)) {
          Df = ff.customShader;
          const tf = Df.shaderOptions.defines.length > 0 ? Df.shaderOptions.defines.join("\n") : "";
          df = Ef.createEffectForParticles(Df.shaderPath.fragmentElement, Df.shaderOptions.uniforms, Df.shaderOptions.samplers, tf)
        }
        const zf = new gt(nf, ef || ff.capacity, tf, df, ff.isAnimationSheetEnabled);
        if (zf.customShader = Df, zf._rootUrl = If, ff.id && (zf.id = ff.id), ff.subEmitters) {
          zf.subEmitters = [];
          for (const bf of ff.subEmitters) {
            const ff = [];
            for (const ef of bf) ff.push(ht.Parse(ef, tf, If));
            zf.subEmitters.push(ff)
          }
        }
        if (ff.attractors)
          for (const sf of ff.attractors) {
            const ff = new Wt;
            ff.position = Lf.o.FromArray(sf.position), ff.strength = sf.strength, zf.addAttractor(ff)
          }
        return gt._Parse(ff, zf, tf, If), ff.textureMask && (zf.textureMask = sf.f.FromArray(ff.textureMask)), ff.worldOffset && (zf.worldOffset = Lf.o.FromArray(ff.worldOffset)), ff.preventAutoStart && (zf.preventAutoStart = ff.preventAutoStart), ff.metadata && (zf.metadata = ff.metadata), bf || zf.preventAutoStart || zf.start(), zf
      }
      serialize() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = {};
        if (gt._Serialize(tf, this, ff), tf.textureMask = this.textureMask.Stf(), tf.customShader = this.customShader, tf.preventAutoStart = this.preventAutoStart, tf.worldOffset = this.worldOffset.Stf(), this.metadata && (tf.metadata = this.metadata), this.subEmitters) {
          tf.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const If of this._subEmitters) {
            const bf = [];
            for (const tf of If) tf.particleSystem.doNotSerialize || bf.push(tf.serialize(ff));
            tf.subEmitters.push(bf)
          }
        }
        if (this._attractors && this._attractors.length) {
          tf.attractors = [];
          for (const ff of this._attractors) tf.attractors.push(ff.serialize())
        }
        return tf
      }
      static _Serialize(ff, tf, If) {
        if (ff.name = tf.name, ff.id = tf.id, ff.capacity = tf.getCapacity(), ff.disposeOnStop = tf.disposeOnStop, ff.manualEmitCount = tf.manualEmitCount, tf.emitter.position) {
          const If = tf.emitter;
          ff.emitterId = If.id
        } else {
          const If = tf.emitter;
          ff.emitter = If.Stf()
        }
        if (tf.particleEmitterType && (ff.particleEmitterType = tf.particleEmitterType.serialize()), tf.particleTexture)
          if (If) ff.texture = tf.particleTexture.serialize();
          else {
            const If = tf.particleTexture;
            ff.textureName = tf.particleTexture.name, ff.invertY = !!If._invertY;
            const bf = {};
            for (const ff of qt) bf[ff] = If[ff];
            bf.samplingMode = If.samplingMode, ff.textureSettings = bf
          } ff.isLocal = tf.isLocal, Nt.e.AppendSerializedAnimations(tf, ff), ff.beginAnimationOnStart = tf.beginAnimationOnStart, ff.beginAnimationFrom = tf.beginAnimationFrom, ff.beginAnimationTo = tf.beginAnimationTo, ff.beginAnimationLoop = tf.beginAnimationLoop, ff.startDelay = tf.startDelay, ff.renderingGroupId = tf.renderingGroupId, ff.isBillboardBased = tf.isBillboardBased, ff.billboardMode = tf.billboardMode, ff.minAngularSpeed = tf.minAngularSpeed, ff.maxAngularSpeed = tf.maxAngularSpeed, ff.minSize = tf.minSize, ff.maxSize = tf.maxSize, ff.minScaleX = tf.minScaleX, ff.maxScaleX = tf.maxScaleX, ff.minScaleY = tf.minScaleY, ff.maxScaleY = tf.maxScaleY, ff.minEmitPower = tf.minEmitPower, ff.maxEmitPower = tf.maxEmitPower, ff.minLifeTime = tf.minLifeTime, ff.maxLifeTime = tf.maxLifeTime, ff.emitRate = tf.emitRate, ff.gravity = tf.gravity.Stf(), ff.noiseStrength = tf.noiseStrength.Stf(), ff.color1 = tf.color1.Stf(), ff.color2 = tf.color2.Stf(), ff.colorDead = tf.colorDead.Stf(), ff.updateSpeed = tf.updateSpeed, ff.targetStopDuration = tf.targetStopDuration, ff.blendMode = tf.blendMode, ff.preWarmCycles = tf.preWarmCycles, ff.preWarmStepOffset = tf.preWarmStepOffset, ff.minInitialRotation = tf.minInitialRotation, ff.maxInitialRotation = tf.maxInitialRotation, ff.startSpriteCellID = tf.startSpriteCellID, ff.spriteCellLoop = tf.spriteCellLoop, ff.endSpriteCellID = tf.endSpriteCellID, ff.spriteCellChangeSpeed = tf.spriteCellChangeSpeed, ff.spriteCellWidth = tf.spriteCellWidth, ff.spriteCellHeight = tf.spriteCellHeight, ff.spriteRandomStartCell = tf.spriteRandomStartCell, ff.isAnimationSheetEnabled = tf.isAnimationSheetEnabled, ff.useLogarithmicDepth = tf.useLogarithmicDepth;
        const bf = tf.getColorGradients();
        if (bf) {
          ff.colorGradients = [];
          for (const tf of bf) {
            const If = {
              gradient: tf.gradient,
              color1: tf.color1.Stf()
            };
            tf.color2 ? If.color2 = tf.color2.Stf() : If.color2 = tf.color1.Stf(), ff.colorGradients.push(If)
          }
        }
        const ef = tf.getRampGradients();
        if (ef) {
          ff.rampGradients = [];
          for (const tf of ef) {
            const If = {
              gradient: tf.gradient,
              color: tf.color.Stf()
            };
            ff.rampGradients.push(If)
          }
          ff.useRampGradients = tf.useRampGradients
        }
        const Lf = tf.getColorRemapGradients();
        if (Lf) {
          ff.colorRemapGradients = [];
          for (const tf of Lf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.colorRemapGradients.push(If)
          }
        }
        const nf = tf.getAlphaRemapGradients();
        if (nf) {
          ff.alphaRemapGradients = [];
          for (const tf of nf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.alphaRemapGradients.push(If)
          }
        }
        const Ef = tf.getSizeGradients();
        if (Ef) {
          ff.sizeGradients = [];
          for (const tf of Ef) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.sizeGradients.push(If)
          }
        }
        const af = tf.getAngularSpeedGradients();
        if (af) {
          ff.angularSpeedGradients = [];
          for (const tf of af) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.angularSpeedGradients.push(If)
          }
        }
        const df = tf.getVelocityGradients();
        if (df) {
          ff.velocityGradients = [];
          for (const tf of df) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.velocityGradients.push(If)
          }
        }
        const sf = tf.getDragGradients();
        if (sf) {
          ff.dragGradients = [];
          for (const tf of sf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.dragGradients.push(If)
          }
        }
        const Df = tf.getEmitRateGradients();
        if (Df) {
          ff.emitRateGradients = [];
          for (const tf of Df) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.emitRateGradients.push(If)
          }
        }
        const zf = tf.getStartSizeGradients();
        if (zf) {
          ff.startSizeGradients = [];
          for (const tf of zf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.startSizeGradients.push(If)
          }
        }
        const uf = tf.getLifeTimeGradients();
        if (uf) {
          ff.lifeTimeGradients = [];
          for (const tf of uf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.lifeTimeGradients.push(If)
          }
        }
        const Xf = tf.getLimitVelocityGradients();
        if (Xf) {
          ff.limitVelocityGradients = [];
          for (const tf of Xf) {
            const If = {
              gradient: tf.gradient,
              factor1: tf.factor1
            };
            void 0 !== tf.factor2 ? If.factor2 = tf.factor2 : If.factor2 = tf.factor1, ff.limitVelocityGradients.push(If)
          }
          ff.limitVelocityDamping = tf.limitVelocityDamping
        }
        tf.noiseTexture && (ff.noiseTexture = tf.noiseTexture.serialize())
      }
      clone(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = {
          ...this._customWrappers
        };
        let ef = null;
        const Lf = this._engine;
        if ((0, mf.b)(Lf.createEffectForParticles) && null != this.customShader) {
          ef = this.customShader;
          const ff = ef.shaderOptions.defines.length > 0 ? ef.shaderOptions.defines.join("\n") : "",
            tf = Lf.createEffectForParticles(ef.shaderPath.fragmentElement, ef.shaderOptions.uniforms, ef.shaderOptions.samplers, ff);
          bf[0] ? bf[0].effect = tf : this.setCustomEffect(tf, 0)
        }
        const nf = this.serialize(If),
          Ef = !1 === If && this.particleTexture ? this.particleTexture.clone() : null;
        Ef && (nf.textureName = void 0);
        const af = gt.Parse(nf, this._scene || this._engine, this._rootUrl);
        return af.name = ff, af.customShader = ef, af._customWrappers = bf, Ef && (af.particleTexture = Ef), void 0 === tf && (tf = this.emitter), this.noiseTexture && (af.noiseTexture = this.noiseTexture.clone()), af.emitter = tf, this.preventAutoStart || af.start(), af
      }
    }
    gt.BILLBOARDMODE_Y = 2, gt.BILLBOARDMODE_ALL = 7, gt.BILLBOARDMODE_STRETCHED = 8, gt.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let pt = !1;
    pt || (pt = !0, ht._ParseParticleSystem = gt.Parse)
  },
  64077: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      SkyMaterial: () => Jf,
      _MaxColorValueForRenderTarget: () => Uf
    });
    var bf = If(41363),
      ef = If(41365),
      Lf = If(41379),
      nf = If(41730),
      Ef = If(41626),
      af = If(41692),
      df = If(64046),
      sf = If(43419),
      Df = If(41432),
      zf = If(41357),
      uf = If(41713),
      Xf = If(41697),
      of = If(41679),
      Cf = If(41672);
    class wf extends Ef.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Uf(ff) {
      switch (ff) {
        case df.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case df.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Jf = (() => {
      var ff;
      let tf, Ef, df, zf, Jf, rf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af, Sf = af.b,
        Vf = [],
        jf = [],
        Rf = [],
        Pf = [],
        yf = [],
        mf = [],
        hf = [],
        vf = [],
        Nf = [],
        Gf = [],
        Zf = [],
        xf = [],
        Mf = [],
        Wf = [],
        qf = [],
        gf = [],
        pf = [],
        Ff = [],
        Hf = [],
        ft = [],
        tt = [],
        It = [],
        bt = [],
        et = [],
        Lt = [],
        nt = [],
        Et = [],
        dt = [],
        ct = [],
        st = [];
      return ff = class extends Sf {
        constructor(ff, tf) {
          super(ff, tf, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, bf.l)(this, Vf, 1), this.turbidity = ((0, bf.l)(this, jf), (0, bf.l)(this, Rf, 10)), this.rayleigh = ((0, bf.l)(this, Pf), (0, bf.l)(this, yf, 2)), this.mieCoefficient = ((0, bf.l)(this, mf), (0, bf.l)(this, hf, .005)), this.mieDirectionalG = ((0, bf.l)(this, vf), (0, bf.l)(this, Nf, .8)), this.UD = ((0, bf.l)(this, Gf), (0, bf.l)(this, Zf, 500)), this.inclination = ((0, bf.l)(this, xf), (0, bf.l)(this, Mf, .49)), this.azimuth = ((0, bf.l)(this, Wf), (0, bf.l)(this, qf, .25)), this.sunPosition = ((0, bf.l)(this, gf), (0, bf.l)(this, pf, new nf.n(0, 100, 0))), this.useSunPosition = ((0, bf.l)(this, Ff), (0, bf.l)(this, Hf, !1)), this.cameraOffset = ((0, bf.l)(this, ft), (0, bf.l)(this, tt, nf.n.Zero())), this.up = ((0, bf.l)(this, It), (0, bf.l)(this, bt, nf.n.Up())), this.dithering = ((0, bf.l)(this, et), (0, bf.l)(this, Lt, !1)), this.rawHdrOutput = ((0, bf.l)(this, nt), (0, bf.l)(this, Et, !1)), this.cloudiness = ((0, bf.l)(this, dt), (0, bf.l)(this, ct, 0)), this._cameraPosition = ((0, bf.l)(this, st), nf.n.Zero()), this._skyOrientation = new nf.i
        }
        needAlphaBlending() {
          return this.alpha < 1
        }
        needAlphaTesting() {
          return !1
        }
        getAlphaTestTexture() {
          return null
        }
        isReadyForSubMesh(tf, If) {
          const bf = If._drawWrapper;
          if (this.isFrozen && bf.effect && bf._wasPreviouslyReady) return !0;
          If.materialDefines || (If.materialDefines = new wf);
          const ef = If.materialDefines,
            Lf = this.pW();
          if (this._isReadyForSubMesh(If)) return !0;
          if ((0, Cf.X)(tf, Lf, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, ef, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Cf.M)(tf, ef, !0, !1), ef.IMAGEPROCESSINGPOSTPROCESS !== Lf.imageProcessingConfiguration.applyByPostProcess && ef.markAsMiscDirty(), ef.DITHER !== this.dithering && ef.markAsMiscDirty(), ef.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && ef.markAsMiscDirty(), ef.isDirty) {
            ef.markAsProcessed(), Lf.resetCachedMaterial();
            const tf = new Xf.d;
            ef.FOG && tf.addFallback(1, "FOG"), ef.IMAGEPROCESSINGPOSTPROCESS = Lf.imageProcessingConfiguration.applyByPostProcess, ef.DITHER = this.dithering, ef.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const bf = [sf.h.PositionKind];
            ef.VERTEXCOLOR && bf.push(sf.h.ColorKind);
            const nf = "sky",
              Ef = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, of.c)(Ef);
            const af = ef.toString();
            If.setEffect(Lf.mC().createEffect(nf, {
              attributes: bf,
              uniformsNames: Ef,
              uniformBuffersNames: [],
              samplers: [],
              defines: af,
              fallbacks: tf,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ff._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Lf.mC()), ef, this._materialContext)
          }
          return !(!If.effect || !If.effect.isReady()) && (ef._renderId = Lf.getRenderId(), bf._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ff, tf, If) {
          const bf = this.pW(),
            ef = If.materialDefines;
          if (!ef) return;
          const Lf = If.effect;
          if (!Lf) return;
          this._activeEffect = Lf, this.bindOnlyWorldMatrix(ff), this._activeEffect.setMatrix("viewProjection", bf.getTransformMatrix()), this._mustRebind(bf, Lf, If) && ((0, of.f)(Lf, this, bf), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Cf.q)(ef, Lf, bf)), bf.fogEnabled && tf.applyFog && bf.fogMode !== Df.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", bf.getViewMatrix()), (0, Cf.g)(bf, tf, this._activeEffect, this.rawHdrOutput);
          const Ef = bf.activeCamera;
          if (Ef) {
            const ff = Ef.getWorldMatrix();
            this._cameraPosition.x = ff.m[12], this._cameraPosition.y = ff.m[13], this._cameraPosition.z = ff.m[14], this._activeEffect.setVector3("cameraPosition", nf.j.Wk[0].Bx(this._cameraPosition).lIf(bf.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ff = bf.mC()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Uf(ff?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ff = Math.PI * (this.inclination - .5),
              tf = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.UD * Math.cos(tf) * Math.cos(ff), this.sunPosition.y = this.UD * Math.sin(-ff), this.sunPosition.z = this.UD * Math.sin(tf) * Math.cos(ff), nf.i.FromUnitVectorsToRef(nf.n.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(tf, this._activeEffect, If)
        }
        getAnimatables() {
          return []
        }
        dispose(ff) {
          super.dispose(ff)
        }
        clone(tf) {
          return Lf.e.Clone((() => new ff(tf, this.pW())), this)
        }
        serialize() {
          const ff = super.serialize();
          return ff.customType = "BABYLON.SkyMaterial", ff
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(tf, If, bf) {
          return Lf.e.Parse((() => new ff(tf.name, If)), tf, If, bf)
        }
      }, (() => {
        const If = "function" === typeof Symbol && Symbol.metadata ? Object.create(Sf[Symbol.metadata] ?? null) : void 0;
        tf = [(0, ef.J)()], Ef = [(0, ef.J)()], df = [(0, ef.J)()], zf = [(0, ef.J)()], Jf = [(0, ef.J)()], rf = [(0, ef.J)()], Tf = [(0, ef.J)()], Of = [(0, ef.J)()], kf = [(0, ef.I)()], Kf = [(0, ef.J)()], lf = [(0, ef.I)()], Bf = [(0, ef.I)()], Qf = [(0, ef.J)()], Yf = [(0, ef.J)()], Af = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ff => "luminance" in ff,
            get: ff => ff.luminance,
            set: (ff, tf) => {
              ff.luminance = tf
            }
          },
          metadata: If
        }, Vf, jf), (0, bf.j)(null, null, Ef, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ff => "turbidity" in ff,
            get: ff => ff.turbidity,
            set: (ff, tf) => {
              ff.turbidity = tf
            }
          },
          metadata: If
        }, Rf, Pf), (0, bf.j)(null, null, df, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ff => "rayleigh" in ff,
            get: ff => ff.rayleigh,
            set: (ff, tf) => {
              ff.rayleigh = tf
            }
          },
          metadata: If
        }, yf, mf), (0, bf.j)(null, null, zf, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ff => "mieCoefficient" in ff,
            get: ff => ff.mieCoefficient,
            set: (ff, tf) => {
              ff.mieCoefficient = tf
            }
          },
          metadata: If
        }, hf, vf), (0, bf.j)(null, null, Jf, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ff => "mieDirectionalG" in ff,
            get: ff => ff.mieDirectionalG,
            set: (ff, tf) => {
              ff.mieDirectionalG = tf
            }
          },
          metadata: If
        }, Nf, Gf), (0, bf.j)(null, null, rf, {
          kind: "field",
          name: "UD",
          static: !1,
          private: !1,
          access: {
            has: ff => "UD" in ff,
            get: ff => ff.UD,
            set: (ff, tf) => {
              ff.UD = tf
            }
          },
          metadata: If
        }, Zf, xf), (0, bf.j)(null, null, Tf, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ff => "inclination" in ff,
            get: ff => ff.inclination,
            set: (ff, tf) => {
              ff.inclination = tf
            }
          },
          metadata: If
        }, Mf, Wf), (0, bf.j)(null, null, Of, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ff => "azimuth" in ff,
            get: ff => ff.azimuth,
            set: (ff, tf) => {
              ff.azimuth = tf
            }
          },
          metadata: If
        }, qf, gf), (0, bf.j)(null, null, kf, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ff => "sunPosition" in ff,
            get: ff => ff.sunPosition,
            set: (ff, tf) => {
              ff.sunPosition = tf
            }
          },
          metadata: If
        }, pf, Ff), (0, bf.j)(null, null, Kf, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ff => "useSunPosition" in ff,
            get: ff => ff.useSunPosition,
            set: (ff, tf) => {
              ff.useSunPosition = tf
            }
          },
          metadata: If
        }, Hf, ft), (0, bf.j)(null, null, lf, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ff => "cameraOffset" in ff,
            get: ff => ff.cameraOffset,
            set: (ff, tf) => {
              ff.cameraOffset = tf
            }
          },
          metadata: If
        }, tt, It), (0, bf.j)(null, null, Bf, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ff => "up" in ff,
            get: ff => ff.up,
            set: (ff, tf) => {
              ff.up = tf
            }
          },
          metadata: If
        }, bt, et), (0, bf.j)(null, null, Qf, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ff => "dithering" in ff,
            get: ff => ff.dithering,
            set: (ff, tf) => {
              ff.dithering = tf
            }
          },
          metadata: If
        }, Lt, nt), (0, bf.j)(null, null, Yf, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ff => "rawHdrOutput" in ff,
            get: ff => ff.rawHdrOutput,
            set: (ff, tf) => {
              ff.rawHdrOutput = tf
            }
          },
          metadata: If
        }, Et, dt), (0, bf.j)(null, null, Af, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ff => "cloudiness" in ff,
            get: ff => ff.cloudiness,
            set: (ff, tf) => {
              ff.cloudiness = tf
            }
          },
          metadata: If
        }, ct, st), If && Object.defineProperty(ff, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: If
        })
      })(), ff._ShaderLoader = new uf.d((() => [If.e(349).then((() => If(66632))), If.e(344).then((() => If(66638)))]), (() => [If.e(359).then((() => If(66645))), If.e(354).then((() => If(66651)))])), ff
    })();
    (0, zf.d)("BABYLON.SkyMaterial", Jf)
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);