export const id = 303;
export const ids = [303];
export const modules = {
  56697: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(43867),
      aU = FU(56706);
    class gU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = FU, this.adU = [], this._maxBlockCapacity = uU || 64, this._selectionContent = new tU.e(1024), this._creationFunc = UU
      }
      update(UU, uU, FU) {
        aU.c._CreateBlocks(UU, uU, FU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      npU(UU) {
        for (let uU = 0; uU < this.blocks.length; uU++) {
          this.blocks[uU].addEntry(UU)
        }
      }
      VY(UU) {
        for (let uU = 0; uU < this.blocks.length; uU++) {
          this.blocks[uU].removeEntry(UU)
        }
      }
      select(UU, uU) {
        this._selectionContent.reset();
        for (let FU = 0; FU < this.blocks.length; FU++) {
          this.blocks[FU].select(UU, this._selectionContent, uU)
        }
        return uU ? this._selectionContent.concat(this.adU) : this._selectionContent.concatWithNoDuplicate(this.adU), this._selectionContent
      }
      intersects(UU, uU, FU) {
        this._selectionContent.reset();
        for (let tU = 0; tU < this.blocks.length; tU++) {
          this.blocks[tU].intersects(UU, uU, this._selectionContent, FU)
        }
        return FU ? this._selectionContent.concat(this.adU) : this._selectionContent.concatWithNoDuplicate(this.adU), this._selectionContent
      }
      intersectsRay(UU) {
        this._selectionContent.reset();
        for (let uU = 0; uU < this.blocks.length; uU++) {
          this.blocks[uU].intersectsRay(UU, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.adU), this._selectionContent
      }
    }
    gU.CreationFuncForMeshes = (UU, uU) => {
      const FU = UU.nD();
      !UU.isBlocked && FU.boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
    }, gU.CreationFuncForSubMeshes = (UU, uU) => {
      UU.nD().boundingBox.intersectsMinMax(uU.YNU, uU.wNU) && uU.entries.push(UU)
    }
  },
  56706: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(40401),
      aU = FU(44081);
    class gU {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.entries = [], this.gdU = new Array, this._capacity = FU, this._depth = tU, this._maxDepth = aU, this._creationFunc = gU, this._minPoint = UU, this._maxPoint = uU, this.gdU.push(UU.clone()), this.gdU.push(uU.clone()), this.gdU.push(UU.clone()), this.gdU[2].x = uU.x, this.gdU.push(UU.clone()), this.gdU[3].y = uU.y, this.gdU.push(UU.clone()), this.gdU[4].z = uU.z, this.gdU.push(uU.clone()), this.gdU[5].z = UU.z, this.gdU.push(uU.clone()), this.gdU[6].x = UU.x, this.gdU.push(uU.clone()), this.gdU[7].y = UU.y
      }
      get capacity() {
        return this._capacity
      }
      get YNU() {
        return this._minPoint
      }
      get wNU() {
        return this._maxPoint
      }
      addEntry(UU) {
        if (this.blocks)
          for (let uU = 0; uU < this.blocks.length; uU++) {
            this.blocks[uU].addEntry(UU)
          } else this._creationFunc(UU, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(UU) {
        if (this.blocks) {
          for (let uU = 0; uU < this.blocks.length; uU++) {
            this.blocks[uU].removeEntry(UU)
          }
          return
        }
        const uU = this.entries.indexOf(UU);
        uU > -1 && this.entries.splice(uU, 1)
      }
      addEntries(UU) {
        for (let uU = 0; uU < UU.length; uU++) {
          const FU = UU[uU];
          this.addEntry(FU)
        }
      }
      select(UU, uU, FU) {
        if (aU.b.IsInFrustum(this.gdU, UU)) {
          if (this.blocks) {
            for (let tU = 0; tU < this.blocks.length; tU++) {
              this.blocks[tU].select(UU, uU, FU)
            }
            return
          }
          FU ? uU.concat(this.entries) : uU.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(UU, uU, FU, tU) {
        if (aU.b.IntersectsSphere(this._minPoint, this._maxPoint, UU, uU)) {
          if (this.blocks) {
            for (let aU = 0; aU < this.blocks.length; aU++) {
              this.blocks[aU].intersects(UU, uU, FU, tU)
            }
            return
          }
          tU ? FU.concat(this.entries) : FU.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(UU, uU) {
        if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let FU = 0; FU < this.blocks.length; FU++) {
              this.blocks[FU].intersectsRay(UU, uU)
            }
            return
          }
          uU.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        gU._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(UU, uU, FU, aU, pU, nU, NU, dU) {
        NU.blocks = new Array;
        const AU = new tU.p((uU.x - UU.x) / 2, (uU.y - UU.y) / 2, (uU.z - UU.z) / 2);
        for (let tU = 0; tU < 2; tU++)
          for (let uU = 0; uU < 2; uU++)
            for (let oU = 0; oU < 2; oU++) {
              const WU = UU.add(AU.multiplyByFloats(tU, uU, oU)),
                KU = UU.add(AU.multiplyByFloats(tU + 1, uU + 1, oU + 1)),
                xU = new gU(WU, KU, aU, pU + 1, nU, dU);
              xU.addEntries(FU), NU.blocks.push(xU)
            }
      }
    }
  },
  56708: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU
    });
    var tU = FU(43850),
      aU = FU(40401),
      gU = FU(44211),
      pU = FU(56651),
      nU = FU(43929),
      NU = FU(40425),
      dU = FU(56697);
    class AU {
      constructor(UU) {
        this.name = nU.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new pU.A(aU.p.Zero(), new aU.p(1, 1, 1)), (UU = UU || NU.e.LastCreatedScene) && (this.de = UU, this.de.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.de.getActiveSubMeshCandidates = UU => this.getActiveSubMeshCandidates(UU), this.de.getCollidingSubMeshCandidates = (UU, uU) => this.getCollidingSubMeshCandidates(UU, uU), this.de.getIntersectingSubMeshCandidates = (UU, uU) => this.getIntersectingSubMeshCandidates(UU, uU))
      }
      register() {
        this.de.onMeshRemovedObservable.add((UU => {
          const uU = this.de.selectionOctree;
          if (void 0 !== uU && null !== uU) {
            const FU = uU.adU.indexOf(UU); - 1 !== FU && uU.adU.splice(FU, 1)
          }
        })), this.de.onMeshImportedObservable.add((UU => {
          const uU = this.de.selectionOctree;
          void 0 !== uU && null !== uU && uU.npU(UU)
        }))
      }
      getActiveMeshCandidates() {
        return this.de.odU?.select(this.de.frustumPlanes) || this.de._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(UU) {
        if (UU._submeshesOctree && UU.useOctreeForRenderingSelection) {
          return UU._submeshesOctree.select(this.de.frustumPlanes)
        }
        return this.de._getDefaultSubMeshCandidates(UU)
      }
      getIntersectingSubMeshCandidates(UU, uU) {
        if (UU._submeshesOctree && UU.useOctreeForPicking) {
          pU.A.TransformToRef(uU, UU.getWorldMatrix(), this._tempRay);
          return UU._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.de._getDefaultSubMeshCandidates(UU)
      }
      getCollidingSubMeshCandidates(UU, uU) {
        if (UU._submeshesOctree && UU.useOctreeForCollisions) {
          const FU = uU._velocityWorldLength + Math.max(uU._radius.x, uU._radius.y, uU._radius.z);
          return UU._submeshesOctree.intersects(uU._basePointWorld, FU)
        }
        return this.de._getDefaultSubMeshCandidates(UU)
      }
      rebuild() {}
      dispose() {}
    }
    let oU = !1;
    oU || (oU = !0, tU.g.prototype.createOrUpdateSelectionOctree = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        FU = this._getComponent(nU.e.NAME_OCTREE);
      FU || (FU = new AU(this), this.XgU(FU)), this.odU || (this.odU = new dU.b(dU.b.CreationFuncForMeshes, UU, uU));
      const tU = this.getWorldExtends();
      return this.odU.update(tU.min, tU.max, this.meshes), this.odU
    }, Object.defineProperty(tU.g.prototype, "selectionOctree", {
      get: function() {
        return this.odU
      },
      enumerable: !0,
      configurable: !0
    }), gU.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const FU = this.vY();
      let tU = FU._getComponent(nU.e.NAME_OCTREE);
      tU || (tU = new AU(FU), FU.XgU(tU)), this._submeshesOctree || (this._submeshesOctree = new dU.b(dU.b.CreationFuncForSubMeshes, UU, uU)), this.computeWorldMatrix(!0);
      const aU = this.nD().boundingBox;
      return this._submeshesOctree.update(aU.minimumWorld, aU.maximumWorld, this.LJ), this._submeshesOctree
    })
  },
  56651: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => oU,
      c: () => zU,
      g: () => LU,
      j: () => xU,
      l: () => KU,
      n: () => yU,
      o: () => EU,
      r: () => GU,
      t: () => hU,
      x: () => PU
    });
    var tU = FU(40409),
      aU = FU(40401),
      gU = FU(40417),
      pU = FU(44073),
      nU = FU(43899),
      NU = FU(40425),
      dU = FU(43952);
    const AU = {
      internalPickerForMesh: void 0
    };
    class oU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tU.d;
        this.origin = UU, this.direction = uU, this.length = FU, this.epsilon = aU
      }
      clone() {
        return new oU(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tU = oU._TmpVector3[0].lFU(UU.x - FU, UU.y - FU, UU.z - FU),
          aU = oU._TmpVector3[1].lFU(uU.x + FU, uU.y + FU, uU.z + FU);
        let gU, pU, nU, NU, dU = 0,
          AU = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < tU.x || this.origin.x > aU.x) return !1
        } else if (gU = 1 / this.direction.x, pU = (tU.x - this.origin.x) * gU, nU = (aU.x - this.origin.x) * gU, nU === -1 / 0 && (nU = 1 / 0), pU > nU && (NU = pU, pU = nU, nU = NU), dU = Math.max(pU, dU), AU = Math.min(nU, AU), dU > AU) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < tU.y || this.origin.y > aU.y) return !1
        } else if (gU = 1 / this.direction.y, pU = (tU.y - this.origin.y) * gU, nU = (aU.y - this.origin.y) * gU, nU === -1 / 0 && (nU = 1 / 0), pU > nU && (NU = pU, pU = nU, nU = NU), dU = Math.max(pU, dU), AU = Math.min(nU, AU), dU > AU) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < tU.z || this.origin.z > aU.z) return !1
        } else if (gU = 1 / this.direction.z, pU = (tU.z - this.origin.z) * gU, nU = (aU.z - this.origin.z) * gU, nU === -1 / 0 && (nU = 1 / 0), pU > nU && (NU = pU, pU = nU, nU = NU), dU = Math.max(pU, dU), AU = Math.min(nU, AU), dU > AU) return !1;
        return !0
      }
      intersectsBox(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(UU.minimum, UU.maximum, uU)
      }
      intersectsSphere(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = UU.center.x - this.origin.x,
          tU = UU.center.y - this.origin.y,
          aU = UU.center.z - this.origin.z,
          gU = FU * FU + tU * tU + aU * aU,
          pU = UU.radius + uU,
          nU = pU * pU;
        if (gU <= nU) return !0;
        const NU = FU * this.direction.x + tU * this.direction.y + aU * this.direction.z;
        if (NU < 0) return !1;
        return gU - NU * NU <= nU
      }
      intersectsTriangle(UU, uU, FU) {
        const tU = oU._TmpVector3[0],
          gU = oU._TmpVector3[1],
          nU = oU._TmpVector3[2],
          NU = oU._TmpVector3[3],
          dU = oU._TmpVector3[4];
        uU.subtractToRef(UU, tU), FU.subtractToRef(UU, gU), aU.p.CrossToRef(this.direction, gU, nU);
        const AU = aU.p.Dot(tU, nU);
        if (0 === AU) return null;
        const WU = 1 / AU;
        this.origin.subtractToRef(UU, NU);
        const KU = aU.p.Dot(NU, nU) * WU;
        if (KU < -this.epsilon || KU > 1 + this.epsilon) return null;
        aU.p.CrossToRef(NU, tU, dU);
        const xU = aU.p.Dot(this.direction, dU) * WU;
        if (xU < -this.epsilon || KU + xU > 1 + this.epsilon) return null;
        const LU = aU.p.Dot(gU, dU) * WU;
        return LU > this.length || LU < 0 ? null : new pU.c(1 - KU - xU, KU, LU)
      }
      intersectsPlane(UU) {
        let uU;
        const FU = aU.p.Dot(UU.normal, this.direction);
        if (Math.abs(FU) < 9.99999997475243e-7) return null;
        {
          const tU = aU.p.Dot(UU.normal, this.origin);
          return uU = (-UU.d - tU) / FU, uU < 0 ? uU < -9.99999997475243e-7 ? null : 0 : uU
        }
      }
      intersectsAxis(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (UU) {
          case "y": {
            const UU = (this.origin.y - uU) / this.direction.y;
            return UU > 0 ? null : new aU.p(this.origin.x + this.direction.x * -UU, uU, this.origin.z + this.direction.z * -UU)
          }
          case "x": {
            const UU = (this.origin.x - uU) / this.direction.x;
            return UU > 0 ? null : new aU.p(uU, this.origin.y + this.direction.y * -UU, this.origin.z + this.direction.z * -UU)
          }
          case "z": {
            const UU = (this.origin.z - uU) / this.direction.z;
            return UU > 0 ? null : new aU.p(this.origin.x + this.direction.x * -UU, this.origin.y + this.direction.y * -UU, uU)
          }
          default:
            return null
        }
      }
      JdU(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          gU = arguments.length > 4 ? arguments[4] : void 0,
          pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const nU = aU.m.Matrix[0];
        return UU.getWorldMatrix().invertToRef(nU), this._tmpRay ? oU.TransformToRef(this, nU, this._tmpRay) : this._tmpRay = oU.Transform(this, nU), UU.intersects(this._tmpRay, uU, FU, tU, gU, pU)
      }
      intersectsMeshes(UU, uU, FU) {
        FU ? FU.length = 0 : FU = [];
        for (let tU = 0; tU < UU.length; tU++) {
          const aU = this.JdU(UU[tU], uU);
          aU.hit && FU.push(aU)
        }
        return FU.sort(this._comparePickingInfo), FU
      }
      _comparePickingInfo(UU, uU) {
        return UU.distance < uU.distance ? -1 : UU.distance > uU.distance ? 1 : 0
      }
      intersectionSegment(UU, uU, FU) {
        const tU = this.origin,
          gU = aU.m.tL[0],
          pU = aU.m.tL[1],
          nU = aU.m.tL[2],
          NU = aU.m.tL[3];
        uU.subtractToRef(UU, gU), this.direction.scaleToRef(oU._Rayl, nU), tU.addToRef(nU, pU), UU.subtractToRef(tU, NU);
        const dU = aU.p.Dot(gU, gU),
          AU = aU.p.Dot(gU, nU),
          WU = aU.p.Dot(nU, nU),
          KU = aU.p.Dot(gU, NU),
          xU = aU.p.Dot(nU, NU),
          LU = dU * WU - AU * AU;
        let eU, bU, qU = LU,
          CU = LU;
        LU < oU._Smallnum ? (eU = 0, qU = 1, bU = xU, CU = WU) : (eU = AU * xU - WU * KU, bU = dU * xU - AU * KU, eU < 0 ? (eU = 0, bU = xU, CU = WU) : eU > qU && (eU = qU, bU = xU + AU, CU = WU)), bU < 0 ? (bU = 0, -KU < 0 ? eU = 0 : -KU > dU ? eU = qU : (eU = -KU, qU = dU)) : bU > CU && (bU = CU, -KU + AU < 0 ? eU = 0 : -KU + AU > dU ? eU = qU : (eU = -KU + AU, qU = dU));
        const vU = Math.abs(eU) < oU._Smallnum ? 0 : eU / qU,
          iU = Math.abs(bU) < oU._Smallnum ? 0 : bU / CU,
          sU = aU.m.tL[4];
        nU.scaleToRef(iU, sU);
        const GU = aU.m.tL[5];
        gU.scaleToRef(vU, GU), GU.addInPlace(NU);
        const PU = aU.m.tL[6];
        GU.subtractToRef(sU, PU);
        return iU > 0 && iU <= this.length && PU.lengthSquared() < FU * FU ? GU.length() : -1
      }
      update(UU, uU, FU, tU, gU, pU, nU) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          oU._RayDistant || (oU._RayDistant = oU.Zero()), oU._RayDistant.unprojectRayToRef(UU, uU, FU, tU, aU.e.IdentityReadOnly, pU, nU);
          const NU = aU.m.Matrix[0];
          gU.invertToRef(NU), oU.TransformToRef(oU._RayDistant, NU, this)
        } else this.unprojectRayToRef(UU, uU, FU, tU, gU, pU, nU);
        return this
      }
      static Zero() {
        return new oU(aU.p.Zero(), aU.p.Zero())
      }
      static CreateNew(UU, uU, FU, tU, aU, gU, pU) {
        return oU.Zero().update(UU, uU, FU, tU, aU, gU, pU)
      }
      static CreateNewFromTo(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.e.IdentityReadOnly;
        const tU = new oU(new aU.p(0, 0, 0), new aU.p(0, 0, 0));
        return oU.CreateFromToToRef(UU, uU, tU, FU)
      }
      static CreateFromToToRef(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aU.e.IdentityReadOnly;
        FU.origin.XM(UU);
        const gU = uU.subtractToRef(UU, FU.direction),
          pU = Math.sqrt(gU.x * gU.x + gU.y * gU.y + gU.z * gU.z);
        return FU.length = pU, FU.direction.normalize(), oU.TransformToRef(FU, tU, FU)
      }
      static Transform(UU, uU) {
        const FU = new oU(new aU.p(0, 0, 0), new aU.p(0, 0, 0));
        return oU.TransformToRef(UU, uU, FU), FU
      }
      static TransformToRef(UU, uU, FU) {
        aU.p.TransformCoordinatesToRef(UU.origin, uU, FU.origin), aU.p.TransformNormalToRef(UU.direction, uU, FU.direction), FU.length = UU.length, FU.epsilon = UU.epsilon;
        const tU = FU.direction,
          gU = tU.length();
        if (0 !== gU && 1 !== gU) {
          const UU = 1 / gU;
          tU.x *= UU, tU.y *= UU, tU.z *= UU, FU.length *= gU
        }
        return FU
      }
      unprojectRayToRef(UU, uU, FU, tU, gU, pU, nU) {
        const dU = aU.m.Matrix[0];
        gU.multiplyToRef(pU, dU), dU.multiplyToRef(nU, dU), dU.invert();
        const AU = NU.e.LastCreatedEngine,
          oU = aU.m.tL[0];
        oU.x = UU / FU * 2 - 1, oU.y = -(uU / tU * 2 - 1), oU.z = AU?.NpU ? 1 : AU?.isNDCHalfZRange ? 0 : -1;
        const WU = aU.m.tL[1].lFU(oU.x, oU.y, 1 - 1e-8),
          KU = aU.m.tL[2],
          xU = aU.m.tL[3];
        aU.p.TransformCoordinatesToRef(oU, dU, KU), aU.p.TransformCoordinatesToRef(WU, dU, xU), this.origin.XM(KU), xU.subtractToRef(KU, this.direction), this.direction.normalize()
      }
    }

    function WU(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const pU = oU.Zero();
      return KU(UU, uU, FU, tU, pU, aU, gU), pU
    }

    function KU(UU, uU, FU, tU, gU, pU) {
      let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        NU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const dU = UU.uL();
      if (!pU && !(pU = UU.activeCamera) && !(pU = UU.cameraToUseForPointers)) return UU;
      const AU = pU.viewport,
        oU = dU.getRenderHeight(),
        {
          x: WU,
          y: KU,
          width: xU,
          height: LU
        } = AU.toGlobal(dU.getRenderWidth(), oU),
        eU = 1 / dU.getHardwareScalingLevel();
      return uU = uU * eU - WU, FU = FU * eU - (oU - KU - LU), gU.update(uU, FU, xU, LU, tU || aU.e.IdentityReadOnly, nU ? aU.e.IdentityReadOnly : pU.getViewMatrix(), pU.getProjectionMatrix(), NU), UU
    }

    function xU(UU, uU, FU, tU) {
      const aU = oU.Zero();
      return LU(UU, uU, FU, aU, tU), aU
    }

    function LU(UU, uU, FU, tU, gU) {
      if (!nU.b) return UU;
      const pU = UU.uL();
      if (!gU && !(gU = UU.activeCamera) && !(gU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
      const NU = gU.viewport,
        dU = pU.getRenderHeight(),
        {
          x: AU,
          y: oU,
          width: WU,
          height: KU
        } = NU.toGlobal(pU.getRenderWidth(), dU),
        xU = aU.e.Identity(),
        LU = 1 / pU.getHardwareScalingLevel();
      return uU = uU * LU - AU, FU = FU * LU - (dU - oU - KU), tU.update(uU, FU, WU, KU, xU, xU, gU.getProjectionMatrix()), UU
    }

    function eU(UU, uU, FU, tU, aU, gU, pU, nU) {
      return bU(UU, FU, tU, uU(tU, FU.enableDistantPicking), aU, gU, pU, nU)
    }

    function bU(UU, uU, FU, tU, aU, gU, pU, nU) {
      const NU = uU.intersects(tU, aU, pU, gU, FU, nU);
      return NU && NU.hit ? !aU && null != UU && NU.distance >= UU.distance ? null : NU : null
    }

    function qU(UU, uU) {
      return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? uU.intersectionThreshold : 0
    }

    function CU(UU) {
      const uU = UU.getClassName();
      if ("GreasedLineMesh" === uU) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const FU = UU.rawBoundingInfo;
      return {
        rawBoundingInfo: FU,
        intersectionThreshold: FU ? qU(uU, UU) : 0
      }
    }

    function vU(UU, uU, FU, tU, aU) {
      const gU = UU(FU, uU.enableDistantPicking);
      return gU.intersectsSphere(tU.KdU, aU) && gU.intersectsBox(tU.boundingBox, aU) ? gU : null
    }

    function iU(UU, uU, FU, tU, gU, pU) {
      let NU = null;
      const dU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
        oU = UU.cameraToUseForPointers || UU.activeCamera,
        WU = AU.internalPickerForMesh || eU,
        KU = WU === eU;
      for (let nU = 0; nU < UU.meshes.length; nU++) {
        const AU = UU.meshes[nU];
        if (FU) {
          if (!FU(AU, -1)) continue
        } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
        const xU = dU && AU.isWorldMatrixCameraDependent(),
          LU = AU.computeWorldMatrix(xU, oU);
        if (AU.hasThinInstances && AU.saU) {
          const UU = WU(NU, uU, AU, LU, !0, !0, pU);
          if (UU) {
            if (gU) return UU;
            const {
              rawBoundingInfo: nU,
              intersectionThreshold: dU
            } = CU(AU), oU = AU._thinInstanceDataStorage.matrixData;
            if (oU) {
              const UU = aU.m.Matrix[0],
                xU = aU.m.Matrix[1],
                eU = Math.min(AU.iFU, oU.length >> 4);
              for (let qU = 0; qU < eU; qU++) {
                if (FU && !FU(AU, qU)) continue;
                aU.e.FromArrayToRef(oU, qU << 4, UU), UU.multiplyToRef(LU, xU);
                const eU = KU && nU ? vU(uU, AU, xU, nU, dU) : null;
                if (KU && nU && !eU) continue;
                const CU = KU && eU ? bU(NU, AU, xU, eU, tU, gU, pU, !0) : WU(NU, uU, AU, xU, tU, gU, pU, !0);
                if (CU && (NU = CU, NU.thinInstanceIndex = qU, tU)) return NU
              }
            }
          }
        } else {
          const UU = WU(NU, uU, AU, LU, tU, gU, pU);
          if (UU && (NU = UU, tU)) return NU
        }
      }
      return NU || new nU.b
    }

    function sU(UU, uU, FU, tU) {
      if (!nU.b) return null;
      const gU = [],
        pU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
        NU = UU.cameraToUseForPointers || UU.activeCamera,
        dU = AU.internalPickerForMesh || eU,
        oU = dU === eU;
      for (let nU = 0; nU < UU.meshes.length; nU++) {
        const AU = UU.meshes[nU];
        if (FU) {
          if (!FU(AU, -1)) continue
        } else if (!AU.isEnabled() || !AU.isVisible || !AU.oe) continue;
        const WU = pU && AU.isWorldMatrixCameraDependent(),
          KU = AU.computeWorldMatrix(WU, NU);
        if (AU.hasThinInstances && AU.saU) {
          if (dU(null, uU, AU, KU, !0, !0, tU)) {
            const {
              rawBoundingInfo: UU,
              intersectionThreshold: pU
            } = CU(AU), nU = AU._thinInstanceDataStorage.matrixData;
            if (nU) {
              const NU = aU.m.Matrix[0],
                WU = aU.m.Matrix[1],
                xU = Math.min(AU.iFU, nU.length >> 4);
              for (let LU = 0; LU < xU; LU++) {
                if (FU && !FU(AU, LU)) continue;
                aU.e.FromArrayToRef(nU, LU << 4, NU), NU.multiplyToRef(KU, WU);
                const xU = oU && UU ? vU(uU, AU, WU, UU, pU) : null;
                if (oU && UU && !xU) continue;
                const eU = oU && xU ? bU(null, AU, WU, xU, !1, !1, tU, !0) : dU(null, uU, AU, WU, !1, !1, tU, !0);
                eU && (eU.thinInstanceIndex = LU, gU.push(eU))
              }
            }
          }
        } else {
          const UU = dU(null, uU, AU, KU, !1, !1, tU);
          UU && gU.push(UU)
        }
      }
      return gU
    }

    function GU(UU, uU, FU, tU, gU, pU) {
      if (!nU.b) return null;
      const NU = iU(UU, (tU => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null), UU._tempPickingRay)), tU, gU, !0);
      return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
    }

    function PU(UU, uU, FU, tU, gU, pU, nU) {
      const NU = iU(UU, ((tU, aU) => (UU._tempPickingRay || (UU._tempPickingRay = oU.Zero()), KU(UU, uU, FU, tU, UU._tempPickingRay, pU || null, !1, aU), UU._tempPickingRay)), tU, gU, !1, nU);
      return NU && (NU.ray = WU(UU, uU, FU, aU.e.Identity(), pU || null)), NU
    }

    function hU(UU, uU, FU, tU, gU) {
      const pU = iU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix, UU._cachedRayForTransform), UU._cachedRayForTransform)), FU, tU, !1, gU);
      return pU && (pU.ray = uU), pU
    }

    function EU(UU, uU, FU, tU, aU, gU) {
      return sU(UU, (tU => WU(UU, uU, FU, tU, aU || null)), tU, gU)
    }

    function yU(UU, uU, FU, tU) {
      return sU(UU, (FU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = aU.e.Identity()), FU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = oU.Zero()), oU.TransformToRef(uU, UU._pickWithRayInverseMatrix, UU._cachedRayForTransform), UU._cachedRayForTransform)), FU, tU)
    }

    function cU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tU = arguments.length > 3 ? arguments[3] : void 0,
        gU = arguments.length > 4 ? arguments[4] : void 0;
      tU || (tU = UU.getWorldMatrix()), uU.length = FU, gU ? uU.origin.XM(gU) : uU.origin.XM(UU.position);
      const pU = aU.m.tL[2];
      pU.set(0, 0, UU._scene.useRightHandedSystem ? -1 : 1);
      const nU = aU.m.tL[3];
      return aU.p.TransformNormalToRef(pU, tU, nU), aU.p.NormalizeToRef(nU, uU.direction), uU
    }

    function zU(UU, uU) {
      uU && (uU.prototype.getForwardRay = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        return cU(this, new oU(aU.p.Zero(), aU.p.Zero(), UU), UU, uU, FU)
      }, uU.prototype.getForwardRayToRef = function(UU) {
        return cU(this, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), UU && (dU.e._IsPickingAvailable = !0, UU.prototype.createPickingRay = function(UU, uU, FU, tU) {
        return WU(this, UU, uU, FU, tU, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    oU._TmpVector3 = (0, gU.d)(6, aU.p.Zero), oU._RayDistant = oU.Zero(), oU._Smallnum = 1e-8, oU._Rayl = 1e9
  },
  56645: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU.A
    });
    var tU = FU(43850),
      aU = FU(43972),
      gU = FU(56651);
    let pU = !1;
    pU || (pU = !0, (0, gU.c)(tU.g, aU.d), tU.g.prototype.createPickingRayToRef = function(UU, uU, FU, tU, aU) {
      let pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, gU.l)(this, UU, uU, FU, tU, aU, pU, nU)
    }, tU.g.prototype.createPickingRayInCameraSpace = function(UU, uU, FU) {
      return (0, gU.j)(this, UU, uU, FU)
    }, tU.g.prototype.createPickingRayInCameraSpaceToRef = function(UU, uU, FU, tU) {
      return (0, gU.g)(this, UU, uU, FU, tU)
    }, tU.g.prototype.pickWithBoundingInfo = function(UU, uU, FU, tU, aU) {
      return (0, gU.r)(this, UU, uU, FU, tU, aU)
    }, tU.g.prototype.hK = function(UU, uU, FU, tU, aU, pU) {
      let nU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, gU.x)(this, UU, uU, FU, tU, aU, pU, nU)
    }, tU.g.prototype.pickWithRay = function(UU, uU, FU, tU) {
      return (0, gU.t)(this, UU, uU, FU, tU)
    }, tU.g.prototype.multiPick = function(UU, uU, FU, tU, aU) {
      return (0, gU.o)(this, UU, uU, FU, tU, aU)
    }, tU.g.prototype.multiPickWithRay = function(UU, uU, FU) {
      return (0, gU.n)(this, UU, uU, FU)
    })
  },
  56659: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(44027),
      nU = FU(56662),
      NU = FU(43979),
      dU = FU(40440);
    let AU = (() => {
        var UU;
        let uU, FU, NU, dU, AU, oU, WU, KU, xU = nU.e,
          LU = [],
          eU = [],
          bU = [],
          qU = [],
          CU = [],
          vU = [],
          iU = [],
          sU = [],
          GU = [],
          PU = [],
          hU = [],
          EU = [],
          yU = [];
        return UU = class extends xU {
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
          constructor(UU, uU, FU, aU) {
            super(UU, FU, aU), this._shadowFrustumSize = ((0, tU.l)(this, LU), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, tU.l)(this, eU, !0), this.autoCalcShadowZBounds = ((0, tU.l)(this, bU), (0, tU.l)(this, qU, !1)), this._orthoLeft = ((0, tU.l)(this, CU), (0, tU.l)(this, vU, Number.MAX_VALUE)), this._orthoRight = ((0, tU.l)(this, iU), (0, tU.l)(this, sU, Number.MIN_VALUE)), this._orthoTop = ((0, tU.l)(this, GU), (0, tU.l)(this, PU, Number.MIN_VALUE)), this._orthoBottom = ((0, tU.l)(this, hU), (0, tU.l)(this, EU, Number.MAX_VALUE)), (0, tU.l)(this, yU), this.position = uU.scale(-1), this.direction = uU
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return pU.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(UU, uU, FU) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(UU) : this._setDefaultAutoExtendShadowProjectionMatrix(UU, uU, FU)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(UU) {
            const uU = this.vY().activeCamera;
            gU.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : uU ? uU.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : uU ? uU.maxZ : 1e4, UU, this.vY().uL().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(UU, uU, FU) {
            const tU = this.vY().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const UU = gU.p.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let tU = Number.MAX_VALUE,
                aU = -Number.MAX_VALUE;
              for (let pU = 0; pU < FU.length; pU++) {
                const nU = FU[pU];
                if (!nU) continue;
                const NU = nU.nD().boundingBox;
                for (let FU = 0; FU < NU.vectorsWorld.length; FU++) gU.p.TransformCoordinatesToRef(NU.vectorsWorld[FU], uU, UU), UU.x < this._orthoLeft && (this._orthoLeft = UU.x), UU.y < this._orthoBottom && (this._orthoBottom = UU.y), UU.x > this._orthoRight && (this._orthoRight = UU.x), UU.y > this._orthoTop && (this._orthoTop = UU.y), this.autoCalcShadowZBounds && (UU.z < tU && (tU = UU.z), UU.z > aU && (aU = UU.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = tU, this._shadowMaxZ = aU)
            }
            const aU = this._orthoRight - this._orthoLeft,
              pU = this._orthoTop - this._orthoBottom,
              nU = void 0 !== this.shadowMinZ ? this.shadowMinZ : tU?.minZ || 0,
              NU = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tU?.maxZ || 1e4,
              dU = this.vY().uL().NpU;
            gU.e.OrthoOffCenterLHToRef(this._orthoLeft - aU * this.shadowOrthoScale, this._orthoRight + aU * this.shadowOrthoScale, this._orthoBottom - pU * this.shadowOrthoScale, this._orthoTop + pU * this.shadowOrthoScale, dU ? NU : nU, dU ? nU : NU, UU, this.vY().uL().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(UU, uU) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, uU), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, uU), this)
          }
          transferToNodeMaterialEffect(UU, uU) {
            return this.computeTransformedInformation() ? (UU.setFloat3(uU, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (UU.setFloat3(uU, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(UU) {
            const uU = this._scene.uL();
            return !uU.NpU && uU.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(UU) {
            const uU = this._scene.uL();
            return uU.NpU && uU.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(UU, uU) {
            UU["DIRLIGHT" + uU] = !0
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(xU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.K)()], FU = [(0, aU.K)()], NU = [(0, aU.K)()], dU = [(0, aU.K)()], AU = [(0, aU.K)("orthoLeft")], oU = [(0, aU.K)("orthoRight")], WU = [(0, aU.K)("orthoTop")], KU = [(0, aU.K)("orthoBottom")], (0, tU.j)(UU, null, uU, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: UU => "shadowFrustumSize" in UU,
              get: UU => UU.shadowFrustumSize
            },
            metadata: gU
          }, null, LU), (0, tU.j)(UU, null, FU, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: UU => "shadowOrthoScale" in UU,
              get: UU => UU.shadowOrthoScale
            },
            metadata: gU
          }, null, LU), (0, tU.j)(null, null, NU, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoUpdateExtends" in UU,
              get: UU => UU.autoUpdateExtends,
              set: (UU, uU) => {
                UU.autoUpdateExtends = uU
              }
            },
            metadata: gU
          }, eU, bU), (0, tU.j)(null, null, dU, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoCalcShadowZBounds" in UU,
              get: UU => UU.autoCalcShadowZBounds,
              set: (UU, uU) => {
                UU.autoCalcShadowZBounds = uU
              }
            },
            metadata: gU
          }, qU, CU), (0, tU.j)(null, null, AU, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoLeft" in UU,
              get: UU => UU._orthoLeft,
              set: (UU, uU) => {
                UU._orthoLeft = uU
              }
            },
            metadata: gU
          }, vU, iU), (0, tU.j)(null, null, oU, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoRight" in UU,
              get: UU => UU._orthoRight,
              set: (UU, uU) => {
                UU._orthoRight = uU
              }
            },
            metadata: gU
          }, sU, GU), (0, tU.j)(null, null, WU, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoTop" in UU,
              get: UU => UU._orthoTop,
              set: (UU, uU) => {
                UU._orthoTop = uU
              }
            },
            metadata: gU
          }, PU, hU), (0, tU.j)(null, null, KU, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: UU => "_orthoBottom" in UU,
              get: UU => UU._orthoBottom,
              set: (UU, uU) => {
                UU._orthoBottom = uU
              }
            },
            metadata: gU
          }, EU, yU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      oU = !1;
    oU || (oU = !0, NU.b.AddNodeConstructor("Light_Type_1", ((UU, uU) => () => new AU(UU, gU.p.Zero(), uU))), (0, dU.f)("BABYLON.DirectionalLight", AU))
  },
  42080: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU,
      k: () => pU,
      m: () => nU
    });
    var tU = FU(40516);
    class aU {
      constructor(UU, uU, FU) {
        this.gradient = UU, this.color1 = uU, this.color2 = FU
      }
      getColorToRef(UU) {
        this.color2 ? tU.e.LerpToRef(this.color1, this.color2, Math.random(), UU) : UU.XM(this.color1)
      }
    }
    class gU {
      constructor(UU, uU) {
        this.gradient = UU, this.color = uU
      }
    }
    class pU {
      constructor(UU, uU, FU) {
        this.gradient = UU, this.factor1 = uU, this.factor2 = FU
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class nU {
      static GetCurrentGradient(UU, uU, FU) {
        if (uU[0].gradient > UU) return void FU(uU[0], uU[0], 1);
        for (let aU = 0; aU < uU.length - 1; aU++) {
          const tU = uU[aU],
            gU = uU[aU + 1];
          if (UU >= tU.gradient && UU <= gU.gradient) {
            return void FU(tU, gU, (UU - tU.gradient) / (gU.gradient - tU.gradient))
          }
        }
        const tU = uU.length - 1;
        FU(uU[tU], uU[tU], 1)
      }
    }
  },
  42088: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(42042);
    class pU {
      constructor() {
        this.direction1 = new tU.p(0, 1, 0), this.direction2 = new tU.p(0, 1, 0), this.minEmitBox = new tU.p(-.5, -.5, -.5), this.maxEmitBox = new tU.p(.5, .5, .5)
      }
      startDirectionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
          nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
          NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
        if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
        tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      startPositionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          nU = (0, aU.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          NU = (0, aU.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
        tU.p.TransformCoordinatesFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      clone() {
        const UU = new pU;
        return gU.e.DeepCopy(this, UU), UU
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
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU.minEmitBox = this.minEmitBox.opU(), UU.maxEmitBox = this.maxEmitBox.opU(), UU
      }
      parse(UU) {
        tU.p.FromArrayToRef(UU.direction1, 0, this.direction1), tU.p.FromArrayToRef(UU.direction2, 0, this.direction2), tU.p.FromArrayToRef(UU.minEmitBox, 0, this.minEmitBox), tU.p.FromArrayToRef(UU.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42036: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => pU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(42042);
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = UU, this.height = uU, this.radiusRange = FU, this.directionRandomizer = aU, this._tempVector = tU.p.Zero()
      }
      startDirectionFunction(UU, uU, FU, gU, pU) {
        FU.position.subtractToRef(UU.getTranslation(), this._tempVector), this._tempVector.normalize(), tU.p.TransformNormalToRef(this._tempVector, pU, this._tempVector);
        const nU = (0, aU.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let NU = Math.atan2(this._tempVector.x, this._tempVector.z);
        NU += (0, aU.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = nU, this._tempVector.x = Math.sin(NU), this._tempVector.z = Math.cos(NU), this._tempVector.normalize(), gU ? uU.XM(this._tempVector) : tU.p.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, UU, uU)
      }
      startPositionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(-this.height / 2, this.height / 2),
          nU = (0, aU.RandomRange)(0, 2 * Math.PI),
          NU = (0, aU.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          dU = Math.sqrt(NU) * this.radius,
          AU = dU * Math.cos(nU),
          oU = dU * Math.sin(nU);
        gU ? uU.lFU(AU, pU, oU) : tU.p.TransformCoordinatesFromFloatsToRef(AU, pU, oU, UU, uU)
      }
      clone() {
        const UU = new pU(this.radius, this.directionRandomizer);
        return gU.e.DeepCopy(this, UU), UU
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
    class nU extends pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, 1, 0),
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(0, 1, 0);
        super(UU, uU, FU), this.direction1 = aU, this.direction2 = gU
      }
      startDirectionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
          nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
          NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
        gU ? uU.lFU(pU, nU, NU) : tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      clone() {
        const UU = new nU(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return gU.e.DeepCopy(this, UU), UU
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
        return UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU
      }
      parse(UU) {
        super.parse(UU), tU.p.FromArrayToRef(UU.direction1, 0, this.direction1), tU.p.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
  },
  56673: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => Ou
    });
    var tU = FU(42080),
      aU = FU(40427),
      gU = FU(40401),
      pU = FU(43903),
      nU = FU(56678),
      NU = FU(40425),
      dU = FU(44049),
      AU = FU(40516),
      oU = FU(42088),
      WU = FU(42042),
      KU = FU(40429);
    class xU {
      constructor() {
        this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0)
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
          pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
          nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
        tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        tU ? uU.lFU(0, 0, 0) : gU.p.TransformCoordinatesFromFloatsToRef(0, 0, 0, UU, uU)
      }
      clone() {
        const UU = new xU;
        return WU.e.DeepCopy(this, UU), UU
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
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU
      }
      parse(UU) {
        gU.p.FromArrayToRef(UU.direction1, 0, this.direction1), gU.p.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class LU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = FU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, KU.RandomRange)(0, this.directionRandomizer),
          nU = (0, KU.RandomRange)(0, this.directionRandomizer),
          NU = (0, KU.RandomRange)(0, this.directionRandomizer);
        aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
          pU = (0, KU.RandomRange)(0, 1),
          nU = (0, KU.RandomRange)(0, 2 * Math.PI),
          NU = Math.acos(2 * pU - 1),
          dU = aU * Math.cos(nU) * Math.sin(NU),
          AU = aU * Math.cos(NU),
          oU = aU * Math.sin(nU) * Math.sin(NU);
        tU ? uU.lFU(dU, Math.abs(AU), oU) : gU.p.TransformCoordinatesFromFloatsToRef(dU, Math.abs(AU), oU, UU, uU)
      }
      clone() {
        const UU = new LU(this.radius, this.directionRandomizer);
        return WU.e.DeepCopy(this, UU), UU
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
    class eU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = UU, this.radiusRange = uU, this.directionRandomizer = FU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = FU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, KU.RandomRange)(0, this.directionRandomizer),
          nU = (0, KU.RandomRange)(0, this.directionRandomizer),
          NU = (0, KU.RandomRange)(0, this.directionRandomizer);
        aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        const aU = this.radius - (0, KU.RandomRange)(0, this.radius * this.radiusRange),
          pU = (0, KU.RandomRange)(0, 1),
          nU = (0, KU.RandomRange)(0, 2 * Math.PI),
          NU = Math.acos(2 * pU - 1),
          dU = aU * Math.cos(nU) * Math.sin(NU),
          AU = aU * Math.cos(NU),
          oU = aU * Math.sin(nU) * Math.sin(NU);
        tU ? uU.lFU(dU, AU, oU) : gU.p.TransformCoordinatesFromFloatsToRef(dU, AU, oU, UU, uU)
      }
      clone() {
        const UU = new eU(this.radius, this.directionRandomizer);
        return WU.e.DeepCopy(this, UU), UU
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
    class bU extends eU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gU.p(0, 1, 0),
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0);
        super(UU), this.direction1 = uU, this.direction2 = FU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
          pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
          nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
        tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
      }
      clone() {
        const UU = new bU(this.radius, this.direction1, this.direction2);
        return WU.e.DeepCopy(this, UU), UU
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
        return UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU
      }
      parse(UU) {
        super.parse(UU), gU.p.FromArrayToRef(UU.direction1, 0, this.direction1), gU.p.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    var qU = FU(42036);
    class CU {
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
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = FU, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = uU, this.radius = UU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = FU.position.subtract(UU.getTranslation()).normalize(),
          pU = (0, KU.RandomRange)(0, this.directionRandomizer),
          nU = (0, KU.RandomRange)(0, this.directionRandomizer),
          NU = (0, KU.RandomRange)(0, this.directionRandomizer);
        aU.x += pU, aU.y += nU, aU.z += NU, aU.normalize(), tU ? uU.XM(aU) : gU.p.TransformNormalFromFloatsToRef(aU.x, aU.y, aU.z, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        const aU = (0, KU.RandomRange)(0, 2 * Math.PI);
        let pU;
        this.emitFromSpawnPointOnly ? pU = 1e-4 : (pU = (0, KU.RandomRange)(0, this.heightRange), pU = 1 - pU * pU);
        let nU = this._radius - (0, KU.RandomRange)(0, this._radius * this.radiusRange);
        nU *= pU;
        const NU = nU * Math.sin(aU),
          dU = nU * Math.cos(aU),
          AU = pU * this._height;
        if (tU) return uU.x = NU, uU.y = AU, void(uU.z = dU);
        gU.p.TransformCoordinatesFromFloatsToRef(NU, AU, dU, UU, uU)
      }
      clone() {
        const UU = new CU(this._radius, this._angle, this.directionRandomizer);
        return WU.e.DeepCopy(this, UU), UU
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
    class vU extends CU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0),
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0);
        super(UU, uU), this.direction1 = FU, this.direction2 = tU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
          pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
          nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
        tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
      }
      clone() {
        const UU = new vU(this.radius, this.angle, this.direction1, this.direction2);
        return WU.e.DeepCopy(this, UU), UU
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
        return UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU
      }
      parse(UU) {
        super.parse(UU), gU.p.FromArrayToRef(UU.direction1, 0, this.direction1), gU.p.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
    class iU {
      get mesh() {
        return this._mesh
      }
      set mesh(UU) {
        this._mesh !== UU && (this._mesh = UU, UU ? (this._indices = UU.WpU(), this._positions = UU.getVerticesData(pU.n.PositionKind), this._normals = UU.getVerticesData(pU.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = gU.p.Zero(), this._mesh = null, this.direction1 = new gU.p(0, 1, 0), this.direction2 = new gU.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = UU
      }
      startDirectionFunction(UU, uU, FU, tU) {
        if (this.useMeshNormalsForDirection && this._normals) return void gU.p.TransformNormalToRef(this._storedNormal, UU, uU);
        const aU = (0, KU.RandomRange)(this.direction1.x, this.direction2.x),
          pU = (0, KU.RandomRange)(this.direction1.y, this.direction2.y),
          nU = (0, KU.RandomRange)(this.direction1.z, this.direction2.z);
        tU ? uU.lFU(aU, pU, nU) : gU.p.TransformNormalFromFloatsToRef(aU, pU, nU, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        if (!this._indices || !this._positions) return;
        const aU = 3 * (Math.random() * (this._indices.length / 3) | 0),
          pU = Math.random(),
          nU = Math.random() * (1 - pU),
          NU = 1 - pU - nU,
          dU = this._indices[aU],
          AU = this._indices[aU + 1],
          oU = this._indices[aU + 2],
          WU = gU.m.tL[0],
          KU = gU.m.tL[1],
          xU = gU.m.tL[2],
          LU = gU.m.tL[3];
        gU.p.FromArrayToRef(this._positions, 3 * dU, WU), gU.p.FromArrayToRef(this._positions, 3 * AU, KU), gU.p.FromArrayToRef(this._positions, 3 * oU, xU), LU.x = pU * WU.x + nU * KU.x + NU * xU.x, LU.y = pU * WU.y + nU * KU.y + NU * xU.y, LU.z = pU * WU.z + nU * KU.z + NU * xU.z, tU ? uU.lFU(LU.x, LU.y, LU.z) : gU.p.TransformCoordinatesFromFloatsToRef(LU.x, LU.y, LU.z, UU, uU), this.useMeshNormalsForDirection && this._normals && (gU.p.FromArrayToRef(this._normals, 3 * dU, WU), gU.p.FromArrayToRef(this._normals, 3 * AU, KU), gU.p.FromArrayToRef(this._normals, 3 * oU, xU), this._storedNormal.x = pU * WU.x + nU * KU.x + NU * xU.x, this._storedNormal.y = pU * WU.y + nU * KU.y + NU * xU.y, this._storedNormal.z = pU * WU.z + nU * KU.z + NU * xU.z)
      }
      clone() {
        const UU = new iU(this.mesh);
        return WU.e.DeepCopy(this, UU), UU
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
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU.meshId = this.mesh?.id, UU.useMeshNormalsForDirection = this.useMeshNormalsForDirection, UU
      }
      parse(UU, uU) {
        gU.p.FromArrayToRef(UU.direction1, 0, this.direction1), gU.p.FromArrayToRef(UU.direction2, 0, this.direction2), UU.meshId && uU && (this.mesh = uU.getLastMeshById(UU.meshId)), this.useMeshNormalsForDirection = UU.useMeshNormalsForDirection
      }
    }
    class sU {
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
        const uU = this._attractors.indexOf(UU); - 1 !== uU && this._attractors.splice(uU, 1)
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
        this._useLogarithmicDepth = UU && this.vY().uL().getCaps().fragmentDepthSupported
      }
      vY() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(UU) {
        switch (UU) {
          case sU.BLENDMODE_MULTIPLYADD:
            return;
          case sU.BLENDMODE_ADD:
            UU = 1;
            break;
          case sU.BLENDMODE_ONEONE:
            UU = 6;
            break;
          case sU.BLENDMODE_STANDARD:
            UU = 2;
            break;
          case sU.BLENDMODE_MULTIPLY:
            UU = 4;
            break;
          case sU.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(UU, uU, FU) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, UU, uU, FU), this
      }
      removeEmitRateGradient(UU) {
        return this._removeFactorGradient(this._emitRateGradients, UU), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : gU.p.Zero()
      }
      set direction1(UU) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = UU)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : gU.p.Zero()
      }
      set direction2(UU) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = UU)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : gU.p.Zero()
      }
      set minEmitBox(UU) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = UU)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : gU.p.Zero()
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
      _addFactorGradient(UU, uU, FU, aU) {
        const gU = new tU.k(uU, FU, aU);
        UU.push(gU), UU.sort(((UU, uU) => UU.gradient < uU.gradient ? -1 : UU.gradient > uU.gradient ? 1 : 0))
      }
      _removeFactorGradient(UU, uU) {
        if (!UU) return;
        let FU = 0;
        for (const tU of UU) {
          if (tU.gradient === uU) {
            UU.splice(FU, 1);
            break
          }
          FU++
        }
      }
      _removeGradientAndTexture(UU, uU, FU) {
        if (!uU) return this;
        let tU = 0;
        for (const aU of uU) {
          if (aU.gradient === UU) {
            uU.splice(tU, 1);
            break
          }
          tU++
        }
        return FU && FU.dispose(), this
      }
      constructor(UU) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = gU.p.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new gU.p(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = sU.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new gU.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new gU.p(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = gU.p.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new AU.e(1, 1, 1, 1), this.color2 = new AU.e(1, 1, 1, 1), this.colorDead = new AU.e(0, 0, 0, 1), this.textureMask = new AU.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new dU.e, this.id = UU, this.name = UU
      }
      createPointEmitter(UU, uU) {
        const FU = function(UU, uU) {
          const FU = new xU;
          return FU.direction1 = UU, FU.direction2 = uU, FU
        }(UU, uU);
        return this.particleEmitterType = FU, FU
      }
      createHemisphericEmitter() {
        const UU = function() {
          return new LU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = UU, UU
      }
      createSphereEmitter() {
        const UU = function() {
          return new eU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = UU, UU
      }
      createDirectedSphereEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gU.p(0, 1, 0),
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0);
          return new bU(UU, uU, FU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gU.p(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createCylinderEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new qU.e(UU, uU, FU, tU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = UU, UU
      }
      createDirectedCylinderEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0),
            aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new gU.p(0, 1, 0);
          return new qU.d(UU, uU, FU, tU, aU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new gU.p(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createConeEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new CU(UU, uU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = UU, UU
      }
      createDirectedConeEmitter() {
        const UU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0),
            tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0);
          return new vU(UU, uU, FU, tU)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new gU.p(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gU.p(0, 1, 0));
        return this.particleEmitterType = UU, UU
      }
      createBoxEmitter(UU, uU, FU, tU) {
        const aU = new oU.b;
        return this.particleEmitterType = aU, this.direction1 = UU, this.direction2 = uU, this.minEmitBox = FU, this.maxEmitBox = tU, aU
      }
      createMeshEmitter() {
        const UU = function() {
          return new iU(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = UU, UU
      }
    }
    sU.BLENDMODE_ONEONE = 0, sU.BLENDMODE_STANDARD = 1, sU.BLENDMODE_ADD = 2, sU.BLENDMODE_MULTIPLY = 3, sU.BLENDMODE_MULTIPLYADD = 4, sU.BLENDMODE_SUBTRACT = -1;
    class GU {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new AU.e(0, 0, 0, 0), this.currentColor2 = new AU.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = gU.p.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class PU {
      constructor(UU) {
        this.particleSystem = UU, this.position = gU.p.Zero(), this.direction = gU.p.Zero(), this.color = new AU.e(0, 0, 0, 0), this.colorStep = new AU.e(0, 0, 0, 0), this.initialColor = new AU.e(0, 0, 0, 0), this.colorDead = new AU.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new gU.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new GU, this.id = PU._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let UU = this.age,
          uU = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === uU ? (uU = 1, UU = this._properties.randomCellOffset) : UU += this._properties.randomCellOffset);
        const FU = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let tU;
        tU = this._properties.initialSpriteCellLoop ? (0, KU.Clamp)(UU * uU % this.lifeTime / this.lifeTime) : (0, KU.Clamp)(UU * uU / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + tU * FU | 0
      }
      _inheritParticleInfoToSubEmitter(UU) {
        if (UU.particleSystem.emitter.position) {
          const uU = UU.particleSystem.emitter;
          if (uU.position.XM(this.position), UU.inheritDirection) {
            const UU = gU.m.tL[0];
            this.direction.normalizeToRef(UU), uU.setDirection(UU, 0, Math.PI / 2)
          }
        } else {
          UU.particleSystem.emitter.XM(this.position)
        }
        this.direction.scaleToRef(UU.inheritedVelocityAmount / 2, gU.m.tL[0]), UU.particleSystem._inheritedVelocityOffset.XM(gU.m.tL[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const UU of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(UU)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = PU._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(UU) {
        UU.position.XM(this.position), this._properties.initialDirection ? UU._properties.initialDirection ? UU._properties.initialDirection.XM(this._properties.initialDirection) : UU._properties.initialDirection = this._properties.initialDirection.clone() : UU._properties.initialDirection = null, UU.direction.XM(this.direction), this._properties.localPosition && (UU._properties.localPosition ? UU._properties.localPosition.XM(this._properties.localPosition) : UU._properties.localPosition = this._properties.localPosition.clone()), UU.color.XM(this.color), UU.colorStep.XM(this.colorStep), UU.initialColor.XM(this.initialColor), UU.colorDead.XM(this.colorDead), UU.lifeTime = this.lifeTime, UU.age = this.age, UU._properties.randomCellOffset = this._properties.randomCellOffset, UU.size = this.size, UU.scale.XM(this.scale), UU.angle = this.angle, UU.angularSpeed = this.angularSpeed, UU.particleSystem = this.particleSystem, UU.cellIndex = this.cellIndex, UU.id = this.id, UU._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (UU._properties.currentColorGradient = this._properties.currentColorGradient, UU._properties.currentColor1.XM(this._properties.currentColor1), UU._properties.currentColor2.XM(this._properties.currentColor2)), this._properties.currentSizeGradient && (UU._properties.currentSizeGradient = this._properties.currentSizeGradient, UU._properties.currentSize1 = this._properties.currentSize1, UU._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (UU._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, UU._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, UU._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (UU._properties.currentVelocityGradient = this._properties.currentVelocityGradient, UU._properties.currentVelocity1 = this._properties.currentVelocity1, UU._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (UU._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, UU._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, UU._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (UU._properties.currentDragGradient = this._properties.currentDragGradient, UU._properties.currentDrag1 = this._properties.currentDrag1, UU._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (UU._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, UU._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, UU._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (UU.remapData && this.remapData ? UU.remapData.XM(this.remapData) : UU.remapData = new gU.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2 ? (UU._properties.randomNoiseCoordinates1.XM(this._properties.randomNoiseCoordinates1), UU._properties.randomNoiseCoordinates2.XM(this._properties.randomNoiseCoordinates2)) : (UU._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), UU._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), UU.metadata = this.metadata
      }
    }
    PU._Count = 0;
    var hU = FU(44872);
    class EU {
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
      constructor(UU, uU, FU, tU) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = uU, this.Mo = UU, this._scene = FU, this._host = tU, this._activeTargets = [], uU._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            rU: this._getCorrectLoopMode()
          }, this._animation.dataType === hU.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = gU.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const UU = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, UU)
        }
        if (this.Mo instanceof Array) {
          let UU = 0;
          for (const uU of this.Mo) this._preparePath(uU, UU), this._getOriginalValues(UU), UU++;
          this._targetIsArray = !0
        } else this._preparePath(this.Mo), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const aU = uU.getEvents();
        if (aU && aU.length > 0)
          for (const gU of aU) this._events.push(gU._clone());
        this._enableBlending = UU && UU.animationPropertiesOverride ? UU.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this._animation.targetPropertyPath;
        if (FU.length > 1) {
          let tU = UU;
          for (let UU = 0; UU < FU.length - 1; UU++) {
            const uU = FU[UU];
            if (tU = tU[uU], void 0 === tU) throw new Error(`Invalid property (${uU}) in property path (${FU.join(".")})`)
          }
          this._targetPath = FU[FU.length - 1], this._activeTargets[uU] = tU
        } else this._targetPath = FU[0], this._activeTargets[uU] = UU;
        if (void 0 === this._activeTargets[uU][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${FU.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Mo instanceof Array) {
            let UU = 0;
            for (const uU of this.Mo) void 0 !== this._originalValue[UU] && this._setValue(uU, this._activeTargets[UU], this._originalValue[UU], -1, UU), UU++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Mo, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(UU, uU) {
        if (this._targetIsArray)
          for (let FU = 0; FU < this.Mo.length; FU++) {
            const tU = this.Mo[FU];
            this._setValue(tU, this._activeTargets[FU], UU, uU, FU)
          } else this._setValue(this.Mo, this._directTarget, UU, uU, 0)
      }
      _getOriginalValues() {
        let UU, uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const FU = this._activeTargets[uU];
        if (hU.c.InheritOriginalValueFromActiveAnimations) {
          const UU = this._scene._activeAnimatables;
          for (let tU = 0; tU < UU.length; tU++) {
            const aU = UU[tU]._runtimeAnimations;
            for (let UU = 0; UU < aU.length; UU++) {
              const tU = aU[UU];
              if (tU !== this && tU._targetPath === this._targetPath)
                for (let UU = 0; UU < tU._activeTargets.length; UU++)
                  if (tU._activeTargets[UU] === FU && void 0 !== tU._originalValue[UU]) return void(tU._originalValue[UU] && tU._originalValue[UU].clone ? this._originalValue[uU] = tU._originalValue[UU].clone() : this._originalValue[uU] = tU._originalValue[UU])
            }
          }
        }
        UU = FU.getLocalMatrix && "_matrix" === this._targetPath ? FU.getLocalMatrix() : FU[this._targetPath], UU && UU.clone ? this._originalValue[uU] = UU.clone() : this._originalValue[uU] = UU
      }
      _registerTargetForLateAnimationBinding(UU, uU) {
        const FU = UU.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(FU), FU._lateAnimationHolders || (FU._lateAnimationHolders = {}), FU._lateAnimationHolders[UU.targetPath] || (FU._lateAnimationHolders[UU.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: uU
        }), UU.isAdditive ? (FU._lateAnimationHolders[UU.targetPath].additiveAnimations.push(UU), FU._lateAnimationHolders[UU.targetPath].totalAdditiveWeight += UU.weight) : (FU._lateAnimationHolders[UU.targetPath].animations.push(UU), FU._lateAnimationHolders[UU.targetPath].totalWeight += UU.weight)
      }
      _setValue(UU, uU, FU, tU, aU) {
        const pU = this._scene._animationWrites,
          nU = this._scene._animationWriteCount++;
        let NU = pU[nU];
        if (NU || (NU = pU[nU] = {
            runtimeAnimation: this,
            target: UU,
            weight: tU,
            additive: !1,
            blendingFactor: 1,
            fe: !1
          }), NU.runtimeAnimation = this, NU.target = UU, NU.weight = tU, NU.additive = this.isAdditive, NU.fe = !1, this._currentActiveTarget = uU, this._weight = tU, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const UU = uU[this._targetPath];
            UU.clone ? this._originalBlendValue = UU.clone() : this._originalBlendValue = UU
          }
          this._originalBlendValue.m ? hU.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? gU.e.DecomposeLerpToRef(this._originalBlendValue, FU, this._blendingFactor, this._currentValue) : this._currentValue = gU.e.DecomposeLerp(this._originalBlendValue, FU, this._blendingFactor) : this._currentValue ? gU.e.LerpToRef(this._originalBlendValue, FU, this._blendingFactor, this._currentValue) : this._currentValue = gU.e.Lerp(this._originalBlendValue, FU, this._blendingFactor) : this._currentValue = hU.c._UniversalLerp(this._originalBlendValue, FU, this._blendingFactor);
          const tU = UU && UU.animationPropertiesOverride ? UU.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          NU.blendingFactor = this._blendingFactor, this._blendingFactor += tU
        } else NU.blendingFactor = 1, this._currentValue ? this._currentValue.XM ? this._currentValue.XM(FU) : this._currentValue = FU : this._currentValue = FU?.clone ? FU.clone() : FU; - 1 !== tU ? this._registerTargetForLateAnimationBinding(this, this._originalValue[aU]) : this._animationState.rU === hU.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[aU], uU[this._targetPath]) : uU[this._targetPath] = this._originalValue[aU] + this._currentValue : uU[this._targetPath] = this._currentValue, UU.SaU && UU.SaU(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Mo && this.Mo.animationPropertiesOverride) {
          return "MorphTarget" === this.Mo.getClassName?.() && null == this.Mo._animationPropertiesOverride ? this._animation.rU : this.Mo.animationPropertiesOverride.rU
        }
        return this._animation.rU
      }
      goToFrame(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const FU = this._animation.getKeys();
        UU < FU[0].frame ? UU = FU[0].frame : UU > FU[FU.length - 1].frame && (UU = FU[FU.length - 1].frame);
        const tU = this._events;
        if (tU.length)
          for (let gU = 0; gU < tU.length; gU++) tU[gU].onlyOnce || (tU[gU].isDone = tU[gU].frame < UU);
        this._currentFrame = UU;
        const aU = this._animation._interpolate(UU, this._animationState);
        this.setValue(aU, uU)
      }
      _prepareForSpeedRatioChange(UU) {
        const uU = this._previousElapsedTime * (this._animation.framePerSecond * UU) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - uU
      }
      animate(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const pU = this._animation,
          nU = pU.targetPropertyPath;
        if (!nU || nU.length < 1) return this._stopped = !0, !1;
        let NU, dU = !0;
        const AU = this._events;
        let oU;
        if (this._coreRuntimeAnimation) oU = FU - uU, NU = this._coreRuntimeAnimation.currentFrame, this._currentFrame = NU, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let gU;
          (uU < this._minFrame || uU > this._maxFrame) && (uU = this._minFrame), (FU < this._minFrame || FU > this._maxFrame) && (FU = this._maxFrame), oU = FU - uU;
          let nU = UU * (pU.framePerSecond * aU) / 1e3 + this._absoluteFrameOffset,
            WU = 0,
            KU = !1;
          const xU = tU && this._animationState.rU === hU.c.ANIMATIONLOOPMODE_YOYO;
          if (xU) {
            const UU = (nU - uU) / oU,
              FU = Math.sin(UU * Math.PI);
            nU = Math.abs(FU) * oU + uU;
            const tU = FU >= 0 ? 1 : -1;
            this._yoyoDirection !== tU && (KU = !0), this._yoyoDirection = tU
          }
          if (this._previousElapsedTime = UU, this._previousAbsoluteFrame = nU, !tU && FU >= uU && (nU >= oU && aU > 0 || nU <= 0 && aU < 0)) dU = !1, WU = pU.evaluate(FU);
          else if (!tU && uU >= FU && (nU <= oU && aU < 0 || nU >= 0 && aU > 0)) dU = !1, WU = pU.evaluate(uU);
          else if (this._animationState.rU !== hU.c.ANIMATIONLOOPMODE_CYCLE) {
            const UU = FU.toString() + uU.toString();
            if (!this._offsetsCache[UU]) {
              this._animationState.repeatCount = 0, this._animationState.rU = hU.c.ANIMATIONLOOPMODE_CYCLE;
              const tU = pU._interpolate(uU, this._animationState),
                aU = pU._interpolate(FU, this._animationState);
              switch (this._animationState.rU = this._getCorrectLoopMode(), pU.dataType) {
                case hU.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[UU] = aU - tU;
                  break;
                case hU.c.ANIMATIONTYPE_QUATERNION:
                case hU.c.ANIMATIONTYPE_VECTOR3:
                case hU.c.ANIMATIONTYPE_VECTOR2:
                case hU.c.ANIMATIONTYPE_SIZE:
                case hU.c.ANIMATIONTYPE_COLOR3:
                case hU.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[UU] = aU.subtract(tU)
              }
              this._highLimitsCache[UU] = aU
            }
            WU = this._highLimitsCache[UU], gU = this._offsetsCache[UU]
          }
          if (void 0 === gU) switch (pU.dataType) {
            case hU.c.ANIMATIONTYPE_FLOAT:
              gU = 0;
              break;
            case hU.c.ANIMATIONTYPE_QUATERNION:
              gU = hU.o;
              break;
            case hU.c.ANIMATIONTYPE_VECTOR3:
              gU = hU.u;
              break;
            case hU.c.ANIMATIONTYPE_VECTOR2:
              gU = hU.q;
              break;
            case hU.c.ANIMATIONTYPE_SIZE:
              gU = hU.p;
              break;
            case hU.c.ANIMATIONTYPE_COLOR3:
              gU = hU.i;
              break;
            case hU.c.ANIMATIONTYPE_COLOR4:
              gU = hU.m
          }
          const LU = this._host ? this._host.syncRoot : null;
          let eU, bU = this._playbackFrames,
            qU = !1;
          if (LU) {
            const UU = LU.toFrame - LU.fromFrame,
              FU = LU.masterFrame,
              tU = (FU - LU.fromFrame) / UU;
            NU = uU + oU * tU;
            const aU = LU.getAnimations()[0];
            if (aU && 0 !== UU) {
              const UU = oU * tU,
                uU = aU._playbackTo - aU._playbackFrom;
              if (0 !== uU && aU._playbackFrom <= LU.fromFrame && aU._playbackTo >= LU.toFrame) {
                bU = oU * Math.round((aU._playbackFrames - (aU._currentFrame - aU._playbackFrom)) / uU) + UU
              } else qU = (FU - this._playbackSyncMasterFrame) * (aU._playbackFrames - this._playbackSyncMasterPlayed) < 0, bU = UU;
              qU = qU || aU._playbackJumped, this._playbackSyncMasterPlayed = aU._playbackFrames, this._playbackSyncMasterFrame = FU
            }
          } else NU = nU > 0 && uU > FU || nU < 0 && uU < FU ? dU && 0 !== oU ? FU + nU % oU : uU : dU && 0 !== oU ? uU + nU % oU : FU;
          if (!xU && (aU > 0 && this.currentFrame > NU || aU < 0 && this.currentFrame < NU) || xU && KU) {
            this._onLoop();
            for (let UU = 0; UU < AU.length; UU++) AU[UU].onlyOnce || (AU[UU].isDone = !1);
            this._animationState.key = aU > 0 ? 0 : pU.getKeys().length - 1
          }
          if (this._currentFrame = NU, this._animationState.repeatCount = 0 === oU ? 0 : nU / oU | 0, this._animationState.highLimitValue = WU, this._animationState.offsetValue = gU, this._playbackFrom = uU, this._playbackTo = FU, this._playbackJumped = qU, this._playbackSyncRoot = LU, LU) eU = bU;
          else if (dU) eU = xU ? NU === uU && nU === FU ? oU : NU - uU : nU;
          else {
            const UU = 0 !== oU ? Math.floor(this._playbackFrames / oU) : 0;
            eU = (NU === FU ? UU + 1 : UU) * oU
          }
          this._playbackFrames = eU, this._playbackProgress = this._animationState.rU === hU.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? oU : eU
        }
        const WU = pU._interpolate(NU, this._animationState);
        if (this.setValue(WU, gU), AU.length)
          for (let KU = 0; KU < AU.length; KU++)
            if (oU >= 0 && NU >= AU[KU].frame && AU[KU].frame >= uU || oU < 0 && NU <= AU[KU].frame && AU[KU].frame <= uU) {
              const UU = AU[KU];
              UU.isDone || (UU.onlyOnce && (AU.splice(KU, 1), KU--), UU.isDone = !0, UU.action(NU))
            } return dU || (this._stopped = !0), dU
      }
    }
    var yU = FU(43681);
    class cU {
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
        for (let uU = 0; uU < this._runtimeAnimations.length; uU++) {
          this._runtimeAnimations[uU]._prepareForSpeedRatioChange(UU)
        }
        this._speedRatio = UU, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          nU = arguments.length > 6 ? arguments[6] : void 0,
          NU = arguments.length > 7 ? arguments[7] : void 0,
          dU = arguments.length > 8 ? arguments[8] : void 0,
          AU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          oU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = uU, this.fromFrame = FU, this.toFrame = tU, this.loopAnimation = gU, this.onAnimationEnd = nU, this.onAnimationLoop = dU, this.isAdditive = AU, this.playOrder = oU, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.ko = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new aU.c, this.onAnimationLoopObservable = new aU.c, this._scene = UU, NU && this.appendAnimations(uU, NU), this._speedRatio = pU, UU._activeAnimatables.push(this)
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
      appendAnimations(UU, uU) {
        for (let FU = 0; FU < uU.length; FU++) {
          const tU = uU[FU],
            aU = new EU(UU, tU, this._scene, this);
          aU._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(aU)
        }
      }
      getAnimationByTargetProperty(UU) {
        const uU = this._runtimeAnimations;
        for (let FU = 0; FU < uU.length; FU++)
          if (uU[FU].animation.targetProperty === UU) return uU[FU].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(UU) {
        const uU = this._runtimeAnimations;
        for (let FU = 0; FU < uU.length; FU++)
          if (uU[FU].animation.targetProperty === UU) return uU[FU];
        return null
      }
      reset() {
        const UU = this._runtimeAnimations;
        for (let uU = 0; uU < UU.length; uU++) UU[uU].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(UU) {
        const uU = this._runtimeAnimations;
        for (let FU = 0; FU < uU.length; FU++) uU[FU].animation.enableBlending = !0, uU[FU].animation.blendingSpeed = UU
      }
      disableBlending() {
        const UU = this._runtimeAnimations;
        for (let uU = 0; uU < UU.length; uU++) UU[uU].animation.enableBlending = !1
      }
      goToFrame(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this._runtimeAnimations;
        if (FU[0]) {
          const uU = FU[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? FU[0].currentFrame;
          const tU = 0 === this.speedRatio ? 0 : (UU - this._frameToSyncFromJump) / uU * 1e3 / this.speedRatio;
          this._manualJumpDelay = -tU
        }
        for (let tU = 0; tU < FU.length; tU++) FU[tU].goToFrame(UU, uU ? this._weight : -1);
        this._goToFrame = UU
      }
      get paused() {
        return this.ko
      }
      pause() {
        this.ko || (this.ko = !0)
      }
      restart() {
        this.ko = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (UU || uU) {
          const aU = this._scene._activeAnimatables.indexOf(this);
          if (aU > -1) {
            const gU = this._runtimeAnimations;
            for (let FU = gU.length - 1; FU >= 0; FU--) {
              const tU = gU[FU];
              UU && tU.animation.name != UU || (uU && !uU(tU.target) || (tU.dispose(), gU.splice(FU, 1)))
            }
            0 == gU.length && (FU || this._scene._activeAnimatables.splice(aU, 1), tU || this._raiseOnAnimationEnd())
          }
        } else {
          const UU = this._scene._activeAnimatables.indexOf(this);
          if (UU > -1) {
            FU || this._scene._activeAnimatables.splice(UU, 1);
            const uU = this._runtimeAnimations;
            for (let UU = 0; UU < uU.length; UU++) uU[UU].dispose();
            this._runtimeAnimations.length = 0, tU || this._raiseOnAnimationEnd()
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
        if (this.ko) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = UU), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = UU, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += UU - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !cU.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let uU = !1;
        const FU = this._runtimeAnimations;
        let tU;
        for (tU = 0; tU < FU.length; tU++) {
          const aU = FU[tU].animate(UU - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          uU = uU || aU
        }
        if (this.animationStarted = uU, !uU) {
          if (this.disposeOnEnd)
            for (tU = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(tU, 1), tU = 0; tU < FU.length; tU++) FU[tU].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return uU
      }
    }

    function zU(UU) {
      if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return UU.originalValue;
      let uU = 1;
      const FU = gU.m.tL[0],
        tU = gU.m.tL[1],
        aU = gU.m.Quaternion[0];
      let pU = 0;
      const nU = UU.animations[0],
        NU = UU.originalValue;
      let dU, AU = !1;
      if (UU.totalWeight < 1) dU = 1 - UU.totalWeight, NU.decompose(tU, aU, FU);
      else {
        if (pU = 1, uU = UU.totalWeight, dU = nU.weight / uU, 1 == dU) {
          if (!UU.totalAdditiveWeight) return nU.currentValue;
          AU = !0
        }
        nU.currentValue.decompose(tU, aU, FU)
      }
      if (!AU) {
        tU.scaleInPlace(dU), FU.scaleInPlace(dU), aU.scaleInPlace(dU);
        for (let nU = pU; nU < UU.animations.length; nU++) {
          const pU = UU.animations[nU];
          if (0 === pU.weight) continue;
          dU = pU.weight / uU;
          const NU = gU.m.tL[2],
            AU = gU.m.tL[3],
            oU = gU.m.Quaternion[1];
          pU.currentValue.decompose(AU, oU, NU), AU.scaleAndAddToRef(dU, tU), oU.scaleAndAddToRef(gU.h.Dot(aU, oU) > 0 ? dU : -dU, aU), NU.scaleAndAddToRef(dU, FU)
        }
        aU.normalize()
      }
      for (let WU = 0; WU < UU.additiveAnimations.length; WU++) {
        const uU = UU.additiveAnimations[WU];
        if (0 === uU.weight) continue;
        const pU = gU.m.tL[2],
          nU = gU.m.tL[3],
          NU = gU.m.Quaternion[1];
        uU.currentValue.decompose(nU, NU, pU), nU.multiplyToRef(tU, nU), gU.p.LerpToRef(tU, nU, uU.weight, tU), aU.multiplyToRef(NU, NU), gU.h.SlerpToRef(aU, NU, uU.weight, aU), pU.scaleAndAddToRef(uU.weight, FU)
      }
      const oU = nU ? nU._animationState.workValue : gU.m.Matrix[0].clone();
      return gU.e.ComposeToRef(tU, aU, FU, oU), oU
    }

    function JU(UU, uU) {
      if (0 === UU.totalWeight && 0 === UU.totalAdditiveWeight) return uU;
      const FU = UU.animations[0],
        tU = UU.originalValue;
      let aU = uU;
      if (0 === UU.totalWeight && UU.totalAdditiveWeight > 0) aU.XM(tU);
      else if (1 === UU.animations.length) {
        if (gU.h.SlerpToRef(tU, FU.currentValue, Math.min(1, UU.totalWeight), aU), 0 === UU.totalAdditiveWeight) return aU
      } else if (UU.animations.length > 1) {
        let FU, pU, nU = 1;
        if (UU.totalWeight < 1) {
          const uU = 1 - UU.totalWeight;
          FU = [], pU = [], FU.push(tU), pU.push(uU)
        } else {
          if (2 === UU.animations.length && (gU.h.SlerpToRef(UU.animations[0].currentValue, UU.animations[1].currentValue, UU.animations[1].weight / UU.totalWeight, uU), 0 === UU.totalAdditiveWeight)) return uU;
          FU = [], pU = [], nU = UU.totalWeight
        }
        for (let uU = 0; uU < UU.animations.length; uU++) {
          const tU = UU.animations[uU];
          FU.push(tU.currentValue), pU.push(tU.weight / nU)
        }
        let NU = 0;
        for (let UU = 0; UU < FU.length;) UU ? (NU += pU[UU], gU.h.SlerpToRef(aU, FU[UU], pU[UU] / NU, aU), UU++) : (gU.h.SlerpToRef(FU[UU], FU[UU + 1], pU[UU + 1] / (pU[UU] + pU[UU + 1]), uU), aU = uU, NU = pU[UU] + pU[UU + 1], UU += 2)
      }
      for (let pU = 0; pU < UU.additiveAnimations.length; pU++) {
        const uU = UU.additiveAnimations[pU];
        0 !== uU.weight && (aU.multiplyToRef(uU.currentValue, gU.m.Quaternion[0]), gU.h.SlerpToRef(aU, gU.m.Quaternion[0], uU.weight, aU))
      }
      return aU
    }

    function SU(UU, uU) {
      uU && (uU.prototype.copyAnimationRange = function(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new hU.c(this.name, "_matrix", UU.animations[0].framePerSecond, hU.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const gU = UU.animations[0].getRange(uU);
        if (!gU) return !1;
        const pU = gU.from,
          nU = gU.to,
          NU = UU.animations[0].getKeys(),
          dU = UU.length,
          AU = UU.getParent(),
          oU = this.getParent(),
          WU = tU && AU && dU && this.length && dU !== this.length,
          KU = WU && oU && AU ? oU.length / AU.length : 1,
          xU = tU && !oU && aU && (1 !== aU.x || 1 !== aU.y || 1 !== aU.z),
          LU = this.animations[0].getKeys();
        let eU, bU, qU;
        for (let CU = 0, vU = NU.length; CU < vU; CU++) eU = NU[CU], eU.frame >= pU && eU.frame <= nU && (tU ? (qU = eU.value.clone(), WU ? (bU = qU.getTranslation(), qU.setTranslation(bU.scaleInPlace(KU))) : xU && aU ? (bU = qU.getTranslation(), qU.setTranslation(bU.multiplyInPlace(aU))) : qU = eU.value) : qU = eU.value, LU.push({
          frame: eU.frame + FU,
          value: qU
        }));
        return this.animations[0].createRange(uU, pU + FU, nU + FU), !0
      }), UU && (UU.prototype._animate = function(UU) {
        const uU = this._animationWrites,
          FU = this._animationWriteCount;
        let tU = 0;
        for (let gU = this._animationStepWriteCount; gU < FU; gU++) {
          const UU = uU[gU];
          UU.fe && -1 === UU.weight || (UU.fe = !0, uU[gU] = uU[tU], uU[tU] = UU, tU++)
        }
        for (let gU = tU; gU < FU; gU++) {
          const UU = uU[gU];
          UU.runtimeAnimation = null, UU.target = null
        }
        if (this._animationWriteCount = tU, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const aU = yU.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = aU
        }
        this.deltaTime = void 0 !== UU ? UU : this.useConstantAnimationDeltaTime ? 16 : (aU - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = aU;
        const pU = this._activeAnimatables;
        if (0 === pU.length) return;
        this._animationTime += this.deltaTime;
        const nU = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let gU = 0; gU < pU.length; gU++) {
          const UU = pU[gU];
          !UU._animate(nU) && UU.disposeOnEnd && gU--
        }! function(UU) {
          if (UU._registeredForLateAnimationBindings.length) {
            for (let uU = 0; uU < UU._registeredForLateAnimationBindings.length; uU++) {
              const FU = UU._registeredForLateAnimationBindings.data[uU];
              for (const UU in FU._lateAnimationHolders) {
                const uU = FU._lateAnimationHolders[UU],
                  tU = uU.animations[0],
                  aU = uU.originalValue;
                if (void 0 === aU || null === aU) continue;
                const pU = hU.c.AllowMatrixDecomposeForInterpolation && aU.m;
                let nU = FU[UU];
                if (pU) nU = zU(uU);
                else if (void 0 !== aU.w) nU = JU(uU, nU || gU.h.Identity());
                else {
                  let UU = 0,
                    FU = 1;
                  const gU = tU && tU._animationState.rU === hU.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (uU.totalWeight < 1) nU = gU ? aU.clone ? aU.clone() : aU : tU && aU.scale ? aU.scale(1 - uU.totalWeight) : tU ? aU * (1 - uU.totalWeight) : aU.clone ? aU.clone() : aU;
                  else if (tU) {
                    FU = uU.totalWeight;
                    const pU = tU.weight / FU;
                    nU = 1 !== pU ? tU.currentValue.scale ? tU.currentValue.scale(pU) : tU.currentValue * pU : (uU.animations.length > 1 || uU.additiveAnimations.length > 0) && tU.currentValue.clone ? tU.currentValue.clone() : tU.currentValue, gU && (nU.addToRef ? nU.addToRef(aU, nU) : nU += aU), UU = 1
                  }
                  for (let tU = UU; tU < uU.animations.length; tU++) {
                    const UU = uU.animations[tU],
                      aU = UU.weight / FU;
                    aU && (UU.currentValue.scaleAndAddToRef ? UU.currentValue.scaleAndAddToRef(aU, nU) : nU += UU.currentValue * aU)
                  }
                  for (let tU = 0; tU < uU.additiveAnimations.length; tU++) {
                    const UU = uU.additiveAnimations[tU],
                      FU = UU.weight;
                    FU && (UU.currentValue.scaleAndAddToRef ? UU.currentValue.scaleAndAddToRef(FU, nU) : nU += UU.currentValue * FU)
                  }
                }
                FU[UU] = nU
              }
              FU._lateAnimationHolders = {}
            }
            UU._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, UU.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((UU, uU) => UU.playOrder - uU.playOrder))
      }, UU.prototype.beginWeightedAnimation = function(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 ? arguments[7] : void 0,
          NU = arguments.length > 8 ? arguments[8] : void 0,
          dU = arguments.length > 9 ? arguments[9] : void 0,
          AU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const oU = this.beginAnimation(UU, uU, FU, aU, gU, pU, nU, !1, NU, dU, AU);
        return oU.weight = tU, oU
      }, UU.prototype.beginAnimation = function(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          NU = arguments.length > 8 ? arguments[8] : void 0,
          dU = arguments.length > 9 ? arguments[9] : void 0,
          AU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (aU < 0) {
          const UU = uU;
          uU = FU, FU = UU, aU = -aU
        }
        uU > FU && (aU = -aU), nU && this.stopAnimation(UU, void 0, NU), pU || (pU = new cU(this, UU, uU, FU, tU, aU, gU, void 0, dU, AU));
        const oU = !NU || NU(UU);
        if (UU.animations && oU && pU.appendAnimations(UU, UU.animations), UU.getAnimatables) {
          const AU = UU.getAnimatables();
          for (let UU = 0; UU < AU.length; UU++) this.beginAnimation(AU[UU], uU, FU, tU, aU, gU, pU, nU, NU, dU)
        }
        return pU.reset(), pU
      }, UU.prototype.beginHierarchyAnimation = function(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 ? arguments[7] : void 0,
          NU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          dU = arguments.length > 9 ? arguments[9] : void 0,
          AU = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const oU = UU.getDescendants(uU),
          WU = [];
        WU.push(this.beginAnimation(UU, FU, tU, aU, gU, pU, nU, NU, dU, void 0, AU));
        for (const KU of oU) WU.push(this.beginAnimation(KU, FU, tU, aU, gU, pU, nU, NU, dU, void 0, AU));
        return WU
      }, UU.prototype.beginDirectAnimation = function(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (gU < 0) {
          const UU = FU;
          FU = tU, tU = UU, gU = -gU
        }
        FU > tU && (gU = -gU);
        return new cU(this, UU, FU, tU, aU, gU, arguments.length > 6 ? arguments[6] : void 0, uU, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, UU.prototype.beginDirectHierarchyAnimation = function(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        let dU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const AU = UU.getDescendants(uU),
          oU = [];
        oU.push(this.beginDirectAnimation(UU, FU, tU, aU, gU, pU, nU, NU, dU));
        for (const WU of AU) oU.push(this.beginDirectAnimation(WU, FU, tU, aU, gU, pU, nU, NU, dU));
        return oU
      }, UU.prototype.getAnimatableByTarget = function(UU) {
        for (let uU = 0; uU < this._activeAnimatables.length; uU++)
          if (this._activeAnimatables[uU].target === UU) return this._activeAnimatables[uU];
        return null
      }, UU.prototype.getAllAnimatablesByTarget = function(UU) {
        const uU = [];
        for (let FU = 0; FU < this._activeAnimatables.length; FU++) this._activeAnimatables[FU].target === UU && uU.push(this._activeAnimatables[FU]);
        return uU
      }, UU.prototype.stopAnimation = function(UU, uU, FU) {
        const tU = this.getAllAnimatablesByTarget(UU);
        for (const aU of tU) aU.stop(uU, FU)
      }, UU.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let UU = 0; UU < this._activeAnimatables.length; UU++) this._activeAnimatables[UU].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const UU of this.animationGroups) UU.stop()
      })
    }
    cU.ProcessPausedAnimatables = !1;
    var ZU, jU = FU(40417),
      QU = FU(43979),
      rU = FU(43658);
    class IU extends QU.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(UU) {
        (UU.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.XM(UU), this._markAsDirtyAndDecompose())
      }
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(UU, uU.vY(), !1), this.name = UU, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = uU, this._localMatrix = tU?.clone() ?? gU.e.Identity(), this._restMatrix = aU ?? this._localMatrix.clone(), this._bindMatrix = pU ?? this._localMatrix.clone(), this._index = nU, this._absoluteMatrix = new gU.e, this._absoluteBindMatrix = new gU.e, this._absoluteInverseBindMatrix = new gU.e, this._finalMatrix = new gU.e, uU.bones.push(this), this.setParent(FU, !1), this._updateAbsoluteBindMatrices()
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
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== UU) {
          if (this.parent) {
            const UU = this.parent.children.indexOf(this); - 1 !== UU && this.parent.children.splice(UU, 1)
          }
          this._parentNode = UU, this.parent && this.parent.children.push(this), uU && this._updateAbsoluteBindMatrices(), this.SaU()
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
        this._restMatrix.XM(UU)
      }
      setRestPose(UU) {
        this.setRestMatrix(UU)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(UU) {
        this.cFU(UU)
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
          const UU = gU.m.tL[0],
            uU = gU.m.Quaternion[0],
            FU = gU.m.tL[1];
          this.getRestMatrix().decompose(UU, uU, FU), this._linkedTransformNode.position.XM(FU), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? gU.h.Identity(), this._linkedTransformNode.rotationQuaternion.XM(uU), this._linkedTransformNode.Qo.XM(UU)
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
        return this._decompose(), this.TtU
      }
      set position(UU) {
        this._decompose(), this.TtU.XM(UU), this._markAsDirtyAndCompose()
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
      get Qo() {
        return this.getScale()
      }
      set Qo(UU) {
        this.setScale(UU)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = gU.p.Zero(), this._localRotation = gU.h.Zero(), this.TtU = gU.p.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.TtU))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, gU.e.ComposeToRef(this._localScaling, this._localRotation, this.TtU, this._localMatrix)) : this._needToCompose = !1)
      }
      cFU(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.XM(UU), uU && this._updateAbsoluteBindMatrices(), FU ? this._matrix = UU : this.SaU()
      }
      _updateAbsoluteBindMatrices(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (UU || (UU = this._bindMatrix), this.parent ? UU.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.XM(UU), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), uU)
          for (let FU = 0; FU < this.children.length; FU++) this.children[FU]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      SaU() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.SaU(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.SaU(), this._needToDecompose = !0
      }
      _updatePosition(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aU = this.getLocalMatrix();
        if (0 == uU) tU ? (aU.addAtIndex(12, UU.x), aU.addAtIndex(13, UU.y), aU.addAtIndex(14, UU.z)) : aU.setTranslationFromFloats(UU.x, UU.y, UU.z);
        else {
          const uU = IU._TmpMats[0],
            pU = IU._TmpVecs[0];
          this.parent ? (uU.XM(this.parent.getAbsoluteMatrix()), FU && uU.multiplyToRef(FU.getWorldMatrix(), uU)) : gU.e.IdentityToRef(uU), tU && uU.setTranslationFromFloats(0, 0, 0), uU.invert(), gU.p.TransformCoordinatesToRef(UU, uU, pU), tU ? (aU.addAtIndex(12, pU.x), aU.addAtIndex(13, pU.y), aU.addAtIndex(14, pU.z)) : aU.setTranslationFromFloats(pU.x, pU.y, pU.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(UU, uU, FU, !0)
      }
      setPosition(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(UU, uU, FU, !1)
      }
      setAbsolutePosition(UU, uU) {
        this.setPosition(UU, 1, uU)
      }
      scale(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aU = this.getLocalMatrix(),
          pU = IU._TmpMats[0];
        gU.e.ScalingToRef(UU, uU, FU, pU), pU.multiplyToRef(aU, aU), pU.invert();
        for (const gU of this.children) {
          const tU = gU.getLocalMatrix();
          tU.multiplyToRef(pU, tU), tU.multiplyAtIndex(12, UU), tU.multiplyAtIndex(13, uU), tU.multiplyAtIndex(14, FU), gU._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), tU)
          for (const gU of this.children) gU.scale(UU, uU, FU, tU)
      }
      setScale(UU) {
        this._decompose(), this._localScaling.XM(UU), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(UU) {
        this._decompose(), UU.XM(this._localScaling)
      }
      setYawPitchRoll(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === tU) {
          const pU = IU._TmpQuat;
          return gU.h.RotationYawPitchRollToRef(UU, uU, FU, pU), void this.setRotationQuaternion(pU, tU, aU)
        }
        const pU = IU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pU, aU)) return;
        const nU = IU._TmpMats[1];
        gU.e.RotationYawPitchRollToRef(UU, uU, FU, nU), pU.multiplyToRef(nU, nU), this._rotateWithMatrix(nU, tU, aU)
      }
      rotate(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        const aU = IU._TmpMats[0];
        aU.setTranslationFromFloats(0, 0, 0), gU.e.RotationAxisToRef(UU, uU, aU), this._rotateWithMatrix(aU, FU, tU)
      }
      setAxisAngle(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === FU) {
          const aU = IU._TmpQuat;
          return gU.h.RotationAxisToRef(UU, uU, aU), void this.setRotationQuaternion(aU, FU, tU)
        }
        const aU = IU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(aU, tU)) return;
        const pU = IU._TmpMats[1];
        gU.e.RotationAxisToRef(UU, uU, pU), aU.multiplyToRef(pU, pU), this._rotateWithMatrix(pU, FU, tU)
      }
      setRotation(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(UU.y, UU.x, UU.z, uU, FU)
      }
      setRotationQuaternion(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === uU) return this._decompose(), this._localRotation.XM(UU), void this._markAsDirtyAndCompose();
        const tU = IU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tU, FU)) return;
        const aU = IU._TmpMats[1];
        gU.e.FromQuaternionToRef(UU, aU), tU.multiplyToRef(aU, aU), this._rotateWithMatrix(aU, uU, FU)
      }
      setRotationMatrix(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === uU) {
          const tU = IU._TmpQuat;
          return gU.h.FromRotationMatrixToRef(UU, tU), void this.setRotationQuaternion(tU, uU, FU)
        }
        const tU = IU._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tU, FU)) return;
        const aU = IU._TmpMats[1];
        aU.XM(UU), tU.multiplyToRef(UU, aU), this._rotateWithMatrix(aU, uU, FU)
      }
      _rotateWithMatrix(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = this.getLocalMatrix(),
          aU = tU.m[12],
          gU = tU.m[13],
          pU = tU.m[14],
          nU = this.getParent(),
          NU = IU._TmpMats[3],
          dU = IU._TmpMats[4];
        nU && 1 == uU ? (FU ? (NU.XM(FU.getWorldMatrix()), nU.getAbsoluteMatrix().multiplyToRef(NU, NU)) : NU.XM(nU.getAbsoluteMatrix()), dU.XM(NU), dU.invert(), tU.multiplyToRef(NU, tU), tU.multiplyToRef(UU, tU), tU.multiplyToRef(dU, tU)) : 1 == uU && FU ? (NU.XM(FU.getWorldMatrix()), dU.XM(NU), dU.invert(), tU.multiplyToRef(NU, tU), tU.multiplyToRef(UU, tU), tU.multiplyToRef(dU, tU)) : tU.multiplyToRef(UU, tU), tU.setTranslationFromFloats(aU, gU, pU), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(UU, uU) {
        const FU = IU._TmpMats[2];
        return UU.XM(this.getAbsoluteMatrix()), uU ? (UU.multiplyToRef(uU.getWorldMatrix(), UU), gU.e.ScalingToRef(uU.Qo.x, uU.Qo.y, uU.Qo.z, FU)) : gU.e.IdentityToRef(FU), UU.invert(), !isNaN(UU.m[0]) && (FU.multiplyAtIndex(0, this._scalingDeterminant), UU.multiplyToRef(FU, UU), !0)
      }
      mC() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.p.Zero();
        return this.getPositionToRef(UU, uU, FU), FU
      }
      getPositionToRef() {
        let UU = arguments.length > 1 ? arguments[1] : void 0,
          uU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const UU = this.getLocalMatrix();
          uU.x = UU.m[12], uU.y = UU.m[13], uU.z = UU.m[14]
        } else {
          const FU = IU._TmpMats[0].XM(this.getAbsoluteMatrix());
          UU && FU.multiplyToRef(UU.getWorldMatrix(), FU), uU.x = FU.m[12], uU.y = FU.m[13], uU.z = FU.m[14]
        }
      }
      getAbsolutePosition() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const uU = gU.p.Zero();
        return this.getPositionToRef(1, UU, uU), uU
      }
      getAbsolutePositionToRef(UU, uU) {
        this.getPositionToRef(1, UU, uU)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.XM(this._localMatrix);
          const UU = this._skeleton.getPoseMatrix();
          UU && this._absoluteMatrix.multiplyToRef(UU, this._absoluteMatrix)
        }
        const UU = this.children,
          uU = UU.length;
        for (let FU = 0; FU < uU; FU++) UU[FU].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      YUU(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.p.Zero();
        return this.getDirectionToRef(UU, uU, FU), FU
      }
      getDirectionToRef(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = IU._TmpMats[0].XM(this.getAbsoluteMatrix());
        uU && tU.multiplyToRef(uU.getWorldMatrix(), tU), gU.p.TransformNormalToRef(UU, tU, FU), FU.normalize()
      }
      getRotation() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.p.Zero();
        return this.getRotationToRef(UU, uU, FU), FU
      }
      getRotationToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = IU._TmpQuat;
        this.getRotationQuaternionToRef(UU, uU, tU), tU.toEulerAnglesToRef(FU)
      }
      getRotationQuaternion() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.h.Identity();
        return this.getRotationQuaternionToRef(UU, uU, FU), FU
      }
      getRotationQuaternionToRef() {
        let UU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          uU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), uU.XM(this._localRotation);
        else {
          const FU = IU._TmpMats[0],
            tU = this.getAbsoluteMatrix();
          UU ? tU.multiplyToRef(UU.getWorldMatrix(), FU) : FU.XM(tU), FU.multiplyAtIndex(0, this._scalingDeterminant), FU.multiplyAtIndex(1, this._scalingDeterminant), FU.multiplyAtIndex(2, this._scalingDeterminant), FU.decompose(void 0, uU, void 0)
        }
      }
      getRotationMatrix() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 ? arguments[1] : void 0;
        const FU = gU.e.Identity();
        return this.getRotationMatrixToRef(UU, uU, FU), FU
      }
      getRotationMatrixToRef() {
        let UU = arguments.length > 1 ? arguments[1] : void 0,
          uU = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(uU);
        else {
          const FU = IU._TmpMats[0],
            tU = this.getAbsoluteMatrix();
          UU ? tU.multiplyToRef(UU.getWorldMatrix(), FU) : FU.XM(tU), FU.multiplyAtIndex(0, this._scalingDeterminant), FU.multiplyAtIndex(1, this._scalingDeterminant), FU.multiplyAtIndex(2, this._scalingDeterminant), FU.getRotationMatrixToRef(uU)
        }
      }
      getAbsolutePositionFromLocal(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.p.Zero();
        return this.getAbsolutePositionFromLocalToRef(UU, uU, FU), FU
      }
      getAbsolutePositionFromLocalToRef(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = IU._TmpMats[0].XM(this.getAbsoluteMatrix());
        uU && tU.multiplyToRef(uU.getWorldMatrix(), tU), gU.p.TransformCoordinatesToRef(UU, tU, FU)
      }
      getLocalPositionFromAbsolute(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = gU.p.Zero();
        return this.getLocalPositionFromAbsoluteToRef(UU, uU, FU), FU
      }
      getLocalPositionFromAbsoluteToRef(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const tU = IU._TmpMats[0].XM(this.getAbsoluteMatrix());
        uU && tU.multiplyToRef(uU.getWorldMatrix(), tU), tU.invert(), gU.p.TransformCoordinatesToRef(UU, tU, FU)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const UU = this._skeleton.bones.indexOf(this);
        if (-1 !== UU && this._skeleton.bones.splice(UU, 1), this._parentNode && this._parentNode.children) {
          const UU = this._parentNode.children,
            uU = UU.indexOf(this); - 1 !== uU && UU.splice(uU, 1)
        }
        super.dispose()
      }
    }
    IU._TmpVecs = (0, jU.d)(2, gU.p.Zero), IU._TmpQuat = gU.h.Identity(), IU._TmpMats = (0, jU.d)(5, gU.e.Identity), (ZU = IU.prototype).copyAnimationRange ?? (ZU.copyAnimationRange = (0, rU.g)("Bone", "copyAnimationRange"));
    var kU = FU(43850);
    let BU = !1;
    var MU = FU(43739),
      XU = FU(44090),
      RU = FU(44102),
      fU = FU(44099),
      lU = FU(43889);

    function OU(UU, uU) {
      const FU = (0, KU.RandomRange)(0, 1);
      AU.e.LerpToRef(uU.color1, uU.color2, FU, UU.color)
    }

    function TU(UU, uU) {
      uU.colorDead.subtractToRef(UU.color, uU._colorDiff), uU._colorDiff.scaleToRef(1 / UU.lifeTime, UU.colorStep)
    }

    function HU(UU, uU) {
      UU._properties.currentColorGradient = uU._colorGradients[0], UU._properties.currentColorGradient.getColorToRef(UU.color), UU._properties.currentColor1.XM(UU.color), uU._colorGradients.length > 1 ? uU._colorGradients[1].getColorToRef(UU._properties.currentColor2) : UU._properties.currentColor2.XM(UU.color)
    }

    function mU(UU, uU) {
      const FU = uU._colorGradients;
      tU.m.GetCurrentGradient(uU._ratio, FU, ((uU, FU, tU) => {
        uU !== UU._properties.currentColorGradient && (UU._properties.currentColor1.XM(UU._properties.currentColor2), FU.getColorToRef(UU._properties.currentColor2), UU._properties.currentColorGradient = uU), AU.e.LerpToRef(UU._properties.currentColor1, UU._properties.currentColor2, tU, UU.color), UU.color.a < 0 && (UU.color.a = 0)
      }))
    }

    function wU(UU, uU) {
      UU.colorStep.scaleToRef(uU._scaledUpdateSpeed, uU._scaledColorStep), UU.color.addInPlace(uU._scaledColorStep), UU.color.a < 0 && (UU.color.a = 0)
    }

    function YU(UU, uU) {
      tU.m.GetCurrentGradient(uU._ratio, uU._angularSpeedGradients, ((uU, FU, tU) => {
        uU !== UU._properties.currentAngularSpeedGradient && (UU._properties.currentAngularSpeed1 = UU._properties.currentAngularSpeed2, UU._properties.currentAngularSpeed2 = FU.getFactor(), UU._properties.currentAngularSpeedGradient = uU), UU.angularSpeed = (0, KU.Lerp)(UU._properties.currentAngularSpeed1, UU._properties.currentAngularSpeed2, tU)
      }))
    }

    function VU(UU, uU) {
      UU.angle += UU.angularSpeed * uU._scaledUpdateSpeed
    }

    function DU(UU, uU) {
      uU.particleEmitterType.startDirectionFunction(uU._emitterWorldMatrix, UU.direction, UU, uU.isLocal, uU._emitterInverseWorldMatrix)
    }

    function Uu(UU, uU) {
      uU.startDirectionFunction(uU._emitterWorldMatrix, UU.direction, UU, uU.isLocal)
    }

    function uu(UU, uU) {
      UU._properties.currentVelocityGradient = uU._velocityGradients[0], UU._properties.currentVelocity1 = UU._properties.currentVelocityGradient.getFactor(), uU._velocityGradients.length > 1 ? UU._properties.currentVelocity2 = uU._velocityGradients[1].getFactor() : UU._properties.currentVelocity2 = UU._properties.currentVelocity1
    }

    function Fu(UU, uU) {
      UU._properties.currentLimitVelocityGradient = uU._limitVelocityGradients[0], UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocityGradient.getFactor(), uU._limitVelocityGradients.length > 1 ? UU._properties.currentLimitVelocity2 = uU._limitVelocityGradients[1].getFactor() : UU._properties.currentLimitVelocity2 = UU._properties.currentLimitVelocity1
    }

    function tu(UU, uU) {
      tU.m.GetCurrentGradient(uU._ratio, uU._velocityGradients, ((uU, FU, tU) => {
        uU !== UU._properties.currentVelocityGradient && (UU._properties.currentVelocity1 = UU._properties.currentVelocity2, UU._properties.currentVelocity2 = FU.getFactor(), UU._properties.currentVelocityGradient = uU), UU._properties.directionScale *= (0, KU.Lerp)(UU._properties.currentVelocity1, UU._properties.currentVelocity2, tU)
      }))
    }

    function au(UU, uU) {
      tU.m.GetCurrentGradient(uU._ratio, uU._limitVelocityGradients, ((FU, tU, aU) => {
        FU !== UU._properties.currentLimitVelocityGradient && (UU._properties.currentLimitVelocity1 = UU._properties.currentLimitVelocity2, UU._properties.currentLimitVelocity2 = tU.getFactor(), UU._properties.currentLimitVelocityGradient = FU);
        const gU = (0, KU.Lerp)(UU._properties.currentLimitVelocity1, UU._properties.currentLimitVelocity2, aU);
        UU.direction.length() > gU && UU.direction.scaleInPlace(uU.limitVelocityDamping)
      }))
    }

    function gu(UU) {
      UU.direction.scaleToRef(UU._properties.directionScale, UU._properties.scaledDirection)
    }

    function pu(UU, uU) {
      uU.particleEmitterType.startPositionFunction(uU._emitterWorldMatrix, UU.position, UU, uU.isLocal)
    }

    function nu(UU, uU) {
      uU.startPositionFunction(uU._emitterWorldMatrix, UU.position, UU, uU.isLocal)
    }

    function Nu(UU, uU) {
      UU._properties.localPosition ? UU._properties.localPosition.XM(UU.position) : UU._properties.localPosition = UU.position.clone(), gU.p.TransformCoordinatesToRef(UU._properties.localPosition, uU._emitterWorldMatrix, UU.position)
    }

    function du(UU, uU) {
      uU.isLocal && UU._properties.localPosition ? (UU._properties.localPosition.addInPlace(UU._properties.scaledDirection), gU.p.TransformCoordinatesToRef(UU._properties.localPosition, uU._emitterWorldMatrix, UU.position)) : UU.position.addInPlace(UU._properties.scaledDirection)
    }

    function Au(UU, uU) {
      UU._properties.currentDragGradient = uU._dragGradients[0], UU._properties.currentDrag1 = UU._properties.currentDragGradient.getFactor(), uU._dragGradients.length > 1 ? UU._properties.currentDrag2 = uU._dragGradients[1].getFactor() : UU._properties.currentDrag2 = UU._properties.currentDrag1
    }

    function ou(UU, uU) {
      tU.m.GetCurrentGradient(uU._ratio, uU._dragGradients, ((uU, FU, tU) => {
        uU !== UU._properties.currentDragGradient && (UU._properties.currentDrag1 = UU._properties.currentDrag2, UU._properties.currentDrag2 = FU.getFactor(), UU._properties.currentDragGradient = uU);
        const aU = (0, KU.Lerp)(UU._properties.currentDrag1, UU._properties.currentDrag2, tU);
        UU._properties.scaledDirection.scaleInPlace(1 - aU)
      }))
    }

    function Wu(UU, uU) {
      UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2 ? (UU._properties.randomNoiseCoordinates1.lFU(Math.random(), Math.random(), Math.random()), UU._properties.randomNoiseCoordinates2.lFU(Math.random(), Math.random(), Math.random())) : (UU._properties.randomNoiseCoordinates1 = new gU.p(Math.random(), Math.random(), Math.random()), UU._properties.randomNoiseCoordinates2 = new gU.p(Math.random(), Math.random(), Math.random()))
    }

    function Ku(UU, uU) {
      const FU = uU._noiseTextureData,
        tU = uU._noiseTextureSize;
      if (FU && tU && UU._properties.randomNoiseCoordinates1 && UU._properties.randomNoiseCoordinates2) {
        const aU = uU._fetchR(UU._properties.randomNoiseCoordinates1.x, UU._properties.randomNoiseCoordinates1.y, tU.width, tU.height, FU),
          pU = uU._fetchR(UU._properties.randomNoiseCoordinates1.z, UU._properties.randomNoiseCoordinates2.x, tU.width, tU.height, FU),
          nU = uU._fetchR(UU._properties.randomNoiseCoordinates2.y, UU._properties.randomNoiseCoordinates2.z, tU.width, tU.height, FU),
          NU = gU.m.tL[0],
          dU = gU.m.tL[1];
        NU.lFU((2 * aU - 1) * uU.noiseStrength.x, (2 * pU - 1) * uU.noiseStrength.y, (2 * nU - 1) * uU.noiseStrength.z), NU.scaleToRef(uU._tempScaledUpdateSpeed, dU), UU.direction.addInPlace(dU)
      }
    }

    function xu(UU, uU) {
      uU.gravity.scaleToRef(uU._tempScaledUpdateSpeed, uU._scaledGravity), UU.direction.addInPlace(uU._scaledGravity)
    }

    function Lu(UU, uU) {
      UU.size = (0, KU.RandomRange)(uU.minSize, uU.maxSize), UU.scale.lFU((0, KU.RandomRange)(uU.minScaleX, uU.maxScaleX), (0, KU.RandomRange)(uU.minScaleY, uU.maxScaleY))
    }

    function eu(UU, uU) {
      UU._properties.currentSizeGradient = uU._sizeGradients[0], UU._properties.currentSize1 = UU._properties.currentSizeGradient.getFactor(), UU.size = UU._properties.currentSize1, uU._sizeGradients.length > 1 ? UU._properties.currentSize2 = uU._sizeGradients[1].getFactor() : UU._properties.currentSize2 = UU._properties.currentSize1, UU.scale.lFU((0, KU.RandomRange)(uU.minScaleX, uU.maxScaleX), (0, KU.RandomRange)(uU.minScaleY, uU.maxScaleY))
    }

    function bu(UU, uU) {
      const FU = uU._actualFrame / uU.targetStopDuration;
      tU.m.GetCurrentGradient(FU, uU._startSizeGradients, ((FU, tU, aU) => {
        FU !== uU._currentStartSizeGradient && (uU._currentStartSize1 = uU._currentStartSize2, uU._currentStartSize2 = tU.getFactor(), uU._currentStartSizeGradient = FU);
        const gU = (0, KU.Lerp)(uU._currentStartSize1, uU._currentStartSize2, aU);
        UU.scale.scaleInPlace(gU)
      }))
    }

    function qu(UU, uU) {
      tU.m.GetCurrentGradient(uU._ratio, uU._sizeGradients, ((uU, FU, tU) => {
        uU !== UU._properties.currentSizeGradient && (UU._properties.currentSize1 = UU._properties.currentSize2, UU._properties.currentSize2 = FU.getFactor(), UU._properties.currentSizeGradient = uU), UU.size = (0, KU.Lerp)(UU._properties.currentSize1, UU._properties.currentSize2, tU)
      }))
    }

    function Cu(UU, uU) {
      UU.remapData = new gU.s(0, 1, 0, 1)
    }

    function vu(UU, uU) {
      uU._colorRemapGradients && uU._colorRemapGradients.length > 0 && tU.m.GetCurrentGradient(uU._ratio, uU._colorRemapGradients, ((uU, FU, tU) => {
        const aU = (0, KU.Lerp)(uU.factor1, FU.factor1, tU),
          gU = (0, KU.Lerp)(uU.factor2, FU.factor2, tU);
        UU.remapData.x = aU, UU.remapData.y = gU - aU
      })), uU._alphaRemapGradients && uU._alphaRemapGradients.length > 0 && tU.m.GetCurrentGradient(uU._ratio, uU._alphaRemapGradients, ((uU, FU, tU) => {
        const aU = (0, KU.Lerp)(uU.factor1, FU.factor1, tU),
          gU = (0, KU.Lerp)(uU.factor2, FU.factor2, tU);
        UU.remapData.z = aU, UU.remapData.w = gU - aU
      }))
    }

    function iu(UU, uU) {
      const FU = (0, KU.Clamp)(uU._actualFrame / uU.targetStopDuration);
      tU.m.GetCurrentGradient(FU, uU._lifeTimeGradients, ((uU, tU) => {
        const aU = uU,
          gU = tU,
          pU = aU.getFactor(),
          nU = gU.getFactor(),
          NU = (FU - aU.gradient) / (gU.gradient - aU.gradient);
        UU.lifeTime = (0, KU.Lerp)(pU, nU, NU)
      })), uU._emitPower = (0, KU.RandomRange)(uU.minEmitPower, uU.maxEmitPower)
    }

    function su(UU, uU) {
      UU.lifeTime = (0, KU.RandomRange)(uU.minLifeTime, uU.maxLifeTime), uU._emitPower = (0, KU.RandomRange)(uU.minEmitPower, uU.maxEmitPower)
    }

    function Gu(UU, uU) {
      0 === uU._emitPower ? (UU._properties.initialDirection ? UU._properties.initialDirection.XM(UU.direction) : UU._properties.initialDirection = UU.direction.clone(), UU.direction.set(0, 0, 0)) : (UU._properties.initialDirection = null, UU.direction.scaleInPlace(uU._emitPower)), UU.direction.addInPlace(uU._inheritedVelocityOffset)
    }

    function Pu(UU, uU) {
      UU.angularSpeed = (0, KU.RandomRange)(uU.minAngularSpeed, uU.maxAngularSpeed), UU.angle = (0, KU.RandomRange)(uU.minInitialRotation, uU.maxInitialRotation)
    }

    function hu(UU, uU) {
      UU._properties.currentAngularSpeedGradient = uU._angularSpeedGradients[0], UU.angularSpeed = UU._properties.currentAngularSpeedGradient.getFactor(), UU._properties.currentAngularSpeed1 = UU.angularSpeed, uU._angularSpeedGradients.length > 1 ? UU._properties.currentAngularSpeed2 = uU._angularSpeedGradients[1].getFactor() : UU._properties.currentAngularSpeed2 = UU._properties.currentAngularSpeed1, UU.angle = (0, KU.RandomRange)(uU.minInitialRotation, uU.maxInitialRotation)
    }

    function Eu(UU, uU) {
      UU._properties.initialStartSpriteCellId = uU.startSpriteCellID, UU._properties.initialEndSpriteCellId = uU.endSpriteCellID, UU._properties.initialSpriteCellLoop = uU.spriteCellLoop
    }

    function yu(UU, uU) {
      UU.previousItem = uU.previousItem, UU.nextItem = uU, uU.previousItem && (uU.previousItem.nextItem = UU), uU.previousItem = UU
    }

    function cu(UU, uU) {
      UU.previousItem = uU, UU.nextItem = uU.nextItem, uU.nextItem && (uU.nextItem.previousItem = UU), uU.nextItem = UU
    }

    function zu(UU) {
      UU.previousItem && (UU.previousItem.nextItem = UU.nextItem), UU.nextItem && (UU.nextItem.previousItem = UU.previousItem)
    }
    var Ju = FU(44148);
    class Su extends sU {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(UU) {
        this._startDirectionFunction !== UU && (this._startDirectionFunction = UU, this._directionCreation.process = UU ? Uu : DU)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(UU) {
        this._startPositionFunction !== UU && (this._startPositionFunction = UU, this._positionCreation.process = UU ? nu : pu)
      }
      set onDispose(UU) {
        this._onDisposeObserver && this.EY.remove(this._onDisposeObserver), this._onDisposeObserver = this.EY.add(UU)
      }
      get uZ() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(UU) {
        this._useRampGradients !== UU && (this._useRampGradients = UU, this._resetEffect(), UU ? (this._rampCreation = {
          process: Cu,
          previousItem: null,
          nextItem: null
        }, cu(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: vu,
          previousItem: null,
          nextItem: null
        }, cu(this._remapGradientProcessing, this._gravityProcessing))) : (zu(this._rampCreation), zu(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(UU) {
        this._isLocal !== UU && (this._isLocal = UU, UU ? (this._isLocalCreation = {
          process: Nu,
          previousItem: null,
          nextItem: null
        }, cu(this._isLocalCreation, this._positionCreation)) : zu(this._isLocalCreation))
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
          process: Eu,
          previousItem: null,
          nextItem: null
        }, cu(this._sheetCreation, this._colorDeadCreation)) : zu(this._sheetCreation), this._reset())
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
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[uU] = new XU.b(this._engine), this._customWrappers[uU].effect = UU, this._customWrappers[uU].drawContext && (this._customWrappers[uU].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new aU.c), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = UU, !UU) return zu(this._noiseCreation), void zu(this._noiseProcessing);
          this._noiseCreation = {
            process: Wu,
            previousItem: null,
            nextItem: null
          }, cu(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: Ku,
            previousItem: null,
            nextItem: null
          }, cu(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        BU || (BU = !0, SU(kU.g, IU)), (0, MU.e)(), super(UU), this._emitterInverseWorldMatrix = gU.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new gU.p, this.EY = new aU.c, this.onStoppedObservable = new aU.c, this.onStartedObservable = new aU.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new AU.e(0, 0, 0, 0), this._colorDiff = new AU.e(0, 0, 0, 0), this._scaledGravity = gU.p.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = UU => {}, this.recycleParticle = UU => {
          const uU = this._particles.pop();
          uU !== UU && uU.copyTo(UU), uU.metadata = null, this._stockParticles.push(uU)
        }, this._createParticle = () => {
          let UU;
          return 0 !== this._stockParticles.length ? (UU = this._stockParticles.pop(), UU._reset()) : UU = new PU(this), this._prepareParticle(UU), UU
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = uU, this._epsilon = nU, FU && "Scene" !== FU.getClassName() ? (this._engine = FU, this.defaultProjectionMatrix = gU.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = FU || NU.e.LastCreatedScene, this._engine = this._scene.uL(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.bJ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: su,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: pu,
          previousItem: null,
          nextItem: null
        }, cu(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: DU,
          previousItem: null,
          nextItem: null
        }, cu(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Gu,
          previousItem: null,
          nextItem: null
        }, cu(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Lu,
          previousItem: null,
          nextItem: null
        }, cu(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Pu,
          previousItem: null,
          nextItem: null
        }, cu(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: OU,
          previousItem: null,
          nextItem: null
        }, cu(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: TU,
          previousItem: null,
          nextItem: null
        }, cu(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, dU || (this._colorProcessing = {
          process: wU,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: VU,
          previousItem: null,
          nextItem: null
        }, cu(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: gu,
          previousItem: null,
          nextItem: null
        }, cu(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: du,
          previousItem: null,
          nextItem: null
        }, cu(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: xu,
          previousItem: null,
          nextItem: null
        }, cu(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = pU, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new XU.b(this._engine)
        }, this._customWrappers[0].effect = tU, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new oU.b, this.updateFunction = UU => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((UU => {
            this._noiseTextureData = UU
          })));
          const uU = UU === this._particles;
          for (let FU = 0; FU < UU.length; FU++) {
            const tU = UU[FU];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const aU = tU.age;
            if (tU.age += this._tempScaledUpdateSpeed, tU.age > tU.lifeTime) {
              const UU = tU.age - aU,
                uU = tU.lifeTime - aU;
              this._tempScaledUpdateSpeed = uU * this._tempScaledUpdateSpeed / UU, tU.age = tU.lifeTime
            }
            this._ratio = tU.age / tU.lifeTime, tU._properties.directionScale = this._tempScaledUpdateSpeed;
            let gU = this._updateQueueStart;
            for (; gU;) gU.process(tU, this), gU = gU.nextItem;
            if (this._isAnimationSheetEnabled && !dU && tU.updateCellIndex(), tU._inheritParticleInfoToSubEmitters(), tU.age >= tU.lifeTime) {
              if (this._emitFromParticle(tU), tU._properties.attachedSubEmitters) {
                for (const UU of tU._properties.attachedSubEmitters) UU.particleSystem.disposeOnStop = !0, UU.particleSystem.stop();
                tU._properties.attachedSubEmitters = null
              }
              this.recycleParticle(tU), uU && FU--
            } else;
          }
        }
      }
      serialize(UU) {
        throw new Error("Method not implemented.")
      }
      clone(UU, uU) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = iu : this._lifeTimeCreation.process = su
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: bu,
          previousItem: null,
          nextItem: null
        }, cu(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (zu(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(UU) {
        this.targetStopDuration !== UU && (this._targetStopDuration = UU, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(UU, uU, FU) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, UU, uU, FU), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(UU) {
        return this._removeFactorGradient(this._lifeTimeGradients, UU), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(UU, uU, FU) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = eu, this._sizeGradientProcessing = {
          process: qu,
          previousItem: null,
          nextItem: null
        }, yu(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, UU, uU, FU), this
      }
      removeSizeGradient(UU) {
        return this._removeFactorGradient(this._sizeGradients, UU), 0 === this._sizeGradients?.length && (zu(this._sizeGradientProcessing), this._sizeCreation.process = Lu), this
      }
      addColorRemapGradient(UU, uU, FU) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, UU, uU, FU), this
      }
      removeColorRemapGradient(UU) {
        return this._removeFactorGradient(this._colorRemapGradients, UU), this
      }
      addAlphaRemapGradient(UU, uU, FU) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, UU, uU, FU), this
      }
      removeAlphaRemapGradient(UU) {
        return this._removeFactorGradient(this._alphaRemapGradients, UU), this
      }
      addAngularSpeedGradient(UU, uU, FU) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = hu, this._angularSpeedGradientProcessing = {
          process: YU,
          previousItem: null,
          nextItem: null
        }, yu(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, UU, uU, FU), this
      }
      removeAngularSpeedGradient(UU) {
        return this._removeFactorGradient(this._angularSpeedGradients, UU), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Pu, zu(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(UU, uU, FU) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: uu,
          previousItem: null,
          nextItem: null
        }, cu(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: tu,
          previousItem: null,
          nextItem: null
        }, yu(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, UU, uU, FU), this
      }
      removeVelocityGradient(UU) {
        return this._removeFactorGradient(this._velocityGradients, UU), 0 === this._velocityGradients?.length && (zu(this._velocityCreation), zu(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(UU, uU, FU) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: Fu,
          previousItem: null,
          nextItem: null
        }, cu(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: au,
          previousItem: null,
          nextItem: null
        }, cu(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, UU, uU, FU), this
      }
      removeLimitVelocityGradient(UU) {
        return this._removeFactorGradient(this._limitVelocityGradients, UU), 0 === this._limitVelocityGradients?.length && (zu(this._limitVelocityCreation), zu(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(UU, uU, FU) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: Au,
          previousItem: null,
          nextItem: null
        }, yu(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: ou,
          previousItem: null,
          nextItem: null
        }, yu(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, UU, uU, FU), this
      }
      removeDragGradient(UU) {
        return this._removeFactorGradient(this._dragGradients, UU), 0 === this._dragGradients?.length && (zu(this._dragCreation), zu(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(UU, uU, FU) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, UU, uU, FU), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(UU) {
        return this._removeFactorGradient(this._startSizeGradients, UU), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const UU = new Uint8Array(4 * this._rawTextureWidth),
          uU = AU.g.Color3[0];
        for (let FU = 0; FU < this._rawTextureWidth; FU++) {
          const aU = FU / this._rawTextureWidth;
          tU.m.GetCurrentGradient(aU, this._rampGradients, ((tU, aU, gU) => {
            AU.c.LerpToRef(tU.color, aU.color, gU, uU), UU[4 * FU] = 255 * uU.r, UU[4 * FU + 1] = 255 * uU.g, UU[4 * FU + 2] = 255 * uU.b, UU[4 * FU + 3] = 255
          }))
        }
        this._rampGradientsTexture = nU.e.CreateRGBATexture(UU, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((UU, uU) => UU.gradient < uU.gradient ? -1 : UU.gradient > uU.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(UU, uU) {
        this._rampGradients || (this._rampGradients = []);
        const FU = new tU.g(UU, uU);
        return this._rampGradients.push(FU), this._syncRampGradientTexture(), this
      }
      removeRampGradient(UU) {
        return this._removeGradientAndTexture(UU, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(UU, uU, FU) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = HU, this._colorProcessing.process = mU);
        const aU = new tU.c(UU, uU, FU);
        return this._colorGradients.push(aU), this._colorGradients.sort(((UU, uU) => UU.gradient < uU.gradient ? -1 : UU.gradient > uU.gradient ? 1 : 0)), this
      }
      removeColorGradient(UU) {
        if (!this._colorGradients) return this;
        let uU = 0;
        for (const FU of this._colorGradients) {
          if (FU.gradient === UU) {
            this._colorGradients.splice(uU, 1);
            break
          }
          uU++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = OU, this._colorProcessing.process = wU), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const UU of this._drawWrappers)
            if (UU)
              for (const uU of UU) uU?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(UU, uU, FU, tU, aU) {
        return aU[4 * (((UU = .5 * Math.abs(UU) + .5) * FU % FU | 0) + ((uU = .5 * Math.abs(uU) + .5) * tU % tU | 0) * FU)] / 255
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
          uU = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * uU), this._vertexBuffer = new pU.d(UU, this._vertexData, !0, uU);
        let FU = 0;
        const tU = this._vertexBuffer.createVertexBuffer(pU.n.PositionKind, FU, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[pU.n.PositionKind] = tU, FU += 3;
        const aU = this._vertexBuffer.createVertexBuffer(pU.n.ColorKind, FU, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[pU.n.ColorKind] = aU, FU += 4;
        const gU = this._vertexBuffer.createVertexBuffer("angle", FU, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = gU, FU += 1;
        const nU = this._vertexBuffer.createVertexBuffer("size", FU, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = nU, FU += 2, this._isAnimationSheetEnabled) {
          const UU = this._vertexBuffer.createVertexBuffer("cellIndex", FU, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = UU, FU += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const UU = this._vertexBuffer.createVertexBuffer("direction", FU, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = UU, FU += 3
        }
        if (this._useRampGradients) {
          const UU = this._vertexBuffer.createVertexBuffer("remapData", FU, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = UU, FU += 4
        }
        let NU;
        if (this._useInstancing) {
          const uU = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new pU.d(UU, uU, !1, 2), NU = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else NU = this._vertexBuffer.createVertexBuffer("offset", FU, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = NU, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const UU = [],
          uU = [];
        let FU = 0;
        for (let tU = 0; tU < this._capacity; tU++) UU.push(FU), UU.push(FU + 1), UU.push(FU + 2), UU.push(FU), UU.push(FU + 2), UU.push(FU + 3), uU.push(FU, FU + 1, FU + 1, FU + 2, FU + 2, FU + 3, FU + 3, FU, FU, FU + 3), FU += 4;
        this._indexBuffer = this._engine.createIndexBuffer(UU), this._linesIndexBuffer = this._engine.createIndexBuffer(uU)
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
              for (let uU = 0; uU < this.preWarmCycles; uU++) this.animate(!0), UU.render()
            }))
          }));
          else
            for (let uU = 0; uU < this.preWarmCycles; uU++) this.animate(!0)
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
      _appendParticleVertex(UU, uU, FU, tU) {
        let aU = UU * this._vertexBufferSize;
        const pU = gU.m.tL[0].XM(this._scene?.floatingOriginOffset || gU.p.ZeroReadOnly);
        if (this._vertexData[aU++] = uU.position.x + this.worldOffset.x - pU.x, this._vertexData[aU++] = uU.position.y + this.worldOffset.y - pU.y, this._vertexData[aU++] = uU.position.z + this.worldOffset.z - pU.z, this._vertexData[aU++] = uU.color.r, this._vertexData[aU++] = uU.color.g, this._vertexData[aU++] = uU.color.b, this._vertexData[aU++] = uU.color.a, this._vertexData[aU++] = uU.angle, this._vertexData[aU++] = uU.scale.x * uU.size, this._vertexData[aU++] = uU.scale.y * uU.size, this._isAnimationSheetEnabled && (this._vertexData[aU++] = uU.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[aU++] = uU.direction.x, this._vertexData[aU++] = uU.direction.y, this._vertexData[aU++] = uU.direction.z);
        else if (uU._properties.initialDirection) {
          let UU = uU._properties.initialDirection;
          this.isLocal && (gU.p.TransformNormalToRef(UU, this._emitterWorldMatrix, gU.m.tL[0]), UU = gU.m.tL[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[aU++] = UU.x, this._vertexData[aU++] = UU.y, this._vertexData[aU++] = UU.z
        } else {
          let UU = uU.direction;
          this.isLocal && (gU.p.TransformNormalToRef(UU, this._emitterWorldMatrix, gU.m.tL[0]), UU = gU.m.tL[0]), 0 === UU.x && 0 === UU.z && (UU.x = .001), this._vertexData[aU++] = UU.x, this._vertexData[aU++] = UU.y, this._vertexData[aU++] = UU.z
        }
        this._useRampGradients && uU.remapData && (this._vertexData[aU++] = uU.remapData.x, this._vertexData[aU++] = uU.remapData.y, this._vertexData[aU++] = uU.remapData.z, this._vertexData[aU++] = uU.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === FU ? FU = this._epsilon : 1 === FU && (FU = 1 - this._epsilon), 0 === tU ? tU = this._epsilon : 1 === tU && (tU = 1 - this._epsilon)), this._vertexData[aU++] = FU, this._vertexData[aU] = tU)
      }
      _prepareParticle(UU) {}
      _createNewOnes(UU) {
        let uU;
        for (let FU = 0; FU < UU && this._particles.length !== this._capacity; FU++) {
          uU = this._createParticle(), this._particles.push(uU);
          let UU = this._createQueueStart;
          for (; UU;) UU.process(uU, this), UU = UU.nextItem;
          uU._inheritParticleInfoToSubEmitters()
        }
      }
      _update(UU) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const UU = this.emitter;
          this._emitterWorldMatrix = UU.getWorldMatrix()
        } else {
          const UU = this.emitter;
          this._emitterWorldMatrix = gU.e.Translation(UU.x, UU.y, UU.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(UU)
      }
      static _GetAttributeNamesOrOptions() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = [pU.n.PositionKind, pU.n.ColorKind, "angle", "offset", "size"];
        return UU && tU.push("cellIndex"), uU || tU.push("direction"), FU && tU.push("remapData"), tU
      }
      static _GetEffectCreationOptions() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, RU.e)(tU), UU && tU.push("particlesInfos"), uU && tU.push("logarithmicDepthConstant"), FU && (tU.push("vFogInfos"), tU.push("vFogColor")), tU
      }
      fillDefines(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, RU.k)(this, this._scene, UU), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && UU.push("#define FOG")), this._isAnimationSheetEnabled && UU.push("#define ANIMATESHEET"), this.useLogarithmicDepth && UU.push("#define LOGARITHMICDEPTH"), uU === sU.BLENDMODE_MULTIPLY && UU.push("#define BLENDMULTIPLYMODE"), this.isLocal && UU.push("#define LOCAL"), this._useRampGradients && UU.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (UU.push("#define BILLBOARD"), this.billboardMode) {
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
        FU && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), UU.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(UU, uU, FU) {
        uU.push(...Su._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), UU.push(...Su._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), FU.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, lU.f)(UU, this._imageProcessingConfigurationDefines), (0, lU.d)(FU, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(UU) {
        var uU;
        const FU = this._getCustomDrawWrapper(UU);
        if (FU?.effect) return FU;
        const tU = [];
        this.fillDefines(tU, UU);
        const gU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          pU = Ju.d._PrepareStringDefines(gU, tU),
          nU = pU ? Ju.d.GetConfiguration(gU) : void 0;
        let NU = this._drawWrappers[gU];
        NU || (NU = this._drawWrappers[gU] = [], 0 === gU || this._renderPassObserver || (this._renderPassObserver = ((uU = this._engine)._onReleaseRenderPassObservable ?? (uU._onReleaseRenderPassObservable = new aU.c)).add((UU => {
          const uU = this._drawWrappers[UU];
          if (uU) {
            for (const UU of uU) UU?.dispose();
            delete this._drawWrappers[UU]
          }
        }))));
        let dU = NU[UU];
        dU || (dU = new XU.b(this._engine), dU.drawContext && (dU.drawContext.useInstancing = this._useInstancing), NU[UU] = dU);
        const AU = tU.join("\n");
        if (dU.defines !== AU) {
          const UU = [],
            uU = [],
            FU = [];
          this.fillUniformsAttributesAndSamplerNames(uU, UU, FU), pU && (uU.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== nU?.defines.PREPASS_LOCAL_POSITION_INDEX && uU.push("inverseEmitterWM", "geometryWorldOffset")), dU.setEffect(this._engine.createEffect("particles", {
            attributes: UU,
            uniformsNames: uU,
            samplers: FU,
            defines: AU,
            shaderLanguage: this._shaderLanguage,
            multiTarget: pU,
            indexParameters: pU ? {
              buffersCount: nU?._mrtCount ?? 0
            } : void 0
          }, this._engine), AU)
        }
        return dU
      }
      _bindGeometryRendering(UU) {
        const uU = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          FU = Ju.d.GetConfiguration(uU);
        if (!FU?._defines) return;
        UU.setFloat("objectId", 0), UU.setInt("meshBlendTag", 0);
        const tU = this._scene?.activeCamera;
        if (UU.setFloat2("cameraInfo", tU?.minZ ?? 0, tU?.maxZ ?? 1), this.isLocal && void 0 !== FU.defines.PREPASS_LOCAL_POSITION_INDEX) {
          UU.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const uU = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || gU.p.ZeroReadOnly, gU.m.tL[0]);
          UU.setVector3("geometryWorldOffset", uU)
        }
      }
      animate() {
        let UU, uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!uU && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (uU ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) UU = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const uU = this._calculateEmitRate();
            UU = uU * this._scaledUpdateSpeed | 0, this._newPartsExcess += uU * this._scaledUpdateSpeed - UU
          }
          if (this._newPartsExcess > 1 && (UU += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? UU = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(UU), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !uU) {
            let UU = 0;
            for (let uU = 0; uU < this._particles.length; uU++) {
              const FU = this._particles[uU];
              this._appendParticleVertices(UU, FU), UU += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const UU = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  uU = this._particles.length;
                uU < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, uU * UU, this._fixedCapacityHighWaterMark * UU), this._fixedCapacityHighWaterMark = uU, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const uU = this._actualFrame / this.targetStopDuration;
          tU.m.GetCurrentGradient(uU, this._emitRateGradients, ((uU, FU, tU) => {
            uU !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = FU.getFactor(), this._currentEmitRateGradient = uU), UU = (0, KU.Lerp)(this._currentEmitRate1, this._currentEmitRate2, tU)
          }))
        }
        return UU
      }
      _appendParticleVertices(UU, uU) {
        this._appendParticleVertex(UU++, uU, 0, 0), this._useInstancing || (this._appendParticleVertex(UU++, uU, 1, 0), this._appendParticleVertex(UU++, uU, 1, 1), this._appendParticleVertex(UU, uU, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Su.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([FU.e(699).then((() => FU(67363))), FU.e(693).then((() => FU(67370)))])) : await Promise.all([FU.e(682).then((() => FU(67372))), Promise.all([FU.e(675), FU.e(709)]).then((() => FU(67374)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== sU.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(sU.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(sU.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(UU) {
        const uU = this._getWrapper(UU),
          FU = uU.effect,
          tU = this._engine;
        tU.enableEffect(uU);
        const aU = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        FU.setTexture("diffuseSampler", this.particleTexture), FU.setMatrix("view", aU);
        const pU = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (FU.setMatrix("projection", pU), this._isAnimationSheetEnabled && this.particleTexture) {
          const UU = this.particleTexture.getBaseSize();
          FU.setFloat3("particlesInfos", this.spriteCellWidth / UU.width, this.spriteCellHeight / UU.height, this.spriteCellWidth / UU.width)
        }
        if (FU.setVector2("translationPivot", this.translationPivot), FU.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const UU = this._scene.activeCamera;
          FU.setVector3("eyePosition", UU.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), FU.setTexture("rampSampler", this._rampGradientsTexture));
        const nU = FU.defines;
        this._scene && ((0, RU.g)(FU, this, this._scene), this.applyFog && (0, fU.e)(this._scene, void 0, FU)), nU.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (aU.invertToRef(gU.m.Matrix[0]), FU.setMatrix("invView", gU.m.Matrix[0])), FU._multiTarget && this._bindGeometryRendering(FU), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? tU.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, FU) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, FU)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? tU.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, FU) : tU.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, FU), this.useLogarithmicDepth && this._scene && (0, fU.p)(nU, FU, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(FU), this._setEngineBasedOnBlendMode(UU), FU._multiTarget && Ju.d._BindZeroAlphaDiscard(tU, FU);
        let NU = !1;
        try {
          Ju.d._BindAttachmentsForEffect(tU, FU) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(FU), this._useInstancing ? this._scene?.forceWireframe ? tU.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : tU.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? tU.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : tU.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), NU = !0)
        } finally {
          Ju.d._RestoreAttachments(tU)
        }
        return NU ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const UU = this._engine;
        let uU;
        return UU.setState && (UU.setState(!1), this.forceDepthWrite && UU.setDepthWrite(!0)), uU = this.blendMode === sU.BLENDMODE_MULTIPLYADD ? this._render(sU.BLENDMODE_MULTIPLY) + this._render(sU.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), uU
      }
      _onDispose() {}
      dispose() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), UU && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), UU && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(uU, FU), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const UU = this._scene.bJ.indexOf(this);
          UU > -1 && this._scene.bJ.splice(UU, 1), this._scene._activeParticleSystems.dispose()
        }
        this.EY.notifyObservers(this), this.EY.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Su.ForceGLSL = !1;
    var Zu, ju = FU(40440);
    ! function(UU) {
      UU[UU.ATTACHED = 0] = "ATTACHED", UU[UU.END = 1] = "END"
    }(Zu || (Zu = {}));
    class Qu {
      constructor(UU) {
        if (this.particleSystem = UU, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !UU.emitter || !UU.emitter.dispose) {
          const uU = (0, ju.c)("BABYLON.AbstractMesh");
          UU.emitter = new uU("SubemitterSystemEmitter", UU.vY()), UU._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let UU = this.particleSystem.emitter;
        if (UU) {
          if (UU instanceof gU.p) UU = UU.clone();
          else if (-1 !== UU.getClassName().indexOf("Mesh")) {
            UU = new((0, ju.c)("BABYLON.Mesh"))("", UU.vY()), UU.isVisible = !1
          }
        } else UU = new gU.p;
        const uU = new Qu(this.particleSystem.clone(this.particleSystem.name, UU));
        return uU.particleSystem.name += "Clone", uU.type = this.type, uU.inheritDirection = this.inheritDirection, uU.inheritedVelocityAmount = this.inheritedVelocityAmount, uU.particleSystem._disposeEmitterOnDispose = !0, uU.particleSystem.disposeOnStop = !0, uU
      }
      serialize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = {};
        return uU.type = this.type, uU.inheritDirection = this.inheritDirection, uU.inheritedVelocityAmount = this.inheritedVelocityAmount, uU.particleSystem = this.particleSystem.serialize(UU), uU
      }
      static _ParseParticleSystem(UU, uU, FU) {
        throw (0, rU.i)("ParseParticle")
      }
      static Parse(UU, uU, FU) {
        const tU = UU.particleSystem,
          aU = new Qu(Qu._ParseParticleSystem(tU, uU, FU, !0));
        return aU.type = UU.type, aU.inheritDirection = UU.inheritDirection, aU.inheritedVelocityAmount = UU.inheritedVelocityAmount, aU.particleSystem._isSubEmitter = !0, aU
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var ru = FU(43673),
      Iu = FU(43795);
    const ku = () => {};
    class Bu {
      constructor() {
        this.particlePositionGenerator = ku, this.particleDestinationGenerator = ku, this.particleDirectionGenerator = ku
      }
      startDirectionFunction(UU, uU, FU, tU) {
        const aU = gU.m.tL[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== ku) this.particleDirectionGenerator(-1, FU, aU);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== ku) {
          this.particleDestinationGenerator(-1, FU, aU);
          const UU = gU.m.tL[1];
          aU.subtractToRef(FU.position, UU), UU.scaleToRef(1 / FU.lifeTime, aU)
        } else aU.set(0, 0, 0);
        tU ? uU.XM(aU) : gU.p.TransformNormalToRef(aU, UU, uU)
      }
      startPositionFunction(UU, uU, FU, tU) {
        const aU = gU.m.tL[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== ku ? this.particlePositionGenerator(-1, FU, aU) : aU.set(0, 0, 0), tU ? uU.XM(aU) : gU.p.TransformCoordinatesToRef(aU, UU, uU)
      }
      clone() {
        const UU = new Bu;
        return WU.e.DeepCopy(this, UU), UU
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
    const Mu = gU.p.Zero(),
      Xu = gU.p.Zero(),
      Ru = gU.p.Zero();
    class fu {
      constructor() {
        this.strength = 0, this.position = gU.p.Zero()
      }
      _processParticle(UU, uU) {
        this.position.subtractToRef(UU.position, Mu);
        const FU = Mu.lengthSquared() + 1;
        Mu.normalize().scaleToRef(this.strength / FU, Xu), Xu.scaleToRef(uU._tempScaledUpdateSpeed, Ru), UU.direction.addInPlace(Ru)
      }
      serialize() {
        return {
          position: this.position.opU(),
          strength: this.strength
        }
      }
    }
    const lu = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Ou extends Su {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = UU => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const uU = Math.floor(Math.random() * this._subEmitters.length);
          for (const FU of this._subEmitters[uU])
            if (1 === FU.type) {
              const uU = FU.clone();
              UU._inheritParticleInfoToSubEmitter(uU), uU.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(uU.particleSystem), uU.particleSystem.start()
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
        this._flowMap !== UU && (this._flowMap = UU, this._flowMapUpdate && (zu(this._flowMapUpdate), this._flowMapUpdate = null), UU && (this._flowMapUpdate = {
          process: UU => {
            const uU = this.vY()?.getTransformMatrix();
            this._flowMap._processParticle(UU, this.flowMapStrength * this._tempScaledUpdateSpeed, uU)
          },
          previousItem: null,
          nextItem: null
        }, cu(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(UU) {
        super.addAttractor(UU), 1 === this._attractors.length && (this._attractorUpdate = {
          process: UU => {
            for (const uU of this._attractors) uU._processParticle(UU, this)
          },
          previousItem: null,
          nextItem: null
        }, cu(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(UU) {
        super.removeAttractor(UU), 0 === this._attractors.length && this._attractorUpdate && zu(this._attractorUpdate)
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(UU)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const UU of this.subEmitters) UU instanceof Ou ? this._subEmitters.push([new Qu(UU)]) : UU instanceof Qu ? this._subEmitters.push([UU]) : UU instanceof Array && this._subEmitters.push(UU)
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
          const uU = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          UU._properties.attachedSubEmitters = [];
          for (const FU of uU)
            if (0 === FU.type) {
              const uU = FU.clone();
              UU._properties.attachedSubEmitters.push(uU), uU.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), UU && this.particles)
          for (const FU of this.particles)
            if (FU._properties.attachedSubEmitters)
              for (let UU = FU._properties.attachedSubEmitters.length - 1; UU >= 0; UU -= 1) FU._properties.attachedSubEmitters[UU].dispose();
        if (uU && this.activeSubSystems)
          for (let FU = this.activeSubSystems.length - 1; FU >= 0; FU -= 1) this.activeSubSystems[FU].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let UU = 0; UU < this._subEmitters.length; UU++)
            for (const uU of this._subEmitters[UU]) uU.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(UU, uU, FU, tU) {
        let aU;
        aU = FU instanceof ru.b ? null : FU;
        const pU = (0, ju.c)("BABYLON.Texture");
        if (pU && aU)
          if (UU.texture) uU.particleTexture = pU.Parse(UU.texture, aU, tU);
          else if (UU.textureName) {
          const FU = UU.textureSettings;
          if (uU.particleTexture = new pU(tU + UU.textureName, aU, !1, void 0 === UU.invertY || UU.invertY, FU ? FU.samplingMode : void 0), uU.particleTexture.name = UU.textureName, FU) {
            const UU = uU.particleTexture;
            for (const uU of lu) void 0 !== FU[uU] && (UU[uU] = FU[uU])
          }
        }
        if (UU.emitterId || 0 === UU.emitterId || void 0 !== UU.emitter ? (UU.emitterId || 0 === UU.emitterId) && aU ? (uU.emitter = aU.getLastMeshById(UU.emitterId), uU.emitter || (uU.emitter = gU.p.Zero())) : uU.emitter = gU.p.FromArray(UU.emitter) : uU.emitter = gU.p.Zero(), uU.isLocal = !!UU.isLocal, void 0 !== UU.renderingGroupId && (uU.renderingGroupId = UU.renderingGroupId), void 0 !== UU.isBillboardBased && (uU.isBillboardBased = UU.isBillboardBased), void 0 !== UU.billboardMode && (uU.billboardMode = UU.billboardMode), void 0 !== UU.useLogarithmicDepth && (uU.useLogarithmicDepth = UU.useLogarithmicDepth), UU.animations) {
          for (let FU = 0; FU < UU.animations.length; FU++) {
            const tU = UU.animations[FU],
              aU = (0, ju.c)("BABYLON.Animation");
            aU && uU.animations.push(aU.Parse(tU))
          }
          uU.beginAnimationOnStart = UU.beginAnimationOnStart, uU.beginAnimationFrom = UU.beginAnimationFrom, uU.beginAnimationTo = UU.beginAnimationTo, uU.beginAnimationLoop = UU.beginAnimationLoop
        }
        if (UU.autoAnimate && aU && aU.beginAnimation(uU, UU.autoAnimateFrom, UU.autoAnimateTo, UU.autoAnimateLoop, UU.autoAnimateSpeed || 1), uU.startDelay = 0 | UU.startDelay, uU.minAngularSpeed = UU.minAngularSpeed, uU.maxAngularSpeed = UU.maxAngularSpeed, uU.minSize = UU.minSize, uU.maxSize = UU.maxSize, UU.minScaleX && (uU.minScaleX = UU.minScaleX, uU.maxScaleX = UU.maxScaleX, uU.minScaleY = UU.minScaleY, uU.maxScaleY = UU.maxScaleY), void 0 !== UU.preWarmCycles && (uU.preWarmCycles = UU.preWarmCycles, uU.preWarmStepOffset = UU.preWarmStepOffset), void 0 !== UU.minInitialRotation && (uU.minInitialRotation = UU.minInitialRotation, uU.maxInitialRotation = UU.maxInitialRotation), uU.minLifeTime = UU.minLifeTime, uU.maxLifeTime = UU.maxLifeTime, uU.minEmitPower = UU.minEmitPower, uU.maxEmitPower = UU.maxEmitPower, uU.emitRate = UU.emitRate, uU.gravity = gU.p.FromArray(UU.gravity), UU.noiseStrength && (uU.noiseStrength = gU.p.FromArray(UU.noiseStrength)), uU.color1 = AU.e.FromArray(UU.color1), uU.color2 = AU.e.FromArray(UU.color2), uU.colorDead = AU.e.FromArray(UU.colorDead), uU.updateSpeed = UU.updateSpeed, uU.targetStopDuration = UU.targetStopDuration, uU.blendMode = UU.blendMode, UU.colorGradients)
          for (const gU of UU.colorGradients) uU.addColorGradient(gU.gradient, AU.e.FromArray(gU.color1), gU.color2 ? AU.e.FromArray(gU.color2) : void 0);
        if (UU.rampGradients) {
          for (const FU of UU.rampGradients) uU.addRampGradient(FU.gradient, AU.c.FromArray(FU.color));
          uU.useRampGradients = UU.useRampGradients
        }
        if (UU.colorRemapGradients)
          for (const gU of UU.colorRemapGradients) uU.addColorRemapGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.alphaRemapGradients)
          for (const gU of UU.alphaRemapGradients) uU.addAlphaRemapGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.sizeGradients)
          for (const gU of UU.sizeGradients) uU.addSizeGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.angularSpeedGradients)
          for (const gU of UU.angularSpeedGradients) uU.addAngularSpeedGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.velocityGradients)
          for (const gU of UU.velocityGradients) uU.addVelocityGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.dragGradients)
          for (const gU of UU.dragGradients) uU.addDragGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.emitRateGradients)
          for (const gU of UU.emitRateGradients) uU.addEmitRateGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.startSizeGradients)
          for (const gU of UU.startSizeGradients) uU.addStartSizeGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.lifeTimeGradients)
          for (const gU of UU.lifeTimeGradients) uU.addLifeTimeGradient(gU.gradient, void 0 !== gU.factor1 ? gU.factor1 : gU.factor, gU.factor2);
        if (UU.limitVelocityGradients) {
          for (const FU of UU.limitVelocityGradients) uU.addLimitVelocityGradient(FU.gradient, void 0 !== FU.factor1 ? FU.factor1 : FU.factor, FU.factor2);
          uU.limitVelocityDamping = UU.limitVelocityDamping
        }
        if (UU.noiseTexture && aU) {
          const FU = (0, ju.c)("BABYLON.ProceduralTexture");
          uU.noiseTexture = FU.Parse(UU.noiseTexture, aU, tU)
        }
        let nU;
        if (UU.particleEmitterType) {
          switch (UU.particleEmitterType.type) {
            case "SphereParticleEmitter":
              nU = new eU;
              break;
            case "SphereDirectedParticleEmitter":
              nU = new bU;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              nU = new CU;
              break;
            case "ConeDirectedParticleEmitter":
              nU = new vU;
              break;
            case "CylinderParticleEmitter":
              nU = new qU.e;
              break;
            case "CylinderDirectedParticleEmitter":
              nU = new qU.d;
              break;
            case "HemisphericParticleEmitter":
              nU = new LU;
              break;
            case "PointParticleEmitter":
              nU = new xU;
              break;
            case "MeshParticleEmitter":
              nU = new iU;
              break;
            case "CustomParticleEmitter":
              nU = new Bu;
              break;
            default:
              nU = new oU.b
          }
          nU.parse(UU.particleEmitterType, aU)
        } else nU = new oU.b, nU.parse(UU, aU);
        uU.particleEmitterType = nU, uU.startSpriteCellID = UU.startSpriteCellID, uU.endSpriteCellID = UU.endSpriteCellID, uU.spriteCellLoop = UU.spriteCellLoop ?? !0, uU.spriteCellWidth = UU.spriteCellWidth, uU.spriteCellHeight = UU.spriteCellHeight, uU.spriteCellChangeSpeed = UU.spriteCellChangeSpeed, uU.spriteRandomStartCell = UU.spriteRandomStartCell, uU.disposeOnStop = UU.disposeOnStop ?? !1, uU.manualEmitCount = UU.manualEmitCount ?? -1
      }
      static Parse(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aU = arguments.length > 4 ? arguments[4] : void 0;
        const pU = UU.name;
        let nU, NU, dU = null,
          oU = null;
        if (uU instanceof ru.b ? nU = uU : (NU = uU, nU = NU.uL()), UU.customShader && (0, rU.b)(nU.createEffectForParticles)) {
          oU = UU.customShader;
          const uU = oU.shaderOptions.defines.length > 0 ? oU.shaderOptions.defines.join("\n") : "";
          dU = nU.createEffectForParticles(oU.shaderPath.fragmentElement, oU.shaderOptions.uniforms, oU.shaderOptions.samplers, uU)
        }
        const WU = new Ou(pU, aU || UU.capacity, uU, dU, UU.isAnimationSheetEnabled);
        if (WU.customShader = oU, WU._rootUrl = FU, UU.id && (WU.id = UU.id), UU.subEmitters) {
          WU.subEmitters = [];
          for (const tU of UU.subEmitters) {
            const UU = [];
            for (const aU of tU) UU.push(Qu.Parse(aU, uU, FU));
            WU.subEmitters.push(UU)
          }
        }
        if (UU.attractors)
          for (const AU of UU.attractors) {
            const UU = new fu;
            UU.position = gU.p.FromArray(AU.position), UU.strength = AU.strength, WU.addAttractor(UU)
          }
        return Ou._Parse(UU, WU, uU, FU), UU.textureMask && (WU.textureMask = AU.e.FromArray(UU.textureMask)), UU.worldOffset && (WU.worldOffset = gU.p.FromArray(UU.worldOffset)), UU.preventAutoStart && (WU.preventAutoStart = UU.preventAutoStart), UU.metadata && (WU.metadata = UU.metadata), tU || WU.preventAutoStart || WU.start(), WU
      }
      serialize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = {};
        if (Ou._Serialize(uU, this, UU), uU.textureMask = this.textureMask.opU(), uU.customShader = this.customShader, uU.preventAutoStart = this.preventAutoStart, uU.worldOffset = this.worldOffset.opU(), this.metadata && (uU.metadata = this.metadata), this.subEmitters) {
          uU.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const FU of this._subEmitters) {
            const tU = [];
            for (const uU of FU) uU.particleSystem.doNotSerialize || tU.push(uU.serialize(UU));
            uU.subEmitters.push(tU)
          }
        }
        if (this._attractors && this._attractors.length) {
          uU.attractors = [];
          for (const UU of this._attractors) uU.attractors.push(UU.serialize())
        }
        return uU
      }
      static _Serialize(UU, uU, FU) {
        if (UU.name = uU.name, UU.id = uU.id, UU.capacity = uU.getCapacity(), UU.disposeOnStop = uU.disposeOnStop, UU.manualEmitCount = uU.manualEmitCount, uU.emitter.position) {
          const FU = uU.emitter;
          UU.emitterId = FU.id
        } else {
          const FU = uU.emitter;
          UU.emitter = FU.opU()
        }
        if (uU.particleEmitterType && (UU.particleEmitterType = uU.particleEmitterType.serialize()), uU.particleTexture)
          if (FU) UU.texture = uU.particleTexture.serialize();
          else {
            const FU = uU.particleTexture;
            UU.textureName = uU.particleTexture.name, UU.invertY = !!FU._invertY;
            const tU = {};
            for (const UU of lu) tU[UU] = FU[UU];
            tU.samplingMode = FU.samplingMode, UU.textureSettings = tU
          } UU.isLocal = uU.isLocal, Iu.b.AppendSerializedAnimations(uU, UU), UU.beginAnimationOnStart = uU.beginAnimationOnStart, UU.beginAnimationFrom = uU.beginAnimationFrom, UU.beginAnimationTo = uU.beginAnimationTo, UU.beginAnimationLoop = uU.beginAnimationLoop, UU.startDelay = uU.startDelay, UU.renderingGroupId = uU.renderingGroupId, UU.isBillboardBased = uU.isBillboardBased, UU.billboardMode = uU.billboardMode, UU.minAngularSpeed = uU.minAngularSpeed, UU.maxAngularSpeed = uU.maxAngularSpeed, UU.minSize = uU.minSize, UU.maxSize = uU.maxSize, UU.minScaleX = uU.minScaleX, UU.maxScaleX = uU.maxScaleX, UU.minScaleY = uU.minScaleY, UU.maxScaleY = uU.maxScaleY, UU.minEmitPower = uU.minEmitPower, UU.maxEmitPower = uU.maxEmitPower, UU.minLifeTime = uU.minLifeTime, UU.maxLifeTime = uU.maxLifeTime, UU.emitRate = uU.emitRate, UU.gravity = uU.gravity.opU(), UU.noiseStrength = uU.noiseStrength.opU(), UU.color1 = uU.color1.opU(), UU.color2 = uU.color2.opU(), UU.colorDead = uU.colorDead.opU(), UU.updateSpeed = uU.updateSpeed, UU.targetStopDuration = uU.targetStopDuration, UU.blendMode = uU.blendMode, UU.preWarmCycles = uU.preWarmCycles, UU.preWarmStepOffset = uU.preWarmStepOffset, UU.minInitialRotation = uU.minInitialRotation, UU.maxInitialRotation = uU.maxInitialRotation, UU.startSpriteCellID = uU.startSpriteCellID, UU.spriteCellLoop = uU.spriteCellLoop, UU.endSpriteCellID = uU.endSpriteCellID, UU.spriteCellChangeSpeed = uU.spriteCellChangeSpeed, UU.spriteCellWidth = uU.spriteCellWidth, UU.spriteCellHeight = uU.spriteCellHeight, UU.spriteRandomStartCell = uU.spriteRandomStartCell, UU.isAnimationSheetEnabled = uU.isAnimationSheetEnabled, UU.useLogarithmicDepth = uU.useLogarithmicDepth;
        const tU = uU.getColorGradients();
        if (tU) {
          UU.colorGradients = [];
          for (const uU of tU) {
            const FU = {
              gradient: uU.gradient,
              color1: uU.color1.opU()
            };
            uU.color2 ? FU.color2 = uU.color2.opU() : FU.color2 = uU.color1.opU(), UU.colorGradients.push(FU)
          }
        }
        const aU = uU.getRampGradients();
        if (aU) {
          UU.rampGradients = [];
          for (const uU of aU) {
            const FU = {
              gradient: uU.gradient,
              color: uU.color.opU()
            };
            UU.rampGradients.push(FU)
          }
          UU.useRampGradients = uU.useRampGradients
        }
        const gU = uU.getColorRemapGradients();
        if (gU) {
          UU.colorRemapGradients = [];
          for (const uU of gU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.colorRemapGradients.push(FU)
          }
        }
        const pU = uU.getAlphaRemapGradients();
        if (pU) {
          UU.alphaRemapGradients = [];
          for (const uU of pU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.alphaRemapGradients.push(FU)
          }
        }
        const nU = uU.getSizeGradients();
        if (nU) {
          UU.sizeGradients = [];
          for (const uU of nU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.sizeGradients.push(FU)
          }
        }
        const NU = uU.getAngularSpeedGradients();
        if (NU) {
          UU.angularSpeedGradients = [];
          for (const uU of NU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.angularSpeedGradients.push(FU)
          }
        }
        const dU = uU.getVelocityGradients();
        if (dU) {
          UU.velocityGradients = [];
          for (const uU of dU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.velocityGradients.push(FU)
          }
        }
        const AU = uU.getDragGradients();
        if (AU) {
          UU.dragGradients = [];
          for (const uU of AU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.dragGradients.push(FU)
          }
        }
        const oU = uU.getEmitRateGradients();
        if (oU) {
          UU.emitRateGradients = [];
          for (const uU of oU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.emitRateGradients.push(FU)
          }
        }
        const WU = uU.getStartSizeGradients();
        if (WU) {
          UU.startSizeGradients = [];
          for (const uU of WU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.startSizeGradients.push(FU)
          }
        }
        const KU = uU.getLifeTimeGradients();
        if (KU) {
          UU.lifeTimeGradients = [];
          for (const uU of KU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.lifeTimeGradients.push(FU)
          }
        }
        const xU = uU.getLimitVelocityGradients();
        if (xU) {
          UU.limitVelocityGradients = [];
          for (const uU of xU) {
            const FU = {
              gradient: uU.gradient,
              factor1: uU.factor1
            };
            void 0 !== uU.factor2 ? FU.factor2 = uU.factor2 : FU.factor2 = uU.factor1, UU.limitVelocityGradients.push(FU)
          }
          UU.limitVelocityDamping = uU.limitVelocityDamping
        }
        uU.noiseTexture && (UU.noiseTexture = uU.noiseTexture.serialize())
      }
      clone(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = {
          ...this._customWrappers
        };
        let aU = null;
        const gU = this._engine;
        if ((0, rU.b)(gU.createEffectForParticles) && null != this.customShader) {
          aU = this.customShader;
          const UU = aU.shaderOptions.defines.length > 0 ? aU.shaderOptions.defines.join("\n") : "",
            uU = gU.createEffectForParticles(aU.shaderPath.fragmentElement, aU.shaderOptions.uniforms, aU.shaderOptions.samplers, UU);
          tU[0] ? tU[0].effect = uU : this.setCustomEffect(uU, 0)
        }
        const pU = this.serialize(FU),
          nU = !1 === FU && this.particleTexture ? this.particleTexture.clone() : null;
        nU && (pU.textureName = void 0);
        const NU = Ou.Parse(pU, this._scene || this._engine, this._rootUrl);
        return NU.name = UU, NU.customShader = aU, NU._customWrappers = tU, nU && (NU.particleTexture = nU), void 0 === uU && (uU = this.emitter), this.noiseTexture && (NU.noiseTexture = this.noiseTexture.clone()), NU.emitter = uU, this.preventAutoStart || NU.start(), NU
      }
    }
    Ou.BILLBOARDMODE_Y = 2, Ou.BILLBOARDMODE_ALL = 7, Ou.BILLBOARDMODE_STRETCHED = 8, Ou.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let Tu = !1;
    Tu || (Tu = !0, Qu._ParseParticleSystem = Ou.Parse)
  },
  56730: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SkyMaterial: () => CU,
      _MaxColorValueForRenderTarget: () => qU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(43795),
      pU = FU(40392),
      nU = FU(44057),
      NU = FU(44113),
      dU = FU(56683),
      AU = FU(44914),
      oU = FU(43845),
      WU = FU(40440),
      KU = FU(44141),
      xU = FU(44120),
      LU = FU(44102),
      eU = FU(44099);
    class bU extends nU.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function qU(UU) {
      switch (UU) {
        case dU.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case dU.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let CU = (() => {
      var UU;
      let uU, nU, dU, WU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU = NU.e,
        SU = [],
        ZU = [],
        jU = [],
        QU = [],
        rU = [],
        IU = [],
        kU = [],
        BU = [],
        MU = [],
        XU = [],
        RU = [],
        fU = [],
        lU = [],
        OU = [],
        TU = [],
        HU = [],
        mU = [],
        wU = [],
        YU = [],
        VU = [],
        DU = [],
        Uu = [],
        uu = [],
        Fu = [],
        tu = [],
        au = [],
        gu = [],
        pu = [],
        nu = [],
        Nu = [];
      return UU = class extends JU {
        constructor(UU, uU) {
          super(UU, uU, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, tU.l)(this, SU, 1), this.turbidity = ((0, tU.l)(this, ZU), (0, tU.l)(this, jU, 10)), this.rayleigh = ((0, tU.l)(this, QU), (0, tU.l)(this, rU, 2)), this.mieCoefficient = ((0, tU.l)(this, IU), (0, tU.l)(this, kU, .005)), this.mieDirectionalG = ((0, tU.l)(this, BU), (0, tU.l)(this, MU, .8)), this.distance = ((0, tU.l)(this, XU), (0, tU.l)(this, RU, 500)), this.inclination = ((0, tU.l)(this, fU), (0, tU.l)(this, lU, .49)), this.azimuth = ((0, tU.l)(this, OU), (0, tU.l)(this, TU, .25)), this.sunPosition = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, new pU.tL(0, 100, 0))), this.useSunPosition = ((0, tU.l)(this, wU), (0, tU.l)(this, YU, !1)), this.cameraOffset = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, pU.tL.Zero())), this.up = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, pU.tL.Up())), this.dithering = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, !1)), this.rawHdrOutput = ((0, tU.l)(this, au), (0, tU.l)(this, gu, !1)), this.cloudiness = ((0, tU.l)(this, pu), (0, tU.l)(this, nu, 0)), this._cameraPosition = ((0, tU.l)(this, Nu), pU.tL.Zero()), this._skyOrientation = new pU.Quaternion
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
        isReadyForSubMesh(uU, FU) {
          const tU = FU._drawWrapper;
          if (this.isFrozen && tU.effect && tU._wasPreviouslyReady) return !0;
          FU.materialDefines || (FU.materialDefines = new bU);
          const aU = FU.materialDefines,
            gU = this.vY();
          if (this._isReadyForSubMesh(FU)) return !0;
          if ((0, eU.db)(uU, gU, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, aU, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, eU.R)(uU, aU, !0, !1), aU.IMAGEPROCESSINGPOSTPROCESS !== gU.imageProcessingConfiguration.applyByPostProcess && aU.markAsMiscDirty(), aU.DITHER !== this.dithering && aU.markAsMiscDirty(), aU.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && aU.markAsMiscDirty(), aU.isDirty) {
            aU.markAsProcessed(), gU.resetCachedMaterial();
            const uU = new xU.e;
            aU.FOG && uU.addFallback(1, "FOG"), aU.IMAGEPROCESSINGPOSTPROCESS = gU.imageProcessingConfiguration.applyByPostProcess, aU.DITHER = this.dithering, aU.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const tU = [AU.h.PositionKind];
            aU.VERTEXCOLOR && tU.push(AU.h.ColorKind);
            const pU = "sky",
              nU = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, LU.e)(nU);
            const NU = aU.toString();
            FU.setEffect(gU.uL().createEffect(pU, {
              attributes: tU,
              uniformsNames: nU,
              uniformBuffersNames: [],
              samplers: [],
              defines: NU,
              fallbacks: uU,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: UU._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, gU.uL()), aU, this._materialContext)
          }
          return !(!FU.effect || !FU.effect.isReady()) && (aU._renderId = gU.getRenderId(), tU._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(UU, uU, FU) {
          const tU = this.vY(),
            aU = FU.materialDefines;
          if (!aU) return;
          const gU = FU.effect;
          if (!gU) return;
          this._activeEffect = gU, this.bindOnlyWorldMatrix(UU), this._activeEffect.setMatrix("viewProjection", tU.getTransformMatrix()), this._mustRebind(tU, gU, FU) && ((0, LU.g)(gU, this, tU), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, eU.p)(aU, gU, tU)), tU.fogEnabled && uU.applyFog && tU.fogMode !== oU.b.FOGMODE_NONE && this._activeEffect.setMatrix("view", tU.getViewMatrix()), (0, eU.e)(tU, uU, this._activeEffect, this.rawHdrOutput);
          const nU = tU.activeCamera;
          if (nU) {
            const UU = nU.getWorldMatrix();
            this._cameraPosition.x = UU.m[12], this._cameraPosition.y = UU.m[13], this._cameraPosition.z = UU.m[14], this._activeEffect.setVector3("cameraPosition", pU.TmpVectors.tL[0].XM(this._cameraPosition).ddU(tU.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const UU = tU.uL()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", qU(UU?.texture?.type))
          }
          if (!this.useSunPosition) {
            const UU = Math.PI * (this.inclination - .5),
              uU = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(uU) * Math.cos(UU), this.sunPosition.y = this.distance * Math.sin(-UU), this.sunPosition.z = this.distance * Math.sin(uU) * Math.cos(UU), pU.Quaternion.FromUnitVectorsToRef(pU.tL.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(uU, this._activeEffect, FU)
        }
        getAnimatables() {
          return []
        }
        dispose(UU) {
          super.dispose(UU)
        }
        clone(uU) {
          return gU.b.Clone((() => new UU(uU, this.vY())), this)
        }
        serialize() {
          const UU = super.serialize();
          return UU.customType = "BABYLON.SkyMaterial", UU
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(uU, FU, tU) {
          return gU.b.Parse((() => new UU(uU.name, FU)), uU, FU, tU)
        }
      }, (() => {
        const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(JU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, aU.K)()], nU = [(0, aU.K)()], dU = [(0, aU.K)()], WU = [(0, aU.K)()], CU = [(0, aU.K)()], vU = [(0, aU.K)()], iU = [(0, aU.K)()], sU = [(0, aU.K)()], GU = [(0, aU.I)()], PU = [(0, aU.K)()], hU = [(0, aU.I)()], EU = [(0, aU.I)()], yU = [(0, aU.K)()], cU = [(0, aU.K)()], zU = [(0, aU.K)()], (0, tU.j)(null, null, uU, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: UU => "luminance" in UU,
            get: UU => UU.luminance,
            set: (UU, uU) => {
              UU.luminance = uU
            }
          },
          metadata: FU
        }, SU, ZU), (0, tU.j)(null, null, nU, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: UU => "turbidity" in UU,
            get: UU => UU.turbidity,
            set: (UU, uU) => {
              UU.turbidity = uU
            }
          },
          metadata: FU
        }, jU, QU), (0, tU.j)(null, null, dU, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: UU => "rayleigh" in UU,
            get: UU => UU.rayleigh,
            set: (UU, uU) => {
              UU.rayleigh = uU
            }
          },
          metadata: FU
        }, rU, IU), (0, tU.j)(null, null, WU, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: UU => "mieCoefficient" in UU,
            get: UU => UU.mieCoefficient,
            set: (UU, uU) => {
              UU.mieCoefficient = uU
            }
          },
          metadata: FU
        }, kU, BU), (0, tU.j)(null, null, CU, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: UU => "mieDirectionalG" in UU,
            get: UU => UU.mieDirectionalG,
            set: (UU, uU) => {
              UU.mieDirectionalG = uU
            }
          },
          metadata: FU
        }, MU, XU), (0, tU.j)(null, null, vU, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: UU => "distance" in UU,
            get: UU => UU.distance,
            set: (UU, uU) => {
              UU.distance = uU
            }
          },
          metadata: FU
        }, RU, fU), (0, tU.j)(null, null, iU, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: UU => "inclination" in UU,
            get: UU => UU.inclination,
            set: (UU, uU) => {
              UU.inclination = uU
            }
          },
          metadata: FU
        }, lU, OU), (0, tU.j)(null, null, sU, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: UU => "azimuth" in UU,
            get: UU => UU.azimuth,
            set: (UU, uU) => {
              UU.azimuth = uU
            }
          },
          metadata: FU
        }, TU, HU), (0, tU.j)(null, null, GU, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: UU => "sunPosition" in UU,
            get: UU => UU.sunPosition,
            set: (UU, uU) => {
              UU.sunPosition = uU
            }
          },
          metadata: FU
        }, mU, wU), (0, tU.j)(null, null, PU, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: UU => "useSunPosition" in UU,
            get: UU => UU.useSunPosition,
            set: (UU, uU) => {
              UU.useSunPosition = uU
            }
          },
          metadata: FU
        }, YU, VU), (0, tU.j)(null, null, hU, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: UU => "cameraOffset" in UU,
            get: UU => UU.cameraOffset,
            set: (UU, uU) => {
              UU.cameraOffset = uU
            }
          },
          metadata: FU
        }, DU, Uu), (0, tU.j)(null, null, EU, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: UU => "up" in UU,
            get: UU => UU.up,
            set: (UU, uU) => {
              UU.up = uU
            }
          },
          metadata: FU
        }, uu, Fu), (0, tU.j)(null, null, yU, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: UU => "dithering" in UU,
            get: UU => UU.dithering,
            set: (UU, uU) => {
              UU.dithering = uU
            }
          },
          metadata: FU
        }, tu, au), (0, tU.j)(null, null, cU, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: UU => "rawHdrOutput" in UU,
            get: UU => UU.rawHdrOutput,
            set: (UU, uU) => {
              UU.rawHdrOutput = uU
            }
          },
          metadata: FU
        }, gu, pu), (0, tU.j)(null, null, zU, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: UU => "cloudiness" in UU,
            get: UU => UU.cloudiness,
            set: (UU, uU) => {
              UU.cloudiness = uU
            }
          },
          metadata: FU
        }, nu, Nu), FU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FU
        })
      })(), UU._ShaderLoader = new KU.e((() => [FU.e(683).then((() => FU(67383))), FU.e(676).then((() => FU(67387)))]), (() => [FU.e(700).then((() => FU(67395))), FU.e(694).then((() => FU(67402)))])), UU
    })();
    (0, WU.f)("BABYLON.SkyMaterial", CU)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);