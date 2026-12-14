export const id = 390;
export const ids = [390];
export const modules = {
  65540: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(42718),
      HY = bY(65544);
    class vY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = bY, this.PlY = [], this._maxBlockCapacity = QY || 64, this._selectionContent = new lY.e(1024), this._creationFunc = YY
      }
      update(YY, QY, bY) {
        HY.d._CreateBlocks(YY, QY, bY, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      llY(YY) {
        for (let QY = 0; QY < this.blocks.length; QY++) {
          this.blocks[QY].addEntry(YY)
        }
      }
      glY(YY) {
        for (let QY = 0; QY < this.blocks.length; QY++) {
          this.blocks[QY].removeEntry(YY)
        }
      }
      select(YY, QY) {
        this._selectionContent.reset();
        for (let bY = 0; bY < this.blocks.length; bY++) {
          this.blocks[bY].select(YY, this._selectionContent, QY)
        }
        return QY ? this._selectionContent.concat(this.PlY) : this._selectionContent.concatWithNoDuplicate(this.PlY), this._selectionContent
      }
      intersects(YY, QY, bY) {
        this._selectionContent.reset();
        for (let lY = 0; lY < this.blocks.length; lY++) {
          this.blocks[lY].intersects(YY, QY, this._selectionContent, bY)
        }
        return bY ? this._selectionContent.concat(this.PlY) : this._selectionContent.concatWithNoDuplicate(this.PlY), this._selectionContent
      }
      intersectsRay(YY) {
        this._selectionContent.reset();
        for (let QY = 0; QY < this.blocks.length; QY++) {
          this.blocks[QY].intersectsRay(YY, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.PlY), this._selectionContent
      }
    }
    vY.CreationFuncForMeshes = (YY, QY) => {
      const bY = YY.x_();
      !YY.isBlocked && bY.boundingBox.intersectsMinMax(QY.abY, QY.MbY) && QY.entries.push(YY)
    }, vY.CreationFuncForSubMeshes = (YY, QY) => {
      YY.x_().boundingBox.intersectsMinMax(QY.abY, QY.MbY) && QY.entries.push(YY)
    }
  },
  65544: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(42582),
      HY = bY(42931);
    class vY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.entries = [], this.rlY = new Array, this._capacity = bY, this._depth = lY, this._maxDepth = HY, this._creationFunc = vY, this._minPoint = YY, this._maxPoint = QY, this.rlY.push(YY.clone()), this.rlY.push(QY.clone()), this.rlY.push(YY.clone()), this.rlY[2].x = QY.x, this.rlY.push(YY.clone()), this.rlY[3].y = QY.y, this.rlY.push(YY.clone()), this.rlY[4].z = QY.z, this.rlY.push(QY.clone()), this.rlY[5].z = YY.z, this.rlY.push(QY.clone()), this.rlY[6].x = YY.x, this.rlY.push(QY.clone()), this.rlY[7].y = YY.y
      }
      get capacity() {
        return this._capacity
      }
      get abY() {
        return this._minPoint
      }
      get MbY() {
        return this._maxPoint
      }
      addEntry(YY) {
        if (this.blocks)
          for (let QY = 0; QY < this.blocks.length; QY++) {
            this.blocks[QY].addEntry(YY)
          } else this._creationFunc(YY, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(YY) {
        if (this.blocks) {
          for (let QY = 0; QY < this.blocks.length; QY++) {
            this.blocks[QY].removeEntry(YY)
          }
          return
        }
        const QY = this.entries.indexOf(YY);
        QY > -1 && this.entries.splice(QY, 1)
      }
      addEntries(YY) {
        for (let QY = 0; QY < YY.length; QY++) {
          const bY = YY[QY];
          this.addEntry(bY)
        }
      }
      select(YY, QY, bY) {
        if (HY.c.IsInFrustum(this.rlY, YY)) {
          if (this.blocks) {
            for (let lY = 0; lY < this.blocks.length; lY++) {
              this.blocks[lY].select(YY, QY, bY)
            }
            return
          }
          bY ? QY.concat(this.entries) : QY.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(YY, QY, bY, lY) {
        if (HY.c.IntersectsSphere(this._minPoint, this._maxPoint, YY, QY)) {
          if (this.blocks) {
            for (let HY = 0; HY < this.blocks.length; HY++) {
              this.blocks[HY].intersects(YY, QY, bY, lY)
            }
            return
          }
          lY ? bY.concat(this.entries) : bY.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(YY, QY) {
        if (YY.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let bY = 0; bY < this.blocks.length; bY++) {
              this.blocks[bY].intersectsRay(YY, QY)
            }
            return
          }
          QY.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        vY._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(YY, QY, bY, HY, qY, BY, VY, yY) {
        VY.blocks = new Array;
        const pY = new lY.l((QY.x - YY.x) / 2, (QY.y - YY.y) / 2, (QY.z - YY.z) / 2);
        for (let lY = 0; lY < 2; lY++)
          for (let QY = 0; QY < 2; QY++)
            for (let ZY = 0; ZY < 2; ZY++) {
              const fY = YY.add(pY.multiplyByFloats(lY, QY, ZY)),
                CY = YY.add(pY.multiplyByFloats(lY + 1, QY + 1, ZY + 1)),
                oY = new vY(fY, CY, HY, qY + 1, BY, yY);
              oY.addEntries(bY), VY.blocks.push(oY)
            }
      }
    }
  },
  65549: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY
    });
    var lY = bY(42699),
      HY = bY(42582),
      vY = bY(43037),
      qY = bY(65501),
      BY = bY(42784),
      VY = bY(42426),
      yY = bY(65540);
    class pY {
      constructor(YY) {
        this.name = BY.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new qY.w(HY.l.Zero(), new HY.l(1, 1, 1)), (YY = YY || VY.c.LastCreatedScene) && (this.KB = YY, this.KB.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.KB.getActiveSubMeshCandidates = YY => this.getActiveSubMeshCandidates(YY), this.KB.getCollidingSubMeshCandidates = (YY, QY) => this.getCollidingSubMeshCandidates(YY, QY), this.KB.getIntersectingSubMeshCandidates = (YY, QY) => this.getIntersectingSubMeshCandidates(YY, QY))
      }
      register() {
        this.KB.onMeshRemovedObservable.add((YY => {
          const QY = this.KB.selectionOctree;
          if (void 0 !== QY && null !== QY) {
            const bY = QY.PlY.indexOf(YY); - 1 !== bY && QY.PlY.splice(bY, 1)
          }
        })), this.KB.onMeshImportedObservable.add((YY => {
          const QY = this.KB.selectionOctree;
          void 0 !== QY && null !== QY && QY.llY(YY)
        }))
      }
      getActiveMeshCandidates() {
        return this.KB.WlY?.select(this.KB.frustumPlanes) || this.KB._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(YY) {
        if (YY._submeshesOctree && YY.useOctreeForRenderingSelection) {
          return YY._submeshesOctree.select(this.KB.frustumPlanes)
        }
        return this.KB._getDefaultSubMeshCandidates(YY)
      }
      getIntersectingSubMeshCandidates(YY, QY) {
        if (YY._submeshesOctree && YY.useOctreeForPicking) {
          qY.w.TransformToRef(QY, YY.getWorldMatrix(), this._tempRay);
          return YY._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.KB._getDefaultSubMeshCandidates(YY)
      }
      getCollidingSubMeshCandidates(YY, QY) {
        if (YY._submeshesOctree && YY.useOctreeForCollisions) {
          const bY = QY._velocityWorldLength + Math.max(QY._radius.x, QY._radius.y, QY._radius.z);
          return YY._submeshesOctree.intersects(QY._basePointWorld, bY)
        }
        return this.KB._getDefaultSubMeshCandidates(YY)
      }
      rebuild() {}
      dispose() {}
    }
    let ZY = !1;
    ZY || (ZY = !0, lY.i.prototype.createOrUpdateSelectionOctree = function() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        bY = this._getComponent(BY.d.NAME_OCTREE);
      bY || (bY = new pY(this), this.qJ(bY)), this.WlY || (this.WlY = new yY.d(yY.d.CreationFuncForMeshes, YY, QY));
      const lY = this.getWorldExtends();
      return this.WlY.update(lY.min, lY.max, this.meshes), this.WlY
    }, Object.defineProperty(lY.i.prototype, "selectionOctree", {
      get: function() {
        return this.WlY
      },
      enumerable: !0,
      configurable: !0
    }), vY.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const bY = this.F_();
      let lY = bY._getComponent(BY.d.NAME_OCTREE);
      lY || (lY = new pY(bY), bY.qJ(lY)), this._submeshesOctree || (this._submeshesOctree = new yY.d(yY.d.CreationFuncForSubMeshes, YY, QY)), this.computeWorldMatrix(!0);
      const HY = this.x_().boundingBox;
      return this._submeshesOctree.update(HY.minimumWorld, HY.maximumWorld, this.Gw), this._submeshesOctree
    })
  },
  65501: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => wY,
      f: () => FY,
      h: () => oY,
      k: () => CY,
      o: () => cY,
      p: () => jY,
      q: () => mY,
      r: () => rY,
      s: () => PY,
      w: () => ZY
    });
    var lY = bY(42584),
      HY = bY(42582),
      vY = bY(42592),
      qY = bY(42915),
      BY = bY(42749),
      VY = bY(42426),
      yY = bY(42813);
    const pY = {
      internalPickerForMesh: void 0
    };
    class ZY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lY.e;
        this.origin = YY, this.direction = QY, this.length = bY, this.epsilon = HY
      }
      clone() {
        return new ZY(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const lY = ZY._TmpVector3[0].TbY(YY.x - bY, YY.y - bY, YY.z - bY),
          HY = ZY._TmpVector3[1].TbY(QY.x + bY, QY.y + bY, QY.z + bY);
        let vY, qY, BY, VY, yY = 0,
          pY = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < lY.x || this.origin.x > HY.x) return !1
        } else if (vY = 1 / this.direction.x, qY = (lY.x - this.origin.x) * vY, BY = (HY.x - this.origin.x) * vY, BY === -1 / 0 && (BY = 1 / 0), qY > BY && (VY = qY, qY = BY, BY = VY), yY = Math.max(qY, yY), pY = Math.min(BY, pY), yY > pY) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < lY.y || this.origin.y > HY.y) return !1
        } else if (vY = 1 / this.direction.y, qY = (lY.y - this.origin.y) * vY, BY = (HY.y - this.origin.y) * vY, BY === -1 / 0 && (BY = 1 / 0), qY > BY && (VY = qY, qY = BY, BY = VY), yY = Math.max(qY, yY), pY = Math.min(BY, pY), yY > pY) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < lY.z || this.origin.z > HY.z) return !1
        } else if (vY = 1 / this.direction.z, qY = (lY.z - this.origin.z) * vY, BY = (HY.z - this.origin.z) * vY, BY === -1 / 0 && (BY = 1 / 0), qY > BY && (VY = qY, qY = BY, BY = VY), yY = Math.max(qY, yY), pY = Math.min(BY, pY), yY > pY) return !1;
        return !0
      }
      intersectsBox(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(YY.minimum, YY.maximum, QY)
      }
      intersectsSphere(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = YY.center.x - this.origin.x,
          lY = YY.center.y - this.origin.y,
          HY = YY.center.z - this.origin.z,
          vY = bY * bY + lY * lY + HY * HY,
          qY = YY.radius + QY,
          BY = qY * qY;
        if (vY <= BY) return !0;
        const VY = bY * this.direction.x + lY * this.direction.y + HY * this.direction.z;
        if (VY < 0) return !1;
        return vY - VY * VY <= BY
      }
      intersectsTriangle(YY, QY, bY) {
        const lY = ZY._TmpVector3[0],
          vY = ZY._TmpVector3[1],
          BY = ZY._TmpVector3[2],
          VY = ZY._TmpVector3[3],
          yY = ZY._TmpVector3[4];
        QY.subtractToRef(YY, lY), bY.subtractToRef(YY, vY), HY.l.CrossToRef(this.direction, vY, BY);
        const pY = HY.l.Dot(lY, BY);
        if (0 === pY) return null;
        const fY = 1 / pY;
        this.origin.subtractToRef(YY, VY);
        const CY = HY.l.Dot(VY, BY) * fY;
        if (CY < -this.epsilon || CY > 1 + this.epsilon) return null;
        HY.l.CrossToRef(VY, lY, yY);
        const oY = HY.l.Dot(this.direction, yY) * fY;
        if (oY < -this.epsilon || CY + oY > 1 + this.epsilon) return null;
        const FY = HY.l.Dot(vY, yY) * fY;
        return FY > this.length || FY < 0 ? null : new qY.b(1 - CY - oY, CY, FY)
      }
      intersectsPlane(YY) {
        let QY;
        const bY = HY.l.Dot(YY.normal, this.direction);
        if (Math.abs(bY) < 9.99999997475243e-7) return null;
        {
          const lY = HY.l.Dot(YY.normal, this.origin);
          return QY = (-YY.d - lY) / bY, QY < 0 ? QY < -9.99999997475243e-7 ? null : 0 : QY
        }
      }
      intersectsAxis(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (YY) {
          case "y": {
            const YY = (this.origin.y - QY) / this.direction.y;
            return YY > 0 ? null : new HY.l(this.origin.x + this.direction.x * -YY, QY, this.origin.z + this.direction.z * -YY)
          }
          case "x": {
            const YY = (this.origin.x - QY) / this.direction.x;
            return YY > 0 ? null : new HY.l(QY, this.origin.y + this.direction.y * -YY, this.origin.z + this.direction.z * -YY)
          }
          case "z": {
            const YY = (this.origin.z - QY) / this.direction.z;
            return YY > 0 ? null : new HY.l(this.origin.x + this.direction.x * -YY, this.origin.y + this.direction.y * -YY, QY)
          }
          default:
            return null
        }
      }
      lHY(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vY = arguments.length > 4 ? arguments[4] : void 0,
          qY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const BY = HY.h.Matrix[0];
        return YY.getWorldMatrix().invertToRef(BY), this._tmpRay ? ZY.TransformToRef(this, BY, this._tmpRay) : this._tmpRay = ZY.Transform(this, BY), YY.intersects(this._tmpRay, QY, bY, lY, vY, qY)
      }
      intersectsMeshes(YY, QY, bY) {
        bY ? bY.length = 0 : bY = [];
        for (let lY = 0; lY < YY.length; lY++) {
          const HY = this.lHY(YY[lY], QY);
          HY.hit && bY.push(HY)
        }
        return bY.sort(this._comparePickingInfo), bY
      }
      _comparePickingInfo(YY, QY) {
        return YY.distance < QY.distance ? -1 : YY.distance > QY.distance ? 1 : 0
      }
      intersectionSegment(YY, QY, bY) {
        const lY = this.origin,
          vY = HY.h.Rm[0],
          qY = HY.h.Rm[1],
          BY = HY.h.Rm[2],
          VY = HY.h.Rm[3];
        QY.subtractToRef(YY, vY), this.direction.scaleToRef(ZY._Rayl, BY), lY.addToRef(BY, qY), YY.subtractToRef(lY, VY);
        const yY = HY.l.Dot(vY, vY),
          pY = HY.l.Dot(vY, BY),
          fY = HY.l.Dot(BY, BY),
          CY = HY.l.Dot(vY, VY),
          oY = HY.l.Dot(BY, VY),
          FY = yY * fY - pY * pY;
        let xY, KY, eY = FY,
          DY = FY;
        FY < ZY._Smallnum ? (xY = 0, eY = 1, KY = oY, DY = fY) : (xY = pY * oY - fY * CY, KY = yY * oY - pY * CY, xY < 0 ? (xY = 0, KY = oY, DY = fY) : xY > eY && (xY = eY, KY = oY + pY, DY = fY)), KY < 0 ? (KY = 0, -CY < 0 ? xY = 0 : -CY > yY ? xY = eY : (xY = -CY, eY = yY)) : KY > DY && (KY = DY, -CY + pY < 0 ? xY = 0 : -CY + pY > yY ? xY = eY : (xY = -CY + pY, eY = yY));
        const GY = Math.abs(xY) < ZY._Smallnum ? 0 : xY / eY,
          AY = Math.abs(KY) < ZY._Smallnum ? 0 : KY / DY,
          LY = HY.h.Rm[4];
        BY.scaleToRef(AY, LY);
        const mY = HY.h.Rm[5];
        vY.scaleToRef(GY, mY), mY.addInPlace(VY);
        const PY = HY.h.Rm[6];
        mY.subtractToRef(LY, PY);
        return AY > 0 && AY <= this.length && PY.lengthSquared() < bY * bY ? mY.length() : -1
      }
      update(YY, QY, bY, lY, vY, qY, BY) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          ZY._RayDistant || (ZY._RayDistant = ZY.Zero()), ZY._RayDistant.unprojectRayToRef(YY, QY, bY, lY, HY.d.IdentityReadOnly, qY, BY);
          const VY = HY.h.Matrix[0];
          vY.invertToRef(VY), ZY.TransformToRef(ZY._RayDistant, VY, this)
        } else this.unprojectRayToRef(YY, QY, bY, lY, vY, qY, BY);
        return this
      }
      static Zero() {
        return new ZY(HY.l.Zero(), HY.l.Zero())
      }
      static CreateNew(YY, QY, bY, lY, HY, vY, qY) {
        return ZY.Zero().update(YY, QY, bY, lY, HY, vY, qY)
      }
      static CreateNewFromTo(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HY.d.IdentityReadOnly;
        const lY = new ZY(new HY.l(0, 0, 0), new HY.l(0, 0, 0));
        return ZY.CreateFromToToRef(YY, QY, lY, bY)
      }
      static CreateFromToToRef(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HY.d.IdentityReadOnly;
        bY.origin.K3(YY);
        const vY = QY.subtractToRef(YY, bY.direction),
          qY = Math.sqrt(vY.x * vY.x + vY.y * vY.y + vY.z * vY.z);
        return bY.length = qY, bY.direction.normalize(), ZY.TransformToRef(bY, lY, bY)
      }
      static Transform(YY, QY) {
        const bY = new ZY(new HY.l(0, 0, 0), new HY.l(0, 0, 0));
        return ZY.TransformToRef(YY, QY, bY), bY
      }
      static TransformToRef(YY, QY, bY) {
        HY.l.TransformCoordinatesToRef(YY.origin, QY, bY.origin), HY.l.TransformNormalToRef(YY.direction, QY, bY.direction), bY.length = YY.length, bY.epsilon = YY.epsilon;
        const lY = bY.direction,
          vY = lY.length();
        if (0 !== vY && 1 !== vY) {
          const YY = 1 / vY;
          lY.x *= YY, lY.y *= YY, lY.z *= YY, bY.length *= vY
        }
        return bY
      }
      unprojectRayToRef(YY, QY, bY, lY, vY, qY, BY) {
        const yY = HY.h.Matrix[0];
        vY.multiplyToRef(qY, yY), yY.multiplyToRef(BY, yY), yY.invert();
        const pY = VY.c.LastCreatedEngine,
          ZY = HY.h.Rm[0];
        ZY.x = YY / bY * 2 - 1, ZY.y = -(QY / lY * 2 - 1), ZY.z = pY?.B3 ? 1 : pY?.isNDCHalfZRange ? 0 : -1;
        const fY = HY.h.Rm[1].TbY(ZY.x, ZY.y, 1 - 1e-8),
          CY = HY.h.Rm[2],
          oY = HY.h.Rm[3];
        HY.l.TransformCoordinatesToRef(ZY, yY, CY), HY.l.TransformCoordinatesToRef(fY, yY, oY), this.origin.K3(CY), oY.subtractToRef(CY, this.direction), this.direction.normalize()
      }
    }

    function fY(YY, QY, bY, lY, HY) {
      let vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const qY = ZY.Zero();
      return CY(YY, QY, bY, lY, qY, HY, vY), qY
    }

    function CY(YY, QY, bY, lY, vY, qY) {
      let BY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        VY = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const yY = YY.GK();
      if (!qY && !(qY = YY.activeCamera) && !(qY = YY.cameraToUseForPointers)) return YY;
      const pY = qY.viewport,
        ZY = yY.getRenderHeight(),
        {
          x: fY,
          y: CY,
          width: oY,
          height: FY
        } = pY.toGlobal(yY.getRenderWidth(), ZY),
        xY = 1 / yY.getHardwareScalingLevel();
      return QY = QY * xY - fY, bY = bY * xY - (ZY - CY - FY), vY.update(QY, bY, oY, FY, lY || HY.d.IdentityReadOnly, BY ? HY.d.IdentityReadOnly : qY.getViewMatrix(), qY.getProjectionMatrix(), VY), YY
    }

    function oY(YY, QY, bY, lY) {
      const HY = ZY.Zero();
      return FY(YY, QY, bY, HY, lY), HY
    }

    function FY(YY, QY, bY, lY, vY) {
      if (!BY.e) return YY;
      const qY = YY.GK();
      if (!vY && !(vY = YY.activeCamera) && !(vY = YY.cameraToUseForPointers)) throw new Error("Active camera not set");
      const VY = vY.viewport,
        yY = qY.getRenderHeight(),
        {
          x: pY,
          y: ZY,
          width: fY,
          height: CY
        } = VY.toGlobal(qY.getRenderWidth(), yY),
        oY = HY.d.Identity(),
        FY = 1 / qY.getHardwareScalingLevel();
      return QY = QY * FY - pY, bY = bY * FY - (yY - ZY - CY), lY.update(QY, bY, fY, CY, oY, oY, vY.getProjectionMatrix()), YY
    }

    function xY(YY, QY, bY, lY, HY, vY, qY, BY) {
      return KY(YY, bY, lY, QY(lY, bY.enableDistantPicking), HY, vY, qY, BY)
    }

    function KY(YY, QY, bY, lY, HY, vY, qY, BY) {
      const VY = QY.intersects(lY, HY, qY, vY, bY, BY);
      return VY && VY.hit ? !HY && null != YY && VY.distance >= YY.distance ? null : VY : null
    }

    function eY(YY, QY) {
      return "InstancedLinesMesh" === YY || "LinesMesh" === YY ? QY.intersectionThreshold : 0
    }

    function DY(YY) {
      const QY = YY.getClassName();
      if ("GreasedLineMesh" === QY) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const bY = YY.rawBoundingInfo;
      return {
        rawBoundingInfo: bY,
        intersectionThreshold: bY ? eY(QY, YY) : 0
      }
    }

    function GY(YY, QY, bY, lY, HY) {
      const vY = YY(bY, QY.enableDistantPicking);
      return vY.intersectsSphere(lY.UlY, HY) && vY.intersectsBox(lY.boundingBox, HY) ? vY : null
    }

    function AY(YY, QY, bY, lY, vY, qY) {
      let VY = null;
      const yY = !!(YY.activeCameras && YY.activeCameras.length > 1 && YY.cameraToUseForPointers !== YY.activeCamera),
        ZY = YY.cameraToUseForPointers || YY.activeCamera,
        fY = pY.internalPickerForMesh || xY,
        CY = fY === xY;
      for (let BY = 0; BY < YY.meshes.length; BY++) {
        const pY = YY.meshes[BY];
        if (bY) {
          if (!bY(pY, -1)) continue
        } else if (!pY.isEnabled() || !pY.isVisible || !pY.rT) continue;
        const oY = yY && pY.isWorldMatrixCameraDependent(),
          FY = pY.computeWorldMatrix(oY, ZY);
        if (pY.hasThinInstances && pY.cHY) {
          const YY = fY(VY, QY, pY, FY, !0, !0, qY);
          if (YY) {
            if (vY) return YY;
            const {
              rawBoundingInfo: BY,
              intersectionThreshold: yY
            } = DY(pY), ZY = pY._thinInstanceDataStorage.matrixData;
            if (ZY) {
              const YY = HY.h.Matrix[0],
                oY = HY.h.Matrix[1],
                xY = Math.min(pY.wHY, ZY.length >> 4);
              for (let eY = 0; eY < xY; eY++) {
                if (bY && !bY(pY, eY)) continue;
                HY.d.FromArrayToRef(ZY, eY << 4, YY), YY.multiplyToRef(FY, oY);
                const xY = CY && BY ? GY(QY, pY, oY, BY, yY) : null;
                if (CY && BY && !xY) continue;
                const DY = CY && xY ? KY(VY, pY, oY, xY, lY, vY, qY, !0) : fY(VY, QY, pY, oY, lY, vY, qY, !0);
                if (DY && (VY = DY, VY.thinInstanceIndex = eY, lY)) return VY
              }
            }
          }
        } else {
          const YY = fY(VY, QY, pY, FY, lY, vY, qY);
          if (YY && (VY = YY, lY)) return VY
        }
      }
      return VY || new BY.e
    }

    function LY(YY, QY, bY, lY) {
      if (!BY.e) return null;
      const vY = [],
        qY = !!(YY.activeCameras && YY.activeCameras.length > 1 && YY.cameraToUseForPointers !== YY.activeCamera),
        VY = YY.cameraToUseForPointers || YY.activeCamera,
        yY = pY.internalPickerForMesh || xY,
        ZY = yY === xY;
      for (let BY = 0; BY < YY.meshes.length; BY++) {
        const pY = YY.meshes[BY];
        if (bY) {
          if (!bY(pY, -1)) continue
        } else if (!pY.isEnabled() || !pY.isVisible || !pY.rT) continue;
        const fY = qY && pY.isWorldMatrixCameraDependent(),
          CY = pY.computeWorldMatrix(fY, VY);
        if (pY.hasThinInstances && pY.cHY) {
          if (yY(null, QY, pY, CY, !0, !0, lY)) {
            const {
              rawBoundingInfo: YY,
              intersectionThreshold: qY
            } = DY(pY), BY = pY._thinInstanceDataStorage.matrixData;
            if (BY) {
              const VY = HY.h.Matrix[0],
                fY = HY.h.Matrix[1],
                oY = Math.min(pY.wHY, BY.length >> 4);
              for (let FY = 0; FY < oY; FY++) {
                if (bY && !bY(pY, FY)) continue;
                HY.d.FromArrayToRef(BY, FY << 4, VY), VY.multiplyToRef(CY, fY);
                const oY = ZY && YY ? GY(QY, pY, fY, YY, qY) : null;
                if (ZY && YY && !oY) continue;
                const xY = ZY && oY ? KY(null, pY, fY, oY, !1, !1, lY, !0) : yY(null, QY, pY, fY, !1, !1, lY, !0);
                xY && (xY.thinInstanceIndex = FY, vY.push(xY))
              }
            }
          }
        } else {
          const YY = yY(null, QY, pY, CY, !1, !1, lY);
          YY && vY.push(YY)
        }
      }
      return vY
    }

    function mY(YY, QY, bY, lY, vY, qY) {
      if (!BY.e) return null;
      const VY = AY(YY, (lY => (YY._tempPickingRay || (YY._tempPickingRay = ZY.Zero()), CY(YY, QY, bY, lY, YY._tempPickingRay, qY || null), YY._tempPickingRay)), lY, vY, !0);
      return VY && (VY.ray = fY(YY, QY, bY, HY.d.Identity(), qY || null)), VY
    }

    function PY(YY, QY, bY, lY, vY, qY, BY) {
      const VY = AY(YY, ((lY, HY) => (YY._tempPickingRay || (YY._tempPickingRay = ZY.Zero()), CY(YY, QY, bY, lY, YY._tempPickingRay, qY || null, !1, HY), YY._tempPickingRay)), lY, vY, !1, BY);
      return VY && (VY.ray = fY(YY, QY, bY, HY.d.Identity(), qY || null)), VY
    }

    function rY(YY, QY, bY, lY, vY) {
      const qY = AY(YY, (bY => (YY._pickWithRayInverseMatrix || (YY._pickWithRayInverseMatrix = HY.d.Identity()), bY.invertToRef(YY._pickWithRayInverseMatrix), YY._cachedRayForTransform || (YY._cachedRayForTransform = ZY.Zero()), ZY.TransformToRef(QY, YY._pickWithRayInverseMatrix, YY._cachedRayForTransform), YY._cachedRayForTransform)), bY, lY, !1, vY);
      return qY && (qY.ray = QY), qY
    }

    function jY(YY, QY, bY, lY, HY, vY) {
      return LY(YY, (lY => fY(YY, QY, bY, lY, HY || null)), lY, vY)
    }

    function cY(YY, QY, bY, lY) {
      return LY(YY, (bY => (YY._pickWithRayInverseMatrix || (YY._pickWithRayInverseMatrix = HY.d.Identity()), bY.invertToRef(YY._pickWithRayInverseMatrix), YY._cachedRayForTransform || (YY._cachedRayForTransform = ZY.Zero()), ZY.TransformToRef(QY, YY._pickWithRayInverseMatrix, YY._cachedRayForTransform), YY._cachedRayForTransform)), bY, lY)
    }

    function hY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        lY = arguments.length > 3 ? arguments[3] : void 0,
        vY = arguments.length > 4 ? arguments[4] : void 0;
      lY || (lY = YY.getWorldMatrix()), QY.length = bY, vY ? QY.origin.K3(vY) : QY.origin.K3(YY.position);
      const qY = HY.h.Rm[2];
      qY.set(0, 0, YY._scene.useRightHandedSystem ? -1 : 1);
      const BY = HY.h.Rm[3];
      return HY.l.TransformNormalToRef(qY, lY, BY), HY.l.NormalizeToRef(BY, QY.direction), QY
    }

    function wY(YY, QY) {
      QY && (QY.prototype.getForwardRay = function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          QY = arguments.length > 1 ? arguments[1] : void 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        return hY(this, new ZY(HY.l.Zero(), HY.l.Zero(), YY), YY, QY, bY)
      }, QY.prototype.getForwardRayToRef = function(YY) {
        return hY(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), YY && (yY.c._IsPickingAvailable = !0, YY.prototype.createPickingRay = function(YY, QY, bY, lY) {
        return fY(this, YY, QY, bY, lY, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    ZY._TmpVector3 = (0, vY.d)(6, HY.l.Zero), ZY._RayDistant = ZY.Zero(), ZY._Smallnum = 1e-8, ZY._Rayl = 1e9
  },
  65498: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY.w
    });
    var lY = bY(42699),
      HY = bY(42843),
      vY = bY(65501);
    let qY = !1;
    qY || (qY = !0, (0, vY.e)(lY.i, HY.e), lY.i.prototype.createPickingRayToRef = function(YY, QY, bY, lY, HY) {
      let qY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        BY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vY.k)(this, YY, QY, bY, lY, HY, qY, BY)
    }, lY.i.prototype.createPickingRayInCameraSpace = function(YY, QY, bY) {
      return (0, vY.h)(this, YY, QY, bY)
    }, lY.i.prototype.createPickingRayInCameraSpaceToRef = function(YY, QY, bY, lY) {
      return (0, vY.f)(this, YY, QY, bY, lY)
    }, lY.i.prototype.pickWithBoundingInfo = function(YY, QY, bY, lY, HY) {
      return (0, vY.q)(this, YY, QY, bY, lY, HY)
    }, lY.i.prototype.Jf = function(YY, QY, bY, lY, HY, qY) {
      let BY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vY.s)(this, YY, QY, bY, lY, HY, qY, BY)
    }, lY.i.prototype.pickWithRay = function(YY, QY, bY, lY) {
      return (0, vY.r)(this, YY, QY, bY, lY)
    }, lY.i.prototype.multiPick = function(YY, QY, bY, lY, HY) {
      return (0, vY.p)(this, YY, QY, bY, lY, HY)
    }, lY.i.prototype.multiPickWithRay = function(YY, QY, bY) {
      return (0, vY.o)(this, YY, QY, bY)
    })
  },
  65536: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    class lY {}
    lY.AUTOSAMPLERSUFFIX = "Sampler", lY.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", lY.ALPHA_DISABLE = 0, lY.ALPHA_ADD = 1, lY.ALPHA_COMBINE = 2, lY.ALPHA_SUBTRACT = 3, lY.ALPHA_MULTIPLY = 4, lY.ALPHA_MAXIMIZED = 5, lY.ALPHA_ONEONE = 6, lY.ALPHA_PREMULTIPLIED = 7, lY.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, lY.ALPHA_INTERPOLATE = 9, lY.ALPHA_SCREENMODE = 10, lY.ALPHA_ONEONE_ONEONE = 11, lY.ALPHA_ALPHATOCOLOR = 12, lY.ALPHA_REVERSEONEMINUS = 13, lY.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, lY.ALPHA_ONEONE_ONEZERO = 15, lY.ALPHA_EXCLUSION = 16, lY.ALPHA_LAYER_ACCUMULATE = 17, lY.ALPHA_MIN = 18, lY.ALPHA_MAX = 19, lY.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, lY.ALPHA_REPLACE_COLOR = 21, lY.ALPHA_EQUATION_ADD = 0, lY.ALPHA_EQUATION_SUBSTRACT = 1, lY.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, lY.ALPHA_EQUATION_MAX = 3, lY.ALPHA_EQUATION_MIN = 4, lY.ALPHA_EQUATION_DARKEN = 5, lY.DELAYLOADSTATE_NONE = 0, lY.DELAYLOADSTATE_LOADED = 1, lY.DELAYLOADSTATE_LOADING = 2, lY.DELAYLOADSTATE_NOTLOADED = 4, lY.NEVER = 512, lY.ALWAYS = 519, lY.LESS = 513, lY.EQUAL = 514, lY.LEQUAL = 515, lY.GREATER = 516, lY.GEQUAL = 518, lY.NOTEQUAL = 517, lY.KEEP = 7680, lY.ZERO = 0, lY.REPLACE = 7681, lY.INCR = 7682, lY.DECR = 7683, lY.INVERT = 5386, lY.INCR_WRAP = 34055, lY.DECR_WRAP = 34056, lY.TEXTURE_CLAMP_ADDRESSMODE = 0, lY.TEXTURE_WRAP_ADDRESSMODE = 1, lY.TEXTURE_MIRROR_ADDRESSMODE = 2, lY.TEXTURE_REPETITION_NONE = 0, lY.TEXTURE_REPETITION_NOISE_BLEND = 1, lY.TEXTURE_REPETITION_HEX_TILING = 2, lY.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, lY.TEXTURE_REPETITION_VORONOI_BOMBING = 4, lY.TEXTURE_CREATIONFLAG_STORAGE = 1, lY.TEXTUREFORMAT_ALPHA = 0, lY.TEXTUREFORMAT_LUMINANCE = 1, lY.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, lY.TEXTUREFORMAT_RGB = 4, lY.TEXTUREFORMAT_RGBA = 5, lY.TEXTUREFORMAT_RED = 6, lY.TEXTUREFORMAT_R = 6, lY.TEXTUREFORMAT_R16_UNORM = 33322, lY.TEXTUREFORMAT_RG16_UNORM = 33324, lY.TEXTUREFORMAT_RGB16_UNORM = 32852, lY.TEXTUREFORMAT_RGBA16_UNORM = 32859, lY.TEXTUREFORMAT_R16_SNORM = 36760, lY.TEXTUREFORMAT_RG16_SNORM = 36761, lY.TEXTUREFORMAT_RGB16_SNORM = 36762, lY.TEXTUREFORMAT_RGBA16_SNORM = 36763, lY.TEXTUREFORMAT_RG = 7, lY.TEXTUREFORMAT_RED_INTEGER = 8, lY.TEXTUREFORMAT_R_INTEGER = 8, lY.TEXTUREFORMAT_RG_INTEGER = 9, lY.TEXTUREFORMAT_RGB_INTEGER = 10, lY.TEXTUREFORMAT_RGBA_INTEGER = 11, lY.TEXTUREFORMAT_BGRA = 12, lY.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, lY.TEXTUREFORMAT_DEPTH32_FLOAT = 14, lY.TEXTUREFORMAT_DEPTH16 = 15, lY.TEXTUREFORMAT_DEPTH24 = 16, lY.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, lY.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, lY.TEXTUREFORMAT_STENCIL8 = 19, lY.TEXTUREFORMAT_UNDEFINED = 4294967295, lY.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, lY.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, lY.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, lY.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, lY.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, lY.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, lY.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, lY.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, lY.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, lY.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, lY.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, lY.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, lY.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, lY.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, lY.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, lY.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, lY.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, lY.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, lY.TEXTURETYPE_UNSIGNED_BYTE = 0, lY.TEXTURETYPE_UNSIGNED_INT = 0, lY.TEXTURETYPE_FLOAT = 1, lY.TEXTURETYPE_HALF_FLOAT = 2, lY.TEXTURETYPE_BYTE = 3, lY.TEXTURETYPE_SHORT = 4, lY.TEXTURETYPE_UNSIGNED_SHORT = 5, lY.TEXTURETYPE_INT = 6, lY.TEXTURETYPE_UNSIGNED_INTEGER = 7, lY.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, lY.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, lY.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, lY.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, lY.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, lY.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, lY.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, lY.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, lY.TEXTURETYPE_UNDEFINED = 16, lY.TEXTURE_2D = 3553, lY.TEXTURE_2D_ARRAY = 35866, lY.TEXTURE_CUBE_MAP = 34067, lY.TEXTURE_CUBE_MAP_ARRAY = 3735928559, lY.TEXTURE_3D = 32879, lY.TEXTURE_NEAREST_SAMPLINGMODE = 1, lY.TEXTURE_NEAREST_NEAREST = 1, lY.TEXTURE_BILINEAR_SAMPLINGMODE = 2, lY.TEXTURE_LINEAR_LINEAR = 2, lY.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, lY.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, lY.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, lY.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, lY.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, lY.TEXTURE_NEAREST_LINEAR = 7, lY.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, lY.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, lY.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, lY.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, lY.TEXTURE_LINEAR_NEAREST = 12, lY.TEXTURE_EXPLICIT_MODE = 0, lY.TEXTURE_SPHERICAL_MODE = 1, lY.TEXTURE_PLANAR_MODE = 2, lY.TEXTURE_CUBIC_MODE = 3, lY.TEXTURE_PROJECTION_MODE = 4, lY.TEXTURE_SKYBOX_MODE = 5, lY.TEXTURE_INVCUBIC_MODE = 6, lY.TEXTURE_EQUIRECTANGULAR_MODE = 7, lY.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, lY.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, lY.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, lY.TEXTURE_FILTERING_QUALITY_HIGH = 64, lY.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, lY.TEXTURE_FILTERING_QUALITY_LOW = 8, lY.SCALEMODE_FLOOR = 1, lY.SCALEMODE_NEAREST = 2, lY.SCALEMODE_CEILING = 3, lY.MATERIAL_TextureDirtyFlag = 1, lY.MATERIAL_LightDirtyFlag = 2, lY.MATERIAL_FresnelDirtyFlag = 4, lY.MATERIAL_AttributesDirtyFlag = 8, lY.MATERIAL_MiscDirtyFlag = 16, lY.MATERIAL_PrePassDirtyFlag = 32, lY.MATERIAL_ImageProcessingDirtyFlag = 64, lY.MATERIAL_AllDirtyFlag = 127, lY.MATERIAL_TriangleFillMode = 0, lY.MATERIAL_WireFrameFillMode = 1, lY.MATERIAL_PointFillMode = 2, lY.MATERIAL_PointListDrawMode = 3, lY.MATERIAL_LineListDrawMode = 4, lY.MATERIAL_LineLoopDrawMode = 5, lY.MATERIAL_LineStripDrawMode = 6, lY.MATERIAL_TriangleStripDrawMode = 7, lY.MATERIAL_TriangleFanDrawMode = 8, lY.MATERIAL_ClockWiseSideOrientation = 0, lY.MATERIAL_CounterClockWiseSideOrientation = 1, lY.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, lY.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, lY.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, lY.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, lY.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, lY.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, lY.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, lY.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, lY.ACTION_NothingTrigger = 0, lY.ACTION_OnPickTrigger = 1, lY.ACTION_OnLeftPickTrigger = 2, lY.ACTION_OnRightPickTrigger = 3, lY.ACTION_OnCenterPickTrigger = 4, lY.ACTION_OnPickDownTrigger = 5, lY.ACTION_OnDoublePickTrigger = 6, lY.ACTION_OnPickUpTrigger = 7, lY.ACTION_OnPickOutTrigger = 16, lY.ACTION_OnLongPressTrigger = 8, lY.ACTION_OnPointerOverTrigger = 9, lY.ACTION_OnPointerOutTrigger = 10, lY.ACTION_OnEveryFrameTrigger = 11, lY.ACTION_OnIntersectionEnterTrigger = 12, lY.ACTION_OnIntersectionExitTrigger = 13, lY.ACTION_OnKeyDownTrigger = 14, lY.ACTION_OnKeyUpTrigger = 15, lY.PARTICLES_BILLBOARDMODE_Y = 2, lY.PARTICLES_BILLBOARDMODE_ALL = 7, lY.PARTICLES_BILLBOARDMODE_STRETCHED = 8, lY.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, lY.MESHES_CULLINGSTRATEGY_STANDARD = 0, lY.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, lY.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, lY.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, lY.SCENELOADER_NO_LOGGING = 0, lY.SCENELOADER_MINIMAL_LOGGING = 1, lY.SCENELOADER_SUMMARY_LOGGING = 2, lY.SCENELOADER_DETAILED_LOGGING = 3, lY.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, lY.PREPASS_POSITION_TEXTURE_TYPE = 1, lY.PREPASS_VELOCITY_TEXTURE_TYPE = 2, lY.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, lY.PREPASS_COLOR_TEXTURE_TYPE = 4, lY.PREPASS_DEPTH_TEXTURE_TYPE = 5, lY.PREPASS_NORMAL_TEXTURE_TYPE = 6, lY.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, lY.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, lY.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, lY.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, lY.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, lY.PREPASS_ALBEDO_TEXTURE_TYPE = 12, lY.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, lY.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, lY.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, lY.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, lY.BUFFER_CREATIONFLAG_READ = 1, lY.BUFFER_CREATIONFLAG_WRITE = 2, lY.BUFFER_CREATIONFLAG_READWRITE = 3, lY.BUFFER_CREATIONFLAG_UNIFORM = 4, lY.BUFFER_CREATIONFLAG_VERTEX = 8, lY.BUFFER_CREATIONFLAG_INDEX = 16, lY.BUFFER_CREATIONFLAG_STORAGE = 32, lY.BUFFER_CREATIONFLAG_INDIRECT = 64, lY.RENDERPASS_MAIN = 0, lY.INPUT_ALT_KEY = 18, lY.INPUT_CTRL_KEY = 17, lY.INPUT_META_KEY1 = 91, lY.INPUT_META_KEY2 = 92, lY.INPUT_META_KEY3 = 93, lY.INPUT_SHIFT_KEY = 16, lY.SNAPSHOTRENDERING_STANDARD = 0, lY.SNAPSHOTRENDERING_FAST = 1, lY.PERSPECTIVE_CAMERA = 0, lY.ORTHOGRAPHIC_CAMERA = 1, lY.FOVMODE_VERTICAL_FIXED = 0, lY.FOVMODE_HORIZONTAL_FIXED = 1, lY.RIG_MODE_NONE = 0, lY.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, lY.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, lY.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, lY.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, lY.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, lY.RIG_MODE_VR = 20, lY.RIG_MODE_CUSTOM = 22, lY.MAX_SUPPORTED_UV_SETS = 6, lY.GL_ALPHA_EQUATION_ADD = 32774, lY.GL_ALPHA_EQUATION_MIN = 32775, lY.GL_ALPHA_EQUATION_MAX = 32776, lY.GL_ALPHA_EQUATION_SUBTRACT = 32778, lY.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, lY.GL_ALPHA_FUNCTION_SRC = 768, lY.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, lY.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, lY.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, lY.GL_ALPHA_FUNCTION_DST_ALPHA = 772, lY.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, lY.GL_ALPHA_FUNCTION_DST_COLOR = 774, lY.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, lY.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, lY.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, lY.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, lY.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, lY.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, lY.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, lY.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, lY.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, lY.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, lY.SnippetUrl = "https://snippet.babylonjs.com", lY.FOGMODE_NONE = 0, lY.FOGMODE_EXP = 1, lY.FOGMODE_EXP2 = 2, lY.FOGMODE_LINEAR = 3, lY.BYTE = 5120, lY.UNSIGNED_BYTE = 5121, lY.SHORT = 5122, lY.UNSIGNED_SHORT = 5123, lY.INT = 5124, lY.UNSIGNED_INT = 5125, lY.FLOAT = 5126, lY.HALF_FLOAT = 5131, lY.PositionKind = "position", lY.NormalKind = "normal", lY.TangentKind = "tangent", lY.UVKind = "uv", lY.UV2Kind = "uv2", lY.UV3Kind = "uv3", lY.UV4Kind = "uv4", lY.UV5Kind = "uv5", lY.UV6Kind = "uv6", lY.ColorKind = "color", lY.ColorInstanceKind = "instanceColor", lY.MatricesIndicesKind = "matricesIndices", lY.MatricesWeightsKind = "matricesWeights", lY.MatricesIndicesExtraKind = "matricesIndicesExtra", lY.MatricesWeightsExtraKind = "matricesWeightsExtra", lY.ANIMATIONTYPE_FLOAT = 0, lY.ANIMATIONTYPE_VECTOR3 = 1, lY.ANIMATIONTYPE_QUATERNION = 2, lY.ANIMATIONTYPE_MATRIX = 3, lY.ANIMATIONTYPE_COLOR3 = 4, lY.ANIMATIONTYPE_COLOR4 = 7, lY.ANIMATIONTYPE_VECTOR2 = 5, lY.ANIMATIONTYPE_SIZE = 6, lY.ShadowMinZ = 0, lY.ShadowMaxZ = 1e4, lY.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, lY.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  65504: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => ZY
    });
    var lY = bY(42610),
      HY = bY(42618),
      vY = bY(42582),
      qY = bY(42887),
      BY = bY(42855);
    let VY = (() => {
      var YY;
      let QY, bY, VY, yY, pY = qY.d,
        ZY = [];
      return YY = class extends pY {
        constructor() {
          super(...arguments), this._position = (0, lY.l)(this, ZY), this._needProjectionMatrixCompute = !0, this._viewMatrix = vY.d.Identity(), this._projectionMatrix = vY.d.Identity()
        }
        _setPosition(YY) {
          this._position = YY
        }
        get position() {
          return this._position
        }
        set position(YY) {
          this._setPosition(YY)
        }
        _setDirection(YY) {
          this._direction = YY
        }
        get direction() {
          return this._direction
        }
        set direction(YY) {
          this._setDirection(YY)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(YY) {
          this._shadowMinZ = YY, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(YY) {
          this._shadowMaxZ = YY, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = vY.l.Zero()), vY.l.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = vY.l.Zero()), vY.l.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(YY) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(YY) {
          return this.direction = vY.l.Normalize(YY.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const YY = vY.l.Cross(this.direction, BY.c.Y),
            QY = vY.l.Cross(YY, this.direction);
          return vY.l.RotationFromAxis(YY, QY, this.direction)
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
          super._initCache(), this._cache.position = vY.l.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(YY) {
          return !YY && this.isSynchronized() ? (this._currentRenderId = this.F_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.K3(this.position), this._worldMatrix || (this._worldMatrix = vY.d.Identity()), vY.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(YY) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : YY?.minZ || 0
        }
        getDepthMaxZ(YY) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : YY?.maxZ || 1e4
        }
        setShadowProjectionMatrix(YY, QY, bY) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(QY, bY, YY) : this._setDefaultShadowProjectionMatrix(YY, QY, bY), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(YY) {
          const QY = vY.h.Rm[0];
          let bY = this.position;
          this.computeTransformedInformation() && (bY = this.transformedPosition), vY.l.NormalizeToRef(this.getShadowDirection(YY), QY), 1 === Math.abs(vY.l.Dot(QY, vY.l.Up())) && (QY.z = 1e-13);
          const lY = vY.h.Rm[1];
          return bY.addToRef(QY, lY), vY.d.LookAtLHToRef(bY, lY, vY.l.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(YY, QY) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, YY ?? this._viewMatrix, QY ?? []), this._projectionMatrix
        }
      }, (() => {
        const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(pY[Symbol.metadata] ?? null) : void 0;
        QY = [(0, HY.C)()], bY = [(0, HY.C)()], VY = [(0, HY.F)()], yY = [(0, HY.F)()], (0, lY.k)(YY, null, QY, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: YY => "position" in YY,
            get: YY => YY.position
          },
          metadata: vY
        }, null, ZY), (0, lY.k)(YY, null, bY, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: YY => "direction" in YY,
            get: YY => YY.direction
          },
          metadata: vY
        }, null, ZY), (0, lY.k)(YY, null, VY, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: YY => "shadowMinZ" in YY,
            get: YY => YY.shadowMinZ
          },
          metadata: vY
        }, null, ZY), (0, lY.k)(YY, null, yY, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: YY => "shadowMaxZ" in YY,
            get: YY => YY.shadowMaxZ
          },
          metadata: vY
        }, null, ZY), vY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vY
        })
      })(), YY
    })();
    var yY = bY(42849),
      pY = bY(42601);
    let ZY = (() => {
        var YY;
        let QY, bY, BY, yY, pY, ZY, fY, CY, oY = VY,
          FY = [],
          xY = [],
          KY = [],
          eY = [],
          DY = [],
          GY = [],
          AY = [],
          LY = [],
          mY = [],
          PY = [],
          rY = [],
          jY = [],
          cY = [];
        return YY = class extends oY {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(YY) {
            this._shadowFrustumSize = YY, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(YY) {
            this._shadowOrthoScale = YY, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(YY) {
            this._orthoLeft = YY
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(YY) {
            this._orthoRight = YY
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(YY) {
            this._orthoTop = YY
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(YY) {
            this._orthoBottom = YY
          }
          constructor(YY, QY, bY, HY) {
            super(YY, bY, HY), this._shadowFrustumSize = ((0, lY.l)(this, FY), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, lY.l)(this, xY, !0), this.autoCalcShadowZBounds = ((0, lY.l)(this, KY), (0, lY.l)(this, eY, !1)), this._orthoLeft = ((0, lY.l)(this, DY), (0, lY.l)(this, GY, Number.MAX_VALUE)), this._orthoRight = ((0, lY.l)(this, AY), (0, lY.l)(this, LY, Number.MIN_VALUE)), this._orthoTop = ((0, lY.l)(this, mY), (0, lY.l)(this, PY, Number.MIN_VALUE)), this._orthoBottom = ((0, lY.l)(this, rY), (0, lY.l)(this, jY, Number.MAX_VALUE)), (0, lY.l)(this, cY), this.position = QY.scale(-1), this.direction = QY
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return qY.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(YY, QY, bY) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(YY) : this._setDefaultAutoExtendShadowProjectionMatrix(YY, QY, bY)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(YY) {
            const QY = this.F_().activeCamera;
            vY.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : QY ? QY.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : QY ? QY.maxZ : 1e4, YY, this.F_().GK().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(YY, QY, bY) {
            const lY = this.F_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const YY = vY.l.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let lY = Number.MAX_VALUE,
                HY = -Number.MAX_VALUE;
              for (let qY = 0; qY < bY.length; qY++) {
                const BY = bY[qY];
                if (!BY) continue;
                const VY = BY.x_().boundingBox;
                for (let bY = 0; bY < VY.vectorsWorld.length; bY++) vY.l.TransformCoordinatesToRef(VY.vectorsWorld[bY], QY, YY), YY.x < this._orthoLeft && (this._orthoLeft = YY.x), YY.y < this._orthoBottom && (this._orthoBottom = YY.y), YY.x > this._orthoRight && (this._orthoRight = YY.x), YY.y > this._orthoTop && (this._orthoTop = YY.y), this.autoCalcShadowZBounds && (YY.z < lY && (lY = YY.z), YY.z > HY && (HY = YY.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = lY, this._shadowMaxZ = HY)
            }
            const HY = this._orthoRight - this._orthoLeft,
              qY = this._orthoTop - this._orthoBottom,
              BY = void 0 !== this.shadowMinZ ? this.shadowMinZ : lY?.minZ || 0,
              VY = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : lY?.maxZ || 1e4,
              yY = this.F_().GK().B3;
            vY.d.OrthoOffCenterLHToRef(this._orthoLeft - HY * this.shadowOrthoScale, this._orthoRight + HY * this.shadowOrthoScale, this._orthoBottom - qY * this.shadowOrthoScale, this._orthoTop + qY * this.shadowOrthoScale, yY ? VY : BY, yY ? BY : VY, YY, this.F_().GK().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(YY, QY) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, QY), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, QY), this)
          }
          transferToNodeMaterialEffect(YY, QY) {
            return this.computeTransformedInformation() ? (YY.setFloat3(QY, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (YY.setFloat3(QY, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(YY) {
            const QY = this._scene.GK();
            return !QY.B3 && QY.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(YY) {
            const QY = this._scene.GK();
            return QY.B3 && QY.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(YY, QY) {
            YY["DIRLIGHT" + QY] = !0
          }
        }, (() => {
          const vY = "function" === typeof Symbol && Symbol.metadata ? Object.create(oY[Symbol.metadata] ?? null) : void 0;
          QY = [(0, HY.F)()], bY = [(0, HY.F)()], BY = [(0, HY.F)()], yY = [(0, HY.F)()], pY = [(0, HY.F)("orthoLeft")], ZY = [(0, HY.F)("orthoRight")], fY = [(0, HY.F)("orthoTop")], CY = [(0, HY.F)("orthoBottom")], (0, lY.k)(YY, null, QY, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: YY => "shadowFrustumSize" in YY,
              get: YY => YY.shadowFrustumSize
            },
            metadata: vY
          }, null, FY), (0, lY.k)(YY, null, bY, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: YY => "shadowOrthoScale" in YY,
              get: YY => YY.shadowOrthoScale
            },
            metadata: vY
          }, null, FY), (0, lY.k)(null, null, BY, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: YY => "autoUpdateExtends" in YY,
              get: YY => YY.autoUpdateExtends,
              set: (YY, QY) => {
                YY.autoUpdateExtends = QY
              }
            },
            metadata: vY
          }, xY, KY), (0, lY.k)(null, null, yY, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: YY => "autoCalcShadowZBounds" in YY,
              get: YY => YY.autoCalcShadowZBounds,
              set: (YY, QY) => {
                YY.autoCalcShadowZBounds = QY
              }
            },
            metadata: vY
          }, eY, DY), (0, lY.k)(null, null, pY, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: YY => "_orthoLeft" in YY,
              get: YY => YY._orthoLeft,
              set: (YY, QY) => {
                YY._orthoLeft = QY
              }
            },
            metadata: vY
          }, GY, AY), (0, lY.k)(null, null, ZY, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: YY => "_orthoRight" in YY,
              get: YY => YY._orthoRight,
              set: (YY, QY) => {
                YY._orthoRight = QY
              }
            },
            metadata: vY
          }, LY, mY), (0, lY.k)(null, null, fY, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: YY => "_orthoTop" in YY,
              get: YY => YY._orthoTop,
              set: (YY, QY) => {
                YY._orthoTop = QY
              }
            },
            metadata: vY
          }, PY, rY), (0, lY.k)(null, null, CY, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: YY => "_orthoBottom" in YY,
              get: YY => YY._orthoBottom,
              set: (YY, QY) => {
                YY._orthoBottom = QY
              }
            },
            metadata: vY
          }, jY, cY), vY && Object.defineProperty(YY, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vY
          })
        })(), YY
      })(),
      fY = !1;
    fY || (fY = !0, yY.e.AddNodeConstructor("Light_Type_1", ((YY, QY) => () => new ZY(YY, vY.l.Zero(), QY))), (0, pY.h)("BABYLON.DirectionalLight", ZY))
  },
  65525: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = bY(44742);
    class HY extends lY.f {
      constructor(YY, QY, bY, HY, vY) {
        let qY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          BY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          VY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          yY = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          pY = arguments.length > 9 ? arguments[9] : void 0,
          ZY = arguments.length > 10 ? arguments[10] : void 0,
          fY = arguments.length > 11 ? arguments[11] : void 0,
          CY = arguments.length > 12 ? arguments[12] : void 0;
        super(null, vY, !qY, BY, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, pY), this.format = HY, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== yY || (VY = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== yY || (VY = 1), this._texture = this._engine.createRawTexture(YY, QY, bY, HY, qY, BY, VY, null, yY, pY ?? 0, ZY ?? !1, CY), this.wrapU = lY.f.CLAMP_ADDRESSMODE, this.wrapV = lY.f.CLAMP_ADDRESSMODE, this._waitingForData = !!fY && !YY)
      }
      update(YY) {
        this.updateMipLevel(YY, 0)
      }
      updateMipLevel(YY, QY) {
        this._getEngine().updateRawTexture(this._texture, YY, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, QY), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const YY = new HY(null, this.getSize().width, this.getSize().height, this.format, this.F_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return YY._texture = this._texture, this._texture.incrementReferences(), YY
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 1, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 2, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 0, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 4, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 5, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(YY, QY, bY, lY) {
        return new HY(YY, QY, bY, 5, lY, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(YY, QY, bY, vY) {
        let qY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          BY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          VY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : lY.f.TRILINEAR_SAMPLINGMODE;
        return new HY(YY, QY, bY, 6, vY, qY, BY, VY, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(YY, QY, bY, vY) {
        let qY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          BY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          VY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : lY.f.TRILINEAR_SAMPLINGMODE;
        return new HY(YY, QY, bY, 6, vY, qY, BY, VY, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  65557: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY.b
    });
    var lY = bY(43037);
    (0, lY.e)()
  },
  65511: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.e
    });
    var lY = bY(43045);
    (0, lY.i)()
  },
  65522: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      e: () => vY,
      i: () => qY,
      k: () => BY
    });
    var lY = bY(42659);
    class HY {
      constructor(YY, QY, bY) {
        this.gradient = YY, this.color1 = QY, this.color2 = bY
      }
      getColorToRef(YY) {
        this.color2 ? lY.f.LerpToRef(this.color1, this.color2, Math.random(), YY) : YY.K3(this.color1)
      }
    }
    class vY {
      constructor(YY, QY) {
        this.gradient = YY, this.color = QY
      }
    }
    class qY {
      constructor(YY, QY, bY) {
        this.gradient = YY, this.factor1 = QY, this.factor2 = bY
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class BY {
      static GetCurrentGradient(YY, QY, bY) {
        if (QY[0].gradient > YY) return void bY(QY[0], QY[0], 1);
        for (let HY = 0; HY < QY.length - 1; HY++) {
          const lY = QY[HY],
            vY = QY[HY + 1];
          if (YY >= lY.gradient && YY <= vY.gradient) {
            return void bY(lY, vY, (YY - lY.gradient) / (vY.gradient - lY.gradient))
          }
        }
        const lY = QY.length - 1;
        bY(QY[lY], QY[lY], 1)
      }
    }
  },
  65528: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(42582),
      HY = bY(42597),
      vY = bY(42708);
    class qY {
      constructor() {
        this.direction1 = new lY.l(0, 1, 0), this.direction2 = new lY.l(0, 1, 0), this.minEmitBox = new lY.l(-.5, -.5, -.5), this.maxEmitBox = new lY.l(.5, .5, .5)
      }
      startDirectionFunction(YY, QY, bY, vY) {
        const qY = (0, HY.r)(this.direction1.x, this.direction2.x),
          BY = (0, HY.r)(this.direction1.y, this.direction2.y),
          VY = (0, HY.r)(this.direction1.z, this.direction2.z);
        if (vY) return QY.x = qY, QY.y = BY, void(QY.z = VY);
        lY.l.TransformNormalFromFloatsToRef(qY, BY, VY, YY, QY)
      }
      startPositionFunction(YY, QY, bY, vY) {
        const qY = (0, HY.r)(this.minEmitBox.x, this.maxEmitBox.x),
          BY = (0, HY.r)(this.minEmitBox.y, this.maxEmitBox.y),
          VY = (0, HY.r)(this.minEmitBox.z, this.maxEmitBox.z);
        if (vY) return QY.x = qY, QY.y = BY, void(QY.z = VY);
        lY.l.TransformCoordinatesFromFloatsToRef(qY, BY, VY, YY, QY)
      }
      clone() {
        const YY = new qY;
        return vY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2), YY.setVector3("minEmitBox", this.minEmitBox), YY.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(YY) {
        YY.addUniform("direction1", 3), YY.addUniform("direction2", 3), YY.addUniform("minEmitBox", 3), YY.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY.minEmitBox = this.minEmitBox.nbY(), YY.maxEmitBox = this.maxEmitBox.nbY(), YY
      }
      parse(YY) {
        lY.l.FromArrayToRef(YY.direction1, 0, this.direction1), lY.l.FromArrayToRef(YY.direction2, 0, this.direction2), lY.l.FromArrayToRef(YY.minEmitBox, 0, this.minEmitBox), lY.l.FromArrayToRef(YY.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  65519: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => aQ
    });
    var lY = bY(65522),
      HY = bY(42421),
      vY = bY(42582),
      qY = bY(42751),
      BY = bY(65525),
      VY = bY(42426),
      yY = bY(42894),
      pY = bY(42659),
      ZY = bY(65528),
      fY = bY(42708),
      CY = bY(42597);
    class oY {
      constructor() {
        this.direction1 = new vY.l(0, 1, 0), this.direction2 = new vY.l(0, 1, 0)
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(this.direction1.x, this.direction2.x),
          qY = (0, CY.r)(this.direction1.y, this.direction2.y),
          BY = (0, CY.r)(this.direction1.z, this.direction2.z);
        lY ? QY.TbY(HY, qY, BY) : vY.l.TransformNormalFromFloatsToRef(HY, qY, BY, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        lY ? QY.TbY(0, 0, 0) : vY.l.TransformCoordinatesFromFloatsToRef(0, 0, 0, YY, QY)
      }
      clone() {
        const YY = new oY;
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(YY) {
        YY.addUniform("direction1", 3), YY.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY
      }
      parse(YY) {
        vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2)
      }
    }
    class FY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = YY, this.radiusRange = QY, this.directionRandomizer = bY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = bY.position.subtract(YY.getTranslation()).normalize(),
          qY = (0, CY.r)(0, this.directionRandomizer),
          BY = (0, CY.r)(0, this.directionRandomizer),
          VY = (0, CY.r)(0, this.directionRandomizer);
        HY.x += qY, HY.y += BY, HY.z += VY, HY.normalize(), lY ? QY.K3(HY) : vY.l.TransformNormalFromFloatsToRef(HY.x, HY.y, HY.z, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        const HY = this.radius - (0, CY.r)(0, this.radius * this.radiusRange),
          qY = (0, CY.r)(0, 1),
          BY = (0, CY.r)(0, 2 * Math.PI),
          VY = Math.acos(2 * qY - 1),
          yY = HY * Math.cos(BY) * Math.sin(VY),
          pY = HY * Math.cos(VY),
          ZY = HY * Math.sin(BY) * Math.sin(VY);
        lY ? QY.TbY(yY, Math.abs(pY), ZY) : vY.l.TransformCoordinatesFromFloatsToRef(yY, Math.abs(pY), ZY, YY, QY)
      }
      clone() {
        const YY = new FY(this.radius, this.directionRandomizer);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat("radius", this.radius), YY.setFloat("radiusRange", this.radiusRange), YY.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 1), YY.addUniform("radiusRange", 1), YY.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.radius = this.radius, YY.radiusRange = this.radiusRange, YY.directionRandomizer = this.directionRandomizer, YY
      }
      parse(YY) {
        this.radius = YY.radius, this.radiusRange = YY.radiusRange, this.directionRandomizer = YY.directionRandomizer
      }
    }
    class xY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = YY, this.radiusRange = QY, this.directionRandomizer = bY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = bY.position.subtract(YY.getTranslation()).normalize(),
          qY = (0, CY.r)(0, this.directionRandomizer),
          BY = (0, CY.r)(0, this.directionRandomizer),
          VY = (0, CY.r)(0, this.directionRandomizer);
        HY.x += qY, HY.y += BY, HY.z += VY, HY.normalize(), lY ? QY.K3(HY) : vY.l.TransformNormalFromFloatsToRef(HY.x, HY.y, HY.z, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        const HY = this.radius - (0, CY.r)(0, this.radius * this.radiusRange),
          qY = (0, CY.r)(0, 1),
          BY = (0, CY.r)(0, 2 * Math.PI),
          VY = Math.acos(2 * qY - 1),
          yY = HY * Math.cos(BY) * Math.sin(VY),
          pY = HY * Math.cos(VY),
          ZY = HY * Math.sin(BY) * Math.sin(VY);
        lY ? QY.TbY(yY, pY, ZY) : vY.l.TransformCoordinatesFromFloatsToRef(yY, pY, ZY, YY, QY)
      }
      clone() {
        const YY = new xY(this.radius, this.directionRandomizer);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat("radius", this.radius), YY.setFloat("radiusRange", this.radiusRange), YY.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 1), YY.addUniform("radiusRange", 1), YY.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.radius = this.radius, YY.radiusRange = this.radiusRange, YY.directionRandomizer = this.directionRandomizer, YY
      }
      parse(YY) {
        this.radius = YY.radius, this.radiusRange = YY.radiusRange, this.directionRandomizer = YY.directionRandomizer
      }
    }
    class KY extends xY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vY.l(0, 1, 0),
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0);
        super(YY), this.direction1 = QY, this.direction2 = bY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(this.direction1.x, this.direction2.x),
          qY = (0, CY.r)(this.direction1.y, this.direction2.y),
          BY = (0, CY.r)(this.direction1.z, this.direction2.z);
        lY ? QY.TbY(HY, qY, BY) : vY.l.TransformNormalFromFloatsToRef(HY, qY, BY, YY, QY)
      }
      clone() {
        const YY = new KY(this.radius, this.direction1, this.direction2);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat("radius", this.radius), YY.setFloat("radiusRange", this.radiusRange), YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 1), YY.addUniform("radiusRange", 1), YY.addUniform("direction1", 3), YY.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const YY = super.serialize();
        return YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY
      }
      parse(YY) {
        super.parse(YY), vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2)
      }
    }
    class eY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = YY, this.height = QY, this.radiusRange = bY, this.directionRandomizer = lY, this._tempVector = vY.l.Zero()
      }
      startDirectionFunction(YY, QY, bY, lY, HY) {
        bY.position.subtractToRef(YY.getTranslation(), this._tempVector), this._tempVector.normalize(), vY.l.TransformNormalToRef(this._tempVector, HY, this._tempVector);
        const qY = (0, CY.r)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let BY = Math.atan2(this._tempVector.x, this._tempVector.z);
        BY += (0, CY.r)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = qY, this._tempVector.x = Math.sin(BY), this._tempVector.z = Math.cos(BY), this._tempVector.normalize(), lY ? QY.K3(this._tempVector) : vY.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(-this.height / 2, this.height / 2),
          qY = (0, CY.r)(0, 2 * Math.PI),
          BY = (0, CY.r)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          VY = Math.sqrt(BY) * this.radius,
          yY = VY * Math.cos(qY),
          pY = VY * Math.sin(qY);
        lY ? QY.TbY(yY, HY, pY) : vY.l.TransformCoordinatesFromFloatsToRef(yY, HY, pY, YY, QY)
      }
      clone() {
        const YY = new eY(this.radius, this.directionRandomizer);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat("radius", this.radius), YY.setFloat("height", this.height), YY.setFloat("radiusRange", this.radiusRange), YY.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 1), YY.addUniform("height", 1), YY.addUniform("radiusRange", 1), YY.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.radius = this.radius, YY.height = this.height, YY.radiusRange = this.radiusRange, YY.directionRandomizer = this.directionRandomizer, YY
      }
      parse(YY) {
        this.radius = YY.radius, this.height = YY.height, this.radiusRange = YY.radiusRange, this.directionRandomizer = YY.directionRandomizer
      }
    }
    class DY extends eY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0),
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vY.l(0, 1, 0);
        super(YY, QY, bY), this.direction1 = lY, this.direction2 = HY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(this.direction1.x, this.direction2.x),
          qY = (0, CY.r)(this.direction1.y, this.direction2.y),
          BY = (0, CY.r)(this.direction1.z, this.direction2.z);
        lY ? QY.TbY(HY, qY, BY) : vY.l.TransformNormalFromFloatsToRef(HY, qY, BY, YY, QY)
      }
      clone() {
        const YY = new DY(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat("radius", this.radius), YY.setFloat("height", this.height), YY.setFloat("radiusRange", this.radiusRange), YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 1), YY.addUniform("height", 1), YY.addUniform("radiusRange", 1), YY.addUniform("direction1", 3), YY.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const YY = super.serialize();
        return YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY
      }
      parse(YY) {
        super.parse(YY), vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2)
      }
    }
    class GY {
      get radius() {
        return this._radius
      }
      set radius(YY) {
        this._radius = YY, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(YY) {
        this._angle = YY, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = bY, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = QY, this.radius = YY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = bY.position.subtract(YY.getTranslation()).normalize(),
          qY = (0, CY.r)(0, this.directionRandomizer),
          BY = (0, CY.r)(0, this.directionRandomizer),
          VY = (0, CY.r)(0, this.directionRandomizer);
        HY.x += qY, HY.y += BY, HY.z += VY, HY.normalize(), lY ? QY.K3(HY) : vY.l.TransformNormalFromFloatsToRef(HY.x, HY.y, HY.z, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(0, 2 * Math.PI);
        let qY;
        this.emitFromSpawnPointOnly ? qY = 1e-4 : (qY = (0, CY.r)(0, this.heightRange), qY = 1 - qY * qY);
        let BY = this._radius - (0, CY.r)(0, this._radius * this.radiusRange);
        BY *= qY;
        const VY = BY * Math.sin(HY),
          yY = BY * Math.cos(HY),
          pY = qY * this._height;
        if (lY) return QY.x = VY, QY.y = pY, void(QY.z = yY);
        vY.l.TransformCoordinatesFromFloatsToRef(VY, pY, yY, YY, QY)
      }
      clone() {
        const YY = new GY(this._radius, this._angle, this.directionRandomizer);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setFloat2("radius", this._radius, this.radiusRange), YY.setFloat("coneAngle", this._angle), YY.setFloat2("height", this._height, this.heightRange), YY.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(YY) {
        YY.addUniform("radius", 2), YY.addUniform("coneAngle", 1), YY.addUniform("height", 2), YY.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let YY = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (YY += "\n#define CONEEMITTERSPAWNPOINT"), YY
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.radius = this._radius, YY.angle = this._angle, YY.directionRandomizer = this.directionRandomizer, YY.radiusRange = this.radiusRange, YY.heightRange = this.heightRange, YY.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, YY
      }
      parse(YY) {
        this.radius = YY.radius, this.angle = YY.angle, this.directionRandomizer = YY.directionRandomizer, this.radiusRange = void 0 !== YY.radiusRange ? YY.radiusRange : 1, this.heightRange = void 0 !== YY.heightRange ? YY.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== YY.emitFromSpawnPointOnly && YY.emitFromSpawnPointOnly
      }
    }
    class AY extends GY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0),
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0);
        super(YY, QY), this.direction1 = bY, this.direction2 = lY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = (0, CY.r)(this.direction1.x, this.direction2.x),
          qY = (0, CY.r)(this.direction1.y, this.direction2.y),
          BY = (0, CY.r)(this.direction1.z, this.direction2.z);
        lY ? QY.TbY(HY, qY, BY) : vY.l.TransformNormalFromFloatsToRef(HY, qY, BY, YY, QY)
      }
      clone() {
        const YY = new AY(this.radius, this.angle, this.direction1, this.direction2);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        super.applyToShader(YY), YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(YY) {
        super.buildUniformLayout(YY), YY.addUniform("direction1", 3), YY.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const YY = super.serialize();
        return YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY
      }
      parse(YY) {
        super.parse(YY), vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2)
      }
    }
    class LY {
      get mesh() {
        return this._mesh
      }
      set mesh(YY) {
        this._mesh !== YY && (this._mesh = YY, YY ? (this._indices = YY.FHY(), this._positions = YY.getVerticesData(qY.l.PositionKind), this._normals = YY.getVerticesData(qY.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = vY.l.Zero(), this._mesh = null, this.direction1 = new vY.l(0, 1, 0), this.direction2 = new vY.l(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = YY
      }
      startDirectionFunction(YY, QY, bY, lY) {
        if (this.useMeshNormalsForDirection && this._normals) return void vY.l.TransformNormalToRef(this._storedNormal, YY, QY);
        const HY = (0, CY.r)(this.direction1.x, this.direction2.x),
          qY = (0, CY.r)(this.direction1.y, this.direction2.y),
          BY = (0, CY.r)(this.direction1.z, this.direction2.z);
        lY ? QY.TbY(HY, qY, BY) : vY.l.TransformNormalFromFloatsToRef(HY, qY, BY, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        if (!this._indices || !this._positions) return;
        const HY = 3 * (Math.random() * (this._indices.length / 3) | 0),
          qY = Math.random(),
          BY = Math.random() * (1 - qY),
          VY = 1 - qY - BY,
          yY = this._indices[HY],
          pY = this._indices[HY + 1],
          ZY = this._indices[HY + 2],
          fY = vY.h.Rm[0],
          CY = vY.h.Rm[1],
          oY = vY.h.Rm[2],
          FY = vY.h.Rm[3];
        vY.l.FromArrayToRef(this._positions, 3 * yY, fY), vY.l.FromArrayToRef(this._positions, 3 * pY, CY), vY.l.FromArrayToRef(this._positions, 3 * ZY, oY), FY.x = qY * fY.x + BY * CY.x + VY * oY.x, FY.y = qY * fY.y + BY * CY.y + VY * oY.y, FY.z = qY * fY.z + BY * CY.z + VY * oY.z, lY ? QY.TbY(FY.x, FY.y, FY.z) : vY.l.TransformCoordinatesFromFloatsToRef(FY.x, FY.y, FY.z, YY, QY), this.useMeshNormalsForDirection && this._normals && (vY.l.FromArrayToRef(this._normals, 3 * yY, fY), vY.l.FromArrayToRef(this._normals, 3 * pY, CY), vY.l.FromArrayToRef(this._normals, 3 * ZY, oY), this._storedNormal.x = qY * fY.x + BY * CY.x + VY * oY.x, this._storedNormal.y = qY * fY.y + BY * CY.y + VY * oY.y, this._storedNormal.z = qY * fY.z + BY * CY.z + VY * oY.z)
      }
      clone() {
        const YY = new LY(this.mesh);
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {
        YY.setVector3("direction1", this.direction1), YY.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(YY) {
        YY.addUniform("direction1", 3), YY.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.direction1 = this.direction1.nbY(), YY.direction2 = this.direction2.nbY(), YY.meshId = this.mesh?.id, YY.useMeshNormalsForDirection = this.useMeshNormalsForDirection, YY
      }
      parse(YY, QY) {
        vY.l.FromArrayToRef(YY.direction1, 0, this.direction1), vY.l.FromArrayToRef(YY.direction2, 0, this.direction2), YY.meshId && QY && (this.mesh = QY.getLastMeshById(YY.meshId)), this.useMeshNormalsForDirection = YY.useMeshNormalsForDirection
      }
    }
    class mY {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(YY) {
        this._targetStopDuration !== YY && (this._targetStopDuration = YY)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(YY) {
        this._noiseTexture !== YY && (this._noiseTexture = YY, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(YY) {
        this._attractors.push(YY)
      }
      removeAttractor(YY) {
        const QY = this._attractors.indexOf(YY); - 1 !== QY && this._attractors.splice(QY, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(YY) {
        this._animationSheetEnabled !== YY && (this._animationSheetEnabled = YY)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(YY) {
        this._isAnimationSheetEnabled != YY && (this._isAnimationSheetEnabled = YY, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(YY) {
        this._useLogarithmicDepth = YY && this.F_().GK().getCaps().fragmentDepthSupported
      }
      F_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(YY) {
        switch (YY) {
          case mY.BLENDMODE_MULTIPLYADD:
            return;
          case mY.BLENDMODE_ADD:
            YY = 1;
            break;
          case mY.BLENDMODE_ONEONE:
            YY = 6;
            break;
          case mY.BLENDMODE_STANDARD:
            YY = 2;
            break;
          case mY.BLENDMODE_MULTIPLY:
            YY = 4;
            break;
          case mY.BLENDMODE_SUBTRACT:
            YY = 3
        }
        this._engine.setAlphaMode(YY)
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
      addEmitRateGradient(YY, QY, bY) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, YY, QY, bY), this
      }
      removeEmitRateGradient(YY) {
        return this._removeFactorGradient(this._emitRateGradients, YY), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : vY.l.Zero()
      }
      set direction1(YY) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = YY)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : vY.l.Zero()
      }
      set direction2(YY) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = YY)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : vY.l.Zero()
      }
      set minEmitBox(YY) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = YY)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : vY.l.Zero()
      }
      set maxEmitBox(YY) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = YY)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(YY) {
        this._billboardMode !== YY && (this._billboardMode = YY, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(YY) {
        this._isBillboardBased !== YY && (this._isBillboardBased = YY, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(YY) {
        this._attachImageProcessingConfiguration(YY)
      }
      _attachImageProcessingConfiguration(YY) {
        YY !== this._imageProcessingConfiguration && (!YY && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = YY)
      }
      _reset() {}
      _addFactorGradient(YY, QY, bY, HY) {
        const vY = new lY.i(QY, bY, HY);
        YY.push(vY), YY.sort(((YY, QY) => YY.gradient < QY.gradient ? -1 : YY.gradient > QY.gradient ? 1 : 0))
      }
      _removeFactorGradient(YY, QY) {
        if (!YY) return;
        let bY = 0;
        for (const lY of YY) {
          if (lY.gradient === QY) {
            YY.splice(bY, 1);
            break
          }
          bY++
        }
      }
      _removeGradientAndTexture(YY, QY, bY) {
        if (!QY) return this;
        let lY = 0;
        for (const HY of QY) {
          if (HY.gradient === YY) {
            QY.splice(lY, 1);
            break
          }
          lY++
        }
        return bY && bY.dispose(), this
      }
      constructor(YY) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = vY.l.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new vY.l(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = mY.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new vY.i(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new vY.l(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = vY.l.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new pY.f(1, 1, 1, 1), this.color2 = new pY.f(1, 1, 1, 1), this.colorDead = new pY.f(0, 0, 0, 1), this.textureMask = new pY.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new yY.d, this.id = YY, this.name = YY
      }
      createPointEmitter(YY, QY) {
        const bY = function(YY, QY) {
          const bY = new oY;
          return bY.direction1 = YY, bY.direction2 = QY, bY
        }(YY, QY);
        return this.particleEmitterType = bY, bY
      }
      createHemisphericEmitter() {
        const YY = function() {
          return new FY(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = YY, YY
      }
      createSphereEmitter() {
        const YY = function() {
          return new xY(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = YY, YY
      }
      createDirectedSphereEmitter() {
        const YY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vY.l(0, 1, 0),
            bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0);
          return new KY(YY, QY, bY)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vY.l(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0));
        return this.particleEmitterType = YY, YY
      }
      createCylinderEmitter() {
        const YY = function() {
          return new eY(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = YY, YY
      }
      createDirectedCylinderEmitter() {
        const YY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0),
            HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vY.l(0, 1, 0);
          return new DY(YY, QY, bY, lY, HY)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vY.l(0, 1, 0));
        return this.particleEmitterType = YY, YY
      }
      createConeEmitter() {
        const YY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new GY(YY, QY)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = YY, YY
      }
      createDirectedConeEmitter() {
        const YY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0),
            lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0);
          return new AY(YY, QY, bY, lY)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vY.l(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vY.l(0, 1, 0));
        return this.particleEmitterType = YY, YY
      }
      createBoxEmitter(YY, QY, bY, lY) {
        const HY = new ZY.b;
        return this.particleEmitterType = HY, this.direction1 = YY, this.direction2 = QY, this.minEmitBox = bY, this.maxEmitBox = lY, HY
      }
      createMeshEmitter() {
        const YY = function() {
          return new LY(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = YY, YY
      }
    }
    mY.BLENDMODE_ONEONE = 0, mY.BLENDMODE_STANDARD = 1, mY.BLENDMODE_ADD = 2, mY.BLENDMODE_MULTIPLY = 3, mY.BLENDMODE_MULTIPLYADD = 4, mY.BLENDMODE_SUBTRACT = -1;
    class PY {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new pY.f(0, 0, 0, 0), this.currentColor2 = new pY.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = vY.l.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class rY {
      constructor(YY) {
        this.particleSystem = YY, this.position = vY.l.Zero(), this.direction = vY.l.Zero(), this.color = new pY.f(0, 0, 0, 0), this.colorStep = new pY.f(0, 0, 0, 0), this.initialColor = new pY.f(0, 0, 0, 0), this.colorDead = new pY.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new vY.i(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new PY, this.id = rY._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let YY = this.age,
          QY = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === QY ? (QY = 1, YY = this._properties.randomCellOffset) : YY += this._properties.randomCellOffset);
        const bY = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let lY;
        lY = this._properties.initialSpriteCellLoop ? (0, CY.e)(YY * QY % this.lifeTime / this.lifeTime) : (0, CY.e)(YY * QY / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + lY * bY | 0
      }
      _inheritParticleInfoToSubEmitter(YY) {
        if (YY.particleSystem.emitter.position) {
          const QY = YY.particleSystem.emitter;
          if (QY.position.K3(this.position), YY.inheritDirection) {
            const YY = vY.h.Rm[0];
            this.direction.normalizeToRef(YY), QY.setDirection(YY, 0, Math.PI / 2)
          }
        } else {
          YY.particleSystem.emitter.K3(this.position)
        }
        this.direction.scaleToRef(YY.inheritedVelocityAmount / 2, vY.h.Rm[0]), YY.particleSystem._inheritedVelocityOffset.K3(vY.h.Rm[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const YY of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(YY)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = rY._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(YY) {
        YY.position.K3(this.position), this._properties.initialDirection ? YY._properties.initialDirection ? YY._properties.initialDirection.K3(this._properties.initialDirection) : YY._properties.initialDirection = this._properties.initialDirection.clone() : YY._properties.initialDirection = null, YY.direction.K3(this.direction), this._properties.localPosition && (YY._properties.localPosition ? YY._properties.localPosition.K3(this._properties.localPosition) : YY._properties.localPosition = this._properties.localPosition.clone()), YY.color.K3(this.color), YY.colorStep.K3(this.colorStep), YY.initialColor.K3(this.initialColor), YY.colorDead.K3(this.colorDead), YY.lifeTime = this.lifeTime, YY.age = this.age, YY._properties.randomCellOffset = this._properties.randomCellOffset, YY.size = this.size, YY.scale.K3(this.scale), YY.angle = this.angle, YY.angularSpeed = this.angularSpeed, YY.particleSystem = this.particleSystem, YY.cellIndex = this.cellIndex, YY.id = this.id, YY._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (YY._properties.currentColorGradient = this._properties.currentColorGradient, YY._properties.currentColor1.K3(this._properties.currentColor1), YY._properties.currentColor2.K3(this._properties.currentColor2)), this._properties.currentSizeGradient && (YY._properties.currentSizeGradient = this._properties.currentSizeGradient, YY._properties.currentSize1 = this._properties.currentSize1, YY._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (YY._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, YY._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, YY._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (YY._properties.currentVelocityGradient = this._properties.currentVelocityGradient, YY._properties.currentVelocity1 = this._properties.currentVelocity1, YY._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (YY._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, YY._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, YY._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (YY._properties.currentDragGradient = this._properties.currentDragGradient, YY._properties.currentDrag1 = this._properties.currentDrag1, YY._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (YY._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, YY._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, YY._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (YY.remapData && this.remapData ? YY.remapData.K3(this.remapData) : YY.remapData = new vY.o(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (YY._properties.randomNoiseCoordinates1 && YY._properties.randomNoiseCoordinates2 ? (YY._properties.randomNoiseCoordinates1.K3(this._properties.randomNoiseCoordinates1), YY._properties.randomNoiseCoordinates2.K3(this._properties.randomNoiseCoordinates2)) : (YY._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), YY._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), YY.metadata = this.metadata
      }
    }
    rY._Count = 0;
    var jY = bY(43816);
    class cY {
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
      constructor(YY, QY, bY, lY) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = QY, this.LZ = YY, this._scene = bY, this._host = lY, this._activeTargets = [], QY._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            tv: this._getCorrectLoopMode()
          }, this._animation.dataType === jY.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = vY.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const YY = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, YY)
        }
        if (this.LZ instanceof Array) {
          let YY = 0;
          for (const QY of this.LZ) this._preparePath(QY, YY), this._getOriginalValues(YY), YY++;
          this._targetIsArray = !0
        } else this._preparePath(this.LZ), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const HY = QY.getEvents();
        if (HY && HY.length > 0)
          for (const vY of HY) this._events.push(vY._clone());
        this._enableBlending = YY && YY.animationPropertiesOverride ? YY.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bY = this._animation.targetPropertyPath;
        if (bY.length > 1) {
          let lY = YY;
          for (let YY = 0; YY < bY.length - 1; YY++) {
            const QY = bY[YY];
            if (lY = lY[QY], void 0 === lY) throw new Error(`Invalid property (${QY}) in property path (${bY.join(".")})`)
          }
          this._targetPath = bY[bY.length - 1], this._activeTargets[QY] = lY
        } else this._targetPath = bY[0], this._activeTargets[QY] = YY;
        if (void 0 === this._activeTargets[QY][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${bY.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.LZ instanceof Array) {
            let YY = 0;
            for (const QY of this.LZ) void 0 !== this._originalValue[YY] && this._setValue(QY, this._activeTargets[YY], this._originalValue[YY], -1, YY), YY++
          } else void 0 !== this._originalValue[0] && this._setValue(this.LZ, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let YY = 0; YY < this._events.length; YY++) this._events[YY].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const YY = this._animation.runtimeAnimations.indexOf(this);
        YY > -1 && this._animation.runtimeAnimations.splice(YY, 1)
      }
      setValue(YY, QY) {
        if (this._targetIsArray)
          for (let bY = 0; bY < this.LZ.length; bY++) {
            const lY = this.LZ[bY];
            this._setValue(lY, this._activeTargets[bY], YY, QY, bY)
          } else this._setValue(this.LZ, this._directTarget, YY, QY, 0)
      }
      _getOriginalValues() {
        let YY, QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const bY = this._activeTargets[QY];
        if (jY.c.InheritOriginalValueFromActiveAnimations) {
          const YY = this._scene._activeAnimatables;
          for (let lY = 0; lY < YY.length; lY++) {
            const HY = YY[lY]._runtimeAnimations;
            for (let YY = 0; YY < HY.length; YY++) {
              const lY = HY[YY];
              if (lY !== this && lY._targetPath === this._targetPath)
                for (let YY = 0; YY < lY._activeTargets.length; YY++)
                  if (lY._activeTargets[YY] === bY && void 0 !== lY._originalValue[YY]) return void(lY._originalValue[YY] && lY._originalValue[YY].clone ? this._originalValue[QY] = lY._originalValue[YY].clone() : this._originalValue[QY] = lY._originalValue[YY])
            }
          }
        }
        YY = bY.getLocalMatrix && "_matrix" === this._targetPath ? bY.getLocalMatrix() : bY[this._targetPath], YY && YY.clone ? this._originalValue[QY] = YY.clone() : this._originalValue[QY] = YY
      }
      _registerTargetForLateAnimationBinding(YY, QY) {
        const bY = YY.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(bY), bY._lateAnimationHolders || (bY._lateAnimationHolders = {}), bY._lateAnimationHolders[YY.targetPath] || (bY._lateAnimationHolders[YY.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: QY
        }), YY.isAdditive ? (bY._lateAnimationHolders[YY.targetPath].additiveAnimations.push(YY), bY._lateAnimationHolders[YY.targetPath].totalAdditiveWeight += YY.weight) : (bY._lateAnimationHolders[YY.targetPath].animations.push(YY), bY._lateAnimationHolders[YY.targetPath].totalWeight += YY.weight)
      }
      _setValue(YY, QY, bY, lY, HY) {
        const qY = this._scene._animationWrites,
          BY = this._scene._animationWriteCount++;
        let VY = qY[BY];
        if (VY || (VY = qY[BY] = {
            runtimeAnimation: this,
            target: YY,
            weight: lY,
            additive: !1,
            blendingFactor: 1,
            sf: !1
          }), VY.runtimeAnimation = this, VY.target = YY, VY.weight = lY, VY.additive = this.isAdditive, VY.sf = !1, this._currentActiveTarget = QY, this._weight = lY, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const YY = QY[this._targetPath];
            YY.clone ? this._originalBlendValue = YY.clone() : this._originalBlendValue = YY
          }
          this._originalBlendValue.m ? jY.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? vY.d.DecomposeLerpToRef(this._originalBlendValue, bY, this._blendingFactor, this._currentValue) : this._currentValue = vY.d.DecomposeLerp(this._originalBlendValue, bY, this._blendingFactor) : this._currentValue ? vY.d.LerpToRef(this._originalBlendValue, bY, this._blendingFactor, this._currentValue) : this._currentValue = vY.d.Lerp(this._originalBlendValue, bY, this._blendingFactor) : this._currentValue = jY.c._UniversalLerp(this._originalBlendValue, bY, this._blendingFactor);
          const lY = YY && YY.animationPropertiesOverride ? YY.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          VY.blendingFactor = this._blendingFactor, this._blendingFactor += lY
        } else VY.blendingFactor = 1, this._currentValue ? this._currentValue.K3 ? this._currentValue.K3(bY) : this._currentValue = bY : this._currentValue = bY?.clone ? bY.clone() : bY; - 1 !== lY ? this._registerTargetForLateAnimationBinding(this, this._originalValue[HY]) : this._animationState.tv === jY.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[HY], QY[this._targetPath]) : QY[this._targetPath] = this._originalValue[HY] + this._currentValue : QY[this._targetPath] = this._currentValue, YY.pHY && YY.pHY(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.LZ && this.LZ.animationPropertiesOverride) {
          return "MorphTarget" === this.LZ.getClassName?.() && null == this.LZ._animationPropertiesOverride ? this._animation.tv : this.LZ.animationPropertiesOverride.tv
        }
        return this._animation.tv
      }
      goToFrame(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const bY = this._animation.getKeys();
        YY < bY[0].frame ? YY = bY[0].frame : YY > bY[bY.length - 1].frame && (YY = bY[bY.length - 1].frame);
        const lY = this._events;
        if (lY.length)
          for (let vY = 0; vY < lY.length; vY++) lY[vY].onlyOnce || (lY[vY].isDone = lY[vY].frame < YY);
        this._currentFrame = YY;
        const HY = this._animation._interpolate(YY, this._animationState);
        this.setValue(HY, QY)
      }
      _prepareForSpeedRatioChange(YY) {
        const QY = this._previousElapsedTime * (this._animation.framePerSecond * YY) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - QY
      }
      animate(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const qY = this._animation,
          BY = qY.targetPropertyPath;
        if (!BY || BY.length < 1) return this._stopped = !0, !1;
        let VY, yY = !0;
        const pY = this._events;
        let ZY;
        if (this._coreRuntimeAnimation) ZY = bY - QY, VY = this._coreRuntimeAnimation.currentFrame, this._currentFrame = VY, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let vY;
          (QY < this._minFrame || QY > this._maxFrame) && (QY = this._minFrame), (bY < this._minFrame || bY > this._maxFrame) && (bY = this._maxFrame), ZY = bY - QY;
          let BY = YY * (qY.framePerSecond * HY) / 1e3 + this._absoluteFrameOffset,
            fY = 0,
            CY = !1;
          const oY = lY && this._animationState.tv === jY.c.ANIMATIONLOOPMODE_YOYO;
          if (oY) {
            const YY = (BY - QY) / ZY,
              bY = Math.sin(YY * Math.PI);
            BY = Math.abs(bY) * ZY + QY;
            const lY = bY >= 0 ? 1 : -1;
            this._yoyoDirection !== lY && (CY = !0), this._yoyoDirection = lY
          }
          if (this._previousElapsedTime = YY, this._previousAbsoluteFrame = BY, !lY && bY >= QY && (BY >= ZY && HY > 0 || BY <= 0 && HY < 0)) yY = !1, fY = qY.evaluate(bY);
          else if (!lY && QY >= bY && (BY <= ZY && HY < 0 || BY >= 0 && HY > 0)) yY = !1, fY = qY.evaluate(QY);
          else if (this._animationState.tv !== jY.c.ANIMATIONLOOPMODE_CYCLE) {
            const YY = bY.toString() + QY.toString();
            if (!this._offsetsCache[YY]) {
              this._animationState.repeatCount = 0, this._animationState.tv = jY.c.ANIMATIONLOOPMODE_CYCLE;
              const lY = qY._interpolate(QY, this._animationState),
                HY = qY._interpolate(bY, this._animationState);
              switch (this._animationState.tv = this._getCorrectLoopMode(), qY.dataType) {
                case jY.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[YY] = HY - lY;
                  break;
                case jY.c.ANIMATIONTYPE_QUATERNION:
                case jY.c.ANIMATIONTYPE_VECTOR3:
                case jY.c.ANIMATIONTYPE_VECTOR2:
                case jY.c.ANIMATIONTYPE_SIZE:
                case jY.c.ANIMATIONTYPE_COLOR3:
                case jY.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[YY] = HY.subtract(lY)
              }
              this._highLimitsCache[YY] = HY
            }
            fY = this._highLimitsCache[YY], vY = this._offsetsCache[YY]
          }
          if (void 0 === vY) switch (qY.dataType) {
            case jY.c.ANIMATIONTYPE_FLOAT:
              vY = 0;
              break;
            case jY.c.ANIMATIONTYPE_QUATERNION:
              vY = jY.j;
              break;
            case jY.c.ANIMATIONTYPE_VECTOR3:
              vY = jY.q;
              break;
            case jY.c.ANIMATIONTYPE_VECTOR2:
              vY = jY.p;
              break;
            case jY.c.ANIMATIONTYPE_SIZE:
              vY = jY.m;
              break;
            case jY.c.ANIMATIONTYPE_COLOR3:
              vY = jY.g;
              break;
            case jY.c.ANIMATIONTYPE_COLOR4:
              vY = jY.h
          }
          const FY = this._host ? this._host.syncRoot : null;
          let xY, KY = this._playbackFrames,
            eY = !1;
          if (FY) {
            const YY = FY.toFrame - FY.fromFrame,
              bY = FY.masterFrame,
              lY = (bY - FY.fromFrame) / YY;
            VY = QY + ZY * lY;
            const HY = FY.getAnimations()[0];
            if (HY && 0 !== YY) {
              const YY = ZY * lY,
                QY = HY._playbackTo - HY._playbackFrom;
              if (0 !== QY && HY._playbackFrom <= FY.fromFrame && HY._playbackTo >= FY.toFrame) {
                KY = ZY * Math.round((HY._playbackFrames - (HY._currentFrame - HY._playbackFrom)) / QY) + YY
              } else eY = (bY - this._playbackSyncMasterFrame) * (HY._playbackFrames - this._playbackSyncMasterPlayed) < 0, KY = YY;
              eY = eY || HY._playbackJumped, this._playbackSyncMasterPlayed = HY._playbackFrames, this._playbackSyncMasterFrame = bY
            }
          } else VY = BY > 0 && QY > bY || BY < 0 && QY < bY ? yY && 0 !== ZY ? bY + BY % ZY : QY : yY && 0 !== ZY ? QY + BY % ZY : bY;
          if (!oY && (HY > 0 && this.currentFrame > VY || HY < 0 && this.currentFrame < VY) || oY && CY) {
            this._onLoop();
            for (let YY = 0; YY < pY.length; YY++) pY[YY].onlyOnce || (pY[YY].isDone = !1);
            this._animationState.key = HY > 0 ? 0 : qY.getKeys().length - 1
          }
          if (this._currentFrame = VY, this._animationState.repeatCount = 0 === ZY ? 0 : BY / ZY | 0, this._animationState.highLimitValue = fY, this._animationState.offsetValue = vY, this._playbackFrom = QY, this._playbackTo = bY, this._playbackJumped = eY, this._playbackSyncRoot = FY, FY) xY = KY;
          else if (yY) xY = oY ? VY === QY && BY === bY ? ZY : VY - QY : BY;
          else {
            const YY = 0 !== ZY ? Math.floor(this._playbackFrames / ZY) : 0;
            xY = (VY === bY ? YY + 1 : YY) * ZY
          }
          this._playbackFrames = xY, this._playbackProgress = this._animationState.tv === jY.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? ZY : xY
        }
        const fY = qY._interpolate(VY, this._animationState);
        if (this.setValue(fY, vY), pY.length)
          for (let CY = 0; CY < pY.length; CY++)
            if (ZY >= 0 && VY >= pY[CY].frame && pY[CY].frame >= QY || ZY < 0 && VY <= pY[CY].frame && pY[CY].frame <= QY) {
              const YY = pY[CY];
              YY.isDone || (YY.onlyOnce && (pY.splice(CY, 1), CY--), YY.isDone = !0, YY.action(VY))
            } return yY || (this._stopped = !0), yY
      }
    }
    var hY = bY(42502);
    class wY {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(YY) {
        this._weight = -1 !== YY ? Math.min(Math.max(YY, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(YY) {
        for (let QY = 0; QY < this._runtimeAnimations.length; QY++) {
          this._runtimeAnimations[QY]._prepareForSpeedRatioChange(YY)
        }
        this._speedRatio = YY, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          BY = arguments.length > 6 ? arguments[6] : void 0,
          VY = arguments.length > 7 ? arguments[7] : void 0,
          yY = arguments.length > 8 ? arguments[8] : void 0,
          pY = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ZY = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = QY, this.fromFrame = bY, this.toFrame = lY, this.loopAnimation = vY, this.onAnimationEnd = BY, this.onAnimationLoop = yY, this.isAdditive = pY, this.playOrder = ZY, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.GZ = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new HY.d, this.onAnimationLoopObservable = new HY.d, this._scene = YY, VY && this.appendAnimations(QY, VY), this._speedRatio = qY, YY._activeAnimatables.push(this)
      }
      syncWith(YY) {
        if (this._syncRoot = YY, YY) {
          const YY = this._scene._activeAnimatables.indexOf(this);
          YY > -1 && (this._scene._activeAnimatables.splice(YY, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(YY, QY) {
        for (let bY = 0; bY < QY.length; bY++) {
          const lY = QY[bY],
            HY = new cY(YY, lY, this._scene, this);
          HY._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(HY)
        }
      }
      getAnimationByTargetProperty(YY) {
        const QY = this._runtimeAnimations;
        for (let bY = 0; bY < QY.length; bY++)
          if (QY[bY].animation.targetProperty === YY) return QY[bY].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(YY) {
        const QY = this._runtimeAnimations;
        for (let bY = 0; bY < QY.length; bY++)
          if (QY[bY].animation.targetProperty === YY) return QY[bY];
        return null
      }
      reset() {
        const YY = this._runtimeAnimations;
        for (let QY = 0; QY < YY.length; QY++) YY[QY].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(YY) {
        const QY = this._runtimeAnimations;
        for (let bY = 0; bY < QY.length; bY++) QY[bY].animation.enableBlending = !0, QY[bY].animation.blendingSpeed = YY
      }
      disableBlending() {
        const YY = this._runtimeAnimations;
        for (let QY = 0; QY < YY.length; QY++) YY[QY].animation.enableBlending = !1
      }
      goToFrame(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = this._runtimeAnimations;
        if (bY[0]) {
          const QY = bY[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? bY[0].currentFrame;
          const lY = 0 === this.speedRatio ? 0 : (YY - this._frameToSyncFromJump) / QY * 1e3 / this.speedRatio;
          this._manualJumpDelay = -lY
        }
        for (let lY = 0; lY < bY.length; lY++) bY[lY].goToFrame(YY, QY ? this._weight : -1);
        this._goToFrame = YY
      }
      get paused() {
        return this.GZ
      }
      pause() {
        this.GZ || (this.GZ = !0)
      }
      restart() {
        this.GZ = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (YY || QY) {
          const HY = this._scene._activeAnimatables.indexOf(this);
          if (HY > -1) {
            const vY = this._runtimeAnimations;
            for (let bY = vY.length - 1; bY >= 0; bY--) {
              const lY = vY[bY];
              YY && lY.animation.name != YY || (QY && !QY(lY.target) || (lY.dispose(), vY.splice(bY, 1)))
            }
            0 == vY.length && (bY || this._scene._activeAnimatables.splice(HY, 1), lY || this._raiseOnAnimationEnd())
          }
        } else {
          const YY = this._scene._activeAnimatables.indexOf(this);
          if (YY > -1) {
            bY || this._scene._activeAnimatables.splice(YY, 1);
            const QY = this._runtimeAnimations;
            for (let YY = 0; YY < QY.length; YY++) QY[YY].dispose();
            this._runtimeAnimations.length = 0, lY || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((YY => {
          this.onAnimationEndObservable.add((() => {
            YY(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(YY) {
        if (this.GZ) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = YY), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = YY, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += YY - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !wY.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let QY = !1;
        const bY = this._runtimeAnimations;
        let lY;
        for (lY = 0; lY < bY.length; lY++) {
          const HY = bY[lY].animate(YY - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          QY = QY || HY
        }
        if (this.animationStarted = QY, !QY) {
          if (this.disposeOnEnd)
            for (lY = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(lY, 1), lY = 0; lY < bY.length; lY++) bY[lY].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return QY
      }
    }

    function dY(YY) {
      if (0 === YY.totalWeight && 0 === YY.totalAdditiveWeight) return YY.originalValue;
      let QY = 1;
      const bY = vY.h.Rm[0],
        lY = vY.h.Rm[1],
        HY = vY.h.Quaternion[0];
      let qY = 0;
      const BY = YY.animations[0],
        VY = YY.originalValue;
      let yY, pY = !1;
      if (YY.totalWeight < 1) yY = 1 - YY.totalWeight, VY.decompose(lY, HY, bY);
      else {
        if (qY = 1, QY = YY.totalWeight, yY = BY.weight / QY, 1 == yY) {
          if (!YY.totalAdditiveWeight) return BY.currentValue;
          pY = !0
        }
        BY.currentValue.decompose(lY, HY, bY)
      }
      if (!pY) {
        lY.scaleInPlace(yY), bY.scaleInPlace(yY), HY.scaleInPlace(yY);
        for (let BY = qY; BY < YY.animations.length; BY++) {
          const qY = YY.animations[BY];
          if (0 === qY.weight) continue;
          yY = qY.weight / QY;
          const VY = vY.h.Rm[2],
            pY = vY.h.Rm[3],
            ZY = vY.h.Quaternion[1];
          qY.currentValue.decompose(pY, ZY, VY), pY.scaleAndAddToRef(yY, lY), ZY.scaleAndAddToRef(vY.f.Dot(HY, ZY) > 0 ? yY : -yY, HY), VY.scaleAndAddToRef(yY, bY)
        }
        HY.normalize()
      }
      for (let fY = 0; fY < YY.additiveAnimations.length; fY++) {
        const QY = YY.additiveAnimations[fY];
        if (0 === QY.weight) continue;
        const qY = vY.h.Rm[2],
          BY = vY.h.Rm[3],
          VY = vY.h.Quaternion[1];
        QY.currentValue.decompose(BY, VY, qY), BY.multiplyToRef(lY, BY), vY.l.LerpToRef(lY, BY, QY.weight, lY), HY.multiplyToRef(VY, VY), vY.f.SlerpToRef(HY, VY, QY.weight, HY), qY.scaleAndAddToRef(QY.weight, bY)
      }
      const ZY = BY ? BY._animationState.workValue : vY.h.Matrix[0].clone();
      return vY.d.ComposeToRef(lY, HY, bY, ZY), ZY
    }

    function gY(YY, QY) {
      if (0 === YY.totalWeight && 0 === YY.totalAdditiveWeight) return QY;
      const bY = YY.animations[0],
        lY = YY.originalValue;
      let HY = QY;
      if (0 === YY.totalWeight && YY.totalAdditiveWeight > 0) HY.K3(lY);
      else if (1 === YY.animations.length) {
        if (vY.f.SlerpToRef(lY, bY.currentValue, Math.min(1, YY.totalWeight), HY), 0 === YY.totalAdditiveWeight) return HY
      } else if (YY.animations.length > 1) {
        let bY, qY, BY = 1;
        if (YY.totalWeight < 1) {
          const QY = 1 - YY.totalWeight;
          bY = [], qY = [], bY.push(lY), qY.push(QY)
        } else {
          if (2 === YY.animations.length && (vY.f.SlerpToRef(YY.animations[0].currentValue, YY.animations[1].currentValue, YY.animations[1].weight / YY.totalWeight, QY), 0 === YY.totalAdditiveWeight)) return QY;
          bY = [], qY = [], BY = YY.totalWeight
        }
        for (let QY = 0; QY < YY.animations.length; QY++) {
          const lY = YY.animations[QY];
          bY.push(lY.currentValue), qY.push(lY.weight / BY)
        }
        let VY = 0;
        for (let YY = 0; YY < bY.length;) YY ? (VY += qY[YY], vY.f.SlerpToRef(HY, bY[YY], qY[YY] / VY, HY), YY++) : (vY.f.SlerpToRef(bY[YY], bY[YY + 1], qY[YY + 1] / (qY[YY] + qY[YY + 1]), QY), HY = QY, VY = qY[YY] + qY[YY + 1], YY += 2)
      }
      for (let qY = 0; qY < YY.additiveAnimations.length; qY++) {
        const QY = YY.additiveAnimations[qY];
        0 !== QY.weight && (HY.multiplyToRef(QY.currentValue, vY.h.Quaternion[0]), vY.f.SlerpToRef(HY, vY.h.Quaternion[0], QY.weight, HY))
      }
      return HY
    }

    function zY(YY, QY) {
      QY && (QY.prototype.copyAnimationRange = function(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new jY.c(this.name, "_matrix", YY.animations[0].framePerSecond, jY.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const vY = YY.animations[0].getRange(QY);
        if (!vY) return !1;
        const qY = vY.from,
          BY = vY.to,
          VY = YY.animations[0].getKeys(),
          yY = YY.length,
          pY = YY.getParent(),
          ZY = this.getParent(),
          fY = lY && pY && yY && this.length && yY !== this.length,
          CY = fY && ZY && pY ? ZY.length / pY.length : 1,
          oY = lY && !ZY && HY && (1 !== HY.x || 1 !== HY.y || 1 !== HY.z),
          FY = this.animations[0].getKeys();
        let xY, KY, eY;
        for (let DY = 0, GY = VY.length; DY < GY; DY++) xY = VY[DY], xY.frame >= qY && xY.frame <= BY && (lY ? (eY = xY.value.clone(), fY ? (KY = eY.getTranslation(), eY.setTranslation(KY.scaleInPlace(CY))) : oY && HY ? (KY = eY.getTranslation(), eY.setTranslation(KY.multiplyInPlace(HY))) : eY = xY.value) : eY = xY.value, FY.push({
          frame: xY.frame + bY,
          value: eY
        }));
        return this.animations[0].createRange(QY, qY + bY, BY + bY), !0
      }), YY && (YY.prototype._animate = function(YY) {
        const QY = this._animationWrites,
          bY = this._animationWriteCount;
        let lY = 0;
        for (let vY = this._animationStepWriteCount; vY < bY; vY++) {
          const YY = QY[vY];
          YY.sf && -1 === YY.weight || (YY.sf = !0, QY[vY] = QY[lY], QY[lY] = YY, lY++)
        }
        for (let vY = lY; vY < bY; vY++) {
          const YY = QY[vY];
          YY.runtimeAnimation = null, YY.target = null
        }
        if (this._animationWriteCount = lY, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const HY = hY.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = HY
        }
        this.deltaTime = void 0 !== YY ? YY : this.useConstantAnimationDeltaTime ? 16 : (HY - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = HY;
        const qY = this._activeAnimatables;
        if (0 === qY.length) return;
        this._animationTime += this.deltaTime;
        const BY = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let vY = 0; vY < qY.length; vY++) {
          const YY = qY[vY];
          !YY._animate(BY) && YY.disposeOnEnd && vY--
        }! function(YY) {
          if (YY._registeredForLateAnimationBindings.length) {
            for (let QY = 0; QY < YY._registeredForLateAnimationBindings.length; QY++) {
              const bY = YY._registeredForLateAnimationBindings.data[QY];
              for (const YY in bY._lateAnimationHolders) {
                const QY = bY._lateAnimationHolders[YY],
                  lY = QY.animations[0],
                  HY = QY.originalValue;
                if (void 0 === HY || null === HY) continue;
                const qY = jY.c.AllowMatrixDecomposeForInterpolation && HY.m;
                let BY = bY[YY];
                if (qY) BY = dY(QY);
                else if (void 0 !== HY.w) BY = gY(QY, BY || vY.f.Identity());
                else {
                  let YY = 0,
                    bY = 1;
                  const vY = lY && lY._animationState.tv === jY.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (QY.totalWeight < 1) BY = vY ? HY.clone ? HY.clone() : HY : lY && HY.scale ? HY.scale(1 - QY.totalWeight) : lY ? HY * (1 - QY.totalWeight) : HY.clone ? HY.clone() : HY;
                  else if (lY) {
                    bY = QY.totalWeight;
                    const qY = lY.weight / bY;
                    BY = 1 !== qY ? lY.currentValue.scale ? lY.currentValue.scale(qY) : lY.currentValue * qY : (QY.animations.length > 1 || QY.additiveAnimations.length > 0) && lY.currentValue.clone ? lY.currentValue.clone() : lY.currentValue, vY && (BY.addToRef ? BY.addToRef(HY, BY) : BY += HY), YY = 1
                  }
                  for (let lY = YY; lY < QY.animations.length; lY++) {
                    const YY = QY.animations[lY],
                      HY = YY.weight / bY;
                    HY && (YY.currentValue.scaleAndAddToRef ? YY.currentValue.scaleAndAddToRef(HY, BY) : BY += YY.currentValue * HY)
                  }
                  for (let lY = 0; lY < QY.additiveAnimations.length; lY++) {
                    const YY = QY.additiveAnimations[lY],
                      bY = YY.weight;
                    bY && (YY.currentValue.scaleAndAddToRef ? YY.currentValue.scaleAndAddToRef(bY, BY) : BY += YY.currentValue * bY)
                  }
                }
                bY[YY] = BY
              }
              bY._lateAnimationHolders = {}
            }
            YY._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, YY.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((YY, QY) => YY.playOrder - QY.playOrder))
      }, YY.prototype.beginWeightedAnimation = function(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          HY = arguments.length > 4 ? arguments[4] : void 0,
          vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          qY = arguments.length > 6 ? arguments[6] : void 0,
          BY = arguments.length > 7 ? arguments[7] : void 0,
          VY = arguments.length > 8 ? arguments[8] : void 0,
          yY = arguments.length > 9 ? arguments[9] : void 0,
          pY = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const ZY = this.beginAnimation(YY, QY, bY, HY, vY, qY, BY, !1, VY, yY, pY);
        return ZY.weight = lY, ZY
      }, YY.prototype.beginAnimation = function(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          vY = arguments.length > 5 ? arguments[5] : void 0,
          qY = arguments.length > 6 ? arguments[6] : void 0,
          BY = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          VY = arguments.length > 8 ? arguments[8] : void 0,
          yY = arguments.length > 9 ? arguments[9] : void 0,
          pY = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (HY < 0) {
          const YY = QY;
          QY = bY, bY = YY, HY = -HY
        }
        QY > bY && (HY = -HY), BY && this.stopAnimation(YY, void 0, VY), qY || (qY = new wY(this, YY, QY, bY, lY, HY, vY, void 0, yY, pY));
        const ZY = !VY || VY(YY);
        if (YY.animations && ZY && qY.appendAnimations(YY, YY.animations), YY.getAnimatables) {
          const pY = YY.getAnimatables();
          for (let YY = 0; YY < pY.length; YY++) this.beginAnimation(pY[YY], QY, bY, lY, HY, vY, qY, BY, VY, yY)
        }
        return qY.reset(), qY
      }, YY.prototype.beginHierarchyAnimation = function(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          qY = arguments.length > 6 ? arguments[6] : void 0,
          BY = arguments.length > 7 ? arguments[7] : void 0,
          VY = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          yY = arguments.length > 9 ? arguments[9] : void 0,
          pY = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const ZY = YY.getDescendants(QY),
          fY = [];
        fY.push(this.beginAnimation(YY, bY, lY, HY, vY, qY, BY, VY, yY, void 0, pY));
        for (const CY of ZY) fY.push(this.beginAnimation(CY, bY, lY, HY, vY, qY, BY, VY, yY, void 0, pY));
        return fY
      }, YY.prototype.beginDirectAnimation = function(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (vY < 0) {
          const YY = bY;
          bY = lY, lY = YY, vY = -vY
        }
        bY > lY && (vY = -vY);
        return new wY(this, YY, bY, lY, HY, vY, arguments.length > 6 ? arguments[6] : void 0, QY, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, YY.prototype.beginDirectHierarchyAnimation = function(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        let yY = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const pY = YY.getDescendants(QY),
          ZY = [];
        ZY.push(this.beginDirectAnimation(YY, bY, lY, HY, vY, qY, BY, VY, yY));
        for (const fY of pY) ZY.push(this.beginDirectAnimation(fY, bY, lY, HY, vY, qY, BY, VY, yY));
        return ZY
      }, YY.prototype.getAnimatableByTarget = function(YY) {
        for (let QY = 0; QY < this._activeAnimatables.length; QY++)
          if (this._activeAnimatables[QY].target === YY) return this._activeAnimatables[QY];
        return null
      }, YY.prototype.getAllAnimatablesByTarget = function(YY) {
        const QY = [];
        for (let bY = 0; bY < this._activeAnimatables.length; bY++) this._activeAnimatables[bY].target === YY && QY.push(this._activeAnimatables[bY]);
        return QY
      }, YY.prototype.stopAnimation = function(YY, QY, bY) {
        const lY = this.getAllAnimatablesByTarget(YY);
        for (const HY of lY) HY.stop(QY, bY)
      }, YY.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let YY = 0; YY < this._activeAnimatables.length; YY++) this._activeAnimatables[YY].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const YY of this.animationGroups) YY.stop()
      })
    }
    wY.ProcessPausedAnimatables = !1;
    var iY, uY = bY(42592),
      OY = bY(42849),
      WY = bY(42479);
    class tY extends OY.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(YY) {
        (YY.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.K3(YY), this._markAsDirtyAndDecompose())
      }
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          BY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(YY, QY.F_(), !1), this.name = YY, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = QY, this._localMatrix = lY?.clone() ?? vY.d.Identity(), this._restMatrix = HY ?? this._localMatrix.clone(), this._bindMatrix = qY ?? this._localMatrix.clone(), this._index = BY, this._absoluteMatrix = new vY.d, this._absoluteBindMatrix = new vY.d, this._absoluteInverseBindMatrix = new vY.d, this._finalMatrix = new vY.d, QY.bones.push(this), this.setParent(bY, !1), this._updateAbsoluteBindMatrices()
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
      set parent(YY) {
        this.setParent(YY)
      }
      setParent(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== YY) {
          if (this.parent) {
            const YY = this.parent.children.indexOf(this); - 1 !== YY && this.parent.children.splice(YY, 1)
          }
          this._parentNode = YY, this.parent && this.parent.children.push(this), QY && this._updateAbsoluteBindMatrices(), this.pHY()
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
      setRestMatrix(YY) {
        this._restMatrix.K3(YY)
      }
      setRestPose(YY) {
        this.setRestMatrix(YY)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(YY) {
        this.KHY(YY)
      }
      setBindPose(YY) {
        this.setBindMatrix(YY)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const YY = vY.h.Rm[0],
            QY = vY.h.Quaternion[0],
            bY = vY.h.Rm[1];
          this.getRestMatrix().decompose(YY, QY, bY), this._linkedTransformNode.position.K3(bY), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? vY.f.Identity(), this._linkedTransformNode.rotationQuaternion.K3(QY), this._linkedTransformNode.KZ.K3(YY)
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
      linkTransformNode(YY) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = YY, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.IHY
      }
      set position(YY) {
        this._decompose(), this.IHY.K3(YY), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(YY) {
        this.setRotation(YY)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(YY) {
        this.setRotationQuaternion(YY)
      }
      get KZ() {
        return this.getScale()
      }
      set KZ(YY) {
        this.setScale(YY)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = vY.l.Zero(), this._localRotation = vY.f.Zero(), this.IHY = vY.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.IHY))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, vY.d.ComposeToRef(this._localScaling, this._localRotation, this.IHY, this._localMatrix)) : this._needToCompose = !1)
      }
      KHY(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.K3(YY), QY && this._updateAbsoluteBindMatrices(), bY ? this._matrix = YY : this.pHY()
      }
      _updateAbsoluteBindMatrices(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (YY || (YY = this._bindMatrix), this.parent ? YY.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.K3(YY), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), QY)
          for (let bY = 0; bY < this.children.length; bY++) this.children[bY]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      pHY() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.pHY(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.pHY(), this._needToDecompose = !0
      }
      _updatePosition(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0,
          lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const HY = this.getLocalMatrix();
        if (0 == QY) lY ? (HY.addAtIndex(12, YY.x), HY.addAtIndex(13, YY.y), HY.addAtIndex(14, YY.z)) : HY.setTranslationFromFloats(YY.x, YY.y, YY.z);
        else {
          const QY = tY._TmpMats[0],
            qY = tY._TmpVecs[0];
          this.parent ? (QY.K3(this.parent.getAbsoluteMatrix()), bY && QY.multiplyToRef(bY.getWorldMatrix(), QY)) : vY.d.IdentityToRef(QY), lY && QY.setTranslationFromFloats(0, 0, 0), QY.invert(), vY.l.TransformCoordinatesToRef(YY, QY, qY), lY ? (HY.addAtIndex(12, qY.x), HY.addAtIndex(13, qY.y), HY.addAtIndex(14, qY.z)) : HY.setTranslationFromFloats(qY.x, qY.y, qY.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(YY, QY, bY, !0)
      }
      setPosition(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(YY, QY, bY, !1)
      }
      setAbsolutePosition(YY, QY) {
        this.setPosition(YY, 1, QY)
      }
      scale(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const HY = this.getLocalMatrix(),
          qY = tY._TmpMats[0];
        vY.d.ScalingToRef(YY, QY, bY, qY), qY.multiplyToRef(HY, HY), qY.invert();
        for (const vY of this.children) {
          const lY = vY.getLocalMatrix();
          lY.multiplyToRef(qY, lY), lY.multiplyAtIndex(12, YY), lY.multiplyAtIndex(13, QY), lY.multiplyAtIndex(14, bY), vY._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), lY)
          for (const vY of this.children) vY.scale(YY, QY, bY, lY)
      }
      setScale(YY) {
        this._decompose(), this._localScaling.K3(YY), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(YY) {
        this._decompose(), YY.K3(this._localScaling)
      }
      setYawPitchRoll(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          HY = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === lY) {
          const qY = tY._TmpQuat;
          return vY.f.RotationYawPitchRollToRef(YY, QY, bY, qY), void this.setRotationQuaternion(qY, lY, HY)
        }
        const qY = tY._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(qY, HY)) return;
        const BY = tY._TmpMats[1];
        vY.d.RotationYawPitchRollToRef(YY, QY, bY, BY), qY.multiplyToRef(BY, BY), this._rotateWithMatrix(BY, lY, HY)
      }
      rotate(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 ? arguments[3] : void 0;
        const HY = tY._TmpMats[0];
        HY.setTranslationFromFloats(0, 0, 0), vY.d.RotationAxisToRef(YY, QY, HY), this._rotateWithMatrix(HY, bY, lY)
      }
      setAxisAngle(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === bY) {
          const HY = tY._TmpQuat;
          return vY.f.RotationAxisToRef(YY, QY, HY), void this.setRotationQuaternion(HY, bY, lY)
        }
        const HY = tY._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(HY, lY)) return;
        const qY = tY._TmpMats[1];
        vY.d.RotationAxisToRef(YY, QY, qY), HY.multiplyToRef(qY, qY), this._rotateWithMatrix(qY, bY, lY)
      }
      setRotation(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(YY.y, YY.x, YY.z, QY, bY)
      }
      setRotationQuaternion(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === QY) return this._decompose(), this._localRotation.K3(YY), void this._markAsDirtyAndCompose();
        const lY = tY._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(lY, bY)) return;
        const HY = tY._TmpMats[1];
        vY.d.FromQuaternionToRef(YY, HY), lY.multiplyToRef(HY, HY), this._rotateWithMatrix(HY, QY, bY)
      }
      setRotationMatrix(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === QY) {
          const lY = tY._TmpQuat;
          return vY.f.FromRotationMatrixToRef(YY, lY), void this.setRotationQuaternion(lY, QY, bY)
        }
        const lY = tY._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(lY, bY)) return;
        const HY = tY._TmpMats[1];
        HY.K3(YY), lY.multiplyToRef(YY, HY), this._rotateWithMatrix(HY, QY, bY)
      }
      _rotateWithMatrix(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = this.getLocalMatrix(),
          HY = lY.m[12],
          vY = lY.m[13],
          qY = lY.m[14],
          BY = this.getParent(),
          VY = tY._TmpMats[3],
          yY = tY._TmpMats[4];
        BY && 1 == QY ? (bY ? (VY.K3(bY.getWorldMatrix()), BY.getAbsoluteMatrix().multiplyToRef(VY, VY)) : VY.K3(BY.getAbsoluteMatrix()), yY.K3(VY), yY.invert(), lY.multiplyToRef(VY, lY), lY.multiplyToRef(YY, lY), lY.multiplyToRef(yY, lY)) : 1 == QY && bY ? (VY.K3(bY.getWorldMatrix()), yY.K3(VY), yY.invert(), lY.multiplyToRef(VY, lY), lY.multiplyToRef(YY, lY), lY.multiplyToRef(yY, lY)) : lY.multiplyToRef(YY, lY), lY.setTranslationFromFloats(HY, vY, qY), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(YY, QY) {
        const bY = tY._TmpMats[2];
        return YY.K3(this.getAbsoluteMatrix()), QY ? (YY.multiplyToRef(QY.getWorldMatrix(), YY), vY.d.ScalingToRef(QY.KZ.x, QY.KZ.y, QY.KZ.z, bY)) : vY.d.IdentityToRef(bY), YY.invert(), !isNaN(YY.m[0]) && (bY.multiplyAtIndex(0, this._scalingDeterminant), YY.multiplyToRef(bY, YY), !0)
      }
      PD() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.l.Zero();
        return this.getPositionToRef(YY, QY, bY), bY
      }
      getPositionToRef() {
        let YY = arguments.length > 1 ? arguments[1] : void 0,
          QY = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const YY = this.getLocalMatrix();
          QY.x = YY.m[12], QY.y = YY.m[13], QY.z = YY.m[14]
        } else {
          const bY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
          YY && bY.multiplyToRef(YY.getWorldMatrix(), bY), QY.x = bY.m[12], QY.y = bY.m[13], QY.z = bY.m[14]
        }
      }
      getAbsolutePosition() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const QY = vY.l.Zero();
        return this.getPositionToRef(1, YY, QY), QY
      }
      getAbsolutePositionToRef(YY, QY) {
        this.getPositionToRef(1, YY, QY)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.K3(this._localMatrix);
          const YY = this._skeleton.getPoseMatrix();
          YY && this._absoluteMatrix.multiplyToRef(YY, this._absoluteMatrix)
        }
        const YY = this.children,
          QY = YY.length;
        for (let bY = 0; bY < QY; bY++) YY[bY].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      CHY(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.l.Zero();
        return this.getDirectionToRef(YY, QY, bY), bY
      }
      getDirectionToRef(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
        QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), vY.l.TransformNormalToRef(YY, lY, bY), bY.normalize()
      }
      getRotation() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.l.Zero();
        return this.getRotationToRef(YY, QY, bY), bY
      }
      getRotationToRef() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = tY._TmpQuat;
        this.getRotationQuaternionToRef(YY, QY, lY), lY.toEulerAnglesToRef(bY)
      }
      getRotationQuaternion() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.f.Identity();
        return this.getRotationQuaternionToRef(YY, QY, bY), bY
      }
      getRotationQuaternionToRef() {
        let YY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QY = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), QY.K3(this._localRotation);
        else {
          const bY = tY._TmpMats[0],
            lY = this.getAbsoluteMatrix();
          YY ? lY.multiplyToRef(YY.getWorldMatrix(), bY) : bY.K3(lY), bY.multiplyAtIndex(0, this._scalingDeterminant), bY.multiplyAtIndex(1, this._scalingDeterminant), bY.multiplyAtIndex(2, this._scalingDeterminant), bY.decompose(void 0, QY, void 0)
        }
      }
      getRotationMatrix() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 ? arguments[1] : void 0;
        const bY = vY.d.Identity();
        return this.getRotationMatrixToRef(YY, QY, bY), bY
      }
      getRotationMatrixToRef() {
        let YY = arguments.length > 1 ? arguments[1] : void 0,
          QY = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(QY);
        else {
          const bY = tY._TmpMats[0],
            lY = this.getAbsoluteMatrix();
          YY ? lY.multiplyToRef(YY.getWorldMatrix(), bY) : bY.K3(lY), bY.multiplyAtIndex(0, this._scalingDeterminant), bY.multiplyAtIndex(1, this._scalingDeterminant), bY.multiplyAtIndex(2, this._scalingDeterminant), bY.getRotationMatrixToRef(QY)
        }
      }
      getAbsolutePositionFromLocal(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.l.Zero();
        return this.getAbsolutePositionFromLocalToRef(YY, QY, bY), bY
      }
      getAbsolutePositionFromLocalToRef(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
        QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), vY.l.TransformCoordinatesToRef(YY, lY, bY)
      }
      getLocalPositionFromAbsolute(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const bY = vY.l.Zero();
        return this.getLocalPositionFromAbsoluteToRef(YY, QY, bY), bY
      }
      getLocalPositionFromAbsoluteToRef(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = tY._TmpMats[0].K3(this.getAbsoluteMatrix());
        QY && lY.multiplyToRef(QY.getWorldMatrix(), lY), lY.invert(), vY.l.TransformCoordinatesToRef(YY, lY, bY)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const YY = this._skeleton.bones.indexOf(this);
        if (-1 !== YY && this._skeleton.bones.splice(YY, 1), this._parentNode && this._parentNode.children) {
          const YY = this._parentNode.children,
            QY = YY.indexOf(this); - 1 !== QY && YY.splice(QY, 1)
        }
        super.dispose()
      }
    }
    tY._TmpVecs = (0, uY.d)(2, vY.l.Zero), tY._TmpQuat = vY.f.Identity(), tY._TmpMats = (0, uY.d)(5, vY.d.Identity), (iY = tY.prototype).copyAnimationRange ?? (iY.copyAnimationRange = (0, WY.e)("Bone", "copyAnimationRange"));
    var EY = bY(42699);
    let UY = !1;
    var NY = bY(42557),
      IY = bY(42941),
      sY = bY(42952),
      nY = bY(42948),
      MY = bY(42733);

    function aY(YY, QY) {
      const bY = (0, CY.r)(0, 1);
      pY.f.LerpToRef(QY.color1, QY.color2, bY, YY.color)
    }

    function XY(YY, QY) {
      QY.colorDead.subtractToRef(YY.color, QY._colorDiff), QY._colorDiff.scaleToRef(1 / YY.lifeTime, YY.colorStep)
    }

    function TY(YY, QY) {
      YY._properties.currentColorGradient = QY._colorGradients[0], YY._properties.currentColorGradient.getColorToRef(YY.color), YY._properties.currentColor1.K3(YY.color), QY._colorGradients.length > 1 ? QY._colorGradients[1].getColorToRef(YY._properties.currentColor2) : YY._properties.currentColor2.K3(YY.color)
    }

    function RY(YY, QY) {
      const bY = QY._colorGradients;
      lY.k.GetCurrentGradient(QY._ratio, bY, ((QY, bY, lY) => {
        QY !== YY._properties.currentColorGradient && (YY._properties.currentColor1.K3(YY._properties.currentColor2), bY.getColorToRef(YY._properties.currentColor2), YY._properties.currentColorGradient = QY), pY.f.LerpToRef(YY._properties.currentColor1, YY._properties.currentColor2, lY, YY.color), YY.color.a < 0 && (YY.color.a = 0)
      }))
    }

    function SY(YY, QY) {
      YY.colorStep.scaleToRef(QY._scaledUpdateSpeed, QY._scaledColorStep), YY.color.addInPlace(QY._scaledColorStep), YY.color.a < 0 && (YY.color.a = 0)
    }

    function JY(YY, QY) {
      lY.k.GetCurrentGradient(QY._ratio, QY._angularSpeedGradients, ((QY, bY, lY) => {
        QY !== YY._properties.currentAngularSpeedGradient && (YY._properties.currentAngularSpeed1 = YY._properties.currentAngularSpeed2, YY._properties.currentAngularSpeed2 = bY.getFactor(), YY._properties.currentAngularSpeedGradient = QY), YY.angularSpeed = (0, CY.n)(YY._properties.currentAngularSpeed1, YY._properties.currentAngularSpeed2, lY)
      }))
    }

    function kY(YY, QY) {
      YY.angle += YY.angularSpeed * QY._scaledUpdateSpeed
    }

    function YQ(YY, QY) {
      QY.particleEmitterType.startDirectionFunction(QY._emitterWorldMatrix, YY.direction, YY, QY.isLocal, QY._emitterInverseWorldMatrix)
    }

    function QQ(YY, QY) {
      QY.startDirectionFunction(QY._emitterWorldMatrix, YY.direction, YY, QY.isLocal)
    }

    function bQ(YY, QY) {
      YY._properties.currentVelocityGradient = QY._velocityGradients[0], YY._properties.currentVelocity1 = YY._properties.currentVelocityGradient.getFactor(), QY._velocityGradients.length > 1 ? YY._properties.currentVelocity2 = QY._velocityGradients[1].getFactor() : YY._properties.currentVelocity2 = YY._properties.currentVelocity1
    }

    function lQ(YY, QY) {
      YY._properties.currentLimitVelocityGradient = QY._limitVelocityGradients[0], YY._properties.currentLimitVelocity1 = YY._properties.currentLimitVelocityGradient.getFactor(), QY._limitVelocityGradients.length > 1 ? YY._properties.currentLimitVelocity2 = QY._limitVelocityGradients[1].getFactor() : YY._properties.currentLimitVelocity2 = YY._properties.currentLimitVelocity1
    }

    function HQ(YY, QY) {
      lY.k.GetCurrentGradient(QY._ratio, QY._velocityGradients, ((QY, bY, lY) => {
        QY !== YY._properties.currentVelocityGradient && (YY._properties.currentVelocity1 = YY._properties.currentVelocity2, YY._properties.currentVelocity2 = bY.getFactor(), YY._properties.currentVelocityGradient = QY), YY._properties.directionScale *= (0, CY.n)(YY._properties.currentVelocity1, YY._properties.currentVelocity2, lY)
      }))
    }

    function vQ(YY, QY) {
      lY.k.GetCurrentGradient(QY._ratio, QY._limitVelocityGradients, ((bY, lY, HY) => {
        bY !== YY._properties.currentLimitVelocityGradient && (YY._properties.currentLimitVelocity1 = YY._properties.currentLimitVelocity2, YY._properties.currentLimitVelocity2 = lY.getFactor(), YY._properties.currentLimitVelocityGradient = bY);
        const vY = (0, CY.n)(YY._properties.currentLimitVelocity1, YY._properties.currentLimitVelocity2, HY);
        YY.direction.length() > vY && YY.direction.scaleInPlace(QY.limitVelocityDamping)
      }))
    }

    function qQ(YY) {
      YY.direction.scaleToRef(YY._properties.directionScale, YY._properties.scaledDirection)
    }

    function BQ(YY, QY) {
      QY.particleEmitterType.startPositionFunction(QY._emitterWorldMatrix, YY.position, YY, QY.isLocal)
    }

    function VQ(YY, QY) {
      QY.startPositionFunction(QY._emitterWorldMatrix, YY.position, YY, QY.isLocal)
    }

    function yQ(YY, QY) {
      YY._properties.localPosition ? YY._properties.localPosition.K3(YY.position) : YY._properties.localPosition = YY.position.clone(), vY.l.TransformCoordinatesToRef(YY._properties.localPosition, QY._emitterWorldMatrix, YY.position)
    }

    function pQ(YY, QY) {
      QY.isLocal && YY._properties.localPosition ? (YY._properties.localPosition.addInPlace(YY._properties.scaledDirection), vY.l.TransformCoordinatesToRef(YY._properties.localPosition, QY._emitterWorldMatrix, YY.position)) : YY.position.addInPlace(YY._properties.scaledDirection)
    }

    function ZQ(YY, QY) {
      YY._properties.currentDragGradient = QY._dragGradients[0], YY._properties.currentDrag1 = YY._properties.currentDragGradient.getFactor(), QY._dragGradients.length > 1 ? YY._properties.currentDrag2 = QY._dragGradients[1].getFactor() : YY._properties.currentDrag2 = YY._properties.currentDrag1
    }

    function fQ(YY, QY) {
      lY.k.GetCurrentGradient(QY._ratio, QY._dragGradients, ((QY, bY, lY) => {
        QY !== YY._properties.currentDragGradient && (YY._properties.currentDrag1 = YY._properties.currentDrag2, YY._properties.currentDrag2 = bY.getFactor(), YY._properties.currentDragGradient = QY);
        const HY = (0, CY.n)(YY._properties.currentDrag1, YY._properties.currentDrag2, lY);
        YY._properties.scaledDirection.scaleInPlace(1 - HY)
      }))
    }

    function CQ(YY, QY) {
      YY._properties.randomNoiseCoordinates1 && YY._properties.randomNoiseCoordinates2 ? (YY._properties.randomNoiseCoordinates1.TbY(Math.random(), Math.random(), Math.random()), YY._properties.randomNoiseCoordinates2.TbY(Math.random(), Math.random(), Math.random())) : (YY._properties.randomNoiseCoordinates1 = new vY.l(Math.random(), Math.random(), Math.random()), YY._properties.randomNoiseCoordinates2 = new vY.l(Math.random(), Math.random(), Math.random()))
    }

    function oQ(YY, QY) {
      const bY = QY._noiseTextureData,
        lY = QY._noiseTextureSize;
      if (bY && lY && YY._properties.randomNoiseCoordinates1 && YY._properties.randomNoiseCoordinates2) {
        const HY = QY._fetchR(YY._properties.randomNoiseCoordinates1.x, YY._properties.randomNoiseCoordinates1.y, lY.width, lY.height, bY),
          qY = QY._fetchR(YY._properties.randomNoiseCoordinates1.z, YY._properties.randomNoiseCoordinates2.x, lY.width, lY.height, bY),
          BY = QY._fetchR(YY._properties.randomNoiseCoordinates2.y, YY._properties.randomNoiseCoordinates2.z, lY.width, lY.height, bY),
          VY = vY.h.Rm[0],
          yY = vY.h.Rm[1];
        VY.TbY((2 * HY - 1) * QY.noiseStrength.x, (2 * qY - 1) * QY.noiseStrength.y, (2 * BY - 1) * QY.noiseStrength.z), VY.scaleToRef(QY._tempScaledUpdateSpeed, yY), YY.direction.addInPlace(yY)
      }
    }

    function FQ(YY, QY) {
      QY.gravity.scaleToRef(QY._tempScaledUpdateSpeed, QY._scaledGravity), YY.direction.addInPlace(QY._scaledGravity)
    }

    function xQ(YY, QY) {
      YY.size = (0, CY.r)(QY.minSize, QY.maxSize), YY.scale.TbY((0, CY.r)(QY.minScaleX, QY.maxScaleX), (0, CY.r)(QY.minScaleY, QY.maxScaleY))
    }

    function KQ(YY, QY) {
      YY._properties.currentSizeGradient = QY._sizeGradients[0], YY._properties.currentSize1 = YY._properties.currentSizeGradient.getFactor(), YY.size = YY._properties.currentSize1, QY._sizeGradients.length > 1 ? YY._properties.currentSize2 = QY._sizeGradients[1].getFactor() : YY._properties.currentSize2 = YY._properties.currentSize1, YY.scale.TbY((0, CY.r)(QY.minScaleX, QY.maxScaleX), (0, CY.r)(QY.minScaleY, QY.maxScaleY))
    }

    function eQ(YY, QY) {
      const bY = QY._actualFrame / QY.targetStopDuration;
      lY.k.GetCurrentGradient(bY, QY._startSizeGradients, ((bY, lY, HY) => {
        bY !== QY._currentStartSizeGradient && (QY._currentStartSize1 = QY._currentStartSize2, QY._currentStartSize2 = lY.getFactor(), QY._currentStartSizeGradient = bY);
        const vY = (0, CY.n)(QY._currentStartSize1, QY._currentStartSize2, HY);
        YY.scale.scaleInPlace(vY)
      }))
    }

    function DQ(YY, QY) {
      lY.k.GetCurrentGradient(QY._ratio, QY._sizeGradients, ((QY, bY, lY) => {
        QY !== YY._properties.currentSizeGradient && (YY._properties.currentSize1 = YY._properties.currentSize2, YY._properties.currentSize2 = bY.getFactor(), YY._properties.currentSizeGradient = QY), YY.size = (0, CY.n)(YY._properties.currentSize1, YY._properties.currentSize2, lY)
      }))
    }

    function GQ(YY, QY) {
      YY.remapData = new vY.o(0, 1, 0, 1)
    }

    function AQ(YY, QY) {
      QY._colorRemapGradients && QY._colorRemapGradients.length > 0 && lY.k.GetCurrentGradient(QY._ratio, QY._colorRemapGradients, ((QY, bY, lY) => {
        const HY = (0, CY.n)(QY.factor1, bY.factor1, lY),
          vY = (0, CY.n)(QY.factor2, bY.factor2, lY);
        YY.remapData.x = HY, YY.remapData.y = vY - HY
      })), QY._alphaRemapGradients && QY._alphaRemapGradients.length > 0 && lY.k.GetCurrentGradient(QY._ratio, QY._alphaRemapGradients, ((QY, bY, lY) => {
        const HY = (0, CY.n)(QY.factor1, bY.factor1, lY),
          vY = (0, CY.n)(QY.factor2, bY.factor2, lY);
        YY.remapData.z = HY, YY.remapData.w = vY - HY
      }))
    }

    function LQ(YY, QY) {
      const bY = (0, CY.e)(QY._actualFrame / QY.targetStopDuration);
      lY.k.GetCurrentGradient(bY, QY._lifeTimeGradients, ((QY, lY) => {
        const HY = QY,
          vY = lY,
          qY = HY.getFactor(),
          BY = vY.getFactor(),
          VY = (bY - HY.gradient) / (vY.gradient - HY.gradient);
        YY.lifeTime = (0, CY.n)(qY, BY, VY)
      })), QY._emitPower = (0, CY.r)(QY.minEmitPower, QY.maxEmitPower)
    }

    function mQ(YY, QY) {
      YY.lifeTime = (0, CY.r)(QY.minLifeTime, QY.maxLifeTime), QY._emitPower = (0, CY.r)(QY.minEmitPower, QY.maxEmitPower)
    }

    function PQ(YY, QY) {
      0 === QY._emitPower ? (YY._properties.initialDirection ? YY._properties.initialDirection.K3(YY.direction) : YY._properties.initialDirection = YY.direction.clone(), YY.direction.set(0, 0, 0)) : (YY._properties.initialDirection = null, YY.direction.scaleInPlace(QY._emitPower)), YY.direction.addInPlace(QY._inheritedVelocityOffset)
    }

    function rQ(YY, QY) {
      YY.angularSpeed = (0, CY.r)(QY.minAngularSpeed, QY.maxAngularSpeed), YY.angle = (0, CY.r)(QY.minInitialRotation, QY.maxInitialRotation)
    }

    function jQ(YY, QY) {
      YY._properties.currentAngularSpeedGradient = QY._angularSpeedGradients[0], YY.angularSpeed = YY._properties.currentAngularSpeedGradient.getFactor(), YY._properties.currentAngularSpeed1 = YY.angularSpeed, QY._angularSpeedGradients.length > 1 ? YY._properties.currentAngularSpeed2 = QY._angularSpeedGradients[1].getFactor() : YY._properties.currentAngularSpeed2 = YY._properties.currentAngularSpeed1, YY.angle = (0, CY.r)(QY.minInitialRotation, QY.maxInitialRotation)
    }

    function cQ(YY, QY) {
      YY._properties.initialStartSpriteCellId = QY.startSpriteCellID, YY._properties.initialEndSpriteCellId = QY.endSpriteCellID, YY._properties.initialSpriteCellLoop = QY.spriteCellLoop
    }

    function hQ(YY, QY) {
      YY.previousItem = QY.previousItem, YY.nextItem = QY, QY.previousItem && (QY.previousItem.nextItem = YY), QY.previousItem = YY
    }

    function wQ(YY, QY) {
      YY.previousItem = QY, YY.nextItem = QY.nextItem, QY.nextItem && (QY.nextItem.previousItem = YY), QY.nextItem = YY
    }

    function dQ(YY) {
      YY.previousItem && (YY.previousItem.nextItem = YY.nextItem), YY.nextItem && (YY.nextItem.previousItem = YY.previousItem)
    }
    var gQ = bY(42984);
    class zQ extends mY {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(YY) {
        this._startDirectionFunction !== YY && (this._startDirectionFunction = YY, this._directionCreation.process = YY ? QQ : YQ)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(YY) {
        this._startPositionFunction !== YY && (this._startPositionFunction = YY, this._positionCreation.process = YY ? VQ : BQ)
      }
      set onDispose(YY) {
        this._onDisposeObserver && this.h_.remove(this._onDisposeObserver), this._onDisposeObserver = this.h_.add(YY)
      }
      get E1() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(YY) {
        this._useRampGradients !== YY && (this._useRampGradients = YY, this._resetEffect(), YY ? (this._rampCreation = {
          process: GQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: AQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._remapGradientProcessing, this._gravityProcessing))) : (dQ(this._rampCreation), dQ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(YY) {
        this._isLocal !== YY && (this._isLocal = YY, YY ? (this._isLocalCreation = {
          process: yQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._isLocalCreation, this._positionCreation)) : dQ(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(YY) {
        this._animationSheetEnabled !== YY && (this._animationSheetEnabled = YY, YY ? (this._sheetCreation = {
          process: cQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._sheetCreation, this._colorDeadCreation)) : dQ(this._sheetCreation), this._reset())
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
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[YY]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[YY] ?? this._customWrappers[0]
      }
      setCustomEffect(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[QY] = new IY.b(this._engine), this._customWrappers[QY].effect = YY, this._customWrappers[QY].drawContext && (this._customWrappers[QY].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new HY.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(YY) {
        if (this.noiseTexture !== YY) {
          if (this._noiseTexture = YY, !YY) return dQ(this._noiseCreation), void dQ(this._noiseProcessing);
          this._noiseCreation = {
            process: CQ,
            previousItem: null,
            nextItem: null
          }, wQ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: oQ,
            previousItem: null,
            nextItem: null
          }, wQ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          BY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          yY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        UY || (UY = !0, zY(EY.i, tY)), (0, NY.d)(), super(YY), this._emitterInverseWorldMatrix = vY.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new vY.l, this.h_ = new HY.d, this.onStoppedObservable = new HY.d, this.onStartedObservable = new HY.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new pY.f(0, 0, 0, 0), this._colorDiff = new pY.f(0, 0, 0, 0), this._scaledGravity = vY.l.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = YY => {}, this.recycleParticle = YY => {
          const QY = this._particles.pop();
          QY !== YY && QY.copyTo(YY), QY.metadata = null, this._stockParticles.push(QY)
        }, this._createParticle = () => {
          let YY;
          return 0 !== this._stockParticles.length ? (YY = this._stockParticles.pop(), YY._reset()) : YY = new rY(this), this._prepareParticle(YY), YY
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = QY, this._epsilon = BY, bY && "Scene" !== bY.getClassName() ? (this._engine = bY, this.defaultProjectionMatrix = vY.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = bY || VY.c.LastCreatedScene, this._engine = this._scene.GK(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.mw.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: mQ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: BQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: YQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: PQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: xQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: rQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: aY,
          previousItem: null,
          nextItem: null
        }, wQ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: XY,
          previousItem: null,
          nextItem: null
        }, wQ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, yY || (this._colorProcessing = {
          process: SY,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: kY,
          previousItem: null,
          nextItem: null
        }, wQ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: qQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: pQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: FQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = qY, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new IY.b(this._engine)
        }, this._customWrappers[0].effect = lY, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new ZY.b, this.updateFunction = YY => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((YY => {
            this._noiseTextureData = YY
          })));
          const QY = YY === this._particles;
          for (let bY = 0; bY < YY.length; bY++) {
            const lY = YY[bY];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const HY = lY.age;
            if (lY.age += this._tempScaledUpdateSpeed, lY.age > lY.lifeTime) {
              const YY = lY.age - HY,
                QY = lY.lifeTime - HY;
              this._tempScaledUpdateSpeed = QY * this._tempScaledUpdateSpeed / YY, lY.age = lY.lifeTime
            }
            this._ratio = lY.age / lY.lifeTime, lY._properties.directionScale = this._tempScaledUpdateSpeed;
            let vY = this._updateQueueStart;
            for (; vY;) vY.process(lY, this), vY = vY.nextItem;
            if (this._isAnimationSheetEnabled && !yY && lY.updateCellIndex(), lY._inheritParticleInfoToSubEmitters(), lY.age >= lY.lifeTime) {
              if (this._emitFromParticle(lY), lY._properties.attachedSubEmitters) {
                for (const YY of lY._properties.attachedSubEmitters) YY.particleSystem.disposeOnStop = !0, YY.particleSystem.stop();
                lY._properties.attachedSubEmitters = null
              }
              this.recycleParticle(lY), QY && bY--
            } else;
          }
        }
      }
      serialize(YY) {
        throw new Error("Method not implemented.")
      }
      clone(YY, QY) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = LQ : this._lifeTimeCreation.process = mQ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: eQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (dQ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(YY) {
        this.targetStopDuration !== YY && (this._targetStopDuration = YY, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(YY, QY, bY) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, YY, QY, bY), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(YY) {
        return this._removeFactorGradient(this._lifeTimeGradients, YY), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(YY, QY, bY) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = KQ, this._sizeGradientProcessing = {
          process: DQ,
          previousItem: null,
          nextItem: null
        }, hQ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, YY, QY, bY), this
      }
      removeSizeGradient(YY) {
        return this._removeFactorGradient(this._sizeGradients, YY), 0 === this._sizeGradients?.length && (dQ(this._sizeGradientProcessing), this._sizeCreation.process = xQ), this
      }
      addColorRemapGradient(YY, QY, bY) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, YY, QY, bY), this
      }
      removeColorRemapGradient(YY) {
        return this._removeFactorGradient(this._colorRemapGradients, YY), this
      }
      addAlphaRemapGradient(YY, QY, bY) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, YY, QY, bY), this
      }
      removeAlphaRemapGradient(YY) {
        return this._removeFactorGradient(this._alphaRemapGradients, YY), this
      }
      addAngularSpeedGradient(YY, QY, bY) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = jQ, this._angularSpeedGradientProcessing = {
          process: JY,
          previousItem: null,
          nextItem: null
        }, hQ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, YY, QY, bY), this
      }
      removeAngularSpeedGradient(YY) {
        return this._removeFactorGradient(this._angularSpeedGradients, YY), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = rQ, dQ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(YY, QY, bY) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: bQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: HQ,
          previousItem: null,
          nextItem: null
        }, hQ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, YY, QY, bY), this
      }
      removeVelocityGradient(YY) {
        return this._removeFactorGradient(this._velocityGradients, YY), 0 === this._velocityGradients?.length && (dQ(this._velocityCreation), dQ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(YY, QY, bY) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: lQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: vQ,
          previousItem: null,
          nextItem: null
        }, wQ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, YY, QY, bY), this
      }
      removeLimitVelocityGradient(YY) {
        return this._removeFactorGradient(this._limitVelocityGradients, YY), 0 === this._limitVelocityGradients?.length && (dQ(this._limitVelocityCreation), dQ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(YY, QY, bY) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: ZQ,
          previousItem: null,
          nextItem: null
        }, hQ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: fQ,
          previousItem: null,
          nextItem: null
        }, hQ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, YY, QY, bY), this
      }
      removeDragGradient(YY) {
        return this._removeFactorGradient(this._dragGradients, YY), 0 === this._dragGradients?.length && (dQ(this._dragCreation), dQ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(YY, QY, bY) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, YY, QY, bY), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(YY) {
        return this._removeFactorGradient(this._startSizeGradients, YY), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const YY = new Uint8Array(4 * this._rawTextureWidth),
          QY = pY.m.Color3[0];
        for (let bY = 0; bY < this._rawTextureWidth; bY++) {
          const HY = bY / this._rawTextureWidth;
          lY.k.GetCurrentGradient(HY, this._rampGradients, ((lY, HY, vY) => {
            pY.d.LerpToRef(lY.color, HY.color, vY, QY), YY[4 * bY] = 255 * QY.r, YY[4 * bY + 1] = 255 * QY.g, YY[4 * bY + 2] = 255 * QY.b, YY[4 * bY + 3] = 255
          }))
        }
        this._rampGradientsTexture = BY.e.CreateRGBATexture(YY, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((YY, QY) => YY.gradient < QY.gradient ? -1 : YY.gradient > QY.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(YY, QY) {
        this._rampGradients || (this._rampGradients = []);
        const bY = new lY.e(YY, QY);
        return this._rampGradients.push(bY), this._syncRampGradientTexture(), this
      }
      removeRampGradient(YY) {
        return this._removeGradientAndTexture(YY, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(YY, QY, bY) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = TY, this._colorProcessing.process = RY);
        const HY = new lY.b(YY, QY, bY);
        return this._colorGradients.push(HY), this._colorGradients.sort(((YY, QY) => YY.gradient < QY.gradient ? -1 : YY.gradient > QY.gradient ? 1 : 0)), this
      }
      removeColorGradient(YY) {
        if (!this._colorGradients) return this;
        let QY = 0;
        for (const bY of this._colorGradients) {
          if (bY.gradient === YY) {
            this._colorGradients.splice(QY, 1);
            break
          }
          QY++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = aY, this._colorProcessing.process = SY), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const YY of this._drawWrappers)
            if (YY)
              for (const QY of YY) QY?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(YY, QY, bY, lY, HY) {
        return HY[4 * (((YY = .5 * Math.abs(YY) + .5) * bY % bY | 0) + ((QY = .5 * Math.abs(QY) + .5) * lY % lY | 0) * bY)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const YY = this._engine,
          QY = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * QY), this._vertexBuffer = new qY.c(YY, this._vertexData, !0, QY);
        let bY = 0;
        const lY = this._vertexBuffer.createVertexBuffer(qY.l.PositionKind, bY, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[qY.l.PositionKind] = lY, bY += 3;
        const HY = this._vertexBuffer.createVertexBuffer(qY.l.ColorKind, bY, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[qY.l.ColorKind] = HY, bY += 4;
        const vY = this._vertexBuffer.createVertexBuffer("angle", bY, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = vY, bY += 1;
        const BY = this._vertexBuffer.createVertexBuffer("size", bY, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = BY, bY += 2, this._isAnimationSheetEnabled) {
          const YY = this._vertexBuffer.createVertexBuffer("cellIndex", bY, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = YY, bY += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const YY = this._vertexBuffer.createVertexBuffer("direction", bY, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = YY, bY += 3
        }
        if (this._useRampGradients) {
          const YY = this._vertexBuffer.createVertexBuffer("remapData", bY, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = YY, bY += 4
        }
        let VY;
        if (this._useInstancing) {
          const QY = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new qY.c(YY, QY, !1, 2), VY = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else VY = this._vertexBuffer.createVertexBuffer("offset", bY, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = VY, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const YY = [],
          QY = [];
        let bY = 0;
        for (let lY = 0; lY < this._capacity; lY++) YY.push(bY), YY.push(bY + 1), YY.push(bY + 2), YY.push(bY), YY.push(bY + 2), YY.push(bY + 3), QY.push(bY, bY + 1, bY + 1, bY + 2, bY + 2, bY + 3, bY + 3, bY, bY, bY + 3), bY += 4;
        this._indexBuffer = this._engine.createIndexBuffer(YY), this._linesIndexBuffer = this._engine.createIndexBuffer(QY)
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
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (YY) return this.startDelay = YY, void setTimeout((() => {
          this.start(0)
        }), YY);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const YY = this.noiseTexture;
          if (YY && YY.onGeneratedObservable) YY.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let QY = 0; QY < this.preWarmCycles; QY++) this.animate(!0), YY.render()
            }))
          }));
          else
            for (let QY = 0; QY < this.preWarmCycles; QY++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(YY))
      }
      _postStop(YY) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(YY, QY, bY, lY) {
        let HY = YY * this._vertexBufferSize;
        const qY = vY.h.Rm[0].K3(this._scene?.floatingOriginOffset || vY.l.ZeroReadOnly);
        if (this._vertexData[HY++] = QY.position.x + this.worldOffset.x - qY.x, this._vertexData[HY++] = QY.position.y + this.worldOffset.y - qY.y, this._vertexData[HY++] = QY.position.z + this.worldOffset.z - qY.z, this._vertexData[HY++] = QY.color.r, this._vertexData[HY++] = QY.color.g, this._vertexData[HY++] = QY.color.b, this._vertexData[HY++] = QY.color.a, this._vertexData[HY++] = QY.angle, this._vertexData[HY++] = QY.scale.x * QY.size, this._vertexData[HY++] = QY.scale.y * QY.size, this._isAnimationSheetEnabled && (this._vertexData[HY++] = QY.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[HY++] = QY.direction.x, this._vertexData[HY++] = QY.direction.y, this._vertexData[HY++] = QY.direction.z);
        else if (QY._properties.initialDirection) {
          let YY = QY._properties.initialDirection;
          this.isLocal && (vY.l.TransformNormalToRef(YY, this._emitterWorldMatrix, vY.h.Rm[0]), YY = vY.h.Rm[0]), 0 === YY.x && 0 === YY.z && (YY.x = .001), this._vertexData[HY++] = YY.x, this._vertexData[HY++] = YY.y, this._vertexData[HY++] = YY.z
        } else {
          let YY = QY.direction;
          this.isLocal && (vY.l.TransformNormalToRef(YY, this._emitterWorldMatrix, vY.h.Rm[0]), YY = vY.h.Rm[0]), 0 === YY.x && 0 === YY.z && (YY.x = .001), this._vertexData[HY++] = YY.x, this._vertexData[HY++] = YY.y, this._vertexData[HY++] = YY.z
        }
        this._useRampGradients && QY.remapData && (this._vertexData[HY++] = QY.remapData.x, this._vertexData[HY++] = QY.remapData.y, this._vertexData[HY++] = QY.remapData.z, this._vertexData[HY++] = QY.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === bY ? bY = this._epsilon : 1 === bY && (bY = 1 - this._epsilon), 0 === lY ? lY = this._epsilon : 1 === lY && (lY = 1 - this._epsilon)), this._vertexData[HY++] = bY, this._vertexData[HY] = lY)
      }
      _prepareParticle(YY) {}
      _createNewOnes(YY) {
        let QY;
        for (let bY = 0; bY < YY && this._particles.length !== this._capacity; bY++) {
          QY = this._createParticle(), this._particles.push(QY);
          let YY = this._createQueueStart;
          for (; YY;) YY.process(QY, this), YY = YY.nextItem;
          QY._inheritParticleInfoToSubEmitters()
        }
      }
      _update(YY) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const YY = this.emitter;
          this._emitterWorldMatrix = YY.getWorldMatrix()
        } else {
          const YY = this.emitter;
          this._emitterWorldMatrix = vY.d.Translation(YY.x, YY.y, YY.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(YY)
      }
      static _GetAttributeNamesOrOptions() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = [qY.l.PositionKind, qY.l.ColorKind, "angle", "offset", "size"];
        return YY && lY.push("cellIndex"), QY || lY.push("direction"), bY && lY.push("remapData"), lY
      }
      static _GetEffectCreationOptions() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, sY.e)(lY), YY && lY.push("particlesInfos"), QY && lY.push("logarithmicDepthConstant"), bY && (lY.push("vFogInfos"), lY.push("vFogColor")), lY
      }
      fillDefines(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, sY.j)(this, this._scene, YY), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && YY.push("#define FOG")), this._isAnimationSheetEnabled && YY.push("#define ANIMATESHEET"), this.useLogarithmicDepth && YY.push("#define LOGARITHMICDEPTH"), QY === mY.BLENDMODE_MULTIPLY && YY.push("#define BLENDMULTIPLYMODE"), this.isLocal && YY.push("#define LOCAL"), this._useRampGradients && YY.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (YY.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            YY.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            YY.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && YY.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            YY.push("#define BILLBOARDMODE_ALL")
        }
        bY && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), YY.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(YY, QY, bY) {
        QY.push(...zQ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), YY.push(...zQ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), bY.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, MY.e)(YY, this._imageProcessingConfigurationDefines), (0, MY.c)(bY, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(YY) {
        var QY;
        const bY = this._getCustomDrawWrapper(YY);
        if (bY?.effect) return bY;
        const lY = [];
        this.fillDefines(lY, YY);
        const vY = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          qY = gQ.e._PrepareStringDefines(vY, lY),
          BY = qY ? gQ.e.GetConfiguration(vY) : void 0;
        let VY = this._drawWrappers[vY];
        VY || (VY = this._drawWrappers[vY] = [], 0 === vY || this._renderPassObserver || (this._renderPassObserver = ((QY = this._engine)._onReleaseRenderPassObservable ?? (QY._onReleaseRenderPassObservable = new HY.d)).add((YY => {
          const QY = this._drawWrappers[YY];
          if (QY) {
            for (const YY of QY) YY?.dispose();
            delete this._drawWrappers[YY]
          }
        }))));
        let yY = VY[YY];
        yY || (yY = new IY.b(this._engine), yY.drawContext && (yY.drawContext.useInstancing = this._useInstancing), VY[YY] = yY);
        const pY = lY.join("\n");
        if (yY.defines !== pY) {
          const YY = [],
            QY = [],
            bY = [];
          this.fillUniformsAttributesAndSamplerNames(QY, YY, bY), qY && (QY.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== BY?.defines.PREPASS_LOCAL_POSITION_INDEX && QY.push("inverseEmitterWM", "geometryWorldOffset")), yY.setEffect(this._engine.createEffect("particles", {
            attributes: YY,
            uniformsNames: QY,
            samplers: bY,
            defines: pY,
            shaderLanguage: this._shaderLanguage,
            multiTarget: qY,
            indexParameters: qY ? {
              buffersCount: BY?._mrtCount ?? 0
            } : void 0
          }, this._engine), pY)
        }
        return yY
      }
      _bindGeometryRendering(YY) {
        const QY = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          bY = gQ.e.GetConfiguration(QY);
        if (!bY?._defines) return;
        YY.setFloat("objectId", 0), YY.setInt("meshBlendTag", 0);
        const lY = this._scene?.activeCamera;
        if (YY.setFloat2("cameraInfo", lY?.minZ ?? 0, lY?.maxZ ?? 1), this.isLocal && void 0 !== bY.defines.PREPASS_LOCAL_POSITION_INDEX) {
          YY.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const QY = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || vY.l.ZeroReadOnly, vY.h.Rm[0]);
          YY.setVector3("geometryWorldOffset", QY)
        }
      }
      animate() {
        let YY, QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!QY && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (QY ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) YY = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const QY = this._calculateEmitRate();
            YY = QY * this._scaledUpdateSpeed | 0, this._newPartsExcess += QY * this._scaledUpdateSpeed - YY
          }
          if (this._newPartsExcess > 1 && (YY += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? YY = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(YY), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !QY) {
            let YY = 0;
            for (let QY = 0; QY < this._particles.length; QY++) {
              const bY = this._particles[QY];
              this._appendParticleVertices(YY, bY), YY += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const YY = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  QY = this._particles.length;
                QY < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, QY * YY, this._fixedCapacityHighWaterMark * YY), this._fixedCapacityHighWaterMark = QY, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const YY = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * YY), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let YY = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const QY = this._actualFrame / this.targetStopDuration;
          lY.k.GetCurrentGradient(QY, this._emitRateGradients, ((QY, bY, lY) => {
            QY !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = bY.getFactor(), this._currentEmitRateGradient = QY), YY = (0, CY.n)(this._currentEmitRate1, this._currentEmitRate2, lY)
          }))
        }
        return YY
      }
      _appendParticleVertices(YY, QY) {
        this._appendParticleVertex(YY++, QY, 0, 0), this._useInstancing || (this._appendParticleVertex(YY++, QY, 1, 0), this._appendParticleVertex(YY++, QY, 1, 1), this._appendParticleVertex(YY, QY, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !zQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([bY.e(386).then((() => bY(68216))), bY.e(381).then((() => bY(68220)))])) : await Promise.all([bY.e(376).then((() => bY(68228))), Promise.all([bY.e(371), bY.e(708)]).then((() => bY(68231)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== mY.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(mY.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(mY.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(YY) {
        const QY = this._getWrapper(YY),
          bY = QY.effect,
          lY = this._engine;
        lY.enableEffect(QY);
        const HY = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        bY.setTexture("diffuseSampler", this.particleTexture), bY.setMatrix("view", HY);
        const qY = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (bY.setMatrix("projection", qY), this._isAnimationSheetEnabled && this.particleTexture) {
          const YY = this.particleTexture.getBaseSize();
          bY.setFloat3("particlesInfos", this.spriteCellWidth / YY.width, this.spriteCellHeight / YY.height, this.spriteCellWidth / YY.width)
        }
        if (bY.setVector2("translationPivot", this.translationPivot), bY.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const YY = this._scene.activeCamera;
          bY.setVector3("eyePosition", YY.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), bY.setTexture("rampSampler", this._rampGradientsTexture));
        const BY = bY.defines;
        this._scene && ((0, sY.f)(bY, this, this._scene), this.applyFog && (0, nY.h)(this._scene, void 0, bY)), BY.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (HY.invertToRef(vY.h.Matrix[0]), bY.setMatrix("invView", vY.h.Matrix[0])), bY._multiTarget && this._bindGeometryRendering(bY), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? lY.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, bY) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, bY)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? lY.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, bY) : lY.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, bY), this.useLogarithmicDepth && this._scene && (0, nY.r)(BY, bY, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(bY), this._setEngineBasedOnBlendMode(YY), bY._multiTarget && gQ.e._BindZeroAlphaDiscard(lY, bY);
        let VY = !1;
        try {
          gQ.e._BindAttachmentsForEffect(lY, bY) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(bY), this._useInstancing ? this._scene?.forceWireframe ? lY.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : lY.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? lY.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : lY.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), VY = !0)
        } finally {
          gQ.e._RestoreAttachments(lY)
        }
        return VY ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const YY = this._engine;
        let QY;
        return YY.setState && (YY.setState(!1), this.forceDepthWrite && YY.setDepthWrite(!0)), QY = this.blendMode === mY.BLENDMODE_MULTIPLYADD ? this._render(mY.BLENDMODE_MULTIPLY) + this._render(mY.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), QY
      }
      _onDispose() {}
      dispose() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), YY && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), YY && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(QY, bY), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const YY = this._scene.mw.indexOf(this);
          YY > -1 && this._scene.mw.splice(YY, 1), this._scene._activeParticleSystems.dispose()
        }
        this.h_.notifyObservers(this), this.h_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    zQ.ForceGLSL = !1;
    var iQ, uQ = bY(42601);
    ! function(YY) {
      YY[YY.ATTACHED = 0] = "ATTACHED", YY[YY.END = 1] = "END"
    }(iQ || (iQ = {}));
    class OQ {
      constructor(YY) {
        if (this.particleSystem = YY, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !YY.emitter || !YY.emitter.dispose) {
          const QY = (0, uQ.d)("BABYLON.AbstractMesh");
          YY.emitter = new QY("SubemitterSystemEmitter", YY.F_()), YY._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let YY = this.particleSystem.emitter;
        if (YY) {
          if (YY instanceof vY.l) YY = YY.clone();
          else if (-1 !== YY.getClassName().indexOf("Mesh")) {
            YY = new((0, uQ.d)("BABYLON.Mesh"))("", YY.F_()), YY.isVisible = !1
          }
        } else YY = new vY.l;
        const QY = new OQ(this.particleSystem.clone(this.particleSystem.name, YY));
        return QY.particleSystem.name += "Clone", QY.type = this.type, QY.inheritDirection = this.inheritDirection, QY.inheritedVelocityAmount = this.inheritedVelocityAmount, QY.particleSystem._disposeEmitterOnDispose = !0, QY.particleSystem.disposeOnStop = !0, QY
      }
      serialize() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = {};
        return QY.type = this.type, QY.inheritDirection = this.inheritDirection, QY.inheritedVelocityAmount = this.inheritedVelocityAmount, QY.particleSystem = this.particleSystem.serialize(YY), QY
      }
      static _ParseParticleSystem(YY, QY, bY) {
        throw (0, WY.g)("ParseParticle")
      }
      static Parse(YY, QY, bY) {
        const lY = YY.particleSystem,
          HY = new OQ(OQ._ParseParticleSystem(lY, QY, bY, !0));
        return HY.type = YY.type, HY.inheritDirection = YY.inheritDirection, HY.inheritedVelocityAmount = YY.inheritedVelocityAmount, HY.particleSystem._isSubEmitter = !0, HY
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var WQ = bY(42493),
      tQ = bY(42642);
    const EQ = () => {};
    class UQ {
      constructor() {
        this.particlePositionGenerator = EQ, this.particleDestinationGenerator = EQ, this.particleDirectionGenerator = EQ
      }
      startDirectionFunction(YY, QY, bY, lY) {
        const HY = vY.h.Rm[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== EQ) this.particleDirectionGenerator(-1, bY, HY);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== EQ) {
          this.particleDestinationGenerator(-1, bY, HY);
          const YY = vY.h.Rm[1];
          HY.subtractToRef(bY.position, YY), YY.scaleToRef(1 / bY.lifeTime, HY)
        } else HY.set(0, 0, 0);
        lY ? QY.K3(HY) : vY.l.TransformNormalToRef(HY, YY, QY)
      }
      startPositionFunction(YY, QY, bY, lY) {
        const HY = vY.h.Rm[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== EQ ? this.particlePositionGenerator(-1, bY, HY) : HY.set(0, 0, 0), lY ? QY.K3(HY) : vY.l.TransformCoordinatesToRef(HY, YY, QY)
      }
      clone() {
        const YY = new UQ;
        return fY.e.DeepCopy(this, YY), YY
      }
      applyToShader(YY) {}
      buildUniformLayout(YY) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const YY = {};
        return YY.type = this.getClassName(), YY.particlePositionGenerator = this.particlePositionGenerator, YY.particleDestinationGenerator = this.particleDestinationGenerator, YY
      }
      parse(YY) {
        YY.particlePositionGenerator && (this.particlePositionGenerator = YY.particlePositionGenerator), YY.particleDestinationGenerator && (this.particleDestinationGenerator = YY.particleDestinationGenerator)
      }
    }
    const NQ = vY.l.Zero(),
      IQ = vY.l.Zero(),
      sQ = vY.l.Zero();
    class nQ {
      constructor() {
        this.strength = 0, this.position = vY.l.Zero()
      }
      _processParticle(YY, QY) {
        this.position.subtractToRef(YY.position, NQ);
        const bY = NQ.lengthSquared() + 1;
        NQ.normalize().scaleToRef(this.strength / bY, IQ), IQ.scaleToRef(QY._tempScaledUpdateSpeed, sQ), YY.direction.addInPlace(sQ)
      }
      serialize() {
        return {
          position: this.position.nbY(),
          strength: this.strength
        }
      }
    }
    const MQ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class aQ extends zQ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = YY => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const QY = Math.floor(Math.random() * this._subEmitters.length);
          for (const bY of this._subEmitters[QY])
            if (1 === bY.type) {
              const QY = bY.clone();
              YY._inheritParticleInfoToSubEmitter(QY), QY.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(QY.particleSystem), QY.particleSystem.start()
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
      set flowMap(YY) {
        this._flowMap !== YY && (this._flowMap = YY, this._flowMapUpdate && (dQ(this._flowMapUpdate), this._flowMapUpdate = null), YY && (this._flowMapUpdate = {
          process: YY => {
            const QY = this.F_()?.getTransformMatrix();
            this._flowMap._processParticle(YY, this.flowMapStrength * this._tempScaledUpdateSpeed, QY)
          },
          previousItem: null,
          nextItem: null
        }, wQ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(YY) {
        super.addAttractor(YY), 1 === this._attractors.length && (this._attractorUpdate = {
          process: YY => {
            for (const QY of this._attractors) QY._processParticle(YY, this)
          },
          previousItem: null,
          nextItem: null
        }, wQ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(YY) {
        super.removeAttractor(YY), 0 === this._attractors.length && this._attractorUpdate && dQ(this._attractorUpdate)
      }
      start() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(YY)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const YY of this.subEmitters) YY instanceof aQ ? this._subEmitters.push([new OQ(YY)]) : YY instanceof OQ ? this._subEmitters.push([YY]) : YY instanceof Array && this._subEmitters.push(YY)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const YY of this.activeSubSystems) YY.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const YY = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== YY && this._rootParticleSystem.activeSubSystems.splice(YY, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(YY) {
        YY && this._stopSubEmitters()
      }
      _prepareParticle(YY) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const QY = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          YY._properties.attachedSubEmitters = [];
          for (const bY of QY)
            if (0 === bY.type) {
              const QY = bY.clone();
              YY._properties.attachedSubEmitters.push(QY), QY.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), YY && this.particles)
          for (const bY of this.particles)
            if (bY._properties.attachedSubEmitters)
              for (let YY = bY._properties.attachedSubEmitters.length - 1; YY >= 0; YY -= 1) bY._properties.attachedSubEmitters[YY].dispose();
        if (QY && this.activeSubSystems)
          for (let bY = this.activeSubSystems.length - 1; bY >= 0; bY -= 1) this.activeSubSystems[bY].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let YY = 0; YY < this._subEmitters.length; YY++)
            for (const QY of this._subEmitters[YY]) QY.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(YY, QY, bY, lY) {
        let HY;
        HY = bY instanceof WQ.e ? null : bY;
        const qY = (0, uQ.d)("BABYLON.Texture");
        if (qY && HY)
          if (YY.texture) QY.particleTexture = qY.Parse(YY.texture, HY, lY);
          else if (YY.textureName) {
          const bY = YY.textureSettings;
          if (QY.particleTexture = new qY(lY + YY.textureName, HY, !1, void 0 === YY.invertY || YY.invertY, bY ? bY.samplingMode : void 0), QY.particleTexture.name = YY.textureName, bY) {
            const YY = QY.particleTexture;
            for (const QY of MQ) void 0 !== bY[QY] && (YY[QY] = bY[QY])
          }
        }
        if (YY.emitterId || 0 === YY.emitterId || void 0 !== YY.emitter ? (YY.emitterId || 0 === YY.emitterId) && HY ? (QY.emitter = HY.getLastMeshById(YY.emitterId), QY.emitter || (QY.emitter = vY.l.Zero())) : QY.emitter = vY.l.FromArray(YY.emitter) : QY.emitter = vY.l.Zero(), QY.isLocal = !!YY.isLocal, void 0 !== YY.renderingGroupId && (QY.renderingGroupId = YY.renderingGroupId), void 0 !== YY.isBillboardBased && (QY.isBillboardBased = YY.isBillboardBased), void 0 !== YY.billboardMode && (QY.billboardMode = YY.billboardMode), void 0 !== YY.useLogarithmicDepth && (QY.useLogarithmicDepth = YY.useLogarithmicDepth), YY.animations) {
          for (let bY = 0; bY < YY.animations.length; bY++) {
            const lY = YY.animations[bY],
              HY = (0, uQ.d)("BABYLON.Animation");
            HY && QY.animations.push(HY.Parse(lY))
          }
          QY.beginAnimationOnStart = YY.beginAnimationOnStart, QY.beginAnimationFrom = YY.beginAnimationFrom, QY.beginAnimationTo = YY.beginAnimationTo, QY.beginAnimationLoop = YY.beginAnimationLoop
        }
        if (YY.autoAnimate && HY && HY.beginAnimation(QY, YY.autoAnimateFrom, YY.autoAnimateTo, YY.autoAnimateLoop, YY.autoAnimateSpeed || 1), QY.startDelay = 0 | YY.startDelay, QY.minAngularSpeed = YY.minAngularSpeed, QY.maxAngularSpeed = YY.maxAngularSpeed, QY.minSize = YY.minSize, QY.maxSize = YY.maxSize, YY.minScaleX && (QY.minScaleX = YY.minScaleX, QY.maxScaleX = YY.maxScaleX, QY.minScaleY = YY.minScaleY, QY.maxScaleY = YY.maxScaleY), void 0 !== YY.preWarmCycles && (QY.preWarmCycles = YY.preWarmCycles, QY.preWarmStepOffset = YY.preWarmStepOffset), void 0 !== YY.minInitialRotation && (QY.minInitialRotation = YY.minInitialRotation, QY.maxInitialRotation = YY.maxInitialRotation), QY.minLifeTime = YY.minLifeTime, QY.maxLifeTime = YY.maxLifeTime, QY.minEmitPower = YY.minEmitPower, QY.maxEmitPower = YY.maxEmitPower, QY.emitRate = YY.emitRate, QY.gravity = vY.l.FromArray(YY.gravity), YY.noiseStrength && (QY.noiseStrength = vY.l.FromArray(YY.noiseStrength)), QY.color1 = pY.f.FromArray(YY.color1), QY.color2 = pY.f.FromArray(YY.color2), QY.colorDead = pY.f.FromArray(YY.colorDead), QY.updateSpeed = YY.updateSpeed, QY.targetStopDuration = YY.targetStopDuration, QY.blendMode = YY.blendMode, YY.colorGradients)
          for (const vY of YY.colorGradients) QY.addColorGradient(vY.gradient, pY.f.FromArray(vY.color1), vY.color2 ? pY.f.FromArray(vY.color2) : void 0);
        if (YY.rampGradients) {
          for (const bY of YY.rampGradients) QY.addRampGradient(bY.gradient, pY.d.FromArray(bY.color));
          QY.useRampGradients = YY.useRampGradients
        }
        if (YY.colorRemapGradients)
          for (const vY of YY.colorRemapGradients) QY.addColorRemapGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.alphaRemapGradients)
          for (const vY of YY.alphaRemapGradients) QY.addAlphaRemapGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.sizeGradients)
          for (const vY of YY.sizeGradients) QY.addSizeGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.angularSpeedGradients)
          for (const vY of YY.angularSpeedGradients) QY.addAngularSpeedGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.velocityGradients)
          for (const vY of YY.velocityGradients) QY.addVelocityGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.dragGradients)
          for (const vY of YY.dragGradients) QY.addDragGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.emitRateGradients)
          for (const vY of YY.emitRateGradients) QY.addEmitRateGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.startSizeGradients)
          for (const vY of YY.startSizeGradients) QY.addStartSizeGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.lifeTimeGradients)
          for (const vY of YY.lifeTimeGradients) QY.addLifeTimeGradient(vY.gradient, void 0 !== vY.factor1 ? vY.factor1 : vY.factor, vY.factor2);
        if (YY.limitVelocityGradients) {
          for (const bY of YY.limitVelocityGradients) QY.addLimitVelocityGradient(bY.gradient, void 0 !== bY.factor1 ? bY.factor1 : bY.factor, bY.factor2);
          QY.limitVelocityDamping = YY.limitVelocityDamping
        }
        if (YY.noiseTexture && HY) {
          const bY = (0, uQ.d)("BABYLON.ProceduralTexture");
          QY.noiseTexture = bY.Parse(YY.noiseTexture, HY, lY)
        }
        let BY;
        if (YY.particleEmitterType) {
          switch (YY.particleEmitterType.type) {
            case "SphereParticleEmitter":
              BY = new xY;
              break;
            case "SphereDirectedParticleEmitter":
              BY = new KY;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              BY = new GY;
              break;
            case "ConeDirectedParticleEmitter":
              BY = new AY;
              break;
            case "CylinderParticleEmitter":
              BY = new eY;
              break;
            case "CylinderDirectedParticleEmitter":
              BY = new DY;
              break;
            case "HemisphericParticleEmitter":
              BY = new FY;
              break;
            case "PointParticleEmitter":
              BY = new oY;
              break;
            case "MeshParticleEmitter":
              BY = new LY;
              break;
            case "CustomParticleEmitter":
              BY = new UQ;
              break;
            default:
              BY = new ZY.b
          }
          BY.parse(YY.particleEmitterType, HY)
        } else BY = new ZY.b, BY.parse(YY, HY);
        QY.particleEmitterType = BY, QY.startSpriteCellID = YY.startSpriteCellID, QY.endSpriteCellID = YY.endSpriteCellID, QY.spriteCellLoop = YY.spriteCellLoop ?? !0, QY.spriteCellWidth = YY.spriteCellWidth, QY.spriteCellHeight = YY.spriteCellHeight, QY.spriteCellChangeSpeed = YY.spriteCellChangeSpeed, QY.spriteRandomStartCell = YY.spriteRandomStartCell, QY.disposeOnStop = YY.disposeOnStop ?? !1, QY.manualEmitCount = YY.manualEmitCount ?? -1
      }
      static Parse(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          HY = arguments.length > 4 ? arguments[4] : void 0;
        const qY = YY.name;
        let BY, VY, yY = null,
          ZY = null;
        if (QY instanceof WQ.e ? BY = QY : (VY = QY, BY = VY.GK()), YY.customShader && (0, WY.c)(BY.createEffectForParticles)) {
          ZY = YY.customShader;
          const QY = ZY.shaderOptions.defines.length > 0 ? ZY.shaderOptions.defines.join("\n") : "";
          yY = BY.createEffectForParticles(ZY.shaderPath.fragmentElement, ZY.shaderOptions.uniforms, ZY.shaderOptions.samplers, QY)
        }
        const fY = new aQ(qY, HY || YY.capacity, QY, yY, YY.isAnimationSheetEnabled);
        if (fY.customShader = ZY, fY._rootUrl = bY, YY.id && (fY.id = YY.id), YY.subEmitters) {
          fY.subEmitters = [];
          for (const lY of YY.subEmitters) {
            const YY = [];
            for (const HY of lY) YY.push(OQ.Parse(HY, QY, bY));
            fY.subEmitters.push(YY)
          }
        }
        if (YY.attractors)
          for (const pY of YY.attractors) {
            const YY = new nQ;
            YY.position = vY.l.FromArray(pY.position), YY.strength = pY.strength, fY.addAttractor(YY)
          }
        return aQ._Parse(YY, fY, QY, bY), YY.textureMask && (fY.textureMask = pY.f.FromArray(YY.textureMask)), YY.worldOffset && (fY.worldOffset = vY.l.FromArray(YY.worldOffset)), YY.preventAutoStart && (fY.preventAutoStart = YY.preventAutoStart), YY.metadata && (fY.metadata = YY.metadata), lY || fY.preventAutoStart || fY.start(), fY
      }
      serialize() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = {};
        if (aQ._Serialize(QY, this, YY), QY.textureMask = this.textureMask.nbY(), QY.customShader = this.customShader, QY.preventAutoStart = this.preventAutoStart, QY.worldOffset = this.worldOffset.nbY(), this.metadata && (QY.metadata = this.metadata), this.subEmitters) {
          QY.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const bY of this._subEmitters) {
            const lY = [];
            for (const QY of bY) QY.particleSystem.doNotSerialize || lY.push(QY.serialize(YY));
            QY.subEmitters.push(lY)
          }
        }
        if (this._attractors && this._attractors.length) {
          QY.attractors = [];
          for (const YY of this._attractors) QY.attractors.push(YY.serialize())
        }
        return QY
      }
      static _Serialize(YY, QY, bY) {
        if (YY.name = QY.name, YY.id = QY.id, YY.capacity = QY.getCapacity(), YY.disposeOnStop = QY.disposeOnStop, YY.manualEmitCount = QY.manualEmitCount, QY.emitter.position) {
          const bY = QY.emitter;
          YY.emitterId = bY.id
        } else {
          const bY = QY.emitter;
          YY.emitter = bY.nbY()
        }
        if (QY.particleEmitterType && (YY.particleEmitterType = QY.particleEmitterType.serialize()), QY.particleTexture)
          if (bY) YY.texture = QY.particleTexture.serialize();
          else {
            const bY = QY.particleTexture;
            YY.textureName = QY.particleTexture.name, YY.invertY = !!bY._invertY;
            const lY = {};
            for (const YY of MQ) lY[YY] = bY[YY];
            lY.samplingMode = bY.samplingMode, YY.textureSettings = lY
          } YY.isLocal = QY.isLocal, tQ.e.AppendSerializedAnimations(QY, YY), YY.beginAnimationOnStart = QY.beginAnimationOnStart, YY.beginAnimationFrom = QY.beginAnimationFrom, YY.beginAnimationTo = QY.beginAnimationTo, YY.beginAnimationLoop = QY.beginAnimationLoop, YY.startDelay = QY.startDelay, YY.renderingGroupId = QY.renderingGroupId, YY.isBillboardBased = QY.isBillboardBased, YY.billboardMode = QY.billboardMode, YY.minAngularSpeed = QY.minAngularSpeed, YY.maxAngularSpeed = QY.maxAngularSpeed, YY.minSize = QY.minSize, YY.maxSize = QY.maxSize, YY.minScaleX = QY.minScaleX, YY.maxScaleX = QY.maxScaleX, YY.minScaleY = QY.minScaleY, YY.maxScaleY = QY.maxScaleY, YY.minEmitPower = QY.minEmitPower, YY.maxEmitPower = QY.maxEmitPower, YY.minLifeTime = QY.minLifeTime, YY.maxLifeTime = QY.maxLifeTime, YY.emitRate = QY.emitRate, YY.gravity = QY.gravity.nbY(), YY.noiseStrength = QY.noiseStrength.nbY(), YY.color1 = QY.color1.nbY(), YY.color2 = QY.color2.nbY(), YY.colorDead = QY.colorDead.nbY(), YY.updateSpeed = QY.updateSpeed, YY.targetStopDuration = QY.targetStopDuration, YY.blendMode = QY.blendMode, YY.preWarmCycles = QY.preWarmCycles, YY.preWarmStepOffset = QY.preWarmStepOffset, YY.minInitialRotation = QY.minInitialRotation, YY.maxInitialRotation = QY.maxInitialRotation, YY.startSpriteCellID = QY.startSpriteCellID, YY.spriteCellLoop = QY.spriteCellLoop, YY.endSpriteCellID = QY.endSpriteCellID, YY.spriteCellChangeSpeed = QY.spriteCellChangeSpeed, YY.spriteCellWidth = QY.spriteCellWidth, YY.spriteCellHeight = QY.spriteCellHeight, YY.spriteRandomStartCell = QY.spriteRandomStartCell, YY.isAnimationSheetEnabled = QY.isAnimationSheetEnabled, YY.useLogarithmicDepth = QY.useLogarithmicDepth;
        const lY = QY.getColorGradients();
        if (lY) {
          YY.colorGradients = [];
          for (const QY of lY) {
            const bY = {
              gradient: QY.gradient,
              color1: QY.color1.nbY()
            };
            QY.color2 ? bY.color2 = QY.color2.nbY() : bY.color2 = QY.color1.nbY(), YY.colorGradients.push(bY)
          }
        }
        const HY = QY.getRampGradients();
        if (HY) {
          YY.rampGradients = [];
          for (const QY of HY) {
            const bY = {
              gradient: QY.gradient,
              color: QY.color.nbY()
            };
            YY.rampGradients.push(bY)
          }
          YY.useRampGradients = QY.useRampGradients
        }
        const vY = QY.getColorRemapGradients();
        if (vY) {
          YY.colorRemapGradients = [];
          for (const QY of vY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.colorRemapGradients.push(bY)
          }
        }
        const qY = QY.getAlphaRemapGradients();
        if (qY) {
          YY.alphaRemapGradients = [];
          for (const QY of qY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.alphaRemapGradients.push(bY)
          }
        }
        const BY = QY.getSizeGradients();
        if (BY) {
          YY.sizeGradients = [];
          for (const QY of BY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.sizeGradients.push(bY)
          }
        }
        const VY = QY.getAngularSpeedGradients();
        if (VY) {
          YY.angularSpeedGradients = [];
          for (const QY of VY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.angularSpeedGradients.push(bY)
          }
        }
        const yY = QY.getVelocityGradients();
        if (yY) {
          YY.velocityGradients = [];
          for (const QY of yY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.velocityGradients.push(bY)
          }
        }
        const pY = QY.getDragGradients();
        if (pY) {
          YY.dragGradients = [];
          for (const QY of pY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.dragGradients.push(bY)
          }
        }
        const ZY = QY.getEmitRateGradients();
        if (ZY) {
          YY.emitRateGradients = [];
          for (const QY of ZY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.emitRateGradients.push(bY)
          }
        }
        const fY = QY.getStartSizeGradients();
        if (fY) {
          YY.startSizeGradients = [];
          for (const QY of fY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.startSizeGradients.push(bY)
          }
        }
        const CY = QY.getLifeTimeGradients();
        if (CY) {
          YY.lifeTimeGradients = [];
          for (const QY of CY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.lifeTimeGradients.push(bY)
          }
        }
        const oY = QY.getLimitVelocityGradients();
        if (oY) {
          YY.limitVelocityGradients = [];
          for (const QY of oY) {
            const bY = {
              gradient: QY.gradient,
              factor1: QY.factor1
            };
            void 0 !== QY.factor2 ? bY.factor2 = QY.factor2 : bY.factor2 = QY.factor1, YY.limitVelocityGradients.push(bY)
          }
          YY.limitVelocityDamping = QY.limitVelocityDamping
        }
        QY.noiseTexture && (YY.noiseTexture = QY.noiseTexture.serialize())
      }
      clone(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = {
          ...this._customWrappers
        };
        let HY = null;
        const vY = this._engine;
        if ((0, WY.c)(vY.createEffectForParticles) && null != this.customShader) {
          HY = this.customShader;
          const YY = HY.shaderOptions.defines.length > 0 ? HY.shaderOptions.defines.join("\n") : "",
            QY = vY.createEffectForParticles(HY.shaderPath.fragmentElement, HY.shaderOptions.uniforms, HY.shaderOptions.samplers, YY);
          lY[0] ? lY[0].effect = QY : this.setCustomEffect(QY, 0)
        }
        const qY = this.serialize(bY),
          BY = !1 === bY && this.particleTexture ? this.particleTexture.clone() : null;
        BY && (qY.textureName = void 0);
        const VY = aQ.Parse(qY, this._scene || this._engine, this._rootUrl);
        return VY.name = YY, VY.customShader = HY, VY._customWrappers = lY, BY && (VY.particleTexture = BY), void 0 === QY && (QY = this.emitter), this.noiseTexture && (VY.noiseTexture = this.noiseTexture.clone()), VY.emitter = QY, this.preventAutoStart || VY.start(), VY
      }
    }
    aQ.BILLBOARDMODE_Y = 2, aQ.BILLBOARDMODE_ALL = 7, aQ.BILLBOARDMODE_STRETCHED = 8, aQ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let XQ = !1;
    XQ || (XQ = !0, OQ._ParseParticleSystem = aQ.Parse)
  },
  65565: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SkyMaterial: () => DY,
      _MaxColorValueForRenderTarget: () => eY
    });
    var lY = bY(42610),
      HY = bY(42618),
      vY = bY(42642),
      qY = bY(42996),
      BY = bY(42898),
      VY = bY(42961),
      yY = bY(65536),
      pY = bY(44764),
      ZY = bY(42690),
      fY = bY(42601),
      CY = bY(42981),
      oY = bY(42963),
      FY = bY(42952),
      xY = bY(42948);
    class KY extends BY.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function eY(YY) {
      switch (YY) {
        case yY.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case yY.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let DY = (() => {
      var YY;
      let QY, BY, yY, fY, DY, GY, AY, LY, mY, PY, rY, jY, cY, hY, wY, dY = VY.b,
        gY = [],
        zY = [],
        iY = [],
        uY = [],
        OY = [],
        WY = [],
        tY = [],
        EY = [],
        UY = [],
        NY = [],
        IY = [],
        sY = [],
        nY = [],
        MY = [],
        aY = [],
        XY = [],
        TY = [],
        RY = [],
        SY = [],
        JY = [],
        kY = [],
        YQ = [],
        QQ = [],
        bQ = [],
        lQ = [],
        HQ = [],
        vQ = [],
        qQ = [],
        BQ = [],
        VQ = [];
      return YY = class extends dY {
        constructor(YY, QY) {
          super(YY, QY, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, lY.l)(this, gY, 1), this.turbidity = ((0, lY.l)(this, zY), (0, lY.l)(this, iY, 10)), this.rayleigh = ((0, lY.l)(this, uY), (0, lY.l)(this, OY, 2)), this.mieCoefficient = ((0, lY.l)(this, WY), (0, lY.l)(this, tY, .005)), this.mieDirectionalG = ((0, lY.l)(this, EY), (0, lY.l)(this, UY, .8)), this.distance = ((0, lY.l)(this, NY), (0, lY.l)(this, IY, 500)), this.inclination = ((0, lY.l)(this, sY), (0, lY.l)(this, nY, .49)), this.azimuth = ((0, lY.l)(this, MY), (0, lY.l)(this, aY, .25)), this.sunPosition = ((0, lY.l)(this, XY), (0, lY.l)(this, TY, new qY.l(0, 100, 0))), this.useSunPosition = ((0, lY.l)(this, RY), (0, lY.l)(this, SY, !1)), this.cameraOffset = ((0, lY.l)(this, JY), (0, lY.l)(this, kY, qY.l.Zero())), this.up = ((0, lY.l)(this, YQ), (0, lY.l)(this, QQ, qY.l.Up())), this.dithering = ((0, lY.l)(this, bQ), (0, lY.l)(this, lQ, !1)), this.rawHdrOutput = ((0, lY.l)(this, HQ), (0, lY.l)(this, vQ, !1)), this.cloudiness = ((0, lY.l)(this, qQ), (0, lY.l)(this, BQ, 0)), this._cameraPosition = ((0, lY.l)(this, VQ), qY.l.Zero()), this._skyOrientation = new qY.i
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
        isReadyForSubMesh(QY, bY) {
          const lY = bY._drawWrapper;
          if (this.isFrozen && lY.effect && lY._wasPreviouslyReady) return !0;
          bY.materialDefines || (bY.materialDefines = new KY);
          const HY = bY.materialDefines,
            vY = this.F_();
          if (this._isReadyForSubMesh(bY)) return !0;
          if ((0, xY.$)(QY, vY, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, HY, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, xY.P)(QY, HY, !0, !1), HY.IMAGEPROCESSINGPOSTPROCESS !== vY.imageProcessingConfiguration.applyByPostProcess && HY.markAsMiscDirty(), HY.DITHER !== this.dithering && HY.markAsMiscDirty(), HY.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && HY.markAsMiscDirty(), HY.isDirty) {
            HY.markAsProcessed(), vY.resetCachedMaterial();
            const QY = new oY.e;
            HY.FOG && QY.addFallback(1, "FOG"), HY.IMAGEPROCESSINGPOSTPROCESS = vY.imageProcessingConfiguration.applyByPostProcess, HY.DITHER = this.dithering, HY.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const lY = [pY.g.PositionKind];
            HY.VERTEXCOLOR && lY.push(pY.g.ColorKind);
            const qY = "sky",
              BY = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, FY.e)(BY);
            const VY = HY.toString();
            bY.setEffect(vY.GK().createEffect(qY, {
              attributes: lY,
              uniformsNames: BY,
              uniformBuffersNames: [],
              samplers: [],
              defines: VY,
              fallbacks: QY,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: YY._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, vY.GK()), HY, this._materialContext)
          }
          return !(!bY.effect || !bY.effect.isReady()) && (HY._renderId = vY.getRenderId(), lY._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(YY, QY, bY) {
          const lY = this.F_(),
            HY = bY.materialDefines;
          if (!HY) return;
          const vY = bY.effect;
          if (!vY) return;
          this._activeEffect = vY, this.bindOnlyWorldMatrix(YY), this._activeEffect.setMatrix("viewProjection", lY.getTransformMatrix()), this._mustRebind(lY, vY, bY) && ((0, FY.f)(vY, this, lY), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, xY.r)(HY, vY, lY)), lY.fogEnabled && QY.applyFog && lY.fogMode !== ZY.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", lY.getViewMatrix()), (0, xY.h)(lY, QY, this._activeEffect, this.rawHdrOutput);
          const BY = lY.activeCamera;
          if (BY) {
            const YY = BY.getWorldMatrix();
            this._cameraPosition.x = YY.m[12], this._cameraPosition.y = YY.m[13], this._cameraPosition.z = YY.m[14], this._activeEffect.setVector3("cameraPosition", qY.k.Rm[0].K3(this._cameraPosition).ilY(lY.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const YY = lY.GK()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", eY(YY?.texture?.type))
          }
          if (!this.useSunPosition) {
            const YY = Math.PI * (this.inclination - .5),
              QY = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(QY) * Math.cos(YY), this.sunPosition.y = this.distance * Math.sin(-YY), this.sunPosition.z = this.distance * Math.sin(QY) * Math.cos(YY), qY.i.FromUnitVectorsToRef(qY.l.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(QY, this._activeEffect, bY)
        }
        getAnimatables() {
          return []
        }
        dispose(YY) {
          super.dispose(YY)
        }
        clone(QY) {
          return vY.e.Clone((() => new YY(QY, this.F_())), this)
        }
        serialize() {
          const YY = super.serialize();
          return YY.customType = "BABYLON.SkyMaterial", YY
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(QY, bY, lY) {
          return vY.e.Parse((() => new YY(QY.name, bY)), QY, bY, lY)
        }
      }, (() => {
        const bY = "function" === typeof Symbol && Symbol.metadata ? Object.create(dY[Symbol.metadata] ?? null) : void 0;
        QY = [(0, HY.F)()], BY = [(0, HY.F)()], yY = [(0, HY.F)()], fY = [(0, HY.F)()], DY = [(0, HY.F)()], GY = [(0, HY.F)()], AY = [(0, HY.F)()], LY = [(0, HY.F)()], mY = [(0, HY.C)()], PY = [(0, HY.F)()], rY = [(0, HY.C)()], jY = [(0, HY.C)()], cY = [(0, HY.F)()], hY = [(0, HY.F)()], wY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: YY => "luminance" in YY,
            get: YY => YY.luminance,
            set: (YY, QY) => {
              YY.luminance = QY
            }
          },
          metadata: bY
        }, gY, zY), (0, lY.k)(null, null, BY, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: YY => "turbidity" in YY,
            get: YY => YY.turbidity,
            set: (YY, QY) => {
              YY.turbidity = QY
            }
          },
          metadata: bY
        }, iY, uY), (0, lY.k)(null, null, yY, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: YY => "rayleigh" in YY,
            get: YY => YY.rayleigh,
            set: (YY, QY) => {
              YY.rayleigh = QY
            }
          },
          metadata: bY
        }, OY, WY), (0, lY.k)(null, null, fY, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: YY => "mieCoefficient" in YY,
            get: YY => YY.mieCoefficient,
            set: (YY, QY) => {
              YY.mieCoefficient = QY
            }
          },
          metadata: bY
        }, tY, EY), (0, lY.k)(null, null, DY, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: YY => "mieDirectionalG" in YY,
            get: YY => YY.mieDirectionalG,
            set: (YY, QY) => {
              YY.mieDirectionalG = QY
            }
          },
          metadata: bY
        }, UY, NY), (0, lY.k)(null, null, GY, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: YY => "distance" in YY,
            get: YY => YY.distance,
            set: (YY, QY) => {
              YY.distance = QY
            }
          },
          metadata: bY
        }, IY, sY), (0, lY.k)(null, null, AY, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: YY => "inclination" in YY,
            get: YY => YY.inclination,
            set: (YY, QY) => {
              YY.inclination = QY
            }
          },
          metadata: bY
        }, nY, MY), (0, lY.k)(null, null, LY, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: YY => "azimuth" in YY,
            get: YY => YY.azimuth,
            set: (YY, QY) => {
              YY.azimuth = QY
            }
          },
          metadata: bY
        }, aY, XY), (0, lY.k)(null, null, mY, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: YY => "sunPosition" in YY,
            get: YY => YY.sunPosition,
            set: (YY, QY) => {
              YY.sunPosition = QY
            }
          },
          metadata: bY
        }, TY, RY), (0, lY.k)(null, null, PY, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: YY => "useSunPosition" in YY,
            get: YY => YY.useSunPosition,
            set: (YY, QY) => {
              YY.useSunPosition = QY
            }
          },
          metadata: bY
        }, SY, JY), (0, lY.k)(null, null, rY, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: YY => "cameraOffset" in YY,
            get: YY => YY.cameraOffset,
            set: (YY, QY) => {
              YY.cameraOffset = QY
            }
          },
          metadata: bY
        }, kY, YQ), (0, lY.k)(null, null, jY, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: YY => "up" in YY,
            get: YY => YY.up,
            set: (YY, QY) => {
              YY.up = QY
            }
          },
          metadata: bY
        }, QQ, bQ), (0, lY.k)(null, null, cY, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: YY => "dithering" in YY,
            get: YY => YY.dithering,
            set: (YY, QY) => {
              YY.dithering = QY
            }
          },
          metadata: bY
        }, lQ, HQ), (0, lY.k)(null, null, hY, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: YY => "rawHdrOutput" in YY,
            get: YY => YY.rawHdrOutput,
            set: (YY, QY) => {
              YY.rawHdrOutput = QY
            }
          },
          metadata: bY
        }, vQ, qQ), (0, lY.k)(null, null, wY, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: YY => "cloudiness" in YY,
            get: YY => YY.cloudiness,
            set: (YY, QY) => {
              YY.cloudiness = QY
            }
          },
          metadata: bY
        }, BQ, VQ), bY && Object.defineProperty(YY, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: bY
        })
      })(), YY._ShaderLoader = new CY.e((() => [bY.e(377).then((() => bY(68239))), bY.e(372).then((() => bY(68247)))]), (() => [bY.e(387).then((() => bY(68255))), bY.e(382).then((() => bY(68257)))])), YY
    })();
    (0, fY.h)("BABYLON.SkyMaterial", DY)
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);