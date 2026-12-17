export const id = 406;
export const ids = [406];
export const modules = {
  66340: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(43691),
      FU = eU(66347);
    class OU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = eU, this.UnU = [], this._maxBlockCapacity = jU || 64, this._selectionContent = new nU.c(1024), this._creationFunc = UU
      }
      update(UU, jU, eU) {
        FU.b._CreateBlocks(UU, jU, eU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      YeU(UU) {
        for (let jU = 0; jU < this.blocks.length; jU++) {
          this.blocks[jU].addEntry(UU)
        }
      }
      TnU(UU) {
        for (let jU = 0; jU < this.blocks.length; jU++) {
          this.blocks[jU].removeEntry(UU)
        }
      }
      select(UU, jU) {
        this._selectionContent.reset();
        for (let eU = 0; eU < this.blocks.length; eU++) {
          this.blocks[eU].select(UU, this._selectionContent, jU)
        }
        return jU ? this._selectionContent.concat(this.UnU) : this._selectionContent.concatWithNoDuplicate(this.UnU), this._selectionContent
      }
      intersects(UU, jU, eU) {
        this._selectionContent.reset();
        for (let nU = 0; nU < this.blocks.length; nU++) {
          this.blocks[nU].intersects(UU, jU, this._selectionContent, eU)
        }
        return eU ? this._selectionContent.concat(this.UnU) : this._selectionContent.concatWithNoDuplicate(this.UnU), this._selectionContent
      }
      intersectsRay(UU) {
        this._selectionContent.reset();
        for (let jU = 0; jU < this.blocks.length; jU++) {
          this.blocks[jU].intersectsRay(UU, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.UnU), this._selectionContent
      }
    }
    OU.CreationFuncForMeshes = (UU, jU) => {
      const eU = UU.e_();
      !UU.isBlocked && eU.boundingBox.intersectsMinMax(jU.LeU, jU.ReU) && jU.entries.push(UU)
    }, OU.CreationFuncForSubMeshes = (UU, jU) => {
      UU.e_().boundingBox.intersectsMinMax(jU.LeU, jU.ReU) && jU.entries.push(UU)
    }
  },
  66347: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(43547),
      FU = eU(43890);
    class OU {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.entries = [], this.jnU = new Array, this._capacity = eU, this._depth = nU, this._maxDepth = FU, this._creationFunc = OU, this._minPoint = UU, this._maxPoint = jU, this.jnU.push(UU.clone()), this.jnU.push(jU.clone()), this.jnU.push(UU.clone()), this.jnU[2].x = jU.x, this.jnU.push(UU.clone()), this.jnU[3].y = jU.y, this.jnU.push(UU.clone()), this.jnU[4].z = jU.z, this.jnU.push(jU.clone()), this.jnU[5].z = UU.z, this.jnU.push(jU.clone()), this.jnU[6].x = UU.x, this.jnU.push(jU.clone()), this.jnU[7].y = UU.y
      }
      get capacity() {
        return this._capacity
      }
      get LeU() {
        return this._minPoint
      }
      get ReU() {
        return this._maxPoint
      }
      addEntry(UU) {
        if (this.blocks)
          for (let jU = 0; jU < this.blocks.length; jU++) {
            this.blocks[jU].addEntry(UU)
          } else this._creationFunc(UU, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(UU) {
        if (this.blocks) {
          for (let jU = 0; jU < this.blocks.length; jU++) {
            this.blocks[jU].removeEntry(UU)
          }
          return
        }
        const jU = this.entries.indexOf(UU);
        jU > -1 && this.entries.splice(jU, 1)
      }
      addEntries(UU) {
        for (let jU = 0; jU < UU.length; jU++) {
          const eU = UU[jU];
          this.addEntry(eU)
        }
      }
      select(UU, jU, eU) {
        if (FU.d.IsInFrustum(this.jnU, UU)) {
          if (this.blocks) {
            for (let nU = 0; nU < this.blocks.length; nU++) {
              this.blocks[nU].select(UU, jU, eU)
            }
            return
          }
          eU ? jU.concat(this.entries) : jU.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(UU, jU, eU, nU) {
        if (FU.d.IntersectsSphere(this._minPoint, this._maxPoint, UU, jU)) {
          if (this.blocks) {
            for (let FU = 0; FU < this.blocks.length; FU++) {
              this.blocks[FU].intersects(UU, jU, eU, nU)
            }
            return
          }
          nU ? eU.concat(this.entries) : eU.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(UU, jU) {
        if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let eU = 0; eU < this.blocks.length; eU++) {
              this.blocks[eU].intersectsRay(UU, jU)
            }
            return
          }
          jU.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        OU._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(UU, jU, eU, FU, pU, KU, TU, wU) {
        TU.blocks = new Array;
        const qU = new nU.s((jU.x - UU.x) / 2, (jU.y - UU.y) / 2, (jU.z - UU.z) / 2);
        for (let nU = 0; nU < 2; nU++)
          for (let jU = 0; jU < 2; jU++)
            for (let uU = 0; uU < 2; uU++) {
              const AU = UU.add(qU.multiplyByFloats(nU, jU, uU)),
                lU = UU.add(qU.multiplyByFloats(nU + 1, jU + 1, uU + 1)),
                JU = new OU(AU, lU, FU, pU + 1, KU, wU);
              JU.addEntries(eU), TU.blocks.push(JU)
            }
      }
    }
  },
  66353: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU
    });
    var nU = eU(43666),
      FU = eU(43547),
      OU = eU(44017),
      pU = eU(66302),
      KU = eU(43760),
      TU = eU(43383),
      wU = eU(66340);
    class qU {
      constructor(UU) {
        this.name = KU.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new pU.B(FU.s.Zero(), new FU.s(1, 1, 1)), (UU = UU || TU.b.LastCreatedScene) && (this.OF = UU, this.OF.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.OF.getActiveSubMeshCandidates = UU => this.getActiveSubMeshCandidates(UU), this.OF.getCollidingSubMeshCandidates = (UU, jU) => this.getCollidingSubMeshCandidates(UU, jU), this.OF.getIntersectingSubMeshCandidates = (UU, jU) => this.getIntersectingSubMeshCandidates(UU, jU))
      }
      register() {
        this.OF.onMeshRemovedObservable.add((UU => {
          const jU = this.OF.selectionOctree;
          if (void 0 !== jU && null !== jU) {
            const eU = jU.UnU.indexOf(UU); - 1 !== eU && jU.UnU.splice(eU, 1)
          }
        })), this.OF.onMeshImportedObservable.add((UU => {
          const jU = this.OF.selectionOctree;
          void 0 !== jU && null !== jU && jU.YeU(UU)
        }))
      }
      getActiveMeshCandidates() {
        return this.OF.lnU?.select(this.OF.frustumPlanes) || this.OF._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(UU) {
        if (UU._submeshesOctree && UU.useOctreeForRenderingSelection) {
          return UU._submeshesOctree.select(this.OF.frustumPlanes)
        }
        return this.OF._getDefaultSubMeshCandidates(UU)
      }
      getIntersectingSubMeshCandidates(UU, jU) {
        if (UU._submeshesOctree && UU.useOctreeForPicking) {
          pU.B.TransformToRef(jU, UU.getWorldMatrix(), this._tempRay);
          return UU._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.OF._getDefaultSubMeshCandidates(UU)
      }
      getCollidingSubMeshCandidates(UU, jU) {
        if (UU._submeshesOctree && UU.useOctreeForCollisions) {
          const eU = jU._velocityWorldLength + Math.max(jU._radius.x, jU._radius.y, jU._radius.z);
          return UU._submeshesOctree.intersects(jU._basePointWorld, eU)
        }
        return this.OF._getDefaultSubMeshCandidates(UU)
      }
      rebuild() {}
      dispose() {}
    }
    let uU = !1;
    uU || (uU = !0, nU.f.prototype.createOrUpdateSelectionOctree = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        eU = this._getComponent(KU.b.NAME_OCTREE);
      eU || (eU = new qU(this), this.Py(eU)), this.lnU || (this.lnU = new wU.d(wU.d.CreationFuncForMeshes, UU, jU));
      const nU = this.getWorldExtends();
      return this.lnU.update(nU.min, nU.max, this.meshes), this.lnU
    }, Object.defineProperty(nU.f.prototype, "selectionOctree", {
      get: function() {
        return this.lnU
      },
      enumerable: !0,
      configurable: !0
    }), OU.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const eU = this.j_();
      let nU = eU._getComponent(KU.b.NAME_OCTREE);
      nU || (nU = new qU(eU), eU.Py(nU)), this._submeshesOctree || (this._submeshesOctree = new wU.d(wU.d.CreationFuncForSubMeshes, UU, jU)), this.computeWorldMatrix(!0);
      const FU = this.e_().boundingBox;
      return this._submeshesOctree.update(FU.minimumWorld, FU.maximumWorld, this.FX), this._submeshesOctree
    })
  },
  66302: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => uU,
      e: () => EU,
      f: () => WU,
      j: () => JU,
      k: () => lU,
      o: () => XU,
      s: () => NU,
      t: () => LU,
      v: () => cU,
      z: () => SU
    });
    var nU = eU(43551),
      FU = eU(43547),
      OU = eU(43560),
      pU = eU(43883),
      KU = eU(43721),
      TU = eU(43383),
      wU = eU(43777);
    const qU = {
      internalPickerForMesh: void 0
    };
    class uU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nU.d;
        this.origin = UU, this.direction = jU, this.length = eU, this.epsilon = FU
      }
      clone() {
        return new uU(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const nU = uU._TmpVector3[0].ceU(UU.x - eU, UU.y - eU, UU.z - eU),
          FU = uU._TmpVector3[1].ceU(jU.x + eU, jU.y + eU, jU.z + eU);
        let OU, pU, KU, TU, wU = 0,
          qU = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < nU.x || this.origin.x > FU.x) return !1
        } else if (OU = 1 / this.direction.x, pU = (nU.x - this.origin.x) * OU, KU = (FU.x - this.origin.x) * OU, KU === -1 / 0 && (KU = 1 / 0), pU > KU && (TU = pU, pU = KU, KU = TU), wU = Math.max(pU, wU), qU = Math.min(KU, qU), wU > qU) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < nU.y || this.origin.y > FU.y) return !1
        } else if (OU = 1 / this.direction.y, pU = (nU.y - this.origin.y) * OU, KU = (FU.y - this.origin.y) * OU, KU === -1 / 0 && (KU = 1 / 0), pU > KU && (TU = pU, pU = KU, KU = TU), wU = Math.max(pU, wU), qU = Math.min(KU, qU), wU > qU) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < nU.z || this.origin.z > FU.z) return !1
        } else if (OU = 1 / this.direction.z, pU = (nU.z - this.origin.z) * OU, KU = (FU.z - this.origin.z) * OU, KU === -1 / 0 && (KU = 1 / 0), pU > KU && (TU = pU, pU = KU, KU = TU), wU = Math.max(pU, wU), qU = Math.min(KU, qU), wU > qU) return !1;
        return !0
      }
      intersectsBox(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(UU.minimum, UU.maximum, jU)
      }
      intersectsSphere(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = UU.center.x - this.origin.x,
          nU = UU.center.y - this.origin.y,
          FU = UU.center.z - this.origin.z,
          OU = eU * eU + nU * nU + FU * FU,
          pU = UU.radius + jU,
          KU = pU * pU;
        if (OU <= KU) return !0;
        const TU = eU * this.direction.x + nU * this.direction.y + FU * this.direction.z;
        if (TU < 0) return !1;
        return OU - TU * TU <= KU
      }
      intersectsTriangle(UU, jU, eU) {
        const nU = uU._TmpVector3[0],
          OU = uU._TmpVector3[1],
          KU = uU._TmpVector3[2],
          TU = uU._TmpVector3[3],
          wU = uU._TmpVector3[4];
        jU.subtractToRef(UU, nU), eU.subtractToRef(UU, OU), FU.s.CrossToRef(this.direction, OU, KU);
        const qU = FU.s.Dot(nU, KU);
        if (0 === qU) return null;
        const AU = 1 / qU;
        this.origin.subtractToRef(UU, TU);
        const lU = FU.s.Dot(TU, KU) * AU;
        if (lU < -this.epsilon || lU > 1 + this.epsilon) return null;
        FU.s.CrossToRef(TU, nU, wU);
        const JU = FU.s.Dot(this.direction, wU) * AU;
        if (JU < -this.epsilon || lU + JU > 1 + this.epsilon) return null;
        const WU = FU.s.Dot(OU, wU) * AU;
        return WU > this.length || WU < 0 ? null : new pU.b(1 - lU - JU, lU, WU)
      }
      intersectsPlane(UU) {
        let jU;
        const eU = FU.s.Dot(UU.normal, this.direction);
        if (Math.abs(eU) < 9.99999997475243e-7) return null;
        {
          const nU = FU.s.Dot(UU.normal, this.origin);
          return jU = (-UU.d - nU) / eU, jU < 0 ? jU < -9.99999997475243e-7 ? null : 0 : jU
        }
      }
      intersectsAxis(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (UU) {
          case "y": {
            const UU = (this.origin.y - jU) / this.direction.y;
            return UU > 0 ? null : new FU.s(this.origin.x + this.direction.x * -UU, jU, this.origin.z + this.direction.z * -UU)
          }
          case "x": {
            const UU = (this.origin.x - jU) / this.direction.x;
            return UU > 0 ? null : new FU.s(jU, this.origin.y + this.direction.y * -UU, this.origin.z + this.direction.z * -UU)
          }
          case "z": {
            const UU = (this.origin.z - jU) / this.direction.z;
            return UU > 0 ? null : new FU.s(this.origin.x + this.direction.x * -UU, this.origin.y + this.direction.y * -UU, jU)
          }
          default:
            return null
        }
      }
      ZnU(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          OU = arguments.length > 4 ? arguments[4] : void 0,
          pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const KU = FU.n.Matrix[0];
        return UU.getWorldMatrix().invertToRef(KU), this._tmpRay ? uU.TransformToRef(this, KU, this._tmpRay) : this._tmpRay = uU.Transform(this, KU), UU.intersects(this._tmpRay, jU, eU, nU, OU, pU)
      }
      intersectsMeshes(UU, jU, eU) {
        eU ? eU.length = 0 : eU = [];
        for (let nU = 0; nU < UU.length; nU++) {
          const FU = this.ZnU(UU[nU], jU);
          FU.hit && eU.push(FU)
        }
        return eU.sort(this._comparePickingInfo), eU
      }
      _comparePickingInfo(UU, jU) {
        return UU.distance < jU.distance ? -1 : UU.distance > jU.distance ? 1 : 0
      }
      intersectionSegment(UU, jU, eU) {
        const nU = this.origin,
          OU = FU.n.mN[0],
          pU = FU.n.mN[1],
          KU = FU.n.mN[2],
          TU = FU.n.mN[3];
        jU.subtractToRef(UU, OU), this.direction.scaleToRef(uU._Rayl, KU), nU.addToRef(KU, pU), UU.subtractToRef(nU, TU);
        const wU = FU.s.Dot(OU, OU),
          qU = FU.s.Dot(OU, KU),
          AU = FU.s.Dot(KU, KU),
          lU = FU.s.Dot(OU, TU),
          JU = FU.s.Dot(KU, TU),
          WU = wU * AU - qU * qU;
        let aU, zU, fU = WU,
          tU = WU;
        WU < uU._Smallnum ? (aU = 0, fU = 1, zU = JU, tU = AU) : (aU = qU * JU - AU * lU, zU = wU * JU - qU * lU, aU < 0 ? (aU = 0, zU = JU, tU = AU) : aU > fU && (aU = fU, zU = JU + qU, tU = AU)), zU < 0 ? (zU = 0, -lU < 0 ? aU = 0 : -lU > wU ? aU = fU : (aU = -lU, fU = wU)) : zU > tU && (zU = tU, -lU + qU < 0 ? aU = 0 : -lU + qU > wU ? aU = fU : (aU = -lU + qU, fU = wU));
        const HU = Math.abs(aU) < uU._Smallnum ? 0 : aU / fU,
          DU = Math.abs(zU) < uU._Smallnum ? 0 : zU / tU,
          RU = FU.n.mN[4];
        KU.scaleToRef(DU, RU);
        const LU = FU.n.mN[5];
        OU.scaleToRef(HU, LU), LU.addInPlace(TU);
        const SU = FU.n.mN[6];
        LU.subtractToRef(RU, SU);
        return DU > 0 && DU <= this.length && SU.lengthSquared() < eU * eU ? LU.length() : -1
      }
      update(UU, jU, eU, nU, OU, pU, KU) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          uU._RayDistant || (uU._RayDistant = uU.Zero()), uU._RayDistant.unprojectRayToRef(UU, jU, eU, nU, FU.e.IdentityReadOnly, pU, KU);
          const TU = FU.n.Matrix[0];
          OU.invertToRef(TU), uU.TransformToRef(uU._RayDistant, TU, this)
        } else this.unprojectRayToRef(UU, jU, eU, nU, OU, pU, KU);
        return this
      }
      static Zero() {
        return new uU(FU.s.Zero(), FU.s.Zero())
      }
      static CreateNew(UU, jU, eU, nU, FU, OU, pU) {
        return uU.Zero().update(UU, jU, eU, nU, FU, OU, pU)
      }
      static CreateNewFromTo(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FU.e.IdentityReadOnly;
        const nU = new uU(new FU.s(0, 0, 0), new FU.s(0, 0, 0));
        return uU.CreateFromToToRef(UU, jU, nU, eU)
      }
      static CreateFromToToRef(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FU.e.IdentityReadOnly;
        eU.origin.Ix(UU);
        const OU = jU.subtractToRef(UU, eU.direction),
          pU = Math.sqrt(OU.x * OU.x + OU.y * OU.y + OU.z * OU.z);
        return eU.length = pU, eU.direction.normalize(), uU.TransformToRef(eU, nU, eU)
      }
      static Transform(UU, jU) {
        const eU = new uU(new FU.s(0, 0, 0), new FU.s(0, 0, 0));
        return uU.TransformToRef(UU, jU, eU), eU
      }
      static TransformToRef(UU, jU, eU) {
        FU.s.TransformCoordinatesToRef(UU.origin, jU, eU.origin), FU.s.TransformNormalToRef(UU.direction, jU, eU.direction), eU.length = UU.length, eU.epsilon = UU.epsilon;
        const nU = eU.direction,
          OU = nU.length();
        if (0 !== OU && 1 !== OU) {
          const UU = 1 / OU;
          nU.x *= UU, nU.y *= UU, nU.z *= UU, eU.length *= OU
        }
        return eU
      }
      unprojectRayToRef(UU, jU, eU, nU, OU, pU, KU) {
        const wU = FU.n.Matrix[0];
        OU.multiplyToRef(pU, wU), wU.multiplyToRef(KU, wU), wU.invert();
        const qU = TU.b.LastCreatedEngine,
          uU = FU.n.mN[0];
        uU.x = UU / eU * 2 - 1, uU.y = -(jU / nU * 2 - 1), uU.z = qU?.Kx ? 1 : qU?.isNDCHalfZRange ? 0 : -1;
        const AU = FU.n.mN[1].ceU(uU.x, uU.y, 1 - 1e-8),
          lU = FU.n.mN[2],
          JU = FU.n.mN[3];
        FU.s.TransformCoordinatesToRef(uU, wU, lU), FU.s.TransformCoordinatesToRef(AU, wU, JU), this.origin.Ix(lU), JU.subtractToRef(lU, this.direction), this.direction.normalize()
      }
    }

    function AU(UU, jU, eU, nU, FU) {
      let OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const pU = uU.Zero();
      return lU(UU, jU, eU, nU, pU, FU, OU), pU
    }

    function lU(UU, jU, eU, nU, OU, pU) {
      let KU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        TU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const wU = UU.ZH();
      if (!pU && !(pU = UU.activeCamera) && !(pU = UU.cameraToUseForPointers)) return UU;
      const qU = pU.viewport,
        uU = wU.getRenderHeight(),
        {
          x: AU,
          y: lU,
          width: JU,
          height: WU
        } = qU.toGlobal(wU.getRenderWidth(), uU),
        aU = 1 / wU.getHardwareScalingLevel();
      return jU = jU * aU - AU, eU = eU * aU - (uU - lU - WU), OU.update(jU, eU, JU, WU, nU || FU.e.IdentityReadOnly, KU ? FU.e.IdentityReadOnly : pU.getViewMatrix(), pU.getProjectionMatrix(), TU), UU
    }

    function JU(UU, jU, eU, nU) {
      const FU = uU.Zero();
      return WU(UU, jU, eU, FU, nU), FU
    }

    function WU(UU, jU, eU, nU, OU) {
      if (!KU.c) return UU;
      const pU = UU.ZH();
      if (!OU && !(OU = UU.activeCamera) && !(OU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
      const TU = OU.viewport,
        wU = pU.getRenderHeight(),
        {
          x: qU,
          y: uU,
          width: AU,
          height: lU
        } = TU.toGlobal(pU.getRenderWidth(), wU),
        JU = FU.e.Identity(),
        WU = 1 / pU.getHardwareScalingLevel();
      return jU = jU * WU - qU, eU = eU * WU - (wU - uU - lU), nU.update(jU, eU, AU, lU, JU, JU, OU.getProjectionMatrix()), UU
    }

    function aU(UU, jU, eU, nU, FU, OU, pU, KU) {
      return zU(UU, eU, nU, jU(nU, eU.enableDistantPicking), FU, OU, pU, KU)
    }

    function zU(UU, jU, eU, nU, FU, OU, pU, KU) {
      const TU = jU.intersects(nU, FU, pU, OU, eU, KU);
      return TU && TU.hit ? !FU && null != UU && TU.distance >= UU.distance ? null : TU : null
    }

    function fU(UU, jU) {
      return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? jU.intersectionThreshold : 0
    }

    function tU(UU) {
      const jU = UU.getClassName();
      if ("GreasedLineMesh" === jU) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const eU = UU.rawBoundingInfo;
      return {
        rawBoundingInfo: eU,
        intersectionThreshold: eU ? fU(jU, UU) : 0
      }
    }

    function HU(UU, jU, eU, nU, FU) {
      const OU = UU(eU, jU.enableDistantPicking);
      return OU.intersectsSphere(nU.anU, FU) && OU.intersectsBox(nU.boundingBox, FU) ? OU : null
    }

    function DU(UU, jU, eU, nU, OU, pU) {
      let TU = null;
      const wU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
        uU = UU.cameraToUseForPointers || UU.activeCamera,
        AU = qU.internalPickerForMesh || aU,
        lU = AU === aU;
      for (let KU = 0; KU < UU.meshes.length; KU++) {
        const qU = UU.meshes[KU];
        if (eU) {
          if (!eU(qU, -1)) continue
        } else if (!qU.isEnabled() || !qU.isVisible || !qU.xG) continue;
        const JU = wU && qU.isWorldMatrixCameraDependent(),
          WU = qU.computeWorldMatrix(JU, uU);
        if (qU.hasThinInstances && qU.OFU) {
          const UU = AU(TU, jU, qU, WU, !0, !0, pU);
          if (UU) {
            if (OU) return UU;
            const {
              rawBoundingInfo: KU,
              intersectionThreshold: wU
            } = tU(qU), uU = qU._thinInstanceDataStorage.matrixData;
            if (uU) {
              const UU = FU.n.Matrix[0],
                JU = FU.n.Matrix[1],
                aU = Math.min(qU.KFU, uU.length >> 4);
              for (let fU = 0; fU < aU; fU++) {
                if (eU && !eU(qU, fU)) continue;
                FU.e.FromArrayToRef(uU, fU << 4, UU), UU.multiplyToRef(WU, JU);
                const aU = lU && KU ? HU(jU, qU, JU, KU, wU) : null;
                if (lU && KU && !aU) continue;
                const tU = lU && aU ? zU(TU, qU, JU, aU, nU, OU, pU, !0) : AU(TU, jU, qU, JU, nU, OU, pU, !0);
                if (tU && (TU = tU, TU.thinInstanceIndex = fU, nU)) return TU
              }
            }
          }
        } else {
          const UU = AU(TU, jU, qU, WU, nU, OU, pU);
          if (UU && (TU = UU, nU)) return TU
        }
      }
      return TU || new KU.c
    }

    function RU(UU, jU, eU, nU) {
      if (!KU.c) return null;
      const OU = [],
        pU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
        TU = UU.cameraToUseForPointers || UU.activeCamera,
        wU = qU.internalPickerForMesh || aU,
        uU = wU === aU;
      for (let KU = 0; KU < UU.meshes.length; KU++) {
        const qU = UU.meshes[KU];
        if (eU) {
          if (!eU(qU, -1)) continue
        } else if (!qU.isEnabled() || !qU.isVisible || !qU.xG) continue;
        const AU = pU && qU.isWorldMatrixCameraDependent(),
          lU = qU.computeWorldMatrix(AU, TU);
        if (qU.hasThinInstances && qU.OFU) {
          if (wU(null, jU, qU, lU, !0, !0, nU)) {
            const {
              rawBoundingInfo: UU,
              intersectionThreshold: pU
            } = tU(qU), KU = qU._thinInstanceDataStorage.matrixData;
            if (KU) {
              const TU = FU.n.Matrix[0],
                AU = FU.n.Matrix[1],
                JU = Math.min(qU.KFU, KU.length >> 4);
              for (let WU = 0; WU < JU; WU++) {
                if (eU && !eU(qU, WU)) continue;
                FU.e.FromArrayToRef(KU, WU << 4, TU), TU.multiplyToRef(lU, AU);
                const JU = uU && UU ? HU(jU, qU, AU, UU, pU) : null;
                if (uU && UU && !JU) continue;
                const aU = uU && JU ? zU(null, qU, AU, JU, !1, !1, nU, !0) : wU(null, jU, qU, AU, !1, !1, nU, !0);
                aU && (aU.thinInstanceIndex = WU, OU.push(aU))
              }
            }
          }
        } else {
          const UU = wU(null, jU, qU, lU, !1, !1, nU);
          UU && OU.push(UU)
        }
      }
      return OU
    }

    function LU(UU, jU, eU, nU, OU, pU) {
      if (!KU.c) return null;
      const TU = DU(UU, (nU => (UU._tempPickingRay || (UU._tempPickingRay = uU.Zero()), lU(UU, jU, eU, nU, UU._tempPickingRay, pU || null), UU._tempPickingRay)), nU, OU, !0);
      return TU && (TU.ray = AU(UU, jU, eU, FU.e.Identity(), pU || null)), TU
    }

    function SU(UU, jU, eU, nU, OU, pU, KU) {
      const TU = DU(UU, ((nU, FU) => (UU._tempPickingRay || (UU._tempPickingRay = uU.Zero()), lU(UU, jU, eU, nU, UU._tempPickingRay, pU || null, !1, FU), UU._tempPickingRay)), nU, OU, !1, KU);
      return TU && (TU.ray = AU(UU, jU, eU, FU.e.Identity(), pU || null)), TU
    }

    function cU(UU, jU, eU, nU, OU) {
      const pU = DU(UU, (eU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = FU.e.Identity()), eU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = uU.Zero()), uU.TransformToRef(jU, UU._pickWithRayInverseMatrix, UU._cachedRayForTransform), UU._cachedRayForTransform)), eU, nU, !1, OU);
      return pU && (pU.ray = jU), pU
    }

    function NU(UU, jU, eU, nU, FU, OU) {
      return RU(UU, (nU => AU(UU, jU, eU, nU, FU || null)), nU, OU)
    }

    function XU(UU, jU, eU, nU) {
      return RU(UU, (eU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = FU.e.Identity()), eU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = uU.Zero()), uU.TransformToRef(jU, UU._pickWithRayInverseMatrix, UU._cachedRayForTransform), UU._cachedRayForTransform)), eU, nU)
    }

    function oU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        nU = arguments.length > 3 ? arguments[3] : void 0,
        OU = arguments.length > 4 ? arguments[4] : void 0;
      nU || (nU = UU.getWorldMatrix()), jU.length = eU, OU ? jU.origin.Ix(OU) : jU.origin.Ix(UU.position);
      const pU = FU.n.mN[2];
      pU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
      const KU = FU.n.mN[3];
      return FU.s.TransformNormalToRef(pU, nU, KU), FU.s.NormalizeToRef(KU, jU.direction), jU
    }

    function EU(UU, jU) {
      jU && (jU.prototype.getForwardRay = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          jU = arguments.length > 1 ? arguments[1] : void 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        return oU(this, new uU(FU.s.Zero(), FU.s.Zero(), UU), UU, jU, eU)
      }, jU.prototype.getForwardRayToRef = function(UU) {
        return oU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), UU && (wU.d._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, jU, eU, nU) {
        return AU(this, UU, jU, eU, nU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    uU._TmpVector3 = (0, OU.b)(6, FU.s.Zero), uU._RayDistant = uU.Zero(), uU._Smallnum = 1e-8, uU._Rayl = 1e9
  },
  66294: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU.B
    });
    var nU = eU(43666),
      FU = eU(43805),
      OU = eU(66302);
    let pU = !1;
    pU || (pU = !0, (0, OU.e)(nU.f, FU.c), nU.f.prototype.createPickingRayToRef = function(UU, jU, eU, nU, FU) {
      let pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        KU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, OU.k)(this, UU, jU, eU, nU, FU, pU, KU)
    }, nU.f.prototype.createPickingRayInCameraSpace = function(UU, jU, eU) {
      return (0, OU.j)(this, UU, jU, eU)
    }, nU.f.prototype.createPickingRayInCameraSpaceToRef = function(UU, jU, eU, nU) {
      return (0, OU.f)(this, UU, jU, eU, nU)
    }, nU.f.prototype.pickWithBoundingInfo = function(UU, jU, eU, nU, FU) {
      return (0, OU.t)(this, UU, jU, eU, nU, FU)
    }, nU.f.prototype.Jl = function(UU, jU, eU, nU, FU, pU) {
      let KU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, OU.z)(this, UU, jU, eU, nU, FU, pU, KU)
    }, nU.f.prototype.pickWithRay = function(UU, jU, eU, nU) {
      return (0, OU.v)(this, UU, jU, eU, nU)
    }, nU.f.prototype.multiPick = function(UU, jU, eU, nU, FU) {
      return (0, OU.s)(this, UU, jU, eU, nU, FU)
    }, nU.f.prototype.multiPickWithRay = function(UU, jU, eU) {
      return (0, OU.o)(this, UU, jU, eU)
    })
  },
  66333: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    class nU {}
    nU.AUTOSAMPLERSUFFIX = "Sampler", nU.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", nU.ALPHA_DISABLE = 0, nU.ALPHA_ADD = 1, nU.ALPHA_COMBINE = 2, nU.ALPHA_SUBTRACT = 3, nU.ALPHA_MULTIPLY = 4, nU.ALPHA_MAXIMIZED = 5, nU.ALPHA_ONEONE = 6, nU.ALPHA_PREMULTIPLIED = 7, nU.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, nU.ALPHA_INTERPOLATE = 9, nU.ALPHA_SCREENMODE = 10, nU.ALPHA_ONEONE_ONEONE = 11, nU.ALPHA_ALPHATOCOLOR = 12, nU.ALPHA_REVERSEONEMINUS = 13, nU.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, nU.ALPHA_ONEONE_ONEZERO = 15, nU.ALPHA_EXCLUSION = 16, nU.ALPHA_LAYER_ACCUMULATE = 17, nU.ALPHA_MIN = 18, nU.ALPHA_MAX = 19, nU.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, nU.ALPHA_REPLACE_COLOR = 21, nU.ALPHA_EQUATION_ADD = 0, nU.ALPHA_EQUATION_SUBSTRACT = 1, nU.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, nU.ALPHA_EQUATION_MAX = 3, nU.ALPHA_EQUATION_MIN = 4, nU.ALPHA_EQUATION_DARKEN = 5, nU.DELAYLOADSTATE_NONE = 0, nU.DELAYLOADSTATE_LOADED = 1, nU.DELAYLOADSTATE_LOADING = 2, nU.DELAYLOADSTATE_NOTLOADED = 4, nU.NEVER = 512, nU.ALWAYS = 519, nU.LESS = 513, nU.EQUAL = 514, nU.LEQUAL = 515, nU.GREATER = 516, nU.GEQUAL = 518, nU.NOTEQUAL = 517, nU.KEEP = 7680, nU.ZERO = 0, nU.REPLACE = 7681, nU.INCR = 7682, nU.DECR = 7683, nU.INVERT = 5386, nU.INCR_WRAP = 34055, nU.DECR_WRAP = 34056, nU.TEXTURE_CLAMP_ADDRESSMODE = 0, nU.TEXTURE_WRAP_ADDRESSMODE = 1, nU.TEXTURE_MIRROR_ADDRESSMODE = 2, nU.TEXTURE_REPETITION_NONE = 0, nU.TEXTURE_REPETITION_NOISE_BLEND = 1, nU.TEXTURE_REPETITION_HEX_TILING = 2, nU.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, nU.TEXTURE_REPETITION_VORONOI_BOMBING = 4, nU.TEXTURE_CREATIONFLAG_STORAGE = 1, nU.TEXTUREFORMAT_ALPHA = 0, nU.TEXTUREFORMAT_LUMINANCE = 1, nU.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, nU.TEXTUREFORMAT_RGB = 4, nU.TEXTUREFORMAT_RGBA = 5, nU.TEXTUREFORMAT_RED = 6, nU.TEXTUREFORMAT_R = 6, nU.TEXTUREFORMAT_R16_UNORM = 33322, nU.TEXTUREFORMAT_RG16_UNORM = 33324, nU.TEXTUREFORMAT_RGB16_UNORM = 32852, nU.TEXTUREFORMAT_RGBA16_UNORM = 32859, nU.TEXTUREFORMAT_R16_SNORM = 36760, nU.TEXTUREFORMAT_RG16_SNORM = 36761, nU.TEXTUREFORMAT_RGB16_SNORM = 36762, nU.TEXTUREFORMAT_RGBA16_SNORM = 36763, nU.TEXTUREFORMAT_RG = 7, nU.TEXTUREFORMAT_RED_INTEGER = 8, nU.TEXTUREFORMAT_R_INTEGER = 8, nU.TEXTUREFORMAT_RG_INTEGER = 9, nU.TEXTUREFORMAT_RGB_INTEGER = 10, nU.TEXTUREFORMAT_RGBA_INTEGER = 11, nU.TEXTUREFORMAT_BGRA = 12, nU.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, nU.TEXTUREFORMAT_DEPTH32_FLOAT = 14, nU.TEXTUREFORMAT_DEPTH16 = 15, nU.TEXTUREFORMAT_DEPTH24 = 16, nU.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, nU.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, nU.TEXTUREFORMAT_STENCIL8 = 19, nU.TEXTUREFORMAT_UNDEFINED = 4294967295, nU.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, nU.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, nU.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, nU.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, nU.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, nU.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, nU.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, nU.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, nU.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, nU.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, nU.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, nU.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, nU.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, nU.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, nU.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, nU.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, nU.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, nU.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, nU.TEXTURETYPE_UNSIGNED_BYTE = 0, nU.TEXTURETYPE_UNSIGNED_INT = 0, nU.TEXTURETYPE_FLOAT = 1, nU.TEXTURETYPE_HALF_FLOAT = 2, nU.TEXTURETYPE_BYTE = 3, nU.TEXTURETYPE_SHORT = 4, nU.TEXTURETYPE_UNSIGNED_SHORT = 5, nU.TEXTURETYPE_INT = 6, nU.TEXTURETYPE_UNSIGNED_INTEGER = 7, nU.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, nU.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, nU.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, nU.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, nU.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, nU.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, nU.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, nU.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, nU.TEXTURETYPE_UNDEFINED = 16, nU.TEXTURE_2D = 3553, nU.TEXTURE_2D_ARRAY = 35866, nU.TEXTURE_CUBE_MAP = 34067, nU.TEXTURE_CUBE_MAP_ARRAY = 3735928559, nU.TEXTURE_3D = 32879, nU.TEXTURE_NEAREST_SAMPLINGMODE = 1, nU.TEXTURE_NEAREST_NEAREST = 1, nU.TEXTURE_BILINEAR_SAMPLINGMODE = 2, nU.TEXTURE_LINEAR_LINEAR = 2, nU.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, nU.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, nU.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, nU.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, nU.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, nU.TEXTURE_NEAREST_LINEAR = 7, nU.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, nU.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, nU.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, nU.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, nU.TEXTURE_LINEAR_NEAREST = 12, nU.TEXTURE_EXPLICIT_MODE = 0, nU.TEXTURE_SPHERICAL_MODE = 1, nU.TEXTURE_PLANAR_MODE = 2, nU.TEXTURE_CUBIC_MODE = 3, nU.TEXTURE_PROJECTION_MODE = 4, nU.TEXTURE_SKYBOX_MODE = 5, nU.TEXTURE_INVCUBIC_MODE = 6, nU.TEXTURE_EQUIRECTANGULAR_MODE = 7, nU.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, nU.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, nU.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, nU.TEXTURE_FILTERING_QUALITY_HIGH = 64, nU.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, nU.TEXTURE_FILTERING_QUALITY_LOW = 8, nU.SCALEMODE_FLOOR = 1, nU.SCALEMODE_NEAREST = 2, nU.SCALEMODE_CEILING = 3, nU.MATERIAL_TextureDirtyFlag = 1, nU.MATERIAL_LightDirtyFlag = 2, nU.MATERIAL_FresnelDirtyFlag = 4, nU.MATERIAL_AttributesDirtyFlag = 8, nU.MATERIAL_MiscDirtyFlag = 16, nU.MATERIAL_PrePassDirtyFlag = 32, nU.MATERIAL_ImageProcessingDirtyFlag = 64, nU.MATERIAL_AllDirtyFlag = 127, nU.MATERIAL_TriangleFillMode = 0, nU.MATERIAL_WireFrameFillMode = 1, nU.MATERIAL_PointFillMode = 2, nU.MATERIAL_PointListDrawMode = 3, nU.MATERIAL_LineListDrawMode = 4, nU.MATERIAL_LineLoopDrawMode = 5, nU.MATERIAL_LineStripDrawMode = 6, nU.MATERIAL_TriangleStripDrawMode = 7, nU.MATERIAL_TriangleFanDrawMode = 8, nU.MATERIAL_ClockWiseSideOrientation = 0, nU.MATERIAL_CounterClockWiseSideOrientation = 1, nU.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, nU.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, nU.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, nU.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, nU.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, nU.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, nU.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, nU.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, nU.ACTION_NothingTrigger = 0, nU.ACTION_OnPickTrigger = 1, nU.ACTION_OnLeftPickTrigger = 2, nU.ACTION_OnRightPickTrigger = 3, nU.ACTION_OnCenterPickTrigger = 4, nU.ACTION_OnPickDownTrigger = 5, nU.ACTION_OnDoublePickTrigger = 6, nU.ACTION_OnPickUpTrigger = 7, nU.ACTION_OnPickOutTrigger = 16, nU.ACTION_OnLongPressTrigger = 8, nU.ACTION_OnPointerOverTrigger = 9, nU.ACTION_OnPointerOutTrigger = 10, nU.ACTION_OnEveryFrameTrigger = 11, nU.ACTION_OnIntersectionEnterTrigger = 12, nU.ACTION_OnIntersectionExitTrigger = 13, nU.ACTION_OnKeyDownTrigger = 14, nU.ACTION_OnKeyUpTrigger = 15, nU.PARTICLES_BILLBOARDMODE_Y = 2, nU.PARTICLES_BILLBOARDMODE_ALL = 7, nU.PARTICLES_BILLBOARDMODE_STRETCHED = 8, nU.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, nU.MESHES_CULLINGSTRATEGY_STANDARD = 0, nU.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, nU.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, nU.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, nU.SCENELOADER_NO_LOGGING = 0, nU.SCENELOADER_MINIMAL_LOGGING = 1, nU.SCENELOADER_SUMMARY_LOGGING = 2, nU.SCENELOADER_DETAILED_LOGGING = 3, nU.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, nU.PREPASS_POSITION_TEXTURE_TYPE = 1, nU.PREPASS_VELOCITY_TEXTURE_TYPE = 2, nU.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, nU.PREPASS_COLOR_TEXTURE_TYPE = 4, nU.PREPASS_DEPTH_TEXTURE_TYPE = 5, nU.PREPASS_NORMAL_TEXTURE_TYPE = 6, nU.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, nU.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, nU.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, nU.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, nU.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, nU.PREPASS_ALBEDO_TEXTURE_TYPE = 12, nU.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, nU.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, nU.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, nU.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, nU.BUFFER_CREATIONFLAG_READ = 1, nU.BUFFER_CREATIONFLAG_WRITE = 2, nU.BUFFER_CREATIONFLAG_READWRITE = 3, nU.BUFFER_CREATIONFLAG_UNIFORM = 4, nU.BUFFER_CREATIONFLAG_VERTEX = 8, nU.BUFFER_CREATIONFLAG_INDEX = 16, nU.BUFFER_CREATIONFLAG_STORAGE = 32, nU.BUFFER_CREATIONFLAG_INDIRECT = 64, nU.RENDERPASS_MAIN = 0, nU.INPUT_ALT_KEY = 18, nU.INPUT_CTRL_KEY = 17, nU.INPUT_META_KEY1 = 91, nU.INPUT_META_KEY2 = 92, nU.INPUT_META_KEY3 = 93, nU.INPUT_SHIFT_KEY = 16, nU.SNAPSHOTRENDERING_STANDARD = 0, nU.SNAPSHOTRENDERING_FAST = 1, nU.PERSPECTIVE_CAMERA = 0, nU.ORTHOGRAPHIC_CAMERA = 1, nU.FOVMODE_VERTICAL_FIXED = 0, nU.FOVMODE_HORIZONTAL_FIXED = 1, nU.RIG_MODE_NONE = 0, nU.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, nU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, nU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, nU.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, nU.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, nU.RIG_MODE_VR = 20, nU.RIG_MODE_CUSTOM = 22, nU.MAX_SUPPORTED_UV_SETS = 6, nU.GL_ALPHA_EQUATION_ADD = 32774, nU.GL_ALPHA_EQUATION_MIN = 32775, nU.GL_ALPHA_EQUATION_MAX = 32776, nU.GL_ALPHA_EQUATION_SUBTRACT = 32778, nU.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, nU.GL_ALPHA_FUNCTION_SRC = 768, nU.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, nU.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, nU.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, nU.GL_ALPHA_FUNCTION_DST_ALPHA = 772, nU.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, nU.GL_ALPHA_FUNCTION_DST_COLOR = 774, nU.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, nU.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, nU.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, nU.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, nU.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, nU.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, nU.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, nU.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, nU.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, nU.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, nU.SnippetUrl = "https://snippet.babylonjs.com", nU.FOGMODE_NONE = 0, nU.FOGMODE_EXP = 1, nU.FOGMODE_EXP2 = 2, nU.FOGMODE_LINEAR = 3, nU.BYTE = 5120, nU.UNSIGNED_BYTE = 5121, nU.SHORT = 5122, nU.UNSIGNED_SHORT = 5123, nU.INT = 5124, nU.UNSIGNED_INT = 5125, nU.FLOAT = 5126, nU.HALF_FLOAT = 5131, nU.PositionKind = "position", nU.NormalKind = "normal", nU.TangentKind = "tangent", nU.UVKind = "uv", nU.UV2Kind = "uv2", nU.UV3Kind = "uv3", nU.UV4Kind = "uv4", nU.UV5Kind = "uv5", nU.UV6Kind = "uv6", nU.ColorKind = "color", nU.ColorInstanceKind = "instanceColor", nU.MatricesIndicesKind = "matricesIndices", nU.MatricesWeightsKind = "matricesWeights", nU.MatricesIndicesExtraKind = "matricesIndicesExtra", nU.MatricesWeightsExtraKind = "matricesWeightsExtra", nU.ANIMATIONTYPE_FLOAT = 0, nU.ANIMATIONTYPE_VECTOR3 = 1, nU.ANIMATIONTYPE_QUATERNION = 2, nU.ANIMATIONTYPE_MATRIX = 3, nU.ANIMATIONTYPE_COLOR3 = 4, nU.ANIMATIONTYPE_COLOR4 = 7, nU.ANIMATIONTYPE_VECTOR2 = 5, nU.ANIMATIONTYPE_SIZE = 6, nU.ShadowMinZ = 0, nU.ShadowMaxZ = 1e4, nU.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, nU.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66304: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU
    });
    var nU = eU(43581),
      FU = eU(43589),
      OU = eU(43547),
      pU = eU(43851),
      KU = eU(43817);
    let TU = (() => {
      var UU;
      let jU, eU, TU, wU, qU = pU.b,
        uU = [];
      return UU = class extends qU {
        constructor() {
          super(...arguments), this._position = (0, nU.l)(this, uU), this._needProjectionMatrixCompute = !0, this._viewMatrix = OU.e.Identity(), this._projectionMatrix = OU.e.Identity()
        }
        _setPosition(UU) {
          this._position = UU
        }
        get position() {
          return this._position
        }
        set position(UU) {
          this._setPosition(UU)
        }
        _setDirection(UU) {
          this._direction = UU
        }
        get direction() {
          return this._direction
        }
        set direction(UU) {
          this._setDirection(UU)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(UU) {
          this._shadowMinZ = UU, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(UU) {
          this._shadowMaxZ = UU, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = OU.s.Zero()), OU.s.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = OU.s.Zero()), OU.s.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(UU) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(UU) {
          return this.direction = OU.s.Normalize(UU.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const UU = OU.s.Cross(this.direction, KU.d.Y),
            jU = OU.s.Cross(UU, this.direction);
          return OU.s.RotationFromAxis(UU, jU, this.direction)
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
          super._initCache(), this._cache.position = OU.s.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(UU) {
          return !UU && this.isSynchronized() ? (this._currentRenderId = this.j_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Ix(this.position), this._worldMatrix || (this._worldMatrix = OU.e.Identity()), OU.e.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(UU) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : UU?.minZ || 0
        }
        getDepthMaxZ(UU) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : UU?.maxZ || 1e4
        }
        setShadowProjectionMatrix(UU, jU, eU) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(jU, eU, UU) : this._setDefaultShadowProjectionMatrix(UU, jU, eU), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(UU) {
          const jU = OU.n.mN[0];
          let eU = this.position;
          this.computeTransformedInformation() && (eU = this.transformedPosition), OU.s.NormalizeToRef(this.getShadowDirection(UU), jU), 1 === Math.abs(OU.s.Dot(jU, OU.s.Up())) && (jU.z = 1e-13);
          const nU = OU.n.mN[1];
          return eU.addToRef(jU, nU), OU.e.LookAtLHToRef(eU, nU, OU.s.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(UU, jU) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, UU ?? this._viewMatrix, jU ?? []), this._projectionMatrix
        }
      }, (() => {
        const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(qU[Symbol.metadata] ?? null) : void 0;
        jU = [(0, FU.I)()], eU = [(0, FU.I)()], TU = [(0, FU.L)()], wU = [(0, FU.L)()], (0, nU.i)(UU, null, jU, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: UU => "position" in UU,
            get: UU => UU.position
          },
          metadata: OU
        }, null, uU), (0, nU.i)(UU, null, eU, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: UU => "direction" in UU,
            get: UU => UU.direction
          },
          metadata: OU
        }, null, uU), (0, nU.i)(UU, null, TU, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "shadowMinZ" in UU,
            get: UU => UU.shadowMinZ
          },
          metadata: OU
        }, null, uU), (0, nU.i)(UU, null, wU, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: UU => "shadowMaxZ" in UU,
            get: UU => UU.shadowMaxZ
          },
          metadata: OU
        }, null, uU), OU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: OU
        })
      })(), UU
    })();
    var wU = eU(43807),
      qU = eU(43576);
    let uU = (() => {
        var UU;
        let jU, eU, KU, wU, qU, uU, AU, lU, JU = TU,
          WU = [],
          aU = [],
          zU = [],
          fU = [],
          tU = [],
          HU = [],
          DU = [],
          RU = [],
          LU = [],
          SU = [],
          cU = [],
          NU = [],
          XU = [];
        return UU = class extends JU {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(UU) {
            this._shadowFrustumSize = UU, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(UU) {
            this._shadowOrthoScale = UU, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(UU) {
            this._orthoLeft = UU
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(UU) {
            this._orthoRight = UU
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(UU) {
            this._orthoTop = UU
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(UU) {
            this._orthoBottom = UU
          }
          constructor(UU, jU, eU, FU) {
            super(UU, eU, FU), this._shadowFrustumSize = ((0, nU.l)(this, WU), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, nU.l)(this, aU, !0), this.autoCalcShadowZBounds = ((0, nU.l)(this, zU), (0, nU.l)(this, fU, !1)), this._orthoLeft = ((0, nU.l)(this, tU), (0, nU.l)(this, HU, Number.MAX_VALUE)), this._orthoRight = ((0, nU.l)(this, DU), (0, nU.l)(this, RU, Number.MIN_VALUE)), this._orthoTop = ((0, nU.l)(this, LU), (0, nU.l)(this, SU, Number.MIN_VALUE)), this._orthoBottom = ((0, nU.l)(this, cU), (0, nU.l)(this, NU, Number.MAX_VALUE)), (0, nU.l)(this, XU), this.position = jU.scale(-1), this.direction = jU
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return pU.b.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(UU, jU, eU) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(UU) : this._setDefaultAutoExtendShadowProjectionMatrix(UU, jU, eU)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(UU) {
            const jU = this.j_().activeCamera;
            OU.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : jU ? jU.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : jU ? jU.maxZ : 1e4, UU, this.j_().ZH().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(UU, jU, eU) {
            const nU = this.j_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const UU = OU.s.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let nU = Number.MAX_VALUE,
                FU = -Number.MAX_VALUE;
              for (let pU = 0; pU < eU.length; pU++) {
                const KU = eU[pU];
                if (!KU) continue;
                const TU = KU.e_().boundingBox;
                for (let eU = 0; eU < TU.vectorsWorld.length; eU++) OU.s.TransformCoordinatesToRef(TU.vectorsWorld[eU], jU, UU), UU.x < this._orthoLeft && (this._orthoLeft = UU.x), UU.y < this._orthoBottom && (this._orthoBottom = UU.y), UU.x > this._orthoRight && (this._orthoRight = UU.x), UU.y > this._orthoTop && (this._orthoTop = UU.y), this.autoCalcShadowZBounds && (UU.z < nU && (nU = UU.z), UU.z > FU && (FU = UU.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = nU, this._shadowMaxZ = FU)
            }
            const FU = this._orthoRight - this._orthoLeft,
              pU = this._orthoTop - this._orthoBottom,
              KU = void 0 !== this.shadowMinZ ? this.shadowMinZ : nU?.minZ || 0,
              TU = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : nU?.maxZ || 1e4,
              wU = this.j_().ZH().Kx;
            OU.e.OrthoOffCenterLHToRef(this._orthoLeft - FU * this.shadowOrthoScale, this._orthoRight + FU * this.shadowOrthoScale, this._orthoBottom - pU * this.shadowOrthoScale, this._orthoTop + pU * this.shadowOrthoScale, wU ? TU : KU, wU ? KU : TU, UU, this.j_().ZH().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(UU, jU) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, jU), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, jU), this)
          }
          transferToNodeMaterialEffect(UU, jU) {
            return this.computeTransformedInformation() ? (UU.setFloat3(jU, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (UU.setFloat3(jU, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(UU) {
            const jU = this._scene.ZH();
            return !jU.Kx && jU.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(UU) {
            const jU = this._scene.ZH();
            return jU.Kx && jU.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(UU, jU) {
            UU["DIRLIGHT" + jU] = !0
          }
        }, (() => {
          const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(JU[Symbol.metadata] ?? null) : void 0;
          jU = [(0, FU.L)()], eU = [(0, FU.L)()], KU = [(0, FU.L)()], wU = [(0, FU.L)()], qU = [(0, FU.L)("orthoLeft")], uU = [(0, FU.L)("orthoRight")], AU = [(0, FU.L)("orthoTop")], lU = [(0, FU.L)("orthoBottom")], (0, nU.i)(UU, null, jU, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: UU => "shadowFrustumSize" in UU,
              get: UU => UU.shadowFrustumSize
            },
            metadata: OU
          }, null, WU), (0, nU.i)(UU, null, eU, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "shadowOrthoScale" in UU,
              get: UU => UU.shadowOrthoScale
            },
            metadata: OU
          }, null, WU), (0, nU.i)(null, null, KU, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoUpdateExtends" in UU,
              get: UU => UU.autoUpdateExtends,
              set: (UU, jU) => {
                UU.autoUpdateExtends = jU
              }
            },
            metadata: OU
          }, aU, zU), (0, nU.i)(null, null, wU, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoCalcShadowZBounds" in UU,
              get: UU => UU.autoCalcShadowZBounds,
              set: (UU, jU) => {
                UU.autoCalcShadowZBounds = jU
              }
            },
            metadata: OU
          }, fU, tU), (0, nU.i)(null, null, qU, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoLeft" in UU,
              get: UU => UU._orthoLeft,
              set: (UU, jU) => {
                UU._orthoLeft = jU
              }
            },
            metadata: OU
          }, HU, DU), (0, nU.i)(null, null, uU, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoRight" in UU,
              get: UU => UU._orthoRight,
              set: (UU, jU) => {
                UU._orthoRight = jU
              }
            },
            metadata: OU
          }, RU, LU), (0, nU.i)(null, null, AU, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoTop" in UU,
              get: UU => UU._orthoTop,
              set: (UU, jU) => {
                UU._orthoTop = jU
              }
            },
            metadata: OU
          }, SU, cU), (0, nU.i)(null, null, lU, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoBottom" in UU,
              get: UU => UU._orthoBottom,
              set: (UU, jU) => {
                UU._orthoBottom = jU
              }
            },
            metadata: OU
          }, NU, XU), OU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: OU
          })
        })(), UU
      })(),
      AU = !1;
    AU || (AU = !0, wU.d.AddNodeConstructor("Light_Type_1", ((UU, jU) => () => new uU(UU, OU.s.Zero(), jU))), (0, qU.d)("BABYLON.DirectionalLight", uU))
  },
  66327: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(45966);
    class FU extends nU.e {
      constructor(UU, jU, eU, FU, OU) {
        let pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          KU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          TU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          wU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          qU = arguments.length > 9 ? arguments[9] : void 0,
          uU = arguments.length > 10 ? arguments[10] : void 0,
          AU = arguments.length > 11 ? arguments[11] : void 0,
          lU = arguments.length > 12 ? arguments[12] : void 0;
        super(null, OU, !pU, KU, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, qU), this.format = FU, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== wU || (TU = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== wU || (TU = 1), this._texture = this._engine.createRawTexture(UU, jU, eU, FU, pU, KU, TU, null, wU, qU ?? 0, uU ?? !1, lU), this.wrapU = nU.e.CLAMP_ADDRESSMODE, this.wrapV = nU.e.CLAMP_ADDRESSMODE, this._waitingForData = !!AU && !UU)
      }
      update(UU) {
        this.updateMipLevel(UU, 0)
      }
      updateMipLevel(UU, jU) {
        this._getEngine().updateRawTexture(this._texture, UU, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, jU), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const UU = new FU(null, this.getSize().width, this.getSize().height, this.format, this.j_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return UU._texture = this._texture, this._texture.incrementReferences(), UU
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 1, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 2, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 0, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 4, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 5, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(UU, jU, eU, nU) {
        return new FU(UU, jU, eU, 5, nU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(UU, jU, eU, OU) {
        let pU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          TU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : nU.e.TRILINEAR_SAMPLINGMODE;
        return new FU(UU, jU, eU, 6, OU, pU, KU, TU, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(UU, jU, eU, OU) {
        let pU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          KU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          TU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : nU.e.TRILINEAR_SAMPLINGMODE;
        return new FU(UU, jU, eU, 6, OU, pU, KU, TU, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66359: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e
    });
    var nU = eU(44017);
    (0, nU.h)()
  },
  66312: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU.b
    });
    var nU = eU(44027);
    (0, nU.c)()
  },
  66325: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => OU,
      h: () => pU,
      i: () => KU
    });
    var nU = eU(43614);
    class FU {
      constructor(UU, jU, eU) {
        this.gradient = UU, this.color1 = jU, this.color2 = eU
      }
      getColorToRef(UU) {
        this.color2 ? nU.g.LerpToRef(this.color1, this.color2, Math.random(), UU) : UU.Ix(this.color1)
      }
    }
    class OU {
      constructor(UU, jU) {
        this.gradient = UU, this.color = jU
      }
    }
    class pU {
      constructor(UU, jU, eU) {
        this.gradient = UU, this.factor1 = jU, this.factor2 = eU
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class KU {
      static GetCurrentGradient(UU, jU, eU) {
        if (jU[0].gradient > UU) return void eU(jU[0], jU[0], 1);
        for (let FU = 0; FU < jU.length - 1; FU++) {
          const nU = jU[FU],
            OU = jU[FU + 1];
          if (UU >= nU.gradient && UU <= OU.gradient) {
            return void eU(nU, OU, (UU - nU.gradient) / (OU.gradient - nU.gradient))
          }
        }
        const nU = jU.length - 1;
        eU(jU[nU], jU[nU], 1)
      }
    }
  },
  66331: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(43547),
      FU = eU(43562),
      OU = eU(43681);
    class pU {
      constructor() {
        this.direction1 = new nU.s(0, 1, 0), this.direction2 = new nU.s(0, 1, 0), this.minEmitBox = new nU.s(-.5, -.5, -.5), this.maxEmitBox = new nU.s(.5, .5, .5)
      }
      startDirectionFunction(UU, jU, eU, OU) {
        const pU = (0, FU.u)(this.direction1.x, this.direction2.x),
          KU = (0, FU.u)(this.direction1.y, this.direction2.y),
          TU = (0, FU.u)(this.direction1.z, this.direction2.z);
        if (OU) return jU.x = pU, jU.y = KU, void(jU.z = TU);
        nU.s.TransformNormalFromFloatsToRef(pU, KU, TU, UU, jU)
      }
      startPositionFunction(UU, jU, eU, OU) {
        const pU = (0, FU.u)(this.minEmitBox.x, this.maxEmitBox.x),
          KU = (0, FU.u)(this.minEmitBox.y, this.maxEmitBox.y),
          TU = (0, FU.u)(this.minEmitBox.z, this.maxEmitBox.z);
        if (OU) return jU.x = pU, jU.y = KU, void(jU.z = TU);
        nU.s.TransformCoordinatesFromFloatsToRef(pU, KU, TU, UU, jU)
      }
      clone() {
        const UU = new pU;
        return OU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2), UU.setVector3("minEmitBox", this.minEmitBox), UU.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(UU) {
        UU.addUniform("direction1", 3), UU.addUniform("direction2", 3), UU.addUniform("minEmitBox", 3), UU.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU.minEmitBox = this.minEmitBox.DeU(), UU.maxEmitBox = this.maxEmitBox.DeU(), UU
      }
      parse(UU) {
        nU.s.FromArrayToRef(UU.direction1, 0, this.direction1), nU.s.FromArrayToRef(UU.direction2, 0, this.direction2), nU.s.FromArrayToRef(UU.minEmitBox, 0, this.minEmitBox), nU.s.FromArrayToRef(UU.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66321: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => sj
    });
    var nU = eU(66325),
      FU = eU(43381),
      OU = eU(43547),
      pU = eU(43723),
      KU = eU(66327),
      TU = eU(43383),
      wU = eU(43862),
      qU = eU(43614),
      uU = eU(66331),
      AU = eU(43681),
      lU = eU(43562);
    class JU {
      constructor() {
        this.direction1 = new OU.s(0, 1, 0), this.direction2 = new OU.s(0, 1, 0)
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(this.direction1.x, this.direction2.x),
          pU = (0, lU.u)(this.direction1.y, this.direction2.y),
          KU = (0, lU.u)(this.direction1.z, this.direction2.z);
        nU ? jU.ceU(FU, pU, KU) : OU.s.TransformNormalFromFloatsToRef(FU, pU, KU, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        nU ? jU.ceU(0, 0, 0) : OU.s.TransformCoordinatesFromFloatsToRef(0, 0, 0, UU, jU)
      }
      clone() {
        const UU = new JU;
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU
      }
      parse(UU) {
        OU.s.FromArrayToRef(UU.direction1, 0, this.direction1), OU.s.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class WU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = UU, this.radiusRange = jU, this.directionRandomizer = eU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = eU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, lU.u)(0, this.directionRandomizer),
          KU = (0, lU.u)(0, this.directionRandomizer),
          TU = (0, lU.u)(0, this.directionRandomizer);
        FU.x += pU, FU.y += KU, FU.z += TU, FU.normalize(), nU ? jU.Ix(FU) : OU.s.TransformNormalFromFloatsToRef(FU.x, FU.y, FU.z, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        const FU = this.radius - (0, lU.u)(0, this.radius * this.radiusRange),
          pU = (0, lU.u)(0, 1),
          KU = (0, lU.u)(0, 2 * Math.PI),
          TU = Math.acos(2 * pU - 1),
          wU = FU * Math.cos(KU) * Math.sin(TU),
          qU = FU * Math.cos(TU),
          uU = FU * Math.sin(KU) * Math.sin(TU);
        nU ? jU.ceU(wU, Math.abs(qU), uU) : OU.s.TransformCoordinatesFromFloatsToRef(wU, Math.abs(qU), uU, UU, jU)
      }
      clone() {
        const UU = new WU(this.radius, this.directionRandomizer);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
      }
      parse(UU) {
        this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
      }
    }
    class aU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = UU, this.radiusRange = jU, this.directionRandomizer = eU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = eU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, lU.u)(0, this.directionRandomizer),
          KU = (0, lU.u)(0, this.directionRandomizer),
          TU = (0, lU.u)(0, this.directionRandomizer);
        FU.x += pU, FU.y += KU, FU.z += TU, FU.normalize(), nU ? jU.Ix(FU) : OU.s.TransformNormalFromFloatsToRef(FU.x, FU.y, FU.z, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        const FU = this.radius - (0, lU.u)(0, this.radius * this.radiusRange),
          pU = (0, lU.u)(0, 1),
          KU = (0, lU.u)(0, 2 * Math.PI),
          TU = Math.acos(2 * pU - 1),
          wU = FU * Math.cos(KU) * Math.sin(TU),
          qU = FU * Math.cos(TU),
          uU = FU * Math.sin(KU) * Math.sin(TU);
        nU ? jU.ceU(wU, qU, uU) : OU.s.TransformCoordinatesFromFloatsToRef(wU, qU, uU, UU, jU)
      }
      clone() {
        const UU = new aU(this.radius, this.directionRandomizer);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.radius = this.radius, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
      }
      parse(UU) {
        this.radius = UU.radius, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
      }
    }
    class zU extends aU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new OU.s(0, 1, 0),
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0);
        super(UU), this.direction1 = jU, this.direction2 = eU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(this.direction1.x, this.direction2.x),
          pU = (0, lU.u)(this.direction1.y, this.direction2.y),
          KU = (0, lU.u)(this.direction1.z, this.direction2.z);
        nU ? jU.ceU(FU, pU, KU) : OU.s.TransformNormalFromFloatsToRef(FU, pU, KU, UU, jU)
      }
      clone() {
        const UU = new zU(this.radius, this.direction1, this.direction2);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const UU = super.serialize();
        return UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU
      }
      parse(UU) {
        super.parse(UU), OU.s.FromArrayToRef(UU.direction1, 0, this.direction1), OU.s.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class fU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = UU, this.height = jU, this.radiusRange = eU, this.directionRandomizer = nU, this._tempVector = OU.s.Zero()
      }
      startDirectionFunction(UU, jU, eU, nU, FU) {
        eU.position.subtractToRef(UU.getTranslation(), this._tempVector), this._tempVector.normalize(), OU.s.TransformNormalToRef(this._tempVector, FU, this._tempVector);
        const pU = (0, lU.u)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let KU = Math.atan2(this._tempVector.x, this._tempVector.z);
        KU += (0, lU.u)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = pU, this._tempVector.x = Math.sin(KU), this._tempVector.z = Math.cos(KU), this._tempVector.normalize(), nU ? jU.Ix(this._tempVector) : OU.s.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(-this.height / 2, this.height / 2),
          pU = (0, lU.u)(0, 2 * Math.PI),
          KU = (0, lU.u)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          TU = Math.sqrt(KU) * this.radius,
          wU = TU * Math.cos(pU),
          qU = TU * Math.sin(pU);
        nU ? jU.ceU(wU, FU, qU) : OU.s.TransformCoordinatesFromFloatsToRef(wU, FU, qU, UU, jU)
      }
      clone() {
        const UU = new fU(this.radius, this.directionRandomizer);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.radius = this.radius, UU.height = this.height, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
      }
      parse(UU) {
        this.radius = UU.radius, this.height = UU.height, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
      }
    }
    class tU extends fU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0),
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new OU.s(0, 1, 0);
        super(UU, jU, eU), this.direction1 = nU, this.direction2 = FU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(this.direction1.x, this.direction2.x),
          pU = (0, lU.u)(this.direction1.y, this.direction2.y),
          KU = (0, lU.u)(this.direction1.z, this.direction2.z);
        nU ? jU.ceU(FU, pU, KU) : OU.s.TransformNormalFromFloatsToRef(FU, pU, KU, UU, jU)
      }
      clone() {
        const UU = new tU(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const UU = super.serialize();
        return UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU
      }
      parse(UU) {
        super.parse(UU), OU.s.FromArrayToRef(UU.direction1, 0, this.direction1), OU.s.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class HU {
      get radius() {
        return this._radius
      }
      set radius(UU) {
        this._radius = UU, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(UU) {
        this._angle = UU, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = eU, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = jU, this.radius = UU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = eU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, lU.u)(0, this.directionRandomizer),
          KU = (0, lU.u)(0, this.directionRandomizer),
          TU = (0, lU.u)(0, this.directionRandomizer);
        FU.x += pU, FU.y += KU, FU.z += TU, FU.normalize(), nU ? jU.Ix(FU) : OU.s.TransformNormalFromFloatsToRef(FU.x, FU.y, FU.z, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(0, 2 * Math.PI);
        let pU;
        this.emitFromSpawnPointOnly ? pU = 1e-4 : (pU = (0, lU.u)(0, this.heightRange), pU = 1 - pU * pU);
        let KU = this._radius - (0, lU.u)(0, this._radius * this.radiusRange);
        KU *= pU;
        const TU = KU * Math.sin(FU),
          wU = KU * Math.cos(FU),
          qU = pU * this._height;
        if (nU) return jU.x = TU, jU.y = qU, void(jU.z = wU);
        OU.s.TransformCoordinatesFromFloatsToRef(TU, qU, wU, UU, jU)
      }
      clone() {
        const UU = new HU(this._radius, this._angle, this.directionRandomizer);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat2("radius", this._radius, this.radiusRange), UU.setFloat("coneAngle", this._angle), UU.setFloat2("height", this._height, this.heightRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 2), UU.addUniform("coneAngle", 1), UU.addUniform("height", 2), UU.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let UU = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (UU += "\n#define CONEEMITTERSPAWNPOINT"), UU
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.radius = this._radius, UU.angle = this._angle, UU.directionRandomizer = this.directionRandomizer, UU.radiusRange = this.radiusRange, UU.heightRange = this.heightRange, UU.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, UU
      }
      parse(UU) {
        this.radius = UU.radius, this.angle = UU.angle, this.directionRandomizer = UU.directionRandomizer, this.radiusRange = void 0 !== UU.radiusRange ? UU.radiusRange : 1, this.heightRange = void 0 !== UU.heightRange ? UU.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== UU.emitFromSpawnPointOnly && UU.emitFromSpawnPointOnly
      }
    }
    class DU extends HU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0),
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0);
        super(UU, jU), this.direction1 = eU, this.direction2 = nU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = (0, lU.u)(this.direction1.x, this.direction2.x),
          pU = (0, lU.u)(this.direction1.y, this.direction2.y),
          KU = (0, lU.u)(this.direction1.z, this.direction2.z);
        nU ? jU.ceU(FU, pU, KU) : OU.s.TransformNormalFromFloatsToRef(FU, pU, KU, UU, jU)
      }
      clone() {
        const UU = new DU(this.radius, this.angle, this.direction1, this.direction2);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        super.applyToShader(UU), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        super.buildUniformLayout(UU), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const UU = super.serialize();
        return UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU
      }
      parse(UU) {
        super.parse(UU), OU.s.FromArrayToRef(UU.direction1, 0, this.direction1), OU.s.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class RU {
      get mesh() {
        return this._mesh
      }
      set mesh(UU) {
        this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.knU(), this._positions = UU.getVerticesData(pU.l.PositionKind), this._normals = UU.getVerticesData(pU.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = OU.s.Zero(), this._mesh = null, this.direction1 = new OU.s(0, 1, 0), this.direction2 = new OU.s(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
      }
      startDirectionFunction(UU, jU, eU, nU) {
        if (this.useMeshNormalsForDirection && this._normals) return void OU.s.TransformNormalToRef(this._storedNormal, UU, jU);
        const FU = (0, lU.u)(this.direction1.x, this.direction2.x),
          pU = (0, lU.u)(this.direction1.y, this.direction2.y),
          KU = (0, lU.u)(this.direction1.z, this.direction2.z);
        nU ? jU.ceU(FU, pU, KU) : OU.s.TransformNormalFromFloatsToRef(FU, pU, KU, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        if (!this._indices || !this._positions) return;
        const FU = 3 * (Math.random() * (this._indices.length / 3) | 0),
          pU = Math.random(),
          KU = Math.random() * (1 - pU),
          TU = 1 - pU - KU,
          wU = this._indices[FU],
          qU = this._indices[FU + 1],
          uU = this._indices[FU + 2],
          AU = OU.n.mN[0],
          lU = OU.n.mN[1],
          JU = OU.n.mN[2],
          WU = OU.n.mN[3];
        OU.s.FromArrayToRef(this._positions, 3 * wU, AU), OU.s.FromArrayToRef(this._positions, 3 * qU, lU), OU.s.FromArrayToRef(this._positions, 3 * uU, JU), WU.x = pU * AU.x + KU * lU.x + TU * JU.x, WU.y = pU * AU.y + KU * lU.y + TU * JU.y, WU.z = pU * AU.z + KU * lU.z + TU * JU.z, nU ? jU.ceU(WU.x, WU.y, WU.z) : OU.s.TransformCoordinatesFromFloatsToRef(WU.x, WU.y, WU.z, UU, jU), this.useMeshNormalsForDirection && this._normals && (OU.s.FromArrayToRef(this._normals, 3 * wU, AU), OU.s.FromArrayToRef(this._normals, 3 * qU, lU), OU.s.FromArrayToRef(this._normals, 3 * uU, JU), this._storedNormal.x = pU * AU.x + KU * lU.x + TU * JU.x, this._storedNormal.y = pU * AU.y + KU * lU.y + TU * JU.y, this._storedNormal.z = pU * AU.z + KU * lU.z + TU * JU.z)
      }
      clone() {
        const UU = new RU(this.mesh);
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.DeU(), UU.direction2 = this.direction2.DeU(), UU.meshId = this.mesh?.id, UU.useMeshNormalsForDirection = this.useMeshNormalsForDirection, UU
      }
      parse(UU, jU) {
        OU.s.FromArrayToRef(UU.direction1, 0, this.direction1), OU.s.FromArrayToRef(UU.direction2, 0, this.direction2), UU.meshId && jU && (this.mesh = jU.getLastMeshById(UU.meshId)), this.useMeshNormalsForDirection = UU.useMeshNormalsForDirection
      }
    }
    class LU {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(UU) {
        this._targetStopDuration !== UU && (this._targetStopDuration = UU)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(UU) {
        this._noiseTexture !== UU && (this._noiseTexture = UU, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(UU) {
        this._attractors.push(UU)
      }
      removeAttractor(UU) {
        const jU = this._attractors.indexOf(UU); - 1 !== jU && this._attractors.splice(jU, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(UU) {
        this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(UU) {
        this._isAnimationSheetEnabled != UU && (this._isAnimationSheetEnabled = UU, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(UU) {
        this._useLogarithmicDepth = UU && this.j_().ZH().getCaps().fragmentDepthSupported
      }
      j_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(UU) {
        switch (UU) {
          case LU.BLENDMODE_MULTIPLYADD:
            return;
          case LU.BLENDMODE_ADD:
            UU = 1;
            break;
          case LU.BLENDMODE_ONEONE:
            UU = 6;
            break;
          case LU.BLENDMODE_STANDARD:
            UU = 2;
            break;
          case LU.BLENDMODE_MULTIPLY:
            UU = 4;
            break;
          case LU.BLENDMODE_SUBTRACT:
            UU = 3
        }
        this._engine.setAlphaMode(UU)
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
      addEmitRateGradient(UU, jU, eU) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, UU, jU, eU), this
      }
      removeEmitRateGradient(UU) {
        return this._removeFactorGradient(this._emitRateGradients, UU), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : OU.s.Zero()
      }
      set direction1(UU) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = UU)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : OU.s.Zero()
      }
      set direction2(UU) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = UU)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : OU.s.Zero()
      }
      set minEmitBox(UU) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = UU)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : OU.s.Zero()
      }
      set maxEmitBox(UU) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = UU)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(UU) {
        this._billboardMode !== UU && (this._billboardMode = UU, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(UU) {
        this._isBillboardBased !== UU && (this._isBillboardBased = UU, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(UU) {
        this._attachImageProcessingConfiguration(UU)
      }
      _attachImageProcessingConfiguration(UU) {
        UU !== this._imageProcessingConfiguration && (!UU && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = UU)
      }
      _reset() {}
      _addFactorGradient(UU, jU, eU, FU) {
        const OU = new nU.h(jU, eU, FU);
        UU.push(OU), UU.sort(((UU, jU) => UU.gradient < jU.gradient ? -1 : UU.gradient > jU.gradient ? 1 : 0))
      }
      _removeFactorGradient(UU, jU) {
        if (!UU) return;
        let eU = 0;
        for (const nU of UU) {
          if (nU.gradient === jU) {
            UU.splice(eU, 1);
            break
          }
          eU++
        }
      }
      _removeGradientAndTexture(UU, jU, eU) {
        if (!jU) return this;
        let nU = 0;
        for (const FU of jU) {
          if (FU.gradient === UU) {
            jU.splice(nU, 1);
            break
          }
          nU++
        }
        return eU && eU.dispose(), this
      }
      constructor(UU) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = OU.s.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new OU.s(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = LU.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new OU.p(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new OU.s(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = OU.s.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new qU.g(1, 1, 1, 1), this.color2 = new qU.g(1, 1, 1, 1), this.colorDead = new qU.g(0, 0, 0, 1), this.textureMask = new qU.g(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new wU.d, this.id = UU, this.name = UU
      }
      createPointEmitter(UU, jU) {
        const eU = function(UU, jU) {
          const eU = new JU;
          return eU.direction1 = UU, eU.direction2 = jU, eU
        }(UU, jU);
        return this.particleEmitterType = eU, eU
      }
      createHemisphericEmitter() {
        const UU = function() {
          return new WU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = UU, UU
      }
      createSphereEmitter() {
        const UU = function() {
          return new aU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = UU, UU
      }
      createDirectedSphereEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new OU.s(0, 1, 0),
            eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0);
          return new zU(UU, jU, eU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new OU.s(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createCylinderEmitter() {
        const UU = function() {
          return new fU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = UU, UU
      }
      createDirectedCylinderEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0),
            FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new OU.s(0, 1, 0);
          return new tU(UU, jU, eU, nU, FU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new OU.s(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createConeEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new HU(UU, jU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = UU, UU
      }
      createDirectedConeEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0),
            nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0);
          return new DU(UU, jU, eU, nU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new OU.s(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OU.s(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createBoxEmitter(UU, jU, eU, nU) {
        const FU = new uU.c;
        return this.particleEmitterType = FU, this.direction1 = UU, this.direction2 = jU, this.minEmitBox = eU, this.maxEmitBox = nU, FU
      }
      createMeshEmitter() {
        const UU = function() {
          return new RU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = UU, UU
      }
    }
    LU.BLENDMODE_ONEONE = 0, LU.BLENDMODE_STANDARD = 1, LU.BLENDMODE_ADD = 2, LU.BLENDMODE_MULTIPLY = 3, LU.BLENDMODE_MULTIPLYADD = 4, LU.BLENDMODE_SUBTRACT = -1;
    class SU {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new qU.g(0, 0, 0, 0), this.currentColor2 = new qU.g(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = OU.s.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class cU {
      constructor(UU) {
        this.particleSystem = UU, this.position = OU.s.Zero(), this.direction = OU.s.Zero(), this.color = new qU.g(0, 0, 0, 0), this.colorStep = new qU.g(0, 0, 0, 0), this.initialColor = new qU.g(0, 0, 0, 0), this.colorDead = new qU.g(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new OU.p(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new SU, this.id = cU._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let UU = this.age,
          jU = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === jU ? (jU = 1, UU = this._properties.randomCellOffset) : UU += this._properties.randomCellOffset);
        const eU = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let nU;
        nU = this._properties.initialSpriteCellLoop ? (0, lU.e)(UU * jU % this.lifeTime / this.lifeTime) : (0, lU.e)(UU * jU / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + nU * eU | 0
      }
      _inheritParticleInfoToSubEmitter(UU) {
        if (UU.particleSystem.emitter.position) {
          const jU = UU.particleSystem.emitter;
          if (jU.position.Ix(this.position), UU.inheritDirection) {
            const UU = OU.n.mN[0];
            this.direction.normalizeToRef(UU), jU.setDirection(UU, 0, Math.PI / 2)
          }
        } else {
          UU.particleSystem.emitter.Ix(this.position)
        }
        this.direction.scaleToRef(UU.inheritedVelocityAmount / 2, OU.n.mN[0]), UU.particleSystem._inheritedVelocityOffset.Ix(OU.n.mN[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const UU of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(UU)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = cU._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(UU) {
        UU.position.Ix(this.position), this._properties.initialDirection ? UU._properties.initialDirection ? UU._properties.initialDirection.Ix(this._properties.initialDirection) : UU._properties.initialDirection = this._properties.initialDirection.clone() : UU._properties.initialDirection = null, UU.direction.Ix(this.direction), this._properties.localPosition && (UU._properties.localPosition ? UU._properties.localPosition.Ix(this._properties.localPosition) : UU._properties.localPosition = this._properties.localPosition.clone()), UU.color.Ix(this.color), UU.colorStep.Ix(this.colorStep), UU.initialColor.Ix(this.initialColor), UU.colorDead.Ix(this.colorDead), UU.lifeTime = this.lifeTime, UU.age = this.age, UU._properties.randomCellOffset = this._properties.randomCellOffset, UU.size = this.size, UU.scale.Ix(this.scale), UU.angle = this.angle, UU.angularSpeed = this.angularSpeed, UU.particleSystem = this.particleSystem, UU.cellIndex = this.cellIndex, UU.id = this.id, UU._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (UU._properties.currentColorGradient = this._properties.currentColorGradient, UU._properties.currentColor1.Ix(this._properties.currentColor1), UU._properties.currentColor2.Ix(this._properties.currentColor2)), this._properties.currentSizeGradient && (UU._properties.currentSizeGradient = this._properties.currentSizeGradient, UU._properties.currentSize1 = this._properties.currentSize1, UU._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (UU._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, UU._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, UU._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (UU._properties.currentVelocityGradient = this._properties.currentVelocityGradient, UU._properties.currentVelocity1 = this._properties.currentVelocity1, UU._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (UU._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, UU._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, UU._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (UU._properties.currentDragGradient = this._properties.currentDragGradient, UU._properties.currentDrag1 = this._properties.currentDrag1, UU._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (UU._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, UU._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, UU._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (UU.remapData && this.remapData ? UU.remapData.Ix(this.remapData) : UU.remapData = new OU.t(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2 ? (UU._properties.randomNoiseCoordinates1.Ix(this._properties.randomNoiseCoordinates1), UU._properties.randomNoiseCoordinates2.Ix(this._properties.randomNoiseCoordinates2)) : (UU._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), UU._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), UU.metadata = this.metadata
      }
    }
    cU._Count = 0;
    var NU = eU(45079);
    class XU {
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
      constructor(UU, jU, eU, nU) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = jU, this.iu = UU, this._scene = eU, this._host = nU, this._activeTargets = [], jU._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Jn: this._getCorrectLoopMode()
          }, this._animation.dataType === NU.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = OU.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const UU = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, UU)
        }
        if (this.iu instanceof Array) {
          let UU = 0;
          for (const jU of this.iu) this._preparePath(jU, UU), this._getOriginalValues(UU), UU++;
          this._targetIsArray = !0
        } else this._preparePath(this.iu), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const FU = jU.getEvents();
        if (FU && FU.length > 0)
          for (const OU of FU) this._events.push(OU._clone());
        this._enableBlending = UU && UU.animationPropertiesOverride ? UU.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eU = this._animation.targetPropertyPath;
        if (eU.length > 1) {
          let nU = UU;
          for (let UU = 0; UU < eU.length - 1; UU++) {
            const jU = eU[UU];
            if (nU = nU[jU], void 0 === nU) throw new Error(`Invalid property (${jU}) in property path (${eU.join(".")})`)
          }
          this._targetPath = eU[eU.length - 1], this._activeTargets[jU] = nU
        } else this._targetPath = eU[0], this._activeTargets[jU] = UU;
        if (void 0 === this._activeTargets[jU][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${eU.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.iu instanceof Array) {
            let UU = 0;
            for (const jU of this.iu) void 0 !== this._originalValue[UU] && this._setValue(jU, this._activeTargets[UU], this._originalValue[UU], -1, UU), UU++
          } else void 0 !== this._originalValue[0] && this._setValue(this.iu, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let UU = 0; UU < this._events.length; UU++) this._events[UU].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const UU = this._animation.runtimeAnimations.indexOf(this);
        UU > -1 && this._animation.runtimeAnimations.splice(UU, 1)
      }
      setValue(UU, jU) {
        if (this._targetIsArray)
          for (let eU = 0; eU < this.iu.length; eU++) {
            const nU = this.iu[eU];
            this._setValue(nU, this._activeTargets[eU], UU, jU, eU)
          } else this._setValue(this.iu, this._directTarget, UU, jU, 0)
      }
      _getOriginalValues() {
        let UU, jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const eU = this._activeTargets[jU];
        if (NU.e.InheritOriginalValueFromActiveAnimations) {
          const UU = this._scene._activeAnimatables;
          for (let nU = 0; nU < UU.length; nU++) {
            const FU = UU[nU]._runtimeAnimations;
            for (let UU = 0; UU < FU.length; UU++) {
              const nU = FU[UU];
              if (nU !== this && nU._targetPath === this._targetPath)
                for (let UU = 0; UU < nU._activeTargets.length; UU++)
                  if (nU._activeTargets[UU] === eU && void 0 !== nU._originalValue[UU]) return void(nU._originalValue[UU] && nU._originalValue[UU].clone ? this._originalValue[jU] = nU._originalValue[UU].clone() : this._originalValue[jU] = nU._originalValue[UU])
            }
          }
        }
        UU = eU.getLocalMatrix && "_matrix" === this._targetPath ? eU.getLocalMatrix() : eU[this._targetPath], UU && UU.clone ? this._originalValue[jU] = UU.clone() : this._originalValue[jU] = UU
      }
      _registerTargetForLateAnimationBinding(UU, jU) {
        const eU = UU.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(eU), eU._lateAnimationHolders || (eU._lateAnimationHolders = {}), eU._lateAnimationHolders[UU.targetPath] || (eU._lateAnimationHolders[UU.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: jU
        }), UU.isAdditive ? (eU._lateAnimationHolders[UU.targetPath].additiveAnimations.push(UU), eU._lateAnimationHolders[UU.targetPath].totalAdditiveWeight += UU.weight) : (eU._lateAnimationHolders[UU.targetPath].animations.push(UU), eU._lateAnimationHolders[UU.targetPath].totalWeight += UU.weight)
      }
      _setValue(UU, jU, eU, nU, FU) {
        const pU = this._scene._animationWrites,
          KU = this._scene._animationWriteCount++;
        let TU = pU[KU];
        if (TU || (TU = pU[KU] = {
            runtimeAnimation: this,
            target: UU,
            weight: nU,
            additive: !1,
            blendingFactor: 1,
            pl: !1
          }), TU.runtimeAnimation = this, TU.target = UU, TU.weight = nU, TU.additive = this.isAdditive, TU.pl = !1, this._currentActiveTarget = jU, this._weight = nU, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const UU = jU[this._targetPath];
            UU.clone ? this._originalBlendValue = UU.clone() : this._originalBlendValue = UU
          }
          this._originalBlendValue.m ? NU.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? OU.e.DecomposeLerpToRef(this._originalBlendValue, eU, this._blendingFactor, this._currentValue) : this._currentValue = OU.e.DecomposeLerp(this._originalBlendValue, eU, this._blendingFactor) : this._currentValue ? OU.e.LerpToRef(this._originalBlendValue, eU, this._blendingFactor, this._currentValue) : this._currentValue = OU.e.Lerp(this._originalBlendValue, eU, this._blendingFactor) : this._currentValue = NU.e._UniversalLerp(this._originalBlendValue, eU, this._blendingFactor);
          const nU = UU && UU.animationPropertiesOverride ? UU.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          TU.blendingFactor = this._blendingFactor, this._blendingFactor += nU
        } else TU.blendingFactor = 1, this._currentValue ? this._currentValue.Ix ? this._currentValue.Ix(eU) : this._currentValue = eU : this._currentValue = eU?.clone ? eU.clone() : eU; - 1 !== nU ? this._registerTargetForLateAnimationBinding(this, this._originalValue[FU]) : this._animationState.Jn === NU.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[FU], jU[this._targetPath]) : jU[this._targetPath] = this._originalValue[FU] + this._currentValue : jU[this._targetPath] = this._currentValue, UU.ynU && UU.ynU(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.iu && this.iu.animationPropertiesOverride) {
          return "MorphTarget" === this.iu.getClassName?.() && null == this.iu._animationPropertiesOverride ? this._animation.Jn : this.iu.animationPropertiesOverride.Jn
        }
        return this._animation.Jn
      }
      goToFrame(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const eU = this._animation.getKeys();
        UU < eU[0].frame ? UU = eU[0].frame : UU > eU[eU.length - 1].frame && (UU = eU[eU.length - 1].frame);
        const nU = this._events;
        if (nU.length)
          for (let OU = 0; OU < nU.length; OU++) nU[OU].onlyOnce || (nU[OU].isDone = nU[OU].frame < UU);
        this._currentFrame = UU;
        const FU = this._animation._interpolate(UU, this._animationState);
        this.setValue(FU, jU)
      }
      _prepareForSpeedRatioChange(UU) {
        const jU = this._previousElapsedTime * (this._animation.framePerSecond * UU) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - jU
      }
      animate(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const pU = this._animation,
          KU = pU.targetPropertyPath;
        if (!KU || KU.length < 1) return this._stopped = !0, !1;
        let TU, wU = !0;
        const qU = this._events;
        let uU;
        if (this._coreRuntimeAnimation) uU = eU - jU, TU = this._coreRuntimeAnimation.currentFrame, this._currentFrame = TU, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let OU;
          (jU < this._minFrame || jU > this._maxFrame) && (jU = this._minFrame), (eU < this._minFrame || eU > this._maxFrame) && (eU = this._maxFrame), uU = eU - jU;
          let KU = UU * (pU.framePerSecond * FU) / 1e3 + this._absoluteFrameOffset,
            AU = 0,
            lU = !1;
          const JU = nU && this._animationState.Jn === NU.e.ANIMATIONLOOPMODE_YOYO;
          if (JU) {
            const UU = (KU - jU) / uU,
              eU = Math.sin(UU * Math.PI);
            KU = Math.abs(eU) * uU + jU;
            const nU = eU >= 0 ? 1 : -1;
            this._yoyoDirection !== nU && (lU = !0), this._yoyoDirection = nU
          }
          if (this._previousElapsedTime = UU, this._previousAbsoluteFrame = KU, !nU && eU >= jU && (KU >= uU && FU > 0 || KU <= 0 && FU < 0)) wU = !1, AU = pU.evaluate(eU);
          else if (!nU && jU >= eU && (KU <= uU && FU < 0 || KU >= 0 && FU > 0)) wU = !1, AU = pU.evaluate(jU);
          else if (this._animationState.Jn !== NU.e.ANIMATIONLOOPMODE_CYCLE) {
            const UU = eU.toString() + jU.toString();
            if (!this._offsetsCache[UU]) {
              this._animationState.repeatCount = 0, this._animationState.Jn = NU.e.ANIMATIONLOOPMODE_CYCLE;
              const nU = pU._interpolate(jU, this._animationState),
                FU = pU._interpolate(eU, this._animationState);
              switch (this._animationState.Jn = this._getCorrectLoopMode(), pU.dataType) {
                case NU.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[UU] = FU - nU;
                  break;
                case NU.e.ANIMATIONTYPE_QUATERNION:
                case NU.e.ANIMATIONTYPE_VECTOR3:
                case NU.e.ANIMATIONTYPE_VECTOR2:
                case NU.e.ANIMATIONTYPE_SIZE:
                case NU.e.ANIMATIONTYPE_COLOR3:
                case NU.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[UU] = FU.subtract(nU)
              }
              this._highLimitsCache[UU] = FU
            }
            AU = this._highLimitsCache[UU], OU = this._offsetsCache[UU]
          }
          if (void 0 === OU) switch (pU.dataType) {
            case NU.e.ANIMATIONTYPE_FLOAT:
              OU = 0;
              break;
            case NU.e.ANIMATIONTYPE_QUATERNION:
              OU = NU.l;
              break;
            case NU.e.ANIMATIONTYPE_VECTOR3:
              OU = NU.v;
              break;
            case NU.e.ANIMATIONTYPE_VECTOR2:
              OU = NU.r;
              break;
            case NU.e.ANIMATIONTYPE_SIZE:
              OU = NU.o;
              break;
            case NU.e.ANIMATIONTYPE_COLOR3:
              OU = NU.h;
              break;
            case NU.e.ANIMATIONTYPE_COLOR4:
              OU = NU.k
          }
          const WU = this._host ? this._host.syncRoot : null;
          let aU, zU = this._playbackFrames,
            fU = !1;
          if (WU) {
            const UU = WU.toFrame - WU.fromFrame,
              eU = WU.masterFrame,
              nU = (eU - WU.fromFrame) / UU;
            TU = jU + uU * nU;
            const FU = WU.getAnimations()[0];
            if (FU && 0 !== UU) {
              const UU = uU * nU,
                jU = FU._playbackTo - FU._playbackFrom;
              if (0 !== jU && FU._playbackFrom <= WU.fromFrame && FU._playbackTo >= WU.toFrame) {
                zU = uU * Math.round((FU._playbackFrames - (FU._currentFrame - FU._playbackFrom)) / jU) + UU
              } else fU = (eU - this._playbackSyncMasterFrame) * (FU._playbackFrames - this._playbackSyncMasterPlayed) < 0, zU = UU;
              fU = fU || FU._playbackJumped, this._playbackSyncMasterPlayed = FU._playbackFrames, this._playbackSyncMasterFrame = eU
            }
          } else TU = KU > 0 && jU > eU || KU < 0 && jU < eU ? wU && 0 !== uU ? eU + KU % uU : jU : wU && 0 !== uU ? jU + KU % uU : eU;
          if (!JU && (FU > 0 && this.currentFrame > TU || FU < 0 && this.currentFrame < TU) || JU && lU) {
            this._onLoop();
            for (let UU = 0; UU < qU.length; UU++) qU[UU].onlyOnce || (qU[UU].isDone = !1);
            this._animationState.key = FU > 0 ? 0 : pU.getKeys().length - 1
          }
          if (this._currentFrame = TU, this._animationState.repeatCount = 0 === uU ? 0 : KU / uU | 0, this._animationState.highLimitValue = AU, this._animationState.offsetValue = OU, this._playbackFrom = jU, this._playbackTo = eU, this._playbackJumped = fU, this._playbackSyncRoot = WU, WU) aU = zU;
          else if (wU) aU = JU ? TU === jU && KU === eU ? uU : TU - jU : KU;
          else {
            const UU = 0 !== uU ? Math.floor(this._playbackFrames / uU) : 0;
            aU = (TU === eU ? UU + 1 : UU) * uU
          }
          this._playbackFrames = aU, this._playbackProgress = this._animationState.Jn === NU.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? uU : aU
        }
        const AU = pU._interpolate(TU, this._animationState);
        if (this.setValue(AU, OU), qU.length)
          for (let lU = 0; lU < qU.length; lU++)
            if (uU >= 0 && TU >= qU[lU].frame && qU[lU].frame >= jU || uU < 0 && TU <= qU[lU].frame && qU[lU].frame <= jU) {
              const UU = qU[lU];
              UU.isDone || (UU.onlyOnce && (qU.splice(lU, 1), lU--), UU.isDone = !0, UU.action(TU))
            } return wU || (this._stopped = !0), wU
      }
    }
    var oU = eU(43456);
    class EU {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(UU) {
        this._weight = -1 !== UU ? Math.min(Math.max(UU, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(UU) {
        for (let jU = 0; jU < this._runtimeAnimations.length; jU++) {
          this._runtimeAnimations[jU]._prepareForSpeedRatioChange(UU)
        }
        this._speedRatio = UU, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          KU = arguments.length > 6 ? arguments[6] : void 0,
          TU = arguments.length > 7 ? arguments[7] : void 0,
          wU = arguments.length > 8 ? arguments[8] : void 0,
          qU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          uU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = jU, this.fromFrame = eU, this.toFrame = nU, this.loopAnimation = OU, this.onAnimationEnd = KU, this.onAnimationLoop = wU, this.isAdditive = qU, this.playOrder = uU, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Vu = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new FU.e, this.onAnimationLoopObservable = new FU.e, this._scene = UU, TU && this.appendAnimations(jU, TU), this._speedRatio = pU, UU._activeAnimatables.push(this)
      }
      syncWith(UU) {
        if (this._syncRoot = UU, UU) {
          const UU = this._scene._activeAnimatables.indexOf(this);
          UU > -1 && (this._scene._activeAnimatables.splice(UU, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(UU, jU) {
        for (let eU = 0; eU < jU.length; eU++) {
          const nU = jU[eU],
            FU = new XU(UU, nU, this._scene, this);
          FU._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(FU)
        }
      }
      getAnimationByTargetProperty(UU) {
        const jU = this._runtimeAnimations;
        for (let eU = 0; eU < jU.length; eU++)
          if (jU[eU].animation.targetProperty === UU) return jU[eU].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(UU) {
        const jU = this._runtimeAnimations;
        for (let eU = 0; eU < jU.length; eU++)
          if (jU[eU].animation.targetProperty === UU) return jU[eU];
        return null
      }
      reset() {
        const UU = this._runtimeAnimations;
        for (let jU = 0; jU < UU.length; jU++) UU[jU].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(UU) {
        const jU = this._runtimeAnimations;
        for (let eU = 0; eU < jU.length; eU++) jU[eU].animation.enableBlending = !0, jU[eU].animation.blendingSpeed = UU
      }
      disableBlending() {
        const UU = this._runtimeAnimations;
        for (let jU = 0; jU < UU.length; jU++) UU[jU].animation.enableBlending = !1
      }
      goToFrame(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this._runtimeAnimations;
        if (eU[0]) {
          const jU = eU[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? eU[0].currentFrame;
          const nU = 0 === this.speedRatio ? 0 : (UU - this._frameToSyncFromJump) / jU * 1e3 / this.speedRatio;
          this._manualJumpDelay = -nU
        }
        for (let nU = 0; nU < eU.length; nU++) eU[nU].goToFrame(UU, jU ? this._weight : -1);
        this._goToFrame = UU
      }
      get paused() {
        return this.Vu
      }
      pause() {
        this.Vu || (this.Vu = !0)
      }
      restart() {
        this.Vu = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (UU || jU) {
          const FU = this._scene._activeAnimatables.indexOf(this);
          if (FU > -1) {
            const OU = this._runtimeAnimations;
            for (let eU = OU.length - 1; eU >= 0; eU--) {
              const nU = OU[eU];
              UU && nU.animation.name != UU || (jU && !jU(nU.target) || (nU.dispose(), OU.splice(eU, 1)))
            }
            0 == OU.length && (eU || this._scene._activeAnimatables.splice(FU, 1), nU || this._raiseOnAnimationEnd())
          }
        } else {
          const UU = this._scene._activeAnimatables.indexOf(this);
          if (UU > -1) {
            eU || this._scene._activeAnimatables.splice(UU, 1);
            const jU = this._runtimeAnimations;
            for (let UU = 0; UU < jU.length; UU++) jU[UU].dispose();
            this._runtimeAnimations.length = 0, nU || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((UU => {
          this.onAnimationEndObservable.add((() => {
            UU(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(UU) {
        if (this.Vu) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = UU), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = UU, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += UU - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !EU.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let jU = !1;
        const eU = this._runtimeAnimations;
        let nU;
        for (nU = 0; nU < eU.length; nU++) {
          const FU = eU[nU].animate(UU - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          jU = jU || FU
        }
        if (this.animationStarted = jU, !jU) {
          if (this.disposeOnEnd)
            for (nU = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(nU, 1), nU = 0; nU < eU.length; nU++) eU[nU].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return jU
      }
    }

    function BU(UU) {
      if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return UU.originalValue;
      let jU = 1;
      const eU = OU.n.mN[0],
        nU = OU.n.mN[1],
        FU = OU.n.Quaternion[0];
      let pU = 0;
      const KU = UU.animations[0],
        TU = UU.originalValue;
      let wU, qU = !1;
      if (UU.totalWeight < 1) wU = 1 - UU.totalWeight, TU.decompose(nU, FU, eU);
      else {
        if (pU = 1, jU = UU.totalWeight, wU = KU.weight / jU, 1 == wU) {
          if (!UU.totalAdditiveWeight) return KU.currentValue;
          qU = !0
        }
        KU.currentValue.decompose(nU, FU, eU)
      }
      if (!qU) {
        nU.scaleInPlace(wU), eU.scaleInPlace(wU), FU.scaleInPlace(wU);
        for (let KU = pU; KU < UU.animations.length; KU++) {
          const pU = UU.animations[KU];
          if (0 === pU.weight) continue;
          wU = pU.weight / jU;
          const TU = OU.n.mN[2],
            qU = OU.n.mN[3],
            uU = OU.n.Quaternion[1];
          pU.currentValue.decompose(qU, uU, TU), qU.scaleAndAddToRef(wU, nU), uU.scaleAndAddToRef(OU.g.Dot(FU, uU) > 0 ? wU : -wU, FU), TU.scaleAndAddToRef(wU, eU)
        }
        FU.normalize()
      }
      for (let AU = 0; AU < UU.additiveAnimations.length; AU++) {
        const jU = UU.additiveAnimations[AU];
        if (0 === jU.weight) continue;
        const pU = OU.n.mN[2],
          KU = OU.n.mN[3],
          TU = OU.n.Quaternion[1];
        jU.currentValue.decompose(KU, TU, pU), KU.multiplyToRef(nU, KU), OU.s.LerpToRef(nU, KU, jU.weight, nU), FU.multiplyToRef(TU, TU), OU.g.SlerpToRef(FU, TU, jU.weight, FU), pU.scaleAndAddToRef(jU.weight, eU)
      }
      const uU = KU ? KU._animationState.workValue : OU.n.Matrix[0].clone();
      return OU.e.ComposeToRef(nU, FU, eU, uU), uU
    }

    function ZU(UU, jU) {
      if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return jU;
      const eU = UU.animations[0],
        nU = UU.originalValue;
      let FU = jU;
      if (0 === UU.totalWeight && UU.totalAdditiveWeight > 0) FU.Ix(nU);
      else if (1 === UU.animations.length) {
        if (OU.g.SlerpToRef(nU, eU.currentValue, Math.min(1, UU.totalWeight), FU), 0 === UU.totalAdditiveWeight) return FU
      } else if (UU.animations.length > 1) {
        let eU, pU, KU = 1;
        if (UU.totalWeight < 1) {
          const jU = 1 - UU.totalWeight;
          eU = [], pU = [], eU.push(nU), pU.push(jU)
        } else {
          if (2 === UU.animations.length && (OU.g.SlerpToRef(UU.animations[0].currentValue, UU.animations[1].currentValue, UU.animations[1].weight / UU.totalWeight, jU), 0 === UU.totalAdditiveWeight)) return jU;
          eU = [], pU = [], KU = UU.totalWeight
        }
        for (let jU = 0; jU < UU.animations.length; jU++) {
          const nU = UU.animations[jU];
          eU.push(nU.currentValue), pU.push(nU.weight / KU)
        }
        let TU = 0;
        for (let UU = 0; UU < eU.length;) UU ? (TU += pU[UU], OU.g.SlerpToRef(FU, eU[UU], pU[UU] / TU, FU), UU++) : (OU.g.SlerpToRef(eU[UU], eU[UU + 1], pU[UU + 1] / (pU[UU] + pU[UU + 1]), jU), FU = jU, TU = pU[UU] + pU[UU + 1], UU += 2)
      }
      for (let pU = 0; pU < UU.additiveAnimations.length; pU++) {
        const jU = UU.additiveAnimations[pU];
        0 !== jU.weight && (FU.multiplyToRef(jU.currentValue, OU.n.Quaternion[0]), OU.g.SlerpToRef(FU, OU.n.Quaternion[0], jU.weight, FU))
      }
      return FU
    }

    function rU(UU, jU) {
      jU && (jU.prototype.copyAnimationRange = function(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new NU.e(this.name, "_matrix", UU.animations[0].framePerSecond, NU.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const OU = UU.animations[0].getRange(jU);
        if (!OU) return !1;
        const pU = OU.from,
          KU = OU.to,
          TU = UU.animations[0].getKeys(),
          wU = UU.length,
          qU = UU.getParent(),
          uU = this.getParent(),
          AU = nU && qU && wU && this.length && wU !== this.length,
          lU = AU && uU && qU ? uU.length / qU.length : 1,
          JU = nU && !uU && FU && (1 !== FU.x || 1 !== FU.y || 1 !== FU.z),
          WU = this.animations[0].getKeys();
        let aU, zU, fU;
        for (let tU = 0, HU = TU.length; tU < HU; tU++) aU = TU[tU], aU.frame >= pU && aU.frame <= KU && (nU ? (fU = aU.value.clone(), AU ? (zU = fU.getTranslation(), fU.setTranslation(zU.scaleInPlace(lU))) : JU && FU ? (zU = fU.getTranslation(), fU.setTranslation(zU.multiplyInPlace(FU))) : fU = aU.value) : fU = aU.value, WU.push({
          frame: aU.frame + eU,
          value: fU
        }));
        return this.animations[0].createRange(jU, pU + eU, KU + eU), !0
      }), UU && (UU.prototype._animate = function(UU) {
        const jU = this._animationWrites,
          eU = this._animationWriteCount;
        let nU = 0;
        for (let OU = this._animationStepWriteCount; OU < eU; OU++) {
          const UU = jU[OU];
          UU.pl && -1 === UU.weight || (UU.pl = !0, jU[OU] = jU[nU], jU[nU] = UU, nU++)
        }
        for (let OU = nU; OU < eU; OU++) {
          const UU = jU[OU];
          UU.runtimeAnimation = null, UU.target = null
        }
        if (this._animationWriteCount = nU, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const FU = oU.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = FU
        }
        this.deltaTime = void 0 !== UU ? UU : this.useConstantAnimationDeltaTime ? 16 : (FU - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = FU;
        const pU = this._activeAnimatables;
        if (0 === pU.length) return;
        this._animationTime += this.deltaTime;
        const KU = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let OU = 0; OU < pU.length; OU++) {
          const UU = pU[OU];
          !UU._animate(KU) && UU.disposeOnEnd && OU--
        }! function(UU) {
          if (UU._registeredForLateAnimationBindings.length) {
            for (let jU = 0; jU < UU._registeredForLateAnimationBindings.length; jU++) {
              const eU = UU._registeredForLateAnimationBindings.data[jU];
              for (const UU in eU._lateAnimationHolders) {
                const jU = eU._lateAnimationHolders[UU],
                  nU = jU.animations[0],
                  FU = jU.originalValue;
                if (void 0 === FU || null === FU) continue;
                const pU = NU.e.AllowMatrixDecomposeForInterpolation && FU.m;
                let KU = eU[UU];
                if (pU) KU = BU(jU);
                else if (void 0 !== FU.w) KU = ZU(jU, KU || OU.g.Identity());
                else {
                  let UU = 0,
                    eU = 1;
                  const OU = nU && nU._animationState.Jn === NU.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (jU.totalWeight < 1) KU = OU ? FU.clone ? FU.clone() : FU : nU && FU.scale ? FU.scale(1 - jU.totalWeight) : nU ? FU * (1 - jU.totalWeight) : FU.clone ? FU.clone() : FU;
                  else if (nU) {
                    eU = jU.totalWeight;
                    const pU = nU.weight / eU;
                    KU = 1 !== pU ? nU.currentValue.scale ? nU.currentValue.scale(pU) : nU.currentValue * pU : (jU.animations.length > 1 || jU.additiveAnimations.length > 0) && nU.currentValue.clone ? nU.currentValue.clone() : nU.currentValue, OU && (KU.addToRef ? KU.addToRef(FU, KU) : KU += FU), UU = 1
                  }
                  for (let nU = UU; nU < jU.animations.length; nU++) {
                    const UU = jU.animations[nU],
                      FU = UU.weight / eU;
                    FU && (UU.currentValue.scaleAndAddToRef ? UU.currentValue.scaleAndAddToRef(FU, KU) : KU += UU.currentValue * FU)
                  }
                  for (let nU = 0; nU < jU.additiveAnimations.length; nU++) {
                    const UU = jU.additiveAnimations[nU],
                      eU = UU.weight;
                    eU && (UU.currentValue.scaleAndAddToRef ? UU.currentValue.scaleAndAddToRef(eU, KU) : KU += UU.currentValue * eU)
                  }
                }
                eU[UU] = KU
              }
              eU._lateAnimationHolders = {}
            }
            UU._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, UU.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((UU, jU) => UU.playOrder - jU.playOrder))
      }, UU.prototype.beginWeightedAnimation = function(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          FU = arguments.length > 4 ? arguments[4] : void 0,
          OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          KU = arguments.length > 7 ? arguments[7] : void 0,
          TU = arguments.length > 8 ? arguments[8] : void 0,
          wU = arguments.length > 9 ? arguments[9] : void 0,
          qU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const uU = this.beginAnimation(UU, jU, eU, FU, OU, pU, KU, !1, TU, wU, qU);
        return uU.weight = nU, uU
      }, UU.prototype.beginAnimation = function(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          OU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          KU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          TU = arguments.length > 8 ? arguments[8] : void 0,
          wU = arguments.length > 9 ? arguments[9] : void 0,
          qU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (FU < 0) {
          const UU = jU;
          jU = eU, eU = UU, FU = -FU
        }
        jU > eU && (FU = -FU), KU && this.stopAnimation(UU, void 0, TU), pU || (pU = new EU(this, UU, jU, eU, nU, FU, OU, void 0, wU, qU));
        const uU = !TU || TU(UU);
        if (UU.animations && uU && pU.appendAnimations(UU, UU.animations), UU.getAnimatables) {
          const qU = UU.getAnimatables();
          for (let UU = 0; UU < qU.length; UU++) this.beginAnimation(qU[UU], jU, eU, nU, FU, OU, pU, KU, TU, wU)
        }
        return pU.reset(), pU
      }, UU.prototype.beginHierarchyAnimation = function(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          KU = arguments.length > 7 ? arguments[7] : void 0,
          TU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          wU = arguments.length > 9 ? arguments[9] : void 0,
          qU = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const uU = UU.getDescendants(jU),
          AU = [];
        AU.push(this.beginAnimation(UU, eU, nU, FU, OU, pU, KU, TU, wU, void 0, qU));
        for (const lU of uU) AU.push(this.beginAnimation(lU, eU, nU, FU, OU, pU, KU, TU, wU, void 0, qU));
        return AU
      }, UU.prototype.beginDirectAnimation = function(UU, jU, eU, nU, FU) {
        let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (OU < 0) {
          const UU = eU;
          eU = nU, nU = UU, OU = -OU
        }
        eU > nU && (OU = -OU);
        return new EU(this, UU, eU, nU, FU, OU, arguments.length > 6 ? arguments[6] : void 0, jU, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, UU.prototype.beginDirectHierarchyAnimation = function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
        let wU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const qU = UU.getDescendants(jU),
          uU = [];
        uU.push(this.beginDirectAnimation(UU, eU, nU, FU, OU, pU, KU, TU, wU));
        for (const AU of qU) uU.push(this.beginDirectAnimation(AU, eU, nU, FU, OU, pU, KU, TU, wU));
        return uU
      }, UU.prototype.getAnimatableByTarget = function(UU) {
        for (let jU = 0; jU < this._activeAnimatables.length; jU++)
          if (this._activeAnimatables[jU].target === UU) return this._activeAnimatables[jU];
        return null
      }, UU.prototype.getAllAnimatablesByTarget = function(UU) {
        const jU = [];
        for (let eU = 0; eU < this._activeAnimatables.length; eU++) this._activeAnimatables[eU].target === UU && jU.push(this._activeAnimatables[eU]);
        return jU
      }, UU.prototype.stopAnimation = function(UU, jU, eU) {
        const nU = this.getAllAnimatablesByTarget(UU);
        for (const FU of nU) FU.stop(jU, eU)
      }, UU.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let UU = 0; UU < this._activeAnimatables.length; UU++) this._activeAnimatables[UU].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const UU of this.animationGroups) UU.stop()
      })
    }
    EU.ProcessPausedAnimatables = !1;
    var YU, IU = eU(43560),
      GU = eU(43807),
      hU = eU(43429);
    class VU extends GU.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(UU) {
        (UU.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Ix(UU), this._markAsDirtyAndDecompose())
      }
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(UU, jU.j_(), !1), this.name = UU, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = jU, this._localMatrix = nU?.clone() ?? OU.e.Identity(), this._restMatrix = FU ?? this._localMatrix.clone(), this._bindMatrix = pU ?? this._localMatrix.clone(), this._index = KU, this._absoluteMatrix = new OU.e, this._absoluteBindMatrix = new OU.e, this._absoluteInverseBindMatrix = new OU.e, this._finalMatrix = new OU.e, jU.bones.push(this), this.setParent(eU, !1), this._updateAbsoluteBindMatrices()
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
      set parent(UU) {
        this.setParent(UU)
      }
      setParent(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== UU) {
          if (this.parent) {
            const UU = this.parent.children.indexOf(this); - 1 !== UU && this.parent.children.splice(UU, 1)
          }
          this._parentNode = UU, this.parent && this.parent.children.push(this), jU && this._updateAbsoluteBindMatrices(), this.ynU()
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
      setRestMatrix(UU) {
        this._restMatrix.Ix(UU)
      }
      setRestPose(UU) {
        this.setRestMatrix(UU)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(UU) {
        this.bnU(UU)
      }
      setBindPose(UU) {
        this.setBindMatrix(UU)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const UU = OU.n.mN[0],
            jU = OU.n.Quaternion[0],
            eU = OU.n.mN[1];
          this.getRestMatrix().decompose(UU, jU, eU), this._linkedTransformNode.position.Ix(eU), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? OU.g.Identity(), this._linkedTransformNode.rotationQuaternion.Ix(jU), this._linkedTransformNode.Iu.Ix(UU)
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
      linkTransformNode(UU) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = UU, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.tFU
      }
      set position(UU) {
        this._decompose(), this.tFU.Ix(UU), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(UU) {
        this.setRotation(UU)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(UU) {
        this.setRotationQuaternion(UU)
      }
      get Iu() {
        return this.getScale()
      }
      set Iu(UU) {
        this.setScale(UU)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = OU.s.Zero(), this._localRotation = OU.g.Zero(), this.tFU = OU.s.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.tFU))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, OU.e.ComposeToRef(this._localScaling, this._localRotation, this.tFU, this._localMatrix)) : this._needToCompose = !1)
      }
      bnU(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Ix(UU), jU && this._updateAbsoluteBindMatrices(), eU ? this._matrix = UU : this.ynU()
      }
      _updateAbsoluteBindMatrices(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (UU || (UU = this._bindMatrix), this.parent ? UU.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Ix(UU), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), jU)
          for (let eU = 0; eU < this.children.length; eU++) this.children[eU]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      ynU() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.ynU(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.ynU(), this._needToDecompose = !0
      }
      _updatePosition(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0,
          nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const FU = this.getLocalMatrix();
        if (0 == jU) nU ? (FU.addAtIndex(12, UU.x), FU.addAtIndex(13, UU.y), FU.addAtIndex(14, UU.z)) : FU.setTranslationFromFloats(UU.x, UU.y, UU.z);
        else {
          const jU = VU._TmpMats[0],
            pU = VU._TmpVecs[0];
          this.parent ? (jU.Ix(this.parent.getAbsoluteMatrix()), eU && jU.multiplyToRef(eU.getWorldMatrix(), jU)) : OU.e.IdentityToRef(jU), nU && jU.setTranslationFromFloats(0, 0, 0), jU.invert(), OU.s.TransformCoordinatesToRef(UU, jU, pU), nU ? (FU.addAtIndex(12, pU.x), FU.addAtIndex(13, pU.y), FU.addAtIndex(14, pU.z)) : FU.setTranslationFromFloats(pU.x, pU.y, pU.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(UU, jU, eU, !0)
      }
      setPosition(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(UU, jU, eU, !1)
      }
      setAbsolutePosition(UU, jU) {
        this.setPosition(UU, 1, jU)
      }
      scale(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const FU = this.getLocalMatrix(),
          pU = VU._TmpMats[0];
        OU.e.ScalingToRef(UU, jU, eU, pU), pU.multiplyToRef(FU, FU), pU.invert();
        for (const OU of this.children) {
          const nU = OU.getLocalMatrix();
          nU.multiplyToRef(pU, nU), nU.multiplyAtIndex(12, UU), nU.multiplyAtIndex(13, jU), nU.multiplyAtIndex(14, eU), OU._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), nU)
          for (const OU of this.children) OU.scale(UU, jU, eU, nU)
      }
      setScale(UU) {
        this._decompose(), this._localScaling.Ix(UU), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(UU) {
        this._decompose(), UU.Ix(this._localScaling)
      }
      setYawPitchRoll(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          FU = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === nU) {
          const pU = VU._TmpQuat;
          return OU.g.RotationYawPitchRollToRef(UU, jU, eU, pU), void this.setRotationQuaternion(pU, nU, FU)
        }
        const pU = VU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pU, FU)) return;
        const KU = VU._TmpMats[1];
        OU.e.RotationYawPitchRollToRef(UU, jU, eU, KU), pU.multiplyToRef(KU, KU), this._rotateWithMatrix(KU, nU, FU)
      }
      rotate(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 ? arguments[3] : void 0;
        const FU = VU._TmpMats[0];
        FU.setTranslationFromFloats(0, 0, 0), OU.e.RotationAxisToRef(UU, jU, FU), this._rotateWithMatrix(FU, eU, nU)
      }
      setAxisAngle(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === eU) {
          const FU = VU._TmpQuat;
          return OU.g.RotationAxisToRef(UU, jU, FU), void this.setRotationQuaternion(FU, eU, nU)
        }
        const FU = VU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(FU, nU)) return;
        const pU = VU._TmpMats[1];
        OU.e.RotationAxisToRef(UU, jU, pU), FU.multiplyToRef(pU, pU), this._rotateWithMatrix(pU, eU, nU)
      }
      setRotation(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(UU.y, UU.x, UU.z, jU, eU)
      }
      setRotationQuaternion(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jU) return this._decompose(), this._localRotation.Ix(UU), void this._markAsDirtyAndCompose();
        const nU = VU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(nU, eU)) return;
        const FU = VU._TmpMats[1];
        OU.e.FromQuaternionToRef(UU, FU), nU.multiplyToRef(FU, FU), this._rotateWithMatrix(FU, jU, eU)
      }
      setRotationMatrix(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jU) {
          const nU = VU._TmpQuat;
          return OU.g.FromRotationMatrixToRef(UU, nU), void this.setRotationQuaternion(nU, jU, eU)
        }
        const nU = VU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(nU, eU)) return;
        const FU = VU._TmpMats[1];
        FU.Ix(UU), nU.multiplyToRef(UU, FU), this._rotateWithMatrix(FU, jU, eU)
      }
      _rotateWithMatrix(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = this.getLocalMatrix(),
          FU = nU.m[12],
          OU = nU.m[13],
          pU = nU.m[14],
          KU = this.getParent(),
          TU = VU._TmpMats[3],
          wU = VU._TmpMats[4];
        KU && 1 == jU ? (eU ? (TU.Ix(eU.getWorldMatrix()), KU.getAbsoluteMatrix().multiplyToRef(TU, TU)) : TU.Ix(KU.getAbsoluteMatrix()), wU.Ix(TU), wU.invert(), nU.multiplyToRef(TU, nU), nU.multiplyToRef(UU, nU), nU.multiplyToRef(wU, nU)) : 1 == jU && eU ? (TU.Ix(eU.getWorldMatrix()), wU.Ix(TU), wU.invert(), nU.multiplyToRef(TU, nU), nU.multiplyToRef(UU, nU), nU.multiplyToRef(wU, nU)) : nU.multiplyToRef(UU, nU), nU.setTranslationFromFloats(FU, OU, pU), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(UU, jU) {
        const eU = VU._TmpMats[2];
        return UU.Ix(this.getAbsoluteMatrix()), jU ? (UU.multiplyToRef(jU.getWorldMatrix(), UU), OU.e.ScalingToRef(jU.Iu.x, jU.Iu.y, jU.Iu.z, eU)) : OU.e.IdentityToRef(eU), UU.invert(), !isNaN(UU.m[0]) && (eU.multiplyAtIndex(0, this._scalingDeterminant), UU.multiplyToRef(eU, UU), !0)
      }
      jR() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.s.Zero();
        return this.getPositionToRef(UU, jU, eU), eU
      }
      getPositionToRef() {
        let UU = arguments.length > 1 ? arguments[1] : void 0,
          jU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const UU = this.getLocalMatrix();
          jU.x = UU.m[12], jU.y = UU.m[13], jU.z = UU.m[14]
        } else {
          const eU = VU._TmpMats[0].Ix(this.getAbsoluteMatrix());
          UU && eU.multiplyToRef(UU.getWorldMatrix(), eU), jU.x = eU.m[12], jU.y = eU.m[13], jU.z = eU.m[14]
        }
      }
      getAbsolutePosition() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const jU = OU.s.Zero();
        return this.getPositionToRef(1, UU, jU), jU
      }
      getAbsolutePositionToRef(UU, jU) {
        this.getPositionToRef(1, UU, jU)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Ix(this._localMatrix);
          const UU = this._skeleton.getPoseMatrix();
          UU && this._absoluteMatrix.multiplyToRef(UU, this._absoluteMatrix)
        }
        const UU = this.children,
          jU = UU.length;
        for (let eU = 0; eU < jU; eU++) UU[eU].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      QnU(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.s.Zero();
        return this.getDirectionToRef(UU, jU, eU), eU
      }
      getDirectionToRef(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = VU._TmpMats[0].Ix(this.getAbsoluteMatrix());
        jU && nU.multiplyToRef(jU.getWorldMatrix(), nU), OU.s.TransformNormalToRef(UU, nU, eU), eU.normalize()
      }
      getRotation() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.s.Zero();
        return this.getRotationToRef(UU, jU, eU), eU
      }
      getRotationToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = VU._TmpQuat;
        this.getRotationQuaternionToRef(UU, jU, nU), nU.toEulerAnglesToRef(eU)
      }
      getRotationQuaternion() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.g.Identity();
        return this.getRotationQuaternionToRef(UU, jU, eU), eU
      }
      getRotationQuaternionToRef() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), jU.Ix(this._localRotation);
        else {
          const eU = VU._TmpMats[0],
            nU = this.getAbsoluteMatrix();
          UU ? nU.multiplyToRef(UU.getWorldMatrix(), eU) : eU.Ix(nU), eU.multiplyAtIndex(0, this._scalingDeterminant), eU.multiplyAtIndex(1, this._scalingDeterminant), eU.multiplyAtIndex(2, this._scalingDeterminant), eU.decompose(void 0, jU, void 0)
        }
      }
      getRotationMatrix() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 ? arguments[1] : void 0;
        const eU = OU.e.Identity();
        return this.getRotationMatrixToRef(UU, jU, eU), eU
      }
      getRotationMatrixToRef() {
        let UU = arguments.length > 1 ? arguments[1] : void 0,
          jU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(jU);
        else {
          const eU = VU._TmpMats[0],
            nU = this.getAbsoluteMatrix();
          UU ? nU.multiplyToRef(UU.getWorldMatrix(), eU) : eU.Ix(nU), eU.multiplyAtIndex(0, this._scalingDeterminant), eU.multiplyAtIndex(1, this._scalingDeterminant), eU.multiplyAtIndex(2, this._scalingDeterminant), eU.getRotationMatrixToRef(jU)
        }
      }
      getAbsolutePositionFromLocal(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.s.Zero();
        return this.getAbsolutePositionFromLocalToRef(UU, jU, eU), eU
      }
      getAbsolutePositionFromLocalToRef(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = VU._TmpMats[0].Ix(this.getAbsoluteMatrix());
        jU && nU.multiplyToRef(jU.getWorldMatrix(), nU), OU.s.TransformCoordinatesToRef(UU, nU, eU)
      }
      getLocalPositionFromAbsolute(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eU = OU.s.Zero();
        return this.getLocalPositionFromAbsoluteToRef(UU, jU, eU), eU
      }
      getLocalPositionFromAbsoluteToRef(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        const nU = VU._TmpMats[0].Ix(this.getAbsoluteMatrix());
        jU && nU.multiplyToRef(jU.getWorldMatrix(), nU), nU.invert(), OU.s.TransformCoordinatesToRef(UU, nU, eU)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const UU = this._skeleton.bones.indexOf(this);
        if (-1 !== UU && this._skeleton.bones.splice(UU, 1), this._parentNode && this._parentNode.children) {
          const UU = this._parentNode.children,
            jU = UU.indexOf(this); - 1 !== jU && UU.splice(jU, 1)
        }
        super.dispose()
      }
    }
    VU._TmpVecs = (0, IU.b)(2, OU.s.Zero), VU._TmpQuat = OU.g.Identity(), VU._TmpMats = (0, IU.b)(5, OU.e.Identity), (YU = VU.prototype).copyAnimationRange ?? (YU.copyAnimationRange = (0, hU.j)("Bone", "copyAnimationRange"));
    var yU = eU(43666);
    let iU = !1;
    var gU = eU(43522),
      QU = eU(43900),
      CU = eU(43910),
      mU = eU(43907),
      kU = eU(43712);

    function sU(UU, jU) {
      const eU = (0, lU.u)(0, 1);
      qU.g.LerpToRef(jU.color1, jU.color2, eU, UU.color)
    }

    function bU(UU, jU) {
      jU.colorDead.subtractToRef(UU.color, jU._colorDiff), jU._colorDiff.scaleToRef(1 / UU.lifeTime, UU.colorStep)
    }

    function MU(UU, jU) {
      UU._properties.currentColorGradient = jU._colorGradients[0], UU._properties.currentColorGradient.getColorToRef(UU.color), UU._properties.currentColor1.Ix(UU.color), jU._colorGradients.length > 1 ? jU._colorGradients[1].getColorToRef(UU._properties.currentColor2) : UU._properties.currentColor2.Ix(UU.color)
    }

    function xU(UU, jU) {
      const eU = jU._colorGradients;
      nU.i.GetCurrentGradient(jU._ratio, eU, ((jU, eU, nU) => {
        jU !== UU._properties.currentColorGradient && (UU._properties.currentColor1.Ix(UU._properties.currentColor2), eU.getColorToRef(UU._properties.currentColor2), UU._properties.currentColorGradient = jU), qU.g.LerpToRef(UU._properties.currentColor1, UU._properties.currentColor2, nU, UU.color), UU.color.a < 0 && (UU.color.a = 0)
      }))
    }

    function vU(UU, jU) {
      UU.colorStep.scaleToRef(jU._scaledUpdateSpeed, jU._scaledColorStep), UU.color.addInPlace(jU._scaledColorStep), UU.color.a < 0 && (UU.color.a = 0)
    }

    function PU(UU, jU) {
      nU.i.GetCurrentGradient(jU._ratio, jU._angularSpeedGradients, ((jU, eU, nU) => {
        jU !== UU._properties.currentAngularSpeedGradient && (UU._properties.currentAngularSpeed1 = UU._properties.currentAngularSpeed2, UU._properties.currentAngularSpeed2 = eU.getFactor(), UU._properties.currentAngularSpeedGradient = jU), UU.angularSpeed = (0, lU.p)(UU._properties.currentAngularSpeed1, UU._properties.currentAngularSpeed2, nU)
      }))
    }

    function dU(UU, jU) {
      UU.angle += UU.angularSpeed * jU._scaledUpdateSpeed
    }

    function Uj(UU, jU) {
      jU.particleEmitterType.startDirectionFunction(jU._emitterWorldMatrix, UU.direction, UU, jU.isLocal, jU._emitterInverseWorldMatrix)
    }

    function jj(UU, jU) {
      jU.startDirectionFunction(jU._emitterWorldMatrix, UU.direction, UU, jU.isLocal)
    }

    function ej(UU, jU) {
      UU._properties.currentVelocityGradient = jU._velocityGradients[0], UU._properties.currentVelocity1 = UU._properties.currentVelocityGradient.getFactor(), jU._velocityGradients.length > 1 ? UU._properties.currentVelocity2 = jU._velocityGradients[1].getFactor() : UU._properties.currentVelocity2 = UU._properties.currentVelocity1
    }

    function nj(UU, jU) {
      UU._properties.currentLimitVelocityGradient = jU._limitVelocityGradients[0], UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocityGradient.getFactor(), jU._limitVelocityGradients.length > 1 ? UU._properties.currentLimitVelocity2 = jU._limitVelocityGradients[1].getFactor() : UU._properties.currentLimitVelocity2 = UU._properties.currentLimitVelocity1
    }

    function Fj(UU, jU) {
      nU.i.GetCurrentGradient(jU._ratio, jU._velocityGradients, ((jU, eU, nU) => {
        jU !== UU._properties.currentVelocityGradient && (UU._properties.currentVelocity1 = UU._properties.currentVelocity2, UU._properties.currentVelocity2 = eU.getFactor(), UU._properties.currentVelocityGradient = jU), UU._properties.directionScale *= (0, lU.p)(UU._properties.currentVelocity1, UU._properties.currentVelocity2, nU)
      }))
    }

    function Oj(UU, jU) {
      nU.i.GetCurrentGradient(jU._ratio, jU._limitVelocityGradients, ((eU, nU, FU) => {
        eU !== UU._properties.currentLimitVelocityGradient && (UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocity2, UU._properties.currentLimitVelocity2 = nU.getFactor(), UU._properties.currentLimitVelocityGradient = eU);
        const OU = (0, lU.p)(UU._properties.currentLimitVelocity1, UU._properties.currentLimitVelocity2, FU);
        UU.direction.length() > OU && UU.direction.scaleInPlace(jU.limitVelocityDamping)
      }))
    }

    function pj(UU) {
      UU.direction.scaleToRef(UU._properties.directionScale, UU._properties.scaledDirection)
    }

    function Kj(UU, jU) {
      jU.particleEmitterType.startPositionFunction(jU._emitterWorldMatrix, UU.position, UU, jU.isLocal)
    }

    function Tj(UU, jU) {
      jU.startPositionFunction(jU._emitterWorldMatrix, UU.position, UU, jU.isLocal)
    }

    function wj(UU, jU) {
      UU._properties.localPosition ? UU._properties.localPosition.Ix(UU.position) : UU._properties.localPosition = UU.position.clone(), OU.s.TransformCoordinatesToRef(UU._properties.localPosition, jU._emitterWorldMatrix, UU.position)
    }

    function qj(UU, jU) {
      jU.isLocal && UU._properties.localPosition ? (UU._properties.localPosition.addInPlace(UU._properties.scaledDirection), OU.s.TransformCoordinatesToRef(UU._properties.localPosition, jU._emitterWorldMatrix, UU.position)) : UU.position.addInPlace(UU._properties.scaledDirection)
    }

    function uj(UU, jU) {
      UU._properties.currentDragGradient = jU._dragGradients[0], UU._properties.currentDrag1 = UU._properties.currentDragGradient.getFactor(), jU._dragGradients.length > 1 ? UU._properties.currentDrag2 = jU._dragGradients[1].getFactor() : UU._properties.currentDrag2 = UU._properties.currentDrag1
    }

    function Aj(UU, jU) {
      nU.i.GetCurrentGradient(jU._ratio, jU._dragGradients, ((jU, eU, nU) => {
        jU !== UU._properties.currentDragGradient && (UU._properties.currentDrag1 = UU._properties.currentDrag2, UU._properties.currentDrag2 = eU.getFactor(), UU._properties.currentDragGradient = jU);
        const FU = (0, lU.p)(UU._properties.currentDrag1, UU._properties.currentDrag2, nU);
        UU._properties.scaledDirection.scaleInPlace(1 - FU)
      }))
    }

    function lj(UU, jU) {
      UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2 ? (UU._properties.randomNoiseCoordinates1.ceU(Math.random(), Math.random(), Math.random()), UU._properties.randomNoiseCoordinates2.ceU(Math.random(), Math.random(), Math.random())) : (UU._properties.randomNoiseCoordinates1 = new OU.s(Math.random(), Math.random(), Math.random()), UU._properties.randomNoiseCoordinates2 = new OU.s(Math.random(), Math.random(), Math.random()))
    }

    function Jj(UU, jU) {
      const eU = jU._noiseTextureData,
        nU = jU._noiseTextureSize;
      if (eU && nU && UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2) {
        const FU = jU._fetchR(UU._properties.randomNoiseCoordinates1.x, UU._properties.randomNoiseCoordinates1.y, nU.width, nU.height, eU),
          pU = jU._fetchR(UU._properties.randomNoiseCoordinates1.z, UU._properties.randomNoiseCoordinates2.x, nU.width, nU.height, eU),
          KU = jU._fetchR(UU._properties.randomNoiseCoordinates2.y, UU._properties.randomNoiseCoordinates2.z, nU.width, nU.height, eU),
          TU = OU.n.mN[0],
          wU = OU.n.mN[1];
        TU.ceU((2 * FU - 1) * jU.noiseStrength.x, (2 * pU - 1) * jU.noiseStrength.y, (2 * KU - 1) * jU.noiseStrength.z), TU.scaleToRef(jU._tempScaledUpdateSpeed, wU), UU.direction.addInPlace(wU)
      }
    }

    function Wj(UU, jU) {
      jU.gravity.scaleToRef(jU._tempScaledUpdateSpeed, jU._scaledGravity), UU.direction.addInPlace(jU._scaledGravity)
    }

    function aj(UU, jU) {
      UU.size = (0, lU.u)(jU.minSize, jU.maxSize), UU.scale.ceU((0, lU.u)(jU.minScaleX, jU.maxScaleX), (0, lU.u)(jU.minScaleY, jU.maxScaleY))
    }

    function zj(UU, jU) {
      UU._properties.currentSizeGradient = jU._sizeGradients[0], UU._properties.currentSize1 = UU._properties.currentSizeGradient.getFactor(), UU.size = UU._properties.currentSize1, jU._sizeGradients.length > 1 ? UU._properties.currentSize2 = jU._sizeGradients[1].getFactor() : UU._properties.currentSize2 = UU._properties.currentSize1, UU.scale.ceU((0, lU.u)(jU.minScaleX, jU.maxScaleX), (0, lU.u)(jU.minScaleY, jU.maxScaleY))
    }

    function fj(UU, jU) {
      const eU = jU._actualFrame / jU.targetStopDuration;
      nU.i.GetCurrentGradient(eU, jU._startSizeGradients, ((eU, nU, FU) => {
        eU !== jU._currentStartSizeGradient && (jU._currentStartSize1 = jU._currentStartSize2, jU._currentStartSize2 = nU.getFactor(), jU._currentStartSizeGradient = eU);
        const OU = (0, lU.p)(jU._currentStartSize1, jU._currentStartSize2, FU);
        UU.scale.scaleInPlace(OU)
      }))
    }

    function tj(UU, jU) {
      nU.i.GetCurrentGradient(jU._ratio, jU._sizeGradients, ((jU, eU, nU) => {
        jU !== UU._properties.currentSizeGradient && (UU._properties.currentSize1 = UU._properties.currentSize2, UU._properties.currentSize2 = eU.getFactor(), UU._properties.currentSizeGradient = jU), UU.size = (0, lU.p)(UU._properties.currentSize1, UU._properties.currentSize2, nU)
      }))
    }

    function Hj(UU, jU) {
      UU.remapData = new OU.t(0, 1, 0, 1)
    }

    function Dj(UU, jU) {
      jU._colorRemapGradients && jU._colorRemapGradients.length > 0 && nU.i.GetCurrentGradient(jU._ratio, jU._colorRemapGradients, ((jU, eU, nU) => {
        const FU = (0, lU.p)(jU.factor1, eU.factor1, nU),
          OU = (0, lU.p)(jU.factor2, eU.factor2, nU);
        UU.remapData.x = FU, UU.remapData.y = OU - FU
      })), jU._alphaRemapGradients && jU._alphaRemapGradients.length > 0 && nU.i.GetCurrentGradient(jU._ratio, jU._alphaRemapGradients, ((jU, eU, nU) => {
        const FU = (0, lU.p)(jU.factor1, eU.factor1, nU),
          OU = (0, lU.p)(jU.factor2, eU.factor2, nU);
        UU.remapData.z = FU, UU.remapData.w = OU - FU
      }))
    }

    function Rj(UU, jU) {
      const eU = (0, lU.e)(jU._actualFrame / jU.targetStopDuration);
      nU.i.GetCurrentGradient(eU, jU._lifeTimeGradients, ((jU, nU) => {
        const FU = jU,
          OU = nU,
          pU = FU.getFactor(),
          KU = OU.getFactor(),
          TU = (eU - FU.gradient) / (OU.gradient - FU.gradient);
        UU.lifeTime = (0, lU.p)(pU, KU, TU)
      })), jU._emitPower = (0, lU.u)(jU.minEmitPower, jU.maxEmitPower)
    }

    function Lj(UU, jU) {
      UU.lifeTime = (0, lU.u)(jU.minLifeTime, jU.maxLifeTime), jU._emitPower = (0, lU.u)(jU.minEmitPower, jU.maxEmitPower)
    }

    function Sj(UU, jU) {
      0 === jU._emitPower ? (UU._properties.initialDirection ? UU._properties.initialDirection.Ix(UU.direction) : UU._properties.initialDirection = UU.direction.clone(), UU.direction.set(0, 0, 0)) : (UU._properties.initialDirection = null, UU.direction.scaleInPlace(jU._emitPower)), UU.direction.addInPlace(jU._inheritedVelocityOffset)
    }

    function cj(UU, jU) {
      UU.angularSpeed = (0, lU.u)(jU.minAngularSpeed, jU.maxAngularSpeed), UU.angle = (0, lU.u)(jU.minInitialRotation, jU.maxInitialRotation)
    }

    function Nj(UU, jU) {
      UU._properties.currentAngularSpeedGradient = jU._angularSpeedGradients[0], UU.angularSpeed = UU._properties.currentAngularSpeedGradient.getFactor(), UU._properties.currentAngularSpeed1 = UU.angularSpeed, jU._angularSpeedGradients.length > 1 ? UU._properties.currentAngularSpeed2 = jU._angularSpeedGradients[1].getFactor() : UU._properties.currentAngularSpeed2 = UU._properties.currentAngularSpeed1, UU.angle = (0, lU.u)(jU.minInitialRotation, jU.maxInitialRotation)
    }

    function Xj(UU, jU) {
      UU._properties.initialStartSpriteCellId = jU.startSpriteCellID, UU._properties.initialEndSpriteCellId = jU.endSpriteCellID, UU._properties.initialSpriteCellLoop = jU.spriteCellLoop
    }

    function oj(UU, jU) {
      UU.previousItem = jU.previousItem, UU.nextItem = jU, jU.previousItem && (jU.previousItem.nextItem = UU), jU.previousItem = UU
    }

    function Ej(UU, jU) {
      UU.previousItem = jU, UU.nextItem = jU.nextItem, jU.nextItem && (jU.nextItem.previousItem = UU), jU.nextItem = UU
    }

    function Bj(UU) {
      UU.previousItem && (UU.previousItem.nextItem = UU.nextItem), UU.nextItem && (UU.nextItem.previousItem = UU.previousItem)
    }
    var Zj = eU(43955);
    class rj extends LU {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(UU) {
        this._startDirectionFunction !== UU && (this._startDirectionFunction = UU, this._directionCreation.process = UU ? jj : Uj)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(UU) {
        this._startPositionFunction !== UU && (this._startPositionFunction = UU, this._positionCreation.process = UU ? Tj : Kj)
      }
      set onDispose(UU) {
        this._onDisposeObserver && this.l_.remove(this._onDisposeObserver), this._onDisposeObserver = this.l_.add(UU)
      }
      get Qv() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(UU) {
        this._useRampGradients !== UU && (this._useRampGradients = UU, this._resetEffect(), UU ? (this._rampCreation = {
          process: Hj,
          previousItem: null,
          nextItem: null
        }, Ej(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Dj,
          previousItem: null,
          nextItem: null
        }, Ej(this._remapGradientProcessing, this._gravityProcessing))) : (Bj(this._rampCreation), Bj(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(UU) {
        this._isLocal !== UU && (this._isLocal = UU, UU ? (this._isLocalCreation = {
          process: wj,
          previousItem: null,
          nextItem: null
        }, Ej(this._isLocalCreation, this._positionCreation)) : Bj(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(UU) {
        this._animationSheetEnabled !== UU && (this._animationSheetEnabled = UU, UU ? (this._sheetCreation = {
          process: Xj,
          previousItem: null,
          nextItem: null
        }, Ej(this._sheetCreation, this._colorDeadCreation)) : Bj(this._sheetCreation), this._reset())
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[UU]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[UU] ?? this._customWrappers[0]
      }
      setCustomEffect(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[jU] = new QU.d(this._engine), this._customWrappers[jU].effect = UU, this._customWrappers[jU].drawContext && (this._customWrappers[jU].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new FU.e), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(UU) {
        if (this.noiseTexture !== UU) {
          if (this._noiseTexture = UU, !UU) return Bj(this._noiseCreation), void Bj(this._noiseProcessing);
          this._noiseCreation = {
            process: lj,
            previousItem: null,
            nextItem: null
          }, Ej(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Jj,
            previousItem: null,
            nextItem: null
          }, Ej(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          wU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        iU || (iU = !0, rU(yU.f, VU)), (0, gU.b)(), super(UU), this._emitterInverseWorldMatrix = OU.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new OU.s, this.l_ = new FU.e, this.onStoppedObservable = new FU.e, this.onStartedObservable = new FU.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new qU.g(0, 0, 0, 0), this._colorDiff = new qU.g(0, 0, 0, 0), this._scaledGravity = OU.s.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = UU => {}, this.recycleParticle = UU => {
          const jU = this._particles.pop();
          jU !== UU && jU.copyTo(UU), jU.metadata = null, this._stockParticles.push(jU)
        }, this._createParticle = () => {
          let UU;
          return 0 !== this._stockParticles.length ? (UU = this._stockParticles.pop(), UU._reset()) : UU = new cU(this), this._prepareParticle(UU), UU
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = jU, this._epsilon = KU, eU && "Scene" !== eU.getClassName() ? (this._engine = eU, this.defaultProjectionMatrix = OU.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = eU || TU.b.LastCreatedScene, this._engine = this._scene.ZH(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.cX.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: Lj,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Kj,
          previousItem: null,
          nextItem: null
        }, Ej(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: Uj,
          previousItem: null,
          nextItem: null
        }, Ej(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Sj,
          previousItem: null,
          nextItem: null
        }, Ej(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: aj,
          previousItem: null,
          nextItem: null
        }, Ej(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: cj,
          previousItem: null,
          nextItem: null
        }, Ej(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: sU,
          previousItem: null,
          nextItem: null
        }, Ej(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: bU,
          previousItem: null,
          nextItem: null
        }, Ej(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, wU || (this._colorProcessing = {
          process: vU,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: dU,
          previousItem: null,
          nextItem: null
        }, Ej(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: pj,
          previousItem: null,
          nextItem: null
        }, Ej(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: qj,
          previousItem: null,
          nextItem: null
        }, Ej(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: Wj,
          previousItem: null,
          nextItem: null
        }, Ej(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = pU, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new QU.d(this._engine)
        }, this._customWrappers[0].effect = nU, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new uU.c, this.updateFunction = UU => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((UU => {
            this._noiseTextureData = UU
          })));
          const jU = UU === this._particles;
          for (let eU = 0; eU < UU.length; eU++) {
            const nU = UU[eU];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const FU = nU.age;
            if (nU.age += this._tempScaledUpdateSpeed, nU.age > nU.lifeTime) {
              const UU = nU.age - FU,
                jU = nU.lifeTime - FU;
              this._tempScaledUpdateSpeed = jU * this._tempScaledUpdateSpeed / UU, nU.age = nU.lifeTime
            }
            this._ratio = nU.age / nU.lifeTime, nU._properties.directionScale = this._tempScaledUpdateSpeed;
            let OU = this._updateQueueStart;
            for (; OU;) OU.process(nU, this), OU = OU.nextItem;
            if (this._isAnimationSheetEnabled && !wU && nU.updateCellIndex(), nU._inheritParticleInfoToSubEmitters(), nU.age >= nU.lifeTime) {
              if (this._emitFromParticle(nU), nU._properties.attachedSubEmitters) {
                for (const UU of nU._properties.attachedSubEmitters) UU.particleSystem.disposeOnStop = !0, UU.particleSystem.stop();
                nU._properties.attachedSubEmitters = null
              }
              this.recycleParticle(nU), jU && eU--
            } else;
          }
        }
      }
      serialize(UU) {
        throw new Error("Method not implemented.")
      }
      clone(UU, jU) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Rj : this._lifeTimeCreation.process = Lj
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: fj,
          previousItem: null,
          nextItem: null
        }, Ej(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Bj(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(UU) {
        this.targetStopDuration !== UU && (this._targetStopDuration = UU, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(UU, jU, eU) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, UU, jU, eU), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(UU) {
        return this._removeFactorGradient(this._lifeTimeGradients, UU), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(UU, jU, eU) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = zj, this._sizeGradientProcessing = {
          process: tj,
          previousItem: null,
          nextItem: null
        }, oj(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, UU, jU, eU), this
      }
      removeSizeGradient(UU) {
        return this._removeFactorGradient(this._sizeGradients, UU), 0 === this._sizeGradients?.length && (Bj(this._sizeGradientProcessing), this._sizeCreation.process = aj), this
      }
      addColorRemapGradient(UU, jU, eU) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, UU, jU, eU), this
      }
      removeColorRemapGradient(UU) {
        return this._removeFactorGradient(this._colorRemapGradients, UU), this
      }
      addAlphaRemapGradient(UU, jU, eU) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, UU, jU, eU), this
      }
      removeAlphaRemapGradient(UU) {
        return this._removeFactorGradient(this._alphaRemapGradients, UU), this
      }
      addAngularSpeedGradient(UU, jU, eU) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Nj, this._angularSpeedGradientProcessing = {
          process: PU,
          previousItem: null,
          nextItem: null
        }, oj(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, UU, jU, eU), this
      }
      removeAngularSpeedGradient(UU) {
        return this._removeFactorGradient(this._angularSpeedGradients, UU), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = cj, Bj(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(UU, jU, eU) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: ej,
          previousItem: null,
          nextItem: null
        }, Ej(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Fj,
          previousItem: null,
          nextItem: null
        }, oj(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, UU, jU, eU), this
      }
      removeVelocityGradient(UU) {
        return this._removeFactorGradient(this._velocityGradients, UU), 0 === this._velocityGradients?.length && (Bj(this._velocityCreation), Bj(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(UU, jU, eU) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: nj,
          previousItem: null,
          nextItem: null
        }, Ej(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Oj,
          previousItem: null,
          nextItem: null
        }, Ej(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, UU, jU, eU), this
      }
      removeLimitVelocityGradient(UU) {
        return this._removeFactorGradient(this._limitVelocityGradients, UU), 0 === this._limitVelocityGradients?.length && (Bj(this._limitVelocityCreation), Bj(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(UU, jU, eU) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: uj,
          previousItem: null,
          nextItem: null
        }, oj(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Aj,
          previousItem: null,
          nextItem: null
        }, oj(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, UU, jU, eU), this
      }
      removeDragGradient(UU) {
        return this._removeFactorGradient(this._dragGradients, UU), 0 === this._dragGradients?.length && (Bj(this._dragCreation), Bj(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(UU, jU, eU) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, UU, jU, eU), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(UU) {
        return this._removeFactorGradient(this._startSizeGradients, UU), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const UU = new Uint8Array(4 * this._rawTextureWidth),
          jU = qU.n.Color3[0];
        for (let eU = 0; eU < this._rawTextureWidth; eU++) {
          const FU = eU / this._rawTextureWidth;
          nU.i.GetCurrentGradient(FU, this._rampGradients, ((nU, FU, OU) => {
            qU.c.LerpToRef(nU.color, FU.color, OU, jU), UU[4 * eU] = 255 * jU.r, UU[4 * eU + 1] = 255 * jU.g, UU[4 * eU + 2] = 255 * jU.b, UU[4 * eU + 3] = 255
          }))
        }
        this._rampGradientsTexture = KU.c.CreateRGBATexture(UU, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((UU, jU) => UU.gradient < jU.gradient ? -1 : UU.gradient > jU.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(UU, jU) {
        this._rampGradients || (this._rampGradients = []);
        const eU = new nU.g(UU, jU);
        return this._rampGradients.push(eU), this._syncRampGradientTexture(), this
      }
      removeRampGradient(UU) {
        return this._removeGradientAndTexture(UU, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(UU, jU, eU) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = MU, this._colorProcessing.process = xU);
        const FU = new nU.e(UU, jU, eU);
        return this._colorGradients.push(FU), this._colorGradients.sort(((UU, jU) => UU.gradient < jU.gradient ? -1 : UU.gradient > jU.gradient ? 1 : 0)), this
      }
      removeColorGradient(UU) {
        if (!this._colorGradients) return this;
        let jU = 0;
        for (const eU of this._colorGradients) {
          if (eU.gradient === UU) {
            this._colorGradients.splice(jU, 1);
            break
          }
          jU++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = sU, this._colorProcessing.process = vU), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const UU of this._drawWrappers)
            if (UU)
              for (const jU of UU) jU?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(UU, jU, eU, nU, FU) {
        return FU[4 * (((UU = .5 * Math.abs(UU) + .5) * eU % eU | 0) + ((jU = .5 * Math.abs(jU) + .5) * nU % nU | 0) * eU)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const UU = this._engine,
          jU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * jU), this._vertexBuffer = new pU.e(UU, this._vertexData, !0, jU);
        let eU = 0;
        const nU = this._vertexBuffer.createVertexBuffer(pU.l.PositionKind, eU, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[pU.l.PositionKind] = nU, eU += 3;
        const FU = this._vertexBuffer.createVertexBuffer(pU.l.ColorKind, eU, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[pU.l.ColorKind] = FU, eU += 4;
        const OU = this._vertexBuffer.createVertexBuffer("angle", eU, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = OU, eU += 1;
        const KU = this._vertexBuffer.createVertexBuffer("size", eU, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = KU, eU += 2, this._isAnimationSheetEnabled) {
          const UU = this._vertexBuffer.createVertexBuffer("cellIndex", eU, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = UU, eU += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const UU = this._vertexBuffer.createVertexBuffer("direction", eU, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = UU, eU += 3
        }
        if (this._useRampGradients) {
          const UU = this._vertexBuffer.createVertexBuffer("remapData", eU, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = UU, eU += 4
        }
        let TU;
        if (this._useInstancing) {
          const jU = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new pU.e(UU, jU, !1, 2), TU = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else TU = this._vertexBuffer.createVertexBuffer("offset", eU, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = TU, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const UU = [],
          jU = [];
        let eU = 0;
        for (let nU = 0; nU < this._capacity; nU++) UU.push(eU), UU.push(eU + 1), UU.push(eU + 2), UU.push(eU), UU.push(eU + 2), UU.push(eU + 3), jU.push(eU, eU + 1, eU + 1, eU + 2, eU + 2, eU + 3, eU + 3, eU, eU, eU + 3), eU += 4;
        this._indexBuffer = this._engine.createIndexBuffer(UU), this._linesIndexBuffer = this._engine.createIndexBuffer(jU)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (UU) return this.startDelay = UU, void setTimeout((() => {
          this.start(0)
        }), UU);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const UU = this.noiseTexture;
          if (UU && UU.onGeneratedObservable) UU.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let jU = 0; jU < this.preWarmCycles; jU++) this.animate(!0), UU.render()
            }))
          }));
          else
            for (let jU = 0; jU < this.preWarmCycles; jU++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(UU))
      }
      _postStop(UU) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(UU, jU, eU, nU) {
        let FU = UU * this._vertexBufferSize;
        const pU = OU.n.mN[0].Ix(this._scene?.floatingOriginOffset || OU.s.ZeroReadOnly);
        if (this._vertexData[FU++] = jU.position.x + this.worldOffset.x - pU.x, this._vertexData[FU++] = jU.position.y + this.worldOffset.y - pU.y, this._vertexData[FU++] = jU.position.z + this.worldOffset.z - pU.z, this._vertexData[FU++] = jU.color.r, this._vertexData[FU++] = jU.color.g, this._vertexData[FU++] = jU.color.b, this._vertexData[FU++] = jU.color.a, this._vertexData[FU++] = jU.angle, this._vertexData[FU++] = jU.scale.x * jU.size, this._vertexData[FU++] = jU.scale.y * jU.size, this._isAnimationSheetEnabled && (this._vertexData[FU++] = jU.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[FU++] = jU.direction.x, this._vertexData[FU++] = jU.direction.y, this._vertexData[FU++] = jU.direction.z);
        else if (jU._properties.initialDirection) {
          let UU = jU._properties.initialDirection;
          this.isLocal && (OU.s.TransformNormalToRef(UU, this._emitterWorldMatrix, OU.n.mN[0]), UU = OU.n.mN[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[FU++] = UU.x, this._vertexData[FU++] = UU.y, this._vertexData[FU++] = UU.z
        } else {
          let UU = jU.direction;
          this.isLocal && (OU.s.TransformNormalToRef(UU, this._emitterWorldMatrix, OU.n.mN[0]), UU = OU.n.mN[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[FU++] = UU.x, this._vertexData[FU++] = UU.y, this._vertexData[FU++] = UU.z
        }
        this._useRampGradients && jU.remapData && (this._vertexData[FU++] = jU.remapData.x, this._vertexData[FU++] = jU.remapData.y, this._vertexData[FU++] = jU.remapData.z, this._vertexData[FU++] = jU.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === eU ? eU = this._epsilon : 1 === eU && (eU = 1 - this._epsilon), 0 === nU ? nU = this._epsilon : 1 === nU && (nU = 1 - this._epsilon)), this._vertexData[FU++] = eU, this._vertexData[FU] = nU)
      }
      _prepareParticle(UU) {}
      _createNewOnes(UU) {
        let jU;
        for (let eU = 0; eU < UU && this._particles.length !== this._capacity; eU++) {
          jU = this._createParticle(), this._particles.push(jU);
          let UU = this._createQueueStart;
          for (; UU;) UU.process(jU, this), UU = UU.nextItem;
          jU._inheritParticleInfoToSubEmitters()
        }
      }
      _update(UU) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const UU = this.emitter;
          this._emitterWorldMatrix = UU.getWorldMatrix()
        } else {
          const UU = this.emitter;
          this._emitterWorldMatrix = OU.e.Translation(UU.x, UU.y, UU.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(UU)
      }
      static _GetAttributeNamesOrOptions() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = [pU.l.PositionKind, pU.l.ColorKind, "angle", "offset", "size"];
        return UU && nU.push("cellIndex"), jU || nU.push("direction"), eU && nU.push("remapData"), nU
      }
      static _GetEffectCreationOptions() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, CU.e)(nU), UU && nU.push("particlesInfos"), jU && nU.push("logarithmicDepthConstant"), eU && (nU.push("vFogInfos"), nU.push("vFogColor")), nU
      }
      fillDefines(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, CU.n)(this, this._scene, UU), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && UU.push("#define FOG")), this._isAnimationSheetEnabled && UU.push("#define ANIMATESHEET"), this.useLogarithmicDepth && UU.push("#define LOGARITHMICDEPTH"), jU === LU.BLENDMODE_MULTIPLY && UU.push("#define BLENDMULTIPLYMODE"), this.isLocal && UU.push("#define LOCAL"), this._useRampGradients && UU.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (UU.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            UU.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            UU.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && UU.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            UU.push("#define BILLBOARDMODE_ALL")
        }
        eU && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), UU.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(UU, jU, eU) {
        jU.push(...rj._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), UU.push(...rj._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), eU.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, kU.e)(UU, this._imageProcessingConfigurationDefines), (0, kU.b)(eU, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(UU) {
        var jU;
        const eU = this._getCustomDrawWrapper(UU);
        if (eU?.effect) return eU;
        const nU = [];
        this.fillDefines(nU, UU);
        const OU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          pU = Zj.e._PrepareStringDefines(OU, nU),
          KU = pU ? Zj.e.GetConfiguration(OU) : void 0;
        let TU = this._drawWrappers[OU];
        TU || (TU = this._drawWrappers[OU] = [], 0 === OU || this._renderPassObserver || (this._renderPassObserver = ((jU = this._engine)._onReleaseRenderPassObservable ?? (jU._onReleaseRenderPassObservable = new FU.e)).add((UU => {
          const jU = this._drawWrappers[UU];
          if (jU) {
            for (const UU of jU) UU?.dispose();
            delete this._drawWrappers[UU]
          }
        }))));
        let wU = TU[UU];
        wU || (wU = new QU.d(this._engine), wU.drawContext && (wU.drawContext.useInstancing = this._useInstancing), TU[UU] = wU);
        const qU = nU.join("\n");
        if (wU.defines !== qU) {
          const UU = [],
            jU = [],
            eU = [];
          this.fillUniformsAttributesAndSamplerNames(jU, UU, eU), pU && (jU.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== KU?.defines.PREPASS_LOCAL_POSITION_INDEX && jU.push("inverseEmitterWM", "geometryWorldOffset")), wU.setEffect(this._engine.createEffect("particles", {
            attributes: UU,
            uniformsNames: jU,
            samplers: eU,
            defines: qU,
            shaderLanguage: this._shaderLanguage,
            multiTarget: pU,
            indexParameters: pU ? {
              buffersCount: KU?._mrtCount ?? 0
            } : void 0
          }, this._engine), qU)
        }
        return wU
      }
      _bindGeometryRendering(UU) {
        const jU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          eU = Zj.e.GetConfiguration(jU);
        if (!eU?._defines) return;
        UU.setFloat("objectId", 0), UU.setInt("meshBlendTag", 0);
        const nU = this._scene?.activeCamera;
        if (UU.setFloat2("cameraInfo", nU?.minZ ?? 0, nU?.maxZ ?? 1), this.isLocal && void 0 !== eU.defines.PREPASS_LOCAL_POSITION_INDEX) {
          UU.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const jU = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || OU.s.ZeroReadOnly, OU.n.mN[0]);
          UU.setVector3("geometryWorldOffset", jU)
        }
      }
      animate() {
        let UU, jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!jU && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (jU ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) UU = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const jU = this._calculateEmitRate();
            UU = jU * this._scaledUpdateSpeed | 0, this._newPartsExcess += jU * this._scaledUpdateSpeed - UU
          }
          if (this._newPartsExcess > 1 && (UU += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? UU = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(UU), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !jU) {
            let UU = 0;
            for (let jU = 0; jU < this._particles.length; jU++) {
              const eU = this._particles[jU];
              this._appendParticleVertices(UU, eU), UU += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  jU = this._particles.length;
                jU < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, jU * UU, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = jU, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let UU = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const jU = this._actualFrame / this.targetStopDuration;
          nU.i.GetCurrentGradient(jU, this._emitRateGradients, ((jU, eU, nU) => {
            jU !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = eU.getFactor(), this._currentEmitRateGradient = jU), UU = (0, lU.p)(this._currentEmitRate1, this._currentEmitRate2, nU)
          }))
        }
        return UU
      }
      _appendParticleVertices(UU, jU) {
        this._appendParticleVertex(UU++, jU, 0, 0), this._useInstancing || (this._appendParticleVertex(UU++, jU, 1, 0), this._appendParticleVertex(UU++, jU, 1, 1), this._appendParticleVertex(UU, jU, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !rj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([eU.e(402).then((() => eU(69035))), eU.e(397).then((() => eU(69043)))])) : await Promise.all([eU.e(392).then((() => eU(69051))), Promise.all([eU.e(387), eU.e(724)]).then((() => eU(69060)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== LU.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(LU.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(LU.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(UU) {
        const jU = this._getWrapper(UU),
          eU = jU.effect,
          nU = this._engine;
        nU.enableEffect(jU);
        const FU = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        eU.setTexture("diffuseSampler", this.particleTexture), eU.setMatrix("view", FU);
        const pU = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (eU.setMatrix("projection", pU), this._isAnimationSheetEnabled && this.particleTexture) {
          const UU = this.particleTexture.getBaseSize();
          eU.setFloat3("particlesInfos", this.spriteCellWidth / UU.width, this.spriteCellHeight / UU.height, this.spriteCellWidth / UU.width)
        }
        if (eU.setVector2("translationPivot", this.translationPivot), eU.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const UU = this._scene.activeCamera;
          eU.setVector3("eyePosition", UU.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), eU.setTexture("rampSampler", this._rampGradientsTexture));
        const KU = eU.defines;
        this._scene && ((0, CU.g)(eU, this, this._scene), this.applyFog && (0, mU.f)(this._scene, void 0, eU)), KU.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (FU.invertToRef(OU.n.Matrix[0]), eU.setMatrix("invView", OU.n.Matrix[0])), eU._multiTarget && this._bindGeometryRendering(eU), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? nU.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, eU) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, eU)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? nU.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, eU) : nU.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, eU), this.useLogarithmicDepth && this._scene && (0, mU.m)(KU, eU, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(eU), this._setEngineBasedOnBlendMode(UU), eU._multiTarget && Zj.e._BindZeroAlphaDiscard(nU, eU);
        let TU = !1;
        try {
          Zj.e._BindAttachmentsForEffect(nU, eU) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(eU), this._useInstancing ? this._scene?.forceWireframe ? nU.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : nU.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? nU.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : nU.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), TU = !0)
        } finally {
          Zj.e._RestoreAttachments(nU)
        }
        return TU ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const UU = this._engine;
        let jU;
        return UU.setState && (UU.setState(!1), this.forceDepthWrite && UU.setDepthWrite(!0)), jU = this.blendMode === LU.BLENDMODE_MULTIPLYADD ? this._render(LU.BLENDMODE_MULTIPLY) + this._render(LU.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), jU
      }
      _onDispose() {}
      dispose() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), UU && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), UU && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(jU, eU), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const UU = this._scene.cX.indexOf(this);
          UU > -1 && this._scene.cX.splice(UU, 1), this._scene._activeParticleSystems.dispose()
        }
        this.l_.notifyObservers(this), this.l_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    rj.ForceGLSL = !1;
    var Yj, Ij = eU(43576);
    ! function(UU) {
      UU[UU.ATTACHED = 0] = "ATTACHED", UU[UU.END = 1] = "END"
    }(Yj || (Yj = {}));
    class Gj {
      constructor(UU) {
        if (this.particleSystem = UU, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !UU.emitter || !UU.emitter.dispose) {
          const jU = (0, Ij.c)("BABYLON.AbstractMesh");
          UU.emitter = new jU("SubemitterSystemEmitter", UU.j_()), UU._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let UU = this.particleSystem.emitter;
        if (UU) {
          if (UU instanceof OU.s) UU = UU.clone();
          else if (-1 !== UU.getClassName().indexOf("Mesh")) {
            UU = new((0, Ij.c)("BABYLON.Mesh"))("", UU.j_()), UU.isVisible = !1
          }
        } else UU = new OU.s;
        const jU = new Gj(this.particleSystem.clone(this.particleSystem.name, UU));
        return jU.particleSystem.name += "Clone", jU.type = this.type, jU.inheritDirection = this.inheritDirection, jU.inheritedVelocityAmount = this.inheritedVelocityAmount, jU.particleSystem._disposeEmitterOnDispose = !0, jU.particleSystem.disposeOnStop = !0, jU
      }
      serialize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = {};
        return jU.type = this.type, jU.inheritDirection = this.inheritDirection, jU.inheritedVelocityAmount = this.inheritedVelocityAmount, jU.particleSystem = this.particleSystem.serialize(UU), jU
      }
      static _ParseParticleSystem(UU, jU, eU) {
        throw (0, hU.k)("ParseParticle")
      }
      static Parse(UU, jU, eU) {
        const nU = UU.particleSystem,
          FU = new Gj(Gj._ParseParticleSystem(nU, jU, eU, !0));
        return FU.type = UU.type, FU.inheritDirection = UU.inheritDirection, FU.inheritedVelocityAmount = UU.inheritedVelocityAmount, FU.particleSystem._isSubEmitter = !0, FU
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var hj = eU(43443),
      Vj = eU(43602);
    const yj = () => {};
    class ij {
      constructor() {
        this.particlePositionGenerator = yj, this.particleDestinationGenerator = yj, this.particleDirectionGenerator = yj
      }
      startDirectionFunction(UU, jU, eU, nU) {
        const FU = OU.n.mN[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== yj) this.particleDirectionGenerator(-1, eU, FU);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== yj) {
          this.particleDestinationGenerator(-1, eU, FU);
          const UU = OU.n.mN[1];
          FU.subtractToRef(eU.position, UU), UU.scaleToRef(1 / eU.lifeTime, FU)
        } else FU.set(0, 0, 0);
        nU ? jU.Ix(FU) : OU.s.TransformNormalToRef(FU, UU, jU)
      }
      startPositionFunction(UU, jU, eU, nU) {
        const FU = OU.n.mN[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== yj ? this.particlePositionGenerator(-1, eU, FU) : FU.set(0, 0, 0), nU ? jU.Ix(FU) : OU.s.TransformCoordinatesToRef(FU, UU, jU)
      }
      clone() {
        const UU = new ij;
        return AU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {}
      buildUniformLayout(UU) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.particlePositionGenerator = this.particlePositionGenerator, UU.particleDestinationGenerator = this.particleDestinationGenerator, UU
      }
      parse(UU) {
        UU.particlePositionGenerator && (this.particlePositionGenerator = UU.particlePositionGenerator), UU.particleDestinationGenerator && (this.particleDestinationGenerator = UU.particleDestinationGenerator)
      }
    }
    const gj = OU.s.Zero(),
      Qj = OU.s.Zero(),
      Cj = OU.s.Zero();
    class mj {
      constructor() {
        this.strength = 0, this.position = OU.s.Zero()
      }
      _processParticle(UU, jU) {
        this.position.subtractToRef(UU.position, gj);
        const eU = gj.lengthSquared() + 1;
        gj.normalize().scaleToRef(this.strength / eU, Qj), Qj.scaleToRef(jU._tempScaledUpdateSpeed, Cj), UU.direction.addInPlace(Cj)
      }
      serialize() {
        return {
          position: this.position.DeU(),
          strength: this.strength
        }
      }
    }
    const kj = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class sj extends rj {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = UU => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const jU = Math.floor(Math.random() * this._subEmitters.length);
          for (const eU of this._subEmitters[jU])
            if (1 === eU.type) {
              const jU = eU.clone();
              UU._inheritParticleInfoToSubEmitter(jU), jU.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(jU.particleSystem), jU.particleSystem.start()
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
      set flowMap(UU) {
        this._flowMap !== UU && (this._flowMap = UU, this._flowMapUpdate && (Bj(this._flowMapUpdate), this._flowMapUpdate = null), UU && (this._flowMapUpdate = {
          process: UU => {
            const jU = this.j_()?.getTransformMatrix();
            this._flowMap._processParticle(UU, this.flowMapStrength * this._tempScaledUpdateSpeed, jU)
          },
          previousItem: null,
          nextItem: null
        }, Ej(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(UU) {
        super.addAttractor(UU), 1 === this._attractors.length && (this._attractorUpdate = {
          process: UU => {
            for (const jU of this._attractors) jU._processParticle(UU, this)
          },
          previousItem: null,
          nextItem: null
        }, Ej(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(UU) {
        super.removeAttractor(UU), 0 === this._attractors.length && this._attractorUpdate && Bj(this._attractorUpdate)
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(UU)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const UU of this.subEmitters) UU instanceof sj ? this._subEmitters.push([new Gj(UU)]) : UU instanceof Gj ? this._subEmitters.push([UU]) : UU instanceof Array && this._subEmitters.push(UU)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const UU of this.activeSubSystems) UU.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const UU = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== UU && this._rootParticleSystem.activeSubSystems.splice(UU, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(UU) {
        UU && this._stopSubEmitters()
      }
      _prepareParticle(UU) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const jU = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          UU._properties.attachedSubEmitters = [];
          for (const eU of jU)
            if (0 === eU.type) {
              const jU = eU.clone();
              UU._properties.attachedSubEmitters.push(jU), jU.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), UU && this.particles)
          for (const eU of this.particles)
            if (eU._properties.attachedSubEmitters)
              for (let UU = eU._properties.attachedSubEmitters.length - 1; UU >= 0; UU -= 1) eU._properties.attachedSubEmitters[UU].dispose();
        if (jU && this.activeSubSystems)
          for (let eU = this.activeSubSystems.length - 1; eU >= 0; eU -= 1) this.activeSubSystems[eU].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let UU = 0; UU < this._subEmitters.length; UU++)
            for (const jU of this._subEmitters[UU]) jU.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(UU, jU, eU, nU) {
        let FU;
        FU = eU instanceof hj.b ? null : eU;
        const pU = (0, Ij.c)("BABYLON.Texture");
        if (pU && FU)
          if (UU.texture) jU.particleTexture = pU.Parse(UU.texture, FU, nU);
          else if (UU.textureName) {
          const eU = UU.textureSettings;
          if (jU.particleTexture = new pU(nU + UU.textureName, FU, !1, void 0 === UU.invertY || UU.invertY, eU ? eU.samplingMode : void 0), jU.particleTexture.name = UU.textureName, eU) {
            const UU = jU.particleTexture;
            for (const jU of kj) void 0 !== eU[jU] && (UU[jU] = eU[jU])
          }
        }
        if (UU.emitterId || 0 === UU.emitterId || void 0 !== UU.emitter ? (UU.emitterId || 0 === UU.emitterId) && FU ? (jU.emitter = FU.getLastMeshById(UU.emitterId), jU.emitter || (jU.emitter = OU.s.Zero())) : jU.emitter = OU.s.FromArray(UU.emitter) : jU.emitter = OU.s.Zero(), jU.isLocal = !!UU.isLocal, void 0 !== UU.renderingGroupId && (jU.renderingGroupId = UU.renderingGroupId), void 0 !== UU.isBillboardBased && (jU.isBillboardBased = UU.isBillboardBased), void 0 !== UU.billboardMode && (jU.billboardMode = UU.billboardMode), void 0 !== UU.useLogarithmicDepth && (jU.useLogarithmicDepth = UU.useLogarithmicDepth), UU.animations) {
          for (let eU = 0; eU < UU.animations.length; eU++) {
            const nU = UU.animations[eU],
              FU = (0, Ij.c)("BABYLON.Animation");
            FU && jU.animations.push(FU.Parse(nU))
          }
          jU.beginAnimationOnStart = UU.beginAnimationOnStart, jU.beginAnimationFrom = UU.beginAnimationFrom, jU.beginAnimationTo = UU.beginAnimationTo, jU.beginAnimationLoop = UU.beginAnimationLoop
        }
        if (UU.autoAnimate && FU && FU.beginAnimation(jU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), jU.startDelay = 0 | UU.startDelay, jU.minAngularSpeed = UU.minAngularSpeed, jU.maxAngularSpeed = UU.maxAngularSpeed, jU.minSize = UU.minSize, jU.maxSize = UU.maxSize, UU.minScaleX && (jU.minScaleX = UU.minScaleX, jU.maxScaleX = UU.maxScaleX, jU.minScaleY = UU.minScaleY, jU.maxScaleY = UU.maxScaleY), void 0 !== UU.preWarmCycles && (jU.preWarmCycles = UU.preWarmCycles, jU.preWarmStepOffset = UU.preWarmStepOffset), void 0 !== UU.minInitialRotation && (jU.minInitialRotation = UU.minInitialRotation, jU.maxInitialRotation = UU.maxInitialRotation), jU.minLifeTime = UU.minLifeTime, jU.maxLifeTime = UU.maxLifeTime, jU.minEmitPower = UU.minEmitPower, jU.maxEmitPower = UU.maxEmitPower, jU.emitRate = UU.emitRate, jU.gravity = OU.s.FromArray(UU.gravity), UU.noiseStrength && (jU.noiseStrength = OU.s.FromArray(UU.noiseStrength)), jU.color1 = qU.g.FromArray(UU.color1), jU.color2 = qU.g.FromArray(UU.color2), jU.colorDead = qU.g.FromArray(UU.colorDead), jU.updateSpeed = UU.updateSpeed, jU.targetStopDuration = UU.targetStopDuration, jU.blendMode = UU.blendMode, UU.colorGradients)
          for (const OU of UU.colorGradients) jU.addColorGradient(OU.gradient, qU.g.FromArray(OU.color1), OU.color2 ? qU.g.FromArray(OU.color2) : void 0);
        if (UU.rampGradients) {
          for (const eU of UU.rampGradients) jU.addRampGradient(eU.gradient, qU.c.FromArray(eU.color));
          jU.useRampGradients = UU.useRampGradients
        }
        if (UU.colorRemapGradients)
          for (const OU of UU.colorRemapGradients) jU.addColorRemapGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.alphaRemapGradients)
          for (const OU of UU.alphaRemapGradients) jU.addAlphaRemapGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.sizeGradients)
          for (const OU of UU.sizeGradients) jU.addSizeGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.angularSpeedGradients)
          for (const OU of UU.angularSpeedGradients) jU.addAngularSpeedGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.velocityGradients)
          for (const OU of UU.velocityGradients) jU.addVelocityGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.dragGradients)
          for (const OU of UU.dragGradients) jU.addDragGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.emitRateGradients)
          for (const OU of UU.emitRateGradients) jU.addEmitRateGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.startSizeGradients)
          for (const OU of UU.startSizeGradients) jU.addStartSizeGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.lifeTimeGradients)
          for (const OU of UU.lifeTimeGradients) jU.addLifeTimeGradient(OU.gradient, void 0 !== OU.factor1 ? OU.factor1 : OU.factor, OU.factor2);
        if (UU.limitVelocityGradients) {
          for (const eU of UU.limitVelocityGradients) jU.addLimitVelocityGradient(eU.gradient, void 0 !== eU.factor1 ? eU.factor1 : eU.factor, eU.factor2);
          jU.limitVelocityDamping = UU.limitVelocityDamping
        }
        if (UU.noiseTexture && FU) {
          const eU = (0, Ij.c)("BABYLON.ProceduralTexture");
          jU.noiseTexture = eU.Parse(UU.noiseTexture, FU, nU)
        }
        let KU;
        if (UU.particleEmitterType) {
          switch (UU.particleEmitterType.type) {
            case "SphereParticleEmitter":
              KU = new aU;
              break;
            case "SphereDirectedParticleEmitter":
              KU = new zU;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              KU = new HU;
              break;
            case "ConeDirectedParticleEmitter":
              KU = new DU;
              break;
            case "CylinderParticleEmitter":
              KU = new fU;
              break;
            case "CylinderDirectedParticleEmitter":
              KU = new tU;
              break;
            case "HemisphericParticleEmitter":
              KU = new WU;
              break;
            case "PointParticleEmitter":
              KU = new JU;
              break;
            case "MeshParticleEmitter":
              KU = new RU;
              break;
            case "CustomParticleEmitter":
              KU = new ij;
              break;
            default:
              KU = new uU.c
          }
          KU.parse(UU.particleEmitterType, FU)
        } else KU = new uU.c, KU.parse(UU, FU);
        jU.particleEmitterType = KU, jU.startSpriteCellID = UU.startSpriteCellID, jU.endSpriteCellID = UU.endSpriteCellID, jU.spriteCellLoop = UU.spriteCellLoop ?? !0, jU.spriteCellWidth = UU.spriteCellWidth, jU.spriteCellHeight = UU.spriteCellHeight, jU.spriteCellChangeSpeed = UU.spriteCellChangeSpeed, jU.spriteRandomStartCell = UU.spriteRandomStartCell, jU.disposeOnStop = UU.disposeOnStop ?? !1, jU.manualEmitCount = UU.manualEmitCount ?? -1
      }
      static Parse(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          FU = arguments.length > 4 ? arguments[4] : void 0;
        const pU = UU.name;
        let KU, TU, wU = null,
          uU = null;
        if (jU instanceof hj.b ? KU = jU : (TU = jU, KU = TU.ZH()), UU.customShader && (0, hU.d)(KU.createEffectForParticles)) {
          uU = UU.customShader;
          const jU = uU.shaderOptions.defines.length > 0 ? uU.shaderOptions.defines.join("\n") : "";
          wU = KU.createEffectForParticles(uU.shaderPath.fragmentElement, uU.shaderOptions.uniforms, uU.shaderOptions.samplers, jU)
        }
        const AU = new sj(pU, FU || UU.capacity, jU, wU, UU.isAnimationSheetEnabled);
        if (AU.customShader = uU, AU._rootUrl = eU, UU.id && (AU.id = UU.id), UU.subEmitters) {
          AU.subEmitters = [];
          for (const nU of UU.subEmitters) {
            const UU = [];
            for (const FU of nU) UU.push(Gj.Parse(FU, jU, eU));
            AU.subEmitters.push(UU)
          }
        }
        if (UU.attractors)
          for (const qU of UU.attractors) {
            const UU = new mj;
            UU.position = OU.s.FromArray(qU.position), UU.strength = qU.strength, AU.addAttractor(UU)
          }
        return sj._Parse(UU, AU, jU, eU), UU.textureMask && (AU.textureMask = qU.g.FromArray(UU.textureMask)), UU.worldOffset && (AU.worldOffset = OU.s.FromArray(UU.worldOffset)), UU.preventAutoStart && (AU.preventAutoStart = UU.preventAutoStart), UU.metadata && (AU.metadata = UU.metadata), nU || AU.preventAutoStart || AU.start(), AU
      }
      serialize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = {};
        if (sj._Serialize(jU, this, UU), jU.textureMask = this.textureMask.DeU(), jU.customShader = this.customShader, jU.preventAutoStart = this.preventAutoStart, jU.worldOffset = this.worldOffset.DeU(), this.metadata && (jU.metadata = this.metadata), this.subEmitters) {
          jU.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const eU of this._subEmitters) {
            const nU = [];
            for (const jU of eU) jU.particleSystem.doNotSerialize || nU.push(jU.serialize(UU));
            jU.subEmitters.push(nU)
          }
        }
        if (this._attractors && this._attractors.length) {
          jU.attractors = [];
          for (const UU of this._attractors) jU.attractors.push(UU.serialize())
        }
        return jU
      }
      static _Serialize(UU, jU, eU) {
        if (UU.name = jU.name, UU.id = jU.id, UU.capacity = jU.getCapacity(), UU.disposeOnStop = jU.disposeOnStop, UU.manualEmitCount = jU.manualEmitCount, jU.emitter.position) {
          const eU = jU.emitter;
          UU.emitterId = eU.id
        } else {
          const eU = jU.emitter;
          UU.emitter = eU.DeU()
        }
        if (jU.particleEmitterType && (UU.particleEmitterType = jU.particleEmitterType.serialize()), jU.particleTexture)
          if (eU) UU.texture = jU.particleTexture.serialize();
          else {
            const eU = jU.particleTexture;
            UU.textureName = jU.particleTexture.name, UU.invertY = !!eU._invertY;
            const nU = {};
            for (const UU of kj) nU[UU] = eU[UU];
            nU.samplingMode = eU.samplingMode, UU.textureSettings = nU
          } UU.isLocal = jU.isLocal, Vj.b.AppendSerializedAnimations(jU, UU), UU.beginAnimationOnStart = jU.beginAnimationOnStart, UU.beginAnimationFrom = jU.beginAnimationFrom, UU.beginAnimationTo = jU.beginAnimationTo, UU.beginAnimationLoop = jU.beginAnimationLoop, UU.startDelay = jU.startDelay, UU.renderingGroupId = jU.renderingGroupId, UU.isBillboardBased = jU.isBillboardBased, UU.billboardMode = jU.billboardMode, UU.minAngularSpeed = jU.minAngularSpeed, UU.maxAngularSpeed = jU.maxAngularSpeed, UU.minSize = jU.minSize, UU.maxSize = jU.maxSize, UU.minScaleX = jU.minScaleX, UU.maxScaleX = jU.maxScaleX, UU.minScaleY = jU.minScaleY, UU.maxScaleY = jU.maxScaleY, UU.minEmitPower = jU.minEmitPower, UU.maxEmitPower = jU.maxEmitPower, UU.minLifeTime = jU.minLifeTime, UU.maxLifeTime = jU.maxLifeTime, UU.emitRate = jU.emitRate, UU.gravity = jU.gravity.DeU(), UU.noiseStrength = jU.noiseStrength.DeU(), UU.color1 = jU.color1.DeU(), UU.color2 = jU.color2.DeU(), UU.colorDead = jU.colorDead.DeU(), UU.updateSpeed = jU.updateSpeed, UU.targetStopDuration = jU.targetStopDuration, UU.blendMode = jU.blendMode, UU.preWarmCycles = jU.preWarmCycles, UU.preWarmStepOffset = jU.preWarmStepOffset, UU.minInitialRotation = jU.minInitialRotation, UU.maxInitialRotation = jU.maxInitialRotation, UU.startSpriteCellID = jU.startSpriteCellID, UU.spriteCellLoop = jU.spriteCellLoop, UU.endSpriteCellID = jU.endSpriteCellID, UU.spriteCellChangeSpeed = jU.spriteCellChangeSpeed, UU.spriteCellWidth = jU.spriteCellWidth, UU.spriteCellHeight = jU.spriteCellHeight, UU.spriteRandomStartCell = jU.spriteRandomStartCell, UU.isAnimationSheetEnabled = jU.isAnimationSheetEnabled, UU.useLogarithmicDepth = jU.useLogarithmicDepth;
        const nU = jU.getColorGradients();
        if (nU) {
          UU.colorGradients = [];
          for (const jU of nU) {
            const eU = {
              gradient: jU.gradient,
              color1: jU.color1.DeU()
            };
            jU.color2 ? eU.color2 = jU.color2.DeU() : eU.color2 = jU.color1.DeU(), UU.colorGradients.push(eU)
          }
        }
        const FU = jU.getRampGradients();
        if (FU) {
          UU.rampGradients = [];
          for (const jU of FU) {
            const eU = {
              gradient: jU.gradient,
              color: jU.color.DeU()
            };
            UU.rampGradients.push(eU)
          }
          UU.useRampGradients = jU.useRampGradients
        }
        const OU = jU.getColorRemapGradients();
        if (OU) {
          UU.colorRemapGradients = [];
          for (const jU of OU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.colorRemapGradients.push(eU)
          }
        }
        const pU = jU.getAlphaRemapGradients();
        if (pU) {
          UU.alphaRemapGradients = [];
          for (const jU of pU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.alphaRemapGradients.push(eU)
          }
        }
        const KU = jU.getSizeGradients();
        if (KU) {
          UU.sizeGradients = [];
          for (const jU of KU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.sizeGradients.push(eU)
          }
        }
        const TU = jU.getAngularSpeedGradients();
        if (TU) {
          UU.angularSpeedGradients = [];
          for (const jU of TU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.angularSpeedGradients.push(eU)
          }
        }
        const wU = jU.getVelocityGradients();
        if (wU) {
          UU.velocityGradients = [];
          for (const jU of wU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.velocityGradients.push(eU)
          }
        }
        const qU = jU.getDragGradients();
        if (qU) {
          UU.dragGradients = [];
          for (const jU of qU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.dragGradients.push(eU)
          }
        }
        const uU = jU.getEmitRateGradients();
        if (uU) {
          UU.emitRateGradients = [];
          for (const jU of uU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.emitRateGradients.push(eU)
          }
        }
        const AU = jU.getStartSizeGradients();
        if (AU) {
          UU.startSizeGradients = [];
          for (const jU of AU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.startSizeGradients.push(eU)
          }
        }
        const lU = jU.getLifeTimeGradients();
        if (lU) {
          UU.lifeTimeGradients = [];
          for (const jU of lU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.lifeTimeGradients.push(eU)
          }
        }
        const JU = jU.getLimitVelocityGradients();
        if (JU) {
          UU.limitVelocityGradients = [];
          for (const jU of JU) {
            const eU = {
              gradient: jU.gradient,
              factor1: jU.factor1
            };
            void 0 !== jU.factor2 ? eU.factor2 = jU.factor2 : eU.factor2 = jU.factor1, UU.limitVelocityGradients.push(eU)
          }
          UU.limitVelocityDamping = jU.limitVelocityDamping
        }
        jU.noiseTexture && (UU.noiseTexture = jU.noiseTexture.serialize())
      }
      clone(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = {
          ...this._customWrappers
        };
        let FU = null;
        const OU = this._engine;
        if ((0, hU.d)(OU.createEffectForParticles) && null != this.customShader) {
          FU = this.customShader;
          const UU = FU.shaderOptions.defines.length > 0 ? FU.shaderOptions.defines.join("\n") : "",
            jU = OU.createEffectForParticles(FU.shaderPath.fragmentElement, FU.shaderOptions.uniforms, FU.shaderOptions.samplers, UU);
          nU[0] ? nU[0].effect = jU : this.setCustomEffect(jU, 0)
        }
        const pU = this.serialize(eU),
          KU = !1 === eU && this.particleTexture ? this.particleTexture.clone() : null;
        KU && (pU.textureName = void 0);
        const TU = sj.Parse(pU, this._scene || this._engine, this._rootUrl);
        return TU.name = UU, TU.customShader = FU, TU._customWrappers = nU, KU && (TU.particleTexture = KU), void 0 === jU && (jU = this.emitter), this.noiseTexture && (TU.noiseTexture = this.noiseTexture.clone()), TU.emitter = jU, this.preventAutoStart || TU.start(), TU
      }
    }
    sj.BILLBOARDMODE_Y = 2, sj.BILLBOARDMODE_ALL = 7, sj.BILLBOARDMODE_STRETCHED = 8, sj.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let bj = !1;
    bj || (bj = !0, Gj._ParseParticleSystem = sj.Parse)
  },
  66365: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SkyMaterial: () => tU,
      _MaxColorValueForRenderTarget: () => fU
    });
    var nU = eU(43581),
      FU = eU(43589),
      OU = eU(43602),
      pU = eU(43966),
      KU = eU(43864),
      TU = eU(43923),
      wU = eU(66333),
      qU = eU(45995),
      uU = eU(43657),
      AU = eU(43576),
      lU = eU(43952),
      JU = eU(43932),
      WU = eU(43910),
      aU = eU(43907);
    class zU extends KU.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function fU(UU) {
      switch (UU) {
        case wU.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case wU.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let tU = (() => {
      var UU;
      let jU, KU, wU, AU, tU, HU, DU, RU, LU, SU, cU, NU, XU, oU, EU, BU = TU.e,
        ZU = [],
        rU = [],
        YU = [],
        IU = [],
        GU = [],
        hU = [],
        VU = [],
        yU = [],
        iU = [],
        gU = [],
        QU = [],
        CU = [],
        mU = [],
        kU = [],
        sU = [],
        bU = [],
        MU = [],
        xU = [],
        vU = [],
        PU = [],
        dU = [],
        Uj = [],
        jj = [],
        ej = [],
        nj = [],
        Fj = [],
        Oj = [],
        pj = [],
        Kj = [],
        Tj = [];
      return UU = class extends BU {
        constructor(UU, jU) {
          super(UU, jU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, nU.l)(this, ZU, 1), this.turbidity = ((0, nU.l)(this, rU), (0, nU.l)(this, YU, 10)), this.rayleigh = ((0, nU.l)(this, IU), (0, nU.l)(this, GU, 2)), this.mieCoefficient = ((0, nU.l)(this, hU), (0, nU.l)(this, VU, .005)), this.mieDirectionalG = ((0, nU.l)(this, yU), (0, nU.l)(this, iU, .8)), this.distance = ((0, nU.l)(this, gU), (0, nU.l)(this, QU, 500)), this.inclination = ((0, nU.l)(this, CU), (0, nU.l)(this, mU, .49)), this.azimuth = ((0, nU.l)(this, kU), (0, nU.l)(this, sU, .25)), this.sunPosition = ((0, nU.l)(this, bU), (0, nU.l)(this, MU, new pU.h(0, 100, 0))), this.useSunPosition = ((0, nU.l)(this, xU), (0, nU.l)(this, vU, !1)), this.cameraOffset = ((0, nU.l)(this, PU), (0, nU.l)(this, dU, pU.h.Zero())), this.up = ((0, nU.l)(this, Uj), (0, nU.l)(this, jj, pU.h.Up())), this.dithering = ((0, nU.l)(this, ej), (0, nU.l)(this, nj, !1)), this.rawHdrOutput = ((0, nU.l)(this, Fj), (0, nU.l)(this, Oj, !1)), this.cloudiness = ((0, nU.l)(this, pj), (0, nU.l)(this, Kj, 0)), this._cameraPosition = ((0, nU.l)(this, Tj), pU.h.Zero()), this._skyOrientation = new pU.e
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
        isReadyForSubMesh(jU, eU) {
          const nU = eU._drawWrapper;
          if (this.isFrozen && nU.effect && nU._wasPreviouslyReady) return !0;
          eU.materialDefines || (eU.materialDefines = new zU);
          const FU = eU.materialDefines,
            OU = this.j_();
          if (this._isReadyForSubMesh(eU)) return !0;
          if ((0, aU.Z)(jU, OU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, FU, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, aU.O)(jU, FU, !0, !1), FU.IMAGEPROCESSINGPOSTPROCESS !== OU.imageProcessingConfiguration.applyByPostProcess && FU.markAsMiscDirty(), FU.DITHER !== this.dithering && FU.markAsMiscDirty(), FU.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && FU.markAsMiscDirty(), FU.isDirty) {
            FU.markAsProcessed(), OU.resetCachedMaterial();
            const jU = new JU.d;
            FU.FOG && jU.addFallback(1, "FOG"), FU.IMAGEPROCESSINGPOSTPROCESS = OU.imageProcessingConfiguration.applyByPostProcess, FU.DITHER = this.dithering, FU.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const nU = [qU.d.PositionKind];
            FU.VERTEXCOLOR && nU.push(qU.d.ColorKind);
            const pU = "sky",
              KU = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, WU.e)(KU);
            const TU = FU.toString();
            eU.setEffect(OU.ZH().createEffect(pU, {
              attributes: nU,
              uniformsNames: KU,
              uniformBuffersNames: [],
              samplers: [],
              defines: TU,
              fallbacks: jU,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: UU._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, OU.ZH()), FU, this._materialContext)
          }
          return !(!eU.effect || !eU.effect.isReady()) && (FU._renderId = OU.getRenderId(), nU._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(UU, jU, eU) {
          const nU = this.j_(),
            FU = eU.materialDefines;
          if (!FU) return;
          const OU = eU.effect;
          if (!OU) return;
          this._activeEffect = OU, this.bindOnlyWorldMatrix(UU), this._activeEffect.setMatrix("viewProjection", nU.getTransformMatrix()), this._mustRebind(nU, OU, eU) && ((0, WU.g)(OU, this, nU), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, aU.m)(FU, OU, nU)), nU.fogEnabled && jU.applyFog && nU.fogMode !== uU.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", nU.getViewMatrix()), (0, aU.f)(nU, jU, this._activeEffect, this.rawHdrOutput);
          const KU = nU.activeCamera;
          if (KU) {
            const UU = KU.getWorldMatrix();
            this._cameraPosition.x = UU.m[12], this._cameraPosition.y = UU.m[13], this._cameraPosition.z = UU.m[14], this._activeEffect.setVector3("cameraPosition", pU.f.mN[0].Ix(this._cameraPosition).qnU(nU.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const UU = nU.ZH()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", fU(UU?.texture?.type))
          }
          if (!this.useSunPosition) {
            const UU = Math.PI * (this.inclination - .5),
              jU = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(jU) * Math.cos(UU), this.sunPosition.y = this.distance * Math.sin(-UU), this.sunPosition.z = this.distance * Math.sin(jU) * Math.cos(UU), pU.e.FromUnitVectorsToRef(pU.h.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(jU, this._activeEffect, eU)
        }
        getAnimatables() {
          return []
        }
        dispose(UU) {
          super.dispose(UU)
        }
        clone(jU) {
          return OU.b.Clone((() => new UU(jU, this.j_())), this)
        }
        serialize() {
          const UU = super.serialize();
          return UU.customType = "BABYLON.SkyMaterial", UU
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(jU, eU, nU) {
          return OU.b.Parse((() => new UU(jU.name, eU)), jU, eU, nU)
        }
      }, (() => {
        const eU = "function" === typeof Symbol && Symbol.metadata ? Object.create(BU[Symbol.metadata] ?? null) : void 0;
        jU = [(0, FU.L)()], KU = [(0, FU.L)()], wU = [(0, FU.L)()], AU = [(0, FU.L)()], tU = [(0, FU.L)()], HU = [(0, FU.L)()], DU = [(0, FU.L)()], RU = [(0, FU.L)()], LU = [(0, FU.I)()], SU = [(0, FU.L)()], cU = [(0, FU.I)()], NU = [(0, FU.I)()], XU = [(0, FU.L)()], oU = [(0, FU.L)()], EU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: UU => "luminance" in UU,
            get: UU => UU.luminance,
            set: (UU, jU) => {
              UU.luminance = jU
            }
          },
          metadata: eU
        }, ZU, rU), (0, nU.i)(null, null, KU, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: UU => "turbidity" in UU,
            get: UU => UU.turbidity,
            set: (UU, jU) => {
              UU.turbidity = jU
            }
          },
          metadata: eU
        }, YU, IU), (0, nU.i)(null, null, wU, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: UU => "rayleigh" in UU,
            get: UU => UU.rayleigh,
            set: (UU, jU) => {
              UU.rayleigh = jU
            }
          },
          metadata: eU
        }, GU, hU), (0, nU.i)(null, null, AU, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: UU => "mieCoefficient" in UU,
            get: UU => UU.mieCoefficient,
            set: (UU, jU) => {
              UU.mieCoefficient = jU
            }
          },
          metadata: eU
        }, VU, yU), (0, nU.i)(null, null, tU, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: UU => "mieDirectionalG" in UU,
            get: UU => UU.mieDirectionalG,
            set: (UU, jU) => {
              UU.mieDirectionalG = jU
            }
          },
          metadata: eU
        }, iU, gU), (0, nU.i)(null, null, HU, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: UU => "distance" in UU,
            get: UU => UU.distance,
            set: (UU, jU) => {
              UU.distance = jU
            }
          },
          metadata: eU
        }, QU, CU), (0, nU.i)(null, null, DU, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: UU => "inclination" in UU,
            get: UU => UU.inclination,
            set: (UU, jU) => {
              UU.inclination = jU
            }
          },
          metadata: eU
        }, mU, kU), (0, nU.i)(null, null, RU, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: UU => "azimuth" in UU,
            get: UU => UU.azimuth,
            set: (UU, jU) => {
              UU.azimuth = jU
            }
          },
          metadata: eU
        }, sU, bU), (0, nU.i)(null, null, LU, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: UU => "sunPosition" in UU,
            get: UU => UU.sunPosition,
            set: (UU, jU) => {
              UU.sunPosition = jU
            }
          },
          metadata: eU
        }, MU, xU), (0, nU.i)(null, null, SU, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSunPosition" in UU,
            get: UU => UU.useSunPosition,
            set: (UU, jU) => {
              UU.useSunPosition = jU
            }
          },
          metadata: eU
        }, vU, PU), (0, nU.i)(null, null, cU, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "cameraOffset" in UU,
            get: UU => UU.cameraOffset,
            set: (UU, jU) => {
              UU.cameraOffset = jU
            }
          },
          metadata: eU
        }, dU, Uj), (0, nU.i)(null, null, NU, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: UU => "up" in UU,
            get: UU => UU.up,
            set: (UU, jU) => {
              UU.up = jU
            }
          },
          metadata: eU
        }, jj, ej), (0, nU.i)(null, null, XU, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: UU => "dithering" in UU,
            get: UU => UU.dithering,
            set: (UU, jU) => {
              UU.dithering = jU
            }
          },
          metadata: eU
        }, nj, Fj), (0, nU.i)(null, null, oU, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: UU => "rawHdrOutput" in UU,
            get: UU => UU.rawHdrOutput,
            set: (UU, jU) => {
              UU.rawHdrOutput = jU
            }
          },
          metadata: eU
        }, Oj, pj), (0, nU.i)(null, null, EU, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: UU => "cloudiness" in UU,
            get: UU => UU.cloudiness,
            set: (UU, jU) => {
              UU.cloudiness = jU
            }
          },
          metadata: eU
        }, Kj, Tj), eU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: eU
        })
      })(), UU._ShaderLoader = new lU.b((() => [eU.e(393).then((() => eU(69068))), eU.e(388).then((() => eU(69073)))]), (() => [eU.e(403).then((() => eU(69079))), eU.e(398).then((() => eU(69083)))])), UU
    })();
    (0, AU.d)("BABYLON.SkyMaterial", tU)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);