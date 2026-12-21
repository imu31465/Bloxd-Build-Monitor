export const id = 409;
export const ids = [409];
export const modules = {
  66121: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(43435),
      Yk = jk(66125);
    class Qk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = jk, this.Hrk = [], this._maxBlockCapacity = Rk || 64, this._selectionContent = new rk.e(1024), this._creationFunc = kk
      }
      update(kk, Rk, jk) {
        Yk.d._CreateBlocks(kk, Rk, jk, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Urk(kk) {
        for (let Rk = 0; Rk < this.blocks.length; Rk++) {
          this.blocks[Rk].addEntry(kk)
        }
      }
      Nrk(kk) {
        for (let Rk = 0; Rk < this.blocks.length; Rk++) {
          this.blocks[Rk].removeEntry(kk)
        }
      }
      select(kk, Rk) {
        this._selectionContent.reset();
        for (let jk = 0; jk < this.blocks.length; jk++) {
          this.blocks[jk].select(kk, this._selectionContent, Rk)
        }
        return Rk ? this._selectionContent.concat(this.Hrk) : this._selectionContent.concatWithNoDuplicate(this.Hrk), this._selectionContent
      }
      intersects(kk, Rk, jk) {
        this._selectionContent.reset();
        for (let rk = 0; rk < this.blocks.length; rk++) {
          this.blocks[rk].intersects(kk, Rk, this._selectionContent, jk)
        }
        return jk ? this._selectionContent.concat(this.Hrk) : this._selectionContent.concatWithNoDuplicate(this.Hrk), this._selectionContent
      }
      intersectsRay(kk) {
        this._selectionContent.reset();
        for (let Rk = 0; Rk < this.blocks.length; Rk++) {
          this.blocks[Rk].intersectsRay(kk, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.Hrk), this._selectionContent
      }
    }
    Qk.CreationFuncForMeshes = (kk, Rk) => {
      const jk = kk.B3();
      !kk.isBlocked && jk.boundingBox.intersectsMinMax(Rk.krk, Rk.Mjk) && Rk.entries.push(kk)
    }, Qk.CreationFuncForSubMeshes = (kk, Rk) => {
      kk.B3().boundingBox.intersectsMinMax(Rk.krk, Rk.Mjk) && Rk.entries.push(kk)
    }
  },
  66125: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    var rk = jk(43312),
      Yk = jk(43625);
    class Qk {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.entries = [], this.Zrk = new Array, this._capacity = jk, this._depth = rk, this._maxDepth = Yk, this._creationFunc = Qk, this._minPoint = kk, this._maxPoint = Rk, this.Zrk.push(kk.clone()), this.Zrk.push(Rk.clone()), this.Zrk.push(kk.clone()), this.Zrk[2].x = Rk.x, this.Zrk.push(kk.clone()), this.Zrk[3].y = Rk.y, this.Zrk.push(kk.clone()), this.Zrk[4].z = Rk.z, this.Zrk.push(Rk.clone()), this.Zrk[5].z = kk.z, this.Zrk.push(Rk.clone()), this.Zrk[6].x = kk.x, this.Zrk.push(Rk.clone()), this.Zrk[7].y = kk.y
      }
      get capacity() {
        return this._capacity
      }
      get krk() {
        return this._minPoint
      }
      get Mjk() {
        return this._maxPoint
      }
      addEntry(kk) {
        if (this.blocks)
          for (let Rk = 0; Rk < this.blocks.length; Rk++) {
            this.blocks[Rk].addEntry(kk)
          } else this._creationFunc(kk, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(kk) {
        if (this.blocks) {
          for (let Rk = 0; Rk < this.blocks.length; Rk++) {
            this.blocks[Rk].removeEntry(kk)
          }
          return
        }
        const Rk = this.entries.indexOf(kk);
        Rk > -1 && this.entries.splice(Rk, 1)
      }
      addEntries(kk) {
        for (let Rk = 0; Rk < kk.length; Rk++) {
          const jk = kk[Rk];
          this.addEntry(jk)
        }
      }
      select(kk, Rk, jk) {
        if (Yk.d.IsInFrustum(this.Zrk, kk)) {
          if (this.blocks) {
            for (let rk = 0; rk < this.blocks.length; rk++) {
              this.blocks[rk].select(kk, Rk, jk)
            }
            return
          }
          jk ? Rk.concat(this.entries) : Rk.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(kk, Rk, jk, rk) {
        if (Yk.d.IntersectsSphere(this._minPoint, this._maxPoint, kk, Rk)) {
          if (this.blocks) {
            for (let Yk = 0; Yk < this.blocks.length; Yk++) {
              this.blocks[Yk].intersects(kk, Rk, jk, rk)
            }
            return
          }
          rk ? jk.concat(this.entries) : jk.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(kk, Rk) {
        if (kk.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let jk = 0; jk < this.blocks.length; jk++) {
              this.blocks[jk].intersectsRay(kk, Rk)
            }
            return
          }
          Rk.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Qk._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(kk, Rk, jk, Yk, wk, Tk, ck, yk) {
        ck.blocks = new Array;
        const Uk = new rk.q((Rk.x - kk.x) / 2, (Rk.y - kk.y) / 2, (Rk.z - kk.z) / 2);
        for (let rk = 0; rk < 2; rk++)
          for (let Rk = 0; Rk < 2; Rk++)
            for (let Ak = 0; Ak < 2; Ak++) {
              const Ck = kk.add(Uk.multiplyByFloats(rk, Rk, Ak)),
                Ek = kk.add(Uk.multiplyByFloats(rk + 1, Rk + 1, Ak + 1)),
                Gk = new Qk(Ck, Ek, Yk, wk + 1, Tk, yk);
              Gk.addEntries(jk), ck.blocks.push(Gk)
            }
      }
    }
  },
  66134: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk
    });
    var rk = jk(43416),
      Yk = jk(43312),
      Qk = jk(43735),
      wk = jk(66073),
      Tk = jk(43503),
      ck = jk(43174),
      yk = jk(66121);
    class Uk {
      constructor(kk) {
        this.name = Tk.c.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new wk.q(Yk.q.Zero(), new Yk.q(1, 1, 1)), (kk = kk || ck.d.LastCreatedScene) && (this.OR = kk, this.OR.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.OR.getActiveSubMeshCandidates = kk => this.getActiveSubMeshCandidates(kk), this.OR.getCollidingSubMeshCandidates = (kk, Rk) => this.getCollidingSubMeshCandidates(kk, Rk), this.OR.getIntersectingSubMeshCandidates = (kk, Rk) => this.getIntersectingSubMeshCandidates(kk, Rk))
      }
      register() {
        this.OR.onMeshRemovedObservable.add((kk => {
          const Rk = this.OR.selectionOctree;
          if (void 0 !== Rk && null !== Rk) {
            const jk = Rk.Hrk.indexOf(kk); - 1 !== jk && Rk.Hrk.splice(jk, 1)
          }
        })), this.OR.onMeshImportedObservable.add((kk => {
          const Rk = this.OR.selectionOctree;
          void 0 !== Rk && null !== Rk && Rk.Urk(kk)
        }))
      }
      getActiveMeshCandidates() {
        return this.OR.srk?.select(this.OR.frustumPlanes) || this.OR._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(kk) {
        if (kk._submeshesOctree && kk.useOctreeForRenderingSelection) {
          return kk._submeshesOctree.select(this.OR.frustumPlanes)
        }
        return this.OR._getDefaultSubMeshCandidates(kk)
      }
      getIntersectingSubMeshCandidates(kk, Rk) {
        if (kk._submeshesOctree && kk.useOctreeForPicking) {
          wk.q.TransformToRef(Rk, kk.getWorldMatrix(), this._tempRay);
          return kk._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.OR._getDefaultSubMeshCandidates(kk)
      }
      getCollidingSubMeshCandidates(kk, Rk) {
        if (kk._submeshesOctree && kk.useOctreeForCollisions) {
          const jk = Rk._velocityWorldLength + Math.max(Rk._radius.x, Rk._radius.y, Rk._radius.z);
          return kk._submeshesOctree.intersects(Rk._basePointWorld, jk)
        }
        return this.OR._getDefaultSubMeshCandidates(kk)
      }
      rebuild() {}
      dispose() {}
    }
    let Ak = !1;
    Ak || (Ak = !0, rk.f.prototype.createOrUpdateSelectionOctree = function() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        jk = this._getComponent(Tk.c.NAME_OCTREE);
      jk || (jk = new Uk(this), this.Rm(jk)), this.srk || (this.srk = new yk.b(yk.b.CreationFuncForMeshes, kk, Rk));
      const rk = this.getWorldExtends();
      return this.srk.update(rk.min, rk.max, this.meshes), this.srk
    }, Object.defineProperty(rk.f.prototype, "selectionOctree", {
      get: function() {
        return this.srk
      },
      enumerable: !0,
      configurable: !0
    }), Qk.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const jk = this.e_();
      let rk = jk._getComponent(Tk.c.NAME_OCTREE);
      rk || (rk = new Uk(jk), jk.Rm(rk)), this._submeshesOctree || (this._submeshesOctree = new yk.b(yk.b.CreationFuncForSubMeshes, kk, Rk)), this.computeWorldMatrix(!0);
      const Yk = this.B3().boundingBox;
      return this._submeshesOctree.update(Yk.minimumWorld, Yk.maximumWorld, this.JF), this._submeshesOctree
    })
  },
  66073: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Fk,
      d: () => Lk,
      e: () => Gk,
      g: () => Ek,
      h: () => pk,
      j: () => ak,
      k: () => qk,
      n: () => Kk,
      p: () => nk,
      q: () => Ak
    });
    var rk = jk(43317),
      Yk = jk(43312),
      Qk = jk(43323),
      wk = jk(43614),
      Tk = jk(43458),
      ck = jk(43174),
      yk = jk(43531);
    const Uk = {
      internalPickerForMesh: void 0
    };
    class Ak {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rk.e;
        this.origin = kk, this.direction = Rk, this.length = jk, this.epsilon = Yk
      }
      clone() {
        return new Ak(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const rk = Ak._TmpVector3[0].jrk(kk.x - jk, kk.y - jk, kk.z - jk),
          Yk = Ak._TmpVector3[1].jrk(Rk.x + jk, Rk.y + jk, Rk.z + jk);
        let Qk, wk, Tk, ck, yk = 0,
          Uk = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < rk.x || this.origin.x > Yk.x) return !1
        } else if (Qk = 1 / this.direction.x, wk = (rk.x - this.origin.x) * Qk, Tk = (Yk.x - this.origin.x) * Qk, Tk === -1 / 0 && (Tk = 1 / 0), wk > Tk && (ck = wk, wk = Tk, Tk = ck), yk = Math.max(wk, yk), Uk = Math.min(Tk, Uk), yk > Uk) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < rk.y || this.origin.y > Yk.y) return !1
        } else if (Qk = 1 / this.direction.y, wk = (rk.y - this.origin.y) * Qk, Tk = (Yk.y - this.origin.y) * Qk, Tk === -1 / 0 && (Tk = 1 / 0), wk > Tk && (ck = wk, wk = Tk, Tk = ck), yk = Math.max(wk, yk), Uk = Math.min(Tk, Uk), yk > Uk) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < rk.z || this.origin.z > Yk.z) return !1
        } else if (Qk = 1 / this.direction.z, wk = (rk.z - this.origin.z) * Qk, Tk = (Yk.z - this.origin.z) * Qk, Tk === -1 / 0 && (Tk = 1 / 0), wk > Tk && (ck = wk, wk = Tk, Tk = ck), yk = Math.max(wk, yk), Uk = Math.min(Tk, Uk), yk > Uk) return !1;
        return !0
      }
      intersectsBox(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(kk.minimum, kk.maximum, Rk)
      }
      intersectsSphere(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = kk.center.x - this.origin.x,
          rk = kk.center.y - this.origin.y,
          Yk = kk.center.z - this.origin.z,
          Qk = jk * jk + rk * rk + Yk * Yk,
          wk = kk.radius + Rk,
          Tk = wk * wk;
        if (Qk <= Tk) return !0;
        const ck = jk * this.direction.x + rk * this.direction.y + Yk * this.direction.z;
        if (ck < 0) return !1;
        return Qk - ck * ck <= Tk
      }
      intersectsTriangle(kk, Rk, jk) {
        const rk = Ak._TmpVector3[0],
          Qk = Ak._TmpVector3[1],
          Tk = Ak._TmpVector3[2],
          ck = Ak._TmpVector3[3],
          yk = Ak._TmpVector3[4];
        Rk.subtractToRef(kk, rk), jk.subtractToRef(kk, Qk), Yk.q.CrossToRef(this.direction, Qk, Tk);
        const Uk = Yk.q.Dot(rk, Tk);
        if (0 === Uk) return null;
        const Ck = 1 / Uk;
        this.origin.subtractToRef(kk, ck);
        const Ek = Yk.q.Dot(ck, Tk) * Ck;
        if (Ek < -this.epsilon || Ek > 1 + this.epsilon) return null;
        Yk.q.CrossToRef(ck, rk, yk);
        const Gk = Yk.q.Dot(this.direction, yk) * Ck;
        if (Gk < -this.epsilon || Ek + Gk > 1 + this.epsilon) return null;
        const Lk = Yk.q.Dot(Qk, yk) * Ck;
        return Lk > this.length || Lk < 0 ? null : new wk.e(1 - Ek - Gk, Ek, Lk)
      }
      intersectsPlane(kk) {
        let Rk;
        const jk = Yk.q.Dot(kk.normal, this.direction);
        if (Math.abs(jk) < 9.99999997475243e-7) return null;
        {
          const rk = Yk.q.Dot(kk.normal, this.origin);
          return Rk = (-kk.d - rk) / jk, Rk < 0 ? Rk < -9.99999997475243e-7 ? null : 0 : Rk
        }
      }
      intersectsAxis(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (kk) {
          case "y": {
            const kk = (this.origin.y - Rk) / this.direction.y;
            return kk > 0 ? null : new Yk.q(this.origin.x + this.direction.x * -kk, Rk, this.origin.z + this.direction.z * -kk)
          }
          case "x": {
            const kk = (this.origin.x - Rk) / this.direction.x;
            return kk > 0 ? null : new Yk.q(Rk, this.origin.y + this.direction.y * -kk, this.origin.z + this.direction.z * -kk)
          }
          case "z": {
            const kk = (this.origin.z - Rk) / this.direction.z;
            return kk > 0 ? null : new Yk.q(this.origin.x + this.direction.x * -kk, this.origin.y + this.direction.y * -kk, Rk)
          }
          default:
            return null
        }
      }
      yYk(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Qk = arguments.length > 4 ? arguments[4] : void 0,
          wk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Tk = Yk.l.Matrix[0];
        return kk.getWorldMatrix().invertToRef(Tk), this._tmpRay ? Ak.TransformToRef(this, Tk, this._tmpRay) : this._tmpRay = Ak.Transform(this, Tk), kk.intersects(this._tmpRay, Rk, jk, rk, Qk, wk)
      }
      intersectsMeshes(kk, Rk, jk) {
        jk ? jk.length = 0 : jk = [];
        for (let rk = 0; rk < kk.length; rk++) {
          const Yk = this.yYk(kk[rk], Rk);
          Yk.hit && jk.push(Yk)
        }
        return jk.sort(this._comparePickingInfo), jk
      }
      _comparePickingInfo(kk, Rk) {
        return kk.distance < Rk.distance ? -1 : kk.distance > Rk.distance ? 1 : 0
      }
      intersectionSegment(kk, Rk, jk) {
        const rk = this.origin,
          Qk = Yk.l.jF[0],
          wk = Yk.l.jF[1],
          Tk = Yk.l.jF[2],
          ck = Yk.l.jF[3];
        Rk.subtractToRef(kk, Qk), this.direction.scaleToRef(Ak._Rayl, Tk), rk.addToRef(Tk, wk), kk.subtractToRef(rk, ck);
        const yk = Yk.q.Dot(Qk, Qk),
          Uk = Yk.q.Dot(Qk, Tk),
          Ck = Yk.q.Dot(Tk, Tk),
          Ek = Yk.q.Dot(Qk, ck),
          Gk = Yk.q.Dot(Tk, ck),
          Lk = yk * Ck - Uk * Uk;
        let Dk, bk, Bk = Lk,
          Ik = Lk;
        Lk < Ak._Smallnum ? (Dk = 0, Bk = 1, bk = Gk, Ik = Ck) : (Dk = Uk * Gk - Ck * Ek, bk = yk * Gk - Uk * Ek, Dk < 0 ? (Dk = 0, bk = Gk, Ik = Ck) : Dk > Bk && (Dk = Bk, bk = Gk + Uk, Ik = Ck)), bk < 0 ? (bk = 0, -Ek < 0 ? Dk = 0 : -Ek > yk ? Dk = Bk : (Dk = -Ek, Bk = yk)) : bk > Ik && (bk = Ik, -Ek + Uk < 0 ? Dk = 0 : -Ek + Uk > yk ? Dk = Bk : (Dk = -Ek + Uk, Bk = yk));
        const dk = Math.abs(Dk) < Ak._Smallnum ? 0 : Dk / Bk,
          lk = Math.abs(bk) < Ak._Smallnum ? 0 : bk / Ik,
          Sk = Yk.l.jF[4];
        Tk.scaleToRef(lk, Sk);
        const qk = Yk.l.jF[5];
        Qk.scaleToRef(dk, qk), qk.addInPlace(ck);
        const nk = Yk.l.jF[6];
        qk.subtractToRef(Sk, nk);
        return lk > 0 && lk <= this.length && nk.lengthSquared() < jk * jk ? qk.length() : -1
      }
      update(kk, Rk, jk, rk, Qk, wk, Tk) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Ak._RayDistant || (Ak._RayDistant = Ak.Zero()), Ak._RayDistant.unprojectRayToRef(kk, Rk, jk, rk, Yk.e.IdentityReadOnly, wk, Tk);
          const ck = Yk.l.Matrix[0];
          Qk.invertToRef(ck), Ak.TransformToRef(Ak._RayDistant, ck, this)
        } else this.unprojectRayToRef(kk, Rk, jk, rk, Qk, wk, Tk);
        return this
      }
      static Zero() {
        return new Ak(Yk.q.Zero(), Yk.q.Zero())
      }
      static CreateNew(kk, Rk, jk, rk, Yk, Qk, wk) {
        return Ak.Zero().update(kk, Rk, jk, rk, Yk, Qk, wk)
      }
      static CreateNewFromTo(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yk.e.IdentityReadOnly;
        const rk = new Ak(new Yk.q(0, 0, 0), new Yk.q(0, 0, 0));
        return Ak.CreateFromToToRef(kk, Rk, rk, jk)
      }
      static CreateFromToToRef(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yk.e.IdentityReadOnly;
        jk.origin.U_(kk);
        const Qk = Rk.subtractToRef(kk, jk.direction),
          wk = Math.sqrt(Qk.x * Qk.x + Qk.y * Qk.y + Qk.z * Qk.z);
        return jk.length = wk, jk.direction.normalize(), Ak.TransformToRef(jk, rk, jk)
      }
      static Transform(kk, Rk) {
        const jk = new Ak(new Yk.q(0, 0, 0), new Yk.q(0, 0, 0));
        return Ak.TransformToRef(kk, Rk, jk), jk
      }
      static TransformToRef(kk, Rk, jk) {
        Yk.q.TransformCoordinatesToRef(kk.origin, Rk, jk.origin), Yk.q.TransformNormalToRef(kk.direction, Rk, jk.direction), jk.length = kk.length, jk.epsilon = kk.epsilon;
        const rk = jk.direction,
          Qk = rk.length();
        if (0 !== Qk && 1 !== Qk) {
          const kk = 1 / Qk;
          rk.x *= kk, rk.y *= kk, rk.z *= kk, jk.length *= Qk
        }
        return jk
      }
      unprojectRayToRef(kk, Rk, jk, rk, Qk, wk, Tk) {
        const yk = Yk.l.Matrix[0];
        Qk.multiplyToRef(wk, yk), yk.multiplyToRef(Tk, yk), yk.invert();
        const Uk = ck.d.LastCreatedEngine,
          Ak = Yk.l.jF[0];
        Ak.x = kk / jk * 2 - 1, Ak.y = -(Rk / rk * 2 - 1), Ak.z = Uk?.y_ ? 1 : Uk?.isNDCHalfZRange ? 0 : -1;
        const Ck = Yk.l.jF[1].jrk(Ak.x, Ak.y, 1 - 1e-8),
          Ek = Yk.l.jF[2],
          Gk = Yk.l.jF[3];
        Yk.q.TransformCoordinatesToRef(Ak, yk, Ek), Yk.q.TransformCoordinatesToRef(Ck, yk, Gk), this.origin.U_(Ek), Gk.subtractToRef(Ek, this.direction), this.direction.normalize()
      }
    }

    function Ck(kk, Rk, jk, rk, Yk) {
      let Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const wk = Ak.Zero();
      return Ek(kk, Rk, jk, rk, wk, Yk, Qk), wk
    }

    function Ek(kk, Rk, jk, rk, Qk, wk) {
      let Tk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ck = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const yk = kk.YB();
      if (!wk && !(wk = kk.activeCamera) && !(wk = kk.cameraToUseForPointers)) return kk;
      const Uk = wk.viewport,
        Ak = yk.getRenderHeight(),
        {
          x: Ck,
          y: Ek,
          width: Gk,
          height: Lk
        } = Uk.toGlobal(yk.getRenderWidth(), Ak),
        Dk = 1 / yk.getHardwareScalingLevel();
      return Rk = Rk * Dk - Ck, jk = jk * Dk - (Ak - Ek - Lk), Qk.update(Rk, jk, Gk, Lk, rk || Yk.e.IdentityReadOnly, Tk ? Yk.e.IdentityReadOnly : wk.getViewMatrix(), wk.getProjectionMatrix(), ck), kk
    }

    function Gk(kk, Rk, jk, rk) {
      const Yk = Ak.Zero();
      return Lk(kk, Rk, jk, Yk, rk), Yk
    }

    function Lk(kk, Rk, jk, rk, Qk) {
      if (!Tk.b) return kk;
      const wk = kk.YB();
      if (!Qk && !(Qk = kk.activeCamera) && !(Qk = kk.cameraToUseForPointers)) throw new Error("Active camera not set");
      const ck = Qk.viewport,
        yk = wk.getRenderHeight(),
        {
          x: Uk,
          y: Ak,
          width: Ck,
          height: Ek
        } = ck.toGlobal(wk.getRenderWidth(), yk),
        Gk = Yk.e.Identity(),
        Lk = 1 / wk.getHardwareScalingLevel();
      return Rk = Rk * Lk - Uk, jk = jk * Lk - (yk - Ak - Ek), rk.update(Rk, jk, Ck, Ek, Gk, Gk, Qk.getProjectionMatrix()), kk
    }

    function Dk(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
      return bk(kk, jk, rk, Rk(rk, jk.enableDistantPicking), Yk, Qk, wk, Tk)
    }

    function bk(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
      const ck = Rk.intersects(rk, Yk, wk, Qk, jk, Tk);
      return ck && ck.hit ? !Yk && null != kk && ck.distance >= kk.distance ? null : ck : null
    }

    function Bk(kk, Rk) {
      return "InstancedLinesMesh" === kk || "LinesMesh" === kk ? Rk.intersectionThreshold : 0
    }

    function Ik(kk) {
      const Rk = kk.getClassName();
      if ("GreasedLineMesh" === Rk) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const jk = kk.rawBoundingInfo;
      return {
        rawBoundingInfo: jk,
        intersectionThreshold: jk ? Bk(Rk, kk) : 0
      }
    }

    function dk(kk, Rk, jk, rk, Yk) {
      const Qk = kk(jk, Rk.enableDistantPicking);
      return Qk.intersectsSphere(rk.mrk, Yk) && Qk.intersectsBox(rk.boundingBox, Yk) ? Qk : null
    }

    function lk(kk, Rk, jk, rk, Qk, wk) {
      let ck = null;
      const yk = !!(kk.activeCameras && kk.activeCameras.length > 1 && kk.cameraToUseForPointers !== kk.activeCamera),
        Ak = kk.cameraToUseForPointers || kk.activeCamera,
        Ck = Uk.internalPickerForMesh || Dk,
        Ek = Ck === Dk;
      for (let Tk = 0; Tk < kk.meshes.length; Tk++) {
        const Uk = kk.meshes[Tk];
        if (jk) {
          if (!jk(Uk, -1)) continue
        } else if (!Uk.isEnabled() || !Uk.isVisible || !Uk.fN) continue;
        const Gk = yk && Uk.isWorldMatrixCameraDependent(),
          Lk = Uk.computeWorldMatrix(Gk, Ak);
        if (Uk.hasThinInstances && Uk.XYk) {
          const kk = Ck(ck, Rk, Uk, Lk, !0, !0, wk);
          if (kk) {
            if (Qk) return kk;
            const {
              rawBoundingInfo: Tk,
              intersectionThreshold: yk
            } = Ik(Uk), Ak = Uk._thinInstanceDataStorage.matrixData;
            if (Ak) {
              const kk = Yk.l.Matrix[0],
                Gk = Yk.l.Matrix[1],
                Dk = Math.min(Uk.JYk, Ak.length >> 4);
              for (let Bk = 0; Bk < Dk; Bk++) {
                if (jk && !jk(Uk, Bk)) continue;
                Yk.e.FromArrayToRef(Ak, Bk << 4, kk), kk.multiplyToRef(Lk, Gk);
                const Dk = Ek && Tk ? dk(Rk, Uk, Gk, Tk, yk) : null;
                if (Ek && Tk && !Dk) continue;
                const Ik = Ek && Dk ? bk(ck, Uk, Gk, Dk, rk, Qk, wk, !0) : Ck(ck, Rk, Uk, Gk, rk, Qk, wk, !0);
                if (Ik && (ck = Ik, ck.thinInstanceIndex = Bk, rk)) return ck
              }
            }
          }
        } else {
          const kk = Ck(ck, Rk, Uk, Lk, rk, Qk, wk);
          if (kk && (ck = kk, rk)) return ck
        }
      }
      return ck || new Tk.b
    }

    function Sk(kk, Rk, jk, rk) {
      if (!Tk.b) return null;
      const Qk = [],
        wk = !!(kk.activeCameras && kk.activeCameras.length > 1 && kk.cameraToUseForPointers !== kk.activeCamera),
        ck = kk.cameraToUseForPointers || kk.activeCamera,
        yk = Uk.internalPickerForMesh || Dk,
        Ak = yk === Dk;
      for (let Tk = 0; Tk < kk.meshes.length; Tk++) {
        const Uk = kk.meshes[Tk];
        if (jk) {
          if (!jk(Uk, -1)) continue
        } else if (!Uk.isEnabled() || !Uk.isVisible || !Uk.fN) continue;
        const Ck = wk && Uk.isWorldMatrixCameraDependent(),
          Ek = Uk.computeWorldMatrix(Ck, ck);
        if (Uk.hasThinInstances && Uk.XYk) {
          if (yk(null, Rk, Uk, Ek, !0, !0, rk)) {
            const {
              rawBoundingInfo: kk,
              intersectionThreshold: wk
            } = Ik(Uk), Tk = Uk._thinInstanceDataStorage.matrixData;
            if (Tk) {
              const ck = Yk.l.Matrix[0],
                Ck = Yk.l.Matrix[1],
                Gk = Math.min(Uk.JYk, Tk.length >> 4);
              for (let Lk = 0; Lk < Gk; Lk++) {
                if (jk && !jk(Uk, Lk)) continue;
                Yk.e.FromArrayToRef(Tk, Lk << 4, ck), ck.multiplyToRef(Ek, Ck);
                const Gk = Ak && kk ? dk(Rk, Uk, Ck, kk, wk) : null;
                if (Ak && kk && !Gk) continue;
                const Dk = Ak && Gk ? bk(null, Uk, Ck, Gk, !1, !1, rk, !0) : yk(null, Rk, Uk, Ck, !1, !1, rk, !0);
                Dk && (Dk.thinInstanceIndex = Lk, Qk.push(Dk))
              }
            }
          }
        } else {
          const kk = yk(null, Rk, Uk, Ek, !1, !1, rk);
          kk && Qk.push(kk)
        }
      }
      return Qk
    }

    function qk(kk, Rk, jk, rk, Qk, wk) {
      if (!Tk.b) return null;
      const ck = lk(kk, (rk => (kk._tempPickingRay || (kk._tempPickingRay = Ak.Zero()), Ek(kk, Rk, jk, rk, kk._tempPickingRay, wk || null), kk._tempPickingRay)), rk, Qk, !0);
      return ck && (ck.ray = Ck(kk, Rk, jk, Yk.e.Identity(), wk || null)), ck
    }

    function nk(kk, Rk, jk, rk, Qk, wk, Tk) {
      const ck = lk(kk, ((rk, Yk) => (kk._tempPickingRay || (kk._tempPickingRay = Ak.Zero()), Ek(kk, Rk, jk, rk, kk._tempPickingRay, wk || null, !1, Yk), kk._tempPickingRay)), rk, Qk, !1, Tk);
      return ck && (ck.ray = Ck(kk, Rk, jk, Yk.e.Identity(), wk || null)), ck
    }

    function Kk(kk, Rk, jk, rk, Qk) {
      const wk = lk(kk, (jk => (kk._pickWithRayInverseMatrix || (kk._pickWithRayInverseMatrix = Yk.e.Identity()), jk.invertToRef(kk._pickWithRayInverseMatrix), kk._cachedRayForTransform || (kk._cachedRayForTransform = Ak.Zero()), Ak.TransformToRef(Rk, kk._pickWithRayInverseMatrix, kk._cachedRayForTransform), kk._cachedRayForTransform)), jk, rk, !1, Qk);
      return wk && (wk.ray = Rk), wk
    }

    function ak(kk, Rk, jk, rk, Yk, Qk) {
      return Sk(kk, (rk => Ck(kk, Rk, jk, rk, Yk || null)), rk, Qk)
    }

    function pk(kk, Rk, jk, rk) {
      return Sk(kk, (jk => (kk._pickWithRayInverseMatrix || (kk._pickWithRayInverseMatrix = Yk.e.Identity()), jk.invertToRef(kk._pickWithRayInverseMatrix), kk._cachedRayForTransform || (kk._cachedRayForTransform = Ak.Zero()), Ak.TransformToRef(Rk, kk._pickWithRayInverseMatrix, kk._cachedRayForTransform), kk._cachedRayForTransform)), jk, rk)
    }

    function zk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        rk = arguments.length > 3 ? arguments[3] : void 0,
        Qk = arguments.length > 4 ? arguments[4] : void 0;
      rk || (rk = kk.getWorldMatrix()), Rk.length = jk, Qk ? Rk.origin.U_(Qk) : Rk.origin.U_(kk.position);
      const wk = Yk.l.jF[2];
      wk.set(0, 0, kk._scene.useRightHandedSystem ? -1 : 1);
      const Tk = Yk.l.jF[3];
      return Yk.q.TransformNormalToRef(wk, rk, Tk), Yk.q.NormalizeToRef(Tk, Rk.direction), Rk
    }

    function Fk(kk, Rk) {
      Rk && (Rk.prototype.getForwardRay = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Rk = arguments.length > 1 ? arguments[1] : void 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        return zk(this, new Ak(Yk.q.Zero(), Yk.q.Zero(), kk), kk, Rk, jk)
      }, Rk.prototype.getForwardRayToRef = function(kk) {
        return zk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), kk && (yk.b._IsPickingAvailable = !0, kk.prototype.createPickingRay = function(kk, Rk, jk, rk) {
        return Ck(this, kk, Rk, jk, rk, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Ak._TmpVector3 = (0, Qk.e)(6, Yk.q.Zero), Ak._RayDistant = Ak.Zero(), Ak._Smallnum = 1e-8, Ak._Rayl = 1e9
  },
  66066: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk.q
    });
    var rk = jk(43416),
      Yk = jk(43552),
      Qk = jk(66073);
    let wk = !1;
    wk || (wk = !0, (0, Qk.b)(rk.f, Yk.e), rk.f.prototype.createPickingRayToRef = function(kk, Rk, jk, rk, Yk) {
      let wk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Tk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Qk.g)(this, kk, Rk, jk, rk, Yk, wk, Tk)
    }, rk.f.prototype.createPickingRayInCameraSpace = function(kk, Rk, jk) {
      return (0, Qk.e)(this, kk, Rk, jk)
    }, rk.f.prototype.createPickingRayInCameraSpaceToRef = function(kk, Rk, jk, rk) {
      return (0, Qk.d)(this, kk, Rk, jk, rk)
    }, rk.f.prototype.pickWithBoundingInfo = function(kk, Rk, jk, rk, Yk) {
      return (0, Qk.k)(this, kk, Rk, jk, rk, Yk)
    }, rk.f.prototype.lE = function(kk, Rk, jk, rk, Yk, wk) {
      let Tk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Qk.p)(this, kk, Rk, jk, rk, Yk, wk, Tk)
    }, rk.f.prototype.pickWithRay = function(kk, Rk, jk, rk) {
      return (0, Qk.n)(this, kk, Rk, jk, rk)
    }, rk.f.prototype.multiPick = function(kk, Rk, jk, rk, Yk) {
      return (0, Qk.j)(this, kk, Rk, jk, rk, Yk)
    }, rk.f.prototype.multiPickWithRay = function(kk, Rk, jk) {
      return (0, Qk.h)(this, kk, Rk, jk)
    })
  },
  66112: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    class rk {}
    rk.AUTOSAMPLERSUFFIX = "Sampler", rk.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", rk.ALPHA_DISABLE = 0, rk.ALPHA_ADD = 1, rk.ALPHA_COMBINE = 2, rk.ALPHA_SUBTRACT = 3, rk.ALPHA_MULTIPLY = 4, rk.ALPHA_MAXIMIZED = 5, rk.ALPHA_ONEONE = 6, rk.ALPHA_PREMULTIPLIED = 7, rk.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, rk.ALPHA_INTERPOLATE = 9, rk.ALPHA_SCREENMODE = 10, rk.ALPHA_ONEONE_ONEONE = 11, rk.ALPHA_ALPHATOCOLOR = 12, rk.ALPHA_REVERSEONEMINUS = 13, rk.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, rk.ALPHA_ONEONE_ONEZERO = 15, rk.ALPHA_EXCLUSION = 16, rk.ALPHA_LAYER_ACCUMULATE = 17, rk.ALPHA_MIN = 18, rk.ALPHA_MAX = 19, rk.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, rk.ALPHA_REPLACE_COLOR = 21, rk.ALPHA_EQUATION_ADD = 0, rk.ALPHA_EQUATION_SUBSTRACT = 1, rk.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, rk.ALPHA_EQUATION_MAX = 3, rk.ALPHA_EQUATION_MIN = 4, rk.ALPHA_EQUATION_DARKEN = 5, rk.DELAYLOADSTATE_NONE = 0, rk.DELAYLOADSTATE_LOADED = 1, rk.DELAYLOADSTATE_LOADING = 2, rk.DELAYLOADSTATE_NOTLOADED = 4, rk.NEVER = 512, rk.ALWAYS = 519, rk.LESS = 513, rk.EQUAL = 514, rk.LEQUAL = 515, rk.GREATER = 516, rk.GEQUAL = 518, rk.NOTEQUAL = 517, rk.KEEP = 7680, rk.ZERO = 0, rk.REPLACE = 7681, rk.INCR = 7682, rk.DECR = 7683, rk.INVERT = 5386, rk.INCR_WRAP = 34055, rk.DECR_WRAP = 34056, rk.TEXTURE_CLAMP_ADDRESSMODE = 0, rk.TEXTURE_WRAP_ADDRESSMODE = 1, rk.TEXTURE_MIRROR_ADDRESSMODE = 2, rk.TEXTURE_REPETITION_NONE = 0, rk.TEXTURE_REPETITION_NOISE_BLEND = 1, rk.TEXTURE_REPETITION_HEX_TILING = 2, rk.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, rk.TEXTURE_REPETITION_VORONOI_BOMBING = 4, rk.TEXTURE_CREATIONFLAG_STORAGE = 1, rk.TEXTUREFORMAT_ALPHA = 0, rk.TEXTUREFORMAT_LUMINANCE = 1, rk.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, rk.TEXTUREFORMAT_RGB = 4, rk.TEXTUREFORMAT_RGBA = 5, rk.TEXTUREFORMAT_RED = 6, rk.TEXTUREFORMAT_R = 6, rk.TEXTUREFORMAT_R16_UNORM = 33322, rk.TEXTUREFORMAT_RG16_UNORM = 33324, rk.TEXTUREFORMAT_RGB16_UNORM = 32852, rk.TEXTUREFORMAT_RGBA16_UNORM = 32859, rk.TEXTUREFORMAT_R16_SNORM = 36760, rk.TEXTUREFORMAT_RG16_SNORM = 36761, rk.TEXTUREFORMAT_RGB16_SNORM = 36762, rk.TEXTUREFORMAT_RGBA16_SNORM = 36763, rk.TEXTUREFORMAT_RG = 7, rk.TEXTUREFORMAT_RED_INTEGER = 8, rk.TEXTUREFORMAT_R_INTEGER = 8, rk.TEXTUREFORMAT_RG_INTEGER = 9, rk.TEXTUREFORMAT_RGB_INTEGER = 10, rk.TEXTUREFORMAT_RGBA_INTEGER = 11, rk.TEXTUREFORMAT_BGRA = 12, rk.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, rk.TEXTUREFORMAT_DEPTH32_FLOAT = 14, rk.TEXTUREFORMAT_DEPTH16 = 15, rk.TEXTUREFORMAT_DEPTH24 = 16, rk.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, rk.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, rk.TEXTUREFORMAT_STENCIL8 = 19, rk.TEXTUREFORMAT_UNDEFINED = 4294967295, rk.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, rk.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, rk.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, rk.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, rk.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, rk.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, rk.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, rk.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, rk.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, rk.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, rk.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, rk.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, rk.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, rk.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, rk.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, rk.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, rk.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, rk.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, rk.TEXTURETYPE_UNSIGNED_BYTE = 0, rk.TEXTURETYPE_UNSIGNED_INT = 0, rk.TEXTURETYPE_FLOAT = 1, rk.TEXTURETYPE_HALF_FLOAT = 2, rk.TEXTURETYPE_BYTE = 3, rk.TEXTURETYPE_SHORT = 4, rk.TEXTURETYPE_UNSIGNED_SHORT = 5, rk.TEXTURETYPE_INT = 6, rk.TEXTURETYPE_UNSIGNED_INTEGER = 7, rk.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, rk.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, rk.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, rk.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, rk.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, rk.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, rk.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, rk.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, rk.TEXTURETYPE_UNDEFINED = 16, rk.TEXTURE_2D = 3553, rk.TEXTURE_2D_ARRAY = 35866, rk.TEXTURE_CUBE_MAP = 34067, rk.TEXTURE_CUBE_MAP_ARRAY = 3735928559, rk.TEXTURE_3D = 32879, rk.TEXTURE_NEAREST_SAMPLINGMODE = 1, rk.TEXTURE_NEAREST_NEAREST = 1, rk.TEXTURE_BILINEAR_SAMPLINGMODE = 2, rk.TEXTURE_LINEAR_LINEAR = 2, rk.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, rk.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, rk.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, rk.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, rk.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, rk.TEXTURE_NEAREST_LINEAR = 7, rk.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, rk.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, rk.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, rk.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, rk.TEXTURE_LINEAR_NEAREST = 12, rk.TEXTURE_EXPLICIT_MODE = 0, rk.TEXTURE_SPHERICAL_MODE = 1, rk.TEXTURE_PLANAR_MODE = 2, rk.TEXTURE_CUBIC_MODE = 3, rk.TEXTURE_PROJECTION_MODE = 4, rk.TEXTURE_SKYBOX_MODE = 5, rk.TEXTURE_INVCUBIC_MODE = 6, rk.TEXTURE_EQUIRECTANGULAR_MODE = 7, rk.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, rk.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, rk.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, rk.TEXTURE_FILTERING_QUALITY_HIGH = 64, rk.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, rk.TEXTURE_FILTERING_QUALITY_LOW = 8, rk.SCALEMODE_FLOOR = 1, rk.SCALEMODE_NEAREST = 2, rk.SCALEMODE_CEILING = 3, rk.MATERIAL_TextureDirtyFlag = 1, rk.MATERIAL_LightDirtyFlag = 2, rk.MATERIAL_FresnelDirtyFlag = 4, rk.MATERIAL_AttributesDirtyFlag = 8, rk.MATERIAL_MiscDirtyFlag = 16, rk.MATERIAL_PrePassDirtyFlag = 32, rk.MATERIAL_ImageProcessingDirtyFlag = 64, rk.MATERIAL_AllDirtyFlag = 127, rk.MATERIAL_TriangleFillMode = 0, rk.MATERIAL_WireFrameFillMode = 1, rk.MATERIAL_PointFillMode = 2, rk.MATERIAL_PointListDrawMode = 3, rk.MATERIAL_LineListDrawMode = 4, rk.MATERIAL_LineLoopDrawMode = 5, rk.MATERIAL_LineStripDrawMode = 6, rk.MATERIAL_TriangleStripDrawMode = 7, rk.MATERIAL_TriangleFanDrawMode = 8, rk.MATERIAL_ClockWiseSideOrientation = 0, rk.MATERIAL_CounterClockWiseSideOrientation = 1, rk.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, rk.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, rk.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, rk.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, rk.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, rk.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, rk.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, rk.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, rk.ACTION_NothingTrigger = 0, rk.ACTION_OnPickTrigger = 1, rk.ACTION_OnLeftPickTrigger = 2, rk.ACTION_OnRightPickTrigger = 3, rk.ACTION_OnCenterPickTrigger = 4, rk.ACTION_OnPickDownTrigger = 5, rk.ACTION_OnDoublePickTrigger = 6, rk.ACTION_OnPickUpTrigger = 7, rk.ACTION_OnPickOutTrigger = 16, rk.ACTION_OnLongPressTrigger = 8, rk.ACTION_OnPointerOverTrigger = 9, rk.ACTION_OnPointerOutTrigger = 10, rk.ACTION_OnEveryFrameTrigger = 11, rk.ACTION_OnIntersectionEnterTrigger = 12, rk.ACTION_OnIntersectionExitTrigger = 13, rk.ACTION_OnKeyDownTrigger = 14, rk.ACTION_OnKeyUpTrigger = 15, rk.PARTICLES_BILLBOARDMODE_Y = 2, rk.PARTICLES_BILLBOARDMODE_ALL = 7, rk.PARTICLES_BILLBOARDMODE_STRETCHED = 8, rk.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, rk.MESHES_CULLINGSTRATEGY_STANDARD = 0, rk.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, rk.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, rk.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, rk.SCENELOADER_NO_LOGGING = 0, rk.SCENELOADER_MINIMAL_LOGGING = 1, rk.SCENELOADER_SUMMARY_LOGGING = 2, rk.SCENELOADER_DETAILED_LOGGING = 3, rk.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, rk.PREPASS_POSITION_TEXTURE_TYPE = 1, rk.PREPASS_VELOCITY_TEXTURE_TYPE = 2, rk.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, rk.PREPASS_COLOR_TEXTURE_TYPE = 4, rk.PREPASS_DEPTH_TEXTURE_TYPE = 5, rk.PREPASS_NORMAL_TEXTURE_TYPE = 6, rk.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, rk.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, rk.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, rk.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, rk.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, rk.PREPASS_ALBEDO_TEXTURE_TYPE = 12, rk.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, rk.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, rk.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, rk.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, rk.BUFFER_CREATIONFLAG_READ = 1, rk.BUFFER_CREATIONFLAG_WRITE = 2, rk.BUFFER_CREATIONFLAG_READWRITE = 3, rk.BUFFER_CREATIONFLAG_UNIFORM = 4, rk.BUFFER_CREATIONFLAG_VERTEX = 8, rk.BUFFER_CREATIONFLAG_INDEX = 16, rk.BUFFER_CREATIONFLAG_STORAGE = 32, rk.BUFFER_CREATIONFLAG_INDIRECT = 64, rk.RENDERPASS_MAIN = 0, rk.INPUT_ALT_KEY = 18, rk.INPUT_CTRL_KEY = 17, rk.INPUT_META_KEY1 = 91, rk.INPUT_META_KEY2 = 92, rk.INPUT_META_KEY3 = 93, rk.INPUT_SHIFT_KEY = 16, rk.SNAPSHOTRENDERING_STANDARD = 0, rk.SNAPSHOTRENDERING_FAST = 1, rk.PERSPECTIVE_CAMERA = 0, rk.ORTHOGRAPHIC_CAMERA = 1, rk.FOVMODE_VERTICAL_FIXED = 0, rk.FOVMODE_HORIZONTAL_FIXED = 1, rk.RIG_MODE_NONE = 0, rk.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, rk.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, rk.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, rk.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, rk.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, rk.RIG_MODE_VR = 20, rk.RIG_MODE_CUSTOM = 22, rk.MAX_SUPPORTED_UV_SETS = 6, rk.GL_ALPHA_EQUATION_ADD = 32774, rk.GL_ALPHA_EQUATION_MIN = 32775, rk.GL_ALPHA_EQUATION_MAX = 32776, rk.GL_ALPHA_EQUATION_SUBTRACT = 32778, rk.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, rk.GL_ALPHA_FUNCTION_SRC = 768, rk.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, rk.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, rk.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, rk.GL_ALPHA_FUNCTION_DST_ALPHA = 772, rk.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, rk.GL_ALPHA_FUNCTION_DST_COLOR = 774, rk.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, rk.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, rk.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, rk.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, rk.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, rk.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, rk.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, rk.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, rk.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, rk.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, rk.SnippetUrl = "https://snippet.babylonjs.com", rk.FOGMODE_NONE = 0, rk.FOGMODE_EXP = 1, rk.FOGMODE_EXP2 = 2, rk.FOGMODE_LINEAR = 3, rk.BYTE = 5120, rk.UNSIGNED_BYTE = 5121, rk.SHORT = 5122, rk.UNSIGNED_SHORT = 5123, rk.INT = 5124, rk.UNSIGNED_INT = 5125, rk.FLOAT = 5126, rk.HALF_FLOAT = 5131, rk.PositionKind = "position", rk.NormalKind = "normal", rk.TangentKind = "tangent", rk.UVKind = "uv", rk.UV2Kind = "uv2", rk.UV3Kind = "uv3", rk.UV4Kind = "uv4", rk.UV5Kind = "uv5", rk.UV6Kind = "uv6", rk.ColorKind = "color", rk.ColorInstanceKind = "instanceColor", rk.MatricesIndicesKind = "matricesIndices", rk.MatricesWeightsKind = "matricesWeights", rk.MatricesIndicesExtraKind = "matricesIndicesExtra", rk.MatricesWeightsExtraKind = "matricesWeightsExtra", rk.ANIMATIONTYPE_FLOAT = 0, rk.ANIMATIONTYPE_VECTOR3 = 1, rk.ANIMATIONTYPE_QUATERNION = 2, rk.ANIMATIONTYPE_MATRIX = 3, rk.ANIMATIONTYPE_COLOR3 = 4, rk.ANIMATIONTYPE_COLOR4 = 7, rk.ANIMATIONTYPE_VECTOR2 = 5, rk.ANIMATIONTYPE_SIZE = 6, rk.ShadowMinZ = 0, rk.ShadowMaxZ = 1e4, rk.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, rk.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66082: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    var rk = jk(43345),
      Yk = jk(43352),
      Qk = jk(43312),
      wk = jk(43585),
      Tk = jk(43565);
    let ck = (() => {
      var kk;
      let Rk, jk, ck, yk, Uk = wk.d,
        Ak = [];
      return kk = class extends Uk {
        constructor() {
          super(...arguments), this._position = (0, rk.j)(this, Ak), this._needProjectionMatrixCompute = !0, this._viewMatrix = Qk.e.Identity(), this._projectionMatrix = Qk.e.Identity()
        }
        _setPosition(kk) {
          this._position = kk
        }
        get position() {
          return this._position
        }
        set position(kk) {
          this._setPosition(kk)
        }
        _setDirection(kk) {
          this._direction = kk
        }
        get direction() {
          return this._direction
        }
        set direction(kk) {
          this._setDirection(kk)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(kk) {
          this._shadowMinZ = kk, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(kk) {
          this._shadowMaxZ = kk, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Qk.q.Zero()), Qk.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Qk.q.Zero()), Qk.q.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(kk) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(kk) {
          return this.direction = Qk.q.Normalize(kk.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const kk = Qk.q.Cross(this.direction, Tk.c.Y),
            Rk = Qk.q.Cross(kk, this.direction);
          return Qk.q.RotationFromAxis(kk, Rk, this.direction)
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
          super._initCache(), this._cache.position = Qk.q.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(kk) {
          return !kk && this.isSynchronized() ? (this._currentRenderId = this.e_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.U_(this.position), this._worldMatrix || (this._worldMatrix = Qk.e.Identity()), Qk.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(kk) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : kk?.minZ || 0
        }
        getDepthMaxZ(kk) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : kk?.maxZ || 1e4
        }
        setShadowProjectionMatrix(kk, Rk, jk) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Rk, jk, kk) : this._setDefaultShadowProjectionMatrix(kk, Rk, jk), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(kk) {
          const Rk = Qk.l.jF[0];
          let jk = this.position;
          this.computeTransformedInformation() && (jk = this.transformedPosition), Qk.q.NormalizeToRef(this.getShadowDirection(kk), Rk), 1 === Math.abs(Qk.q.Dot(Rk, Qk.q.Up())) && (Rk.z = 1e-13);
          const rk = Qk.l.jF[1];
          return jk.addToRef(Rk, rk), Qk.e.LookAtLHToRef(jk, rk, Qk.q.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(kk, Rk) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, kk ?? this._viewMatrix, Rk ?? []), this._projectionMatrix
        }
      }, (() => {
        const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Uk[Symbol.metadata] ?? null) : void 0;
        Rk = [(0, Yk.J)()], jk = [(0, Yk.J)()], ck = [(0, Yk.L)()], yk = [(0, Yk.L)()], (0, rk.i)(kk, null, Rk, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: kk => "position" in kk,
            get: kk => kk.position
          },
          metadata: Qk
        }, null, Ak), (0, rk.i)(kk, null, jk, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: kk => "direction" in kk,
            get: kk => kk.direction
          },
          metadata: Qk
        }, null, Ak), (0, rk.i)(kk, null, ck, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: kk => "shadowMinZ" in kk,
            get: kk => kk.shadowMinZ
          },
          metadata: Qk
        }, null, Ak), (0, rk.i)(kk, null, yk, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: kk => "shadowMaxZ" in kk,
            get: kk => kk.shadowMaxZ
          },
          metadata: Qk
        }, null, Ak), Qk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qk
        })
      })(), kk
    })();
    var yk = jk(43554),
      Uk = jk(43336);
    let Ak = (() => {
        var kk;
        let Rk, jk, Tk, yk, Uk, Ak, Ck, Ek, Gk = ck,
          Lk = [],
          Dk = [],
          bk = [],
          Bk = [],
          Ik = [],
          dk = [],
          lk = [],
          Sk = [],
          qk = [],
          nk = [],
          Kk = [],
          ak = [],
          pk = [];
        return kk = class extends Gk {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(kk) {
            this._shadowFrustumSize = kk, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(kk) {
            this._shadowOrthoScale = kk, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(kk) {
            this._orthoLeft = kk
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(kk) {
            this._orthoRight = kk
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(kk) {
            this._orthoTop = kk
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(kk) {
            this._orthoBottom = kk
          }
          constructor(kk, Rk, jk, Yk) {
            super(kk, jk, Yk), this._shadowFrustumSize = ((0, rk.j)(this, Lk), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, rk.j)(this, Dk, !0), this.autoCalcShadowZBounds = ((0, rk.j)(this, bk), (0, rk.j)(this, Bk, !1)), this._orthoLeft = ((0, rk.j)(this, Ik), (0, rk.j)(this, dk, Number.MAX_VALUE)), this._orthoRight = ((0, rk.j)(this, lk), (0, rk.j)(this, Sk, Number.MIN_VALUE)), this._orthoTop = ((0, rk.j)(this, qk), (0, rk.j)(this, nk, Number.MIN_VALUE)), this._orthoBottom = ((0, rk.j)(this, Kk), (0, rk.j)(this, ak, Number.MAX_VALUE)), (0, rk.j)(this, pk), this.position = Rk.scale(-1), this.direction = Rk
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return wk.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(kk, Rk, jk) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(kk) : this._setDefaultAutoExtendShadowProjectionMatrix(kk, Rk, jk)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(kk) {
            const Rk = this.e_().activeCamera;
            Qk.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Rk ? Rk.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Rk ? Rk.maxZ : 1e4, kk, this.e_().YB().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(kk, Rk, jk) {
            const rk = this.e_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const kk = Qk.q.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let rk = Number.MAX_VALUE,
                Yk = -Number.MAX_VALUE;
              for (let wk = 0; wk < jk.length; wk++) {
                const Tk = jk[wk];
                if (!Tk) continue;
                const ck = Tk.B3().boundingBox;
                for (let jk = 0; jk < ck.vectorsWorld.length; jk++) Qk.q.TransformCoordinatesToRef(ck.vectorsWorld[jk], Rk, kk), kk.x < this._orthoLeft && (this._orthoLeft = kk.x), kk.y < this._orthoBottom && (this._orthoBottom = kk.y), kk.x > this._orthoRight && (this._orthoRight = kk.x), kk.y > this._orthoTop && (this._orthoTop = kk.y), this.autoCalcShadowZBounds && (kk.z < rk && (rk = kk.z), kk.z > Yk && (Yk = kk.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = rk, this._shadowMaxZ = Yk)
            }
            const Yk = this._orthoRight - this._orthoLeft,
              wk = this._orthoTop - this._orthoBottom,
              Tk = void 0 !== this.shadowMinZ ? this.shadowMinZ : rk?.minZ || 0,
              ck = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : rk?.maxZ || 1e4,
              yk = this.e_().YB().y_;
            Qk.e.OrthoOffCenterLHToRef(this._orthoLeft - Yk * this.shadowOrthoScale, this._orthoRight + Yk * this.shadowOrthoScale, this._orthoBottom - wk * this.shadowOrthoScale, this._orthoTop + wk * this.shadowOrthoScale, yk ? ck : Tk, yk ? Tk : ck, kk, this.e_().YB().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(kk, Rk) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Rk), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Rk), this)
          }
          transferToNodeMaterialEffect(kk, Rk) {
            return this.computeTransformedInformation() ? (kk.setFloat3(Rk, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (kk.setFloat3(Rk, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(kk) {
            const Rk = this._scene.YB();
            return !Rk.y_ && Rk.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(kk) {
            const Rk = this._scene.YB();
            return Rk.y_ && Rk.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(kk, Rk) {
            kk["DIRLIGHT" + Rk] = !0
          }
        }, (() => {
          const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gk[Symbol.metadata] ?? null) : void 0;
          Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], Tk = [(0, Yk.L)()], yk = [(0, Yk.L)()], Uk = [(0, Yk.L)("orthoLeft")], Ak = [(0, Yk.L)("orthoRight")], Ck = [(0, Yk.L)("orthoTop")], Ek = [(0, Yk.L)("orthoBottom")], (0, rk.i)(kk, null, Rk, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: kk => "shadowFrustumSize" in kk,
              get: kk => kk.shadowFrustumSize
            },
            metadata: Qk
          }, null, Lk), (0, rk.i)(kk, null, jk, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: kk => "shadowOrthoScale" in kk,
              get: kk => kk.shadowOrthoScale
            },
            metadata: Qk
          }, null, Lk), (0, rk.i)(null, null, Tk, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: kk => "autoUpdateExtends" in kk,
              get: kk => kk.autoUpdateExtends,
              set: (kk, Rk) => {
                kk.autoUpdateExtends = Rk
              }
            },
            metadata: Qk
          }, Dk, bk), (0, rk.i)(null, null, yk, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: kk => "autoCalcShadowZBounds" in kk,
              get: kk => kk.autoCalcShadowZBounds,
              set: (kk, Rk) => {
                kk.autoCalcShadowZBounds = Rk
              }
            },
            metadata: Qk
          }, Bk, Ik), (0, rk.i)(null, null, Uk, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: kk => "_orthoLeft" in kk,
              get: kk => kk._orthoLeft,
              set: (kk, Rk) => {
                kk._orthoLeft = Rk
              }
            },
            metadata: Qk
          }, dk, lk), (0, rk.i)(null, null, Ak, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: kk => "_orthoRight" in kk,
              get: kk => kk._orthoRight,
              set: (kk, Rk) => {
                kk._orthoRight = Rk
              }
            },
            metadata: Qk
          }, Sk, qk), (0, rk.i)(null, null, Ck, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: kk => "_orthoTop" in kk,
              get: kk => kk._orthoTop,
              set: (kk, Rk) => {
                kk._orthoTop = Rk
              }
            },
            metadata: Qk
          }, nk, Kk), (0, rk.i)(null, null, Ek, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: kk => "_orthoBottom" in kk,
              get: kk => kk._orthoBottom,
              set: (kk, Rk) => {
                kk._orthoBottom = Rk
              }
            },
            metadata: Qk
          }, ak, pk), Qk && Object.defineProperty(kk, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qk
          })
        })(), kk
      })(),
      Ck = !1;
    Ck || (Ck = !0, yk.c.AddNodeConstructor("Light_Type_1", ((kk, Rk) => () => new Ak(kk, Qk.q.Zero(), Rk))), (0, Uk.d)("BABYLON.DirectionalLight", Ak))
  },
  66107: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(45615);
    class Yk extends rk.g {
      constructor(kk, Rk, jk, Yk, Qk) {
        let wk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Tk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ck = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          yk = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Uk = arguments.length > 9 ? arguments[9] : void 0,
          Ak = arguments.length > 10 ? arguments[10] : void 0,
          Ck = arguments.length > 11 ? arguments[11] : void 0,
          Ek = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Qk, !wk, Tk, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Uk), this.format = Yk, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== yk || (ck = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== yk || (ck = 1), this._texture = this._engine.createRawTexture(kk, Rk, jk, Yk, wk, Tk, ck, null, yk, Uk ?? 0, Ak ?? !1, Ek), this.wrapU = rk.g.CLAMP_ADDRESSMODE, this.wrapV = rk.g.CLAMP_ADDRESSMODE, this._waitingForData = !!Ck && !kk)
      }
      update(kk) {
        this.updateMipLevel(kk, 0)
      }
      updateMipLevel(kk, Rk) {
        this._getEngine().updateRawTexture(this._texture, kk, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Rk), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const kk = new Yk(null, this.getSize().width, this.getSize().height, this.format, this.e_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return kk._texture = this._texture, this._texture.incrementReferences(), kk
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 1, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 2, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 0, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 4, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 5, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(kk, Rk, jk, rk) {
        return new Yk(kk, Rk, jk, 5, rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(kk, Rk, jk, Qk) {
        let wk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ck = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rk.g.TRILINEAR_SAMPLINGMODE;
        return new Yk(kk, Rk, jk, 6, Qk, wk, Tk, ck, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(kk, Rk, jk, Qk) {
        let wk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ck = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rk.g.TRILINEAR_SAMPLINGMODE;
        return new Yk(kk, Rk, jk, 6, Qk, wk, Tk, ck, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66137: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk.d
    });
    var rk = jk(43735);
    (0, rk.h)()
  },
  66087: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk.b
    });
    var rk = jk(43750);
    (0, rk.e)()
  },
  66101: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => Qk,
      e: () => wk,
      i: () => Tk
    });
    var rk = jk(43378);
    class Yk {
      constructor(kk, Rk, jk) {
        this.gradient = kk, this.color1 = Rk, this.color2 = jk
      }
      getColorToRef(kk) {
        this.color2 ? rk.e.LerpToRef(this.color1, this.color2, Math.random(), kk) : kk.U_(this.color1)
      }
    }
    class Qk {
      constructor(kk, Rk) {
        this.gradient = kk, this.color = Rk
      }
    }
    class wk {
      constructor(kk, Rk, jk) {
        this.gradient = kk, this.factor1 = Rk, this.factor2 = jk
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Tk {
      static GetCurrentGradient(kk, Rk, jk) {
        if (Rk[0].gradient > kk) return void jk(Rk[0], Rk[0], 1);
        for (let Yk = 0; Yk < Rk.length - 1; Yk++) {
          const rk = Rk[Yk],
            Qk = Rk[Yk + 1];
          if (kk >= rk.gradient && kk <= Qk.gradient) {
            return void jk(rk, Qk, (kk - rk.gradient) / (Qk.gradient - rk.gradient))
          }
        }
        const rk = Rk.length - 1;
        jk(Rk[rk], Rk[rk], 1)
      }
    }
  },
  66110: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(43312),
      Yk = jk(43326),
      Qk = jk(43423);
    class wk {
      constructor() {
        this.direction1 = new rk.q(0, 1, 0), this.direction2 = new rk.q(0, 1, 0), this.minEmitBox = new rk.q(-.5, -.5, -.5), this.maxEmitBox = new rk.q(.5, .5, .5)
      }
      startDirectionFunction(kk, Rk, jk, Qk) {
        const wk = (0, Yk.p)(this.direction1.x, this.direction2.x),
          Tk = (0, Yk.p)(this.direction1.y, this.direction2.y),
          ck = (0, Yk.p)(this.direction1.z, this.direction2.z);
        if (Qk) return Rk.x = wk, Rk.y = Tk, void(Rk.z = ck);
        rk.q.TransformNormalFromFloatsToRef(wk, Tk, ck, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, Qk) {
        const wk = (0, Yk.p)(this.minEmitBox.x, this.maxEmitBox.x),
          Tk = (0, Yk.p)(this.minEmitBox.y, this.maxEmitBox.y),
          ck = (0, Yk.p)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Qk) return Rk.x = wk, Rk.y = Tk, void(Rk.z = ck);
        rk.q.TransformCoordinatesFromFloatsToRef(wk, Tk, ck, kk, Rk)
      }
      clone() {
        const kk = new wk;
        return Qk.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2), kk.setVector3("minEmitBox", this.minEmitBox), kk.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(kk) {
        kk.addUniform("direction1", 3), kk.addUniform("direction2", 3), kk.addUniform("minEmitBox", 3), kk.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk.minEmitBox = this.minEmitBox.Ojk(), kk.maxEmitBox = this.maxEmitBox.Ojk(), kk
      }
      parse(kk) {
        rk.q.FromArrayToRef(kk.direction1, 0, this.direction1), rk.q.FromArrayToRef(kk.direction2, 0, this.direction2), rk.q.FromArrayToRef(kk.minEmitBox, 0, this.minEmitBox), rk.q.FromArrayToRef(kk.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66096: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => hR
    });
    var rk = jk(66101),
      Yk = jk(43169),
      Qk = jk(43312),
      wk = jk(43466),
      Tk = jk(66107),
      ck = jk(43174),
      yk = jk(43594),
      Uk = jk(43378),
      Ak = jk(66110),
      Ck = jk(43423),
      Ek = jk(43326);
    class Gk {
      constructor() {
        this.direction1 = new Qk.q(0, 1, 0), this.direction2 = new Qk.q(0, 1, 0)
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(this.direction1.x, this.direction2.x),
          wk = (0, Ek.p)(this.direction1.y, this.direction2.y),
          Tk = (0, Ek.p)(this.direction1.z, this.direction2.z);
        rk ? Rk.jrk(Yk, wk, Tk) : Qk.q.TransformNormalFromFloatsToRef(Yk, wk, Tk, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        rk ? Rk.jrk(0, 0, 0) : Qk.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, kk, Rk)
      }
      clone() {
        const kk = new Gk;
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(kk) {
        kk.addUniform("direction1", 3), kk.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk
      }
      parse(kk) {
        Qk.q.FromArrayToRef(kk.direction1, 0, this.direction1), Qk.q.FromArrayToRef(kk.direction2, 0, this.direction2)
      }
    }
    class Lk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = kk, this.radiusRange = Rk, this.directionRandomizer = jk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = jk.position.subtract(kk.getTranslation()).normalize(),
          wk = (0, Ek.p)(0, this.directionRandomizer),
          Tk = (0, Ek.p)(0, this.directionRandomizer),
          ck = (0, Ek.p)(0, this.directionRandomizer);
        Yk.x += wk, Yk.y += Tk, Yk.z += ck, Yk.normalize(), rk ? Rk.U_(Yk) : Qk.q.TransformNormalFromFloatsToRef(Yk.x, Yk.y, Yk.z, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        const Yk = this.radius - (0, Ek.p)(0, this.radius * this.radiusRange),
          wk = (0, Ek.p)(0, 1),
          Tk = (0, Ek.p)(0, 2 * Math.PI),
          ck = Math.acos(2 * wk - 1),
          yk = Yk * Math.cos(Tk) * Math.sin(ck),
          Uk = Yk * Math.cos(ck),
          Ak = Yk * Math.sin(Tk) * Math.sin(ck);
        rk ? Rk.jrk(yk, Math.abs(Uk), Ak) : Qk.q.TransformCoordinatesFromFloatsToRef(yk, Math.abs(Uk), Ak, kk, Rk)
      }
      clone() {
        const kk = new Lk(this.radius, this.directionRandomizer);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat("radius", this.radius), kk.setFloat("radiusRange", this.radiusRange), kk.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 1), kk.addUniform("radiusRange", 1), kk.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.radius = this.radius, kk.radiusRange = this.radiusRange, kk.directionRandomizer = this.directionRandomizer, kk
      }
      parse(kk) {
        this.radius = kk.radius, this.radiusRange = kk.radiusRange, this.directionRandomizer = kk.directionRandomizer
      }
    }
    class Dk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = kk, this.radiusRange = Rk, this.directionRandomizer = jk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = jk.position.subtract(kk.getTranslation()).normalize(),
          wk = (0, Ek.p)(0, this.directionRandomizer),
          Tk = (0, Ek.p)(0, this.directionRandomizer),
          ck = (0, Ek.p)(0, this.directionRandomizer);
        Yk.x += wk, Yk.y += Tk, Yk.z += ck, Yk.normalize(), rk ? Rk.U_(Yk) : Qk.q.TransformNormalFromFloatsToRef(Yk.x, Yk.y, Yk.z, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        const Yk = this.radius - (0, Ek.p)(0, this.radius * this.radiusRange),
          wk = (0, Ek.p)(0, 1),
          Tk = (0, Ek.p)(0, 2 * Math.PI),
          ck = Math.acos(2 * wk - 1),
          yk = Yk * Math.cos(Tk) * Math.sin(ck),
          Uk = Yk * Math.cos(ck),
          Ak = Yk * Math.sin(Tk) * Math.sin(ck);
        rk ? Rk.jrk(yk, Uk, Ak) : Qk.q.TransformCoordinatesFromFloatsToRef(yk, Uk, Ak, kk, Rk)
      }
      clone() {
        const kk = new Dk(this.radius, this.directionRandomizer);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat("radius", this.radius), kk.setFloat("radiusRange", this.radiusRange), kk.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 1), kk.addUniform("radiusRange", 1), kk.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.radius = this.radius, kk.radiusRange = this.radiusRange, kk.directionRandomizer = this.directionRandomizer, kk
      }
      parse(kk) {
        this.radius = kk.radius, this.radiusRange = kk.radiusRange, this.directionRandomizer = kk.directionRandomizer
      }
    }
    class bk extends Dk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Qk.q(0, 1, 0),
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0);
        super(kk), this.direction1 = Rk, this.direction2 = jk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(this.direction1.x, this.direction2.x),
          wk = (0, Ek.p)(this.direction1.y, this.direction2.y),
          Tk = (0, Ek.p)(this.direction1.z, this.direction2.z);
        rk ? Rk.jrk(Yk, wk, Tk) : Qk.q.TransformNormalFromFloatsToRef(Yk, wk, Tk, kk, Rk)
      }
      clone() {
        const kk = new bk(this.radius, this.direction1, this.direction2);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat("radius", this.radius), kk.setFloat("radiusRange", this.radiusRange), kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 1), kk.addUniform("radiusRange", 1), kk.addUniform("direction1", 3), kk.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const kk = super.serialize();
        return kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk
      }
      parse(kk) {
        super.parse(kk), Qk.q.FromArrayToRef(kk.direction1, 0, this.direction1), Qk.q.FromArrayToRef(kk.direction2, 0, this.direction2)
      }
    }
    class Bk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = kk, this.height = Rk, this.radiusRange = jk, this.directionRandomizer = rk, this._tempVector = Qk.q.Zero()
      }
      startDirectionFunction(kk, Rk, jk, rk, Yk) {
        jk.position.subtractToRef(kk.getTranslation(), this._tempVector), this._tempVector.normalize(), Qk.q.TransformNormalToRef(this._tempVector, Yk, this._tempVector);
        const wk = (0, Ek.p)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Tk = Math.atan2(this._tempVector.x, this._tempVector.z);
        Tk += (0, Ek.p)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = wk, this._tempVector.x = Math.sin(Tk), this._tempVector.z = Math.cos(Tk), this._tempVector.normalize(), rk ? Rk.U_(this._tempVector) : Qk.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(-this.height / 2, this.height / 2),
          wk = (0, Ek.p)(0, 2 * Math.PI),
          Tk = (0, Ek.p)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          ck = Math.sqrt(Tk) * this.radius,
          yk = ck * Math.cos(wk),
          Uk = ck * Math.sin(wk);
        rk ? Rk.jrk(yk, Yk, Uk) : Qk.q.TransformCoordinatesFromFloatsToRef(yk, Yk, Uk, kk, Rk)
      }
      clone() {
        const kk = new Bk(this.radius, this.directionRandomizer);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat("radius", this.radius), kk.setFloat("height", this.height), kk.setFloat("radiusRange", this.radiusRange), kk.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 1), kk.addUniform("height", 1), kk.addUniform("radiusRange", 1), kk.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.radius = this.radius, kk.height = this.height, kk.radiusRange = this.radiusRange, kk.directionRandomizer = this.directionRandomizer, kk
      }
      parse(kk) {
        this.radius = kk.radius, this.height = kk.height, this.radiusRange = kk.radiusRange, this.directionRandomizer = kk.directionRandomizer
      }
    }
    class Ik extends Bk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0),
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Qk.q(0, 1, 0);
        super(kk, Rk, jk), this.direction1 = rk, this.direction2 = Yk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(this.direction1.x, this.direction2.x),
          wk = (0, Ek.p)(this.direction1.y, this.direction2.y),
          Tk = (0, Ek.p)(this.direction1.z, this.direction2.z);
        rk ? Rk.jrk(Yk, wk, Tk) : Qk.q.TransformNormalFromFloatsToRef(Yk, wk, Tk, kk, Rk)
      }
      clone() {
        const kk = new Ik(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat("radius", this.radius), kk.setFloat("height", this.height), kk.setFloat("radiusRange", this.radiusRange), kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 1), kk.addUniform("height", 1), kk.addUniform("radiusRange", 1), kk.addUniform("direction1", 3), kk.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const kk = super.serialize();
        return kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk
      }
      parse(kk) {
        super.parse(kk), Qk.q.FromArrayToRef(kk.direction1, 0, this.direction1), Qk.q.FromArrayToRef(kk.direction2, 0, this.direction2)
      }
    }
    class dk {
      get radius() {
        return this._radius
      }
      set radius(kk) {
        this._radius = kk, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(kk) {
        this._angle = kk, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = jk, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Rk, this.radius = kk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = jk.position.subtract(kk.getTranslation()).normalize(),
          wk = (0, Ek.p)(0, this.directionRandomizer),
          Tk = (0, Ek.p)(0, this.directionRandomizer),
          ck = (0, Ek.p)(0, this.directionRandomizer);
        Yk.x += wk, Yk.y += Tk, Yk.z += ck, Yk.normalize(), rk ? Rk.U_(Yk) : Qk.q.TransformNormalFromFloatsToRef(Yk.x, Yk.y, Yk.z, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(0, 2 * Math.PI);
        let wk;
        this.emitFromSpawnPointOnly ? wk = 1e-4 : (wk = (0, Ek.p)(0, this.heightRange), wk = 1 - wk * wk);
        let Tk = this._radius - (0, Ek.p)(0, this._radius * this.radiusRange);
        Tk *= wk;
        const ck = Tk * Math.sin(Yk),
          yk = Tk * Math.cos(Yk),
          Uk = wk * this._height;
        if (rk) return Rk.x = ck, Rk.y = Uk, void(Rk.z = yk);
        Qk.q.TransformCoordinatesFromFloatsToRef(ck, Uk, yk, kk, Rk)
      }
      clone() {
        const kk = new dk(this._radius, this._angle, this.directionRandomizer);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setFloat2("radius", this._radius, this.radiusRange), kk.setFloat("coneAngle", this._angle), kk.setFloat2("height", this._height, this.heightRange), kk.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(kk) {
        kk.addUniform("radius", 2), kk.addUniform("coneAngle", 1), kk.addUniform("height", 2), kk.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let kk = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (kk += "\n#define CONEEMITTERSPAWNPOINT"), kk
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.radius = this._radius, kk.angle = this._angle, kk.directionRandomizer = this.directionRandomizer, kk.radiusRange = this.radiusRange, kk.heightRange = this.heightRange, kk.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, kk
      }
      parse(kk) {
        this.radius = kk.radius, this.angle = kk.angle, this.directionRandomizer = kk.directionRandomizer, this.radiusRange = void 0 !== kk.radiusRange ? kk.radiusRange : 1, this.heightRange = void 0 !== kk.heightRange ? kk.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== kk.emitFromSpawnPointOnly && kk.emitFromSpawnPointOnly
      }
    }
    class lk extends dk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0),
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0);
        super(kk, Rk), this.direction1 = jk, this.direction2 = rk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = (0, Ek.p)(this.direction1.x, this.direction2.x),
          wk = (0, Ek.p)(this.direction1.y, this.direction2.y),
          Tk = (0, Ek.p)(this.direction1.z, this.direction2.z);
        rk ? Rk.jrk(Yk, wk, Tk) : Qk.q.TransformNormalFromFloatsToRef(Yk, wk, Tk, kk, Rk)
      }
      clone() {
        const kk = new lk(this.radius, this.angle, this.direction1, this.direction2);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        super.applyToShader(kk), kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(kk) {
        super.buildUniformLayout(kk), kk.addUniform("direction1", 3), kk.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const kk = super.serialize();
        return kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk
      }
      parse(kk) {
        super.parse(kk), Qk.q.FromArrayToRef(kk.direction1, 0, this.direction1), Qk.q.FromArrayToRef(kk.direction2, 0, this.direction2)
      }
    }
    class Sk {
      get mesh() {
        return this._mesh
      }
      set mesh(kk) {
        this._mesh !== kk && (this._mesh = kk, kk ? (this._indices = kk.lYk(), this._positions = kk.getVerticesData(wk.i.PositionKind), this._normals = kk.getVerticesData(wk.i.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Qk.q.Zero(), this._mesh = null, this.direction1 = new Qk.q(0, 1, 0), this.direction2 = new Qk.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = kk
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        if (this.useMeshNormalsForDirection && this._normals) return void Qk.q.TransformNormalToRef(this._storedNormal, kk, Rk);
        const Yk = (0, Ek.p)(this.direction1.x, this.direction2.x),
          wk = (0, Ek.p)(this.direction1.y, this.direction2.y),
          Tk = (0, Ek.p)(this.direction1.z, this.direction2.z);
        rk ? Rk.jrk(Yk, wk, Tk) : Qk.q.TransformNormalFromFloatsToRef(Yk, wk, Tk, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        if (!this._indices || !this._positions) return;
        const Yk = 3 * (Math.random() * (this._indices.length / 3) | 0),
          wk = Math.random(),
          Tk = Math.random() * (1 - wk),
          ck = 1 - wk - Tk,
          yk = this._indices[Yk],
          Uk = this._indices[Yk + 1],
          Ak = this._indices[Yk + 2],
          Ck = Qk.l.jF[0],
          Ek = Qk.l.jF[1],
          Gk = Qk.l.jF[2],
          Lk = Qk.l.jF[3];
        Qk.q.FromArrayToRef(this._positions, 3 * yk, Ck), Qk.q.FromArrayToRef(this._positions, 3 * Uk, Ek), Qk.q.FromArrayToRef(this._positions, 3 * Ak, Gk), Lk.x = wk * Ck.x + Tk * Ek.x + ck * Gk.x, Lk.y = wk * Ck.y + Tk * Ek.y + ck * Gk.y, Lk.z = wk * Ck.z + Tk * Ek.z + ck * Gk.z, rk ? Rk.jrk(Lk.x, Lk.y, Lk.z) : Qk.q.TransformCoordinatesFromFloatsToRef(Lk.x, Lk.y, Lk.z, kk, Rk), this.useMeshNormalsForDirection && this._normals && (Qk.q.FromArrayToRef(this._normals, 3 * yk, Ck), Qk.q.FromArrayToRef(this._normals, 3 * Uk, Ek), Qk.q.FromArrayToRef(this._normals, 3 * Ak, Gk), this._storedNormal.x = wk * Ck.x + Tk * Ek.x + ck * Gk.x, this._storedNormal.y = wk * Ck.y + Tk * Ek.y + ck * Gk.y, this._storedNormal.z = wk * Ck.z + Tk * Ek.z + ck * Gk.z)
      }
      clone() {
        const kk = new Sk(this.mesh);
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {
        kk.setVector3("direction1", this.direction1), kk.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(kk) {
        kk.addUniform("direction1", 3), kk.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.direction1 = this.direction1.Ojk(), kk.direction2 = this.direction2.Ojk(), kk.meshId = this.mesh?.id, kk.useMeshNormalsForDirection = this.useMeshNormalsForDirection, kk
      }
      parse(kk, Rk) {
        Qk.q.FromArrayToRef(kk.direction1, 0, this.direction1), Qk.q.FromArrayToRef(kk.direction2, 0, this.direction2), kk.meshId && Rk && (this.mesh = Rk.getLastMeshById(kk.meshId)), this.useMeshNormalsForDirection = kk.useMeshNormalsForDirection
      }
    }
    class qk {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(kk) {
        this._targetStopDuration !== kk && (this._targetStopDuration = kk)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(kk) {
        this._noiseTexture !== kk && (this._noiseTexture = kk, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(kk) {
        this._attractors.push(kk)
      }
      removeAttractor(kk) {
        const Rk = this._attractors.indexOf(kk); - 1 !== Rk && this._attractors.splice(Rk, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(kk) {
        this._animationSheetEnabled !== kk && (this._animationSheetEnabled = kk)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(kk) {
        this._isAnimationSheetEnabled != kk && (this._isAnimationSheetEnabled = kk, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(kk) {
        this._useLogarithmicDepth = kk && this.e_().YB().getCaps().fragmentDepthSupported
      }
      e_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(kk) {
        switch (kk) {
          case qk.BLENDMODE_MULTIPLYADD:
            return;
          case qk.BLENDMODE_ADD:
            kk = 1;
            break;
          case qk.BLENDMODE_ONEONE:
            kk = 6;
            break;
          case qk.BLENDMODE_STANDARD:
            kk = 2;
            break;
          case qk.BLENDMODE_MULTIPLY:
            kk = 4;
            break;
          case qk.BLENDMODE_SUBTRACT:
            kk = 3
        }
        this._engine.setAlphaMode(kk)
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
      addEmitRateGradient(kk, Rk, jk) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, kk, Rk, jk), this
      }
      removeEmitRateGradient(kk) {
        return this._removeFactorGradient(this._emitRateGradients, kk), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Qk.q.Zero()
      }
      set direction1(kk) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = kk)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Qk.q.Zero()
      }
      set direction2(kk) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = kk)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Qk.q.Zero()
      }
      set minEmitBox(kk) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = kk)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Qk.q.Zero()
      }
      set maxEmitBox(kk) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = kk)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(kk) {
        this._billboardMode !== kk && (this._billboardMode = kk, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(kk) {
        this._isBillboardBased !== kk && (this._isBillboardBased = kk, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(kk) {
        this._attachImageProcessingConfiguration(kk)
      }
      _attachImageProcessingConfiguration(kk) {
        kk !== this._imageProcessingConfiguration && (!kk && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = kk)
      }
      _reset() {}
      _addFactorGradient(kk, Rk, jk, Yk) {
        const Qk = new rk.e(Rk, jk, Yk);
        kk.push(Qk), kk.sort(((kk, Rk) => kk.gradient < Rk.gradient ? -1 : kk.gradient > Rk.gradient ? 1 : 0))
      }
      _removeFactorGradient(kk, Rk) {
        if (!kk) return;
        let jk = 0;
        for (const rk of kk) {
          if (rk.gradient === Rk) {
            kk.splice(jk, 1);
            break
          }
          jk++
        }
      }
      _removeGradientAndTexture(kk, Rk, jk) {
        if (!Rk) return this;
        let rk = 0;
        for (const Yk of Rk) {
          if (Yk.gradient === kk) {
            Rk.splice(rk, 1);
            break
          }
          rk++
        }
        return jk && jk.dispose(), this
      }
      constructor(kk) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Qk.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Qk.q(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = qk.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Qk.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Qk.q(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Qk.q.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Uk.e(1, 1, 1, 1), this.color2 = new Uk.e(1, 1, 1, 1), this.colorDead = new Uk.e(0, 0, 0, 1), this.textureMask = new Uk.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new yk.c, this.id = kk, this.name = kk
      }
      createPointEmitter(kk, Rk) {
        const jk = function(kk, Rk) {
          const jk = new Gk;
          return jk.direction1 = kk, jk.direction2 = Rk, jk
        }(kk, Rk);
        return this.particleEmitterType = jk, jk
      }
      createHemisphericEmitter() {
        const kk = function() {
          return new Lk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = kk, kk
      }
      createSphereEmitter() {
        const kk = function() {
          return new Dk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = kk, kk
      }
      createDirectedSphereEmitter() {
        const kk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Qk.q(0, 1, 0),
            jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0);
          return new bk(kk, Rk, jk)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Qk.q(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0));
        return this.particleEmitterType = kk, kk
      }
      createCylinderEmitter() {
        const kk = function() {
          return new Bk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = kk, kk
      }
      createDirectedCylinderEmitter() {
        const kk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0),
            Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Qk.q(0, 1, 0);
          return new Ik(kk, Rk, jk, rk, Yk)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Qk.q(0, 1, 0));
        return this.particleEmitterType = kk, kk
      }
      createConeEmitter() {
        const kk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new dk(kk, Rk)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = kk, kk
      }
      createDirectedConeEmitter() {
        const kk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0),
            rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0);
          return new lk(kk, Rk, jk, rk)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Qk.q(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qk.q(0, 1, 0));
        return this.particleEmitterType = kk, kk
      }
      createBoxEmitter(kk, Rk, jk, rk) {
        const Yk = new Ak.d;
        return this.particleEmitterType = Yk, this.direction1 = kk, this.direction2 = Rk, this.minEmitBox = jk, this.maxEmitBox = rk, Yk
      }
      createMeshEmitter() {
        const kk = function() {
          return new Sk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = kk, kk
      }
    }
    qk.BLENDMODE_ONEONE = 0, qk.BLENDMODE_STANDARD = 1, qk.BLENDMODE_ADD = 2, qk.BLENDMODE_MULTIPLY = 3, qk.BLENDMODE_MULTIPLYADD = 4, qk.BLENDMODE_SUBTRACT = -1;
    class nk {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Uk.e(0, 0, 0, 0), this.currentColor2 = new Uk.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Qk.q.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Kk {
      constructor(kk) {
        this.particleSystem = kk, this.position = Qk.q.Zero(), this.direction = Qk.q.Zero(), this.color = new Uk.e(0, 0, 0, 0), this.colorStep = new Uk.e(0, 0, 0, 0), this.initialColor = new Uk.e(0, 0, 0, 0), this.colorDead = new Uk.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Qk.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new nk, this.id = Kk._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let kk = this.age,
          Rk = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Rk ? (Rk = 1, kk = this._properties.randomCellOffset) : kk += this._properties.randomCellOffset);
        const jk = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let rk;
        rk = this._properties.initialSpriteCellLoop ? (0, Ek.d)(kk * Rk % this.lifeTime / this.lifeTime) : (0, Ek.d)(kk * Rk / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + rk * jk | 0
      }
      _inheritParticleInfoToSubEmitter(kk) {
        if (kk.particleSystem.emitter.position) {
          const Rk = kk.particleSystem.emitter;
          if (Rk.position.U_(this.position), kk.inheritDirection) {
            const kk = Qk.l.jF[0];
            this.direction.normalizeToRef(kk), Rk.setDirection(kk, 0, Math.PI / 2)
          }
        } else {
          kk.particleSystem.emitter.U_(this.position)
        }
        this.direction.scaleToRef(kk.inheritedVelocityAmount / 2, Qk.l.jF[0]), kk.particleSystem._inheritedVelocityOffset.U_(Qk.l.jF[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const kk of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(kk)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Kk._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(kk) {
        kk.position.U_(this.position), this._properties.initialDirection ? kk._properties.initialDirection ? kk._properties.initialDirection.U_(this._properties.initialDirection) : kk._properties.initialDirection = this._properties.initialDirection.clone() : kk._properties.initialDirection = null, kk.direction.U_(this.direction), this._properties.localPosition && (kk._properties.localPosition ? kk._properties.localPosition.U_(this._properties.localPosition) : kk._properties.localPosition = this._properties.localPosition.clone()), kk.color.U_(this.color), kk.colorStep.U_(this.colorStep), kk.initialColor.U_(this.initialColor), kk.colorDead.U_(this.colorDead), kk.lifeTime = this.lifeTime, kk.age = this.age, kk._properties.randomCellOffset = this._properties.randomCellOffset, kk.size = this.size, kk.scale.U_(this.scale), kk.angle = this.angle, kk.angularSpeed = this.angularSpeed, kk.particleSystem = this.particleSystem, kk.cellIndex = this.cellIndex, kk.id = this.id, kk._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (kk._properties.currentColorGradient = this._properties.currentColorGradient, kk._properties.currentColor1.U_(this._properties.currentColor1), kk._properties.currentColor2.U_(this._properties.currentColor2)), this._properties.currentSizeGradient && (kk._properties.currentSizeGradient = this._properties.currentSizeGradient, kk._properties.currentSize1 = this._properties.currentSize1, kk._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (kk._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, kk._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, kk._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (kk._properties.currentVelocityGradient = this._properties.currentVelocityGradient, kk._properties.currentVelocity1 = this._properties.currentVelocity1, kk._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (kk._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, kk._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, kk._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (kk._properties.currentDragGradient = this._properties.currentDragGradient, kk._properties.currentDrag1 = this._properties.currentDrag1, kk._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (kk._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, kk._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, kk._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (kk.remapData && this.remapData ? kk.remapData.U_(this.remapData) : kk.remapData = new Qk.t(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (kk._properties.randomNoiseCoordinates1 && kk._properties.randomNoiseCoordinates2 ? (kk._properties.randomNoiseCoordinates1.U_(this._properties.randomNoiseCoordinates1), kk._properties.randomNoiseCoordinates2.U_(this._properties.randomNoiseCoordinates2)) : (kk._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), kk._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), kk.metadata = this.metadata
      }
    }
    Kk._Count = 0;
    var ak = jk(44772);
    class pk {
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
      constructor(kk, Rk, jk, rk) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Rk, this.iA = kk, this._scene = jk, this._host = rk, this._activeTargets = [], Rk._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            vQ: this._getCorrectLoopMode()
          }, this._animation.dataType === ak.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Qk.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const kk = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, kk)
        }
        if (this.iA instanceof Array) {
          let kk = 0;
          for (const Rk of this.iA) this._preparePath(Rk, kk), this._getOriginalValues(kk), kk++;
          this._targetIsArray = !0
        } else this._preparePath(this.iA), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Yk = Rk.getEvents();
        if (Yk && Yk.length > 0)
          for (const Qk of Yk) this._events.push(Qk._clone());
        this._enableBlending = kk && kk.animationPropertiesOverride ? kk.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = this._animation.targetPropertyPath;
        if (jk.length > 1) {
          let rk = kk;
          for (let kk = 0; kk < jk.length - 1; kk++) {
            const Rk = jk[kk];
            if (rk = rk[Rk], void 0 === rk) throw new Error(`Invalid property (${Rk}) in property path (${jk.join(".")})`)
          }
          this._targetPath = jk[jk.length - 1], this._activeTargets[Rk] = rk
        } else this._targetPath = jk[0], this._activeTargets[Rk] = kk;
        if (void 0 === this._activeTargets[Rk][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${jk.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.iA instanceof Array) {
            let kk = 0;
            for (const Rk of this.iA) void 0 !== this._originalValue[kk] && this._setValue(Rk, this._activeTargets[kk], this._originalValue[kk], -1, kk), kk++
          } else void 0 !== this._originalValue[0] && this._setValue(this.iA, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let kk = 0; kk < this._events.length; kk++) this._events[kk].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const kk = this._animation.runtimeAnimations.indexOf(this);
        kk > -1 && this._animation.runtimeAnimations.splice(kk, 1)
      }
      setValue(kk, Rk) {
        if (this._targetIsArray)
          for (let jk = 0; jk < this.iA.length; jk++) {
            const rk = this.iA[jk];
            this._setValue(rk, this._activeTargets[jk], kk, Rk, jk)
          } else this._setValue(this.iA, this._directTarget, kk, Rk, 0)
      }
      _getOriginalValues() {
        let kk, Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const jk = this._activeTargets[Rk];
        if (ak.c.InheritOriginalValueFromActiveAnimations) {
          const kk = this._scene._activeAnimatables;
          for (let rk = 0; rk < kk.length; rk++) {
            const Yk = kk[rk]._runtimeAnimations;
            for (let kk = 0; kk < Yk.length; kk++) {
              const rk = Yk[kk];
              if (rk !== this && rk._targetPath === this._targetPath)
                for (let kk = 0; kk < rk._activeTargets.length; kk++)
                  if (rk._activeTargets[kk] === jk && void 0 !== rk._originalValue[kk]) return void(rk._originalValue[kk] && rk._originalValue[kk].clone ? this._originalValue[Rk] = rk._originalValue[kk].clone() : this._originalValue[Rk] = rk._originalValue[kk])
            }
          }
        }
        kk = jk.getLocalMatrix && "_matrix" === this._targetPath ? jk.getLocalMatrix() : jk[this._targetPath], kk && kk.clone ? this._originalValue[Rk] = kk.clone() : this._originalValue[Rk] = kk
      }
      _registerTargetForLateAnimationBinding(kk, Rk) {
        const jk = kk.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(jk), jk._lateAnimationHolders || (jk._lateAnimationHolders = {}), jk._lateAnimationHolders[kk.targetPath] || (jk._lateAnimationHolders[kk.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Rk
        }), kk.isAdditive ? (jk._lateAnimationHolders[kk.targetPath].additiveAnimations.push(kk), jk._lateAnimationHolders[kk.targetPath].totalAdditiveWeight += kk.weight) : (jk._lateAnimationHolders[kk.targetPath].animations.push(kk), jk._lateAnimationHolders[kk.targetPath].totalWeight += kk.weight)
      }
      _setValue(kk, Rk, jk, rk, Yk) {
        const wk = this._scene._animationWrites,
          Tk = this._scene._animationWriteCount++;
        let ck = wk[Tk];
        if (ck || (ck = wk[Tk] = {
            runtimeAnimation: this,
            target: kk,
            weight: rk,
            additive: !1,
            blendingFactor: 1,
            TE: !1
          }), ck.runtimeAnimation = this, ck.target = kk, ck.weight = rk, ck.additive = this.isAdditive, ck.TE = !1, this._currentActiveTarget = Rk, this._weight = rk, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const kk = Rk[this._targetPath];
            kk.clone ? this._originalBlendValue = kk.clone() : this._originalBlendValue = kk
          }
          this._originalBlendValue.m ? ak.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Qk.e.DecomposeLerpToRef(this._originalBlendValue, jk, this._blendingFactor, this._currentValue) : this._currentValue = Qk.e.DecomposeLerp(this._originalBlendValue, jk, this._blendingFactor) : this._currentValue ? Qk.e.LerpToRef(this._originalBlendValue, jk, this._blendingFactor, this._currentValue) : this._currentValue = Qk.e.Lerp(this._originalBlendValue, jk, this._blendingFactor) : this._currentValue = ak.c._UniversalLerp(this._originalBlendValue, jk, this._blendingFactor);
          const rk = kk && kk.animationPropertiesOverride ? kk.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          ck.blendingFactor = this._blendingFactor, this._blendingFactor += rk
        } else ck.blendingFactor = 1, this._currentValue ? this._currentValue.U_ ? this._currentValue.U_(jk) : this._currentValue = jk : this._currentValue = jk?.clone ? jk.clone() : jk; - 1 !== rk ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Yk]) : this._animationState.vQ === ak.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Yk], Rk[this._targetPath]) : Rk[this._targetPath] = this._originalValue[Yk] + this._currentValue : Rk[this._targetPath] = this._currentValue, kk.DYk && kk.DYk(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.iA && this.iA.animationPropertiesOverride) {
          return "MorphTarget" === this.iA.getClassName?.() && null == this.iA._animationPropertiesOverride ? this._animation.vQ : this.iA.animationPropertiesOverride.vQ
        }
        return this._animation.vQ
      }
      goToFrame(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const jk = this._animation.getKeys();
        kk < jk[0].frame ? kk = jk[0].frame : kk > jk[jk.length - 1].frame && (kk = jk[jk.length - 1].frame);
        const rk = this._events;
        if (rk.length)
          for (let Qk = 0; Qk < rk.length; Qk++) rk[Qk].onlyOnce || (rk[Qk].isDone = rk[Qk].frame < kk);
        this._currentFrame = kk;
        const Yk = this._animation._interpolate(kk, this._animationState);
        this.setValue(Yk, Rk)
      }
      _prepareForSpeedRatioChange(kk) {
        const Rk = this._previousElapsedTime * (this._animation.framePerSecond * kk) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Rk
      }
      animate(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const wk = this._animation,
          Tk = wk.targetPropertyPath;
        if (!Tk || Tk.length < 1) return this._stopped = !0, !1;
        let ck, yk = !0;
        const Uk = this._events;
        let Ak;
        if (this._coreRuntimeAnimation) Ak = jk - Rk, ck = this._coreRuntimeAnimation.currentFrame, this._currentFrame = ck, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Qk;
          (Rk < this._minFrame || Rk > this._maxFrame) && (Rk = this._minFrame), (jk < this._minFrame || jk > this._maxFrame) && (jk = this._maxFrame), Ak = jk - Rk;
          let Tk = kk * (wk.framePerSecond * Yk) / 1e3 + this._absoluteFrameOffset,
            Ck = 0,
            Ek = !1;
          const Gk = rk && this._animationState.vQ === ak.c.ANIMATIONLOOPMODE_YOYO;
          if (Gk) {
            const kk = (Tk - Rk) / Ak,
              jk = Math.sin(kk * Math.PI);
            Tk = Math.abs(jk) * Ak + Rk;
            const rk = jk >= 0 ? 1 : -1;
            this._yoyoDirection !== rk && (Ek = !0), this._yoyoDirection = rk
          }
          if (this._previousElapsedTime = kk, this._previousAbsoluteFrame = Tk, !rk && jk >= Rk && (Tk >= Ak && Yk > 0 || Tk <= 0 && Yk < 0)) yk = !1, Ck = wk.evaluate(jk);
          else if (!rk && Rk >= jk && (Tk <= Ak && Yk < 0 || Tk >= 0 && Yk > 0)) yk = !1, Ck = wk.evaluate(Rk);
          else if (this._animationState.vQ !== ak.c.ANIMATIONLOOPMODE_CYCLE) {
            const kk = jk.toString() + Rk.toString();
            if (!this._offsetsCache[kk]) {
              this._animationState.repeatCount = 0, this._animationState.vQ = ak.c.ANIMATIONLOOPMODE_CYCLE;
              const rk = wk._interpolate(Rk, this._animationState),
                Yk = wk._interpolate(jk, this._animationState);
              switch (this._animationState.vQ = this._getCorrectLoopMode(), wk.dataType) {
                case ak.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[kk] = Yk - rk;
                  break;
                case ak.c.ANIMATIONTYPE_QUATERNION:
                case ak.c.ANIMATIONTYPE_VECTOR3:
                case ak.c.ANIMATIONTYPE_VECTOR2:
                case ak.c.ANIMATIONTYPE_SIZE:
                case ak.c.ANIMATIONTYPE_COLOR3:
                case ak.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[kk] = Yk.subtract(rk)
              }
              this._highLimitsCache[kk] = Yk
            }
            Ck = this._highLimitsCache[kk], Qk = this._offsetsCache[kk]
          }
          if (void 0 === Qk) switch (wk.dataType) {
            case ak.c.ANIMATIONTYPE_FLOAT:
              Qk = 0;
              break;
            case ak.c.ANIMATIONTYPE_QUATERNION:
              Qk = ak.i;
              break;
            case ak.c.ANIMATIONTYPE_VECTOR3:
              Qk = ak.q;
              break;
            case ak.c.ANIMATIONTYPE_VECTOR2:
              Qk = ak.n;
              break;
            case ak.c.ANIMATIONTYPE_SIZE:
              Qk = ak.j;
              break;
            case ak.c.ANIMATIONTYPE_COLOR3:
              Qk = ak.e;
              break;
            case ak.c.ANIMATIONTYPE_COLOR4:
              Qk = ak.g
          }
          const Lk = this._host ? this._host.syncRoot : null;
          let Dk, bk = this._playbackFrames,
            Bk = !1;
          if (Lk) {
            const kk = Lk.toFrame - Lk.fromFrame,
              jk = Lk.masterFrame,
              rk = (jk - Lk.fromFrame) / kk;
            ck = Rk + Ak * rk;
            const Yk = Lk.getAnimations()[0];
            if (Yk && 0 !== kk) {
              const kk = Ak * rk,
                Rk = Yk._playbackTo - Yk._playbackFrom;
              if (0 !== Rk && Yk._playbackFrom <= Lk.fromFrame && Yk._playbackTo >= Lk.toFrame) {
                bk = Ak * Math.round((Yk._playbackFrames - (Yk._currentFrame - Yk._playbackFrom)) / Rk) + kk
              } else Bk = (jk - this._playbackSyncMasterFrame) * (Yk._playbackFrames - this._playbackSyncMasterPlayed) < 0, bk = kk;
              Bk = Bk || Yk._playbackJumped, this._playbackSyncMasterPlayed = Yk._playbackFrames, this._playbackSyncMasterFrame = jk
            }
          } else ck = Tk > 0 && Rk > jk || Tk < 0 && Rk < jk ? yk && 0 !== Ak ? jk + Tk % Ak : Rk : yk && 0 !== Ak ? Rk + Tk % Ak : jk;
          if (!Gk && (Yk > 0 && this.currentFrame > ck || Yk < 0 && this.currentFrame < ck) || Gk && Ek) {
            this._onLoop();
            for (let kk = 0; kk < Uk.length; kk++) Uk[kk].onlyOnce || (Uk[kk].isDone = !1);
            this._animationState.key = Yk > 0 ? 0 : wk.getKeys().length - 1
          }
          if (this._currentFrame = ck, this._animationState.repeatCount = 0 === Ak ? 0 : Tk / Ak | 0, this._animationState.highLimitValue = Ck, this._animationState.offsetValue = Qk, this._playbackFrom = Rk, this._playbackTo = jk, this._playbackJumped = Bk, this._playbackSyncRoot = Lk, Lk) Dk = bk;
          else if (yk) Dk = Gk ? ck === Rk && Tk === jk ? Ak : ck - Rk : Tk;
          else {
            const kk = 0 !== Ak ? Math.floor(this._playbackFrames / Ak) : 0;
            Dk = (ck === jk ? kk + 1 : kk) * Ak
          }
          this._playbackFrames = Dk, this._playbackProgress = this._animationState.vQ === ak.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Ak : Dk
        }
        const Ck = wk._interpolate(ck, this._animationState);
        if (this.setValue(Ck, Qk), Uk.length)
          for (let Ek = 0; Ek < Uk.length; Ek++)
            if (Ak >= 0 && ck >= Uk[Ek].frame && Uk[Ek].frame >= Rk || Ak < 0 && ck <= Uk[Ek].frame && Uk[Ek].frame <= Rk) {
              const kk = Uk[Ek];
              kk.isDone || (kk.onlyOnce && (Uk.splice(Ek, 1), Ek--), kk.isDone = !0, kk.action(ck))
            } return yk || (this._stopped = !0), yk
      }
    }
    var zk = jk(43237);
    class Fk {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(kk) {
        this._weight = -1 !== kk ? Math.min(Math.max(kk, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(kk) {
        for (let Rk = 0; Rk < this._runtimeAnimations.length; Rk++) {
          this._runtimeAnimations[Rk]._prepareForSpeedRatioChange(kk)
        }
        this._speedRatio = kk, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Tk = arguments.length > 6 ? arguments[6] : void 0,
          ck = arguments.length > 7 ? arguments[7] : void 0,
          yk = arguments.length > 8 ? arguments[8] : void 0,
          Uk = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ak = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Rk, this.fromFrame = jk, this.toFrame = rk, this.loopAnimation = Qk, this.onAnimationEnd = Tk, this.onAnimationLoop = yk, this.isAdditive = Uk, this.playOrder = Ak, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.NA = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Yk.e, this.onAnimationLoopObservable = new Yk.e, this._scene = kk, ck && this.appendAnimations(Rk, ck), this._speedRatio = wk, kk._activeAnimatables.push(this)
      }
      syncWith(kk) {
        if (this._syncRoot = kk, kk) {
          const kk = this._scene._activeAnimatables.indexOf(this);
          kk > -1 && (this._scene._activeAnimatables.splice(kk, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(kk, Rk) {
        for (let jk = 0; jk < Rk.length; jk++) {
          const rk = Rk[jk],
            Yk = new pk(kk, rk, this._scene, this);
          Yk._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Yk)
        }
      }
      getAnimationByTargetProperty(kk) {
        const Rk = this._runtimeAnimations;
        for (let jk = 0; jk < Rk.length; jk++)
          if (Rk[jk].animation.targetProperty === kk) return Rk[jk].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(kk) {
        const Rk = this._runtimeAnimations;
        for (let jk = 0; jk < Rk.length; jk++)
          if (Rk[jk].animation.targetProperty === kk) return Rk[jk];
        return null
      }
      reset() {
        const kk = this._runtimeAnimations;
        for (let Rk = 0; Rk < kk.length; Rk++) kk[Rk].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(kk) {
        const Rk = this._runtimeAnimations;
        for (let jk = 0; jk < Rk.length; jk++) Rk[jk].animation.enableBlending = !0, Rk[jk].animation.blendingSpeed = kk
      }
      disableBlending() {
        const kk = this._runtimeAnimations;
        for (let Rk = 0; Rk < kk.length; Rk++) kk[Rk].animation.enableBlending = !1
      }
      goToFrame(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = this._runtimeAnimations;
        if (jk[0]) {
          const Rk = jk[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? jk[0].currentFrame;
          const rk = 0 === this.speedRatio ? 0 : (kk - this._frameToSyncFromJump) / Rk * 1e3 / this.speedRatio;
          this._manualJumpDelay = -rk
        }
        for (let rk = 0; rk < jk.length; rk++) jk[rk].goToFrame(kk, Rk ? this._weight : -1);
        this._goToFrame = kk
      }
      get paused() {
        return this.NA
      }
      pause() {
        this.NA || (this.NA = !0)
      }
      restart() {
        this.NA = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (kk || Rk) {
          const Yk = this._scene._activeAnimatables.indexOf(this);
          if (Yk > -1) {
            const Qk = this._runtimeAnimations;
            for (let jk = Qk.length - 1; jk >= 0; jk--) {
              const rk = Qk[jk];
              kk && rk.animation.name != kk || (Rk && !Rk(rk.target) || (rk.dispose(), Qk.splice(jk, 1)))
            }
            0 == Qk.length && (jk || this._scene._activeAnimatables.splice(Yk, 1), rk || this._raiseOnAnimationEnd())
          }
        } else {
          const kk = this._scene._activeAnimatables.indexOf(this);
          if (kk > -1) {
            jk || this._scene._activeAnimatables.splice(kk, 1);
            const Rk = this._runtimeAnimations;
            for (let kk = 0; kk < Rk.length; kk++) Rk[kk].dispose();
            this._runtimeAnimations.length = 0, rk || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((kk => {
          this.onAnimationEndObservable.add((() => {
            kk(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(kk) {
        if (this.NA) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = kk), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = kk, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += kk - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Fk.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Rk = !1;
        const jk = this._runtimeAnimations;
        let rk;
        for (rk = 0; rk < jk.length; rk++) {
          const Yk = jk[rk].animate(kk - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Rk = Rk || Yk
        }
        if (this.animationStarted = Rk, !Rk) {
          if (this.disposeOnEnd)
            for (rk = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(rk, 1), rk = 0; rk < jk.length; rk++) jk[rk].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Rk
      }
    }

    function Hk(kk) {
      if (0 === kk.totalWeight && 0 === kk.totalAdditiveWeight) return kk.originalValue;
      let Rk = 1;
      const jk = Qk.l.jF[0],
        rk = Qk.l.jF[1],
        Yk = Qk.l.Quaternion[0];
      let wk = 0;
      const Tk = kk.animations[0],
        ck = kk.originalValue;
      let yk, Uk = !1;
      if (kk.totalWeight < 1) yk = 1 - kk.totalWeight, ck.decompose(rk, Yk, jk);
      else {
        if (wk = 1, Rk = kk.totalWeight, yk = Tk.weight / Rk, 1 == yk) {
          if (!kk.totalAdditiveWeight) return Tk.currentValue;
          Uk = !0
        }
        Tk.currentValue.decompose(rk, Yk, jk)
      }
      if (!Uk) {
        rk.scaleInPlace(yk), jk.scaleInPlace(yk), Yk.scaleInPlace(yk);
        for (let Tk = wk; Tk < kk.animations.length; Tk++) {
          const wk = kk.animations[Tk];
          if (0 === wk.weight) continue;
          yk = wk.weight / Rk;
          const ck = Qk.l.jF[2],
            Uk = Qk.l.jF[3],
            Ak = Qk.l.Quaternion[1];
          wk.currentValue.decompose(Uk, Ak, ck), Uk.scaleAndAddToRef(yk, rk), Ak.scaleAndAddToRef(Qk.g.Dot(Yk, Ak) > 0 ? yk : -yk, Yk), ck.scaleAndAddToRef(yk, jk)
        }
        Yk.normalize()
      }
      for (let Ck = 0; Ck < kk.additiveAnimations.length; Ck++) {
        const Rk = kk.additiveAnimations[Ck];
        if (0 === Rk.weight) continue;
        const wk = Qk.l.jF[2],
          Tk = Qk.l.jF[3],
          ck = Qk.l.Quaternion[1];
        Rk.currentValue.decompose(Tk, ck, wk), Tk.multiplyToRef(rk, Tk), Qk.q.LerpToRef(rk, Tk, Rk.weight, rk), Yk.multiplyToRef(ck, ck), Qk.g.SlerpToRef(Yk, ck, Rk.weight, Yk), wk.scaleAndAddToRef(Rk.weight, jk)
      }
      const Ak = Tk ? Tk._animationState.workValue : Qk.l.Matrix[0].clone();
      return Qk.e.ComposeToRef(rk, Yk, jk, Ak), Ak
    }

    function Zk(kk, Rk) {
      if (0 === kk.totalWeight && 0 === kk.totalAdditiveWeight) return Rk;
      const jk = kk.animations[0],
        rk = kk.originalValue;
      let Yk = Rk;
      if (0 === kk.totalWeight && kk.totalAdditiveWeight > 0) Yk.U_(rk);
      else if (1 === kk.animations.length) {
        if (Qk.g.SlerpToRef(rk, jk.currentValue, Math.min(1, kk.totalWeight), Yk), 0 === kk.totalAdditiveWeight) return Yk
      } else if (kk.animations.length > 1) {
        let jk, wk, Tk = 1;
        if (kk.totalWeight < 1) {
          const Rk = 1 - kk.totalWeight;
          jk = [], wk = [], jk.push(rk), wk.push(Rk)
        } else {
          if (2 === kk.animations.length && (Qk.g.SlerpToRef(kk.animations[0].currentValue, kk.animations[1].currentValue, kk.animations[1].weight / kk.totalWeight, Rk), 0 === kk.totalAdditiveWeight)) return Rk;
          jk = [], wk = [], Tk = kk.totalWeight
        }
        for (let Rk = 0; Rk < kk.animations.length; Rk++) {
          const rk = kk.animations[Rk];
          jk.push(rk.currentValue), wk.push(rk.weight / Tk)
        }
        let ck = 0;
        for (let kk = 0; kk < jk.length;) kk ? (ck += wk[kk], Qk.g.SlerpToRef(Yk, jk[kk], wk[kk] / ck, Yk), kk++) : (Qk.g.SlerpToRef(jk[kk], jk[kk + 1], wk[kk + 1] / (wk[kk] + wk[kk + 1]), Rk), Yk = Rk, ck = wk[kk] + wk[kk + 1], kk += 2)
      }
      for (let wk = 0; wk < kk.additiveAnimations.length; wk++) {
        const Rk = kk.additiveAnimations[wk];
        0 !== Rk.weight && (Yk.multiplyToRef(Rk.currentValue, Qk.l.Quaternion[0]), Qk.g.SlerpToRef(Yk, Qk.l.Quaternion[0], Rk.weight, Yk))
      }
      return Yk
    }

    function tk(kk, Rk) {
      Rk && (Rk.prototype.copyAnimationRange = function(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ak.c(this.name, "_matrix", kk.animations[0].framePerSecond, ak.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Qk = kk.animations[0].getRange(Rk);
        if (!Qk) return !1;
        const wk = Qk.from,
          Tk = Qk.to,
          ck = kk.animations[0].getKeys(),
          yk = kk.length,
          Uk = kk.getParent(),
          Ak = this.getParent(),
          Ck = rk && Uk && yk && this.length && yk !== this.length,
          Ek = Ck && Ak && Uk ? Ak.length / Uk.length : 1,
          Gk = rk && !Ak && Yk && (1 !== Yk.x || 1 !== Yk.y || 1 !== Yk.z),
          Lk = this.animations[0].getKeys();
        let Dk, bk, Bk;
        for (let Ik = 0, dk = ck.length; Ik < dk; Ik++) Dk = ck[Ik], Dk.frame >= wk && Dk.frame <= Tk && (rk ? (Bk = Dk.value.clone(), Ck ? (bk = Bk.getTranslation(), Bk.setTranslation(bk.scaleInPlace(Ek))) : Gk && Yk ? (bk = Bk.getTranslation(), Bk.setTranslation(bk.multiplyInPlace(Yk))) : Bk = Dk.value) : Bk = Dk.value, Lk.push({
          frame: Dk.frame + jk,
          value: Bk
        }));
        return this.animations[0].createRange(Rk, wk + jk, Tk + jk), !0
      }), kk && (kk.prototype._animate = function(kk) {
        const Rk = this._animationWrites,
          jk = this._animationWriteCount;
        let rk = 0;
        for (let Qk = this._animationStepWriteCount; Qk < jk; Qk++) {
          const kk = Rk[Qk];
          kk.TE && -1 === kk.weight || (kk.TE = !0, Rk[Qk] = Rk[rk], Rk[rk] = kk, rk++)
        }
        for (let Qk = rk; Qk < jk; Qk++) {
          const kk = Rk[Qk];
          kk.runtimeAnimation = null, kk.target = null
        }
        if (this._animationWriteCount = rk, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Yk = zk.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Yk
        }
        this.deltaTime = void 0 !== kk ? kk : this.useConstantAnimationDeltaTime ? 16 : (Yk - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Yk;
        const wk = this._activeAnimatables;
        if (0 === wk.length) return;
        this._animationTime += this.deltaTime;
        const Tk = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Qk = 0; Qk < wk.length; Qk++) {
          const kk = wk[Qk];
          !kk._animate(Tk) && kk.disposeOnEnd && Qk--
        }! function(kk) {
          if (kk._registeredForLateAnimationBindings.length) {
            for (let Rk = 0; Rk < kk._registeredForLateAnimationBindings.length; Rk++) {
              const jk = kk._registeredForLateAnimationBindings.data[Rk];
              for (const kk in jk._lateAnimationHolders) {
                const Rk = jk._lateAnimationHolders[kk],
                  rk = Rk.animations[0],
                  Yk = Rk.originalValue;
                if (void 0 === Yk || null === Yk) continue;
                const wk = ak.c.AllowMatrixDecomposeForInterpolation && Yk.m;
                let Tk = jk[kk];
                if (wk) Tk = Hk(Rk);
                else if (void 0 !== Yk.w) Tk = Zk(Rk, Tk || Qk.g.Identity());
                else {
                  let kk = 0,
                    jk = 1;
                  const Qk = rk && rk._animationState.vQ === ak.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Rk.totalWeight < 1) Tk = Qk ? Yk.clone ? Yk.clone() : Yk : rk && Yk.scale ? Yk.scale(1 - Rk.totalWeight) : rk ? Yk * (1 - Rk.totalWeight) : Yk.clone ? Yk.clone() : Yk;
                  else if (rk) {
                    jk = Rk.totalWeight;
                    const wk = rk.weight / jk;
                    Tk = 1 !== wk ? rk.currentValue.scale ? rk.currentValue.scale(wk) : rk.currentValue * wk : (Rk.animations.length > 1 || Rk.additiveAnimations.length > 0) && rk.currentValue.clone ? rk.currentValue.clone() : rk.currentValue, Qk && (Tk.addToRef ? Tk.addToRef(Yk, Tk) : Tk += Yk), kk = 1
                  }
                  for (let rk = kk; rk < Rk.animations.length; rk++) {
                    const kk = Rk.animations[rk],
                      Yk = kk.weight / jk;
                    Yk && (kk.currentValue.scaleAndAddToRef ? kk.currentValue.scaleAndAddToRef(Yk, Tk) : Tk += kk.currentValue * Yk)
                  }
                  for (let rk = 0; rk < Rk.additiveAnimations.length; rk++) {
                    const kk = Rk.additiveAnimations[rk],
                      jk = kk.weight;
                    jk && (kk.currentValue.scaleAndAddToRef ? kk.currentValue.scaleAndAddToRef(jk, Tk) : Tk += kk.currentValue * jk)
                  }
                }
                jk[kk] = Tk
              }
              jk._lateAnimationHolders = {}
            }
            kk._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, kk.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((kk, Rk) => kk.playOrder - Rk.playOrder))
      }, kk.prototype.beginWeightedAnimation = function(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Yk = arguments.length > 4 ? arguments[4] : void 0,
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          Tk = arguments.length > 7 ? arguments[7] : void 0,
          ck = arguments.length > 8 ? arguments[8] : void 0,
          yk = arguments.length > 9 ? arguments[9] : void 0,
          Uk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ak = this.beginAnimation(kk, Rk, jk, Yk, Qk, wk, Tk, !1, ck, yk, Uk);
        return Ak.weight = rk, Ak
      }, kk.prototype.beginAnimation = function(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Qk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          Tk = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ck = arguments.length > 8 ? arguments[8] : void 0,
          yk = arguments.length > 9 ? arguments[9] : void 0,
          Uk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Yk < 0) {
          const kk = Rk;
          Rk = jk, jk = kk, Yk = -Yk
        }
        Rk > jk && (Yk = -Yk), Tk && this.stopAnimation(kk, void 0, ck), wk || (wk = new Fk(this, kk, Rk, jk, rk, Yk, Qk, void 0, yk, Uk));
        const Ak = !ck || ck(kk);
        if (kk.animations && Ak && wk.appendAnimations(kk, kk.animations), kk.getAnimatables) {
          const Uk = kk.getAnimatables();
          for (let kk = 0; kk < Uk.length; kk++) this.beginAnimation(Uk[kk], Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk)
        }
        return wk.reset(), wk
      }, kk.prototype.beginHierarchyAnimation = function(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          wk = arguments.length > 6 ? arguments[6] : void 0,
          Tk = arguments.length > 7 ? arguments[7] : void 0,
          ck = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          yk = arguments.length > 9 ? arguments[9] : void 0,
          Uk = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ak = kk.getDescendants(Rk),
          Ck = [];
        Ck.push(this.beginAnimation(kk, jk, rk, Yk, Qk, wk, Tk, ck, yk, void 0, Uk));
        for (const Ek of Ak) Ck.push(this.beginAnimation(Ek, jk, rk, Yk, Qk, wk, Tk, ck, yk, void 0, Uk));
        return Ck
      }, kk.prototype.beginDirectAnimation = function(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Qk < 0) {
          const kk = jk;
          jk = rk, rk = kk, Qk = -Qk
        }
        jk > rk && (Qk = -Qk);
        return new Fk(this, kk, jk, rk, Yk, Qk, arguments.length > 6 ? arguments[6] : void 0, Rk, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, kk.prototype.beginDirectHierarchyAnimation = function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        let yk = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Uk = kk.getDescendants(Rk),
          Ak = [];
        Ak.push(this.beginDirectAnimation(kk, jk, rk, Yk, Qk, wk, Tk, ck, yk));
        for (const Ck of Uk) Ak.push(this.beginDirectAnimation(Ck, jk, rk, Yk, Qk, wk, Tk, ck, yk));
        return Ak
      }, kk.prototype.getAnimatableByTarget = function(kk) {
        for (let Rk = 0; Rk < this._activeAnimatables.length; Rk++)
          if (this._activeAnimatables[Rk].target === kk) return this._activeAnimatables[Rk];
        return null
      }, kk.prototype.getAllAnimatablesByTarget = function(kk) {
        const Rk = [];
        for (let jk = 0; jk < this._activeAnimatables.length; jk++) this._activeAnimatables[jk].target === kk && Rk.push(this._activeAnimatables[jk]);
        return Rk
      }, kk.prototype.stopAnimation = function(kk, Rk, jk) {
        const rk = this.getAllAnimatablesByTarget(kk);
        for (const Yk of rk) Yk.stop(Rk, jk)
      }, kk.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let kk = 0; kk < this._activeAnimatables.length; kk++) this._activeAnimatables[kk].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const kk of this.animationGroups) kk.stop()
      })
    }
    Fk.ProcessPausedAnimatables = !1;
    var Xk, xk = jk(43323),
      Jk = jk(43554),
      Nk = jk(43216);
    class vk extends Jk.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(kk) {
        (kk.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.U_(kk), this._markAsDirtyAndDecompose())
      }
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Tk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(kk, Rk.e_(), !1), this.name = kk, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Rk, this._localMatrix = rk?.clone() ?? Qk.e.Identity(), this._restMatrix = Yk ?? this._localMatrix.clone(), this._bindMatrix = wk ?? this._localMatrix.clone(), this._index = Tk, this._absoluteMatrix = new Qk.e, this._absoluteBindMatrix = new Qk.e, this._absoluteInverseBindMatrix = new Qk.e, this._finalMatrix = new Qk.e, Rk.bones.push(this), this.setParent(jk, !1), this._updateAbsoluteBindMatrices()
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
      set parent(kk) {
        this.setParent(kk)
      }
      setParent(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== kk) {
          if (this.parent) {
            const kk = this.parent.children.indexOf(this); - 1 !== kk && this.parent.children.splice(kk, 1)
          }
          this._parentNode = kk, this.parent && this.parent.children.push(this), Rk && this._updateAbsoluteBindMatrices(), this.DYk()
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
      setRestMatrix(kk) {
        this._restMatrix.U_(kk)
      }
      setRestPose(kk) {
        this.setRestMatrix(kk)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(kk) {
        this.nYk(kk)
      }
      setBindPose(kk) {
        this.setBindMatrix(kk)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const kk = Qk.l.jF[0],
            Rk = Qk.l.Quaternion[0],
            jk = Qk.l.jF[1];
          this.getRestMatrix().decompose(kk, Rk, jk), this._linkedTransformNode.position.U_(jk), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Qk.g.Identity(), this._linkedTransformNode.rotationQuaternion.U_(Rk), this._linkedTransformNode.XA.U_(kk)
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
      linkTransformNode(kk) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = kk, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.eYk
      }
      set position(kk) {
        this._decompose(), this.eYk.U_(kk), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(kk) {
        this.setRotation(kk)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(kk) {
        this.setRotationQuaternion(kk)
      }
      get XA() {
        return this.getScale()
      }
      set XA(kk) {
        this.setScale(kk)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Qk.q.Zero(), this._localRotation = Qk.g.Zero(), this.eYk = Qk.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.eYk))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Qk.e.ComposeToRef(this._localScaling, this._localRotation, this.eYk, this._localMatrix)) : this._needToCompose = !1)
      }
      nYk(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.U_(kk), Rk && this._updateAbsoluteBindMatrices(), jk ? this._matrix = kk : this.DYk()
      }
      _updateAbsoluteBindMatrices(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (kk || (kk = this._bindMatrix), this.parent ? kk.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.U_(kk), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Rk)
          for (let jk = 0; jk < this.children.length; jk++) this.children[jk]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      DYk() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.DYk(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.DYk(), this._needToDecompose = !0
      }
      _updatePosition(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0,
          rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Yk = this.getLocalMatrix();
        if (0 == Rk) rk ? (Yk.addAtIndex(12, kk.x), Yk.addAtIndex(13, kk.y), Yk.addAtIndex(14, kk.z)) : Yk.setTranslationFromFloats(kk.x, kk.y, kk.z);
        else {
          const Rk = vk._TmpMats[0],
            wk = vk._TmpVecs[0];
          this.parent ? (Rk.U_(this.parent.getAbsoluteMatrix()), jk && Rk.multiplyToRef(jk.getWorldMatrix(), Rk)) : Qk.e.IdentityToRef(Rk), rk && Rk.setTranslationFromFloats(0, 0, 0), Rk.invert(), Qk.q.TransformCoordinatesToRef(kk, Rk, wk), rk ? (Yk.addAtIndex(12, wk.x), Yk.addAtIndex(13, wk.y), Yk.addAtIndex(14, wk.z)) : Yk.setTranslationFromFloats(wk.x, wk.y, wk.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(kk, Rk, jk, !0)
      }
      setPosition(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(kk, Rk, jk, !1)
      }
      setAbsolutePosition(kk, Rk) {
        this.setPosition(kk, 1, Rk)
      }
      scale(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Yk = this.getLocalMatrix(),
          wk = vk._TmpMats[0];
        Qk.e.ScalingToRef(kk, Rk, jk, wk), wk.multiplyToRef(Yk, Yk), wk.invert();
        for (const Qk of this.children) {
          const rk = Qk.getLocalMatrix();
          rk.multiplyToRef(wk, rk), rk.multiplyAtIndex(12, kk), rk.multiplyAtIndex(13, Rk), rk.multiplyAtIndex(14, jk), Qk._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), rk)
          for (const Qk of this.children) Qk.scale(kk, Rk, jk, rk)
      }
      setScale(kk) {
        this._decompose(), this._localScaling.U_(kk), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(kk) {
        this._decompose(), kk.U_(this._localScaling)
      }
      setYawPitchRoll(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Yk = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === rk) {
          const wk = vk._TmpQuat;
          return Qk.g.RotationYawPitchRollToRef(kk, Rk, jk, wk), void this.setRotationQuaternion(wk, rk, Yk)
        }
        const wk = vk._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(wk, Yk)) return;
        const Tk = vk._TmpMats[1];
        Qk.e.RotationYawPitchRollToRef(kk, Rk, jk, Tk), wk.multiplyToRef(Tk, Tk), this._rotateWithMatrix(Tk, rk, Yk)
      }
      rotate(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 ? arguments[3] : void 0;
        const Yk = vk._TmpMats[0];
        Yk.setTranslationFromFloats(0, 0, 0), Qk.e.RotationAxisToRef(kk, Rk, Yk), this._rotateWithMatrix(Yk, jk, rk)
      }
      setAxisAngle(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === jk) {
          const Yk = vk._TmpQuat;
          return Qk.g.RotationAxisToRef(kk, Rk, Yk), void this.setRotationQuaternion(Yk, jk, rk)
        }
        const Yk = vk._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Yk, rk)) return;
        const wk = vk._TmpMats[1];
        Qk.e.RotationAxisToRef(kk, Rk, wk), Yk.multiplyToRef(wk, wk), this._rotateWithMatrix(wk, jk, rk)
      }
      setRotation(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(kk.y, kk.x, kk.z, Rk, jk)
      }
      setRotationQuaternion(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Rk) return this._decompose(), this._localRotation.U_(kk), void this._markAsDirtyAndCompose();
        const rk = vk._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rk, jk)) return;
        const Yk = vk._TmpMats[1];
        Qk.e.FromQuaternionToRef(kk, Yk), rk.multiplyToRef(Yk, Yk), this._rotateWithMatrix(Yk, Rk, jk)
      }
      setRotationMatrix(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Rk) {
          const rk = vk._TmpQuat;
          return Qk.g.FromRotationMatrixToRef(kk, rk), void this.setRotationQuaternion(rk, Rk, jk)
        }
        const rk = vk._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rk, jk)) return;
        const Yk = vk._TmpMats[1];
        Yk.U_(kk), rk.multiplyToRef(kk, Yk), this._rotateWithMatrix(Yk, Rk, jk)
      }
      _rotateWithMatrix(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = this.getLocalMatrix(),
          Yk = rk.m[12],
          Qk = rk.m[13],
          wk = rk.m[14],
          Tk = this.getParent(),
          ck = vk._TmpMats[3],
          yk = vk._TmpMats[4];
        Tk && 1 == Rk ? (jk ? (ck.U_(jk.getWorldMatrix()), Tk.getAbsoluteMatrix().multiplyToRef(ck, ck)) : ck.U_(Tk.getAbsoluteMatrix()), yk.U_(ck), yk.invert(), rk.multiplyToRef(ck, rk), rk.multiplyToRef(kk, rk), rk.multiplyToRef(yk, rk)) : 1 == Rk && jk ? (ck.U_(jk.getWorldMatrix()), yk.U_(ck), yk.invert(), rk.multiplyToRef(ck, rk), rk.multiplyToRef(kk, rk), rk.multiplyToRef(yk, rk)) : rk.multiplyToRef(kk, rk), rk.setTranslationFromFloats(Yk, Qk, wk), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(kk, Rk) {
        const jk = vk._TmpMats[2];
        return kk.U_(this.getAbsoluteMatrix()), Rk ? (kk.multiplyToRef(Rk.getWorldMatrix(), kk), Qk.e.ScalingToRef(Rk.XA.x, Rk.XA.y, Rk.XA.z, jk)) : Qk.e.IdentityToRef(jk), kk.invert(), !isNaN(kk.m[0]) && (jk.multiplyAtIndex(0, this._scalingDeterminant), kk.multiplyToRef(jk, kk), !0)
      }
      kS() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.q.Zero();
        return this.getPositionToRef(kk, Rk, jk), jk
      }
      getPositionToRef() {
        let kk = arguments.length > 1 ? arguments[1] : void 0,
          Rk = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const kk = this.getLocalMatrix();
          Rk.x = kk.m[12], Rk.y = kk.m[13], Rk.z = kk.m[14]
        } else {
          const jk = vk._TmpMats[0].U_(this.getAbsoluteMatrix());
          kk && jk.multiplyToRef(kk.getWorldMatrix(), jk), Rk.x = jk.m[12], Rk.y = jk.m[13], Rk.z = jk.m[14]
        }
      }
      getAbsolutePosition() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Rk = Qk.q.Zero();
        return this.getPositionToRef(1, kk, Rk), Rk
      }
      getAbsolutePositionToRef(kk, Rk) {
        this.getPositionToRef(1, kk, Rk)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.U_(this._localMatrix);
          const kk = this._skeleton.getPoseMatrix();
          kk && this._absoluteMatrix.multiplyToRef(kk, this._absoluteMatrix)
        }
        const kk = this.children,
          Rk = kk.length;
        for (let jk = 0; jk < Rk; jk++) kk[jk].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      IYk(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.q.Zero();
        return this.getDirectionToRef(kk, Rk, jk), jk
      }
      getDirectionToRef(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = vk._TmpMats[0].U_(this.getAbsoluteMatrix());
        Rk && rk.multiplyToRef(Rk.getWorldMatrix(), rk), Qk.q.TransformNormalToRef(kk, rk, jk), jk.normalize()
      }
      getRotation() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.q.Zero();
        return this.getRotationToRef(kk, Rk, jk), jk
      }
      getRotationToRef() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = vk._TmpQuat;
        this.getRotationQuaternionToRef(kk, Rk, rk), rk.toEulerAnglesToRef(jk)
      }
      getRotationQuaternion() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.g.Identity();
        return this.getRotationQuaternionToRef(kk, Rk, jk), jk
      }
      getRotationQuaternionToRef() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Rk = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Rk.U_(this._localRotation);
        else {
          const jk = vk._TmpMats[0],
            rk = this.getAbsoluteMatrix();
          kk ? rk.multiplyToRef(kk.getWorldMatrix(), jk) : jk.U_(rk), jk.multiplyAtIndex(0, this._scalingDeterminant), jk.multiplyAtIndex(1, this._scalingDeterminant), jk.multiplyAtIndex(2, this._scalingDeterminant), jk.decompose(void 0, Rk, void 0)
        }
      }
      getRotationMatrix() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 ? arguments[1] : void 0;
        const jk = Qk.e.Identity();
        return this.getRotationMatrixToRef(kk, Rk, jk), jk
      }
      getRotationMatrixToRef() {
        let kk = arguments.length > 1 ? arguments[1] : void 0,
          Rk = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Rk);
        else {
          const jk = vk._TmpMats[0],
            rk = this.getAbsoluteMatrix();
          kk ? rk.multiplyToRef(kk.getWorldMatrix(), jk) : jk.U_(rk), jk.multiplyAtIndex(0, this._scalingDeterminant), jk.multiplyAtIndex(1, this._scalingDeterminant), jk.multiplyAtIndex(2, this._scalingDeterminant), jk.getRotationMatrixToRef(Rk)
        }
      }
      getAbsolutePositionFromLocal(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.q.Zero();
        return this.getAbsolutePositionFromLocalToRef(kk, Rk, jk), jk
      }
      getAbsolutePositionFromLocalToRef(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = vk._TmpMats[0].U_(this.getAbsoluteMatrix());
        Rk && rk.multiplyToRef(Rk.getWorldMatrix(), rk), Qk.q.TransformCoordinatesToRef(kk, rk, jk)
      }
      getLocalPositionFromAbsolute(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = Qk.q.Zero();
        return this.getLocalPositionFromAbsoluteToRef(kk, Rk, jk), jk
      }
      getLocalPositionFromAbsoluteToRef(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = vk._TmpMats[0].U_(this.getAbsoluteMatrix());
        Rk && rk.multiplyToRef(Rk.getWorldMatrix(), rk), rk.invert(), Qk.q.TransformCoordinatesToRef(kk, rk, jk)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const kk = this._skeleton.bones.indexOf(this);
        if (-1 !== kk && this._skeleton.bones.splice(kk, 1), this._parentNode && this._parentNode.children) {
          const kk = this._parentNode.children,
            Rk = kk.indexOf(this); - 1 !== Rk && kk.splice(Rk, 1)
        }
        super.dispose()
      }
    }
    vk._TmpVecs = (0, xk.e)(2, Qk.q.Zero), vk._TmpQuat = Qk.g.Identity(), vk._TmpMats = (0, xk.e)(5, Qk.e.Identity), (Xk = vk.prototype).copyAnimationRange ?? (Xk.copyAnimationRange = (0, Nk.m)("Bone", "copyAnimationRange"));
    var fk = jk(43416);
    let ik = !1;
    var Vk = jk(43291),
      sk = jk(43631),
      uk = jk(43646),
      Pk = jk(43639),
      mk = jk(43452);

    function hk(kk, Rk) {
      const jk = (0, Ek.p)(0, 1);
      Uk.e.LerpToRef(Rk.color1, Rk.color2, jk, kk.color)
    }

    function gk(kk, Rk) {
      Rk.colorDead.subtractToRef(kk.color, Rk._colorDiff), Rk._colorDiff.scaleToRef(1 / kk.lifeTime, kk.colorStep)
    }

    function ek(kk, Rk) {
      kk._properties.currentColorGradient = Rk._colorGradients[0], kk._properties.currentColorGradient.getColorToRef(kk.color), kk._properties.currentColor1.U_(kk.color), Rk._colorGradients.length > 1 ? Rk._colorGradients[1].getColorToRef(kk._properties.currentColor2) : kk._properties.currentColor2.U_(kk.color)
    }

    function Wk(kk, Rk) {
      const jk = Rk._colorGradients;
      rk.i.GetCurrentGradient(Rk._ratio, jk, ((Rk, jk, rk) => {
        Rk !== kk._properties.currentColorGradient && (kk._properties.currentColor1.U_(kk._properties.currentColor2), jk.getColorToRef(kk._properties.currentColor2), kk._properties.currentColorGradient = Rk), Uk.e.LerpToRef(kk._properties.currentColor1, kk._properties.currentColor2, rk, kk.color), kk.color.a < 0 && (kk.color.a = 0)
      }))
    }

    function Ok(kk, Rk) {
      kk.colorStep.scaleToRef(Rk._scaledUpdateSpeed, Rk._scaledColorStep), kk.color.addInPlace(Rk._scaledColorStep), kk.color.a < 0 && (kk.color.a = 0)
    }

    function Mk(kk, Rk) {
      rk.i.GetCurrentGradient(Rk._ratio, Rk._angularSpeedGradients, ((Rk, jk, rk) => {
        Rk !== kk._properties.currentAngularSpeedGradient && (kk._properties.currentAngularSpeed1 = kk._properties.currentAngularSpeed2, kk._properties.currentAngularSpeed2 = jk.getFactor(), kk._properties.currentAngularSpeedGradient = Rk), kk.angularSpeed = (0, Ek.l)(kk._properties.currentAngularSpeed1, kk._properties.currentAngularSpeed2, rk)
      }))
    }

    function kR(kk, Rk) {
      kk.angle += kk.angularSpeed * Rk._scaledUpdateSpeed
    }

    function RR(kk, Rk) {
      Rk.particleEmitterType.startDirectionFunction(Rk._emitterWorldMatrix, kk.direction, kk, Rk.isLocal, Rk._emitterInverseWorldMatrix)
    }

    function jR(kk, Rk) {
      Rk.startDirectionFunction(Rk._emitterWorldMatrix, kk.direction, kk, Rk.isLocal)
    }

    function rR(kk, Rk) {
      kk._properties.currentVelocityGradient = Rk._velocityGradients[0], kk._properties.currentVelocity1 = kk._properties.currentVelocityGradient.getFactor(), Rk._velocityGradients.length > 1 ? kk._properties.currentVelocity2 = Rk._velocityGradients[1].getFactor() : kk._properties.currentVelocity2 = kk._properties.currentVelocity1
    }

    function YR(kk, Rk) {
      kk._properties.currentLimitVelocityGradient = Rk._limitVelocityGradients[0], kk._properties.currentLimitVelocity1 = kk._properties.currentLimitVelocityGradient.getFactor(), Rk._limitVelocityGradients.length > 1 ? kk._properties.currentLimitVelocity2 = Rk._limitVelocityGradients[1].getFactor() : kk._properties.currentLimitVelocity2 = kk._properties.currentLimitVelocity1
    }

    function QR(kk, Rk) {
      rk.i.GetCurrentGradient(Rk._ratio, Rk._velocityGradients, ((Rk, jk, rk) => {
        Rk !== kk._properties.currentVelocityGradient && (kk._properties.currentVelocity1 = kk._properties.currentVelocity2, kk._properties.currentVelocity2 = jk.getFactor(), kk._properties.currentVelocityGradient = Rk), kk._properties.directionScale *= (0, Ek.l)(kk._properties.currentVelocity1, kk._properties.currentVelocity2, rk)
      }))
    }

    function wR(kk, Rk) {
      rk.i.GetCurrentGradient(Rk._ratio, Rk._limitVelocityGradients, ((jk, rk, Yk) => {
        jk !== kk._properties.currentLimitVelocityGradient && (kk._properties.currentLimitVelocity1 = kk._properties.currentLimitVelocity2, kk._properties.currentLimitVelocity2 = rk.getFactor(), kk._properties.currentLimitVelocityGradient = jk);
        const Qk = (0, Ek.l)(kk._properties.currentLimitVelocity1, kk._properties.currentLimitVelocity2, Yk);
        kk.direction.length() > Qk && kk.direction.scaleInPlace(Rk.limitVelocityDamping)
      }))
    }

    function TR(kk) {
      kk.direction.scaleToRef(kk._properties.directionScale, kk._properties.scaledDirection)
    }

    function cR(kk, Rk) {
      Rk.particleEmitterType.startPositionFunction(Rk._emitterWorldMatrix, kk.position, kk, Rk.isLocal)
    }

    function yR(kk, Rk) {
      Rk.startPositionFunction(Rk._emitterWorldMatrix, kk.position, kk, Rk.isLocal)
    }

    function UR(kk, Rk) {
      kk._properties.localPosition ? kk._properties.localPosition.U_(kk.position) : kk._properties.localPosition = kk.position.clone(), Qk.q.TransformCoordinatesToRef(kk._properties.localPosition, Rk._emitterWorldMatrix, kk.position)
    }

    function AR(kk, Rk) {
      Rk.isLocal && kk._properties.localPosition ? (kk._properties.localPosition.addInPlace(kk._properties.scaledDirection), Qk.q.TransformCoordinatesToRef(kk._properties.localPosition, Rk._emitterWorldMatrix, kk.position)) : kk.position.addInPlace(kk._properties.scaledDirection)
    }

    function CR(kk, Rk) {
      kk._properties.currentDragGradient = Rk._dragGradients[0], kk._properties.currentDrag1 = kk._properties.currentDragGradient.getFactor(), Rk._dragGradients.length > 1 ? kk._properties.currentDrag2 = Rk._dragGradients[1].getFactor() : kk._properties.currentDrag2 = kk._properties.currentDrag1
    }

    function ER(kk, Rk) {
      rk.i.GetCurrentGradient(Rk._ratio, Rk._dragGradients, ((Rk, jk, rk) => {
        Rk !== kk._properties.currentDragGradient && (kk._properties.currentDrag1 = kk._properties.currentDrag2, kk._properties.currentDrag2 = jk.getFactor(), kk._properties.currentDragGradient = Rk);
        const Yk = (0, Ek.l)(kk._properties.currentDrag1, kk._properties.currentDrag2, rk);
        kk._properties.scaledDirection.scaleInPlace(1 - Yk)
      }))
    }

    function GR(kk, Rk) {
      kk._properties.randomNoiseCoordinates1 && kk._properties.randomNoiseCoordinates2 ? (kk._properties.randomNoiseCoordinates1.jrk(Math.random(), Math.random(), Math.random()), kk._properties.randomNoiseCoordinates2.jrk(Math.random(), Math.random(), Math.random())) : (kk._properties.randomNoiseCoordinates1 = new Qk.q(Math.random(), Math.random(), Math.random()), kk._properties.randomNoiseCoordinates2 = new Qk.q(Math.random(), Math.random(), Math.random()))
    }

    function LR(kk, Rk) {
      const jk = Rk._noiseTextureData,
        rk = Rk._noiseTextureSize;
      if (jk && rk && kk._properties.randomNoiseCoordinates1 && kk._properties.randomNoiseCoordinates2) {
        const Yk = Rk._fetchR(kk._properties.randomNoiseCoordinates1.x, kk._properties.randomNoiseCoordinates1.y, rk.width, rk.height, jk),
          wk = Rk._fetchR(kk._properties.randomNoiseCoordinates1.z, kk._properties.randomNoiseCoordinates2.x, rk.width, rk.height, jk),
          Tk = Rk._fetchR(kk._properties.randomNoiseCoordinates2.y, kk._properties.randomNoiseCoordinates2.z, rk.width, rk.height, jk),
          ck = Qk.l.jF[0],
          yk = Qk.l.jF[1];
        ck.jrk((2 * Yk - 1) * Rk.noiseStrength.x, (2 * wk - 1) * Rk.noiseStrength.y, (2 * Tk - 1) * Rk.noiseStrength.z), ck.scaleToRef(Rk._tempScaledUpdateSpeed, yk), kk.direction.addInPlace(yk)
      }
    }

    function DR(kk, Rk) {
      Rk.gravity.scaleToRef(Rk._tempScaledUpdateSpeed, Rk._scaledGravity), kk.direction.addInPlace(Rk._scaledGravity)
    }

    function bR(kk, Rk) {
      kk.size = (0, Ek.p)(Rk.minSize, Rk.maxSize), kk.scale.jrk((0, Ek.p)(Rk.minScaleX, Rk.maxScaleX), (0, Ek.p)(Rk.minScaleY, Rk.maxScaleY))
    }

    function BR(kk, Rk) {
      kk._properties.currentSizeGradient = Rk._sizeGradients[0], kk._properties.currentSize1 = kk._properties.currentSizeGradient.getFactor(), kk.size = kk._properties.currentSize1, Rk._sizeGradients.length > 1 ? kk._properties.currentSize2 = Rk._sizeGradients[1].getFactor() : kk._properties.currentSize2 = kk._properties.currentSize1, kk.scale.jrk((0, Ek.p)(Rk.minScaleX, Rk.maxScaleX), (0, Ek.p)(Rk.minScaleY, Rk.maxScaleY))
    }

    function IR(kk, Rk) {
      const jk = Rk._actualFrame / Rk.targetStopDuration;
      rk.i.GetCurrentGradient(jk, Rk._startSizeGradients, ((jk, rk, Yk) => {
        jk !== Rk._currentStartSizeGradient && (Rk._currentStartSize1 = Rk._currentStartSize2, Rk._currentStartSize2 = rk.getFactor(), Rk._currentStartSizeGradient = jk);
        const Qk = (0, Ek.l)(Rk._currentStartSize1, Rk._currentStartSize2, Yk);
        kk.scale.scaleInPlace(Qk)
      }))
    }

    function dR(kk, Rk) {
      rk.i.GetCurrentGradient(Rk._ratio, Rk._sizeGradients, ((Rk, jk, rk) => {
        Rk !== kk._properties.currentSizeGradient && (kk._properties.currentSize1 = kk._properties.currentSize2, kk._properties.currentSize2 = jk.getFactor(), kk._properties.currentSizeGradient = Rk), kk.size = (0, Ek.l)(kk._properties.currentSize1, kk._properties.currentSize2, rk)
      }))
    }

    function lR(kk, Rk) {
      kk.remapData = new Qk.t(0, 1, 0, 1)
    }

    function SR(kk, Rk) {
      Rk._colorRemapGradients && Rk._colorRemapGradients.length > 0 && rk.i.GetCurrentGradient(Rk._ratio, Rk._colorRemapGradients, ((Rk, jk, rk) => {
        const Yk = (0, Ek.l)(Rk.factor1, jk.factor1, rk),
          Qk = (0, Ek.l)(Rk.factor2, jk.factor2, rk);
        kk.remapData.x = Yk, kk.remapData.y = Qk - Yk
      })), Rk._alphaRemapGradients && Rk._alphaRemapGradients.length > 0 && rk.i.GetCurrentGradient(Rk._ratio, Rk._alphaRemapGradients, ((Rk, jk, rk) => {
        const Yk = (0, Ek.l)(Rk.factor1, jk.factor1, rk),
          Qk = (0, Ek.l)(Rk.factor2, jk.factor2, rk);
        kk.remapData.z = Yk, kk.remapData.w = Qk - Yk
      }))
    }

    function qR(kk, Rk) {
      const jk = (0, Ek.d)(Rk._actualFrame / Rk.targetStopDuration);
      rk.i.GetCurrentGradient(jk, Rk._lifeTimeGradients, ((Rk, rk) => {
        const Yk = Rk,
          Qk = rk,
          wk = Yk.getFactor(),
          Tk = Qk.getFactor(),
          ck = (jk - Yk.gradient) / (Qk.gradient - Yk.gradient);
        kk.lifeTime = (0, Ek.l)(wk, Tk, ck)
      })), Rk._emitPower = (0, Ek.p)(Rk.minEmitPower, Rk.maxEmitPower)
    }

    function nR(kk, Rk) {
      kk.lifeTime = (0, Ek.p)(Rk.minLifeTime, Rk.maxLifeTime), Rk._emitPower = (0, Ek.p)(Rk.minEmitPower, Rk.maxEmitPower)
    }

    function KR(kk, Rk) {
      0 === Rk._emitPower ? (kk._properties.initialDirection ? kk._properties.initialDirection.U_(kk.direction) : kk._properties.initialDirection = kk.direction.clone(), kk.direction.set(0, 0, 0)) : (kk._properties.initialDirection = null, kk.direction.scaleInPlace(Rk._emitPower)), kk.direction.addInPlace(Rk._inheritedVelocityOffset)
    }

    function aR(kk, Rk) {
      kk.angularSpeed = (0, Ek.p)(Rk.minAngularSpeed, Rk.maxAngularSpeed), kk.angle = (0, Ek.p)(Rk.minInitialRotation, Rk.maxInitialRotation)
    }

    function pR(kk, Rk) {
      kk._properties.currentAngularSpeedGradient = Rk._angularSpeedGradients[0], kk.angularSpeed = kk._properties.currentAngularSpeedGradient.getFactor(), kk._properties.currentAngularSpeed1 = kk.angularSpeed, Rk._angularSpeedGradients.length > 1 ? kk._properties.currentAngularSpeed2 = Rk._angularSpeedGradients[1].getFactor() : kk._properties.currentAngularSpeed2 = kk._properties.currentAngularSpeed1, kk.angle = (0, Ek.p)(Rk.minInitialRotation, Rk.maxInitialRotation)
    }

    function zR(kk, Rk) {
      kk._properties.initialStartSpriteCellId = Rk.startSpriteCellID, kk._properties.initialEndSpriteCellId = Rk.endSpriteCellID, kk._properties.initialSpriteCellLoop = Rk.spriteCellLoop
    }

    function FR(kk, Rk) {
      kk.previousItem = Rk.previousItem, kk.nextItem = Rk, Rk.previousItem && (Rk.previousItem.nextItem = kk), Rk.previousItem = kk
    }

    function HR(kk, Rk) {
      kk.previousItem = Rk, kk.nextItem = Rk.nextItem, Rk.nextItem && (Rk.nextItem.previousItem = kk), Rk.nextItem = kk
    }

    function ZR(kk) {
      kk.previousItem && (kk.previousItem.nextItem = kk.nextItem), kk.nextItem && (kk.nextItem.previousItem = kk.previousItem)
    }
    var oR = jk(43682);
    class tR extends qk {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(kk) {
        this._startDirectionFunction !== kk && (this._startDirectionFunction = kk, this._directionCreation.process = kk ? jR : RR)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(kk) {
        this._startPositionFunction !== kk && (this._startPositionFunction = kk, this._positionCreation.process = kk ? yR : cR)
      }
      set onDispose(kk) {
        this._onDisposeObserver && this.H6.remove(this._onDisposeObserver), this._onDisposeObserver = this.H6.add(kk)
      }
      get L_() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(kk) {
        this._useRampGradients !== kk && (this._useRampGradients = kk, this._resetEffect(), kk ? (this._rampCreation = {
          process: lR,
          previousItem: null,
          nextItem: null
        }, HR(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: SR,
          previousItem: null,
          nextItem: null
        }, HR(this._remapGradientProcessing, this._gravityProcessing))) : (ZR(this._rampCreation), ZR(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(kk) {
        this._isLocal !== kk && (this._isLocal = kk, kk ? (this._isLocalCreation = {
          process: UR,
          previousItem: null,
          nextItem: null
        }, HR(this._isLocalCreation, this._positionCreation)) : ZR(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(kk) {
        this._animationSheetEnabled !== kk && (this._animationSheetEnabled = kk, kk ? (this._sheetCreation = {
          process: zR,
          previousItem: null,
          nextItem: null
        }, HR(this._sheetCreation, this._colorDeadCreation)) : ZR(this._sheetCreation), this._reset())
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[kk]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[kk] ?? this._customWrappers[0]
      }
      setCustomEffect(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Rk] = new sk.b(this._engine), this._customWrappers[Rk].effect = kk, this._customWrappers[Rk].drawContext && (this._customWrappers[Rk].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Yk.e), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(kk) {
        if (this.noiseTexture !== kk) {
          if (this._noiseTexture = kk, !kk) return ZR(this._noiseCreation), void ZR(this._noiseProcessing);
          this._noiseCreation = {
            process: GR,
            previousItem: null,
            nextItem: null
          }, HR(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: LR,
            previousItem: null,
            nextItem: null
          }, HR(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          yk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ik || (ik = !0, tk(fk.f, vk)), (0, Vk.d)(), super(kk), this._emitterInverseWorldMatrix = Qk.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Qk.q, this.H6 = new Yk.e, this.onStoppedObservable = new Yk.e, this.onStartedObservable = new Yk.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Uk.e(0, 0, 0, 0), this._colorDiff = new Uk.e(0, 0, 0, 0), this._scaledGravity = Qk.q.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = kk => {}, this.recycleParticle = kk => {
          const Rk = this._particles.pop();
          Rk !== kk && Rk.copyTo(kk), Rk.metadata = null, this._stockParticles.push(Rk)
        }, this._createParticle = () => {
          let kk;
          return 0 !== this._stockParticles.length ? (kk = this._stockParticles.pop(), kk._reset()) : kk = new Kk(this), this._prepareParticle(kk), kk
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Rk, this._epsilon = Tk, jk && "Scene" !== jk.getClassName() ? (this._engine = jk, this.defaultProjectionMatrix = Qk.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = jk || ck.d.LastCreatedScene, this._engine = this._scene.YB(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.vF.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: nR,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: cR,
          previousItem: null,
          nextItem: null
        }, HR(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: RR,
          previousItem: null,
          nextItem: null
        }, HR(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: KR,
          previousItem: null,
          nextItem: null
        }, HR(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: bR,
          previousItem: null,
          nextItem: null
        }, HR(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: aR,
          previousItem: null,
          nextItem: null
        }, HR(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: hk,
          previousItem: null,
          nextItem: null
        }, HR(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: gk,
          previousItem: null,
          nextItem: null
        }, HR(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, yk || (this._colorProcessing = {
          process: Ok,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: kR,
          previousItem: null,
          nextItem: null
        }, HR(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: TR,
          previousItem: null,
          nextItem: null
        }, HR(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: AR,
          previousItem: null,
          nextItem: null
        }, HR(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: DR,
          previousItem: null,
          nextItem: null
        }, HR(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = wk, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new sk.b(this._engine)
        }, this._customWrappers[0].effect = rk, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Ak.d, this.updateFunction = kk => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((kk => {
            this._noiseTextureData = kk
          })));
          const Rk = kk === this._particles;
          for (let jk = 0; jk < kk.length; jk++) {
            const rk = kk[jk];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Yk = rk.age;
            if (rk.age += this._tempScaledUpdateSpeed, rk.age > rk.lifeTime) {
              const kk = rk.age - Yk,
                Rk = rk.lifeTime - Yk;
              this._tempScaledUpdateSpeed = Rk * this._tempScaledUpdateSpeed / kk, rk.age = rk.lifeTime
            }
            this._ratio = rk.age / rk.lifeTime, rk._properties.directionScale = this._tempScaledUpdateSpeed;
            let Qk = this._updateQueueStart;
            for (; Qk;) Qk.process(rk, this), Qk = Qk.nextItem;
            if (this._isAnimationSheetEnabled && !yk && rk.updateCellIndex(), rk._inheritParticleInfoToSubEmitters(), rk.age >= rk.lifeTime) {
              if (this._emitFromParticle(rk), rk._properties.attachedSubEmitters) {
                for (const kk of rk._properties.attachedSubEmitters) kk.particleSystem.disposeOnStop = !0, kk.particleSystem.stop();
                rk._properties.attachedSubEmitters = null
              }
              this.recycleParticle(rk), Rk && jk--
            } else;
          }
        }
      }
      serialize(kk) {
        throw new Error("Method not implemented.")
      }
      clone(kk, Rk) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = qR : this._lifeTimeCreation.process = nR
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: IR,
          previousItem: null,
          nextItem: null
        }, HR(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (ZR(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(kk) {
        this.targetStopDuration !== kk && (this._targetStopDuration = kk, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(kk, Rk, jk) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, kk, Rk, jk), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(kk) {
        return this._removeFactorGradient(this._lifeTimeGradients, kk), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(kk, Rk, jk) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = BR, this._sizeGradientProcessing = {
          process: dR,
          previousItem: null,
          nextItem: null
        }, FR(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, kk, Rk, jk), this
      }
      removeSizeGradient(kk) {
        return this._removeFactorGradient(this._sizeGradients, kk), 0 === this._sizeGradients?.length && (ZR(this._sizeGradientProcessing), this._sizeCreation.process = bR), this
      }
      addColorRemapGradient(kk, Rk, jk) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, kk, Rk, jk), this
      }
      removeColorRemapGradient(kk) {
        return this._removeFactorGradient(this._colorRemapGradients, kk), this
      }
      addAlphaRemapGradient(kk, Rk, jk) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, kk, Rk, jk), this
      }
      removeAlphaRemapGradient(kk) {
        return this._removeFactorGradient(this._alphaRemapGradients, kk), this
      }
      addAngularSpeedGradient(kk, Rk, jk) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = pR, this._angularSpeedGradientProcessing = {
          process: Mk,
          previousItem: null,
          nextItem: null
        }, FR(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, kk, Rk, jk), this
      }
      removeAngularSpeedGradient(kk) {
        return this._removeFactorGradient(this._angularSpeedGradients, kk), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = aR, ZR(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(kk, Rk, jk) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: rR,
          previousItem: null,
          nextItem: null
        }, HR(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: QR,
          previousItem: null,
          nextItem: null
        }, FR(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, kk, Rk, jk), this
      }
      removeVelocityGradient(kk) {
        return this._removeFactorGradient(this._velocityGradients, kk), 0 === this._velocityGradients?.length && (ZR(this._velocityCreation), ZR(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(kk, Rk, jk) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: YR,
          previousItem: null,
          nextItem: null
        }, HR(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: wR,
          previousItem: null,
          nextItem: null
        }, HR(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, kk, Rk, jk), this
      }
      removeLimitVelocityGradient(kk) {
        return this._removeFactorGradient(this._limitVelocityGradients, kk), 0 === this._limitVelocityGradients?.length && (ZR(this._limitVelocityCreation), ZR(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(kk, Rk, jk) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: CR,
          previousItem: null,
          nextItem: null
        }, FR(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: ER,
          previousItem: null,
          nextItem: null
        }, FR(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, kk, Rk, jk), this
      }
      removeDragGradient(kk) {
        return this._removeFactorGradient(this._dragGradients, kk), 0 === this._dragGradients?.length && (ZR(this._dragCreation), ZR(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(kk, Rk, jk) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, kk, Rk, jk), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(kk) {
        return this._removeFactorGradient(this._startSizeGradients, kk), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const kk = new Uint8Array(4 * this._rawTextureWidth),
          Rk = Uk.l.Color3[0];
        for (let jk = 0; jk < this._rawTextureWidth; jk++) {
          const Yk = jk / this._rawTextureWidth;
          rk.i.GetCurrentGradient(Yk, this._rampGradients, ((rk, Yk, Qk) => {
            Uk.d.LerpToRef(rk.color, Yk.color, Qk, Rk), kk[4 * jk] = 255 * Rk.r, kk[4 * jk + 1] = 255 * Rk.g, kk[4 * jk + 2] = 255 * Rk.b, kk[4 * jk + 3] = 255
          }))
        }
        this._rampGradientsTexture = Tk.c.CreateRGBATexture(kk, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((kk, Rk) => kk.gradient < Rk.gradient ? -1 : kk.gradient > Rk.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(kk, Rk) {
        this._rampGradients || (this._rampGradients = []);
        const jk = new rk.c(kk, Rk);
        return this._rampGradients.push(jk), this._syncRampGradientTexture(), this
      }
      removeRampGradient(kk) {
        return this._removeGradientAndTexture(kk, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(kk, Rk, jk) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ek, this._colorProcessing.process = Wk);
        const Yk = new rk.b(kk, Rk, jk);
        return this._colorGradients.push(Yk), this._colorGradients.sort(((kk, Rk) => kk.gradient < Rk.gradient ? -1 : kk.gradient > Rk.gradient ? 1 : 0)), this
      }
      removeColorGradient(kk) {
        if (!this._colorGradients) return this;
        let Rk = 0;
        for (const jk of this._colorGradients) {
          if (jk.gradient === kk) {
            this._colorGradients.splice(Rk, 1);
            break
          }
          Rk++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = hk, this._colorProcessing.process = Ok), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const kk of this._drawWrappers)
            if (kk)
              for (const Rk of kk) Rk?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(kk, Rk, jk, rk, Yk) {
        return Yk[4 * (((kk = .5 * Math.abs(kk) + .5) * jk % jk | 0) + ((Rk = .5 * Math.abs(Rk) + .5) * rk % rk | 0) * jk)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const kk = this._engine,
          Rk = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Rk), this._vertexBuffer = new wk.c(kk, this._vertexData, !0, Rk);
        let jk = 0;
        const rk = this._vertexBuffer.createVertexBuffer(wk.i.PositionKind, jk, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[wk.i.PositionKind] = rk, jk += 3;
        const Yk = this._vertexBuffer.createVertexBuffer(wk.i.ColorKind, jk, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[wk.i.ColorKind] = Yk, jk += 4;
        const Qk = this._vertexBuffer.createVertexBuffer("angle", jk, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Qk, jk += 1;
        const Tk = this._vertexBuffer.createVertexBuffer("size", jk, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Tk, jk += 2, this._isAnimationSheetEnabled) {
          const kk = this._vertexBuffer.createVertexBuffer("cellIndex", jk, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = kk, jk += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const kk = this._vertexBuffer.createVertexBuffer("direction", jk, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = kk, jk += 3
        }
        if (this._useRampGradients) {
          const kk = this._vertexBuffer.createVertexBuffer("remapData", jk, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = kk, jk += 4
        }
        let ck;
        if (this._useInstancing) {
          const Rk = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new wk.c(kk, Rk, !1, 2), ck = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else ck = this._vertexBuffer.createVertexBuffer("offset", jk, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = ck, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const kk = [],
          Rk = [];
        let jk = 0;
        for (let rk = 0; rk < this._capacity; rk++) kk.push(jk), kk.push(jk + 1), kk.push(jk + 2), kk.push(jk), kk.push(jk + 2), kk.push(jk + 3), Rk.push(jk, jk + 1, jk + 1, jk + 2, jk + 2, jk + 3, jk + 3, jk, jk, jk + 3), jk += 4;
        this._indexBuffer = this._engine.createIndexBuffer(kk), this._linesIndexBuffer = this._engine.createIndexBuffer(Rk)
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (kk) return this.startDelay = kk, void setTimeout((() => {
          this.start(0)
        }), kk);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const kk = this.noiseTexture;
          if (kk && kk.onGeneratedObservable) kk.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Rk = 0; Rk < this.preWarmCycles; Rk++) this.animate(!0), kk.render()
            }))
          }));
          else
            for (let Rk = 0; Rk < this.preWarmCycles; Rk++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(kk))
      }
      _postStop(kk) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(kk, Rk, jk, rk) {
        let Yk = kk * this._vertexBufferSize;
        const wk = Qk.l.jF[0].U_(this._scene?.floatingOriginOffset || Qk.q.ZeroReadOnly);
        if (this._vertexData[Yk++] = Rk.position.x + this.worldOffset.x - wk.x, this._vertexData[Yk++] = Rk.position.y + this.worldOffset.y - wk.y, this._vertexData[Yk++] = Rk.position.z + this.worldOffset.z - wk.z, this._vertexData[Yk++] = Rk.color.r, this._vertexData[Yk++] = Rk.color.g, this._vertexData[Yk++] = Rk.color.b, this._vertexData[Yk++] = Rk.color.a, this._vertexData[Yk++] = Rk.angle, this._vertexData[Yk++] = Rk.scale.x * Rk.size, this._vertexData[Yk++] = Rk.scale.y * Rk.size, this._isAnimationSheetEnabled && (this._vertexData[Yk++] = Rk.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Yk++] = Rk.direction.x, this._vertexData[Yk++] = Rk.direction.y, this._vertexData[Yk++] = Rk.direction.z);
        else if (Rk._properties.initialDirection) {
          let kk = Rk._properties.initialDirection;
          this.isLocal && (Qk.q.TransformNormalToRef(kk, this._emitterWorldMatrix, Qk.l.jF[0]), kk = Qk.l.jF[0]), 0 === kk.x && 0 === kk.z && (kk.x = .001), this._vertexData[Yk++] = kk.x, this._vertexData[Yk++] = kk.y, this._vertexData[Yk++] = kk.z
        } else {
          let kk = Rk.direction;
          this.isLocal && (Qk.q.TransformNormalToRef(kk, this._emitterWorldMatrix, Qk.l.jF[0]), kk = Qk.l.jF[0]), 0 === kk.x && 0 === kk.z && (kk.x = .001), this._vertexData[Yk++] = kk.x, this._vertexData[Yk++] = kk.y, this._vertexData[Yk++] = kk.z
        }
        this._useRampGradients && Rk.remapData && (this._vertexData[Yk++] = Rk.remapData.x, this._vertexData[Yk++] = Rk.remapData.y, this._vertexData[Yk++] = Rk.remapData.z, this._vertexData[Yk++] = Rk.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === jk ? jk = this._epsilon : 1 === jk && (jk = 1 - this._epsilon), 0 === rk ? rk = this._epsilon : 1 === rk && (rk = 1 - this._epsilon)), this._vertexData[Yk++] = jk, this._vertexData[Yk] = rk)
      }
      _prepareParticle(kk) {}
      _createNewOnes(kk) {
        let Rk;
        for (let jk = 0; jk < kk && this._particles.length !== this._capacity; jk++) {
          Rk = this._createParticle(), this._particles.push(Rk);
          let kk = this._createQueueStart;
          for (; kk;) kk.process(Rk, this), kk = kk.nextItem;
          Rk._inheritParticleInfoToSubEmitters()
        }
      }
      _update(kk) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const kk = this.emitter;
          this._emitterWorldMatrix = kk.getWorldMatrix()
        } else {
          const kk = this.emitter;
          this._emitterWorldMatrix = Qk.e.Translation(kk.x, kk.y, kk.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(kk)
      }
      static _GetAttributeNamesOrOptions() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = [wk.i.PositionKind, wk.i.ColorKind, "angle", "offset", "size"];
        return kk && rk.push("cellIndex"), Rk || rk.push("direction"), jk && rk.push("remapData"), rk
      }
      static _GetEffectCreationOptions() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, uk.b)(rk), kk && rk.push("particlesInfos"), Rk && rk.push("logarithmicDepthConstant"), jk && (rk.push("vFogInfos"), rk.push("vFogColor")), rk
      }
      fillDefines(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, uk.g)(this, this._scene, kk), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && kk.push("#define FOG")), this._isAnimationSheetEnabled && kk.push("#define ANIMATESHEET"), this.useLogarithmicDepth && kk.push("#define LOGARITHMICDEPTH"), Rk === qk.BLENDMODE_MULTIPLY && kk.push("#define BLENDMULTIPLYMODE"), this.isLocal && kk.push("#define LOCAL"), this._useRampGradients && kk.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (kk.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            kk.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            kk.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && kk.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            kk.push("#define BILLBOARDMODE_ALL")
        }
        jk && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), kk.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(kk, Rk, jk) {
        Rk.push(...tR._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), kk.push(...tR._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), jk.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, mk.g)(kk, this._imageProcessingConfigurationDefines), (0, mk.d)(jk, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(kk) {
        var Rk;
        const jk = this._getCustomDrawWrapper(kk);
        if (jk?.effect) return jk;
        const rk = [];
        this.fillDefines(rk, kk);
        const Qk = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          wk = oR.d._PrepareStringDefines(Qk, rk),
          Tk = wk ? oR.d.GetConfiguration(Qk) : void 0;
        let ck = this._drawWrappers[Qk];
        ck || (ck = this._drawWrappers[Qk] = [], 0 === Qk || this._renderPassObserver || (this._renderPassObserver = ((Rk = this._engine)._onReleaseRenderPassObservable ?? (Rk._onReleaseRenderPassObservable = new Yk.e)).add((kk => {
          const Rk = this._drawWrappers[kk];
          if (Rk) {
            for (const kk of Rk) kk?.dispose();
            delete this._drawWrappers[kk]
          }
        }))));
        let yk = ck[kk];
        yk || (yk = new sk.b(this._engine), yk.drawContext && (yk.drawContext.useInstancing = this._useInstancing), ck[kk] = yk);
        const Uk = rk.join("\n");
        if (yk.defines !== Uk) {
          const kk = [],
            Rk = [],
            jk = [];
          this.fillUniformsAttributesAndSamplerNames(Rk, kk, jk), wk && (Rk.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Tk?.defines.PREPASS_LOCAL_POSITION_INDEX && Rk.push("inverseEmitterWM", "geometryWorldOffset")), yk.setEffect(this._engine.createEffect("particles", {
            attributes: kk,
            uniformsNames: Rk,
            samplers: jk,
            defines: Uk,
            shaderLanguage: this._shaderLanguage,
            multiTarget: wk,
            indexParameters: wk ? {
              buffersCount: Tk?._mrtCount ?? 0
            } : void 0
          }, this._engine), Uk)
        }
        return yk
      }
      _bindGeometryRendering(kk) {
        const Rk = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          jk = oR.d.GetConfiguration(Rk);
        if (!jk?._defines) return;
        kk.setFloat("objectId", 0), kk.setInt("meshBlendTag", 0);
        const rk = this._scene?.activeCamera;
        if (kk.setFloat2("cameraInfo", rk?.minZ ?? 0, rk?.maxZ ?? 1), this.isLocal && void 0 !== jk.defines.PREPASS_LOCAL_POSITION_INDEX) {
          kk.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Rk = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Qk.q.ZeroReadOnly, Qk.l.jF[0]);
          kk.setVector3("geometryWorldOffset", Rk)
        }
      }
      animate() {
        let kk, Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Rk && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Rk ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) kk = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Rk = this._calculateEmitRate();
            kk = Rk * this._scaledUpdateSpeed | 0, this._newPartsExcess += Rk * this._scaledUpdateSpeed - kk
          }
          if (this._newPartsExcess > 1 && (kk += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? kk = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(kk), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Rk) {
            let kk = 0;
            for (let Rk = 0; Rk < this._particles.length; Rk++) {
              const jk = this._particles[Rk];
              this._appendParticleVertices(kk, jk), kk += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const kk = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Rk = this._particles.length;
                Rk < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Rk * kk, this._fixedCapacityHighWaterMark * kk), this._fixedCapacityHighWaterMark = Rk, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const kk = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * kk), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let kk = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Rk = this._actualFrame / this.targetStopDuration;
          rk.i.GetCurrentGradient(Rk, this._emitRateGradients, ((Rk, jk, rk) => {
            Rk !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = jk.getFactor(), this._currentEmitRateGradient = Rk), kk = (0, Ek.l)(this._currentEmitRate1, this._currentEmitRate2, rk)
          }))
        }
        return kk
      }
      _appendParticleVertices(kk, Rk) {
        this._appendParticleVertex(kk++, Rk, 0, 0), this._useInstancing || (this._appendParticleVertex(kk++, Rk, 1, 0), this._appendParticleVertex(kk++, Rk, 1, 1), this._appendParticleVertex(kk, Rk, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !tR.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([jk.e(405).then((() => jk(68661))), jk.e(400).then((() => jk(68664)))])) : await Promise.all([jk.e(395).then((() => jk(68670))), Promise.all([jk.e(390), jk.e(727)]).then((() => jk(68672)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== qk.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(qk.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(qk.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(kk) {
        const Rk = this._getWrapper(kk),
          jk = Rk.effect,
          rk = this._engine;
        rk.enableEffect(Rk);
        const Yk = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        jk.setTexture("diffuseSampler", this.particleTexture), jk.setMatrix("view", Yk);
        const wk = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (jk.setMatrix("projection", wk), this._isAnimationSheetEnabled && this.particleTexture) {
          const kk = this.particleTexture.getBaseSize();
          jk.setFloat3("particlesInfos", this.spriteCellWidth / kk.width, this.spriteCellHeight / kk.height, this.spriteCellWidth / kk.width)
        }
        if (jk.setVector2("translationPivot", this.translationPivot), jk.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const kk = this._scene.activeCamera;
          jk.setVector3("eyePosition", kk.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), jk.setTexture("rampSampler", this._rampGradientsTexture));
        const Tk = jk.defines;
        this._scene && ((0, uk.d)(jk, this, this._scene), this.applyFog && (0, Pk.l)(this._scene, void 0, jk)), Tk.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Yk.invertToRef(Qk.l.Matrix[0]), jk.setMatrix("invView", Qk.l.Matrix[0])), jk._multiTarget && this._bindGeometryRendering(jk), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? rk.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, jk) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, jk)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? rk.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, jk) : rk.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, jk), this.useLogarithmicDepth && this._scene && (0, Pk.t)(Tk, jk, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(jk), this._setEngineBasedOnBlendMode(kk), jk._multiTarget && oR.d._BindZeroAlphaDiscard(rk, jk);
        let ck = !1;
        try {
          oR.d._BindAttachmentsForEffect(rk, jk) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(jk), this._useInstancing ? this._scene?.forceWireframe ? rk.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : rk.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? rk.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : rk.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), ck = !0)
        } finally {
          oR.d._RestoreAttachments(rk)
        }
        return ck ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const kk = this._engine;
        let Rk;
        return kk.setState && (kk.setState(!1), this.forceDepthWrite && kk.setDepthWrite(!0)), Rk = this.blendMode === qk.BLENDMODE_MULTIPLYADD ? this._render(qk.BLENDMODE_MULTIPLY) + this._render(qk.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Rk
      }
      _onDispose() {}
      dispose() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), kk && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), kk && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Rk, jk), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const kk = this._scene.vF.indexOf(this);
          kk > -1 && this._scene.vF.splice(kk, 1), this._scene._activeParticleSystems.dispose()
        }
        this.H6.notifyObservers(this), this.H6.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    tR.ForceGLSL = !1;
    var XR, xR = jk(43336);
    ! function(kk) {
      kk[kk.ATTACHED = 0] = "ATTACHED", kk[kk.END = 1] = "END"
    }(XR || (XR = {}));
    class JR {
      constructor(kk) {
        if (this.particleSystem = kk, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !kk.emitter || !kk.emitter.dispose) {
          const Rk = (0, xR.c)("BABYLON.AbstractMesh");
          kk.emitter = new Rk("SubemitterSystemEmitter", kk.e_()), kk._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let kk = this.particleSystem.emitter;
        if (kk) {
          if (kk instanceof Qk.q) kk = kk.clone();
          else if (-1 !== kk.getClassName().indexOf("Mesh")) {
            kk = new((0, xR.c)("BABYLON.Mesh"))("", kk.e_()), kk.isVisible = !1
          }
        } else kk = new Qk.q;
        const Rk = new JR(this.particleSystem.clone(this.particleSystem.name, kk));
        return Rk.particleSystem.name += "Clone", Rk.type = this.type, Rk.inheritDirection = this.inheritDirection, Rk.inheritedVelocityAmount = this.inheritedVelocityAmount, Rk.particleSystem._disposeEmitterOnDispose = !0, Rk.particleSystem.disposeOnStop = !0, Rk
      }
      serialize() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = {};
        return Rk.type = this.type, Rk.inheritDirection = this.inheritDirection, Rk.inheritedVelocityAmount = this.inheritedVelocityAmount, Rk.particleSystem = this.particleSystem.serialize(kk), Rk
      }
      static _ParseParticleSystem(kk, Rk, jk) {
        throw (0, Nk.o)("ParseParticle")
      }
      static Parse(kk, Rk, jk) {
        const rk = kk.particleSystem,
          Yk = new JR(JR._ParseParticleSystem(rk, Rk, jk, !0));
        return Yk.type = kk.type, Yk.inheritDirection = kk.inheritDirection, Yk.inheritedVelocityAmount = kk.inheritedVelocityAmount, Yk.particleSystem._isSubEmitter = !0, Yk
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var NR = jk(43228),
      vR = jk(43369);
    const fR = () => {};
    class iR {
      constructor() {
        this.particlePositionGenerator = fR, this.particleDestinationGenerator = fR, this.particleDirectionGenerator = fR
      }
      startDirectionFunction(kk, Rk, jk, rk) {
        const Yk = Qk.l.jF[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== fR) this.particleDirectionGenerator(-1, jk, Yk);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== fR) {
          this.particleDestinationGenerator(-1, jk, Yk);
          const kk = Qk.l.jF[1];
          Yk.subtractToRef(jk.position, kk), kk.scaleToRef(1 / jk.lifeTime, Yk)
        } else Yk.set(0, 0, 0);
        rk ? Rk.U_(Yk) : Qk.q.TransformNormalToRef(Yk, kk, Rk)
      }
      startPositionFunction(kk, Rk, jk, rk) {
        const Yk = Qk.l.jF[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== fR ? this.particlePositionGenerator(-1, jk, Yk) : Yk.set(0, 0, 0), rk ? Rk.U_(Yk) : Qk.q.TransformCoordinatesToRef(Yk, kk, Rk)
      }
      clone() {
        const kk = new iR;
        return Ck.c.DeepCopy(this, kk), kk
      }
      applyToShader(kk) {}
      buildUniformLayout(kk) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const kk = {};
        return kk.type = this.getClassName(), kk.particlePositionGenerator = this.particlePositionGenerator, kk.particleDestinationGenerator = this.particleDestinationGenerator, kk
      }
      parse(kk) {
        kk.particlePositionGenerator && (this.particlePositionGenerator = kk.particlePositionGenerator), kk.particleDestinationGenerator && (this.particleDestinationGenerator = kk.particleDestinationGenerator)
      }
    }
    const VR = Qk.q.Zero(),
      sR = Qk.q.Zero(),
      uR = Qk.q.Zero();
    class PR {
      constructor() {
        this.strength = 0, this.position = Qk.q.Zero()
      }
      _processParticle(kk, Rk) {
        this.position.subtractToRef(kk.position, VR);
        const jk = VR.lengthSquared() + 1;
        VR.normalize().scaleToRef(this.strength / jk, sR), sR.scaleToRef(Rk._tempScaledUpdateSpeed, uR), kk.direction.addInPlace(uR)
      }
      serialize() {
        return {
          position: this.position.Ojk(),
          strength: this.strength
        }
      }
    }
    const mR = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class hR extends tR {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = kk => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Rk = Math.floor(Math.random() * this._subEmitters.length);
          for (const jk of this._subEmitters[Rk])
            if (1 === jk.type) {
              const Rk = jk.clone();
              kk._inheritParticleInfoToSubEmitter(Rk), Rk.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Rk.particleSystem), Rk.particleSystem.start()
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
      set flowMap(kk) {
        this._flowMap !== kk && (this._flowMap = kk, this._flowMapUpdate && (ZR(this._flowMapUpdate), this._flowMapUpdate = null), kk && (this._flowMapUpdate = {
          process: kk => {
            const Rk = this.e_()?.getTransformMatrix();
            this._flowMap._processParticle(kk, this.flowMapStrength * this._tempScaledUpdateSpeed, Rk)
          },
          previousItem: null,
          nextItem: null
        }, HR(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(kk) {
        super.addAttractor(kk), 1 === this._attractors.length && (this._attractorUpdate = {
          process: kk => {
            for (const Rk of this._attractors) Rk._processParticle(kk, this)
          },
          previousItem: null,
          nextItem: null
        }, HR(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(kk) {
        super.removeAttractor(kk), 0 === this._attractors.length && this._attractorUpdate && ZR(this._attractorUpdate)
      }
      start() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(kk)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const kk of this.subEmitters) kk instanceof hR ? this._subEmitters.push([new JR(kk)]) : kk instanceof JR ? this._subEmitters.push([kk]) : kk instanceof Array && this._subEmitters.push(kk)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const kk of this.activeSubSystems) kk.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const kk = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== kk && this._rootParticleSystem.activeSubSystems.splice(kk, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(kk) {
        kk && this._stopSubEmitters()
      }
      _prepareParticle(kk) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Rk = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          kk._properties.attachedSubEmitters = [];
          for (const jk of Rk)
            if (0 === jk.type) {
              const Rk = jk.clone();
              kk._properties.attachedSubEmitters.push(Rk), Rk.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), kk && this.particles)
          for (const jk of this.particles)
            if (jk._properties.attachedSubEmitters)
              for (let kk = jk._properties.attachedSubEmitters.length - 1; kk >= 0; kk -= 1) jk._properties.attachedSubEmitters[kk].dispose();
        if (Rk && this.activeSubSystems)
          for (let jk = this.activeSubSystems.length - 1; jk >= 0; jk -= 1) this.activeSubSystems[jk].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let kk = 0; kk < this._subEmitters.length; kk++)
            for (const Rk of this._subEmitters[kk]) Rk.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(kk, Rk, jk, rk) {
        let Yk;
        Yk = jk instanceof NR.e ? null : jk;
        const wk = (0, xR.c)("BABYLON.Texture");
        if (wk && Yk)
          if (kk.texture) Rk.particleTexture = wk.Parse(kk.texture, Yk, rk);
          else if (kk.textureName) {
          const jk = kk.textureSettings;
          if (Rk.particleTexture = new wk(rk + kk.textureName, Yk, !1, void 0 === kk.invertY || kk.invertY, jk ? jk.samplingMode : void 0), Rk.particleTexture.name = kk.textureName, jk) {
            const kk = Rk.particleTexture;
            for (const Rk of mR) void 0 !== jk[Rk] && (kk[Rk] = jk[Rk])
          }
        }
        if (kk.emitterId || 0 === kk.emitterId || void 0 !== kk.emitter ? (kk.emitterId || 0 === kk.emitterId) && Yk ? (Rk.emitter = Yk.getLastMeshById(kk.emitterId), Rk.emitter || (Rk.emitter = Qk.q.Zero())) : Rk.emitter = Qk.q.FromArray(kk.emitter) : Rk.emitter = Qk.q.Zero(), Rk.isLocal = !!kk.isLocal, void 0 !== kk.renderingGroupId && (Rk.renderingGroupId = kk.renderingGroupId), void 0 !== kk.isBillboardBased && (Rk.isBillboardBased = kk.isBillboardBased), void 0 !== kk.billboardMode && (Rk.billboardMode = kk.billboardMode), void 0 !== kk.useLogarithmicDepth && (Rk.useLogarithmicDepth = kk.useLogarithmicDepth), kk.animations) {
          for (let jk = 0; jk < kk.animations.length; jk++) {
            const rk = kk.animations[jk],
              Yk = (0, xR.c)("BABYLON.Animation");
            Yk && Rk.animations.push(Yk.Parse(rk))
          }
          Rk.beginAnimationOnStart = kk.beginAnimationOnStart, Rk.beginAnimationFrom = kk.beginAnimationFrom, Rk.beginAnimationTo = kk.beginAnimationTo, Rk.beginAnimationLoop = kk.beginAnimationLoop
        }
        if (kk.autoAnimate && Yk && Yk.beginAnimation(Rk, kk.autoAnimateFrom, kk.autoAnimateTo, kk.autoAnimateLoop, kk.autoAnimateSpeed || 1), Rk.startDelay = 0 | kk.startDelay, Rk.minAngularSpeed = kk.minAngularSpeed, Rk.maxAngularSpeed = kk.maxAngularSpeed, Rk.minSize = kk.minSize, Rk.maxSize = kk.maxSize, kk.minScaleX && (Rk.minScaleX = kk.minScaleX, Rk.maxScaleX = kk.maxScaleX, Rk.minScaleY = kk.minScaleY, Rk.maxScaleY = kk.maxScaleY), void 0 !== kk.preWarmCycles && (Rk.preWarmCycles = kk.preWarmCycles, Rk.preWarmStepOffset = kk.preWarmStepOffset), void 0 !== kk.minInitialRotation && (Rk.minInitialRotation = kk.minInitialRotation, Rk.maxInitialRotation = kk.maxInitialRotation), Rk.minLifeTime = kk.minLifeTime, Rk.maxLifeTime = kk.maxLifeTime, Rk.minEmitPower = kk.minEmitPower, Rk.maxEmitPower = kk.maxEmitPower, Rk.emitRate = kk.emitRate, Rk.gravity = Qk.q.FromArray(kk.gravity), kk.noiseStrength && (Rk.noiseStrength = Qk.q.FromArray(kk.noiseStrength)), Rk.color1 = Uk.e.FromArray(kk.color1), Rk.color2 = Uk.e.FromArray(kk.color2), Rk.colorDead = Uk.e.FromArray(kk.colorDead), Rk.updateSpeed = kk.updateSpeed, Rk.targetStopDuration = kk.targetStopDuration, Rk.blendMode = kk.blendMode, kk.colorGradients)
          for (const Qk of kk.colorGradients) Rk.addColorGradient(Qk.gradient, Uk.e.FromArray(Qk.color1), Qk.color2 ? Uk.e.FromArray(Qk.color2) : void 0);
        if (kk.rampGradients) {
          for (const jk of kk.rampGradients) Rk.addRampGradient(jk.gradient, Uk.d.FromArray(jk.color));
          Rk.useRampGradients = kk.useRampGradients
        }
        if (kk.colorRemapGradients)
          for (const Qk of kk.colorRemapGradients) Rk.addColorRemapGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.alphaRemapGradients)
          for (const Qk of kk.alphaRemapGradients) Rk.addAlphaRemapGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.sizeGradients)
          for (const Qk of kk.sizeGradients) Rk.addSizeGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.angularSpeedGradients)
          for (const Qk of kk.angularSpeedGradients) Rk.addAngularSpeedGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.velocityGradients)
          for (const Qk of kk.velocityGradients) Rk.addVelocityGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.dragGradients)
          for (const Qk of kk.dragGradients) Rk.addDragGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.emitRateGradients)
          for (const Qk of kk.emitRateGradients) Rk.addEmitRateGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.startSizeGradients)
          for (const Qk of kk.startSizeGradients) Rk.addStartSizeGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.lifeTimeGradients)
          for (const Qk of kk.lifeTimeGradients) Rk.addLifeTimeGradient(Qk.gradient, void 0 !== Qk.factor1 ? Qk.factor1 : Qk.factor, Qk.factor2);
        if (kk.limitVelocityGradients) {
          for (const jk of kk.limitVelocityGradients) Rk.addLimitVelocityGradient(jk.gradient, void 0 !== jk.factor1 ? jk.factor1 : jk.factor, jk.factor2);
          Rk.limitVelocityDamping = kk.limitVelocityDamping
        }
        if (kk.noiseTexture && Yk) {
          const jk = (0, xR.c)("BABYLON.ProceduralTexture");
          Rk.noiseTexture = jk.Parse(kk.noiseTexture, Yk, rk)
        }
        let Tk;
        if (kk.particleEmitterType) {
          switch (kk.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Tk = new Dk;
              break;
            case "SphereDirectedParticleEmitter":
              Tk = new bk;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Tk = new dk;
              break;
            case "ConeDirectedParticleEmitter":
              Tk = new lk;
              break;
            case "CylinderParticleEmitter":
              Tk = new Bk;
              break;
            case "CylinderDirectedParticleEmitter":
              Tk = new Ik;
              break;
            case "HemisphericParticleEmitter":
              Tk = new Lk;
              break;
            case "PointParticleEmitter":
              Tk = new Gk;
              break;
            case "MeshParticleEmitter":
              Tk = new Sk;
              break;
            case "CustomParticleEmitter":
              Tk = new iR;
              break;
            default:
              Tk = new Ak.d
          }
          Tk.parse(kk.particleEmitterType, Yk)
        } else Tk = new Ak.d, Tk.parse(kk, Yk);
        Rk.particleEmitterType = Tk, Rk.startSpriteCellID = kk.startSpriteCellID, Rk.endSpriteCellID = kk.endSpriteCellID, Rk.spriteCellLoop = kk.spriteCellLoop ?? !0, Rk.spriteCellWidth = kk.spriteCellWidth, Rk.spriteCellHeight = kk.spriteCellHeight, Rk.spriteCellChangeSpeed = kk.spriteCellChangeSpeed, Rk.spriteRandomStartCell = kk.spriteRandomStartCell, Rk.disposeOnStop = kk.disposeOnStop ?? !1, Rk.manualEmitCount = kk.manualEmitCount ?? -1
      }
      static Parse(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Yk = arguments.length > 4 ? arguments[4] : void 0;
        const wk = kk.name;
        let Tk, ck, yk = null,
          Ak = null;
        if (Rk instanceof NR.e ? Tk = Rk : (ck = Rk, Tk = ck.YB()), kk.customShader && (0, Nk.e)(Tk.createEffectForParticles)) {
          Ak = kk.customShader;
          const Rk = Ak.shaderOptions.defines.length > 0 ? Ak.shaderOptions.defines.join("\n") : "";
          yk = Tk.createEffectForParticles(Ak.shaderPath.fragmentElement, Ak.shaderOptions.uniforms, Ak.shaderOptions.samplers, Rk)
        }
        const Ck = new hR(wk, Yk || kk.capacity, Rk, yk, kk.isAnimationSheetEnabled);
        if (Ck.customShader = Ak, Ck._rootUrl = jk, kk.id && (Ck.id = kk.id), kk.subEmitters) {
          Ck.subEmitters = [];
          for (const rk of kk.subEmitters) {
            const kk = [];
            for (const Yk of rk) kk.push(JR.Parse(Yk, Rk, jk));
            Ck.subEmitters.push(kk)
          }
        }
        if (kk.attractors)
          for (const Uk of kk.attractors) {
            const kk = new PR;
            kk.position = Qk.q.FromArray(Uk.position), kk.strength = Uk.strength, Ck.addAttractor(kk)
          }
        return hR._Parse(kk, Ck, Rk, jk), kk.textureMask && (Ck.textureMask = Uk.e.FromArray(kk.textureMask)), kk.worldOffset && (Ck.worldOffset = Qk.q.FromArray(kk.worldOffset)), kk.preventAutoStart && (Ck.preventAutoStart = kk.preventAutoStart), kk.metadata && (Ck.metadata = kk.metadata), rk || Ck.preventAutoStart || Ck.start(), Ck
      }
      serialize() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = {};
        if (hR._Serialize(Rk, this, kk), Rk.textureMask = this.textureMask.Ojk(), Rk.customShader = this.customShader, Rk.preventAutoStart = this.preventAutoStart, Rk.worldOffset = this.worldOffset.Ojk(), this.metadata && (Rk.metadata = this.metadata), this.subEmitters) {
          Rk.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const jk of this._subEmitters) {
            const rk = [];
            for (const Rk of jk) Rk.particleSystem.doNotSerialize || rk.push(Rk.serialize(kk));
            Rk.subEmitters.push(rk)
          }
        }
        if (this._attractors && this._attractors.length) {
          Rk.attractors = [];
          for (const kk of this._attractors) Rk.attractors.push(kk.serialize())
        }
        return Rk
      }
      static _Serialize(kk, Rk, jk) {
        if (kk.name = Rk.name, kk.id = Rk.id, kk.capacity = Rk.getCapacity(), kk.disposeOnStop = Rk.disposeOnStop, kk.manualEmitCount = Rk.manualEmitCount, Rk.emitter.position) {
          const jk = Rk.emitter;
          kk.emitterId = jk.id
        } else {
          const jk = Rk.emitter;
          kk.emitter = jk.Ojk()
        }
        if (Rk.particleEmitterType && (kk.particleEmitterType = Rk.particleEmitterType.serialize()), Rk.particleTexture)
          if (jk) kk.texture = Rk.particleTexture.serialize();
          else {
            const jk = Rk.particleTexture;
            kk.textureName = Rk.particleTexture.name, kk.invertY = !!jk._invertY;
            const rk = {};
            for (const kk of mR) rk[kk] = jk[kk];
            rk.samplingMode = jk.samplingMode, kk.textureSettings = rk
          } kk.isLocal = Rk.isLocal, vR.d.AppendSerializedAnimations(Rk, kk), kk.beginAnimationOnStart = Rk.beginAnimationOnStart, kk.beginAnimationFrom = Rk.beginAnimationFrom, kk.beginAnimationTo = Rk.beginAnimationTo, kk.beginAnimationLoop = Rk.beginAnimationLoop, kk.startDelay = Rk.startDelay, kk.renderingGroupId = Rk.renderingGroupId, kk.isBillboardBased = Rk.isBillboardBased, kk.billboardMode = Rk.billboardMode, kk.minAngularSpeed = Rk.minAngularSpeed, kk.maxAngularSpeed = Rk.maxAngularSpeed, kk.minSize = Rk.minSize, kk.maxSize = Rk.maxSize, kk.minScaleX = Rk.minScaleX, kk.maxScaleX = Rk.maxScaleX, kk.minScaleY = Rk.minScaleY, kk.maxScaleY = Rk.maxScaleY, kk.minEmitPower = Rk.minEmitPower, kk.maxEmitPower = Rk.maxEmitPower, kk.minLifeTime = Rk.minLifeTime, kk.maxLifeTime = Rk.maxLifeTime, kk.emitRate = Rk.emitRate, kk.gravity = Rk.gravity.Ojk(), kk.noiseStrength = Rk.noiseStrength.Ojk(), kk.color1 = Rk.color1.Ojk(), kk.color2 = Rk.color2.Ojk(), kk.colorDead = Rk.colorDead.Ojk(), kk.updateSpeed = Rk.updateSpeed, kk.targetStopDuration = Rk.targetStopDuration, kk.blendMode = Rk.blendMode, kk.preWarmCycles = Rk.preWarmCycles, kk.preWarmStepOffset = Rk.preWarmStepOffset, kk.minInitialRotation = Rk.minInitialRotation, kk.maxInitialRotation = Rk.maxInitialRotation, kk.startSpriteCellID = Rk.startSpriteCellID, kk.spriteCellLoop = Rk.spriteCellLoop, kk.endSpriteCellID = Rk.endSpriteCellID, kk.spriteCellChangeSpeed = Rk.spriteCellChangeSpeed, kk.spriteCellWidth = Rk.spriteCellWidth, kk.spriteCellHeight = Rk.spriteCellHeight, kk.spriteRandomStartCell = Rk.spriteRandomStartCell, kk.isAnimationSheetEnabled = Rk.isAnimationSheetEnabled, kk.useLogarithmicDepth = Rk.useLogarithmicDepth;
        const rk = Rk.getColorGradients();
        if (rk) {
          kk.colorGradients = [];
          for (const Rk of rk) {
            const jk = {
              gradient: Rk.gradient,
              color1: Rk.color1.Ojk()
            };
            Rk.color2 ? jk.color2 = Rk.color2.Ojk() : jk.color2 = Rk.color1.Ojk(), kk.colorGradients.push(jk)
          }
        }
        const Yk = Rk.getRampGradients();
        if (Yk) {
          kk.rampGradients = [];
          for (const Rk of Yk) {
            const jk = {
              gradient: Rk.gradient,
              color: Rk.color.Ojk()
            };
            kk.rampGradients.push(jk)
          }
          kk.useRampGradients = Rk.useRampGradients
        }
        const Qk = Rk.getColorRemapGradients();
        if (Qk) {
          kk.colorRemapGradients = [];
          for (const Rk of Qk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.colorRemapGradients.push(jk)
          }
        }
        const wk = Rk.getAlphaRemapGradients();
        if (wk) {
          kk.alphaRemapGradients = [];
          for (const Rk of wk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.alphaRemapGradients.push(jk)
          }
        }
        const Tk = Rk.getSizeGradients();
        if (Tk) {
          kk.sizeGradients = [];
          for (const Rk of Tk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.sizeGradients.push(jk)
          }
        }
        const ck = Rk.getAngularSpeedGradients();
        if (ck) {
          kk.angularSpeedGradients = [];
          for (const Rk of ck) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.angularSpeedGradients.push(jk)
          }
        }
        const yk = Rk.getVelocityGradients();
        if (yk) {
          kk.velocityGradients = [];
          for (const Rk of yk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.velocityGradients.push(jk)
          }
        }
        const Uk = Rk.getDragGradients();
        if (Uk) {
          kk.dragGradients = [];
          for (const Rk of Uk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.dragGradients.push(jk)
          }
        }
        const Ak = Rk.getEmitRateGradients();
        if (Ak) {
          kk.emitRateGradients = [];
          for (const Rk of Ak) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.emitRateGradients.push(jk)
          }
        }
        const Ck = Rk.getStartSizeGradients();
        if (Ck) {
          kk.startSizeGradients = [];
          for (const Rk of Ck) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.startSizeGradients.push(jk)
          }
        }
        const Ek = Rk.getLifeTimeGradients();
        if (Ek) {
          kk.lifeTimeGradients = [];
          for (const Rk of Ek) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.lifeTimeGradients.push(jk)
          }
        }
        const Gk = Rk.getLimitVelocityGradients();
        if (Gk) {
          kk.limitVelocityGradients = [];
          for (const Rk of Gk) {
            const jk = {
              gradient: Rk.gradient,
              factor1: Rk.factor1
            };
            void 0 !== Rk.factor2 ? jk.factor2 = Rk.factor2 : jk.factor2 = Rk.factor1, kk.limitVelocityGradients.push(jk)
          }
          kk.limitVelocityDamping = Rk.limitVelocityDamping
        }
        Rk.noiseTexture && (kk.noiseTexture = Rk.noiseTexture.serialize())
      }
      clone(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = {
          ...this._customWrappers
        };
        let Yk = null;
        const Qk = this._engine;
        if ((0, Nk.e)(Qk.createEffectForParticles) && null != this.customShader) {
          Yk = this.customShader;
          const kk = Yk.shaderOptions.defines.length > 0 ? Yk.shaderOptions.defines.join("\n") : "",
            Rk = Qk.createEffectForParticles(Yk.shaderPath.fragmentElement, Yk.shaderOptions.uniforms, Yk.shaderOptions.samplers, kk);
          rk[0] ? rk[0].effect = Rk : this.setCustomEffect(Rk, 0)
        }
        const wk = this.serialize(jk),
          Tk = !1 === jk && this.particleTexture ? this.particleTexture.clone() : null;
        Tk && (wk.textureName = void 0);
        const ck = hR.Parse(wk, this._scene || this._engine, this._rootUrl);
        return ck.name = kk, ck.customShader = Yk, ck._customWrappers = rk, Tk && (ck.particleTexture = Tk), void 0 === Rk && (Rk = this.emitter), this.noiseTexture && (ck.noiseTexture = this.noiseTexture.clone()), ck.emitter = Rk, this.preventAutoStart || ck.start(), ck
      }
    }
    hR.BILLBOARDMODE_Y = 2, hR.BILLBOARDMODE_ALL = 7, hR.BILLBOARDMODE_STRETCHED = 8, hR.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let gR = !1;
    gR || (gR = !0, JR._ParseParticleSystem = hR.Parse)
  },
  66146: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SkyMaterial: () => Ik,
      _MaxColorValueForRenderTarget: () => Bk
    });
    var rk = jk(43345),
      Yk = jk(43352),
      Qk = jk(43369),
      wk = jk(43688),
      Tk = jk(43603),
      ck = jk(43657),
      yk = jk(66112),
      Uk = jk(45633),
      Ak = jk(43413),
      Ck = jk(43336),
      Ek = jk(43679),
      Gk = jk(43661),
      Lk = jk(43646),
      Dk = jk(43639);
    class bk extends Tk.e {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Bk(kk) {
      switch (kk) {
        case yk.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case yk.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Ik = (() => {
      var kk;
      let Rk, Tk, yk, Ck, Ik, dk, lk, Sk, qk, nk, Kk, ak, pk, zk, Fk, Hk = ck.d,
        Zk = [],
        tk = [],
        Xk = [],
        xk = [],
        Jk = [],
        Nk = [],
        vk = [],
        fk = [],
        ik = [],
        Vk = [],
        sk = [],
        uk = [],
        Pk = [],
        mk = [],
        hk = [],
        gk = [],
        ek = [],
        Wk = [],
        Ok = [],
        Mk = [],
        kR = [],
        RR = [],
        jR = [],
        rR = [],
        YR = [],
        QR = [],
        wR = [],
        TR = [],
        cR = [],
        yR = [];
      return kk = class extends Hk {
        constructor(kk, Rk) {
          super(kk, Rk, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, rk.j)(this, Zk, 1), this.turbidity = ((0, rk.j)(this, tk), (0, rk.j)(this, Xk, 10)), this.rayleigh = ((0, rk.j)(this, xk), (0, rk.j)(this, Jk, 2)), this.mieCoefficient = ((0, rk.j)(this, Nk), (0, rk.j)(this, vk, .005)), this.mieDirectionalG = ((0, rk.j)(this, fk), (0, rk.j)(this, ik, .8)), this.distance = ((0, rk.j)(this, Vk), (0, rk.j)(this, sk, 500)), this.inclination = ((0, rk.j)(this, uk), (0, rk.j)(this, Pk, .49)), this.azimuth = ((0, rk.j)(this, mk), (0, rk.j)(this, hk, .25)), this.sunPosition = ((0, rk.j)(this, gk), (0, rk.j)(this, ek, new wk.j(0, 100, 0))), this.useSunPosition = ((0, rk.j)(this, Wk), (0, rk.j)(this, Ok, !1)), this.cameraOffset = ((0, rk.j)(this, Mk), (0, rk.j)(this, kR, wk.j.Zero())), this.up = ((0, rk.j)(this, RR), (0, rk.j)(this, jR, wk.j.Up())), this.dithering = ((0, rk.j)(this, rR), (0, rk.j)(this, YR, !1)), this.rawHdrOutput = ((0, rk.j)(this, QR), (0, rk.j)(this, wR, !1)), this.cloudiness = ((0, rk.j)(this, TR), (0, rk.j)(this, cR, 0)), this._cameraPosition = ((0, rk.j)(this, yR), wk.j.Zero()), this._skyOrientation = new wk.e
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
        isReadyForSubMesh(Rk, jk) {
          const rk = jk._drawWrapper;
          if (this.isFrozen && rk.effect && rk._wasPreviouslyReady) return !0;
          jk.materialDefines || (jk.materialDefines = new bk);
          const Yk = jk.materialDefines,
            Qk = this.e_();
          if (this._isReadyForSubMesh(jk)) return !0;
          if ((0, Dk.jb)(Rk, Qk, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Yk, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Dk.W)(Rk, Yk, !0, !1), Yk.IMAGEPROCESSINGPOSTPROCESS !== Qk.imageProcessingConfiguration.applyByPostProcess && Yk.markAsMiscDirty(), Yk.DITHER !== this.dithering && Yk.markAsMiscDirty(), Yk.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Yk.markAsMiscDirty(), Yk.isDirty) {
            Yk.markAsProcessed(), Qk.resetCachedMaterial();
            const Rk = new Gk.c;
            Yk.FOG && Rk.addFallback(1, "FOG"), Yk.IMAGEPROCESSINGPOSTPROCESS = Qk.imageProcessingConfiguration.applyByPostProcess, Yk.DITHER = this.dithering, Yk.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const rk = [Uk.f.PositionKind];
            Yk.VERTEXCOLOR && rk.push(Uk.f.ColorKind);
            const wk = "sky",
              Tk = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Lk.b)(Tk);
            const ck = Yk.toString();
            jk.setEffect(Qk.YB().createEffect(wk, {
              attributes: rk,
              uniformsNames: Tk,
              uniformBuffersNames: [],
              samplers: [],
              defines: ck,
              fallbacks: Rk,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: kk._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Qk.YB()), Yk, this._materialContext)
          }
          return !(!jk.effect || !jk.effect.isReady()) && (Yk._renderId = Qk.getRenderId(), rk._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(kk, Rk, jk) {
          const rk = this.e_(),
            Yk = jk.materialDefines;
          if (!Yk) return;
          const Qk = jk.effect;
          if (!Qk) return;
          this._activeEffect = Qk, this.bindOnlyWorldMatrix(kk), this._activeEffect.setMatrix("viewProjection", rk.getTransformMatrix()), this._mustRebind(rk, Qk, jk) && ((0, Lk.d)(Qk, this, rk), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Dk.t)(Yk, Qk, rk)), rk.fogEnabled && Rk.applyFog && rk.fogMode !== Ak.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", rk.getViewMatrix()), (0, Dk.l)(rk, Rk, this._activeEffect, this.rawHdrOutput);
          const Tk = rk.activeCamera;
          if (Tk) {
            const kk = Tk.getWorldMatrix();
            this._cameraPosition.x = kk.m[12], this._cameraPosition.y = kk.m[13], this._cameraPosition.z = kk.m[14], this._activeEffect.setVector3("cameraPosition", wk.g.jF[0].U_(this._cameraPosition).frk(rk.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const kk = rk.YB()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Bk(kk?.texture?.type))
          }
          if (!this.useSunPosition) {
            const kk = Math.PI * (this.inclination - .5),
              Rk = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Rk) * Math.cos(kk), this.sunPosition.y = this.distance * Math.sin(-kk), this.sunPosition.z = this.distance * Math.sin(Rk) * Math.cos(kk), wk.e.FromUnitVectorsToRef(wk.j.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Rk, this._activeEffect, jk)
        }
        getAnimatables() {
          return []
        }
        dispose(kk) {
          super.dispose(kk)
        }
        clone(Rk) {
          return Qk.d.Clone((() => new kk(Rk, this.e_())), this)
        }
        serialize() {
          const kk = super.serialize();
          return kk.customType = "BABYLON.SkyMaterial", kk
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Rk, jk, rk) {
          return Qk.d.Parse((() => new kk(Rk.name, jk)), Rk, jk, rk)
        }
      }, (() => {
        const jk = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hk[Symbol.metadata] ?? null) : void 0;
        Rk = [(0, Yk.L)()], Tk = [(0, Yk.L)()], yk = [(0, Yk.L)()], Ck = [(0, Yk.L)()], Ik = [(0, Yk.L)()], dk = [(0, Yk.L)()], lk = [(0, Yk.L)()], Sk = [(0, Yk.L)()], qk = [(0, Yk.J)()], nk = [(0, Yk.L)()], Kk = [(0, Yk.J)()], ak = [(0, Yk.J)()], pk = [(0, Yk.L)()], zk = [(0, Yk.L)()], Fk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: kk => "luminance" in kk,
            get: kk => kk.luminance,
            set: (kk, Rk) => {
              kk.luminance = Rk
            }
          },
          metadata: jk
        }, Zk, tk), (0, rk.i)(null, null, Tk, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: kk => "turbidity" in kk,
            get: kk => kk.turbidity,
            set: (kk, Rk) => {
              kk.turbidity = Rk
            }
          },
          metadata: jk
        }, Xk, xk), (0, rk.i)(null, null, yk, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: kk => "rayleigh" in kk,
            get: kk => kk.rayleigh,
            set: (kk, Rk) => {
              kk.rayleigh = Rk
            }
          },
          metadata: jk
        }, Jk, Nk), (0, rk.i)(null, null, Ck, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: kk => "mieCoefficient" in kk,
            get: kk => kk.mieCoefficient,
            set: (kk, Rk) => {
              kk.mieCoefficient = Rk
            }
          },
          metadata: jk
        }, vk, fk), (0, rk.i)(null, null, Ik, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: kk => "mieDirectionalG" in kk,
            get: kk => kk.mieDirectionalG,
            set: (kk, Rk) => {
              kk.mieDirectionalG = Rk
            }
          },
          metadata: jk
        }, ik, Vk), (0, rk.i)(null, null, dk, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: kk => "distance" in kk,
            get: kk => kk.distance,
            set: (kk, Rk) => {
              kk.distance = Rk
            }
          },
          metadata: jk
        }, sk, uk), (0, rk.i)(null, null, lk, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: kk => "inclination" in kk,
            get: kk => kk.inclination,
            set: (kk, Rk) => {
              kk.inclination = Rk
            }
          },
          metadata: jk
        }, Pk, mk), (0, rk.i)(null, null, Sk, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: kk => "azimuth" in kk,
            get: kk => kk.azimuth,
            set: (kk, Rk) => {
              kk.azimuth = Rk
            }
          },
          metadata: jk
        }, hk, gk), (0, rk.i)(null, null, qk, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: kk => "sunPosition" in kk,
            get: kk => kk.sunPosition,
            set: (kk, Rk) => {
              kk.sunPosition = Rk
            }
          },
          metadata: jk
        }, ek, Wk), (0, rk.i)(null, null, nk, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: kk => "useSunPosition" in kk,
            get: kk => kk.useSunPosition,
            set: (kk, Rk) => {
              kk.useSunPosition = Rk
            }
          },
          metadata: jk
        }, Ok, Mk), (0, rk.i)(null, null, Kk, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: kk => "cameraOffset" in kk,
            get: kk => kk.cameraOffset,
            set: (kk, Rk) => {
              kk.cameraOffset = Rk
            }
          },
          metadata: jk
        }, kR, RR), (0, rk.i)(null, null, ak, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: kk => "up" in kk,
            get: kk => kk.up,
            set: (kk, Rk) => {
              kk.up = Rk
            }
          },
          metadata: jk
        }, jR, rR), (0, rk.i)(null, null, pk, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: kk => "dithering" in kk,
            get: kk => kk.dithering,
            set: (kk, Rk) => {
              kk.dithering = Rk
            }
          },
          metadata: jk
        }, YR, QR), (0, rk.i)(null, null, zk, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: kk => "rawHdrOutput" in kk,
            get: kk => kk.rawHdrOutput,
            set: (kk, Rk) => {
              kk.rawHdrOutput = Rk
            }
          },
          metadata: jk
        }, wR, TR), (0, rk.i)(null, null, Fk, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: kk => "cloudiness" in kk,
            get: kk => kk.cloudiness,
            set: (kk, Rk) => {
              kk.cloudiness = Rk
            }
          },
          metadata: jk
        }, cR, yR), jk && Object.defineProperty(kk, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: jk
        })
      })(), kk._ShaderLoader = new Ek.b((() => [jk.e(396).then((() => jk(68680))), jk.e(391).then((() => jk(68686)))]), (() => [jk.e(406).then((() => jk(68690))), jk.e(401).then((() => jk(68695)))])), kk
    })();
    (0, Ck.d)("BABYLON.SkyMaterial", Ik)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);