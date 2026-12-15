export const id = 390;
export const ids = [390];
export const modules = {
  65098: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(42377),
      LO = EO(65100);
    class zO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = EO, this.UkO = [], this._maxBlockCapacity = yO || 64, this._selectionContent = new kO.b(1024), this._creationFunc = OO
      }
      update(OO, yO, EO) {
        LO.d._CreateBlocks(OO, yO, EO, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      rEO(OO) {
        for (let yO = 0; yO < this.blocks.length; yO++) {
          this.blocks[yO].addEntry(OO)
        }
      }
      ZkO(OO) {
        for (let yO = 0; yO < this.blocks.length; yO++) {
          this.blocks[yO].removeEntry(OO)
        }
      }
      select(OO, yO) {
        this._selectionContent.reset();
        for (let EO = 0; EO < this.blocks.length; EO++) {
          this.blocks[EO].select(OO, this._selectionContent, yO)
        }
        return yO ? this._selectionContent.concat(this.UkO) : this._selectionContent.concatWithNoDuplicate(this.UkO), this._selectionContent
      }
      intersects(OO, yO, EO) {
        this._selectionContent.reset();
        for (let kO = 0; kO < this.blocks.length; kO++) {
          this.blocks[kO].intersects(OO, yO, this._selectionContent, EO)
        }
        return EO ? this._selectionContent.concat(this.UkO) : this._selectionContent.concatWithNoDuplicate(this.UkO), this._selectionContent
      }
      intersectsRay(OO) {
        this._selectionContent.reset();
        for (let yO = 0; yO < this.blocks.length; yO++) {
          this.blocks[yO].intersectsRay(OO, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.UkO), this._selectionContent
      }
    }
    zO.CreationFuncForMeshes = (OO, yO) => {
      const EO = OO.m_();
      !OO.isBlocked && EO.boundingBox.intersectsMinMax(yO.uEO, yO.TEO) && yO.entries.push(OO)
    }, zO.CreationFuncForSubMeshes = (OO, yO) => {
      OO.m_().boundingBox.intersectsMinMax(yO.uEO, yO.TEO) && yO.entries.push(OO)
    }
  },
  65100: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    var kO = EO(42213),
      LO = EO(42577);
    class zO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.entries = [], this.RkO = new Array, this._capacity = EO, this._depth = kO, this._maxDepth = LO, this._creationFunc = zO, this._minPoint = OO, this._maxPoint = yO, this.RkO.push(OO.clone()), this.RkO.push(yO.clone()), this.RkO.push(OO.clone()), this.RkO[2].x = yO.x, this.RkO.push(OO.clone()), this.RkO[3].y = yO.y, this.RkO.push(OO.clone()), this.RkO[4].z = yO.z, this.RkO.push(yO.clone()), this.RkO[5].z = OO.z, this.RkO.push(yO.clone()), this.RkO[6].x = OO.x, this.RkO.push(yO.clone()), this.RkO[7].y = OO.y
      }
      get capacity() {
        return this._capacity
      }
      get uEO() {
        return this._minPoint
      }
      get TEO() {
        return this._maxPoint
      }
      addEntry(OO) {
        if (this.blocks)
          for (let yO = 0; yO < this.blocks.length; yO++) {
            this.blocks[yO].addEntry(OO)
          } else this._creationFunc(OO, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(OO) {
        if (this.blocks) {
          for (let yO = 0; yO < this.blocks.length; yO++) {
            this.blocks[yO].removeEntry(OO)
          }
          return
        }
        const yO = this.entries.indexOf(OO);
        yO > -1 && this.entries.splice(yO, 1)
      }
      addEntries(OO) {
        for (let yO = 0; yO < OO.length; yO++) {
          const EO = OO[yO];
          this.addEntry(EO)
        }
      }
      select(OO, yO, EO) {
        if (LO.e.IsInFrustum(this.RkO, OO)) {
          if (this.blocks) {
            for (let kO = 0; kO < this.blocks.length; kO++) {
              this.blocks[kO].select(OO, yO, EO)
            }
            return
          }
          EO ? yO.concat(this.entries) : yO.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(OO, yO, EO, kO) {
        if (LO.e.IntersectsSphere(this._minPoint, this._maxPoint, OO, yO)) {
          if (this.blocks) {
            for (let LO = 0; LO < this.blocks.length; LO++) {
              this.blocks[LO].intersects(OO, yO, EO, kO)
            }
            return
          }
          kO ? EO.concat(this.entries) : EO.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(OO, yO) {
        if (OO.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let EO = 0; EO < this.blocks.length; EO++) {
              this.blocks[EO].intersectsRay(OO, yO)
            }
            return
          }
          yO.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        zO._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(OO, yO, EO, LO, nO, dO, BO, HO) {
        BO.blocks = new Array;
        const QO = new kO.p((yO.x - OO.x) / 2, (yO.y - OO.y) / 2, (yO.z - OO.z) / 2);
        for (let kO = 0; kO < 2; kO++)
          for (let yO = 0; yO < 2; yO++)
            for (let hO = 0; hO < 2; hO++) {
              const VO = OO.add(QO.multiplyByFloats(kO, yO, hO)),
                tO = OO.add(QO.multiplyByFloats(kO + 1, yO + 1, hO + 1)),
                gO = new zO(VO, tO, LO, nO + 1, dO, HO);
              gO.addEntries(EO), BO.blocks.push(gO)
            }
      }
    }
  },
  65102: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO
    });
    var kO = EO(42353),
      LO = EO(42213),
      zO = EO(42692),
      nO = EO(65044),
      dO = EO(42435),
      BO = EO(42064),
      HO = EO(65098);
    class QO {
      constructor(OO) {
        this.name = dO.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new nO.x(LO.p.Zero(), new LO.p(1, 1, 1)), (OO = OO || BO.d.LastCreatedScene) && (this.TO = OO, this.TO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.TO.getActiveSubMeshCandidates = OO => this.getActiveSubMeshCandidates(OO), this.TO.getCollidingSubMeshCandidates = (OO, yO) => this.getCollidingSubMeshCandidates(OO, yO), this.TO.getIntersectingSubMeshCandidates = (OO, yO) => this.getIntersectingSubMeshCandidates(OO, yO))
      }
      register() {
        this.TO.onMeshRemovedObservable.add((OO => {
          const yO = this.TO.selectionOctree;
          if (void 0 !== yO && null !== yO) {
            const EO = yO.UkO.indexOf(OO); - 1 !== EO && yO.UkO.splice(EO, 1)
          }
        })), this.TO.onMeshImportedObservable.add((OO => {
          const yO = this.TO.selectionOctree;
          void 0 !== yO && null !== yO && yO.rEO(OO)
        }))
      }
      getActiveMeshCandidates() {
        return this.TO.skO?.select(this.TO.frustumPlanes) || this.TO._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(OO) {
        if (OO._submeshesOctree && OO.useOctreeForRenderingSelection) {
          return OO._submeshesOctree.select(this.TO.frustumPlanes)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      getIntersectingSubMeshCandidates(OO, yO) {
        if (OO._submeshesOctree && OO.useOctreeForPicking) {
          nO.x.TransformToRef(yO, OO.getWorldMatrix(), this._tempRay);
          return OO._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      getCollidingSubMeshCandidates(OO, yO) {
        if (OO._submeshesOctree && OO.useOctreeForCollisions) {
          const EO = yO._velocityWorldLength + Math.max(yO._radius.x, yO._radius.y, yO._radius.z);
          return OO._submeshesOctree.intersects(yO._basePointWorld, EO)
        }
        return this.TO._getDefaultSubMeshCandidates(OO)
      }
      rebuild() {}
      dispose() {}
    }
    let hO = !1;
    hO || (hO = !0, kO.h.prototype.createOrUpdateSelectionOctree = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        EO = this._getComponent(dO.d.NAME_OCTREE);
      EO || (EO = new QO(this), this.zC(EO)), this.skO || (this.skO = new HO.b(HO.b.CreationFuncForMeshes, OO, yO));
      const kO = this.getWorldExtends();
      return this.skO.update(kO.min, kO.max, this.meshes), this.skO
    }, Object.defineProperty(kO.h.prototype, "selectionOctree", {
      get: function() {
        return this.skO
      },
      enumerable: !0,
      configurable: !0
    }), zO.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const EO = this.p_();
      let kO = EO._getComponent(dO.d.NAME_OCTREE);
      kO || (kO = new QO(EO), EO.zC(kO)), this._submeshesOctree || (this._submeshesOctree = new HO.b(HO.b.CreationFuncForSubMeshes, OO, yO)), this.computeWorldMatrix(!0);
      const LO = this.m_().boundingBox;
      return this._submeshesOctree.update(LO.minimumWorld, LO.maximumWorld, this.xG), this._submeshesOctree
    })
  },
  65044: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => mO,
      c: () => wO,
      d: () => gO,
      h: () => tO,
      i: () => JO,
      m: () => vO,
      p: () => fO,
      r: () => ZO,
      t: () => GO,
      x: () => hO
    });
    var kO = EO(42222),
      LO = EO(42213),
      zO = EO(42227),
      nO = EO(42560),
      dO = EO(42404),
      BO = EO(42064),
      HO = EO(42455);
    const QO = {
      internalPickerForMesh: void 0
    };
    class hO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kO.b;
        this.origin = OO, this.direction = yO, this.length = EO, this.epsilon = LO
      }
      clone() {
        return new hO(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kO = hO._TmpVector3[0].xEO(OO.x - EO, OO.y - EO, OO.z - EO),
          LO = hO._TmpVector3[1].xEO(yO.x + EO, yO.y + EO, yO.z + EO);
        let zO, nO, dO, BO, HO = 0,
          QO = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < kO.x || this.origin.x > LO.x) return !1
        } else if (zO = 1 / this.direction.x, nO = (kO.x - this.origin.x) * zO, dO = (LO.x - this.origin.x) * zO, dO === -1 / 0 && (dO = 1 / 0), nO > dO && (BO = nO, nO = dO, dO = BO), HO = Math.max(nO, HO), QO = Math.min(dO, QO), HO > QO) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < kO.y || this.origin.y > LO.y) return !1
        } else if (zO = 1 / this.direction.y, nO = (kO.y - this.origin.y) * zO, dO = (LO.y - this.origin.y) * zO, dO === -1 / 0 && (dO = 1 / 0), nO > dO && (BO = nO, nO = dO, dO = BO), HO = Math.max(nO, HO), QO = Math.min(dO, QO), HO > QO) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < kO.z || this.origin.z > LO.z) return !1
        } else if (zO = 1 / this.direction.z, nO = (kO.z - this.origin.z) * zO, dO = (LO.z - this.origin.z) * zO, dO === -1 / 0 && (dO = 1 / 0), nO > dO && (BO = nO, nO = dO, dO = BO), HO = Math.max(nO, HO), QO = Math.min(dO, QO), HO > QO) return !1;
        return !0
      }
      intersectsBox(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(OO.minimum, OO.maximum, yO)
      }
      intersectsSphere(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = OO.center.x - this.origin.x,
          kO = OO.center.y - this.origin.y,
          LO = OO.center.z - this.origin.z,
          zO = EO * EO + kO * kO + LO * LO,
          nO = OO.radius + yO,
          dO = nO * nO;
        if (zO <= dO) return !0;
        const BO = EO * this.direction.x + kO * this.direction.y + LO * this.direction.z;
        if (BO < 0) return !1;
        return zO - BO * BO <= dO
      }
      intersectsTriangle(OO, yO, EO) {
        const kO = hO._TmpVector3[0],
          zO = hO._TmpVector3[1],
          dO = hO._TmpVector3[2],
          BO = hO._TmpVector3[3],
          HO = hO._TmpVector3[4];
        yO.subtractToRef(OO, kO), EO.subtractToRef(OO, zO), LO.p.CrossToRef(this.direction, zO, dO);
        const QO = LO.p.Dot(kO, dO);
        if (0 === QO) return null;
        const VO = 1 / QO;
        this.origin.subtractToRef(OO, BO);
        const tO = LO.p.Dot(BO, dO) * VO;
        if (tO < -this.epsilon || tO > 1 + this.epsilon) return null;
        LO.p.CrossToRef(BO, kO, HO);
        const gO = LO.p.Dot(this.direction, HO) * VO;
        if (gO < -this.epsilon || tO + gO > 1 + this.epsilon) return null;
        const wO = LO.p.Dot(zO, HO) * VO;
        return wO > this.length || wO < 0 ? null : new nO.d(1 - tO - gO, tO, wO)
      }
      intersectsPlane(OO) {
        let yO;
        const EO = LO.p.Dot(OO.normal, this.direction);
        if (Math.abs(EO) < 9.99999997475243e-7) return null;
        {
          const kO = LO.p.Dot(OO.normal, this.origin);
          return yO = (-OO.d - kO) / EO, yO < 0 ? yO < -9.99999997475243e-7 ? null : 0 : yO
        }
      }
      intersectsAxis(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (OO) {
          case "y": {
            const OO = (this.origin.y - yO) / this.direction.y;
            return OO > 0 ? null : new LO.p(this.origin.x + this.direction.x * -OO, yO, this.origin.z + this.direction.z * -OO)
          }
          case "x": {
            const OO = (this.origin.x - yO) / this.direction.x;
            return OO > 0 ? null : new LO.p(yO, this.origin.y + this.direction.y * -OO, this.origin.z + this.direction.z * -OO)
          }
          case "z": {
            const OO = (this.origin.z - yO) / this.direction.z;
            return OO > 0 ? null : new LO.p(this.origin.x + this.direction.x * -OO, this.origin.y + this.direction.y * -OO, yO)
          }
          default:
            return null
        }
      }
      MkO(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          zO = arguments.length > 4 ? arguments[4] : void 0,
          nO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const dO = LO.k.Matrix[0];
        return OO.getWorldMatrix().invertToRef(dO), this._tmpRay ? hO.TransformToRef(this, dO, this._tmpRay) : this._tmpRay = hO.Transform(this, dO), OO.intersects(this._tmpRay, yO, EO, kO, zO, nO)
      }
      intersectsMeshes(OO, yO, EO) {
        EO ? EO.length = 0 : EO = [];
        for (let kO = 0; kO < OO.length; kO++) {
          const LO = this.MkO(OO[kO], yO);
          LO.hit && EO.push(LO)
        }
        return EO.sort(this._comparePickingInfo), EO
      }
      _comparePickingInfo(OO, yO) {
        return OO.distance < yO.distance ? -1 : OO.distance > yO.distance ? 1 : 0
      }
      intersectionSegment(OO, yO, EO) {
        const kO = this.origin,
          zO = LO.k.mG[0],
          nO = LO.k.mG[1],
          dO = LO.k.mG[2],
          BO = LO.k.mG[3];
        yO.subtractToRef(OO, zO), this.direction.scaleToRef(hO._Rayl, dO), kO.addToRef(dO, nO), OO.subtractToRef(kO, BO);
        const HO = LO.p.Dot(zO, zO),
          QO = LO.p.Dot(zO, dO),
          VO = LO.p.Dot(dO, dO),
          tO = LO.p.Dot(zO, BO),
          gO = LO.p.Dot(dO, BO),
          wO = HO * VO - QO * QO;
        let bO, DO, UO = wO,
          RO = wO;
        wO < hO._Smallnum ? (bO = 0, UO = 1, DO = gO, RO = VO) : (bO = QO * gO - VO * tO, DO = HO * gO - QO * tO, bO < 0 ? (bO = 0, DO = gO, RO = VO) : bO > UO && (bO = UO, DO = gO + QO, RO = VO)), DO < 0 ? (DO = 0, -tO < 0 ? bO = 0 : -tO > HO ? bO = UO : (bO = -tO, UO = HO)) : DO > RO && (DO = RO, -tO + QO < 0 ? bO = 0 : -tO + QO > HO ? bO = UO : (bO = -tO + QO, UO = HO));
        const KO = Math.abs(bO) < hO._Smallnum ? 0 : bO / UO,
          cO = Math.abs(DO) < hO._Smallnum ? 0 : DO / RO,
          FO = LO.k.mG[4];
        dO.scaleToRef(cO, FO);
        const fO = LO.k.mG[5];
        zO.scaleToRef(KO, fO), fO.addInPlace(BO);
        const GO = LO.k.mG[6];
        fO.subtractToRef(FO, GO);
        return cO > 0 && cO <= this.length && GO.lengthSquared() < EO * EO ? fO.length() : -1
      }
      update(OO, yO, EO, kO, zO, nO, dO) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          hO._RayDistant || (hO._RayDistant = hO.Zero()), hO._RayDistant.unprojectRayToRef(OO, yO, EO, kO, LO.d.IdentityReadOnly, nO, dO);
          const BO = LO.k.Matrix[0];
          zO.invertToRef(BO), hO.TransformToRef(hO._RayDistant, BO, this)
        } else this.unprojectRayToRef(OO, yO, EO, kO, zO, nO, dO);
        return this
      }
      static Zero() {
        return new hO(LO.p.Zero(), LO.p.Zero())
      }
      static CreateNew(OO, yO, EO, kO, LO, zO, nO) {
        return hO.Zero().update(OO, yO, EO, kO, LO, zO, nO)
      }
      static CreateNewFromTo(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO.d.IdentityReadOnly;
        const kO = new hO(new LO.p(0, 0, 0), new LO.p(0, 0, 0));
        return hO.CreateFromToToRef(OO, yO, kO, EO)
      }
      static CreateFromToToRef(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LO.d.IdentityReadOnly;
        EO.origin.bS(OO);
        const zO = yO.subtractToRef(OO, EO.direction),
          nO = Math.sqrt(zO.x * zO.x + zO.y * zO.y + zO.z * zO.z);
        return EO.length = nO, EO.direction.normalize(), hO.TransformToRef(EO, kO, EO)
      }
      static Transform(OO, yO) {
        const EO = new hO(new LO.p(0, 0, 0), new LO.p(0, 0, 0));
        return hO.TransformToRef(OO, yO, EO), EO
      }
      static TransformToRef(OO, yO, EO) {
        LO.p.TransformCoordinatesToRef(OO.origin, yO, EO.origin), LO.p.TransformNormalToRef(OO.direction, yO, EO.direction), EO.length = OO.length, EO.epsilon = OO.epsilon;
        const kO = EO.direction,
          zO = kO.length();
        if (0 !== zO && 1 !== zO) {
          const OO = 1 / zO;
          kO.x *= OO, kO.y *= OO, kO.z *= OO, EO.length *= zO
        }
        return EO
      }
      unprojectRayToRef(OO, yO, EO, kO, zO, nO, dO) {
        const HO = LO.k.Matrix[0];
        zO.multiplyToRef(nO, HO), HO.multiplyToRef(dO, HO), HO.invert();
        const QO = BO.d.LastCreatedEngine,
          hO = LO.k.mG[0];
        hO.x = OO / EO * 2 - 1, hO.y = -(yO / kO * 2 - 1), hO.z = QO?.kS ? 1 : QO?.isNDCHalfZRange ? 0 : -1;
        const VO = LO.k.mG[1].xEO(hO.x, hO.y, 1 - 1e-8),
          tO = LO.k.mG[2],
          gO = LO.k.mG[3];
        LO.p.TransformCoordinatesToRef(hO, HO, tO), LO.p.TransformCoordinatesToRef(VO, HO, gO), this.origin.bS(tO), gO.subtractToRef(tO, this.direction), this.direction.normalize()
      }
    }

    function VO(OO, yO, EO, kO, LO) {
      let zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const nO = hO.Zero();
      return tO(OO, yO, EO, kO, nO, LO, zO), nO
    }

    function tO(OO, yO, EO, kO, zO, nO) {
      let dO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        BO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const HO = OO.IU();
      if (!nO && !(nO = OO.activeCamera) && !(nO = OO.cameraToUseForPointers)) return OO;
      const QO = nO.viewport,
        hO = HO.getRenderHeight(),
        {
          x: VO,
          y: tO,
          width: gO,
          height: wO
        } = QO.toGlobal(HO.getRenderWidth(), hO),
        bO = 1 / HO.getHardwareScalingLevel();
      return yO = yO * bO - VO, EO = EO * bO - (hO - tO - wO), zO.update(yO, EO, gO, wO, kO || LO.d.IdentityReadOnly, dO ? LO.d.IdentityReadOnly : nO.getViewMatrix(), nO.getProjectionMatrix(), BO), OO
    }

    function gO(OO, yO, EO, kO) {
      const LO = hO.Zero();
      return wO(OO, yO, EO, LO, kO), LO
    }

    function wO(OO, yO, EO, kO, zO) {
      if (!dO.d) return OO;
      const nO = OO.IU();
      if (!zO && !(zO = OO.activeCamera) && !(zO = OO.cameraToUseForPointers)) throw new Error("Active camera not set");
      const BO = zO.viewport,
        HO = nO.getRenderHeight(),
        {
          x: QO,
          y: hO,
          width: VO,
          height: tO
        } = BO.toGlobal(nO.getRenderWidth(), HO),
        gO = LO.d.Identity(),
        wO = 1 / nO.getHardwareScalingLevel();
      return yO = yO * wO - QO, EO = EO * wO - (HO - hO - tO), kO.update(yO, EO, VO, tO, gO, gO, zO.getProjectionMatrix()), OO
    }

    function bO(OO, yO, EO, kO, LO, zO, nO, dO) {
      return DO(OO, EO, kO, yO(kO, EO.enableDistantPicking), LO, zO, nO, dO)
    }

    function DO(OO, yO, EO, kO, LO, zO, nO, dO) {
      const BO = yO.intersects(kO, LO, nO, zO, EO, dO);
      return BO && BO.hit ? !LO && null != OO && BO.distance >= OO.distance ? null : BO : null
    }

    function UO(OO, yO) {
      return "InstancedLinesMesh" === OO || "LinesMesh" === OO ? yO.intersectionThreshold : 0
    }

    function RO(OO) {
      const yO = OO.getClassName();
      if ("GreasedLineMesh" === yO) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const EO = OO.rawBoundingInfo;
      return {
        rawBoundingInfo: EO,
        intersectionThreshold: EO ? UO(yO, OO) : 0
      }
    }

    function KO(OO, yO, EO, kO, LO) {
      const zO = OO(EO, yO.enableDistantPicking);
      return zO.intersectsSphere(kO.lkO, LO) && zO.intersectsBox(kO.boundingBox, LO) ? zO : null
    }

    function cO(OO, yO, EO, kO, zO, nO) {
      let BO = null;
      const HO = !!(OO.activeCameras && OO.activeCameras.length > 1 && OO.cameraToUseForPointers !== OO.activeCamera),
        hO = OO.cameraToUseForPointers || OO.activeCamera,
        VO = QO.internalPickerForMesh || bO,
        tO = VO === bO;
      for (let dO = 0; dO < OO.meshes.length; dO++) {
        const QO = OO.meshes[dO];
        if (EO) {
          if (!EO(QO, -1)) continue
        } else if (!QO.isEnabled() || !QO.isVisible || !QO.oN) continue;
        const gO = HO && QO.isWorldMatrixCameraDependent(),
          wO = QO.computeWorldMatrix(gO, hO);
        if (QO.hasThinInstances && QO.fLO) {
          const OO = VO(BO, yO, QO, wO, !0, !0, nO);
          if (OO) {
            if (zO) return OO;
            const {
              rawBoundingInfo: dO,
              intersectionThreshold: HO
            } = RO(QO), hO = QO._thinInstanceDataStorage.matrixData;
            if (hO) {
              const OO = LO.k.Matrix[0],
                gO = LO.k.Matrix[1],
                bO = Math.min(QO.ZLO, hO.length >> 4);
              for (let UO = 0; UO < bO; UO++) {
                if (EO && !EO(QO, UO)) continue;
                LO.d.FromArrayToRef(hO, UO << 4, OO), OO.multiplyToRef(wO, gO);
                const bO = tO && dO ? KO(yO, QO, gO, dO, HO) : null;
                if (tO && dO && !bO) continue;
                const RO = tO && bO ? DO(BO, QO, gO, bO, kO, zO, nO, !0) : VO(BO, yO, QO, gO, kO, zO, nO, !0);
                if (RO && (BO = RO, BO.thinInstanceIndex = UO, kO)) return BO
              }
            }
          }
        } else {
          const OO = VO(BO, yO, QO, wO, kO, zO, nO);
          if (OO && (BO = OO, kO)) return BO
        }
      }
      return BO || new dO.d
    }

    function FO(OO, yO, EO, kO) {
      if (!dO.d) return null;
      const zO = [],
        nO = !!(OO.activeCameras && OO.activeCameras.length > 1 && OO.cameraToUseForPointers !== OO.activeCamera),
        BO = OO.cameraToUseForPointers || OO.activeCamera,
        HO = QO.internalPickerForMesh || bO,
        hO = HO === bO;
      for (let dO = 0; dO < OO.meshes.length; dO++) {
        const QO = OO.meshes[dO];
        if (EO) {
          if (!EO(QO, -1)) continue
        } else if (!QO.isEnabled() || !QO.isVisible || !QO.oN) continue;
        const VO = nO && QO.isWorldMatrixCameraDependent(),
          tO = QO.computeWorldMatrix(VO, BO);
        if (QO.hasThinInstances && QO.fLO) {
          if (HO(null, yO, QO, tO, !0, !0, kO)) {
            const {
              rawBoundingInfo: OO,
              intersectionThreshold: nO
            } = RO(QO), dO = QO._thinInstanceDataStorage.matrixData;
            if (dO) {
              const BO = LO.k.Matrix[0],
                VO = LO.k.Matrix[1],
                gO = Math.min(QO.ZLO, dO.length >> 4);
              for (let wO = 0; wO < gO; wO++) {
                if (EO && !EO(QO, wO)) continue;
                LO.d.FromArrayToRef(dO, wO << 4, BO), BO.multiplyToRef(tO, VO);
                const gO = hO && OO ? KO(yO, QO, VO, OO, nO) : null;
                if (hO && OO && !gO) continue;
                const bO = hO && gO ? DO(null, QO, VO, gO, !1, !1, kO, !0) : HO(null, yO, QO, VO, !1, !1, kO, !0);
                bO && (bO.thinInstanceIndex = wO, zO.push(bO))
              }
            }
          }
        } else {
          const OO = HO(null, yO, QO, tO, !1, !1, kO);
          OO && zO.push(OO)
        }
      }
      return zO
    }

    function fO(OO, yO, EO, kO, zO, nO) {
      if (!dO.d) return null;
      const BO = cO(OO, (kO => (OO._tempPickingRay || (OO._tempPickingRay = hO.Zero()), tO(OO, yO, EO, kO, OO._tempPickingRay, nO || null), OO._tempPickingRay)), kO, zO, !0);
      return BO && (BO.ray = VO(OO, yO, EO, LO.d.Identity(), nO || null)), BO
    }

    function GO(OO, yO, EO, kO, zO, nO, dO) {
      const BO = cO(OO, ((kO, LO) => (OO._tempPickingRay || (OO._tempPickingRay = hO.Zero()), tO(OO, yO, EO, kO, OO._tempPickingRay, nO || null, !1, LO), OO._tempPickingRay)), kO, zO, !1, dO);
      return BO && (BO.ray = VO(OO, yO, EO, LO.d.Identity(), nO || null)), BO
    }

    function ZO(OO, yO, EO, kO, zO) {
      const nO = cO(OO, (EO => (OO._pickWithRayInverseMatrix || (OO._pickWithRayInverseMatrix = LO.d.Identity()), EO.invertToRef(OO._pickWithRayInverseMatrix), OO._cachedRayForTransform || (OO._cachedRayForTransform = hO.Zero()), hO.TransformToRef(yO, OO._pickWithRayInverseMatrix, OO._cachedRayForTransform), OO._cachedRayForTransform)), EO, kO, !1, zO);
      return nO && (nO.ray = yO), nO
    }

    function vO(OO, yO, EO, kO, LO, zO) {
      return FO(OO, (kO => VO(OO, yO, EO, kO, LO || null)), kO, zO)
    }

    function JO(OO, yO, EO, kO) {
      return FO(OO, (EO => (OO._pickWithRayInverseMatrix || (OO._pickWithRayInverseMatrix = LO.d.Identity()), EO.invertToRef(OO._pickWithRayInverseMatrix), OO._cachedRayForTransform || (OO._cachedRayForTransform = hO.Zero()), hO.TransformToRef(yO, OO._pickWithRayInverseMatrix, OO._cachedRayForTransform), OO._cachedRayForTransform)), EO, kO)
    }

    function pO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kO = arguments.length > 3 ? arguments[3] : void 0,
        zO = arguments.length > 4 ? arguments[4] : void 0;
      kO || (kO = OO.getWorldMatrix()), yO.length = EO, zO ? yO.origin.bS(zO) : yO.origin.bS(OO.position);
      const nO = LO.k.mG[2];
      nO.set(0, 0, OO._scene.useRightHandedSystem ? -1 : 1);
      const dO = LO.k.mG[3];
      return LO.p.TransformNormalToRef(nO, kO, dO), LO.p.NormalizeToRef(dO, yO.direction), yO
    }

    function mO(OO, yO) {
      yO && (yO.prototype.getForwardRay = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          yO = arguments.length > 1 ? arguments[1] : void 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        return pO(this, new hO(LO.p.Zero(), LO.p.Zero(), OO), OO, yO, EO)
      }, yO.prototype.getForwardRayToRef = function(OO) {
        return pO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), OO && (HO.d._IsPickingAvailable = !0, OO.prototype.createPickingRay = function(OO, yO, EO, kO) {
        return VO(this, OO, yO, EO, kO, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    hO._TmpVector3 = (0, zO.c)(6, LO.p.Zero), hO._RayDistant = hO.Zero(), hO._Smallnum = 1e-8, hO._Rayl = 1e9
  },
  65042: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO.x
    });
    var kO = EO(42353),
      LO = EO(42487),
      zO = EO(65044);
    let nO = !1;
    nO || (nO = !0, (0, zO.b)(kO.h, LO.e), kO.h.prototype.createPickingRayToRef = function(OO, yO, EO, kO, LO) {
      let nO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        dO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, zO.h)(this, OO, yO, EO, kO, LO, nO, dO)
    }, kO.h.prototype.createPickingRayInCameraSpace = function(OO, yO, EO) {
      return (0, zO.d)(this, OO, yO, EO)
    }, kO.h.prototype.createPickingRayInCameraSpaceToRef = function(OO, yO, EO, kO) {
      return (0, zO.c)(this, OO, yO, EO, kO)
    }, kO.h.prototype.pickWithBoundingInfo = function(OO, yO, EO, kO, LO) {
      return (0, zO.p)(this, OO, yO, EO, kO, LO)
    }, kO.h.prototype.nt = function(OO, yO, EO, kO, LO, nO) {
      let dO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, zO.t)(this, OO, yO, EO, kO, LO, nO, dO)
    }, kO.h.prototype.pickWithRay = function(OO, yO, EO, kO) {
      return (0, zO.r)(this, OO, yO, EO, kO)
    }, kO.h.prototype.multiPick = function(OO, yO, EO, kO, LO) {
      return (0, zO.m)(this, OO, yO, EO, kO, LO)
    }, kO.h.prototype.multiPickWithRay = function(OO, yO, EO) {
      return (0, zO.i)(this, OO, yO, EO)
    })
  },
  65091: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    class kO {}
    kO.AUTOSAMPLERSUFFIX = "Sampler", kO.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", kO.ALPHA_DISABLE = 0, kO.ALPHA_ADD = 1, kO.ALPHA_COMBINE = 2, kO.ALPHA_SUBTRACT = 3, kO.ALPHA_MULTIPLY = 4, kO.ALPHA_MAXIMIZED = 5, kO.ALPHA_ONEONE = 6, kO.ALPHA_PREMULTIPLIED = 7, kO.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, kO.ALPHA_INTERPOLATE = 9, kO.ALPHA_SCREENMODE = 10, kO.ALPHA_ONEONE_ONEONE = 11, kO.ALPHA_ALPHATOCOLOR = 12, kO.ALPHA_REVERSEONEMINUS = 13, kO.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, kO.ALPHA_ONEONE_ONEZERO = 15, kO.ALPHA_EXCLUSION = 16, kO.ALPHA_LAYER_ACCUMULATE = 17, kO.ALPHA_MIN = 18, kO.ALPHA_MAX = 19, kO.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, kO.ALPHA_REPLACE_COLOR = 21, kO.ALPHA_EQUATION_ADD = 0, kO.ALPHA_EQUATION_SUBSTRACT = 1, kO.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, kO.ALPHA_EQUATION_MAX = 3, kO.ALPHA_EQUATION_MIN = 4, kO.ALPHA_EQUATION_DARKEN = 5, kO.DELAYLOADSTATE_NONE = 0, kO.DELAYLOADSTATE_LOADED = 1, kO.DELAYLOADSTATE_LOADING = 2, kO.DELAYLOADSTATE_NOTLOADED = 4, kO.NEVER = 512, kO.ALWAYS = 519, kO.LESS = 513, kO.EQUAL = 514, kO.LEQUAL = 515, kO.GREATER = 516, kO.GEQUAL = 518, kO.NOTEQUAL = 517, kO.KEEP = 7680, kO.ZERO = 0, kO.REPLACE = 7681, kO.INCR = 7682, kO.DECR = 7683, kO.INVERT = 5386, kO.INCR_WRAP = 34055, kO.DECR_WRAP = 34056, kO.TEXTURE_CLAMP_ADDRESSMODE = 0, kO.TEXTURE_WRAP_ADDRESSMODE = 1, kO.TEXTURE_MIRROR_ADDRESSMODE = 2, kO.TEXTURE_REPETITION_NONE = 0, kO.TEXTURE_REPETITION_NOISE_BLEND = 1, kO.TEXTURE_REPETITION_HEX_TILING = 2, kO.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, kO.TEXTURE_REPETITION_VORONOI_BOMBING = 4, kO.TEXTURE_CREATIONFLAG_STORAGE = 1, kO.TEXTUREFORMAT_ALPHA = 0, kO.TEXTUREFORMAT_LUMINANCE = 1, kO.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, kO.TEXTUREFORMAT_RGB = 4, kO.TEXTUREFORMAT_RGBA = 5, kO.TEXTUREFORMAT_RED = 6, kO.TEXTUREFORMAT_R = 6, kO.TEXTUREFORMAT_R16_UNORM = 33322, kO.TEXTUREFORMAT_RG16_UNORM = 33324, kO.TEXTUREFORMAT_RGB16_UNORM = 32852, kO.TEXTUREFORMAT_RGBA16_UNORM = 32859, kO.TEXTUREFORMAT_R16_SNORM = 36760, kO.TEXTUREFORMAT_RG16_SNORM = 36761, kO.TEXTUREFORMAT_RGB16_SNORM = 36762, kO.TEXTUREFORMAT_RGBA16_SNORM = 36763, kO.TEXTUREFORMAT_RG = 7, kO.TEXTUREFORMAT_RED_INTEGER = 8, kO.TEXTUREFORMAT_R_INTEGER = 8, kO.TEXTUREFORMAT_RG_INTEGER = 9, kO.TEXTUREFORMAT_RGB_INTEGER = 10, kO.TEXTUREFORMAT_RGBA_INTEGER = 11, kO.TEXTUREFORMAT_BGRA = 12, kO.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, kO.TEXTUREFORMAT_DEPTH32_FLOAT = 14, kO.TEXTUREFORMAT_DEPTH16 = 15, kO.TEXTUREFORMAT_DEPTH24 = 16, kO.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, kO.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, kO.TEXTUREFORMAT_STENCIL8 = 19, kO.TEXTUREFORMAT_UNDEFINED = 4294967295, kO.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, kO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, kO.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, kO.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, kO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, kO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, kO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, kO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, kO.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, kO.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, kO.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, kO.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, kO.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, kO.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, kO.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, kO.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, kO.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, kO.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, kO.TEXTURETYPE_UNSIGNED_BYTE = 0, kO.TEXTURETYPE_UNSIGNED_INT = 0, kO.TEXTURETYPE_FLOAT = 1, kO.TEXTURETYPE_HALF_FLOAT = 2, kO.TEXTURETYPE_BYTE = 3, kO.TEXTURETYPE_SHORT = 4, kO.TEXTURETYPE_UNSIGNED_SHORT = 5, kO.TEXTURETYPE_INT = 6, kO.TEXTURETYPE_UNSIGNED_INTEGER = 7, kO.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, kO.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, kO.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, kO.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, kO.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, kO.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, kO.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, kO.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, kO.TEXTURETYPE_UNDEFINED = 16, kO.TEXTURE_2D = 3553, kO.TEXTURE_2D_ARRAY = 35866, kO.TEXTURE_CUBE_MAP = 34067, kO.TEXTURE_CUBE_MAP_ARRAY = 3735928559, kO.TEXTURE_3D = 32879, kO.TEXTURE_NEAREST_SAMPLINGMODE = 1, kO.TEXTURE_NEAREST_NEAREST = 1, kO.TEXTURE_BILINEAR_SAMPLINGMODE = 2, kO.TEXTURE_LINEAR_LINEAR = 2, kO.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, kO.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, kO.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, kO.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, kO.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, kO.TEXTURE_NEAREST_LINEAR = 7, kO.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, kO.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, kO.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, kO.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, kO.TEXTURE_LINEAR_NEAREST = 12, kO.TEXTURE_EXPLICIT_MODE = 0, kO.TEXTURE_SPHERICAL_MODE = 1, kO.TEXTURE_PLANAR_MODE = 2, kO.TEXTURE_CUBIC_MODE = 3, kO.TEXTURE_PROJECTION_MODE = 4, kO.TEXTURE_SKYBOX_MODE = 5, kO.TEXTURE_INVCUBIC_MODE = 6, kO.TEXTURE_EQUIRECTANGULAR_MODE = 7, kO.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, kO.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, kO.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, kO.TEXTURE_FILTERING_QUALITY_HIGH = 64, kO.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, kO.TEXTURE_FILTERING_QUALITY_LOW = 8, kO.SCALEMODE_FLOOR = 1, kO.SCALEMODE_NEAREST = 2, kO.SCALEMODE_CEILING = 3, kO.MATERIAL_TextureDirtyFlag = 1, kO.MATERIAL_LightDirtyFlag = 2, kO.MATERIAL_FresnelDirtyFlag = 4, kO.MATERIAL_AttributesDirtyFlag = 8, kO.MATERIAL_MiscDirtyFlag = 16, kO.MATERIAL_PrePassDirtyFlag = 32, kO.MATERIAL_ImageProcessingDirtyFlag = 64, kO.MATERIAL_AllDirtyFlag = 127, kO.MATERIAL_TriangleFillMode = 0, kO.MATERIAL_WireFrameFillMode = 1, kO.MATERIAL_PointFillMode = 2, kO.MATERIAL_PointListDrawMode = 3, kO.MATERIAL_LineListDrawMode = 4, kO.MATERIAL_LineLoopDrawMode = 5, kO.MATERIAL_LineStripDrawMode = 6, kO.MATERIAL_TriangleStripDrawMode = 7, kO.MATERIAL_TriangleFanDrawMode = 8, kO.MATERIAL_ClockWiseSideOrientation = 0, kO.MATERIAL_CounterClockWiseSideOrientation = 1, kO.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, kO.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, kO.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, kO.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, kO.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, kO.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, kO.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, kO.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, kO.ACTION_NothingTrigger = 0, kO.ACTION_OnPickTrigger = 1, kO.ACTION_OnLeftPickTrigger = 2, kO.ACTION_OnRightPickTrigger = 3, kO.ACTION_OnCenterPickTrigger = 4, kO.ACTION_OnPickDownTrigger = 5, kO.ACTION_OnDoublePickTrigger = 6, kO.ACTION_OnPickUpTrigger = 7, kO.ACTION_OnPickOutTrigger = 16, kO.ACTION_OnLongPressTrigger = 8, kO.ACTION_OnPointerOverTrigger = 9, kO.ACTION_OnPointerOutTrigger = 10, kO.ACTION_OnEveryFrameTrigger = 11, kO.ACTION_OnIntersectionEnterTrigger = 12, kO.ACTION_OnIntersectionExitTrigger = 13, kO.ACTION_OnKeyDownTrigger = 14, kO.ACTION_OnKeyUpTrigger = 15, kO.PARTICLES_BILLBOARDMODE_Y = 2, kO.PARTICLES_BILLBOARDMODE_ALL = 7, kO.PARTICLES_BILLBOARDMODE_STRETCHED = 8, kO.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, kO.MESHES_CULLINGSTRATEGY_STANDARD = 0, kO.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, kO.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, kO.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, kO.SCENELOADER_NO_LOGGING = 0, kO.SCENELOADER_MINIMAL_LOGGING = 1, kO.SCENELOADER_SUMMARY_LOGGING = 2, kO.SCENELOADER_DETAILED_LOGGING = 3, kO.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, kO.PREPASS_POSITION_TEXTURE_TYPE = 1, kO.PREPASS_VELOCITY_TEXTURE_TYPE = 2, kO.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, kO.PREPASS_COLOR_TEXTURE_TYPE = 4, kO.PREPASS_DEPTH_TEXTURE_TYPE = 5, kO.PREPASS_NORMAL_TEXTURE_TYPE = 6, kO.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, kO.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, kO.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, kO.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, kO.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, kO.PREPASS_ALBEDO_TEXTURE_TYPE = 12, kO.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, kO.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, kO.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, kO.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, kO.BUFFER_CREATIONFLAG_READ = 1, kO.BUFFER_CREATIONFLAG_WRITE = 2, kO.BUFFER_CREATIONFLAG_READWRITE = 3, kO.BUFFER_CREATIONFLAG_UNIFORM = 4, kO.BUFFER_CREATIONFLAG_VERTEX = 8, kO.BUFFER_CREATIONFLAG_INDEX = 16, kO.BUFFER_CREATIONFLAG_STORAGE = 32, kO.BUFFER_CREATIONFLAG_INDIRECT = 64, kO.RENDERPASS_MAIN = 0, kO.INPUT_ALT_KEY = 18, kO.INPUT_CTRL_KEY = 17, kO.INPUT_META_KEY1 = 91, kO.INPUT_META_KEY2 = 92, kO.INPUT_META_KEY3 = 93, kO.INPUT_SHIFT_KEY = 16, kO.SNAPSHOTRENDERING_STANDARD = 0, kO.SNAPSHOTRENDERING_FAST = 1, kO.PERSPECTIVE_CAMERA = 0, kO.ORTHOGRAPHIC_CAMERA = 1, kO.FOVMODE_VERTICAL_FIXED = 0, kO.FOVMODE_HORIZONTAL_FIXED = 1, kO.RIG_MODE_NONE = 0, kO.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, kO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, kO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, kO.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, kO.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, kO.RIG_MODE_VR = 20, kO.RIG_MODE_CUSTOM = 22, kO.MAX_SUPPORTED_UV_SETS = 6, kO.GL_ALPHA_EQUATION_ADD = 32774, kO.GL_ALPHA_EQUATION_MIN = 32775, kO.GL_ALPHA_EQUATION_MAX = 32776, kO.GL_ALPHA_EQUATION_SUBTRACT = 32778, kO.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, kO.GL_ALPHA_FUNCTION_SRC = 768, kO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, kO.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, kO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, kO.GL_ALPHA_FUNCTION_DST_ALPHA = 772, kO.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, kO.GL_ALPHA_FUNCTION_DST_COLOR = 774, kO.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, kO.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, kO.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, kO.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, kO.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, kO.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, kO.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, kO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, kO.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, kO.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, kO.SnippetUrl = "https://snippet.babylonjs.com", kO.FOGMODE_NONE = 0, kO.FOGMODE_EXP = 1, kO.FOGMODE_EXP2 = 2, kO.FOGMODE_LINEAR = 3, kO.BYTE = 5120, kO.UNSIGNED_BYTE = 5121, kO.SHORT = 5122, kO.UNSIGNED_SHORT = 5123, kO.INT = 5124, kO.UNSIGNED_INT = 5125, kO.FLOAT = 5126, kO.HALF_FLOAT = 5131, kO.PositionKind = "position", kO.NormalKind = "normal", kO.TangentKind = "tangent", kO.UVKind = "uv", kO.UV2Kind = "uv2", kO.UV3Kind = "uv3", kO.UV4Kind = "uv4", kO.UV5Kind = "uv5", kO.UV6Kind = "uv6", kO.ColorKind = "color", kO.ColorInstanceKind = "instanceColor", kO.MatricesIndicesKind = "matricesIndices", kO.MatricesWeightsKind = "matricesWeights", kO.MatricesIndicesExtraKind = "matricesIndicesExtra", kO.MatricesWeightsExtraKind = "matricesWeightsExtra", kO.ANIMATIONTYPE_FLOAT = 0, kO.ANIMATIONTYPE_VECTOR3 = 1, kO.ANIMATIONTYPE_QUATERNION = 2, kO.ANIMATIONTYPE_MATRIX = 3, kO.ANIMATIONTYPE_COLOR3 = 4, kO.ANIMATIONTYPE_COLOR4 = 7, kO.ANIMATIONTYPE_VECTOR2 = 5, kO.ANIMATIONTYPE_SIZE = 6, kO.ShadowMinZ = 0, kO.ShadowMaxZ = 1e4, kO.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, kO.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  65049: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO
    });
    var kO = EO(42254),
      LO = EO(42259),
      zO = EO(42213),
      nO = EO(42524),
      dO = EO(42505);
    let BO = (() => {
      var OO;
      let yO, EO, BO, HO, QO = nO.b,
        hO = [];
      return OO = class extends QO {
        constructor() {
          super(...arguments), this._position = (0, kO.p)(this, hO), this._needProjectionMatrixCompute = !0, this._viewMatrix = zO.d.Identity(), this._projectionMatrix = zO.d.Identity()
        }
        _setPosition(OO) {
          this._position = OO
        }
        get position() {
          return this._position
        }
        set position(OO) {
          this._setPosition(OO)
        }
        _setDirection(OO) {
          this._direction = OO
        }
        get direction() {
          return this._direction
        }
        set direction(OO) {
          this._setDirection(OO)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(OO) {
          this._shadowMinZ = OO, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(OO) {
          this._shadowMaxZ = OO, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = zO.p.Zero()), zO.p.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = zO.p.Zero()), zO.p.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(OO) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(OO) {
          return this.direction = zO.p.Normalize(OO.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const OO = zO.p.Cross(this.direction, dO.e.Y),
            yO = zO.p.Cross(OO, this.direction);
          return zO.p.RotationFromAxis(OO, yO, this.direction)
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
          super._initCache(), this._cache.position = zO.p.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(OO) {
          return !OO && this.isSynchronized() ? (this._currentRenderId = this.p_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.bS(this.position), this._worldMatrix || (this._worldMatrix = zO.d.Identity()), zO.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(OO) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : OO?.minZ || 0
        }
        getDepthMaxZ(OO) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : OO?.maxZ || 1e4
        }
        setShadowProjectionMatrix(OO, yO, EO) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(yO, EO, OO) : this._setDefaultShadowProjectionMatrix(OO, yO, EO), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(OO) {
          const yO = zO.k.mG[0];
          let EO = this.position;
          this.computeTransformedInformation() && (EO = this.transformedPosition), zO.p.NormalizeToRef(this.getShadowDirection(OO), yO), 1 === Math.abs(zO.p.Dot(yO, zO.p.Up())) && (yO.z = 1e-13);
          const kO = zO.k.mG[1];
          return EO.addToRef(yO, kO), zO.d.LookAtLHToRef(EO, kO, zO.p.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(OO, yO) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, OO ?? this._viewMatrix, yO ?? []), this._projectionMatrix
        }
      }, (() => {
        const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
        yO = [(0, LO.N)()], EO = [(0, LO.N)()], BO = [(0, LO.O)()], HO = [(0, LO.O)()], (0, kO.l)(OO, null, yO, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: OO => "position" in OO,
            get: OO => OO.position
          },
          metadata: zO
        }, null, hO), (0, kO.l)(OO, null, EO, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: OO => "direction" in OO,
            get: OO => OO.direction
          },
          metadata: zO
        }, null, hO), (0, kO.l)(OO, null, BO, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "shadowMinZ" in OO,
            get: OO => OO.shadowMinZ
          },
          metadata: zO
        }, null, hO), (0, kO.l)(OO, null, HO, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: OO => "shadowMaxZ" in OO,
            get: OO => OO.shadowMaxZ
          },
          metadata: zO
        }, null, hO), zO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zO
        })
      })(), OO
    })();
    var HO = EO(42494),
      QO = EO(42246);
    let hO = (() => {
        var OO;
        let yO, EO, dO, HO, QO, hO, VO, tO, gO = BO,
          wO = [],
          bO = [],
          DO = [],
          UO = [],
          RO = [],
          KO = [],
          cO = [],
          FO = [],
          fO = [],
          GO = [],
          ZO = [],
          vO = [],
          JO = [];
        return OO = class extends gO {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(OO) {
            this._shadowFrustumSize = OO, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(OO) {
            this._shadowOrthoScale = OO, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(OO) {
            this._orthoLeft = OO
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(OO) {
            this._orthoRight = OO
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(OO) {
            this._orthoTop = OO
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(OO) {
            this._orthoBottom = OO
          }
          constructor(OO, yO, EO, LO) {
            super(OO, EO, LO), this._shadowFrustumSize = ((0, kO.p)(this, wO), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, kO.p)(this, bO, !0), this.autoCalcShadowZBounds = ((0, kO.p)(this, DO), (0, kO.p)(this, UO, !1)), this._orthoLeft = ((0, kO.p)(this, RO), (0, kO.p)(this, KO, Number.MAX_VALUE)), this._orthoRight = ((0, kO.p)(this, cO), (0, kO.p)(this, FO, Number.MIN_VALUE)), this._orthoTop = ((0, kO.p)(this, fO), (0, kO.p)(this, GO, Number.MIN_VALUE)), this._orthoBottom = ((0, kO.p)(this, ZO), (0, kO.p)(this, vO, Number.MAX_VALUE)), (0, kO.p)(this, JO), this.position = yO.scale(-1), this.direction = yO
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return nO.b.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(OO, yO, EO) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(OO) : this._setDefaultAutoExtendShadowProjectionMatrix(OO, yO, EO)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(OO) {
            const yO = this.p_().activeCamera;
            zO.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : yO ? yO.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : yO ? yO.maxZ : 1e4, OO, this.p_().IU().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(OO, yO, EO) {
            const kO = this.p_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const OO = zO.p.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let kO = Number.MAX_VALUE,
                LO = -Number.MAX_VALUE;
              for (let nO = 0; nO < EO.length; nO++) {
                const dO = EO[nO];
                if (!dO) continue;
                const BO = dO.m_().boundingBox;
                for (let EO = 0; EO < BO.vectorsWorld.length; EO++) zO.p.TransformCoordinatesToRef(BO.vectorsWorld[EO], yO, OO), OO.x < this._orthoLeft && (this._orthoLeft = OO.x), OO.y < this._orthoBottom && (this._orthoBottom = OO.y), OO.x > this._orthoRight && (this._orthoRight = OO.x), OO.y > this._orthoTop && (this._orthoTop = OO.y), this.autoCalcShadowZBounds && (OO.z < kO && (kO = OO.z), OO.z > LO && (LO = OO.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = kO, this._shadowMaxZ = LO)
            }
            const LO = this._orthoRight - this._orthoLeft,
              nO = this._orthoTop - this._orthoBottom,
              dO = void 0 !== this.shadowMinZ ? this.shadowMinZ : kO?.minZ || 0,
              BO = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : kO?.maxZ || 1e4,
              HO = this.p_().IU().kS;
            zO.d.OrthoOffCenterLHToRef(this._orthoLeft - LO * this.shadowOrthoScale, this._orthoRight + LO * this.shadowOrthoScale, this._orthoBottom - nO * this.shadowOrthoScale, this._orthoTop + nO * this.shadowOrthoScale, HO ? BO : dO, HO ? dO : BO, OO, this.p_().IU().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(OO, yO) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, yO), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, yO), this)
          }
          transferToNodeMaterialEffect(OO, yO) {
            return this.computeTransformedInformation() ? (OO.setFloat3(yO, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (OO.setFloat3(yO, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(OO) {
            const yO = this._scene.IU();
            return !yO.kS && yO.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(OO) {
            const yO = this._scene.IU();
            return yO.kS && yO.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(OO, yO) {
            OO["DIRLIGHT" + yO] = !0
          }
        }, (() => {
          const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(gO[Symbol.metadata] ?? null) : void 0;
          yO = [(0, LO.O)()], EO = [(0, LO.O)()], dO = [(0, LO.O)()], HO = [(0, LO.O)()], QO = [(0, LO.O)("orthoLeft")], hO = [(0, LO.O)("orthoRight")], VO = [(0, LO.O)("orthoTop")], tO = [(0, LO.O)("orthoBottom")], (0, kO.l)(OO, null, yO, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: OO => "shadowFrustumSize" in OO,
              get: OO => OO.shadowFrustumSize
            },
            metadata: zO
          }, null, wO), (0, kO.l)(OO, null, EO, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: OO => "shadowOrthoScale" in OO,
              get: OO => OO.shadowOrthoScale
            },
            metadata: zO
          }, null, wO), (0, kO.l)(null, null, dO, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoUpdateExtends" in OO,
              get: OO => OO.autoUpdateExtends,
              set: (OO, yO) => {
                OO.autoUpdateExtends = yO
              }
            },
            metadata: zO
          }, bO, DO), (0, kO.l)(null, null, HO, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: OO => "autoCalcShadowZBounds" in OO,
              get: OO => OO.autoCalcShadowZBounds,
              set: (OO, yO) => {
                OO.autoCalcShadowZBounds = yO
              }
            },
            metadata: zO
          }, UO, RO), (0, kO.l)(null, null, QO, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoLeft" in OO,
              get: OO => OO._orthoLeft,
              set: (OO, yO) => {
                OO._orthoLeft = yO
              }
            },
            metadata: zO
          }, KO, cO), (0, kO.l)(null, null, hO, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoRight" in OO,
              get: OO => OO._orthoRight,
              set: (OO, yO) => {
                OO._orthoRight = yO
              }
            },
            metadata: zO
          }, FO, fO), (0, kO.l)(null, null, VO, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoTop" in OO,
              get: OO => OO._orthoTop,
              set: (OO, yO) => {
                OO._orthoTop = yO
              }
            },
            metadata: zO
          }, GO, ZO), (0, kO.l)(null, null, tO, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: OO => "_orthoBottom" in OO,
              get: OO => OO._orthoBottom,
              set: (OO, yO) => {
                OO._orthoBottom = yO
              }
            },
            metadata: zO
          }, vO, JO), zO && Object.defineProperty(OO, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: zO
          })
        })(), OO
      })(),
      VO = !1;
    VO || (VO = !0, HO.c.AddNodeConstructor("Light_Type_1", ((OO, yO) => () => new hO(OO, zO.p.Zero(), yO))), (0, QO.d)("BABYLON.DirectionalLight", hO))
  },
  65075: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(44404);
    class LO extends kO.g {
      constructor(OO, yO, EO, LO, zO) {
        let nO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          dO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          BO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          HO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          QO = arguments.length > 9 ? arguments[9] : void 0,
          hO = arguments.length > 10 ? arguments[10] : void 0,
          VO = arguments.length > 11 ? arguments[11] : void 0,
          tO = arguments.length > 12 ? arguments[12] : void 0;
        super(null, zO, !nO, dO, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, QO), this.format = LO, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== HO || (BO = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== HO || (BO = 1), this._texture = this._engine.createRawTexture(OO, yO, EO, LO, nO, dO, BO, null, HO, QO ?? 0, hO ?? !1, tO), this.wrapU = kO.g.CLAMP_ADDRESSMODE, this.wrapV = kO.g.CLAMP_ADDRESSMODE, this._waitingForData = !!VO && !OO)
      }
      update(OO) {
        this.updateMipLevel(OO, 0)
      }
      updateMipLevel(OO, yO) {
        this._getEngine().updateRawTexture(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, yO), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const OO = new LO(null, this.getSize().width, this.getSize().height, this.format, this.p_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return OO._texture = this._texture, this._texture.incrementReferences(), OO
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 1, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 2, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 0, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 4, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 5, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(OO, yO, EO, kO) {
        return new LO(OO, yO, EO, 5, kO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(OO, yO, EO, zO) {
        let nO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          BO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kO.g.TRILINEAR_SAMPLINGMODE;
        return new LO(OO, yO, EO, 6, zO, nO, dO, BO, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(OO, yO, EO, zO) {
        let nO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          BO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kO.g.TRILINEAR_SAMPLINGMODE;
        return new LO(OO, yO, EO, 6, zO, nO, dO, BO, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  65107: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO.b
    });
    var kO = EO(42692);
    (0, kO.f)()
  },
  65055: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO.c
    });
    var kO = EO(42696);
    (0, kO.d)()
  },
  65066: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => zO,
      h: () => nO,
      l: () => dO
    });
    var kO = EO(42297);
    class LO {
      constructor(OO, yO, EO) {
        this.gradient = OO, this.color1 = yO, this.color2 = EO
      }
      getColorToRef(OO) {
        this.color2 ? kO.e.LerpToRef(this.color1, this.color2, Math.random(), OO) : OO.bS(this.color1)
      }
    }
    class zO {
      constructor(OO, yO) {
        this.gradient = OO, this.color = yO
      }
    }
    class nO {
      constructor(OO, yO, EO) {
        this.gradient = OO, this.factor1 = yO, this.factor2 = EO
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class dO {
      static GetCurrentGradient(OO, yO, EO) {
        if (yO[0].gradient > OO) return void EO(yO[0], yO[0], 1);
        for (let LO = 0; LO < yO.length - 1; LO++) {
          const kO = yO[LO],
            zO = yO[LO + 1];
          if (OO >= kO.gradient && OO <= zO.gradient) {
            return void EO(kO, zO, (OO - kO.gradient) / (zO.gradient - kO.gradient))
          }
        }
        const kO = yO.length - 1;
        EO(yO[kO], yO[kO], 1)
      }
    }
  },
  65083: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(42213),
      LO = EO(42229),
      zO = EO(42367);
    class nO {
      constructor() {
        this.direction1 = new kO.p(0, 1, 0), this.direction2 = new kO.p(0, 1, 0), this.minEmitBox = new kO.p(-.5, -.5, -.5), this.maxEmitBox = new kO.p(.5, .5, .5)
      }
      startDirectionFunction(OO, yO, EO, zO) {
        const nO = (0, LO.n)(this.direction1.x, this.direction2.x),
          dO = (0, LO.n)(this.direction1.y, this.direction2.y),
          BO = (0, LO.n)(this.direction1.z, this.direction2.z);
        if (zO) return yO.x = nO, yO.y = dO, void(yO.z = BO);
        kO.p.TransformNormalFromFloatsToRef(nO, dO, BO, OO, yO)
      }
      startPositionFunction(OO, yO, EO, zO) {
        const nO = (0, LO.n)(this.minEmitBox.x, this.maxEmitBox.x),
          dO = (0, LO.n)(this.minEmitBox.y, this.maxEmitBox.y),
          BO = (0, LO.n)(this.minEmitBox.z, this.maxEmitBox.z);
        if (zO) return yO.x = nO, yO.y = dO, void(yO.z = BO);
        kO.p.TransformCoordinatesFromFloatsToRef(nO, dO, BO, OO, yO)
      }
      clone() {
        const OO = new nO;
        return zO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2), OO.setVector3("minEmitBox", this.minEmitBox), OO.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3), OO.addUniform("minEmitBox", 3), OO.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO.minEmitBox = this.minEmitBox.lEO(), OO.maxEmitBox = this.maxEmitBox.lEO(), OO
      }
      parse(OO) {
        kO.p.FromArrayToRef(OO.direction1, 0, this.direction1), kO.p.FromArrayToRef(OO.direction2, 0, this.direction2), kO.p.FromArrayToRef(OO.minEmitBox, 0, this.minEmitBox), kO.p.FromArrayToRef(OO.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  65063: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => Py
    });
    var kO = EO(65066),
      LO = EO(42057),
      zO = EO(42213),
      nO = EO(42406),
      dO = EO(65075),
      BO = EO(42064),
      HO = EO(42536),
      QO = EO(42297),
      hO = EO(65083),
      VO = EO(42367),
      tO = EO(42229);
    class gO {
      constructor() {
        this.direction1 = new zO.p(0, 1, 0), this.direction2 = new zO.p(0, 1, 0)
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(this.direction1.x, this.direction2.x),
          nO = (0, tO.n)(this.direction1.y, this.direction2.y),
          dO = (0, tO.n)(this.direction1.z, this.direction2.z);
        kO ? yO.xEO(LO, nO, dO) : zO.p.TransformNormalFromFloatsToRef(LO, nO, dO, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        kO ? yO.xEO(0, 0, 0) : zO.p.TransformCoordinatesFromFloatsToRef(0, 0, 0, OO, yO)
      }
      clone() {
        const OO = new gO;
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO
      }
      parse(OO) {
        zO.p.FromArrayToRef(OO.direction1, 0, this.direction1), zO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class wO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = OO, this.radiusRange = yO, this.directionRandomizer = EO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = EO.position.subtract(OO.getTranslation()).normalize(),
          nO = (0, tO.n)(0, this.directionRandomizer),
          dO = (0, tO.n)(0, this.directionRandomizer),
          BO = (0, tO.n)(0, this.directionRandomizer);
        LO.x += nO, LO.y += dO, LO.z += BO, LO.normalize(), kO ? yO.bS(LO) : zO.p.TransformNormalFromFloatsToRef(LO.x, LO.y, LO.z, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        const LO = this.radius - (0, tO.n)(0, this.radius * this.radiusRange),
          nO = (0, tO.n)(0, 1),
          dO = (0, tO.n)(0, 2 * Math.PI),
          BO = Math.acos(2 * nO - 1),
          HO = LO * Math.cos(dO) * Math.sin(BO),
          QO = LO * Math.cos(BO),
          hO = LO * Math.sin(dO) * Math.sin(BO);
        kO ? yO.xEO(HO, Math.abs(QO), hO) : zO.p.TransformCoordinatesFromFloatsToRef(HO, Math.abs(QO), hO, OO, yO)
      }
      clone() {
        const OO = new wO(this.radius, this.directionRandomizer);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class bO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = OO, this.radiusRange = yO, this.directionRandomizer = EO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = EO.position.subtract(OO.getTranslation()).normalize(),
          nO = (0, tO.n)(0, this.directionRandomizer),
          dO = (0, tO.n)(0, this.directionRandomizer),
          BO = (0, tO.n)(0, this.directionRandomizer);
        LO.x += nO, LO.y += dO, LO.z += BO, LO.normalize(), kO ? yO.bS(LO) : zO.p.TransformNormalFromFloatsToRef(LO.x, LO.y, LO.z, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        const LO = this.radius - (0, tO.n)(0, this.radius * this.radiusRange),
          nO = (0, tO.n)(0, 1),
          dO = (0, tO.n)(0, 2 * Math.PI),
          BO = Math.acos(2 * nO - 1),
          HO = LO * Math.cos(dO) * Math.sin(BO),
          QO = LO * Math.cos(BO),
          hO = LO * Math.sin(dO) * Math.sin(BO);
        kO ? yO.xEO(HO, QO, hO) : zO.p.TransformCoordinatesFromFloatsToRef(HO, QO, hO, OO, yO)
      }
      clone() {
        const OO = new bO(this.radius, this.directionRandomizer);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class DO extends bO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zO.p(0, 1, 0),
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0);
        super(OO), this.direction1 = yO, this.direction2 = EO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(this.direction1.x, this.direction2.x),
          nO = (0, tO.n)(this.direction1.y, this.direction2.y),
          dO = (0, tO.n)(this.direction1.z, this.direction2.z);
        kO ? yO.xEO(LO, nO, dO) : zO.p.TransformNormalFromFloatsToRef(LO, nO, dO, OO, yO)
      }
      clone() {
        const OO = new DO(this.radius, this.direction1, this.direction2);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("radiusRange", this.radiusRange), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("radiusRange", 1), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO
      }
      parse(OO) {
        super.parse(OO), zO.p.FromArrayToRef(OO.direction1, 0, this.direction1), zO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class UO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = OO, this.height = yO, this.radiusRange = EO, this.directionRandomizer = kO, this._tempVector = zO.p.Zero()
      }
      startDirectionFunction(OO, yO, EO, kO, LO) {
        EO.position.subtractToRef(OO.getTranslation(), this._tempVector), this._tempVector.normalize(), zO.p.TransformNormalToRef(this._tempVector, LO, this._tempVector);
        const nO = (0, tO.n)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let dO = Math.atan2(this._tempVector.x, this._tempVector.z);
        dO += (0, tO.n)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = nO, this._tempVector.x = Math.sin(dO), this._tempVector.z = Math.cos(dO), this._tempVector.normalize(), kO ? yO.bS(this._tempVector) : zO.p.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(-this.height / 2, this.height / 2),
          nO = (0, tO.n)(0, 2 * Math.PI),
          dO = (0, tO.n)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          BO = Math.sqrt(dO) * this.radius,
          HO = BO * Math.cos(nO),
          QO = BO * Math.sin(nO);
        kO ? yO.xEO(HO, LO, QO) : zO.p.TransformCoordinatesFromFloatsToRef(HO, LO, QO, OO, yO)
      }
      clone() {
        const OO = new UO(this.radius, this.directionRandomizer);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("height", this.height), OO.setFloat("radiusRange", this.radiusRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("height", 1), OO.addUniform("radiusRange", 1), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this.radius, OO.height = this.height, OO.radiusRange = this.radiusRange, OO.directionRandomizer = this.directionRandomizer, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.height = OO.height, this.radiusRange = OO.radiusRange, this.directionRandomizer = OO.directionRandomizer
      }
    }
    class RO extends UO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0),
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zO.p(0, 1, 0);
        super(OO, yO, EO), this.direction1 = kO, this.direction2 = LO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(this.direction1.x, this.direction2.x),
          nO = (0, tO.n)(this.direction1.y, this.direction2.y),
          dO = (0, tO.n)(this.direction1.z, this.direction2.z);
        kO ? yO.xEO(LO, nO, dO) : zO.p.TransformNormalFromFloatsToRef(LO, nO, dO, OO, yO)
      }
      clone() {
        const OO = new RO(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat("radius", this.radius), OO.setFloat("height", this.height), OO.setFloat("radiusRange", this.radiusRange), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 1), OO.addUniform("height", 1), OO.addUniform("radiusRange", 1), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO
      }
      parse(OO) {
        super.parse(OO), zO.p.FromArrayToRef(OO.direction1, 0, this.direction1), zO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class KO {
      get radius() {
        return this._radius
      }
      set radius(OO) {
        this._radius = OO, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(OO) {
        this._angle = OO, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = EO, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = yO, this.radius = OO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = EO.position.subtract(OO.getTranslation()).normalize(),
          nO = (0, tO.n)(0, this.directionRandomizer),
          dO = (0, tO.n)(0, this.directionRandomizer),
          BO = (0, tO.n)(0, this.directionRandomizer);
        LO.x += nO, LO.y += dO, LO.z += BO, LO.normalize(), kO ? yO.bS(LO) : zO.p.TransformNormalFromFloatsToRef(LO.x, LO.y, LO.z, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(0, 2 * Math.PI);
        let nO;
        this.emitFromSpawnPointOnly ? nO = 1e-4 : (nO = (0, tO.n)(0, this.heightRange), nO = 1 - nO * nO);
        let dO = this._radius - (0, tO.n)(0, this._radius * this.radiusRange);
        dO *= nO;
        const BO = dO * Math.sin(LO),
          HO = dO * Math.cos(LO),
          QO = nO * this._height;
        if (kO) return yO.x = BO, yO.y = QO, void(yO.z = HO);
        zO.p.TransformCoordinatesFromFloatsToRef(BO, QO, HO, OO, yO)
      }
      clone() {
        const OO = new KO(this._radius, this._angle, this.directionRandomizer);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setFloat2("radius", this._radius, this.radiusRange), OO.setFloat("coneAngle", this._angle), OO.setFloat2("height", this._height, this.heightRange), OO.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(OO) {
        OO.addUniform("radius", 2), OO.addUniform("coneAngle", 1), OO.addUniform("height", 2), OO.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let OO = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (OO += "\n#define CONEEMITTERSPAWNPOINT"), OO
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.radius = this._radius, OO.angle = this._angle, OO.directionRandomizer = this.directionRandomizer, OO.radiusRange = this.radiusRange, OO.heightRange = this.heightRange, OO.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, OO
      }
      parse(OO) {
        this.radius = OO.radius, this.angle = OO.angle, this.directionRandomizer = OO.directionRandomizer, this.radiusRange = void 0 !== OO.radiusRange ? OO.radiusRange : 1, this.heightRange = void 0 !== OO.heightRange ? OO.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== OO.emitFromSpawnPointOnly && OO.emitFromSpawnPointOnly
      }
    }
    class cO extends KO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0),
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0);
        super(OO, yO), this.direction1 = EO, this.direction2 = kO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = (0, tO.n)(this.direction1.x, this.direction2.x),
          nO = (0, tO.n)(this.direction1.y, this.direction2.y),
          dO = (0, tO.n)(this.direction1.z, this.direction2.z);
        kO ? yO.xEO(LO, nO, dO) : zO.p.TransformNormalFromFloatsToRef(LO, nO, dO, OO, yO)
      }
      clone() {
        const OO = new cO(this.radius, this.angle, this.direction1, this.direction2);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        super.applyToShader(OO), OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        super.buildUniformLayout(OO), OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const OO = super.serialize();
        return OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO
      }
      parse(OO) {
        super.parse(OO), zO.p.FromArrayToRef(OO.direction1, 0, this.direction1), zO.p.FromArrayToRef(OO.direction2, 0, this.direction2)
      }
    }
    class FO {
      get mesh() {
        return this._mesh
      }
      set mesh(OO) {
        this._mesh !== OO && (this._mesh = OO, OO ? (this._indices = OO.hLO(), this._positions = OO.getVerticesData(nO.h.PositionKind), this._normals = OO.getVerticesData(nO.h.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = zO.p.Zero(), this._mesh = null, this.direction1 = new zO.p(0, 1, 0), this.direction2 = new zO.p(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = OO
      }
      startDirectionFunction(OO, yO, EO, kO) {
        if (this.useMeshNormalsForDirection && this._normals) return void zO.p.TransformNormalToRef(this._storedNormal, OO, yO);
        const LO = (0, tO.n)(this.direction1.x, this.direction2.x),
          nO = (0, tO.n)(this.direction1.y, this.direction2.y),
          dO = (0, tO.n)(this.direction1.z, this.direction2.z);
        kO ? yO.xEO(LO, nO, dO) : zO.p.TransformNormalFromFloatsToRef(LO, nO, dO, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        if (!this._indices || !this._positions) return;
        const LO = 3 * (Math.random() * (this._indices.length / 3) | 0),
          nO = Math.random(),
          dO = Math.random() * (1 - nO),
          BO = 1 - nO - dO,
          HO = this._indices[LO],
          QO = this._indices[LO + 1],
          hO = this._indices[LO + 2],
          VO = zO.k.mG[0],
          tO = zO.k.mG[1],
          gO = zO.k.mG[2],
          wO = zO.k.mG[3];
        zO.p.FromArrayToRef(this._positions, 3 * HO, VO), zO.p.FromArrayToRef(this._positions, 3 * QO, tO), zO.p.FromArrayToRef(this._positions, 3 * hO, gO), wO.x = nO * VO.x + dO * tO.x + BO * gO.x, wO.y = nO * VO.y + dO * tO.y + BO * gO.y, wO.z = nO * VO.z + dO * tO.z + BO * gO.z, kO ? yO.xEO(wO.x, wO.y, wO.z) : zO.p.TransformCoordinatesFromFloatsToRef(wO.x, wO.y, wO.z, OO, yO), this.useMeshNormalsForDirection && this._normals && (zO.p.FromArrayToRef(this._normals, 3 * HO, VO), zO.p.FromArrayToRef(this._normals, 3 * QO, tO), zO.p.FromArrayToRef(this._normals, 3 * hO, gO), this._storedNormal.x = nO * VO.x + dO * tO.x + BO * gO.x, this._storedNormal.y = nO * VO.y + dO * tO.y + BO * gO.y, this._storedNormal.z = nO * VO.z + dO * tO.z + BO * gO.z)
      }
      clone() {
        const OO = new FO(this.mesh);
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {
        OO.setVector3("direction1", this.direction1), OO.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(OO) {
        OO.addUniform("direction1", 3), OO.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.direction1 = this.direction1.lEO(), OO.direction2 = this.direction2.lEO(), OO.meshId = this.mesh?.id, OO.useMeshNormalsForDirection = this.useMeshNormalsForDirection, OO
      }
      parse(OO, yO) {
        zO.p.FromArrayToRef(OO.direction1, 0, this.direction1), zO.p.FromArrayToRef(OO.direction2, 0, this.direction2), OO.meshId && yO && (this.mesh = yO.getLastMeshById(OO.meshId)), this.useMeshNormalsForDirection = OO.useMeshNormalsForDirection
      }
    }
    class fO {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(OO) {
        this._targetStopDuration !== OO && (this._targetStopDuration = OO)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(OO) {
        this._noiseTexture !== OO && (this._noiseTexture = OO, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(OO) {
        this._attractors.push(OO)
      }
      removeAttractor(OO) {
        const yO = this._attractors.indexOf(OO); - 1 !== yO && this._attractors.splice(yO, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(OO) {
        this._animationSheetEnabled !== OO && (this._animationSheetEnabled = OO)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(OO) {
        this._isAnimationSheetEnabled != OO && (this._isAnimationSheetEnabled = OO, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(OO) {
        this._useLogarithmicDepth = OO && this.p_().IU().getCaps().fragmentDepthSupported
      }
      p_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(OO) {
        switch (OO) {
          case fO.BLENDMODE_MULTIPLYADD:
            return;
          case fO.BLENDMODE_ADD:
            OO = 1;
            break;
          case fO.BLENDMODE_ONEONE:
            OO = 6;
            break;
          case fO.BLENDMODE_STANDARD:
            OO = 2;
            break;
          case fO.BLENDMODE_MULTIPLY:
            OO = 4;
            break;
          case fO.BLENDMODE_SUBTRACT:
            OO = 3
        }
        this._engine.setAlphaMode(OO)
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
      addEmitRateGradient(OO, yO, EO) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, OO, yO, EO), this
      }
      removeEmitRateGradient(OO) {
        return this._removeFactorGradient(this._emitRateGradients, OO), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : zO.p.Zero()
      }
      set direction1(OO) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = OO)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : zO.p.Zero()
      }
      set direction2(OO) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = OO)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : zO.p.Zero()
      }
      set minEmitBox(OO) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = OO)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : zO.p.Zero()
      }
      set maxEmitBox(OO) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = OO)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(OO) {
        this._billboardMode !== OO && (this._billboardMode = OO, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(OO) {
        this._isBillboardBased !== OO && (this._isBillboardBased = OO, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(OO) {
        this._attachImageProcessingConfiguration(OO)
      }
      _attachImageProcessingConfiguration(OO) {
        OO !== this._imageProcessingConfiguration && (!OO && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = OO)
      }
      _reset() {}
      _addFactorGradient(OO, yO, EO, LO) {
        const zO = new kO.h(yO, EO, LO);
        OO.push(zO), OO.sort(((OO, yO) => OO.gradient < yO.gradient ? -1 : OO.gradient > yO.gradient ? 1 : 0))
      }
      _removeFactorGradient(OO, yO) {
        if (!OO) return;
        let EO = 0;
        for (const kO of OO) {
          if (kO.gradient === yO) {
            OO.splice(EO, 1);
            break
          }
          EO++
        }
      }
      _removeGradientAndTexture(OO, yO, EO) {
        if (!yO) return this;
        let kO = 0;
        for (const LO of yO) {
          if (LO.gradient === OO) {
            yO.splice(kO, 1);
            break
          }
          kO++
        }
        return EO && EO.dispose(), this
      }
      constructor(OO) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = zO.p.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new zO.p(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = fO.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new zO.o(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new zO.p(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = zO.p.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new QO.e(1, 1, 1, 1), this.color2 = new QO.e(1, 1, 1, 1), this.colorDead = new QO.e(0, 0, 0, 1), this.textureMask = new QO.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new HO.e, this.id = OO, this.name = OO
      }
      createPointEmitter(OO, yO) {
        const EO = function(OO, yO) {
          const EO = new gO;
          return EO.direction1 = OO, EO.direction2 = yO, EO
        }(OO, yO);
        return this.particleEmitterType = EO, EO
      }
      createHemisphericEmitter() {
        const OO = function() {
          return new wO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = OO, OO
      }
      createSphereEmitter() {
        const OO = function() {
          return new bO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = OO, OO
      }
      createDirectedSphereEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zO.p(0, 1, 0),
            EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0);
          return new DO(OO, yO, EO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new zO.p(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createCylinderEmitter() {
        const OO = function() {
          return new UO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = OO, OO
      }
      createDirectedCylinderEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0),
            LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zO.p(0, 1, 0);
          return new RO(OO, yO, EO, kO, LO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new zO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createConeEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new KO(OO, yO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = OO, OO
      }
      createDirectedConeEmitter() {
        const OO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0),
            kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0);
          return new cO(OO, yO, EO, kO)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zO.p(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new zO.p(0, 1, 0));
        return this.particleEmitterType = OO, OO
      }
      createBoxEmitter(OO, yO, EO, kO) {
        const LO = new hO.e;
        return this.particleEmitterType = LO, this.direction1 = OO, this.direction2 = yO, this.minEmitBox = EO, this.maxEmitBox = kO, LO
      }
      createMeshEmitter() {
        const OO = function() {
          return new FO(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = OO, OO
      }
    }
    fO.BLENDMODE_ONEONE = 0, fO.BLENDMODE_STANDARD = 1, fO.BLENDMODE_ADD = 2, fO.BLENDMODE_MULTIPLY = 3, fO.BLENDMODE_MULTIPLYADD = 4, fO.BLENDMODE_SUBTRACT = -1;
    class GO {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new QO.e(0, 0, 0, 0), this.currentColor2 = new QO.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = zO.p.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class ZO {
      constructor(OO) {
        this.particleSystem = OO, this.position = zO.p.Zero(), this.direction = zO.p.Zero(), this.color = new QO.e(0, 0, 0, 0), this.colorStep = new QO.e(0, 0, 0, 0), this.initialColor = new QO.e(0, 0, 0, 0), this.colorDead = new QO.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new zO.o(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new GO, this.id = ZO._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let OO = this.age,
          yO = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === yO ? (yO = 1, OO = this._properties.randomCellOffset) : OO += this._properties.randomCellOffset);
        const EO = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let kO;
        kO = this._properties.initialSpriteCellLoop ? (0, tO.b)(OO * yO % this.lifeTime / this.lifeTime) : (0, tO.b)(OO * yO / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + kO * EO | 0
      }
      _inheritParticleInfoToSubEmitter(OO) {
        if (OO.particleSystem.emitter.position) {
          const yO = OO.particleSystem.emitter;
          if (yO.position.bS(this.position), OO.inheritDirection) {
            const OO = zO.k.mG[0];
            this.direction.normalizeToRef(OO), yO.setDirection(OO, 0, Math.PI / 2)
          }
        } else {
          OO.particleSystem.emitter.bS(this.position)
        }
        this.direction.scaleToRef(OO.inheritedVelocityAmount / 2, zO.k.mG[0]), OO.particleSystem._inheritedVelocityOffset.bS(zO.k.mG[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const OO of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(OO)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = ZO._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(OO) {
        OO.position.bS(this.position), this._properties.initialDirection ? OO._properties.initialDirection ? OO._properties.initialDirection.bS(this._properties.initialDirection) : OO._properties.initialDirection = this._properties.initialDirection.clone() : OO._properties.initialDirection = null, OO.direction.bS(this.direction), this._properties.localPosition && (OO._properties.localPosition ? OO._properties.localPosition.bS(this._properties.localPosition) : OO._properties.localPosition = this._properties.localPosition.clone()), OO.color.bS(this.color), OO.colorStep.bS(this.colorStep), OO.initialColor.bS(this.initialColor), OO.colorDead.bS(this.colorDead), OO.lifeTime = this.lifeTime, OO.age = this.age, OO._properties.randomCellOffset = this._properties.randomCellOffset, OO.size = this.size, OO.scale.bS(this.scale), OO.angle = this.angle, OO.angularSpeed = this.angularSpeed, OO.particleSystem = this.particleSystem, OO.cellIndex = this.cellIndex, OO.id = this.id, OO._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (OO._properties.currentColorGradient = this._properties.currentColorGradient, OO._properties.currentColor1.bS(this._properties.currentColor1), OO._properties.currentColor2.bS(this._properties.currentColor2)), this._properties.currentSizeGradient && (OO._properties.currentSizeGradient = this._properties.currentSizeGradient, OO._properties.currentSize1 = this._properties.currentSize1, OO._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (OO._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, OO._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, OO._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (OO._properties.currentVelocityGradient = this._properties.currentVelocityGradient, OO._properties.currentVelocity1 = this._properties.currentVelocity1, OO._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (OO._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, OO._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, OO._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (OO._properties.currentDragGradient = this._properties.currentDragGradient, OO._properties.currentDrag1 = this._properties.currentDrag1, OO._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (OO._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, OO._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, OO._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (OO.remapData && this.remapData ? OO.remapData.bS(this.remapData) : OO.remapData = new zO.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2 ? (OO._properties.randomNoiseCoordinates1.bS(this._properties.randomNoiseCoordinates1), OO._properties.randomNoiseCoordinates2.bS(this._properties.randomNoiseCoordinates2)) : (OO._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), OO._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), OO.metadata = this.metadata
      }
    }
    ZO._Count = 0;
    var vO = EO(43500);
    class JO {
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
      constructor(OO, yO, EO, kO) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = yO, this.Nh = OO, this._scene = EO, this._host = kO, this._activeTargets = [], yO._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            az: this._getCorrectLoopMode()
          }, this._animation.dataType === vO.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = zO.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const OO = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, OO)
        }
        if (this.Nh instanceof Array) {
          let OO = 0;
          for (const yO of this.Nh) this._preparePath(yO, OO), this._getOriginalValues(OO), OO++;
          this._targetIsArray = !0
        } else this._preparePath(this.Nh), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const LO = yO.getEvents();
        if (LO && LO.length > 0)
          for (const zO of LO) this._events.push(zO._clone());
        this._enableBlending = OO && OO.animationPropertiesOverride ? OO.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const EO = this._animation.targetPropertyPath;
        if (EO.length > 1) {
          let kO = OO;
          for (let OO = 0; OO < EO.length - 1; OO++) {
            const yO = EO[OO];
            if (kO = kO[yO], void 0 === kO) throw new Error(`Invalid property (${yO}) in property path (${EO.join(".")})`)
          }
          this._targetPath = EO[EO.length - 1], this._activeTargets[yO] = kO
        } else this._targetPath = EO[0], this._activeTargets[yO] = OO;
        if (void 0 === this._activeTargets[yO][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${EO.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Nh instanceof Array) {
            let OO = 0;
            for (const yO of this.Nh) void 0 !== this._originalValue[OO] && this._setValue(yO, this._activeTargets[OO], this._originalValue[OO], -1, OO), OO++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Nh, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let OO = 0; OO < this._events.length; OO++) this._events[OO].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const OO = this._animation.runtimeAnimations.indexOf(this);
        OO > -1 && this._animation.runtimeAnimations.splice(OO, 1)
      }
      setValue(OO, yO) {
        if (this._targetIsArray)
          for (let EO = 0; EO < this.Nh.length; EO++) {
            const kO = this.Nh[EO];
            this._setValue(kO, this._activeTargets[EO], OO, yO, EO)
          } else this._setValue(this.Nh, this._directTarget, OO, yO, 0)
      }
      _getOriginalValues() {
        let OO, yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const EO = this._activeTargets[yO];
        if (vO.e.InheritOriginalValueFromActiveAnimations) {
          const OO = this._scene._activeAnimatables;
          for (let kO = 0; kO < OO.length; kO++) {
            const LO = OO[kO]._runtimeAnimations;
            for (let OO = 0; OO < LO.length; OO++) {
              const kO = LO[OO];
              if (kO !== this && kO._targetPath === this._targetPath)
                for (let OO = 0; OO < kO._activeTargets.length; OO++)
                  if (kO._activeTargets[OO] === EO && void 0 !== kO._originalValue[OO]) return void(kO._originalValue[OO] && kO._originalValue[OO].clone ? this._originalValue[yO] = kO._originalValue[OO].clone() : this._originalValue[yO] = kO._originalValue[OO])
            }
          }
        }
        OO = EO.getLocalMatrix && "_matrix" === this._targetPath ? EO.getLocalMatrix() : EO[this._targetPath], OO && OO.clone ? this._originalValue[yO] = OO.clone() : this._originalValue[yO] = OO
      }
      _registerTargetForLateAnimationBinding(OO, yO) {
        const EO = OO.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(EO), EO._lateAnimationHolders || (EO._lateAnimationHolders = {}), EO._lateAnimationHolders[OO.targetPath] || (EO._lateAnimationHolders[OO.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: yO
        }), OO.isAdditive ? (EO._lateAnimationHolders[OO.targetPath].additiveAnimations.push(OO), EO._lateAnimationHolders[OO.targetPath].totalAdditiveWeight += OO.weight) : (EO._lateAnimationHolders[OO.targetPath].animations.push(OO), EO._lateAnimationHolders[OO.targetPath].totalWeight += OO.weight)
      }
      _setValue(OO, yO, EO, kO, LO) {
        const nO = this._scene._animationWrites,
          dO = this._scene._animationWriteCount++;
        let BO = nO[dO];
        if (BO || (BO = nO[dO] = {
            runtimeAnimation: this,
            target: OO,
            weight: kO,
            additive: !1,
            blendingFactor: 1,
            AV: !1
          }), BO.runtimeAnimation = this, BO.target = OO, BO.weight = kO, BO.additive = this.isAdditive, BO.AV = !1, this._currentActiveTarget = yO, this._weight = kO, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const OO = yO[this._targetPath];
            OO.clone ? this._originalBlendValue = OO.clone() : this._originalBlendValue = OO
          }
          this._originalBlendValue.m ? vO.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? zO.d.DecomposeLerpToRef(this._originalBlendValue, EO, this._blendingFactor, this._currentValue) : this._currentValue = zO.d.DecomposeLerp(this._originalBlendValue, EO, this._blendingFactor) : this._currentValue ? zO.d.LerpToRef(this._originalBlendValue, EO, this._blendingFactor, this._currentValue) : this._currentValue = zO.d.Lerp(this._originalBlendValue, EO, this._blendingFactor) : this._currentValue = vO.e._UniversalLerp(this._originalBlendValue, EO, this._blendingFactor);
          const kO = OO && OO.animationPropertiesOverride ? OO.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          BO.blendingFactor = this._blendingFactor, this._blendingFactor += kO
        } else BO.blendingFactor = 1, this._currentValue ? this._currentValue.bS ? this._currentValue.bS(EO) : this._currentValue = EO : this._currentValue = EO?.clone ? EO.clone() : EO; - 1 !== kO ? this._registerTargetForLateAnimationBinding(this, this._originalValue[LO]) : this._animationState.az === vO.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[LO], yO[this._targetPath]) : yO[this._targetPath] = this._originalValue[LO] + this._currentValue : yO[this._targetPath] = this._currentValue, OO.nLO && OO.nLO(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Nh && this.Nh.animationPropertiesOverride) {
          return "MorphTarget" === this.Nh.getClassName?.() && null == this.Nh._animationPropertiesOverride ? this._animation.az : this.Nh.animationPropertiesOverride.az
        }
        return this._animation.az
      }
      goToFrame(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const EO = this._animation.getKeys();
        OO < EO[0].frame ? OO = EO[0].frame : OO > EO[EO.length - 1].frame && (OO = EO[EO.length - 1].frame);
        const kO = this._events;
        if (kO.length)
          for (let zO = 0; zO < kO.length; zO++) kO[zO].onlyOnce || (kO[zO].isDone = kO[zO].frame < OO);
        this._currentFrame = OO;
        const LO = this._animation._interpolate(OO, this._animationState);
        this.setValue(LO, yO)
      }
      _prepareForSpeedRatioChange(OO) {
        const yO = this._previousElapsedTime * (this._animation.framePerSecond * OO) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - yO
      }
      animate(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const nO = this._animation,
          dO = nO.targetPropertyPath;
        if (!dO || dO.length < 1) return this._stopped = !0, !1;
        let BO, HO = !0;
        const QO = this._events;
        let hO;
        if (this._coreRuntimeAnimation) hO = EO - yO, BO = this._coreRuntimeAnimation.currentFrame, this._currentFrame = BO, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let zO;
          (yO < this._minFrame || yO > this._maxFrame) && (yO = this._minFrame), (EO < this._minFrame || EO > this._maxFrame) && (EO = this._maxFrame), hO = EO - yO;
          let dO = OO * (nO.framePerSecond * LO) / 1e3 + this._absoluteFrameOffset,
            VO = 0,
            tO = !1;
          const gO = kO && this._animationState.az === vO.e.ANIMATIONLOOPMODE_YOYO;
          if (gO) {
            const OO = (dO - yO) / hO,
              EO = Math.sin(OO * Math.PI);
            dO = Math.abs(EO) * hO + yO;
            const kO = EO >= 0 ? 1 : -1;
            this._yoyoDirection !== kO && (tO = !0), this._yoyoDirection = kO
          }
          if (this._previousElapsedTime = OO, this._previousAbsoluteFrame = dO, !kO && EO >= yO && (dO >= hO && LO > 0 || dO <= 0 && LO < 0)) HO = !1, VO = nO.evaluate(EO);
          else if (!kO && yO >= EO && (dO <= hO && LO < 0 || dO >= 0 && LO > 0)) HO = !1, VO = nO.evaluate(yO);
          else if (this._animationState.az !== vO.e.ANIMATIONLOOPMODE_CYCLE) {
            const OO = EO.toString() + yO.toString();
            if (!this._offsetsCache[OO]) {
              this._animationState.repeatCount = 0, this._animationState.az = vO.e.ANIMATIONLOOPMODE_CYCLE;
              const kO = nO._interpolate(yO, this._animationState),
                LO = nO._interpolate(EO, this._animationState);
              switch (this._animationState.az = this._getCorrectLoopMode(), nO.dataType) {
                case vO.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[OO] = LO - kO;
                  break;
                case vO.e.ANIMATIONTYPE_QUATERNION:
                case vO.e.ANIMATIONTYPE_VECTOR3:
                case vO.e.ANIMATIONTYPE_VECTOR2:
                case vO.e.ANIMATIONTYPE_SIZE:
                case vO.e.ANIMATIONTYPE_COLOR3:
                case vO.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[OO] = LO.subtract(kO)
              }
              this._highLimitsCache[OO] = LO
            }
            VO = this._highLimitsCache[OO], zO = this._offsetsCache[OO]
          }
          if (void 0 === zO) switch (nO.dataType) {
            case vO.e.ANIMATIONTYPE_FLOAT:
              zO = 0;
              break;
            case vO.e.ANIMATIONTYPE_QUATERNION:
              zO = vO.n;
              break;
            case vO.e.ANIMATIONTYPE_VECTOR3:
              zO = vO.r;
              break;
            case vO.e.ANIMATIONTYPE_VECTOR2:
              zO = vO.q;
              break;
            case vO.e.ANIMATIONTYPE_SIZE:
              zO = vO.p;
              break;
            case vO.e.ANIMATIONTYPE_COLOR3:
              zO = vO.i;
              break;
            case vO.e.ANIMATIONTYPE_COLOR4:
              zO = vO.m
          }
          const wO = this._host ? this._host.syncRoot : null;
          let bO, DO = this._playbackFrames,
            UO = !1;
          if (wO) {
            const OO = wO.toFrame - wO.fromFrame,
              EO = wO.masterFrame,
              kO = (EO - wO.fromFrame) / OO;
            BO = yO + hO * kO;
            const LO = wO.getAnimations()[0];
            if (LO && 0 !== OO) {
              const OO = hO * kO,
                yO = LO._playbackTo - LO._playbackFrom;
              if (0 !== yO && LO._playbackFrom <= wO.fromFrame && LO._playbackTo >= wO.toFrame) {
                DO = hO * Math.round((LO._playbackFrames - (LO._currentFrame - LO._playbackFrom)) / yO) + OO
              } else UO = (EO - this._playbackSyncMasterFrame) * (LO._playbackFrames - this._playbackSyncMasterPlayed) < 0, DO = OO;
              UO = UO || LO._playbackJumped, this._playbackSyncMasterPlayed = LO._playbackFrames, this._playbackSyncMasterFrame = EO
            }
          } else BO = dO > 0 && yO > EO || dO < 0 && yO < EO ? HO && 0 !== hO ? EO + dO % hO : yO : HO && 0 !== hO ? yO + dO % hO : EO;
          if (!gO && (LO > 0 && this.currentFrame > BO || LO < 0 && this.currentFrame < BO) || gO && tO) {
            this._onLoop();
            for (let OO = 0; OO < QO.length; OO++) QO[OO].onlyOnce || (QO[OO].isDone = !1);
            this._animationState.key = LO > 0 ? 0 : nO.getKeys().length - 1
          }
          if (this._currentFrame = BO, this._animationState.repeatCount = 0 === hO ? 0 : dO / hO | 0, this._animationState.highLimitValue = VO, this._animationState.offsetValue = zO, this._playbackFrom = yO, this._playbackTo = EO, this._playbackJumped = UO, this._playbackSyncRoot = wO, wO) bO = DO;
          else if (HO) bO = gO ? BO === yO && dO === EO ? hO : BO - yO : dO;
          else {
            const OO = 0 !== hO ? Math.floor(this._playbackFrames / hO) : 0;
            bO = (BO === EO ? OO + 1 : OO) * hO
          }
          this._playbackFrames = bO, this._playbackProgress = this._animationState.az === vO.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? hO : bO
        }
        const VO = nO._interpolate(BO, this._animationState);
        if (this.setValue(VO, zO), QO.length)
          for (let tO = 0; tO < QO.length; tO++)
            if (hO >= 0 && BO >= QO[tO].frame && QO[tO].frame >= yO || hO < 0 && BO <= QO[tO].frame && QO[tO].frame <= yO) {
              const OO = QO[tO];
              OO.isDone || (OO.onlyOnce && (QO.splice(tO, 1), tO--), OO.isDone = !0, OO.action(BO))
            } return HO || (this._stopped = !0), HO
      }
    }
    var pO = EO(42134);
    class mO {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(OO) {
        this._weight = -1 !== OO ? Math.min(Math.max(OO, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(OO) {
        for (let yO = 0; yO < this._runtimeAnimations.length; yO++) {
          this._runtimeAnimations[yO]._prepareForSpeedRatioChange(OO)
        }
        this._speedRatio = OO, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          dO = arguments.length > 6 ? arguments[6] : void 0,
          BO = arguments.length > 7 ? arguments[7] : void 0,
          HO = arguments.length > 8 ? arguments[8] : void 0,
          QO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          hO = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = yO, this.fromFrame = EO, this.toFrame = kO, this.loopAnimation = zO, this.onAnimationEnd = dO, this.onAnimationLoop = HO, this.isAdditive = QO, this.playOrder = hO, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.qh = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new LO.c, this.onAnimationLoopObservable = new LO.c, this._scene = OO, BO && this.appendAnimations(yO, BO), this._speedRatio = nO, OO._activeAnimatables.push(this)
      }
      syncWith(OO) {
        if (this._syncRoot = OO, OO) {
          const OO = this._scene._activeAnimatables.indexOf(this);
          OO > -1 && (this._scene._activeAnimatables.splice(OO, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(OO, yO) {
        for (let EO = 0; EO < yO.length; EO++) {
          const kO = yO[EO],
            LO = new JO(OO, kO, this._scene, this);
          LO._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(LO)
        }
      }
      getAnimationByTargetProperty(OO) {
        const yO = this._runtimeAnimations;
        for (let EO = 0; EO < yO.length; EO++)
          if (yO[EO].animation.targetProperty === OO) return yO[EO].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(OO) {
        const yO = this._runtimeAnimations;
        for (let EO = 0; EO < yO.length; EO++)
          if (yO[EO].animation.targetProperty === OO) return yO[EO];
        return null
      }
      reset() {
        const OO = this._runtimeAnimations;
        for (let yO = 0; yO < OO.length; yO++) OO[yO].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(OO) {
        const yO = this._runtimeAnimations;
        for (let EO = 0; EO < yO.length; EO++) yO[EO].animation.enableBlending = !0, yO[EO].animation.blendingSpeed = OO
      }
      disableBlending() {
        const OO = this._runtimeAnimations;
        for (let yO = 0; yO < OO.length; yO++) OO[yO].animation.enableBlending = !1
      }
      goToFrame(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const EO = this._runtimeAnimations;
        if (EO[0]) {
          const yO = EO[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? EO[0].currentFrame;
          const kO = 0 === this.speedRatio ? 0 : (OO - this._frameToSyncFromJump) / yO * 1e3 / this.speedRatio;
          this._manualJumpDelay = -kO
        }
        for (let kO = 0; kO < EO.length; kO++) EO[kO].goToFrame(OO, yO ? this._weight : -1);
        this._goToFrame = OO
      }
      get paused() {
        return this.qh
      }
      pause() {
        this.qh || (this.qh = !0)
      }
      restart() {
        this.qh = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (OO || yO) {
          const LO = this._scene._activeAnimatables.indexOf(this);
          if (LO > -1) {
            const zO = this._runtimeAnimations;
            for (let EO = zO.length - 1; EO >= 0; EO--) {
              const kO = zO[EO];
              OO && kO.animation.name != OO || (yO && !yO(kO.target) || (kO.dispose(), zO.splice(EO, 1)))
            }
            0 == zO.length && (EO || this._scene._activeAnimatables.splice(LO, 1), kO || this._raiseOnAnimationEnd())
          }
        } else {
          const OO = this._scene._activeAnimatables.indexOf(this);
          if (OO > -1) {
            EO || this._scene._activeAnimatables.splice(OO, 1);
            const yO = this._runtimeAnimations;
            for (let OO = 0; OO < yO.length; OO++) yO[OO].dispose();
            this._runtimeAnimations.length = 0, kO || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((OO => {
          this.onAnimationEndObservable.add((() => {
            OO(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(OO) {
        if (this.qh) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = OO), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = OO, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += OO - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !mO.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let yO = !1;
        const EO = this._runtimeAnimations;
        let kO;
        for (kO = 0; kO < EO.length; kO++) {
          const LO = EO[kO].animate(OO - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          yO = yO || LO
        }
        if (this.animationStarted = yO, !yO) {
          if (this.disposeOnEnd)
            for (kO = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(kO, 1), kO = 0; kO < EO.length; kO++) EO[kO].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return yO
      }
    }

    function jO(OO) {
      if (0 === OO.totalWeight && 0 === OO.totalAdditiveWeight) return OO.originalValue;
      let yO = 1;
      const EO = zO.k.mG[0],
        kO = zO.k.mG[1],
        LO = zO.k.Quaternion[0];
      let nO = 0;
      const dO = OO.animations[0],
        BO = OO.originalValue;
      let HO, QO = !1;
      if (OO.totalWeight < 1) HO = 1 - OO.totalWeight, BO.decompose(kO, LO, EO);
      else {
        if (nO = 1, yO = OO.totalWeight, HO = dO.weight / yO, 1 == HO) {
          if (!OO.totalAdditiveWeight) return dO.currentValue;
          QO = !0
        }
        dO.currentValue.decompose(kO, LO, EO)
      }
      if (!QO) {
        kO.scaleInPlace(HO), EO.scaleInPlace(HO), LO.scaleInPlace(HO);
        for (let dO = nO; dO < OO.animations.length; dO++) {
          const nO = OO.animations[dO];
          if (0 === nO.weight) continue;
          HO = nO.weight / yO;
          const BO = zO.k.mG[2],
            QO = zO.k.mG[3],
            hO = zO.k.Quaternion[1];
          nO.currentValue.decompose(QO, hO, BO), QO.scaleAndAddToRef(HO, kO), hO.scaleAndAddToRef(zO.g.Dot(LO, hO) > 0 ? HO : -HO, LO), BO.scaleAndAddToRef(HO, EO)
        }
        LO.normalize()
      }
      for (let VO = 0; VO < OO.additiveAnimations.length; VO++) {
        const yO = OO.additiveAnimations[VO];
        if (0 === yO.weight) continue;
        const nO = zO.k.mG[2],
          dO = zO.k.mG[3],
          BO = zO.k.Quaternion[1];
        yO.currentValue.decompose(dO, BO, nO), dO.multiplyToRef(kO, dO), zO.p.LerpToRef(kO, dO, yO.weight, kO), LO.multiplyToRef(BO, BO), zO.g.SlerpToRef(LO, BO, yO.weight, LO), nO.scaleAndAddToRef(yO.weight, EO)
      }
      const hO = dO ? dO._animationState.workValue : zO.k.Matrix[0].clone();
      return zO.d.ComposeToRef(kO, LO, EO, hO), hO
    }

    function sO(OO, yO) {
      if (0 === OO.totalWeight && 0 === OO.totalAdditiveWeight) return yO;
      const EO = OO.animations[0],
        kO = OO.originalValue;
      let LO = yO;
      if (0 === OO.totalWeight && OO.totalAdditiveWeight > 0) LO.bS(kO);
      else if (1 === OO.animations.length) {
        if (zO.g.SlerpToRef(kO, EO.currentValue, Math.min(1, OO.totalWeight), LO), 0 === OO.totalAdditiveWeight) return LO
      } else if (OO.animations.length > 1) {
        let EO, nO, dO = 1;
        if (OO.totalWeight < 1) {
          const yO = 1 - OO.totalWeight;
          EO = [], nO = [], EO.push(kO), nO.push(yO)
        } else {
          if (2 === OO.animations.length && (zO.g.SlerpToRef(OO.animations[0].currentValue, OO.animations[1].currentValue, OO.animations[1].weight / OO.totalWeight, yO), 0 === OO.totalAdditiveWeight)) return yO;
          EO = [], nO = [], dO = OO.totalWeight
        }
        for (let yO = 0; yO < OO.animations.length; yO++) {
          const kO = OO.animations[yO];
          EO.push(kO.currentValue), nO.push(kO.weight / dO)
        }
        let BO = 0;
        for (let OO = 0; OO < EO.length;) OO ? (BO += nO[OO], zO.g.SlerpToRef(LO, EO[OO], nO[OO] / BO, LO), OO++) : (zO.g.SlerpToRef(EO[OO], EO[OO + 1], nO[OO + 1] / (nO[OO] + nO[OO + 1]), yO), LO = yO, BO = nO[OO] + nO[OO + 1], OO += 2)
      }
      for (let nO = 0; nO < OO.additiveAnimations.length; nO++) {
        const yO = OO.additiveAnimations[nO];
        0 !== yO.weight && (LO.multiplyToRef(yO.currentValue, zO.k.Quaternion[0]), zO.g.SlerpToRef(LO, zO.k.Quaternion[0], yO.weight, LO))
      }
      return LO
    }

    function oO(OO, yO) {
      yO && (yO.prototype.copyAnimationRange = function(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new vO.e(this.name, "_matrix", OO.animations[0].framePerSecond, vO.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const zO = OO.animations[0].getRange(yO);
        if (!zO) return !1;
        const nO = zO.from,
          dO = zO.to,
          BO = OO.animations[0].getKeys(),
          HO = OO.length,
          QO = OO.getParent(),
          hO = this.getParent(),
          VO = kO && QO && HO && this.length && HO !== this.length,
          tO = VO && hO && QO ? hO.length / QO.length : 1,
          gO = kO && !hO && LO && (1 !== LO.x || 1 !== LO.y || 1 !== LO.z),
          wO = this.animations[0].getKeys();
        let bO, DO, UO;
        for (let RO = 0, KO = BO.length; RO < KO; RO++) bO = BO[RO], bO.frame >= nO && bO.frame <= dO && (kO ? (UO = bO.value.clone(), VO ? (DO = UO.getTranslation(), UO.setTranslation(DO.scaleInPlace(tO))) : gO && LO ? (DO = UO.getTranslation(), UO.setTranslation(DO.multiplyInPlace(LO))) : UO = bO.value) : UO = bO.value, wO.push({
          frame: bO.frame + EO,
          value: UO
        }));
        return this.animations[0].createRange(yO, nO + EO, dO + EO), !0
      }), OO && (OO.prototype._animate = function(OO) {
        const yO = this._animationWrites,
          EO = this._animationWriteCount;
        let kO = 0;
        for (let zO = this._animationStepWriteCount; zO < EO; zO++) {
          const OO = yO[zO];
          OO.AV && -1 === OO.weight || (OO.AV = !0, yO[zO] = yO[kO], yO[kO] = OO, kO++)
        }
        for (let zO = kO; zO < EO; zO++) {
          const OO = yO[zO];
          OO.runtimeAnimation = null, OO.target = null
        }
        if (this._animationWriteCount = kO, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const LO = pO.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = LO
        }
        this.deltaTime = void 0 !== OO ? OO : this.useConstantAnimationDeltaTime ? 16 : (LO - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = LO;
        const nO = this._activeAnimatables;
        if (0 === nO.length) return;
        this._animationTime += this.deltaTime;
        const dO = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let zO = 0; zO < nO.length; zO++) {
          const OO = nO[zO];
          !OO._animate(dO) && OO.disposeOnEnd && zO--
        }! function(OO) {
          if (OO._registeredForLateAnimationBindings.length) {
            for (let yO = 0; yO < OO._registeredForLateAnimationBindings.length; yO++) {
              const EO = OO._registeredForLateAnimationBindings.data[yO];
              for (const OO in EO._lateAnimationHolders) {
                const yO = EO._lateAnimationHolders[OO],
                  kO = yO.animations[0],
                  LO = yO.originalValue;
                if (void 0 === LO || null === LO) continue;
                const nO = vO.e.AllowMatrixDecomposeForInterpolation && LO.m;
                let dO = EO[OO];
                if (nO) dO = jO(yO);
                else if (void 0 !== LO.w) dO = sO(yO, dO || zO.g.Identity());
                else {
                  let OO = 0,
                    EO = 1;
                  const zO = kO && kO._animationState.az === vO.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (yO.totalWeight < 1) dO = zO ? LO.clone ? LO.clone() : LO : kO && LO.scale ? LO.scale(1 - yO.totalWeight) : kO ? LO * (1 - yO.totalWeight) : LO.clone ? LO.clone() : LO;
                  else if (kO) {
                    EO = yO.totalWeight;
                    const nO = kO.weight / EO;
                    dO = 1 !== nO ? kO.currentValue.scale ? kO.currentValue.scale(nO) : kO.currentValue * nO : (yO.animations.length > 1 || yO.additiveAnimations.length > 0) && kO.currentValue.clone ? kO.currentValue.clone() : kO.currentValue, zO && (dO.addToRef ? dO.addToRef(LO, dO) : dO += LO), OO = 1
                  }
                  for (let kO = OO; kO < yO.animations.length; kO++) {
                    const OO = yO.animations[kO],
                      LO = OO.weight / EO;
                    LO && (OO.currentValue.scaleAndAddToRef ? OO.currentValue.scaleAndAddToRef(LO, dO) : dO += OO.currentValue * LO)
                  }
                  for (let kO = 0; kO < yO.additiveAnimations.length; kO++) {
                    const OO = yO.additiveAnimations[kO],
                      EO = OO.weight;
                    EO && (OO.currentValue.scaleAndAddToRef ? OO.currentValue.scaleAndAddToRef(EO, dO) : dO += OO.currentValue * EO)
                  }
                }
                EO[OO] = dO
              }
              EO._lateAnimationHolders = {}
            }
            OO._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, OO.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((OO, yO) => OO.playOrder - yO.playOrder))
      }, OO.prototype.beginWeightedAnimation = function(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          LO = arguments.length > 4 ? arguments[4] : void 0,
          zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          nO = arguments.length > 6 ? arguments[6] : void 0,
          dO = arguments.length > 7 ? arguments[7] : void 0,
          BO = arguments.length > 8 ? arguments[8] : void 0,
          HO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const hO = this.beginAnimation(OO, yO, EO, LO, zO, nO, dO, !1, BO, HO, QO);
        return hO.weight = kO, hO
      }, OO.prototype.beginAnimation = function(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          zO = arguments.length > 5 ? arguments[5] : void 0,
          nO = arguments.length > 6 ? arguments[6] : void 0,
          dO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          BO = arguments.length > 8 ? arguments[8] : void 0,
          HO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (LO < 0) {
          const OO = yO;
          yO = EO, EO = OO, LO = -LO
        }
        yO > EO && (LO = -LO), dO && this.stopAnimation(OO, void 0, BO), nO || (nO = new mO(this, OO, yO, EO, kO, LO, zO, void 0, HO, QO));
        const hO = !BO || BO(OO);
        if (OO.animations && hO && nO.appendAnimations(OO, OO.animations), OO.getAnimatables) {
          const QO = OO.getAnimatables();
          for (let OO = 0; OO < QO.length; OO++) this.beginAnimation(QO[OO], yO, EO, kO, LO, zO, nO, dO, BO, HO)
        }
        return nO.reset(), nO
      }, OO.prototype.beginHierarchyAnimation = function(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          nO = arguments.length > 6 ? arguments[6] : void 0,
          dO = arguments.length > 7 ? arguments[7] : void 0,
          BO = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          HO = arguments.length > 9 ? arguments[9] : void 0,
          QO = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const hO = OO.getDescendants(yO),
          VO = [];
        VO.push(this.beginAnimation(OO, EO, kO, LO, zO, nO, dO, BO, HO, void 0, QO));
        for (const tO of hO) VO.push(this.beginAnimation(tO, EO, kO, LO, zO, nO, dO, BO, HO, void 0, QO));
        return VO
      }, OO.prototype.beginDirectAnimation = function(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (zO < 0) {
          const OO = EO;
          EO = kO, kO = OO, zO = -zO
        }
        EO > kO && (zO = -zO);
        return new mO(this, OO, EO, kO, LO, zO, arguments.length > 6 ? arguments[6] : void 0, yO, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, OO.prototype.beginDirectHierarchyAnimation = function(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        let HO = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const QO = OO.getDescendants(yO),
          hO = [];
        hO.push(this.beginDirectAnimation(OO, EO, kO, LO, zO, nO, dO, BO, HO));
        for (const VO of QO) hO.push(this.beginDirectAnimation(VO, EO, kO, LO, zO, nO, dO, BO, HO));
        return hO
      }, OO.prototype.getAnimatableByTarget = function(OO) {
        for (let yO = 0; yO < this._activeAnimatables.length; yO++)
          if (this._activeAnimatables[yO].target === OO) return this._activeAnimatables[yO];
        return null
      }, OO.prototype.getAllAnimatablesByTarget = function(OO) {
        const yO = [];
        for (let EO = 0; EO < this._activeAnimatables.length; EO++) this._activeAnimatables[EO].target === OO && yO.push(this._activeAnimatables[EO]);
        return yO
      }, OO.prototype.stopAnimation = function(OO, yO, EO) {
        const kO = this.getAllAnimatablesByTarget(OO);
        for (const LO of kO) LO.stop(yO, EO)
      }, OO.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let OO = 0; OO < this._activeAnimatables.length; OO++) this._activeAnimatables[OO].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const OO of this.animationGroups) OO.stop()
      })
    }
    mO.ProcessPausedAnimatables = !1;
    var iO, lO = EO(42227),
      TO = EO(42494),
      uO = EO(42109);
    class qO extends TO.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(OO) {
        (OO.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.bS(OO), this._markAsDirtyAndDecompose())
      }
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          dO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(OO, yO.p_(), !1), this.name = OO, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = yO, this._localMatrix = kO?.clone() ?? zO.d.Identity(), this._restMatrix = LO ?? this._localMatrix.clone(), this._bindMatrix = nO ?? this._localMatrix.clone(), this._index = dO, this._absoluteMatrix = new zO.d, this._absoluteBindMatrix = new zO.d, this._absoluteInverseBindMatrix = new zO.d, this._finalMatrix = new zO.d, yO.bones.push(this), this.setParent(EO, !1), this._updateAbsoluteBindMatrices()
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
      set parent(OO) {
        this.setParent(OO)
      }
      setParent(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== OO) {
          if (this.parent) {
            const OO = this.parent.children.indexOf(this); - 1 !== OO && this.parent.children.splice(OO, 1)
          }
          this._parentNode = OO, this.parent && this.parent.children.push(this), yO && this._updateAbsoluteBindMatrices(), this.nLO()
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
      setRestMatrix(OO) {
        this._restMatrix.bS(OO)
      }
      setRestPose(OO) {
        this.setRestMatrix(OO)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(OO) {
        this.tLO(OO)
      }
      setBindPose(OO) {
        this.setBindMatrix(OO)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const OO = zO.k.mG[0],
            yO = zO.k.Quaternion[0],
            EO = zO.k.mG[1];
          this.getRestMatrix().decompose(OO, yO, EO), this._linkedTransformNode.position.bS(EO), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? zO.g.Identity(), this._linkedTransformNode.rotationQuaternion.bS(yO), this._linkedTransformNode.ih.bS(OO)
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
      linkTransformNode(OO) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = OO, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.qLO
      }
      set position(OO) {
        this._decompose(), this.qLO.bS(OO), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(OO) {
        this.setRotation(OO)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(OO) {
        this.setRotationQuaternion(OO)
      }
      get ih() {
        return this.getScale()
      }
      set ih(OO) {
        this.setScale(OO)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = zO.p.Zero(), this._localRotation = zO.g.Zero(), this.qLO = zO.p.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.qLO))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, zO.d.ComposeToRef(this._localScaling, this._localRotation, this.qLO, this._localMatrix)) : this._needToCompose = !1)
      }
      tLO(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.bS(OO), yO && this._updateAbsoluteBindMatrices(), EO ? this._matrix = OO : this.nLO()
      }
      _updateAbsoluteBindMatrices(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (OO || (OO = this._bindMatrix), this.parent ? OO.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.bS(OO), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), yO)
          for (let EO = 0; EO < this.children.length; EO++) this.children[EO]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      nLO() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.nLO(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.nLO(), this._needToDecompose = !0
      }
      _updatePosition(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0,
          kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const LO = this.getLocalMatrix();
        if (0 == yO) kO ? (LO.addAtIndex(12, OO.x), LO.addAtIndex(13, OO.y), LO.addAtIndex(14, OO.z)) : LO.setTranslationFromFloats(OO.x, OO.y, OO.z);
        else {
          const yO = qO._TmpMats[0],
            nO = qO._TmpVecs[0];
          this.parent ? (yO.bS(this.parent.getAbsoluteMatrix()), EO && yO.multiplyToRef(EO.getWorldMatrix(), yO)) : zO.d.IdentityToRef(yO), kO && yO.setTranslationFromFloats(0, 0, 0), yO.invert(), zO.p.TransformCoordinatesToRef(OO, yO, nO), kO ? (LO.addAtIndex(12, nO.x), LO.addAtIndex(13, nO.y), LO.addAtIndex(14, nO.z)) : LO.setTranslationFromFloats(nO.x, nO.y, nO.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(OO, yO, EO, !0)
      }
      setPosition(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(OO, yO, EO, !1)
      }
      setAbsolutePosition(OO, yO) {
        this.setPosition(OO, 1, yO)
      }
      scale(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const LO = this.getLocalMatrix(),
          nO = qO._TmpMats[0];
        zO.d.ScalingToRef(OO, yO, EO, nO), nO.multiplyToRef(LO, LO), nO.invert();
        for (const zO of this.children) {
          const kO = zO.getLocalMatrix();
          kO.multiplyToRef(nO, kO), kO.multiplyAtIndex(12, OO), kO.multiplyAtIndex(13, yO), kO.multiplyAtIndex(14, EO), zO._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), kO)
          for (const zO of this.children) zO.scale(OO, yO, EO, kO)
      }
      setScale(OO) {
        this._decompose(), this._localScaling.bS(OO), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(OO) {
        this._decompose(), OO.bS(this._localScaling)
      }
      setYawPitchRoll(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          LO = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === kO) {
          const nO = qO._TmpQuat;
          return zO.g.RotationYawPitchRollToRef(OO, yO, EO, nO), void this.setRotationQuaternion(nO, kO, LO)
        }
        const nO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(nO, LO)) return;
        const dO = qO._TmpMats[1];
        zO.d.RotationYawPitchRollToRef(OO, yO, EO, dO), nO.multiplyToRef(dO, dO), this._rotateWithMatrix(dO, kO, LO)
      }
      rotate(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 ? arguments[3] : void 0;
        const LO = qO._TmpMats[0];
        LO.setTranslationFromFloats(0, 0, 0), zO.d.RotationAxisToRef(OO, yO, LO), this._rotateWithMatrix(LO, EO, kO)
      }
      setAxisAngle(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === EO) {
          const LO = qO._TmpQuat;
          return zO.g.RotationAxisToRef(OO, yO, LO), void this.setRotationQuaternion(LO, EO, kO)
        }
        const LO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(LO, kO)) return;
        const nO = qO._TmpMats[1];
        zO.d.RotationAxisToRef(OO, yO, nO), LO.multiplyToRef(nO, nO), this._rotateWithMatrix(nO, EO, kO)
      }
      setRotation(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(OO.y, OO.x, OO.z, yO, EO)
      }
      setRotationQuaternion(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === yO) return this._decompose(), this._localRotation.bS(OO), void this._markAsDirtyAndCompose();
        const kO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(kO, EO)) return;
        const LO = qO._TmpMats[1];
        zO.d.FromQuaternionToRef(OO, LO), kO.multiplyToRef(LO, LO), this._rotateWithMatrix(LO, yO, EO)
      }
      setRotationMatrix(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === yO) {
          const kO = qO._TmpQuat;
          return zO.g.FromRotationMatrixToRef(OO, kO), void this.setRotationQuaternion(kO, yO, EO)
        }
        const kO = qO._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(kO, EO)) return;
        const LO = qO._TmpMats[1];
        LO.bS(OO), kO.multiplyToRef(OO, LO), this._rotateWithMatrix(LO, yO, EO)
      }
      _rotateWithMatrix(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = this.getLocalMatrix(),
          LO = kO.m[12],
          zO = kO.m[13],
          nO = kO.m[14],
          dO = this.getParent(),
          BO = qO._TmpMats[3],
          HO = qO._TmpMats[4];
        dO && 1 == yO ? (EO ? (BO.bS(EO.getWorldMatrix()), dO.getAbsoluteMatrix().multiplyToRef(BO, BO)) : BO.bS(dO.getAbsoluteMatrix()), HO.bS(BO), HO.invert(), kO.multiplyToRef(BO, kO), kO.multiplyToRef(OO, kO), kO.multiplyToRef(HO, kO)) : 1 == yO && EO ? (BO.bS(EO.getWorldMatrix()), HO.bS(BO), HO.invert(), kO.multiplyToRef(BO, kO), kO.multiplyToRef(OO, kO), kO.multiplyToRef(HO, kO)) : kO.multiplyToRef(OO, kO), kO.setTranslationFromFloats(LO, zO, nO), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(OO, yO) {
        const EO = qO._TmpMats[2];
        return OO.bS(this.getAbsoluteMatrix()), yO ? (OO.multiplyToRef(yO.getWorldMatrix(), OO), zO.d.ScalingToRef(yO.ih.x, yO.ih.y, yO.ih.z, EO)) : zO.d.IdentityToRef(EO), OO.invert(), !isNaN(OO.m[0]) && (EO.multiplyAtIndex(0, this._scalingDeterminant), OO.multiplyToRef(EO, OO), !0)
      }
      oR() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.p.Zero();
        return this.getPositionToRef(OO, yO, EO), EO
      }
      getPositionToRef() {
        let OO = arguments.length > 1 ? arguments[1] : void 0,
          yO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const OO = this.getLocalMatrix();
          yO.x = OO.m[12], yO.y = OO.m[13], yO.z = OO.m[14]
        } else {
          const EO = qO._TmpMats[0].bS(this.getAbsoluteMatrix());
          OO && EO.multiplyToRef(OO.getWorldMatrix(), EO), yO.x = EO.m[12], yO.y = EO.m[13], yO.z = EO.m[14]
        }
      }
      getAbsolutePosition() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const yO = zO.p.Zero();
        return this.getPositionToRef(1, OO, yO), yO
      }
      getAbsolutePositionToRef(OO, yO) {
        this.getPositionToRef(1, OO, yO)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.bS(this._localMatrix);
          const OO = this._skeleton.getPoseMatrix();
          OO && this._absoluteMatrix.multiplyToRef(OO, this._absoluteMatrix)
        }
        const OO = this.children,
          yO = OO.length;
        for (let EO = 0; EO < yO; EO++) OO[EO].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      HLO(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.p.Zero();
        return this.getDirectionToRef(OO, yO, EO), EO
      }
      getDirectionToRef(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = qO._TmpMats[0].bS(this.getAbsoluteMatrix());
        yO && kO.multiplyToRef(yO.getWorldMatrix(), kO), zO.p.TransformNormalToRef(OO, kO, EO), EO.normalize()
      }
      getRotation() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.p.Zero();
        return this.getRotationToRef(OO, yO, EO), EO
      }
      getRotationToRef() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = qO._TmpQuat;
        this.getRotationQuaternionToRef(OO, yO, kO), kO.toEulerAnglesToRef(EO)
      }
      getRotationQuaternion() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.g.Identity();
        return this.getRotationQuaternionToRef(OO, yO, EO), EO
      }
      getRotationQuaternionToRef() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), yO.bS(this._localRotation);
        else {
          const EO = qO._TmpMats[0],
            kO = this.getAbsoluteMatrix();
          OO ? kO.multiplyToRef(OO.getWorldMatrix(), EO) : EO.bS(kO), EO.multiplyAtIndex(0, this._scalingDeterminant), EO.multiplyAtIndex(1, this._scalingDeterminant), EO.multiplyAtIndex(2, this._scalingDeterminant), EO.decompose(void 0, yO, void 0)
        }
      }
      getRotationMatrix() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 ? arguments[1] : void 0;
        const EO = zO.d.Identity();
        return this.getRotationMatrixToRef(OO, yO, EO), EO
      }
      getRotationMatrixToRef() {
        let OO = arguments.length > 1 ? arguments[1] : void 0,
          yO = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(yO);
        else {
          const EO = qO._TmpMats[0],
            kO = this.getAbsoluteMatrix();
          OO ? kO.multiplyToRef(OO.getWorldMatrix(), EO) : EO.bS(kO), EO.multiplyAtIndex(0, this._scalingDeterminant), EO.multiplyAtIndex(1, this._scalingDeterminant), EO.multiplyAtIndex(2, this._scalingDeterminant), EO.getRotationMatrixToRef(yO)
        }
      }
      getAbsolutePositionFromLocal(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.p.Zero();
        return this.getAbsolutePositionFromLocalToRef(OO, yO, EO), EO
      }
      getAbsolutePositionFromLocalToRef(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = qO._TmpMats[0].bS(this.getAbsoluteMatrix());
        yO && kO.multiplyToRef(yO.getWorldMatrix(), kO), zO.p.TransformCoordinatesToRef(OO, kO, EO)
      }
      getLocalPositionFromAbsolute(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const EO = zO.p.Zero();
        return this.getLocalPositionFromAbsoluteToRef(OO, yO, EO), EO
      }
      getLocalPositionFromAbsoluteToRef(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        const kO = qO._TmpMats[0].bS(this.getAbsoluteMatrix());
        yO && kO.multiplyToRef(yO.getWorldMatrix(), kO), kO.invert(), zO.p.TransformCoordinatesToRef(OO, kO, EO)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const OO = this._skeleton.bones.indexOf(this);
        if (-1 !== OO && this._skeleton.bones.splice(OO, 1), this._parentNode && this._parentNode.children) {
          const OO = this._parentNode.children,
            yO = OO.indexOf(this); - 1 !== yO && OO.splice(yO, 1)
        }
        super.dispose()
      }
    }
    qO._TmpVecs = (0, lO.c)(2, zO.p.Zero), qO._TmpQuat = zO.g.Identity(), qO._TmpMats = (0, lO.c)(5, zO.d.Identity), (iO = qO.prototype).copyAnimationRange ?? (iO.copyAnimationRange = (0, uO.k)("Bone", "copyAnimationRange"));
    var xO = EO(42353);
    let NO = !1;
    var IO = EO(42191),
      YO = EO(42585),
      XO = EO(42601),
      aO = EO(42592),
      CO = EO(42399);

    function PO(OO, yO) {
      const EO = (0, tO.n)(0, 1);
      QO.e.LerpToRef(yO.color1, yO.color2, EO, OO.color)
    }

    function rO(OO, yO) {
      yO.colorDead.subtractToRef(OO.color, yO._colorDiff), yO._colorDiff.scaleToRef(1 / OO.lifeTime, OO.colorStep)
    }

    function WO(OO, yO) {
      OO._properties.currentColorGradient = yO._colorGradients[0], OO._properties.currentColorGradient.getColorToRef(OO.color), OO._properties.currentColor1.bS(OO.color), yO._colorGradients.length > 1 ? yO._colorGradients[1].getColorToRef(OO._properties.currentColor2) : OO._properties.currentColor2.bS(OO.color)
    }

    function AO(OO, yO) {
      const EO = yO._colorGradients;
      kO.l.GetCurrentGradient(yO._ratio, EO, ((yO, EO, kO) => {
        yO !== OO._properties.currentColorGradient && (OO._properties.currentColor1.bS(OO._properties.currentColor2), EO.getColorToRef(OO._properties.currentColor2), OO._properties.currentColorGradient = yO), QO.e.LerpToRef(OO._properties.currentColor1, OO._properties.currentColor2, kO, OO.color), OO.color.a < 0 && (OO.color.a = 0)
      }))
    }

    function eO(OO, yO) {
      OO.colorStep.scaleToRef(yO._scaledUpdateSpeed, yO._scaledColorStep), OO.color.addInPlace(yO._scaledColorStep), OO.color.a < 0 && (OO.color.a = 0)
    }

    function SO(OO, yO) {
      kO.l.GetCurrentGradient(yO._ratio, yO._angularSpeedGradients, ((yO, EO, kO) => {
        yO !== OO._properties.currentAngularSpeedGradient && (OO._properties.currentAngularSpeed1 = OO._properties.currentAngularSpeed2, OO._properties.currentAngularSpeed2 = EO.getFactor(), OO._properties.currentAngularSpeedGradient = yO), OO.angularSpeed = (0, tO.h)(OO._properties.currentAngularSpeed1, OO._properties.currentAngularSpeed2, kO)
      }))
    }

    function MO(OO, yO) {
      OO.angle += OO.angularSpeed * yO._scaledUpdateSpeed
    }

    function Oy(OO, yO) {
      yO.particleEmitterType.startDirectionFunction(yO._emitterWorldMatrix, OO.direction, OO, yO.isLocal, yO._emitterInverseWorldMatrix)
    }

    function yy(OO, yO) {
      yO.startDirectionFunction(yO._emitterWorldMatrix, OO.direction, OO, yO.isLocal)
    }

    function Ey(OO, yO) {
      OO._properties.currentVelocityGradient = yO._velocityGradients[0], OO._properties.currentVelocity1 = OO._properties.currentVelocityGradient.getFactor(), yO._velocityGradients.length > 1 ? OO._properties.currentVelocity2 = yO._velocityGradients[1].getFactor() : OO._properties.currentVelocity2 = OO._properties.currentVelocity1
    }

    function ky(OO, yO) {
      OO._properties.currentLimitVelocityGradient = yO._limitVelocityGradients[0], OO._properties.currentLimitVelocity1 = OO._properties.currentLimitVelocityGradient.getFactor(), yO._limitVelocityGradients.length > 1 ? OO._properties.currentLimitVelocity2 = yO._limitVelocityGradients[1].getFactor() : OO._properties.currentLimitVelocity2 = OO._properties.currentLimitVelocity1
    }

    function Ly(OO, yO) {
      kO.l.GetCurrentGradient(yO._ratio, yO._velocityGradients, ((yO, EO, kO) => {
        yO !== OO._properties.currentVelocityGradient && (OO._properties.currentVelocity1 = OO._properties.currentVelocity2, OO._properties.currentVelocity2 = EO.getFactor(), OO._properties.currentVelocityGradient = yO), OO._properties.directionScale *= (0, tO.h)(OO._properties.currentVelocity1, OO._properties.currentVelocity2, kO)
      }))
    }

    function zy(OO, yO) {
      kO.l.GetCurrentGradient(yO._ratio, yO._limitVelocityGradients, ((EO, kO, LO) => {
        EO !== OO._properties.currentLimitVelocityGradient && (OO._properties.currentLimitVelocity1 = OO._properties.currentLimitVelocity2, OO._properties.currentLimitVelocity2 = kO.getFactor(), OO._properties.currentLimitVelocityGradient = EO);
        const zO = (0, tO.h)(OO._properties.currentLimitVelocity1, OO._properties.currentLimitVelocity2, LO);
        OO.direction.length() > zO && OO.direction.scaleInPlace(yO.limitVelocityDamping)
      }))
    }

    function ny(OO) {
      OO.direction.scaleToRef(OO._properties.directionScale, OO._properties.scaledDirection)
    }

    function dy(OO, yO) {
      yO.particleEmitterType.startPositionFunction(yO._emitterWorldMatrix, OO.position, OO, yO.isLocal)
    }

    function By(OO, yO) {
      yO.startPositionFunction(yO._emitterWorldMatrix, OO.position, OO, yO.isLocal)
    }

    function Hy(OO, yO) {
      OO._properties.localPosition ? OO._properties.localPosition.bS(OO.position) : OO._properties.localPosition = OO.position.clone(), zO.p.TransformCoordinatesToRef(OO._properties.localPosition, yO._emitterWorldMatrix, OO.position)
    }

    function Qy(OO, yO) {
      yO.isLocal && OO._properties.localPosition ? (OO._properties.localPosition.addInPlace(OO._properties.scaledDirection), zO.p.TransformCoordinatesToRef(OO._properties.localPosition, yO._emitterWorldMatrix, OO.position)) : OO.position.addInPlace(OO._properties.scaledDirection)
    }

    function hy(OO, yO) {
      OO._properties.currentDragGradient = yO._dragGradients[0], OO._properties.currentDrag1 = OO._properties.currentDragGradient.getFactor(), yO._dragGradients.length > 1 ? OO._properties.currentDrag2 = yO._dragGradients[1].getFactor() : OO._properties.currentDrag2 = OO._properties.currentDrag1
    }

    function Vy(OO, yO) {
      kO.l.GetCurrentGradient(yO._ratio, yO._dragGradients, ((yO, EO, kO) => {
        yO !== OO._properties.currentDragGradient && (OO._properties.currentDrag1 = OO._properties.currentDrag2, OO._properties.currentDrag2 = EO.getFactor(), OO._properties.currentDragGradient = yO);
        const LO = (0, tO.h)(OO._properties.currentDrag1, OO._properties.currentDrag2, kO);
        OO._properties.scaledDirection.scaleInPlace(1 - LO)
      }))
    }

    function ty(OO, yO) {
      OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2 ? (OO._properties.randomNoiseCoordinates1.xEO(Math.random(), Math.random(), Math.random()), OO._properties.randomNoiseCoordinates2.xEO(Math.random(), Math.random(), Math.random())) : (OO._properties.randomNoiseCoordinates1 = new zO.p(Math.random(), Math.random(), Math.random()), OO._properties.randomNoiseCoordinates2 = new zO.p(Math.random(), Math.random(), Math.random()))
    }

    function gy(OO, yO) {
      const EO = yO._noiseTextureData,
        kO = yO._noiseTextureSize;
      if (EO && kO && OO._properties.randomNoiseCoordinates1 && OO._properties.randomNoiseCoordinates2) {
        const LO = yO._fetchR(OO._properties.randomNoiseCoordinates1.x, OO._properties.randomNoiseCoordinates1.y, kO.width, kO.height, EO),
          nO = yO._fetchR(OO._properties.randomNoiseCoordinates1.z, OO._properties.randomNoiseCoordinates2.x, kO.width, kO.height, EO),
          dO = yO._fetchR(OO._properties.randomNoiseCoordinates2.y, OO._properties.randomNoiseCoordinates2.z, kO.width, kO.height, EO),
          BO = zO.k.mG[0],
          HO = zO.k.mG[1];
        BO.xEO((2 * LO - 1) * yO.noiseStrength.x, (2 * nO - 1) * yO.noiseStrength.y, (2 * dO - 1) * yO.noiseStrength.z), BO.scaleToRef(yO._tempScaledUpdateSpeed, HO), OO.direction.addInPlace(HO)
      }
    }

    function wy(OO, yO) {
      yO.gravity.scaleToRef(yO._tempScaledUpdateSpeed, yO._scaledGravity), OO.direction.addInPlace(yO._scaledGravity)
    }

    function by(OO, yO) {
      OO.size = (0, tO.n)(yO.minSize, yO.maxSize), OO.scale.xEO((0, tO.n)(yO.minScaleX, yO.maxScaleX), (0, tO.n)(yO.minScaleY, yO.maxScaleY))
    }

    function Dy(OO, yO) {
      OO._properties.currentSizeGradient = yO._sizeGradients[0], OO._properties.currentSize1 = OO._properties.currentSizeGradient.getFactor(), OO.size = OO._properties.currentSize1, yO._sizeGradients.length > 1 ? OO._properties.currentSize2 = yO._sizeGradients[1].getFactor() : OO._properties.currentSize2 = OO._properties.currentSize1, OO.scale.xEO((0, tO.n)(yO.minScaleX, yO.maxScaleX), (0, tO.n)(yO.minScaleY, yO.maxScaleY))
    }

    function Uy(OO, yO) {
      const EO = yO._actualFrame / yO.targetStopDuration;
      kO.l.GetCurrentGradient(EO, yO._startSizeGradients, ((EO, kO, LO) => {
        EO !== yO._currentStartSizeGradient && (yO._currentStartSize1 = yO._currentStartSize2, yO._currentStartSize2 = kO.getFactor(), yO._currentStartSizeGradient = EO);
        const zO = (0, tO.h)(yO._currentStartSize1, yO._currentStartSize2, LO);
        OO.scale.scaleInPlace(zO)
      }))
    }

    function Ry(OO, yO) {
      kO.l.GetCurrentGradient(yO._ratio, yO._sizeGradients, ((yO, EO, kO) => {
        yO !== OO._properties.currentSizeGradient && (OO._properties.currentSize1 = OO._properties.currentSize2, OO._properties.currentSize2 = EO.getFactor(), OO._properties.currentSizeGradient = yO), OO.size = (0, tO.h)(OO._properties.currentSize1, OO._properties.currentSize2, kO)
      }))
    }

    function Ky(OO, yO) {
      OO.remapData = new zO.r(0, 1, 0, 1)
    }

    function cy(OO, yO) {
      yO._colorRemapGradients && yO._colorRemapGradients.length > 0 && kO.l.GetCurrentGradient(yO._ratio, yO._colorRemapGradients, ((yO, EO, kO) => {
        const LO = (0, tO.h)(yO.factor1, EO.factor1, kO),
          zO = (0, tO.h)(yO.factor2, EO.factor2, kO);
        OO.remapData.x = LO, OO.remapData.y = zO - LO
      })), yO._alphaRemapGradients && yO._alphaRemapGradients.length > 0 && kO.l.GetCurrentGradient(yO._ratio, yO._alphaRemapGradients, ((yO, EO, kO) => {
        const LO = (0, tO.h)(yO.factor1, EO.factor1, kO),
          zO = (0, tO.h)(yO.factor2, EO.factor2, kO);
        OO.remapData.z = LO, OO.remapData.w = zO - LO
      }))
    }

    function Fy(OO, yO) {
      const EO = (0, tO.b)(yO._actualFrame / yO.targetStopDuration);
      kO.l.GetCurrentGradient(EO, yO._lifeTimeGradients, ((yO, kO) => {
        const LO = yO,
          zO = kO,
          nO = LO.getFactor(),
          dO = zO.getFactor(),
          BO = (EO - LO.gradient) / (zO.gradient - LO.gradient);
        OO.lifeTime = (0, tO.h)(nO, dO, BO)
      })), yO._emitPower = (0, tO.n)(yO.minEmitPower, yO.maxEmitPower)
    }

    function fy(OO, yO) {
      OO.lifeTime = (0, tO.n)(yO.minLifeTime, yO.maxLifeTime), yO._emitPower = (0, tO.n)(yO.minEmitPower, yO.maxEmitPower)
    }

    function Gy(OO, yO) {
      0 === yO._emitPower ? (OO._properties.initialDirection ? OO._properties.initialDirection.bS(OO.direction) : OO._properties.initialDirection = OO.direction.clone(), OO.direction.set(0, 0, 0)) : (OO._properties.initialDirection = null, OO.direction.scaleInPlace(yO._emitPower)), OO.direction.addInPlace(yO._inheritedVelocityOffset)
    }

    function Zy(OO, yO) {
      OO.angularSpeed = (0, tO.n)(yO.minAngularSpeed, yO.maxAngularSpeed), OO.angle = (0, tO.n)(yO.minInitialRotation, yO.maxInitialRotation)
    }

    function vy(OO, yO) {
      OO._properties.currentAngularSpeedGradient = yO._angularSpeedGradients[0], OO.angularSpeed = OO._properties.currentAngularSpeedGradient.getFactor(), OO._properties.currentAngularSpeed1 = OO.angularSpeed, yO._angularSpeedGradients.length > 1 ? OO._properties.currentAngularSpeed2 = yO._angularSpeedGradients[1].getFactor() : OO._properties.currentAngularSpeed2 = OO._properties.currentAngularSpeed1, OO.angle = (0, tO.n)(yO.minInitialRotation, yO.maxInitialRotation)
    }

    function Jy(OO, yO) {
      OO._properties.initialStartSpriteCellId = yO.startSpriteCellID, OO._properties.initialEndSpriteCellId = yO.endSpriteCellID, OO._properties.initialSpriteCellLoop = yO.spriteCellLoop
    }

    function py(OO, yO) {
      OO.previousItem = yO.previousItem, OO.nextItem = yO, yO.previousItem && (yO.previousItem.nextItem = OO), yO.previousItem = OO
    }

    function my(OO, yO) {
      OO.previousItem = yO, OO.nextItem = yO.nextItem, yO.nextItem && (yO.nextItem.previousItem = OO), yO.nextItem = OO
    }

    function jy(OO) {
      OO.previousItem && (OO.previousItem.nextItem = OO.nextItem), OO.nextItem && (OO.nextItem.previousItem = OO.previousItem)
    }
    var sy = EO(42643);
    class oy extends fO {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(OO) {
        this._startDirectionFunction !== OO && (this._startDirectionFunction = OO, this._directionCreation.process = OO ? yy : Oy)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(OO) {
        this._startPositionFunction !== OO && (this._startPositionFunction = OO, this._positionCreation.process = OO ? By : dy)
      }
      set onDispose(OO) {
        this._onDisposeObserver && this.T_.remove(this._onDisposeObserver), this._onDisposeObserver = this.T_.add(OO)
      }
      get YM() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(OO) {
        this._useRampGradients !== OO && (this._useRampGradients = OO, this._resetEffect(), OO ? (this._rampCreation = {
          process: Ky,
          previousItem: null,
          nextItem: null
        }, my(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: cy,
          previousItem: null,
          nextItem: null
        }, my(this._remapGradientProcessing, this._gravityProcessing))) : (jy(this._rampCreation), jy(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(OO) {
        this._isLocal !== OO && (this._isLocal = OO, OO ? (this._isLocalCreation = {
          process: Hy,
          previousItem: null,
          nextItem: null
        }, my(this._isLocalCreation, this._positionCreation)) : jy(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(OO) {
        this._animationSheetEnabled !== OO && (this._animationSheetEnabled = OO, OO ? (this._sheetCreation = {
          process: Jy,
          previousItem: null,
          nextItem: null
        }, my(this._sheetCreation, this._colorDeadCreation)) : jy(this._sheetCreation), this._reset())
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[OO]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[OO] ?? this._customWrappers[0]
      }
      setCustomEffect(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[yO] = new YO.d(this._engine), this._customWrappers[yO].effect = OO, this._customWrappers[yO].drawContext && (this._customWrappers[yO].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new LO.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(OO) {
        if (this.noiseTexture !== OO) {
          if (this._noiseTexture = OO, !OO) return jy(this._noiseCreation), void jy(this._noiseProcessing);
          this._noiseCreation = {
            process: ty,
            previousItem: null,
            nextItem: null
          }, my(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: gy,
            previousItem: null,
            nextItem: null
          }, my(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          nO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          HO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        NO || (NO = !0, oO(xO.h, qO)), (0, IO.e)(), super(OO), this._emitterInverseWorldMatrix = zO.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new zO.p, this.T_ = new LO.c, this.onStoppedObservable = new LO.c, this.onStartedObservable = new LO.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new QO.e(0, 0, 0, 0), this._colorDiff = new QO.e(0, 0, 0, 0), this._scaledGravity = zO.p.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = OO => {}, this.recycleParticle = OO => {
          const yO = this._particles.pop();
          yO !== OO && yO.copyTo(OO), yO.metadata = null, this._stockParticles.push(yO)
        }, this._createParticle = () => {
          let OO;
          return 0 !== this._stockParticles.length ? (OO = this._stockParticles.pop(), OO._reset()) : OO = new ZO(this), this._prepareParticle(OO), OO
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = yO, this._epsilon = dO, EO && "Scene" !== EO.getClassName() ? (this._engine = EO, this.defaultProjectionMatrix = zO.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = EO || BO.d.LastCreatedScene, this._engine = this._scene.IU(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.IG.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: fy,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: dy,
          previousItem: null,
          nextItem: null
        }, my(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: Oy,
          previousItem: null,
          nextItem: null
        }, my(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Gy,
          previousItem: null,
          nextItem: null
        }, my(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: by,
          previousItem: null,
          nextItem: null
        }, my(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Zy,
          previousItem: null,
          nextItem: null
        }, my(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: PO,
          previousItem: null,
          nextItem: null
        }, my(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: rO,
          previousItem: null,
          nextItem: null
        }, my(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, HO || (this._colorProcessing = {
          process: eO,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: MO,
          previousItem: null,
          nextItem: null
        }, my(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: ny,
          previousItem: null,
          nextItem: null
        }, my(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Qy,
          previousItem: null,
          nextItem: null
        }, my(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: wy,
          previousItem: null,
          nextItem: null
        }, my(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = nO, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new YO.d(this._engine)
        }, this._customWrappers[0].effect = kO, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new hO.e, this.updateFunction = OO => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((OO => {
            this._noiseTextureData = OO
          })));
          const yO = OO === this._particles;
          for (let EO = 0; EO < OO.length; EO++) {
            const kO = OO[EO];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const LO = kO.age;
            if (kO.age += this._tempScaledUpdateSpeed, kO.age > kO.lifeTime) {
              const OO = kO.age - LO,
                yO = kO.lifeTime - LO;
              this._tempScaledUpdateSpeed = yO * this._tempScaledUpdateSpeed / OO, kO.age = kO.lifeTime
            }
            this._ratio = kO.age / kO.lifeTime, kO._properties.directionScale = this._tempScaledUpdateSpeed;
            let zO = this._updateQueueStart;
            for (; zO;) zO.process(kO, this), zO = zO.nextItem;
            if (this._isAnimationSheetEnabled && !HO && kO.updateCellIndex(), kO._inheritParticleInfoToSubEmitters(), kO.age >= kO.lifeTime) {
              if (this._emitFromParticle(kO), kO._properties.attachedSubEmitters) {
                for (const OO of kO._properties.attachedSubEmitters) OO.particleSystem.disposeOnStop = !0, OO.particleSystem.stop();
                kO._properties.attachedSubEmitters = null
              }
              this.recycleParticle(kO), yO && EO--
            } else;
          }
        }
      }
      serialize(OO) {
        throw new Error("Method not implemented.")
      }
      clone(OO, yO) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = Fy : this._lifeTimeCreation.process = fy
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: Uy,
          previousItem: null,
          nextItem: null
        }, my(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (jy(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(OO) {
        this.targetStopDuration !== OO && (this._targetStopDuration = OO, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(OO, yO, EO) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, OO, yO, EO), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(OO) {
        return this._removeFactorGradient(this._lifeTimeGradients, OO), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(OO, yO, EO) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Dy, this._sizeGradientProcessing = {
          process: Ry,
          previousItem: null,
          nextItem: null
        }, py(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, OO, yO, EO), this
      }
      removeSizeGradient(OO) {
        return this._removeFactorGradient(this._sizeGradients, OO), 0 === this._sizeGradients?.length && (jy(this._sizeGradientProcessing), this._sizeCreation.process = by), this
      }
      addColorRemapGradient(OO, yO, EO) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, OO, yO, EO), this
      }
      removeColorRemapGradient(OO) {
        return this._removeFactorGradient(this._colorRemapGradients, OO), this
      }
      addAlphaRemapGradient(OO, yO, EO) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, OO, yO, EO), this
      }
      removeAlphaRemapGradient(OO) {
        return this._removeFactorGradient(this._alphaRemapGradients, OO), this
      }
      addAngularSpeedGradient(OO, yO, EO) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = vy, this._angularSpeedGradientProcessing = {
          process: SO,
          previousItem: null,
          nextItem: null
        }, py(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, OO, yO, EO), this
      }
      removeAngularSpeedGradient(OO) {
        return this._removeFactorGradient(this._angularSpeedGradients, OO), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Zy, jy(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(OO, yO, EO) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: Ey,
          previousItem: null,
          nextItem: null
        }, my(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Ly,
          previousItem: null,
          nextItem: null
        }, py(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, OO, yO, EO), this
      }
      removeVelocityGradient(OO) {
        return this._removeFactorGradient(this._velocityGradients, OO), 0 === this._velocityGradients?.length && (jy(this._velocityCreation), jy(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(OO, yO, EO) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: ky,
          previousItem: null,
          nextItem: null
        }, my(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: zy,
          previousItem: null,
          nextItem: null
        }, my(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, OO, yO, EO), this
      }
      removeLimitVelocityGradient(OO) {
        return this._removeFactorGradient(this._limitVelocityGradients, OO), 0 === this._limitVelocityGradients?.length && (jy(this._limitVelocityCreation), jy(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(OO, yO, EO) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: hy,
          previousItem: null,
          nextItem: null
        }, py(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Vy,
          previousItem: null,
          nextItem: null
        }, py(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, OO, yO, EO), this
      }
      removeDragGradient(OO) {
        return this._removeFactorGradient(this._dragGradients, OO), 0 === this._dragGradients?.length && (jy(this._dragCreation), jy(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(OO, yO, EO) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, OO, yO, EO), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(OO) {
        return this._removeFactorGradient(this._startSizeGradients, OO), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const OO = new Uint8Array(4 * this._rawTextureWidth),
          yO = QO.j.Color3[0];
        for (let EO = 0; EO < this._rawTextureWidth; EO++) {
          const LO = EO / this._rawTextureWidth;
          kO.l.GetCurrentGradient(LO, this._rampGradients, ((kO, LO, zO) => {
            QO.d.LerpToRef(kO.color, LO.color, zO, yO), OO[4 * EO] = 255 * yO.r, OO[4 * EO + 1] = 255 * yO.g, OO[4 * EO + 2] = 255 * yO.b, OO[4 * EO + 3] = 255
          }))
        }
        this._rampGradientsTexture = dO.d.CreateRGBATexture(OO, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((OO, yO) => OO.gradient < yO.gradient ? -1 : OO.gradient > yO.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(OO, yO) {
        this._rampGradients || (this._rampGradients = []);
        const EO = new kO.f(OO, yO);
        return this._rampGradients.push(EO), this._syncRampGradientTexture(), this
      }
      removeRampGradient(OO) {
        return this._removeGradientAndTexture(OO, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(OO, yO, EO) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = WO, this._colorProcessing.process = AO);
        const LO = new kO.b(OO, yO, EO);
        return this._colorGradients.push(LO), this._colorGradients.sort(((OO, yO) => OO.gradient < yO.gradient ? -1 : OO.gradient > yO.gradient ? 1 : 0)), this
      }
      removeColorGradient(OO) {
        if (!this._colorGradients) return this;
        let yO = 0;
        for (const EO of this._colorGradients) {
          if (EO.gradient === OO) {
            this._colorGradients.splice(yO, 1);
            break
          }
          yO++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = PO, this._colorProcessing.process = eO), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const OO of this._drawWrappers)
            if (OO)
              for (const yO of OO) yO?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(OO, yO, EO, kO, LO) {
        return LO[4 * (((OO = .5 * Math.abs(OO) + .5) * EO % EO | 0) + ((yO = .5 * Math.abs(yO) + .5) * kO % kO | 0) * EO)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const OO = this._engine,
          yO = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * yO), this._vertexBuffer = new nO.b(OO, this._vertexData, !0, yO);
        let EO = 0;
        const kO = this._vertexBuffer.createVertexBuffer(nO.h.PositionKind, EO, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[nO.h.PositionKind] = kO, EO += 3;
        const LO = this._vertexBuffer.createVertexBuffer(nO.h.ColorKind, EO, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[nO.h.ColorKind] = LO, EO += 4;
        const zO = this._vertexBuffer.createVertexBuffer("angle", EO, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = zO, EO += 1;
        const dO = this._vertexBuffer.createVertexBuffer("size", EO, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = dO, EO += 2, this._isAnimationSheetEnabled) {
          const OO = this._vertexBuffer.createVertexBuffer("cellIndex", EO, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = OO, EO += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const OO = this._vertexBuffer.createVertexBuffer("direction", EO, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = OO, EO += 3
        }
        if (this._useRampGradients) {
          const OO = this._vertexBuffer.createVertexBuffer("remapData", EO, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = OO, EO += 4
        }
        let BO;
        if (this._useInstancing) {
          const yO = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new nO.b(OO, yO, !1, 2), BO = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else BO = this._vertexBuffer.createVertexBuffer("offset", EO, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = BO, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const OO = [],
          yO = [];
        let EO = 0;
        for (let kO = 0; kO < this._capacity; kO++) OO.push(EO), OO.push(EO + 1), OO.push(EO + 2), OO.push(EO), OO.push(EO + 2), OO.push(EO + 3), yO.push(EO, EO + 1, EO + 1, EO + 2, EO + 2, EO + 3, EO + 3, EO, EO, EO + 3), EO += 4;
        this._indexBuffer = this._engine.createIndexBuffer(OO), this._linesIndexBuffer = this._engine.createIndexBuffer(yO)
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (OO) return this.startDelay = OO, void setTimeout((() => {
          this.start(0)
        }), OO);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const OO = this.noiseTexture;
          if (OO && OO.onGeneratedObservable) OO.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let yO = 0; yO < this.preWarmCycles; yO++) this.animate(!0), OO.render()
            }))
          }));
          else
            for (let yO = 0; yO < this.preWarmCycles; yO++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(OO))
      }
      _postStop(OO) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(OO, yO, EO, kO) {
        let LO = OO * this._vertexBufferSize;
        const nO = zO.k.mG[0].bS(this._scene?.floatingOriginOffset || zO.p.ZeroReadOnly);
        if (this._vertexData[LO++] = yO.position.x + this.worldOffset.x - nO.x, this._vertexData[LO++] = yO.position.y + this.worldOffset.y - nO.y, this._vertexData[LO++] = yO.position.z + this.worldOffset.z - nO.z, this._vertexData[LO++] = yO.color.r, this._vertexData[LO++] = yO.color.g, this._vertexData[LO++] = yO.color.b, this._vertexData[LO++] = yO.color.a, this._vertexData[LO++] = yO.angle, this._vertexData[LO++] = yO.scale.x * yO.size, this._vertexData[LO++] = yO.scale.y * yO.size, this._isAnimationSheetEnabled && (this._vertexData[LO++] = yO.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[LO++] = yO.direction.x, this._vertexData[LO++] = yO.direction.y, this._vertexData[LO++] = yO.direction.z);
        else if (yO._properties.initialDirection) {
          let OO = yO._properties.initialDirection;
          this.isLocal && (zO.p.TransformNormalToRef(OO, this._emitterWorldMatrix, zO.k.mG[0]), OO = zO.k.mG[0]), 0 === OO.x && 0 === OO.z && (OO.x = .001), this._vertexData[LO++] = OO.x, this._vertexData[LO++] = OO.y, this._vertexData[LO++] = OO.z
        } else {
          let OO = yO.direction;
          this.isLocal && (zO.p.TransformNormalToRef(OO, this._emitterWorldMatrix, zO.k.mG[0]), OO = zO.k.mG[0]), 0 === OO.x && 0 === OO.z && (OO.x = .001), this._vertexData[LO++] = OO.x, this._vertexData[LO++] = OO.y, this._vertexData[LO++] = OO.z
        }
        this._useRampGradients && yO.remapData && (this._vertexData[LO++] = yO.remapData.x, this._vertexData[LO++] = yO.remapData.y, this._vertexData[LO++] = yO.remapData.z, this._vertexData[LO++] = yO.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === EO ? EO = this._epsilon : 1 === EO && (EO = 1 - this._epsilon), 0 === kO ? kO = this._epsilon : 1 === kO && (kO = 1 - this._epsilon)), this._vertexData[LO++] = EO, this._vertexData[LO] = kO)
      }
      _prepareParticle(OO) {}
      _createNewOnes(OO) {
        let yO;
        for (let EO = 0; EO < OO && this._particles.length !== this._capacity; EO++) {
          yO = this._createParticle(), this._particles.push(yO);
          let OO = this._createQueueStart;
          for (; OO;) OO.process(yO, this), OO = OO.nextItem;
          yO._inheritParticleInfoToSubEmitters()
        }
      }
      _update(OO) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const OO = this.emitter;
          this._emitterWorldMatrix = OO.getWorldMatrix()
        } else {
          const OO = this.emitter;
          this._emitterWorldMatrix = zO.d.Translation(OO.x, OO.y, OO.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(OO)
      }
      static _GetAttributeNamesOrOptions() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = [nO.h.PositionKind, nO.h.ColorKind, "angle", "offset", "size"];
        return OO && kO.push("cellIndex"), yO || kO.push("direction"), EO && kO.push("remapData"), kO
      }
      static _GetEffectCreationOptions() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, XO.d)(kO), OO && kO.push("particlesInfos"), yO && kO.push("logarithmicDepthConstant"), EO && (kO.push("vFogInfos"), kO.push("vFogColor")), kO
      }
      fillDefines(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, XO.n)(this, this._scene, OO), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && OO.push("#define FOG")), this._isAnimationSheetEnabled && OO.push("#define ANIMATESHEET"), this.useLogarithmicDepth && OO.push("#define LOGARITHMICDEPTH"), yO === fO.BLENDMODE_MULTIPLY && OO.push("#define BLENDMULTIPLYMODE"), this.isLocal && OO.push("#define LOCAL"), this._useRampGradients && OO.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (OO.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            OO.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            OO.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && OO.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            OO.push("#define BILLBOARDMODE_ALL")
        }
        EO && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), OO.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(OO, yO, EO) {
        yO.push(...oy._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), OO.push(...oy._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), EO.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, CO.f)(OO, this._imageProcessingConfigurationDefines), (0, CO.e)(EO, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(OO) {
        var yO;
        const EO = this._getCustomDrawWrapper(OO);
        if (EO?.effect) return EO;
        const kO = [];
        this.fillDefines(kO, OO);
        const zO = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          nO = sy.b._PrepareStringDefines(zO, kO),
          dO = nO ? sy.b.GetConfiguration(zO) : void 0;
        let BO = this._drawWrappers[zO];
        BO || (BO = this._drawWrappers[zO] = [], 0 === zO || this._renderPassObserver || (this._renderPassObserver = ((yO = this._engine)._onReleaseRenderPassObservable ?? (yO._onReleaseRenderPassObservable = new LO.c)).add((OO => {
          const yO = this._drawWrappers[OO];
          if (yO) {
            for (const OO of yO) OO?.dispose();
            delete this._drawWrappers[OO]
          }
        }))));
        let HO = BO[OO];
        HO || (HO = new YO.d(this._engine), HO.drawContext && (HO.drawContext.useInstancing = this._useInstancing), BO[OO] = HO);
        const QO = kO.join("\n");
        if (HO.defines !== QO) {
          const OO = [],
            yO = [],
            EO = [];
          this.fillUniformsAttributesAndSamplerNames(yO, OO, EO), nO && (yO.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== dO?.defines.PREPASS_LOCAL_POSITION_INDEX && yO.push("inverseEmitterWM", "geometryWorldOffset")), HO.setEffect(this._engine.createEffect("particles", {
            attributes: OO,
            uniformsNames: yO,
            samplers: EO,
            defines: QO,
            shaderLanguage: this._shaderLanguage,
            multiTarget: nO,
            indexParameters: nO ? {
              buffersCount: dO?._mrtCount ?? 0
            } : void 0
          }, this._engine), QO)
        }
        return HO
      }
      _bindGeometryRendering(OO) {
        const yO = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          EO = sy.b.GetConfiguration(yO);
        if (!EO?._defines) return;
        OO.setFloat("objectId", 0), OO.setInt("meshBlendTag", 0);
        const kO = this._scene?.activeCamera;
        if (OO.setFloat2("cameraInfo", kO?.minZ ?? 0, kO?.maxZ ?? 1), this.isLocal && void 0 !== EO.defines.PREPASS_LOCAL_POSITION_INDEX) {
          OO.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const yO = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || zO.p.ZeroReadOnly, zO.k.mG[0]);
          OO.setVector3("geometryWorldOffset", yO)
        }
      }
      animate() {
        let OO, yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!yO && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (yO ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) OO = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const yO = this._calculateEmitRate();
            OO = yO * this._scaledUpdateSpeed | 0, this._newPartsExcess += yO * this._scaledUpdateSpeed - OO
          }
          if (this._newPartsExcess > 1 && (OO += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? OO = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(OO), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !yO) {
            let OO = 0;
            for (let yO = 0; yO < this._particles.length; yO++) {
              const EO = this._particles[yO];
              this._appendParticleVertices(OO, EO), OO += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const OO = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  yO = this._particles.length;
                yO < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, yO * OO, this._fixedCapacityHighWaterMark * OO), this._fixedCapacityHighWaterMark = yO, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const OO = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * OO), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let OO = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const yO = this._actualFrame / this.targetStopDuration;
          kO.l.GetCurrentGradient(yO, this._emitRateGradients, ((yO, EO, kO) => {
            yO !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = EO.getFactor(), this._currentEmitRateGradient = yO), OO = (0, tO.h)(this._currentEmitRate1, this._currentEmitRate2, kO)
          }))
        }
        return OO
      }
      _appendParticleVertices(OO, yO) {
        this._appendParticleVertex(OO++, yO, 0, 0), this._useInstancing || (this._appendParticleVertex(OO++, yO, 1, 0), this._appendParticleVertex(OO++, yO, 1, 1), this._appendParticleVertex(OO, yO, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !oy.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([EO.e(386).then((() => EO(67645))), EO.e(381).then((() => EO(67649)))])) : await Promise.all([EO.e(376).then((() => EO(67654))), Promise.all([EO.e(371), EO.e(708)]).then((() => EO(67663)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== fO.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(fO.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(fO.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(OO) {
        const yO = this._getWrapper(OO),
          EO = yO.effect,
          kO = this._engine;
        kO.enableEffect(yO);
        const LO = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        EO.setTexture("diffuseSampler", this.particleTexture), EO.setMatrix("view", LO);
        const nO = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (EO.setMatrix("projection", nO), this._isAnimationSheetEnabled && this.particleTexture) {
          const OO = this.particleTexture.getBaseSize();
          EO.setFloat3("particlesInfos", this.spriteCellWidth / OO.width, this.spriteCellHeight / OO.height, this.spriteCellWidth / OO.width)
        }
        if (EO.setVector2("translationPivot", this.translationPivot), EO.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const OO = this._scene.activeCamera;
          EO.setVector3("eyePosition", OO.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), EO.setTexture("rampSampler", this._rampGradientsTexture));
        const dO = EO.defines;
        this._scene && ((0, XO.g)(EO, this, this._scene), this.applyFog && (0, aO.j)(this._scene, void 0, EO)), dO.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (LO.invertToRef(zO.k.Matrix[0]), EO.setMatrix("invView", zO.k.Matrix[0])), EO._multiTarget && this._bindGeometryRendering(EO), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? kO.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, EO) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, EO)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? kO.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, EO) : kO.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, EO), this.useLogarithmicDepth && this._scene && (0, aO.p)(dO, EO, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(EO), this._setEngineBasedOnBlendMode(OO), EO._multiTarget && sy.b._BindZeroAlphaDiscard(kO, EO);
        let BO = !1;
        try {
          sy.b._BindAttachmentsForEffect(kO, EO) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(EO), this._useInstancing ? this._scene?.forceWireframe ? kO.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : kO.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? kO.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : kO.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), BO = !0)
        } finally {
          sy.b._RestoreAttachments(kO)
        }
        return BO ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const OO = this._engine;
        let yO;
        return OO.setState && (OO.setState(!1), this.forceDepthWrite && OO.setDepthWrite(!0)), yO = this.blendMode === fO.BLENDMODE_MULTIPLYADD ? this._render(fO.BLENDMODE_MULTIPLY) + this._render(fO.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), yO
      }
      _onDispose() {}
      dispose() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), OO && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), OO && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(yO, EO), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const OO = this._scene.IG.indexOf(this);
          OO > -1 && this._scene.IG.splice(OO, 1), this._scene._activeParticleSystems.dispose()
        }
        this.T_.notifyObservers(this), this.T_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    oy.ForceGLSL = !1;
    var iy, ly = EO(42246);
    ! function(OO) {
      OO[OO.ATTACHED = 0] = "ATTACHED", OO[OO.END = 1] = "END"
    }(iy || (iy = {}));
    class Ty {
      constructor(OO) {
        if (this.particleSystem = OO, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !OO.emitter || !OO.emitter.dispose) {
          const yO = (0, ly.c)("BABYLON.AbstractMesh");
          OO.emitter = new yO("SubemitterSystemEmitter", OO.p_()), OO._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let OO = this.particleSystem.emitter;
        if (OO) {
          if (OO instanceof zO.p) OO = OO.clone();
          else if (-1 !== OO.getClassName().indexOf("Mesh")) {
            OO = new((0, ly.c)("BABYLON.Mesh"))("", OO.p_()), OO.isVisible = !1
          }
        } else OO = new zO.p;
        const yO = new Ty(this.particleSystem.clone(this.particleSystem.name, OO));
        return yO.particleSystem.name += "Clone", yO.type = this.type, yO.inheritDirection = this.inheritDirection, yO.inheritedVelocityAmount = this.inheritedVelocityAmount, yO.particleSystem._disposeEmitterOnDispose = !0, yO.particleSystem.disposeOnStop = !0, yO
      }
      serialize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = {};
        return yO.type = this.type, yO.inheritDirection = this.inheritDirection, yO.inheritedVelocityAmount = this.inheritedVelocityAmount, yO.particleSystem = this.particleSystem.serialize(OO), yO
      }
      static _ParseParticleSystem(OO, yO, EO) {
        throw (0, uO.n)("ParseParticle")
      }
      static Parse(OO, yO, EO) {
        const kO = OO.particleSystem,
          LO = new Ty(Ty._ParseParticleSystem(kO, yO, EO, !0));
        return LO.type = OO.type, LO.inheritDirection = OO.inheritDirection, LO.inheritedVelocityAmount = OO.inheritedVelocityAmount, LO.particleSystem._isSubEmitter = !0, LO
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var uy = EO(42122),
      qy = EO(42284);
    const xy = () => {};
    class Ny {
      constructor() {
        this.particlePositionGenerator = xy, this.particleDestinationGenerator = xy, this.particleDirectionGenerator = xy
      }
      startDirectionFunction(OO, yO, EO, kO) {
        const LO = zO.k.mG[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== xy) this.particleDirectionGenerator(-1, EO, LO);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== xy) {
          this.particleDestinationGenerator(-1, EO, LO);
          const OO = zO.k.mG[1];
          LO.subtractToRef(EO.position, OO), OO.scaleToRef(1 / EO.lifeTime, LO)
        } else LO.set(0, 0, 0);
        kO ? yO.bS(LO) : zO.p.TransformNormalToRef(LO, OO, yO)
      }
      startPositionFunction(OO, yO, EO, kO) {
        const LO = zO.k.mG[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== xy ? this.particlePositionGenerator(-1, EO, LO) : LO.set(0, 0, 0), kO ? yO.bS(LO) : zO.p.TransformCoordinatesToRef(LO, OO, yO)
      }
      clone() {
        const OO = new Ny;
        return VO.d.DeepCopy(this, OO), OO
      }
      applyToShader(OO) {}
      buildUniformLayout(OO) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const OO = {};
        return OO.type = this.getClassName(), OO.particlePositionGenerator = this.particlePositionGenerator, OO.particleDestinationGenerator = this.particleDestinationGenerator, OO
      }
      parse(OO) {
        OO.particlePositionGenerator && (this.particlePositionGenerator = OO.particlePositionGenerator), OO.particleDestinationGenerator && (this.particleDestinationGenerator = OO.particleDestinationGenerator)
      }
    }
    const Iy = zO.p.Zero(),
      Yy = zO.p.Zero(),
      Xy = zO.p.Zero();
    class ay {
      constructor() {
        this.strength = 0, this.position = zO.p.Zero()
      }
      _processParticle(OO, yO) {
        this.position.subtractToRef(OO.position, Iy);
        const EO = Iy.lengthSquared() + 1;
        Iy.normalize().scaleToRef(this.strength / EO, Yy), Yy.scaleToRef(yO._tempScaledUpdateSpeed, Xy), OO.direction.addInPlace(Xy)
      }
      serialize() {
        return {
          position: this.position.lEO(),
          strength: this.strength
        }
      }
    }
    const Cy = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Py extends oy {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = OO => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const yO = Math.floor(Math.random() * this._subEmitters.length);
          for (const EO of this._subEmitters[yO])
            if (1 === EO.type) {
              const yO = EO.clone();
              OO._inheritParticleInfoToSubEmitter(yO), yO.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(yO.particleSystem), yO.particleSystem.start()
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
      set flowMap(OO) {
        this._flowMap !== OO && (this._flowMap = OO, this._flowMapUpdate && (jy(this._flowMapUpdate), this._flowMapUpdate = null), OO && (this._flowMapUpdate = {
          process: OO => {
            const yO = this.p_()?.getTransformMatrix();
            this._flowMap._processParticle(OO, this.flowMapStrength * this._tempScaledUpdateSpeed, yO)
          },
          previousItem: null,
          nextItem: null
        }, my(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(OO) {
        super.addAttractor(OO), 1 === this._attractors.length && (this._attractorUpdate = {
          process: OO => {
            for (const yO of this._attractors) yO._processParticle(OO, this)
          },
          previousItem: null,
          nextItem: null
        }, my(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(OO) {
        super.removeAttractor(OO), 0 === this._attractors.length && this._attractorUpdate && jy(this._attractorUpdate)
      }
      start() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(OO)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const OO of this.subEmitters) OO instanceof Py ? this._subEmitters.push([new Ty(OO)]) : OO instanceof Ty ? this._subEmitters.push([OO]) : OO instanceof Array && this._subEmitters.push(OO)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const OO of this.activeSubSystems) OO.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const OO = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== OO && this._rootParticleSystem.activeSubSystems.splice(OO, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(OO) {
        OO && this._stopSubEmitters()
      }
      _prepareParticle(OO) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const yO = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          OO._properties.attachedSubEmitters = [];
          for (const EO of yO)
            if (0 === EO.type) {
              const yO = EO.clone();
              OO._properties.attachedSubEmitters.push(yO), yO.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), OO && this.particles)
          for (const EO of this.particles)
            if (EO._properties.attachedSubEmitters)
              for (let OO = EO._properties.attachedSubEmitters.length - 1; OO >= 0; OO -= 1) EO._properties.attachedSubEmitters[OO].dispose();
        if (yO && this.activeSubSystems)
          for (let EO = this.activeSubSystems.length - 1; EO >= 0; EO -= 1) this.activeSubSystems[EO].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let OO = 0; OO < this._subEmitters.length; OO++)
            for (const yO of this._subEmitters[OO]) yO.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(OO, yO, EO, kO) {
        let LO;
        LO = EO instanceof uy.e ? null : EO;
        const nO = (0, ly.c)("BABYLON.Texture");
        if (nO && LO)
          if (OO.texture) yO.particleTexture = nO.Parse(OO.texture, LO, kO);
          else if (OO.textureName) {
          const EO = OO.textureSettings;
          if (yO.particleTexture = new nO(kO + OO.textureName, LO, !1, void 0 === OO.invertY || OO.invertY, EO ? EO.samplingMode : void 0), yO.particleTexture.name = OO.textureName, EO) {
            const OO = yO.particleTexture;
            for (const yO of Cy) void 0 !== EO[yO] && (OO[yO] = EO[yO])
          }
        }
        if (OO.emitterId || 0 === OO.emitterId || void 0 !== OO.emitter ? (OO.emitterId || 0 === OO.emitterId) && LO ? (yO.emitter = LO.getLastMeshById(OO.emitterId), yO.emitter || (yO.emitter = zO.p.Zero())) : yO.emitter = zO.p.FromArray(OO.emitter) : yO.emitter = zO.p.Zero(), yO.isLocal = !!OO.isLocal, void 0 !== OO.renderingGroupId && (yO.renderingGroupId = OO.renderingGroupId), void 0 !== OO.isBillboardBased && (yO.isBillboardBased = OO.isBillboardBased), void 0 !== OO.billboardMode && (yO.billboardMode = OO.billboardMode), void 0 !== OO.useLogarithmicDepth && (yO.useLogarithmicDepth = OO.useLogarithmicDepth), OO.animations) {
          for (let EO = 0; EO < OO.animations.length; EO++) {
            const kO = OO.animations[EO],
              LO = (0, ly.c)("BABYLON.Animation");
            LO && yO.animations.push(LO.Parse(kO))
          }
          yO.beginAnimationOnStart = OO.beginAnimationOnStart, yO.beginAnimationFrom = OO.beginAnimationFrom, yO.beginAnimationTo = OO.beginAnimationTo, yO.beginAnimationLoop = OO.beginAnimationLoop
        }
        if (OO.autoAnimate && LO && LO.beginAnimation(yO, OO.autoAnimateFrom, OO.autoAnimateTo, OO.autoAnimateLoop, OO.autoAnimateSpeed || 1), yO.startDelay = 0 | OO.startDelay, yO.minAngularSpeed = OO.minAngularSpeed, yO.maxAngularSpeed = OO.maxAngularSpeed, yO.minSize = OO.minSize, yO.maxSize = OO.maxSize, OO.minScaleX && (yO.minScaleX = OO.minScaleX, yO.maxScaleX = OO.maxScaleX, yO.minScaleY = OO.minScaleY, yO.maxScaleY = OO.maxScaleY), void 0 !== OO.preWarmCycles && (yO.preWarmCycles = OO.preWarmCycles, yO.preWarmStepOffset = OO.preWarmStepOffset), void 0 !== OO.minInitialRotation && (yO.minInitialRotation = OO.minInitialRotation, yO.maxInitialRotation = OO.maxInitialRotation), yO.minLifeTime = OO.minLifeTime, yO.maxLifeTime = OO.maxLifeTime, yO.minEmitPower = OO.minEmitPower, yO.maxEmitPower = OO.maxEmitPower, yO.emitRate = OO.emitRate, yO.gravity = zO.p.FromArray(OO.gravity), OO.noiseStrength && (yO.noiseStrength = zO.p.FromArray(OO.noiseStrength)), yO.color1 = QO.e.FromArray(OO.color1), yO.color2 = QO.e.FromArray(OO.color2), yO.colorDead = QO.e.FromArray(OO.colorDead), yO.updateSpeed = OO.updateSpeed, yO.targetStopDuration = OO.targetStopDuration, yO.blendMode = OO.blendMode, OO.colorGradients)
          for (const zO of OO.colorGradients) yO.addColorGradient(zO.gradient, QO.e.FromArray(zO.color1), zO.color2 ? QO.e.FromArray(zO.color2) : void 0);
        if (OO.rampGradients) {
          for (const EO of OO.rampGradients) yO.addRampGradient(EO.gradient, QO.d.FromArray(EO.color));
          yO.useRampGradients = OO.useRampGradients
        }
        if (OO.colorRemapGradients)
          for (const zO of OO.colorRemapGradients) yO.addColorRemapGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.alphaRemapGradients)
          for (const zO of OO.alphaRemapGradients) yO.addAlphaRemapGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.sizeGradients)
          for (const zO of OO.sizeGradients) yO.addSizeGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.angularSpeedGradients)
          for (const zO of OO.angularSpeedGradients) yO.addAngularSpeedGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.velocityGradients)
          for (const zO of OO.velocityGradients) yO.addVelocityGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.dragGradients)
          for (const zO of OO.dragGradients) yO.addDragGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.emitRateGradients)
          for (const zO of OO.emitRateGradients) yO.addEmitRateGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.startSizeGradients)
          for (const zO of OO.startSizeGradients) yO.addStartSizeGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.lifeTimeGradients)
          for (const zO of OO.lifeTimeGradients) yO.addLifeTimeGradient(zO.gradient, void 0 !== zO.factor1 ? zO.factor1 : zO.factor, zO.factor2);
        if (OO.limitVelocityGradients) {
          for (const EO of OO.limitVelocityGradients) yO.addLimitVelocityGradient(EO.gradient, void 0 !== EO.factor1 ? EO.factor1 : EO.factor, EO.factor2);
          yO.limitVelocityDamping = OO.limitVelocityDamping
        }
        if (OO.noiseTexture && LO) {
          const EO = (0, ly.c)("BABYLON.ProceduralTexture");
          yO.noiseTexture = EO.Parse(OO.noiseTexture, LO, kO)
        }
        let dO;
        if (OO.particleEmitterType) {
          switch (OO.particleEmitterType.type) {
            case "SphereParticleEmitter":
              dO = new bO;
              break;
            case "SphereDirectedParticleEmitter":
              dO = new DO;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              dO = new KO;
              break;
            case "ConeDirectedParticleEmitter":
              dO = new cO;
              break;
            case "CylinderParticleEmitter":
              dO = new UO;
              break;
            case "CylinderDirectedParticleEmitter":
              dO = new RO;
              break;
            case "HemisphericParticleEmitter":
              dO = new wO;
              break;
            case "PointParticleEmitter":
              dO = new gO;
              break;
            case "MeshParticleEmitter":
              dO = new FO;
              break;
            case "CustomParticleEmitter":
              dO = new Ny;
              break;
            default:
              dO = new hO.e
          }
          dO.parse(OO.particleEmitterType, LO)
        } else dO = new hO.e, dO.parse(OO, LO);
        yO.particleEmitterType = dO, yO.startSpriteCellID = OO.startSpriteCellID, yO.endSpriteCellID = OO.endSpriteCellID, yO.spriteCellLoop = OO.spriteCellLoop ?? !0, yO.spriteCellWidth = OO.spriteCellWidth, yO.spriteCellHeight = OO.spriteCellHeight, yO.spriteCellChangeSpeed = OO.spriteCellChangeSpeed, yO.spriteRandomStartCell = OO.spriteRandomStartCell, yO.disposeOnStop = OO.disposeOnStop ?? !1, yO.manualEmitCount = OO.manualEmitCount ?? -1
      }
      static Parse(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          LO = arguments.length > 4 ? arguments[4] : void 0;
        const nO = OO.name;
        let dO, BO, HO = null,
          hO = null;
        if (yO instanceof uy.e ? dO = yO : (BO = yO, dO = BO.IU()), OO.customShader && (0, uO.d)(dO.createEffectForParticles)) {
          hO = OO.customShader;
          const yO = hO.shaderOptions.defines.length > 0 ? hO.shaderOptions.defines.join("\n") : "";
          HO = dO.createEffectForParticles(hO.shaderPath.fragmentElement, hO.shaderOptions.uniforms, hO.shaderOptions.samplers, yO)
        }
        const VO = new Py(nO, LO || OO.capacity, yO, HO, OO.isAnimationSheetEnabled);
        if (VO.customShader = hO, VO._rootUrl = EO, OO.id && (VO.id = OO.id), OO.subEmitters) {
          VO.subEmitters = [];
          for (const kO of OO.subEmitters) {
            const OO = [];
            for (const LO of kO) OO.push(Ty.Parse(LO, yO, EO));
            VO.subEmitters.push(OO)
          }
        }
        if (OO.attractors)
          for (const QO of OO.attractors) {
            const OO = new ay;
            OO.position = zO.p.FromArray(QO.position), OO.strength = QO.strength, VO.addAttractor(OO)
          }
        return Py._Parse(OO, VO, yO, EO), OO.textureMask && (VO.textureMask = QO.e.FromArray(OO.textureMask)), OO.worldOffset && (VO.worldOffset = zO.p.FromArray(OO.worldOffset)), OO.preventAutoStart && (VO.preventAutoStart = OO.preventAutoStart), OO.metadata && (VO.metadata = OO.metadata), kO || VO.preventAutoStart || VO.start(), VO
      }
      serialize() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = {};
        if (Py._Serialize(yO, this, OO), yO.textureMask = this.textureMask.lEO(), yO.customShader = this.customShader, yO.preventAutoStart = this.preventAutoStart, yO.worldOffset = this.worldOffset.lEO(), this.metadata && (yO.metadata = this.metadata), this.subEmitters) {
          yO.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const EO of this._subEmitters) {
            const kO = [];
            for (const yO of EO) yO.particleSystem.doNotSerialize || kO.push(yO.serialize(OO));
            yO.subEmitters.push(kO)
          }
        }
        if (this._attractors && this._attractors.length) {
          yO.attractors = [];
          for (const OO of this._attractors) yO.attractors.push(OO.serialize())
        }
        return yO
      }
      static _Serialize(OO, yO, EO) {
        if (OO.name = yO.name, OO.id = yO.id, OO.capacity = yO.getCapacity(), OO.disposeOnStop = yO.disposeOnStop, OO.manualEmitCount = yO.manualEmitCount, yO.emitter.position) {
          const EO = yO.emitter;
          OO.emitterId = EO.id
        } else {
          const EO = yO.emitter;
          OO.emitter = EO.lEO()
        }
        if (yO.particleEmitterType && (OO.particleEmitterType = yO.particleEmitterType.serialize()), yO.particleTexture)
          if (EO) OO.texture = yO.particleTexture.serialize();
          else {
            const EO = yO.particleTexture;
            OO.textureName = yO.particleTexture.name, OO.invertY = !!EO._invertY;
            const kO = {};
            for (const OO of Cy) kO[OO] = EO[OO];
            kO.samplingMode = EO.samplingMode, OO.textureSettings = kO
          } OO.isLocal = yO.isLocal, qy.c.AppendSerializedAnimations(yO, OO), OO.beginAnimationOnStart = yO.beginAnimationOnStart, OO.beginAnimationFrom = yO.beginAnimationFrom, OO.beginAnimationTo = yO.beginAnimationTo, OO.beginAnimationLoop = yO.beginAnimationLoop, OO.startDelay = yO.startDelay, OO.renderingGroupId = yO.renderingGroupId, OO.isBillboardBased = yO.isBillboardBased, OO.billboardMode = yO.billboardMode, OO.minAngularSpeed = yO.minAngularSpeed, OO.maxAngularSpeed = yO.maxAngularSpeed, OO.minSize = yO.minSize, OO.maxSize = yO.maxSize, OO.minScaleX = yO.minScaleX, OO.maxScaleX = yO.maxScaleX, OO.minScaleY = yO.minScaleY, OO.maxScaleY = yO.maxScaleY, OO.minEmitPower = yO.minEmitPower, OO.maxEmitPower = yO.maxEmitPower, OO.minLifeTime = yO.minLifeTime, OO.maxLifeTime = yO.maxLifeTime, OO.emitRate = yO.emitRate, OO.gravity = yO.gravity.lEO(), OO.noiseStrength = yO.noiseStrength.lEO(), OO.color1 = yO.color1.lEO(), OO.color2 = yO.color2.lEO(), OO.colorDead = yO.colorDead.lEO(), OO.updateSpeed = yO.updateSpeed, OO.targetStopDuration = yO.targetStopDuration, OO.blendMode = yO.blendMode, OO.preWarmCycles = yO.preWarmCycles, OO.preWarmStepOffset = yO.preWarmStepOffset, OO.minInitialRotation = yO.minInitialRotation, OO.maxInitialRotation = yO.maxInitialRotation, OO.startSpriteCellID = yO.startSpriteCellID, OO.spriteCellLoop = yO.spriteCellLoop, OO.endSpriteCellID = yO.endSpriteCellID, OO.spriteCellChangeSpeed = yO.spriteCellChangeSpeed, OO.spriteCellWidth = yO.spriteCellWidth, OO.spriteCellHeight = yO.spriteCellHeight, OO.spriteRandomStartCell = yO.spriteRandomStartCell, OO.isAnimationSheetEnabled = yO.isAnimationSheetEnabled, OO.useLogarithmicDepth = yO.useLogarithmicDepth;
        const kO = yO.getColorGradients();
        if (kO) {
          OO.colorGradients = [];
          for (const yO of kO) {
            const EO = {
              gradient: yO.gradient,
              color1: yO.color1.lEO()
            };
            yO.color2 ? EO.color2 = yO.color2.lEO() : EO.color2 = yO.color1.lEO(), OO.colorGradients.push(EO)
          }
        }
        const LO = yO.getRampGradients();
        if (LO) {
          OO.rampGradients = [];
          for (const yO of LO) {
            const EO = {
              gradient: yO.gradient,
              color: yO.color.lEO()
            };
            OO.rampGradients.push(EO)
          }
          OO.useRampGradients = yO.useRampGradients
        }
        const zO = yO.getColorRemapGradients();
        if (zO) {
          OO.colorRemapGradients = [];
          for (const yO of zO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.colorRemapGradients.push(EO)
          }
        }
        const nO = yO.getAlphaRemapGradients();
        if (nO) {
          OO.alphaRemapGradients = [];
          for (const yO of nO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.alphaRemapGradients.push(EO)
          }
        }
        const dO = yO.getSizeGradients();
        if (dO) {
          OO.sizeGradients = [];
          for (const yO of dO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.sizeGradients.push(EO)
          }
        }
        const BO = yO.getAngularSpeedGradients();
        if (BO) {
          OO.angularSpeedGradients = [];
          for (const yO of BO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.angularSpeedGradients.push(EO)
          }
        }
        const HO = yO.getVelocityGradients();
        if (HO) {
          OO.velocityGradients = [];
          for (const yO of HO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.velocityGradients.push(EO)
          }
        }
        const QO = yO.getDragGradients();
        if (QO) {
          OO.dragGradients = [];
          for (const yO of QO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.dragGradients.push(EO)
          }
        }
        const hO = yO.getEmitRateGradients();
        if (hO) {
          OO.emitRateGradients = [];
          for (const yO of hO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.emitRateGradients.push(EO)
          }
        }
        const VO = yO.getStartSizeGradients();
        if (VO) {
          OO.startSizeGradients = [];
          for (const yO of VO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.startSizeGradients.push(EO)
          }
        }
        const tO = yO.getLifeTimeGradients();
        if (tO) {
          OO.lifeTimeGradients = [];
          for (const yO of tO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.lifeTimeGradients.push(EO)
          }
        }
        const gO = yO.getLimitVelocityGradients();
        if (gO) {
          OO.limitVelocityGradients = [];
          for (const yO of gO) {
            const EO = {
              gradient: yO.gradient,
              factor1: yO.factor1
            };
            void 0 !== yO.factor2 ? EO.factor2 = yO.factor2 : EO.factor2 = yO.factor1, OO.limitVelocityGradients.push(EO)
          }
          OO.limitVelocityDamping = yO.limitVelocityDamping
        }
        yO.noiseTexture && (OO.noiseTexture = yO.noiseTexture.serialize())
      }
      clone(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = {
          ...this._customWrappers
        };
        let LO = null;
        const zO = this._engine;
        if ((0, uO.d)(zO.createEffectForParticles) && null != this.customShader) {
          LO = this.customShader;
          const OO = LO.shaderOptions.defines.length > 0 ? LO.shaderOptions.defines.join("\n") : "",
            yO = zO.createEffectForParticles(LO.shaderPath.fragmentElement, LO.shaderOptions.uniforms, LO.shaderOptions.samplers, OO);
          kO[0] ? kO[0].effect = yO : this.setCustomEffect(yO, 0)
        }
        const nO = this.serialize(EO),
          dO = !1 === EO && this.particleTexture ? this.particleTexture.clone() : null;
        dO && (nO.textureName = void 0);
        const BO = Py.Parse(nO, this._scene || this._engine, this._rootUrl);
        return BO.name = OO, BO.customShader = LO, BO._customWrappers = kO, dO && (BO.particleTexture = dO), void 0 === yO && (yO = this.emitter), this.noiseTexture && (BO.noiseTexture = this.noiseTexture.clone()), BO.emitter = yO, this.preventAutoStart || BO.start(), BO
      }
    }
    Py.BILLBOARDMODE_Y = 2, Py.BILLBOARDMODE_ALL = 7, Py.BILLBOARDMODE_STRETCHED = 8, Py.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let ry = !1;
    ry || (ry = !0, Ty._ParseParticleSystem = Py.Parse)
  },
  65116: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SkyMaterial: () => RO,
      _MaxColorValueForRenderTarget: () => UO
    });
    var kO = EO(42254),
      LO = EO(42259),
      zO = EO(42284),
      nO = EO(42652),
      dO = EO(42543),
      BO = EO(42615),
      HO = EO(65091),
      QO = EO(44422),
      hO = EO(42346),
      VO = EO(42246),
      tO = EO(42635),
      gO = EO(42623),
      wO = EO(42601),
      bO = EO(42592);
    class DO extends dO.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function UO(OO) {
      switch (OO) {
        case HO.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case HO.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let RO = (() => {
      var OO;
      let yO, dO, HO, VO, RO, KO, cO, FO, fO, GO, ZO, vO, JO, pO, mO, jO = BO.c,
        sO = [],
        oO = [],
        iO = [],
        lO = [],
        TO = [],
        uO = [],
        qO = [],
        xO = [],
        NO = [],
        IO = [],
        YO = [],
        XO = [],
        aO = [],
        CO = [],
        PO = [],
        rO = [],
        WO = [],
        AO = [],
        eO = [],
        SO = [],
        MO = [],
        Oy = [],
        yy = [],
        Ey = [],
        ky = [],
        Ly = [],
        zy = [],
        ny = [],
        dy = [],
        By = [];
      return OO = class extends jO {
        constructor(OO, yO) {
          super(OO, yO, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, kO.p)(this, sO, 1), this.turbidity = ((0, kO.p)(this, oO), (0, kO.p)(this, iO, 10)), this.rayleigh = ((0, kO.p)(this, lO), (0, kO.p)(this, TO, 2)), this.mieCoefficient = ((0, kO.p)(this, uO), (0, kO.p)(this, qO, .005)), this.mieDirectionalG = ((0, kO.p)(this, xO), (0, kO.p)(this, NO, .8)), this.distance = ((0, kO.p)(this, IO), (0, kO.p)(this, YO, 500)), this.inclination = ((0, kO.p)(this, XO), (0, kO.p)(this, aO, .49)), this.azimuth = ((0, kO.p)(this, CO), (0, kO.p)(this, PO, .25)), this.sunPosition = ((0, kO.p)(this, rO), (0, kO.p)(this, WO, new nO.m(0, 100, 0))), this.useSunPosition = ((0, kO.p)(this, AO), (0, kO.p)(this, eO, !1)), this.cameraOffset = ((0, kO.p)(this, SO), (0, kO.p)(this, MO, nO.m.Zero())), this.up = ((0, kO.p)(this, Oy), (0, kO.p)(this, yy, nO.m.Up())), this.dithering = ((0, kO.p)(this, Ey), (0, kO.p)(this, ky, !1)), this.rawHdrOutput = ((0, kO.p)(this, Ly), (0, kO.p)(this, zy, !1)), this.cloudiness = ((0, kO.p)(this, ny), (0, kO.p)(this, dy, 0)), this._cameraPosition = ((0, kO.p)(this, By), nO.m.Zero()), this._skyOrientation = new nO.f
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
        isReadyForSubMesh(yO, EO) {
          const kO = EO._drawWrapper;
          if (this.isFrozen && kO.effect && kO._wasPreviouslyReady) return !0;
          EO.materialDefines || (EO.materialDefines = new DO);
          const LO = EO.materialDefines,
            zO = this.p_();
          if (this._isReadyForSubMesh(EO)) return !0;
          if ((0, bO.cb)(yO, zO, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, LO, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, bO.Q)(yO, LO, !0, !1), LO.IMAGEPROCESSINGPOSTPROCESS !== zO.imageProcessingConfiguration.applyByPostProcess && LO.markAsMiscDirty(), LO.DITHER !== this.dithering && LO.markAsMiscDirty(), LO.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && LO.markAsMiscDirty(), LO.isDirty) {
            LO.markAsProcessed(), zO.resetCachedMaterial();
            const yO = new gO.e;
            LO.FOG && yO.addFallback(1, "FOG"), LO.IMAGEPROCESSINGPOSTPROCESS = zO.imageProcessingConfiguration.applyByPostProcess, LO.DITHER = this.dithering, LO.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const kO = [QO.e.PositionKind];
            LO.VERTEXCOLOR && kO.push(QO.e.ColorKind);
            const nO = "sky",
              dO = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, wO.d)(dO);
            const BO = LO.toString();
            EO.setEffect(zO.IU().createEffect(nO, {
              attributes: kO,
              uniformsNames: dO,
              uniformBuffersNames: [],
              samplers: [],
              defines: BO,
              fallbacks: yO,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: OO._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, zO.IU()), LO, this._materialContext)
          }
          return !(!EO.effect || !EO.effect.isReady()) && (LO._renderId = zO.getRenderId(), kO._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(OO, yO, EO) {
          const kO = this.p_(),
            LO = EO.materialDefines;
          if (!LO) return;
          const zO = EO.effect;
          if (!zO) return;
          this._activeEffect = zO, this.bindOnlyWorldMatrix(OO), this._activeEffect.setMatrix("viewProjection", kO.getTransformMatrix()), this._mustRebind(kO, zO, EO) && ((0, wO.g)(zO, this, kO), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, bO.p)(LO, zO, kO)), kO.fogEnabled && yO.applyFog && kO.fogMode !== hO.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", kO.getViewMatrix()), (0, bO.j)(kO, yO, this._activeEffect, this.rawHdrOutput);
          const dO = kO.activeCamera;
          if (dO) {
            const OO = dO.getWorldMatrix();
            this._cameraPosition.x = OO.m[12], this._cameraPosition.y = OO.m[13], this._cameraPosition.z = OO.m[14], this._activeEffect.setVector3("cameraPosition", nO.i.mG[0].bS(this._cameraPosition).pkO(kO.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const OO = kO.IU()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", UO(OO?.texture?.type))
          }
          if (!this.useSunPosition) {
            const OO = Math.PI * (this.inclination - .5),
              yO = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(yO) * Math.cos(OO), this.sunPosition.y = this.distance * Math.sin(-OO), this.sunPosition.z = this.distance * Math.sin(yO) * Math.cos(OO), nO.f.FromUnitVectorsToRef(nO.m.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(yO, this._activeEffect, EO)
        }
        getAnimatables() {
          return []
        }
        dispose(OO) {
          super.dispose(OO)
        }
        clone(yO) {
          return zO.c.Clone((() => new OO(yO, this.p_())), this)
        }
        serialize() {
          const OO = super.serialize();
          return OO.customType = "BABYLON.SkyMaterial", OO
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(yO, EO, kO) {
          return zO.c.Parse((() => new OO(yO.name, EO)), yO, EO, kO)
        }
      }, (() => {
        const EO = "function" === typeof Symbol && Symbol.metadata ? Object.create(jO[Symbol.metadata] ?? null) : void 0;
        yO = [(0, LO.O)()], dO = [(0, LO.O)()], HO = [(0, LO.O)()], VO = [(0, LO.O)()], RO = [(0, LO.O)()], KO = [(0, LO.O)()], cO = [(0, LO.O)()], FO = [(0, LO.O)()], fO = [(0, LO.N)()], GO = [(0, LO.O)()], ZO = [(0, LO.N)()], vO = [(0, LO.N)()], JO = [(0, LO.O)()], pO = [(0, LO.O)()], mO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: OO => "luminance" in OO,
            get: OO => OO.luminance,
            set: (OO, yO) => {
              OO.luminance = yO
            }
          },
          metadata: EO
        }, sO, oO), (0, kO.l)(null, null, dO, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: OO => "turbidity" in OO,
            get: OO => OO.turbidity,
            set: (OO, yO) => {
              OO.turbidity = yO
            }
          },
          metadata: EO
        }, iO, lO), (0, kO.l)(null, null, HO, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: OO => "rayleigh" in OO,
            get: OO => OO.rayleigh,
            set: (OO, yO) => {
              OO.rayleigh = yO
            }
          },
          metadata: EO
        }, TO, uO), (0, kO.l)(null, null, VO, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: OO => "mieCoefficient" in OO,
            get: OO => OO.mieCoefficient,
            set: (OO, yO) => {
              OO.mieCoefficient = yO
            }
          },
          metadata: EO
        }, qO, xO), (0, kO.l)(null, null, RO, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: OO => "mieDirectionalG" in OO,
            get: OO => OO.mieDirectionalG,
            set: (OO, yO) => {
              OO.mieDirectionalG = yO
            }
          },
          metadata: EO
        }, NO, IO), (0, kO.l)(null, null, KO, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: OO => "distance" in OO,
            get: OO => OO.distance,
            set: (OO, yO) => {
              OO.distance = yO
            }
          },
          metadata: EO
        }, YO, XO), (0, kO.l)(null, null, cO, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: OO => "inclination" in OO,
            get: OO => OO.inclination,
            set: (OO, yO) => {
              OO.inclination = yO
            }
          },
          metadata: EO
        }, aO, CO), (0, kO.l)(null, null, FO, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: OO => "azimuth" in OO,
            get: OO => OO.azimuth,
            set: (OO, yO) => {
              OO.azimuth = yO
            }
          },
          metadata: EO
        }, PO, rO), (0, kO.l)(null, null, fO, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: OO => "sunPosition" in OO,
            get: OO => OO.sunPosition,
            set: (OO, yO) => {
              OO.sunPosition = yO
            }
          },
          metadata: EO
        }, WO, AO), (0, kO.l)(null, null, GO, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: OO => "useSunPosition" in OO,
            get: OO => OO.useSunPosition,
            set: (OO, yO) => {
              OO.useSunPosition = yO
            }
          },
          metadata: EO
        }, eO, SO), (0, kO.l)(null, null, ZO, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: OO => "cameraOffset" in OO,
            get: OO => OO.cameraOffset,
            set: (OO, yO) => {
              OO.cameraOffset = yO
            }
          },
          metadata: EO
        }, MO, Oy), (0, kO.l)(null, null, vO, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: OO => "up" in OO,
            get: OO => OO.up,
            set: (OO, yO) => {
              OO.up = yO
            }
          },
          metadata: EO
        }, yy, Ey), (0, kO.l)(null, null, JO, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: OO => "dithering" in OO,
            get: OO => OO.dithering,
            set: (OO, yO) => {
              OO.dithering = yO
            }
          },
          metadata: EO
        }, ky, Ly), (0, kO.l)(null, null, pO, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: OO => "rawHdrOutput" in OO,
            get: OO => OO.rawHdrOutput,
            set: (OO, yO) => {
              OO.rawHdrOutput = yO
            }
          },
          metadata: EO
        }, zy, ny), (0, kO.l)(null, null, mO, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: OO => "cloudiness" in OO,
            get: OO => OO.cloudiness,
            set: (OO, yO) => {
              OO.cloudiness = yO
            }
          },
          metadata: EO
        }, dy, By), EO && Object.defineProperty(OO, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: EO
        })
      })(), OO._ShaderLoader = new tO.b((() => [EO.e(377).then((() => EO(67667))), EO.e(372).then((() => EO(67672)))]), (() => [EO.e(387).then((() => EO(67675))), EO.e(382).then((() => EO(67680)))])), OO
    })();
    (0, VO.d)("BABYLON.SkyMaterial", RO)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);