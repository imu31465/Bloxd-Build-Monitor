export const id = 278;
export const ids = [278];
export const modules = {
  53989: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(42074),
      aX = CX(53998);
    class nX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = CX, this.PaX = [], this._maxBlockCapacity = RX || 64, this._selectionContent = new fX.d(1024), this._creationFunc = XX
      }
      update(XX, RX, CX) {
        aX.b._CreateBlocks(XX, RX, CX, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      AaX(XX) {
        for (let RX = 0; RX < this.blocks.length; RX++) {
          this.blocks[RX].addEntry(XX)
        }
      }
      Qy(XX) {
        for (let RX = 0; RX < this.blocks.length; RX++) {
          this.blocks[RX].removeEntry(XX)
        }
      }
      select(XX, RX) {
        this._selectionContent.reset();
        for (let CX = 0; CX < this.blocks.length; CX++) {
          this.blocks[CX].select(XX, this._selectionContent, RX)
        }
        return RX ? this._selectionContent.concat(this.PaX) : this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
      }
      intersects(XX, RX, CX) {
        this._selectionContent.reset();
        for (let fX = 0; fX < this.blocks.length; fX++) {
          this.blocks[fX].intersects(XX, RX, this._selectionContent, CX)
        }
        return CX ? this._selectionContent.concat(this.PaX) : this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
      }
      intersectsRay(XX) {
        this._selectionContent.reset();
        for (let RX = 0; RX < this.blocks.length; RX++) {
          this.blocks[RX].intersectsRay(XX, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.PaX), this._selectionContent
      }
    }
    nX.CreationFuncForMeshes = (XX, RX) => {
      const CX = XX.Zk();
      !XX.isBlocked && CX.boundingBox.intersectsMinMax(RX.naX, RX.aaX) && RX.entries.push(XX)
    }, nX.CreationFuncForSubMeshes = (XX, RX) => {
      XX.Zk().boundingBox.intersectsMinMax(RX.naX, RX.aaX) && RX.entries.push(XX)
    }
  },
  53998: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(38547),
      aX = CX(42282);
    class nX {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.entries = [], this.GaX = new Array, this._capacity = CX, this._depth = fX, this._maxDepth = aX, this._creationFunc = nX, this._minPoint = XX, this._maxPoint = RX, this.GaX.push(XX.clone()), this.GaX.push(RX.clone()), this.GaX.push(XX.clone()), this.GaX[2].x = RX.x, this.GaX.push(XX.clone()), this.GaX[3].y = RX.y, this.GaX.push(XX.clone()), this.GaX[4].z = RX.z, this.GaX.push(RX.clone()), this.GaX[5].z = XX.z, this.GaX.push(RX.clone()), this.GaX[6].x = XX.x, this.GaX.push(RX.clone()), this.GaX[7].y = XX.y
      }
      get dh() {
        return this._capacity
      }
      get naX() {
        return this._minPoint
      }
      get aaX() {
        return this._maxPoint
      }
      addEntry(XX) {
        if (this.blocks)
          for (let RX = 0; RX < this.blocks.length; RX++) {
            this.blocks[RX].addEntry(XX)
          } else this._creationFunc(XX, this), this.entries.length > this.dh && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(XX) {
        if (this.blocks) {
          for (let RX = 0; RX < this.blocks.length; RX++) {
            this.blocks[RX].removeEntry(XX)
          }
          return
        }
        const RX = this.entries.indexOf(XX);
        RX > -1 && this.entries.splice(RX, 1)
      }
      addEntries(XX) {
        for (let RX = 0; RX < XX.length; RX++) {
          const CX = XX[RX];
          this.addEntry(CX)
        }
      }
      select(XX, RX, CX) {
        if (aX.e.IsInFrustum(this.GaX, XX)) {
          if (this.blocks) {
            for (let fX = 0; fX < this.blocks.length; fX++) {
              this.blocks[fX].select(XX, RX, CX)
            }
            return
          }
          CX ? RX.concat(this.entries) : RX.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(XX, RX, CX, fX) {
        if (aX.e.IntersectsSphere(this._minPoint, this._maxPoint, XX, RX)) {
          if (this.blocks) {
            for (let aX = 0; aX < this.blocks.length; aX++) {
              this.blocks[aX].intersects(XX, RX, CX, fX)
            }
            return
          }
          fX ? CX.concat(this.entries) : CX.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(XX, RX) {
        if (XX.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let CX = 0; CX < this.blocks.length; CX++) {
              this.blocks[CX].intersectsRay(XX, RX)
            }
            return
          }
          RX.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        nX._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(XX, RX, CX, aX, AX, oX, iX, LX) {
        iX.blocks = new Array;
        const cX = new fX.r((RX.x - XX.x) / 2, (RX.y - XX.y) / 2, (RX.z - XX.z) / 2);
        for (let fX = 0; fX < 2; fX++)
          for (let RX = 0; RX < 2; RX++)
            for (let dX = 0; dX < 2; dX++) {
              const hX = XX.add(cX.multiplyByFloats(fX, RX, dX)),
                PX = XX.add(cX.multiplyByFloats(fX + 1, RX + 1, dX + 1)),
                GX = new nX(hX, PX, aX, AX + 1, oX, LX);
              GX.addEntries(CX), iX.blocks.push(GX)
            }
      }
    }
  },
  54004: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX
    });
    var fX = CX(42062),
      aX = CX(38547),
      nX = CX(42414),
      AX = CX(53943),
      oX = CX(42144),
      iX = CX(38574),
      LX = CX(53989);
    class cX {
      constructor(XX) {
        this.name = oX.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new AX.B(aX.r.Zero(), new aX.r(1, 1, 1)), (XX = XX || iX.b.LastCreatedScene) && (this.fe = XX, this.fe.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.fe.getActiveSubMeshCandidates = XX => this.getActiveSubMeshCandidates(XX), this.fe.getCollidingSubMeshCandidates = (XX, RX) => this.getCollidingSubMeshCandidates(XX, RX), this.fe.getIntersectingSubMeshCandidates = (XX, RX) => this.getIntersectingSubMeshCandidates(XX, RX))
      }
      register() {
        this.fe.onMeshRemovedObservable.add((XX => {
          const RX = this.fe.selectionOctree;
          if (void 0 !== RX && null !== RX) {
            const CX = RX.PaX.indexOf(XX); - 1 !== CX && RX.PaX.splice(CX, 1)
          }
        })), this.fe.onMeshImportedObservable.add((XX => {
          const RX = this.fe.selectionOctree;
          void 0 !== RX && null !== RX && RX.AaX(XX)
        }))
      }
      getActiveMeshCandidates() {
        return this.fe.uaX?.select(this.fe.frustumPlanes) || this.fe._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(XX) {
        if (XX._submeshesOctree && XX.useOctreeForRenderingSelection) {
          return XX._submeshesOctree.select(this.fe.frustumPlanes)
        }
        return this.fe._getDefaultSubMeshCandidates(XX)
      }
      getIntersectingSubMeshCandidates(XX, RX) {
        if (XX._submeshesOctree && XX.useOctreeForPicking) {
          AX.B.TransformToRef(RX, XX.getWorldMatrix(), this._tempRay);
          return XX._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.fe._getDefaultSubMeshCandidates(XX)
      }
      getCollidingSubMeshCandidates(XX, RX) {
        if (XX._submeshesOctree && XX.useOctreeForCollisions) {
          const CX = RX._velocityWorldLength + Math.max(RX._radius.x, RX._radius.y, RX._radius.z);
          return XX._submeshesOctree.intersects(RX._basePointWorld, CX)
        }
        return this.fe._getDefaultSubMeshCandidates(XX)
      }
      rebuild() {}
      dispose() {}
    }
    let dX = !1;
    dX || (dX = !0, fX.g.prototype.createOrUpdateSelectionOctree = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        CX = this._getComponent(oX.b.NAME_OCTREE);
      CX || (CX = new cX(this), this.ifX(CX)), this.uaX || (this.uaX = new LX.d(LX.d.CreationFuncForMeshes, XX, RX));
      const fX = this.getWorldExtends();
      return this.uaX.update(fX.min, fX.max, this.meshes), this.uaX
    }, Object.defineProperty(fX.g.prototype, "selectionOctree", {
      get: function() {
        return this.uaX
      },
      enumerable: !0,
      configurable: !0
    }), nX.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const CX = this.Bx();
      let fX = CX._getComponent(oX.b.NAME_OCTREE);
      fX || (fX = new cX(CX), CX.ifX(fX)), this._submeshesOctree || (this._submeshesOctree = new LX.d(LX.d.CreationFuncForSubMeshes, XX, RX)), this.computeWorldMatrix(!0);
      const aX = this.Zk().boundingBox;
      return this._submeshesOctree.update(aX.minimumWorld, aX.maximumWorld, this.yJ), this._submeshesOctree
    })
  },
  53943: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => WX,
      B: () => dX,
      b: () => VX,
      e: () => NX,
      h: () => GX,
      l: () => PX,
      p: () => pX,
      s: () => JX,
      u: () => zX,
      w: () => ZX
    });
    var fX = CX(38552),
      aX = CX(38547),
      nX = CX(38561),
      AX = CX(42271),
      oX = CX(42108),
      iX = CX(38574),
      LX = CX(42160);
    const cX = {
      internalPickerForMesh: void 0
    };
    class dX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fX.b;
        this.origin = XX, this.direction = RX, this.length = CX, this.epsilon = aX
      }
      clone() {
        return new dX(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const fX = dX._TmpVector3[0].LXX(XX.x - CX, XX.y - CX, XX.z - CX),
          aX = dX._TmpVector3[1].LXX(RX.x + CX, RX.y + CX, RX.z + CX);
        let nX, AX, oX, iX, LX = 0,
          cX = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < fX.x || this.origin.x > aX.x) return !1
        } else if (nX = 1 / this.direction.x, AX = (fX.x - this.origin.x) * nX, oX = (aX.x - this.origin.x) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < fX.y || this.origin.y > aX.y) return !1
        } else if (nX = 1 / this.direction.y, AX = (fX.y - this.origin.y) * nX, oX = (aX.y - this.origin.y) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < fX.z || this.origin.z > aX.z) return !1
        } else if (nX = 1 / this.direction.z, AX = (fX.z - this.origin.z) * nX, oX = (aX.z - this.origin.z) * nX, oX === -1 / 0 && (oX = 1 / 0), AX > oX && (iX = AX, AX = oX, oX = iX), LX = Math.max(AX, LX), cX = Math.min(oX, cX), LX > cX) return !1;
        return !0
      }
      intersectsBox(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(XX.minimum, XX.maximum, RX)
      }
      intersectsSphere(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = XX.center.x - this.origin.x,
          fX = XX.center.y - this.origin.y,
          aX = XX.center.z - this.origin.z,
          nX = CX * CX + fX * fX + aX * aX,
          AX = XX.radius + RX,
          oX = AX * AX;
        if (nX <= oX) return !0;
        const iX = CX * this.direction.x + fX * this.direction.y + aX * this.direction.z;
        if (iX < 0) return !1;
        return nX - iX * iX <= oX
      }
      intersectsTriangle(XX, RX, CX) {
        const fX = dX._TmpVector3[0],
          nX = dX._TmpVector3[1],
          oX = dX._TmpVector3[2],
          iX = dX._TmpVector3[3],
          LX = dX._TmpVector3[4];
        RX.subtractToRef(XX, fX), CX.subtractToRef(XX, nX), aX.r.CrossToRef(this.direction, nX, oX);
        const cX = aX.r.Dot(fX, oX);
        if (0 === cX) return null;
        const hX = 1 / cX;
        this.origin.subtractToRef(XX, iX);
        const PX = aX.r.Dot(iX, oX) * hX;
        if (PX < -this.epsilon || PX > 1 + this.epsilon) return null;
        aX.r.CrossToRef(iX, fX, LX);
        const GX = aX.r.Dot(this.direction, LX) * hX;
        if (GX < -this.epsilon || PX + GX > 1 + this.epsilon) return null;
        const NX = aX.r.Dot(nX, LX) * hX;
        return NX > this.length || NX < 0 ? null : new AX.d(1 - PX - GX, PX, NX)
      }
      intersectsPlane(XX) {
        let RX;
        const CX = aX.r.Dot(XX.normal, this.direction);
        if (Math.abs(CX) < 9.99999997475243e-7) return null;
        {
          const fX = aX.r.Dot(XX.normal, this.origin);
          return RX = (-XX.d - fX) / CX, RX < 0 ? RX < -9.99999997475243e-7 ? null : 0 : RX
        }
      }
      intersectsAxis(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (XX) {
          case "y": {
            const XX = (this.origin.y - RX) / this.direction.y;
            return XX > 0 ? null : new aX.r(this.origin.x + this.direction.x * -XX, RX, this.origin.z + this.direction.z * -XX)
          }
          case "x": {
            const XX = (this.origin.x - RX) / this.direction.x;
            return XX > 0 ? null : new aX.r(RX, this.origin.y + this.direction.y * -XX, this.origin.z + this.direction.z * -XX)
          }
          case "z": {
            const XX = (this.origin.z - RX) / this.direction.z;
            return XX > 0 ? null : new aX.r(this.origin.x + this.direction.x * -XX, this.origin.y + this.direction.y * -XX, RX)
          }
          default:
            return null
        }
      }
      vaX(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          nX = arguments.length > 4 ? arguments[4] : void 0,
          AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const oX = aX.m.Matrix[0];
        return XX.getWorldMatrix().invertToRef(oX), this._tmpRay ? dX.TransformToRef(this, oX, this._tmpRay) : this._tmpRay = dX.Transform(this, oX), XX.intersects(this._tmpRay, RX, CX, fX, nX, AX)
      }
      intersectsMeshes(XX, RX, CX) {
        CX ? CX.length = 0 : CX = [];
        for (let fX = 0; fX < XX.length; fX++) {
          const aX = this.vaX(XX[fX], RX);
          aX.hit && CX.push(aX)
        }
        return CX.sort(this._comparePickingInfo), CX
      }
      _comparePickingInfo(XX, RX) {
        return XX.distance < RX.distance ? -1 : XX.distance > RX.distance ? 1 : 0
      }
      intersectionSegment(XX, RX, CX) {
        const fX = this.origin,
          nX = aX.m.tG[0],
          AX = aX.m.tG[1],
          oX = aX.m.tG[2],
          iX = aX.m.tG[3];
        RX.subtractToRef(XX, nX), this.direction.scaleToRef(dX._Rayl, oX), fX.addToRef(oX, AX), XX.subtractToRef(fX, iX);
        const LX = aX.r.Dot(nX, nX),
          cX = aX.r.Dot(nX, oX),
          hX = aX.r.Dot(oX, oX),
          PX = aX.r.Dot(nX, iX),
          GX = aX.r.Dot(oX, iX),
          NX = LX * hX - cX * cX;
        let eX, bX, QX = NX,
          TX = NX;
        NX < dX._Smallnum ? (eX = 0, QX = 1, bX = GX, TX = hX) : (eX = cX * GX - hX * PX, bX = LX * GX - cX * PX, eX < 0 ? (eX = 0, bX = GX, TX = hX) : eX > QX && (eX = QX, bX = GX + cX, TX = hX)), bX < 0 ? (bX = 0, -PX < 0 ? eX = 0 : -PX > LX ? eX = QX : (eX = -PX, QX = LX)) : bX > TX && (bX = TX, -PX + cX < 0 ? eX = 0 : -PX + cX > LX ? eX = QX : (eX = -PX + cX, QX = LX));
        const uX = Math.abs(eX) < dX._Smallnum ? 0 : eX / QX,
          jX = Math.abs(bX) < dX._Smallnum ? 0 : bX / TX,
          SX = aX.m.tG[4];
        oX.scaleToRef(jX, SX);
        const zX = aX.m.tG[5];
        nX.scaleToRef(uX, zX), zX.addInPlace(iX);
        const WX = aX.m.tG[6];
        zX.subtractToRef(SX, WX);
        return jX > 0 && jX <= this.length && WX.lengthSquared() < CX * CX ? zX.length() : -1
      }
      update(XX, RX, CX, fX, nX, AX, oX) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          dX._RayDistant || (dX._RayDistant = dX.Zero()), dX._RayDistant.unprojectRayToRef(XX, RX, CX, fX, aX.b.IdentityReadOnly, AX, oX);
          const iX = aX.m.Matrix[0];
          nX.invertToRef(iX), dX.TransformToRef(dX._RayDistant, iX, this)
        } else this.unprojectRayToRef(XX, RX, CX, fX, nX, AX, oX);
        return this
      }
      static Zero() {
        return new dX(aX.r.Zero(), aX.r.Zero())
      }
      static CreateNew(XX, RX, CX, fX, aX, nX, AX) {
        return dX.Zero().update(XX, RX, CX, fX, aX, nX, AX)
      }
      static CreateNewFromTo(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.b.IdentityReadOnly;
        const fX = new dX(new aX.r(0, 0, 0), new aX.r(0, 0, 0));
        return dX.CreateFromToToRef(XX, RX, fX, CX)
      }
      static CreateFromToToRef(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aX.b.IdentityReadOnly;
        CX.origin.YV(XX);
        const nX = RX.subtractToRef(XX, CX.direction),
          AX = Math.sqrt(nX.x * nX.x + nX.y * nX.y + nX.z * nX.z);
        return CX.length = AX, CX.direction.normalize(), dX.TransformToRef(CX, fX, CX)
      }
      static Transform(XX, RX) {
        const CX = new dX(new aX.r(0, 0, 0), new aX.r(0, 0, 0));
        return dX.TransformToRef(XX, RX, CX), CX
      }
      static TransformToRef(XX, RX, CX) {
        aX.r.TransformCoordinatesToRef(XX.origin, RX, CX.origin), aX.r.TransformNormalToRef(XX.direction, RX, CX.direction), CX.length = XX.length, CX.epsilon = XX.epsilon;
        const fX = CX.direction,
          nX = fX.length();
        if (0 !== nX && 1 !== nX) {
          const XX = 1 / nX;
          fX.x *= XX, fX.y *= XX, fX.z *= XX, CX.length *= nX
        }
        return CX
      }
      unprojectRayToRef(XX, RX, CX, fX, nX, AX, oX) {
        const LX = aX.m.Matrix[0];
        nX.multiplyToRef(AX, LX), LX.multiplyToRef(oX, LX), LX.invert();
        const cX = iX.b.LastCreatedEngine,
          dX = aX.m.tG[0];
        dX.x = XX / CX * 2 - 1, dX.y = -(RX / fX * 2 - 1), dX.z = cX?.bfX ? 1 : cX?.isNDCHalfZRange ? 0 : -1;
        const hX = aX.m.tG[1].LXX(dX.x, dX.y, 1 - 1e-8),
          PX = aX.m.tG[2],
          GX = aX.m.tG[3];
        aX.r.TransformCoordinatesToRef(dX, LX, PX), aX.r.TransformCoordinatesToRef(hX, LX, GX), this.origin.YV(PX), GX.subtractToRef(PX, this.direction), this.direction.normalize()
      }
    }

    function hX(XX, RX, CX, fX, aX) {
      let nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const AX = dX.Zero();
      return PX(XX, RX, CX, fX, AX, aX, nX), AX
    }

    function PX(XX, RX, CX, fX, nX, AX) {
      let oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const LX = XX.gG();
      if (!AX && !(AX = XX.activeCamera) && !(AX = XX.cameraToUseForPointers)) return XX;
      const cX = AX.viewport,
        dX = LX.getRenderHeight(),
        {
          x: hX,
          y: PX,
          width: GX,
          height: NX
        } = cX.toGlobal(LX.getRenderWidth(), dX),
        eX = 1 / LX.getHardwareScalingLevel();
      return RX = RX * eX - hX, CX = CX * eX - (dX - PX - NX), nX.update(RX, CX, GX, NX, fX || aX.b.IdentityReadOnly, oX ? aX.b.IdentityReadOnly : AX.getViewMatrix(), AX.getProjectionMatrix(), iX), XX
    }

    function GX(XX, RX, CX, fX) {
      const aX = dX.Zero();
      return NX(XX, RX, CX, aX, fX), aX
    }

    function NX(XX, RX, CX, fX, nX) {
      if (!oX.e) return XX;
      const AX = XX.gG();
      if (!nX && !(nX = XX.activeCamera) && !(nX = XX.cameraToUseForPointers)) throw new Error("Active camera not set");
      const iX = nX.viewport,
        LX = AX.getRenderHeight(),
        {
          x: cX,
          y: dX,
          width: hX,
          height: PX
        } = iX.toGlobal(AX.getRenderWidth(), LX),
        GX = aX.b.Identity(),
        NX = 1 / AX.getHardwareScalingLevel();
      return RX = RX * NX - cX, CX = CX * NX - (LX - dX - PX), fX.update(RX, CX, hX, PX, GX, GX, nX.getProjectionMatrix()), XX
    }

    function eX(XX, RX, CX, fX, aX, nX, AX, oX) {
      return bX(XX, CX, fX, RX(fX, CX.enableDistantPicking), aX, nX, AX, oX)
    }

    function bX(XX, RX, CX, fX, aX, nX, AX, oX) {
      const iX = RX.intersects(fX, aX, AX, nX, CX, oX);
      return iX && iX.hit ? !aX && null != XX && iX.distance >= XX.distance ? null : iX : null
    }

    function QX(XX, RX) {
      return "InstancedLinesMesh" === XX || "LinesMesh" === XX ? RX.intersectionThreshold : 0
    }

    function TX(XX) {
      const RX = XX.getClassName();
      if ("GreasedLineMesh" === RX) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const CX = XX.rawBoundingInfo;
      return {
        rawBoundingInfo: CX,
        intersectionThreshold: CX ? QX(RX, XX) : 0
      }
    }

    function uX(XX, RX, CX, fX, aX) {
      const nX = XX(CX, RX.enableDistantPicking);
      return nX.intersectsSphere(fX.SaX, aX) && nX.intersectsBox(fX.boundingBox, aX) ? nX : null
    }

    function jX(XX, RX, CX, fX, nX, AX) {
      let iX = null;
      const LX = !!(XX.activeCameras && XX.activeCameras.length > 1 && XX.cameraToUseForPointers !== XX.activeCamera),
        dX = XX.cameraToUseForPointers || XX.activeCamera,
        hX = cX.internalPickerForMesh || eX,
        PX = hX === eX;
      for (let oX = 0; oX < XX.meshes.length; oX++) {
        const cX = XX.meshes[oX];
        if (CX) {
          if (!CX(cX, -1)) continue
        } else if (!cX.isEnabled() || !cX.isVisible || !cX.ne) continue;
        const GX = LX && cX.isWorldMatrixCameraDependent(),
          NX = cX.computeWorldMatrix(GX, dX);
        if (cX.hasThinInstances && cX.IRX) {
          const XX = hX(iX, RX, cX, NX, !0, !0, AX);
          if (XX) {
            if (nX) return XX;
            const {
              rawBoundingInfo: oX,
              intersectionThreshold: LX
            } = TX(cX), dX = cX._thinInstanceDataStorage.matrixData;
            if (dX) {
              const XX = aX.m.Matrix[0],
                GX = aX.m.Matrix[1],
                eX = Math.min(cX.Z8, dX.length >> 4);
              for (let QX = 0; QX < eX; QX++) {
                if (CX && !CX(cX, QX)) continue;
                aX.b.FromArrayToRef(dX, QX << 4, XX), XX.multiplyToRef(NX, GX);
                const eX = PX && oX ? uX(RX, cX, GX, oX, LX) : null;
                if (PX && oX && !eX) continue;
                const TX = PX && eX ? bX(iX, cX, GX, eX, fX, nX, AX, !0) : hX(iX, RX, cX, GX, fX, nX, AX, !0);
                if (TX && (iX = TX, iX.thinInstanceIndex = QX, fX)) return iX
              }
            }
          }
        } else {
          const XX = hX(iX, RX, cX, NX, fX, nX, AX);
          if (XX && (iX = XX, fX)) return iX
        }
      }
      return iX || new oX.e
    }

    function SX(XX, RX, CX, fX) {
      if (!oX.e) return null;
      const nX = [],
        AX = !!(XX.activeCameras && XX.activeCameras.length > 1 && XX.cameraToUseForPointers !== XX.activeCamera),
        iX = XX.cameraToUseForPointers || XX.activeCamera,
        LX = cX.internalPickerForMesh || eX,
        dX = LX === eX;
      for (let oX = 0; oX < XX.meshes.length; oX++) {
        const cX = XX.meshes[oX];
        if (CX) {
          if (!CX(cX, -1)) continue
        } else if (!cX.isEnabled() || !cX.isVisible || !cX.ne) continue;
        const hX = AX && cX.isWorldMatrixCameraDependent(),
          PX = cX.computeWorldMatrix(hX, iX);
        if (cX.hasThinInstances && cX.IRX) {
          if (LX(null, RX, cX, PX, !0, !0, fX)) {
            const {
              rawBoundingInfo: XX,
              intersectionThreshold: AX
            } = TX(cX), oX = cX._thinInstanceDataStorage.matrixData;
            if (oX) {
              const iX = aX.m.Matrix[0],
                hX = aX.m.Matrix[1],
                GX = Math.min(cX.Z8, oX.length >> 4);
              for (let NX = 0; NX < GX; NX++) {
                if (CX && !CX(cX, NX)) continue;
                aX.b.FromArrayToRef(oX, NX << 4, iX), iX.multiplyToRef(PX, hX);
                const GX = dX && XX ? uX(RX, cX, hX, XX, AX) : null;
                if (dX && XX && !GX) continue;
                const eX = dX && GX ? bX(null, cX, hX, GX, !1, !1, fX, !0) : LX(null, RX, cX, hX, !1, !1, fX, !0);
                eX && (eX.thinInstanceIndex = NX, nX.push(eX))
              }
            }
          }
        } else {
          const XX = LX(null, RX, cX, PX, !1, !1, fX);
          XX && nX.push(XX)
        }
      }
      return nX
    }

    function zX(XX, RX, CX, fX, nX, AX) {
      if (!oX.e) return null;
      const iX = jX(XX, (fX => (XX._tempPickingRay || (XX._tempPickingRay = dX.Zero()), PX(XX, RX, CX, fX, XX._tempPickingRay, AX || null), XX._tempPickingRay)), fX, nX, !0);
      return iX && (iX.ray = hX(XX, RX, CX, aX.b.Identity(), AX || null)), iX
    }

    function WX(XX, RX, CX, fX, nX, AX, oX) {
      const iX = jX(XX, ((fX, aX) => (XX._tempPickingRay || (XX._tempPickingRay = dX.Zero()), PX(XX, RX, CX, fX, XX._tempPickingRay, AX || null, !1, aX), XX._tempPickingRay)), fX, nX, !1, oX);
      return iX && (iX.ray = hX(XX, RX, CX, aX.b.Identity(), AX || null)), iX
    }

    function ZX(XX, RX, CX, fX, nX) {
      const AX = jX(XX, (CX => (XX._pickWithRayInverseMatrix || (XX._pickWithRayInverseMatrix = aX.b.Identity()), CX.invertToRef(XX._pickWithRayInverseMatrix), XX._cachedRayForTransform || (XX._cachedRayForTransform = dX.Zero()), dX.TransformToRef(RX, XX._pickWithRayInverseMatrix, XX._cachedRayForTransform), XX._cachedRayForTransform)), CX, fX, !1, nX);
      return AX && (AX.ray = RX), AX
    }

    function JX(XX, RX, CX, fX, aX, nX) {
      return SX(XX, (fX => hX(XX, RX, CX, fX, aX || null)), fX, nX)
    }

    function pX(XX, RX, CX, fX) {
      return SX(XX, (CX => (XX._pickWithRayInverseMatrix || (XX._pickWithRayInverseMatrix = aX.b.Identity()), CX.invertToRef(XX._pickWithRayInverseMatrix), XX._cachedRayForTransform || (XX._cachedRayForTransform = dX.Zero()), dX.TransformToRef(RX, XX._pickWithRayInverseMatrix, XX._cachedRayForTransform), XX._cachedRayForTransform)), CX, fX)
    }

    function BX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        fX = arguments.length > 3 ? arguments[3] : void 0,
        nX = arguments.length > 4 ? arguments[4] : void 0;
      fX || (fX = XX.getWorldMatrix()), RX.length = CX, nX ? RX.origin.YV(nX) : RX.origin.YV(XX.position);
      const AX = aX.m.tG[2];
      AX.set(0, 0, XX._scene.useRightHandedSystem ? -1 : 1);
      const oX = aX.m.tG[3];
      return aX.r.TransformNormalToRef(AX, fX, oX), aX.r.NormalizeToRef(oX, RX.direction), RX
    }

    function VX(XX, RX) {
      RX && (RX.prototype.getForwardRay = function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        return BX(this, new dX(aX.r.Zero(), aX.r.Zero(), XX), XX, RX, CX)
      }, RX.prototype.getForwardRayToRef = function(XX) {
        return BX(this, XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), XX && (LX.b._IsPickingAvailable = !0, XX.prototype.createPickingRay = function(XX, RX, CX, fX) {
        return hX(this, XX, RX, CX, fX, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    dX._TmpVector3 = (0, nX.d)(6, aX.r.Zero), dX._RayDistant = dX.Zero(), dX._Smallnum = 1e-8, dX._Rayl = 1e9
  },
  53940: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX.B
    });
    var fX = CX(42062),
      aX = CX(42181),
      nX = CX(53943);
    let AX = !1;
    AX || (AX = !0, (0, nX.b)(fX.g, aX.c), fX.g.prototype.createPickingRayToRef = function(XX, RX, CX, fX, aX) {
      let AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, nX.l)(this, XX, RX, CX, fX, aX, AX, oX)
    }, fX.g.prototype.createPickingRayInCameraSpace = function(XX, RX, CX) {
      return (0, nX.h)(this, XX, RX, CX)
    }, fX.g.prototype.createPickingRayInCameraSpaceToRef = function(XX, RX, CX, fX) {
      return (0, nX.e)(this, XX, RX, CX, fX)
    }, fX.g.prototype.pickWithBoundingInfo = function(XX, RX, CX, fX, aX) {
      return (0, nX.u)(this, XX, RX, CX, fX, aX)
    }, fX.g.prototype.UP = function(XX, RX, CX, fX, aX, AX) {
      let oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, nX.A)(this, XX, RX, CX, fX, aX, AX, oX)
    }, fX.g.prototype.pickWithRay = function(XX, RX, CX, fX) {
      return (0, nX.w)(this, XX, RX, CX, fX)
    }, fX.g.prototype.multiPick = function(XX, RX, CX, fX, aX) {
      return (0, nX.s)(this, XX, RX, CX, fX, aX)
    }, fX.g.prototype.multiPickWithRay = function(XX, RX, CX) {
      return (0, nX.p)(this, XX, RX, CX)
    })
  },
  53945: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(38547),
      AX = CX(42222),
      oX = CX(53947),
      iX = CX(42184),
      LX = CX(38593);
    let cX = (() => {
        var XX;
        let RX, CX, iX, LX, cX, dX, hX, PX, GX = oX.c,
          NX = [],
          eX = [],
          bX = [],
          QX = [],
          TX = [],
          uX = [],
          jX = [],
          SX = [],
          zX = [],
          WX = [],
          ZX = [],
          JX = [],
          pX = [];
        return XX = class extends GX {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(XX) {
            this._shadowFrustumSize = XX, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(XX) {
            this._shadowOrthoScale = XX, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(XX) {
            this._orthoLeft = XX
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(XX) {
            this._orthoRight = XX
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(XX) {
            this._orthoTop = XX
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(XX) {
            this._orthoBottom = XX
          }
          constructor(XX, RX, CX, aX) {
            super(XX, CX, aX), this._shadowFrustumSize = ((0, fX.k)(this, NX), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, fX.k)(this, eX, !0), this.autoCalcShadowZBounds = ((0, fX.k)(this, bX), (0, fX.k)(this, QX, !1)), this._orthoLeft = ((0, fX.k)(this, TX), (0, fX.k)(this, uX, Number.MAX_VALUE)), this._orthoRight = ((0, fX.k)(this, jX), (0, fX.k)(this, SX, Number.MIN_VALUE)), this._orthoTop = ((0, fX.k)(this, zX), (0, fX.k)(this, WX, Number.MIN_VALUE)), this._orthoBottom = ((0, fX.k)(this, ZX), (0, fX.k)(this, JX, Number.MAX_VALUE)), (0, fX.k)(this, pX), this.position = RX.scale(-1), this.direction = RX
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return AX.b.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(XX, RX, CX) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(XX) : this._setDefaultAutoExtendShadowProjectionMatrix(XX, RX, CX)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(XX) {
            const RX = this.Bx().activeCamera;
            nX.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : RX ? RX.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : RX ? RX.maxZ : 1e4, XX, this.Bx().gG().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(XX, RX, CX) {
            const fX = this.Bx().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const XX = nX.r.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let fX = Number.MAX_VALUE,
                aX = -Number.MAX_VALUE;
              for (let AX = 0; AX < CX.length; AX++) {
                const oX = CX[AX];
                if (!oX) continue;
                const iX = oX.Zk().boundingBox;
                for (let CX = 0; CX < iX.vectorsWorld.length; CX++) nX.r.TransformCoordinatesToRef(iX.vectorsWorld[CX], RX, XX), XX.x < this._orthoLeft && (this._orthoLeft = XX.x), XX.y < this._orthoBottom && (this._orthoBottom = XX.y), XX.x > this._orthoRight && (this._orthoRight = XX.x), XX.y > this._orthoTop && (this._orthoTop = XX.y), this.autoCalcShadowZBounds && (XX.z < fX && (fX = XX.z), XX.z > aX && (aX = XX.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = fX, this._shadowMaxZ = aX)
            }
            const aX = this._orthoRight - this._orthoLeft,
              AX = this._orthoTop - this._orthoBottom,
              oX = void 0 !== this.shadowMinZ ? this.shadowMinZ : fX?.minZ || 0,
              iX = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : fX?.maxZ || 1e4,
              LX = this.Bx().gG().bfX;
            nX.b.OrthoOffCenterLHToRef(this._orthoLeft - aX * this.shadowOrthoScale, this._orthoRight + aX * this.shadowOrthoScale, this._orthoBottom - AX * this.shadowOrthoScale, this._orthoTop + AX * this.shadowOrthoScale, LX ? iX : oX, LX ? oX : iX, XX, this.Bx().gG().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(XX, RX) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, RX), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, RX), this)
          }
          transferToNodeMaterialEffect(XX, RX) {
            return this.computeTransformedInformation() ? (XX.setFloat3(RX, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (XX.setFloat3(RX, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(XX) {
            const RX = this._scene.gG();
            return !RX.bfX && RX.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(XX) {
            const RX = this._scene.gG();
            return RX.bfX && RX.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(XX, RX) {
            XX["DIRLIGHT" + RX] = !0
          }
        }, (() => {
          const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(GX[Symbol.metadata] ?? null) : void 0;
          RX = [(0, aX.H)()], CX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)("orthoLeft")], dX = [(0, aX.H)("orthoRight")], hX = [(0, aX.H)("orthoTop")], PX = [(0, aX.H)("orthoBottom")], (0, fX.j)(XX, null, RX, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: XX => "shadowFrustumSize" in XX,
              get: XX => XX.shadowFrustumSize
            },
            metadata: nX
          }, null, NX), (0, fX.j)(XX, null, CX, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: XX => "shadowOrthoScale" in XX,
              get: XX => XX.shadowOrthoScale
            },
            metadata: nX
          }, null, NX), (0, fX.j)(null, null, iX, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: XX => "autoUpdateExtends" in XX,
              get: XX => XX.autoUpdateExtends,
              set: (XX, RX) => {
                XX.autoUpdateExtends = RX
              }
            },
            metadata: nX
          }, eX, bX), (0, fX.j)(null, null, LX, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: XX => "autoCalcShadowZBounds" in XX,
              get: XX => XX.autoCalcShadowZBounds,
              set: (XX, RX) => {
                XX.autoCalcShadowZBounds = RX
              }
            },
            metadata: nX
          }, QX, TX), (0, fX.j)(null, null, cX, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: XX => "_orthoLeft" in XX,
              get: XX => XX._orthoLeft,
              set: (XX, RX) => {
                XX._orthoLeft = RX
              }
            },
            metadata: nX
          }, uX, jX), (0, fX.j)(null, null, dX, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: XX => "_orthoRight" in XX,
              get: XX => XX._orthoRight,
              set: (XX, RX) => {
                XX._orthoRight = RX
              }
            },
            metadata: nX
          }, SX, zX), (0, fX.j)(null, null, hX, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: XX => "_orthoTop" in XX,
              get: XX => XX._orthoTop,
              set: (XX, RX) => {
                XX._orthoTop = RX
              }
            },
            metadata: nX
          }, WX, ZX), (0, fX.j)(null, null, PX, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: XX => "_orthoBottom" in XX,
              get: XX => XX._orthoBottom,
              set: (XX, RX) => {
                XX._orthoBottom = RX
              }
            },
            metadata: nX
          }, JX, pX), nX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nX
          })
        })(), XX
      })(),
      dX = !1;
    dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_1", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.DirectionalLight", cX))
  },
  40311: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      f: () => nX,
      i: () => AX,
      j: () => oX
    });
    var fX = CX(38664);
    class aX {
      constructor(XX, RX, CX) {
        this.gradient = XX, this.color1 = RX, this.color2 = CX
      }
      getColorToRef(XX) {
        this.color2 ? fX.d.LerpToRef(this.color1, this.color2, Math.random(), XX) : XX.YV(this.color1)
      }
    }
    class nX {
      constructor(XX, RX) {
        this.gradient = XX, this.color = RX
      }
    }
    class AX {
      constructor(XX, RX, CX) {
        this.gradient = XX, this.factor1 = RX, this.factor2 = CX
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class oX {
      static GetCurrentGradient(XX, RX, CX) {
        if (RX[0].gradient > XX) return void CX(RX[0], RX[0], 1);
        for (let aX = 0; aX < RX.length - 1; aX++) {
          const fX = RX[aX],
            nX = RX[aX + 1];
          if (XX >= fX.gradient && XX <= nX.gradient) {
            return void CX(fX, nX, (XX - fX.gradient) / (nX.gradient - fX.gradient))
          }
        }
        const fX = RX.length - 1;
        CX(RX[fX], RX[fX], 1)
      }
    }
  },
  40317: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(40274);
    class AX {
      constructor() {
        this.direction1 = new fX.r(0, 1, 0), this.direction2 = new fX.r(0, 1, 0), this.minEmitBox = new fX.r(-.5, -.5, -.5), this.maxEmitBox = new fX.r(.5, .5, .5)
      }
      startDirectionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
          oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
          iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
        if (nX) return RX.x = AX, RX.y = oX, void(RX.z = iX);
        fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      startPositionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          oX = (0, aX.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          iX = (0, aX.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (nX) return RX.x = AX, RX.y = oX, void(RX.z = iX);
        fX.r.TransformCoordinatesFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      clone() {
        const XX = new AX;
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2), XX.setVector3("minEmitBox", this.minEmitBox), XX.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(XX) {
        XX.addUniform("direction1", 3), XX.addUniform("direction2", 3), XX.addUniform("minEmitBox", 3), XX.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX.minEmitBox = this.minEmitBox.CaX(), XX.maxEmitBox = this.maxEmitBox.CaX(), XX
      }
      parse(XX) {
        fX.r.FromArrayToRef(XX.direction1, 0, this.direction1), fX.r.FromArrayToRef(XX.direction2, 0, this.direction2), fX.r.FromArrayToRef(XX.minEmitBox, 0, this.minEmitBox), fX.r.FromArrayToRef(XX.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40269: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      h: () => AX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(40274);
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = XX, this.height = RX, this.radiusRange = CX, this.directionRandomizer = aX, this._tempVector = fX.r.Zero()
      }
      startDirectionFunction(XX, RX, CX, nX, AX) {
        CX.position.subtractToRef(XX.getTranslation(), this._tempVector), this._tempVector.normalize(), fX.r.TransformNormalToRef(this._tempVector, AX, this._tempVector);
        const oX = (0, aX.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let iX = Math.atan2(this._tempVector.x, this._tempVector.z);
        iX += (0, aX.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = oX, this._tempVector.x = Math.sin(iX), this._tempVector.z = Math.cos(iX), this._tempVector.normalize(), nX ? RX.YV(this._tempVector) : fX.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, XX, RX)
      }
      startPositionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(-this.height / 2, this.height / 2),
          oX = (0, aX.RandomRange)(0, 2 * Math.PI),
          iX = (0, aX.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          LX = Math.sqrt(iX) * this.radius,
          cX = LX * Math.cos(oX),
          dX = LX * Math.sin(oX);
        nX ? RX.LXX(cX, AX, dX) : fX.r.TransformCoordinatesFromFloatsToRef(cX, AX, dX, XX, RX)
      }
      clone() {
        const XX = new AX(this.radius, this.directionRandomizer);
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("height", this.height), XX.setFloat("radiusRange", this.radiusRange), XX.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("height", 1), XX.addUniform("radiusRange", 1), XX.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.radius = this.radius, XX.height = this.height, XX.radiusRange = this.radiusRange, XX.directionRandomizer = this.directionRandomizer, XX
      }
      parse(XX) {
        this.radius = XX.radius, this.height = XX.height, this.radiusRange = XX.radiusRange, this.directionRandomizer = XX.directionRandomizer
      }
    }
    class oX extends AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fX.r(0, 1, 0),
          nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fX.r(0, 1, 0);
        super(XX, RX, CX), this.direction1 = aX, this.direction2 = nX
      }
      startDirectionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
          oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
          iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
        nX ? RX.LXX(AX, oX, iX) : fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      clone() {
        const XX = new oX(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("height", this.height), XX.setFloat("radiusRange", this.radiusRange), XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("height", 1), XX.addUniform("radiusRange", 1), XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const XX = super.serialize();
        return XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX
      }
      parse(XX) {
        super.parse(XX), fX.r.FromArrayToRef(XX.direction1, 0, this.direction1), fX.r.FromArrayToRef(XX.direction2, 0, this.direction2)
      }
    }
  },
  53964: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => wR
    });
    var fX = CX(40311),
      aX = CX(38580),
      nX = CX(38547),
      AX = CX(42111),
      oX = CX(53970),
      iX = CX(38574),
      LX = CX(42254),
      cX = CX(38664),
      dX = CX(40317),
      hX = CX(40274),
      PX = CX(38584);
    class GX {
      constructor() {
        this.direction1 = new nX.r(0, 1, 0), this.direction2 = new nX.r(0, 1, 0)
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = (0, PX.RandomRange)(this.direction1.x, this.direction2.x),
          AX = (0, PX.RandomRange)(this.direction1.y, this.direction2.y),
          oX = (0, PX.RandomRange)(this.direction1.z, this.direction2.z);
        fX ? RX.LXX(aX, AX, oX) : nX.r.TransformNormalFromFloatsToRef(aX, AX, oX, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        fX ? RX.LXX(0, 0, 0) : nX.r.TransformCoordinatesFromFloatsToRef(0, 0, 0, XX, RX)
      }
      clone() {
        const XX = new GX;
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX
      }
      parse(XX) {
        nX.r.FromArrayToRef(XX.direction1, 0, this.direction1), nX.r.FromArrayToRef(XX.direction2, 0, this.direction2)
      }
    }
    class NX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = XX, this.radiusRange = RX, this.directionRandomizer = CX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = CX.position.subtract(XX.getTranslation()).normalize(),
          AX = (0, PX.RandomRange)(0, this.directionRandomizer),
          oX = (0, PX.RandomRange)(0, this.directionRandomizer),
          iX = (0, PX.RandomRange)(0, this.directionRandomizer);
        aX.x += AX, aX.y += oX, aX.z += iX, aX.normalize(), fX ? RX.YV(aX) : nX.r.TransformNormalFromFloatsToRef(aX.x, aX.y, aX.z, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        const aX = this.radius - (0, PX.RandomRange)(0, this.radius * this.radiusRange),
          AX = (0, PX.RandomRange)(0, 1),
          oX = (0, PX.RandomRange)(0, 2 * Math.PI),
          iX = Math.acos(2 * AX - 1),
          LX = aX * Math.cos(oX) * Math.sin(iX),
          cX = aX * Math.cos(iX),
          dX = aX * Math.sin(oX) * Math.sin(iX);
        fX ? RX.LXX(LX, Math.abs(cX), dX) : nX.r.TransformCoordinatesFromFloatsToRef(LX, Math.abs(cX), dX, XX, RX)
      }
      clone() {
        const XX = new NX(this.radius, this.directionRandomizer);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("radiusRange", this.radiusRange), XX.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("radiusRange", 1), XX.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.radius = this.radius, XX.radiusRange = this.radiusRange, XX.directionRandomizer = this.directionRandomizer, XX
      }
      parse(XX) {
        this.radius = XX.radius, this.radiusRange = XX.radiusRange, this.directionRandomizer = XX.directionRandomizer
      }
    }
    class eX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = XX, this.radiusRange = RX, this.directionRandomizer = CX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = CX.position.subtract(XX.getTranslation()).normalize(),
          AX = (0, PX.RandomRange)(0, this.directionRandomizer),
          oX = (0, PX.RandomRange)(0, this.directionRandomizer),
          iX = (0, PX.RandomRange)(0, this.directionRandomizer);
        aX.x += AX, aX.y += oX, aX.z += iX, aX.normalize(), fX ? RX.YV(aX) : nX.r.TransformNormalFromFloatsToRef(aX.x, aX.y, aX.z, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        const aX = this.radius - (0, PX.RandomRange)(0, this.radius * this.radiusRange),
          AX = (0, PX.RandomRange)(0, 1),
          oX = (0, PX.RandomRange)(0, 2 * Math.PI),
          iX = Math.acos(2 * AX - 1),
          LX = aX * Math.cos(oX) * Math.sin(iX),
          cX = aX * Math.cos(iX),
          dX = aX * Math.sin(oX) * Math.sin(iX);
        fX ? RX.LXX(LX, cX, dX) : nX.r.TransformCoordinatesFromFloatsToRef(LX, cX, dX, XX, RX)
      }
      clone() {
        const XX = new eX(this.radius, this.directionRandomizer);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("radiusRange", this.radiusRange), XX.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("radiusRange", 1), XX.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.radius = this.radius, XX.radiusRange = this.radiusRange, XX.directionRandomizer = this.directionRandomizer, XX
      }
      parse(XX) {
        this.radius = XX.radius, this.radiusRange = XX.radiusRange, this.directionRandomizer = XX.directionRandomizer
      }
    }
    class bX extends eX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nX.r(0, 1, 0),
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0);
        super(XX), this.direction1 = RX, this.direction2 = CX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = (0, PX.RandomRange)(this.direction1.x, this.direction2.x),
          AX = (0, PX.RandomRange)(this.direction1.y, this.direction2.y),
          oX = (0, PX.RandomRange)(this.direction1.z, this.direction2.z);
        fX ? RX.LXX(aX, AX, oX) : nX.r.TransformNormalFromFloatsToRef(aX, AX, oX, XX, RX)
      }
      clone() {
        const XX = new bX(this.radius, this.direction1, this.direction2);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("radiusRange", this.radiusRange), XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("radiusRange", 1), XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const XX = super.serialize();
        return XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX
      }
      parse(XX) {
        super.parse(XX), nX.r.FromArrayToRef(XX.direction1, 0, this.direction1), nX.r.FromArrayToRef(XX.direction2, 0, this.direction2)
      }
    }
    var QX = CX(40269);
    class TX {
      get radius() {
        return this._radius
      }
      set radius(XX) {
        this._radius = XX, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(XX) {
        this._angle = XX, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = CX, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = RX, this.radius = XX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = CX.position.subtract(XX.getTranslation()).normalize(),
          AX = (0, PX.RandomRange)(0, this.directionRandomizer),
          oX = (0, PX.RandomRange)(0, this.directionRandomizer),
          iX = (0, PX.RandomRange)(0, this.directionRandomizer);
        aX.x += AX, aX.y += oX, aX.z += iX, aX.normalize(), fX ? RX.YV(aX) : nX.r.TransformNormalFromFloatsToRef(aX.x, aX.y, aX.z, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        const aX = (0, PX.RandomRange)(0, 2 * Math.PI);
        let AX;
        this.emitFromSpawnPointOnly ? AX = 1e-4 : (AX = (0, PX.RandomRange)(0, this.heightRange), AX = 1 - AX * AX);
        let oX = this._radius - (0, PX.RandomRange)(0, this._radius * this.radiusRange);
        oX *= AX;
        const iX = oX * Math.sin(aX),
          LX = oX * Math.cos(aX),
          cX = AX * this._height;
        if (fX) return RX.x = iX, RX.y = cX, void(RX.z = LX);
        nX.r.TransformCoordinatesFromFloatsToRef(iX, cX, LX, XX, RX)
      }
      clone() {
        const XX = new TX(this._radius, this._angle, this.directionRandomizer);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat2("radius", this._radius, this.radiusRange), XX.setFloat("coneAngle", this._angle), XX.setFloat2("height", this._height, this.heightRange), XX.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 2), XX.addUniform("coneAngle", 1), XX.addUniform("height", 2), XX.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let XX = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (XX += "\n#define CONEEMITTERSPAWNPOINT"), XX
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.radius = this._radius, XX.angle = this._angle, XX.directionRandomizer = this.directionRandomizer, XX.radiusRange = this.radiusRange, XX.heightRange = this.heightRange, XX.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, XX
      }
      parse(XX) {
        this.radius = XX.radius, this.angle = XX.angle, this.directionRandomizer = XX.directionRandomizer, this.radiusRange = void 0 !== XX.radiusRange ? XX.radiusRange : 1, this.heightRange = void 0 !== XX.heightRange ? XX.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== XX.emitFromSpawnPointOnly && XX.emitFromSpawnPointOnly
      }
    }
    class uX extends TX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0),
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nX.r(0, 1, 0);
        super(XX, RX), this.direction1 = CX, this.direction2 = fX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = (0, PX.RandomRange)(this.direction1.x, this.direction2.x),
          AX = (0, PX.RandomRange)(this.direction1.y, this.direction2.y),
          oX = (0, PX.RandomRange)(this.direction1.z, this.direction2.z);
        fX ? RX.LXX(aX, AX, oX) : nX.r.TransformNormalFromFloatsToRef(aX, AX, oX, XX, RX)
      }
      clone() {
        const XX = new uX(this.radius, this.angle, this.direction1, this.direction2);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        super.applyToShader(XX), XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        super.buildUniformLayout(XX), XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const XX = super.serialize();
        return XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX
      }
      parse(XX) {
        super.parse(XX), nX.r.FromArrayToRef(XX.direction1, 0, this.direction1), nX.r.FromArrayToRef(XX.direction2, 0, this.direction2)
      }
    }
    class jX {
      get mesh() {
        return this._mesh
      }
      set mesh(XX) {
        this._mesh !== XX && (this._mesh = XX, XX ? (this._indices = XX.laX(), this._positions = XX.getVerticesData(AX.i.PositionKind), this._normals = XX.getVerticesData(AX.i.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = nX.r.Zero(), this._mesh = null, this.direction1 = new nX.r(0, 1, 0), this.direction2 = new nX.r(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = XX
      }
      startDirectionFunction(XX, RX, CX, fX) {
        if (this.useMeshNormalsForDirection && this._normals) return void nX.r.TransformNormalToRef(this._storedNormal, XX, RX);
        const aX = (0, PX.RandomRange)(this.direction1.x, this.direction2.x),
          AX = (0, PX.RandomRange)(this.direction1.y, this.direction2.y),
          oX = (0, PX.RandomRange)(this.direction1.z, this.direction2.z);
        fX ? RX.LXX(aX, AX, oX) : nX.r.TransformNormalFromFloatsToRef(aX, AX, oX, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        if (!this._indices || !this._positions) return;
        const aX = 3 * (Math.random() * (this._indices.length / 3) | 0),
          AX = Math.random(),
          oX = Math.random() * (1 - AX),
          iX = 1 - AX - oX,
          LX = this._indices[aX],
          cX = this._indices[aX + 1],
          dX = this._indices[aX + 2],
          hX = nX.m.tG[0],
          PX = nX.m.tG[1],
          GX = nX.m.tG[2],
          NX = nX.m.tG[3];
        nX.r.FromArrayToRef(this._positions, 3 * LX, hX), nX.r.FromArrayToRef(this._positions, 3 * cX, PX), nX.r.FromArrayToRef(this._positions, 3 * dX, GX), NX.x = AX * hX.x + oX * PX.x + iX * GX.x, NX.y = AX * hX.y + oX * PX.y + iX * GX.y, NX.z = AX * hX.z + oX * PX.z + iX * GX.z, fX ? RX.LXX(NX.x, NX.y, NX.z) : nX.r.TransformCoordinatesFromFloatsToRef(NX.x, NX.y, NX.z, XX, RX), this.useMeshNormalsForDirection && this._normals && (nX.r.FromArrayToRef(this._normals, 3 * LX, hX), nX.r.FromArrayToRef(this._normals, 3 * cX, PX), nX.r.FromArrayToRef(this._normals, 3 * dX, GX), this._storedNormal.x = AX * hX.x + oX * PX.x + iX * GX.x, this._storedNormal.y = AX * hX.y + oX * PX.y + iX * GX.y, this._storedNormal.z = AX * hX.z + oX * PX.z + iX * GX.z)
      }
      clone() {
        const XX = new jX(this.mesh);
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX.meshId = this.mesh?.id, XX.useMeshNormalsForDirection = this.useMeshNormalsForDirection, XX
      }
      parse(XX, RX) {
        nX.r.FromArrayToRef(XX.direction1, 0, this.direction1), nX.r.FromArrayToRef(XX.direction2, 0, this.direction2), XX.meshId && RX && (this.mesh = RX.getLastMeshById(XX.meshId)), this.useMeshNormalsForDirection = XX.useMeshNormalsForDirection
      }
    }
    class SX {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(XX) {
        this._targetStopDuration !== XX && (this._targetStopDuration = XX)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(XX) {
        this._noiseTexture !== XX && (this._noiseTexture = XX, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(XX) {
        this._attractors.push(XX)
      }
      removeAttractor(XX) {
        const RX = this._attractors.indexOf(XX); - 1 !== RX && this._attractors.splice(RX, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(XX) {
        this._animationSheetEnabled !== XX && (this._animationSheetEnabled = XX)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(XX) {
        this._isAnimationSheetEnabled != XX && (this._isAnimationSheetEnabled = XX, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(XX) {
        this._useLogarithmicDepth = XX && this.Bx().gG().getCaps().fragmentDepthSupported
      }
      Bx() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(XX) {
        switch (XX) {
          case SX.BLENDMODE_MULTIPLYADD:
            return;
          case SX.BLENDMODE_ADD:
            XX = 1;
            break;
          case SX.BLENDMODE_ONEONE:
            XX = 6;
            break;
          case SX.BLENDMODE_STANDARD:
            XX = 2;
            break;
          case SX.BLENDMODE_MULTIPLY:
            XX = 4;
            break;
          case SX.BLENDMODE_SUBTRACT:
            XX = 3
        }
        this._engine.setAlphaMode(XX)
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
      addEmitRateGradient(XX, RX, CX) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, XX, RX, CX), this
      }
      removeEmitRateGradient(XX) {
        return this._removeFactorGradient(this._emitRateGradients, XX), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : nX.r.Zero()
      }
      set direction1(XX) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = XX)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : nX.r.Zero()
      }
      set direction2(XX) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = XX)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : nX.r.Zero()
      }
      set minEmitBox(XX) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = XX)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : nX.r.Zero()
      }
      set maxEmitBox(XX) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = XX)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(XX) {
        this._billboardMode !== XX && (this._billboardMode = XX, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(XX) {
        this._isBillboardBased !== XX && (this._isBillboardBased = XX, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(XX) {
        this._attachImageProcessingConfiguration(XX)
      }
      _attachImageProcessingConfiguration(XX) {
        XX !== this._imageProcessingConfiguration && (!XX && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = XX)
      }
      _reset() {}
      _addFactorGradient(XX, RX, CX, aX) {
        const nX = new fX.i(RX, CX, aX);
        XX.push(nX), XX.sort(((XX, RX) => XX.gradient < RX.gradient ? -1 : XX.gradient > RX.gradient ? 1 : 0))
      }
      _removeFactorGradient(XX, RX) {
        if (!XX) return;
        let CX = 0;
        for (const fX of XX) {
          if (fX.gradient === RX) {
            XX.splice(CX, 1);
            break
          }
          CX++
        }
      }
      _removeGradientAndTexture(XX, RX, CX) {
        if (!RX) return this;
        let fX = 0;
        for (const aX of RX) {
          if (aX.gradient === XX) {
            RX.splice(fX, 1);
            break
          }
          fX++
        }
        return CX && CX.dispose(), this
      }
      constructor(XX) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = nX.r.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new nX.r(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = SX.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new nX.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new nX.r(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = nX.r.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new cX.d(1, 1, 1, 1), this.color2 = new cX.d(1, 1, 1, 1), this.colorDead = new cX.d(0, 0, 0, 1), this.textureMask = new cX.d(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new LX.c, this.id = XX, this.name = XX
      }
      createPointEmitter(XX, RX) {
        const CX = function(XX, RX) {
          const CX = new GX;
          return CX.direction1 = XX, CX.direction2 = RX, CX
        }(XX, RX);
        return this.particleEmitterType = CX, CX
      }
      createHemisphericEmitter() {
        const XX = function() {
          return new NX(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = XX, XX
      }
      createSphereEmitter() {
        const XX = function() {
          return new eX(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = XX, XX
      }
      createDirectedSphereEmitter() {
        const XX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nX.r(0, 1, 0),
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0);
          return new bX(XX, RX, CX)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nX.r(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0));
        return this.particleEmitterType = XX, XX
      }
      createCylinderEmitter() {
        const XX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new QX.h(XX, RX, CX, fX)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = XX, XX
      }
      createDirectedCylinderEmitter() {
        const XX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nX.r(0, 1, 0),
            aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nX.r(0, 1, 0);
          return new QX.d(XX, RX, CX, fX, aX)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nX.r(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nX.r(0, 1, 0));
        return this.particleEmitterType = XX, XX
      }
      createConeEmitter() {
        const XX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new TX(XX, RX)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = XX, XX
      }
      createDirectedConeEmitter() {
        const XX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0),
            fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nX.r(0, 1, 0);
          return new uX(XX, RX, CX, fX)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nX.r(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nX.r(0, 1, 0));
        return this.particleEmitterType = XX, XX
      }
      createBoxEmitter(XX, RX, CX, fX) {
        const aX = new dX.e;
        return this.particleEmitterType = aX, this.direction1 = XX, this.direction2 = RX, this.minEmitBox = CX, this.maxEmitBox = fX, aX
      }
      createMeshEmitter() {
        const XX = function() {
          return new jX(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = XX, XX
      }
    }
    SX.BLENDMODE_ONEONE = 0, SX.BLENDMODE_STANDARD = 1, SX.BLENDMODE_ADD = 2, SX.BLENDMODE_MULTIPLY = 3, SX.BLENDMODE_MULTIPLYADD = 4, SX.BLENDMODE_SUBTRACT = -1;
    class zX {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new cX.d(0, 0, 0, 0), this.currentColor2 = new cX.d(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = nX.r.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class WX {
      constructor(XX) {
        this.particleSystem = XX, this.position = nX.r.Zero(), this.direction = nX.r.Zero(), this.color = new cX.d(0, 0, 0, 0), this.colorStep = new cX.d(0, 0, 0, 0), this.initialColor = new cX.d(0, 0, 0, 0), this.colorDead = new cX.d(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new nX.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new zX, this.id = WX._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let XX = this.age,
          RX = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === RX ? (RX = 1, XX = this._properties.randomCellOffset) : XX += this._properties.randomCellOffset);
        const CX = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let fX;
        fX = this._properties.initialSpriteCellLoop ? (0, PX.Clamp)(XX * RX % this.lifeTime / this.lifeTime) : (0, PX.Clamp)(XX * RX / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + fX * CX | 0
      }
      _inheritParticleInfoToSubEmitter(XX) {
        if (XX.particleSystem.emitter.position) {
          const RX = XX.particleSystem.emitter;
          if (RX.position.YV(this.position), XX.inheritDirection) {
            const XX = nX.m.tG[0];
            this.direction.normalizeToRef(XX), RX.setDirection(XX, 0, Math.PI / 2)
          }
        } else {
          XX.particleSystem.emitter.YV(this.position)
        }
        this.direction.scaleToRef(XX.inheritedVelocityAmount / 2, nX.m.tG[0]), XX.particleSystem._inheritedVelocityOffset.YV(nX.m.tG[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const XX of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(XX)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = WX._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(XX) {
        XX.position.YV(this.position), this._properties.initialDirection ? XX._properties.initialDirection ? XX._properties.initialDirection.YV(this._properties.initialDirection) : XX._properties.initialDirection = this._properties.initialDirection.clone() : XX._properties.initialDirection = null, XX.direction.YV(this.direction), this._properties.localPosition && (XX._properties.localPosition ? XX._properties.localPosition.YV(this._properties.localPosition) : XX._properties.localPosition = this._properties.localPosition.clone()), XX.color.YV(this.color), XX.colorStep.YV(this.colorStep), XX.initialColor.YV(this.initialColor), XX.colorDead.YV(this.colorDead), XX.lifeTime = this.lifeTime, XX.age = this.age, XX._properties.randomCellOffset = this._properties.randomCellOffset, XX.size = this.size, XX.scale.YV(this.scale), XX.angle = this.angle, XX.angularSpeed = this.angularSpeed, XX.particleSystem = this.particleSystem, XX.cellIndex = this.cellIndex, XX.id = this.id, XX._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (XX._properties.currentColorGradient = this._properties.currentColorGradient, XX._properties.currentColor1.YV(this._properties.currentColor1), XX._properties.currentColor2.YV(this._properties.currentColor2)), this._properties.currentSizeGradient && (XX._properties.currentSizeGradient = this._properties.currentSizeGradient, XX._properties.currentSize1 = this._properties.currentSize1, XX._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (XX._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, XX._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, XX._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (XX._properties.currentVelocityGradient = this._properties.currentVelocityGradient, XX._properties.currentVelocity1 = this._properties.currentVelocity1, XX._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (XX._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, XX._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, XX._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (XX._properties.currentDragGradient = this._properties.currentDragGradient, XX._properties.currentDrag1 = this._properties.currentDrag1, XX._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (XX._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, XX._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, XX._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (XX.remapData && this.remapData ? XX.remapData.YV(this.remapData) : XX.remapData = new nX.t(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (XX._properties.randomNoiseCoordinates1 && XX._properties.randomNoiseCoordinates2 ? (XX._properties.randomNoiseCoordinates1.YV(this._properties.randomNoiseCoordinates1), XX._properties.randomNoiseCoordinates2.YV(this._properties.randomNoiseCoordinates2)) : (XX._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), XX._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), XX.metadata = this.metadata
      }
    }
    WX._Count = 0;
    var ZX = CX(43110);
    class JX {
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
      constructor(XX, RX, CX, fX) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = RX, this.wd = XX, this._scene = CX, this._host = fX, this._activeTargets = [], RX._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            TC: this._getCorrectLoopMode()
          }, this._animation.dataType === ZX.b.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = nX.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const XX = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, XX)
        }
        if (this.wd instanceof Array) {
          let XX = 0;
          for (const RX of this.wd) this._preparePath(RX, XX), this._getOriginalValues(XX), XX++;
          this._targetIsArray = !0
        } else this._preparePath(this.wd), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const aX = RX.getEvents();
        if (aX && aX.length > 0)
          for (const nX of aX) this._events.push(nX._clone());
        this._enableBlending = XX && XX.animationPropertiesOverride ? XX.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = this._animation.targetPropertyPath;
        if (CX.length > 1) {
          let fX = XX;
          for (let XX = 0; XX < CX.length - 1; XX++) {
            const RX = CX[XX];
            if (fX = fX[RX], void 0 === fX) throw new Error(`Invalid property (${RX}) in property path (${CX.join(".")})`)
          }
          this._targetPath = CX[CX.length - 1], this._activeTargets[RX] = fX
        } else this._targetPath = CX[0], this._activeTargets[RX] = XX;
        if (void 0 === this._activeTargets[RX][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${CX.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.wd instanceof Array) {
            let XX = 0;
            for (const RX of this.wd) void 0 !== this._originalValue[XX] && this._setValue(RX, this._activeTargets[XX], this._originalValue[XX], -1, XX), XX++
          } else void 0 !== this._originalValue[0] && this._setValue(this.wd, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let XX = 0; XX < this._events.length; XX++) this._events[XX].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const XX = this._animation.runtimeAnimations.indexOf(this);
        XX > -1 && this._animation.runtimeAnimations.splice(XX, 1)
      }
      setValue(XX, RX) {
        if (this._targetIsArray)
          for (let CX = 0; CX < this.wd.length; CX++) {
            const fX = this.wd[CX];
            this._setValue(fX, this._activeTargets[CX], XX, RX, CX)
          } else this._setValue(this.wd, this._directTarget, XX, RX, 0)
      }
      _getOriginalValues() {
        let XX, RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const CX = this._activeTargets[RX];
        if (ZX.b.InheritOriginalValueFromActiveAnimations) {
          const XX = this._scene._activeAnimatables;
          for (let fX = 0; fX < XX.length; fX++) {
            const aX = XX[fX]._runtimeAnimations;
            for (let XX = 0; XX < aX.length; XX++) {
              const fX = aX[XX];
              if (fX !== this && fX._targetPath === this._targetPath)
                for (let XX = 0; XX < fX._activeTargets.length; XX++)
                  if (fX._activeTargets[XX] === CX && void 0 !== fX._originalValue[XX]) return void(fX._originalValue[XX] && fX._originalValue[XX].clone ? this._originalValue[RX] = fX._originalValue[XX].clone() : this._originalValue[RX] = fX._originalValue[XX])
            }
          }
        }
        XX = CX.getLocalMatrix && "_matrix" === this._targetPath ? CX.getLocalMatrix() : CX[this._targetPath], XX && XX.clone ? this._originalValue[RX] = XX.clone() : this._originalValue[RX] = XX
      }
      _registerTargetForLateAnimationBinding(XX, RX) {
        const CX = XX.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(CX), CX._lateAnimationHolders || (CX._lateAnimationHolders = {}), CX._lateAnimationHolders[XX.targetPath] || (CX._lateAnimationHolders[XX.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: RX
        }), XX.isAdditive ? (CX._lateAnimationHolders[XX.targetPath].additiveAnimations.push(XX), CX._lateAnimationHolders[XX.targetPath].totalAdditiveWeight += XX.weight) : (CX._lateAnimationHolders[XX.targetPath].animations.push(XX), CX._lateAnimationHolders[XX.targetPath].totalWeight += XX.weight)
      }
      _setValue(XX, RX, CX, fX, aX) {
        const AX = this._scene._animationWrites,
          oX = this._scene._animationWriteCount++;
        let iX = AX[oX];
        if (iX || (iX = AX[oX] = {
            runtimeAnimation: this,
            target: XX,
            weight: fX,
            additive: !1,
            blendingFactor: 1,
            Fe: !1
          }), iX.runtimeAnimation = this, iX.target = XX, iX.weight = fX, iX.additive = this.isAdditive, iX.Fe = !1, this._currentActiveTarget = RX, this._weight = fX, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const XX = RX[this._targetPath];
            XX.clone ? this._originalBlendValue = XX.clone() : this._originalBlendValue = XX
          }
          this._originalBlendValue.m ? ZX.b.AllowMatrixDecomposeForInterpolation ? this._currentValue ? nX.b.DecomposeLerpToRef(this._originalBlendValue, CX, this._blendingFactor, this._currentValue) : this._currentValue = nX.b.DecomposeLerp(this._originalBlendValue, CX, this._blendingFactor) : this._currentValue ? nX.b.LerpToRef(this._originalBlendValue, CX, this._blendingFactor, this._currentValue) : this._currentValue = nX.b.Lerp(this._originalBlendValue, CX, this._blendingFactor) : this._currentValue = ZX.b._UniversalLerp(this._originalBlendValue, CX, this._blendingFactor);
          const fX = XX && XX.animationPropertiesOverride ? XX.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          iX.blendingFactor = this._blendingFactor, this._blendingFactor += fX
        } else iX.blendingFactor = 1, this._currentValue ? this._currentValue.YV ? this._currentValue.YV(CX) : this._currentValue = CX : this._currentValue = CX?.clone ? CX.clone() : CX; - 1 !== fX ? this._registerTargetForLateAnimationBinding(this, this._originalValue[aX]) : this._animationState.TC === ZX.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[aX], RX[this._targetPath]) : RX[this._targetPath] = this._originalValue[aX] + this._currentValue : RX[this._targetPath] = this._currentValue, XX.XCX && XX.XCX(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.wd && this.wd.animationPropertiesOverride) {
          return "MorphTarget" === this.wd.getClassName?.() && null == this.wd._animationPropertiesOverride ? this._animation.TC : this.wd.animationPropertiesOverride.TC
        }
        return this._animation.TC
      }
      goToFrame(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const CX = this._animation.getKeys();
        XX < CX[0].frame ? XX = CX[0].frame : XX > CX[CX.length - 1].frame && (XX = CX[CX.length - 1].frame);
        const fX = this._events;
        if (fX.length)
          for (let nX = 0; nX < fX.length; nX++) fX[nX].onlyOnce || (fX[nX].isDone = fX[nX].frame < XX);
        this._currentFrame = XX;
        const aX = this._animation._interpolate(XX, this._animationState);
        this.setValue(aX, RX)
      }
      _prepareForSpeedRatioChange(XX) {
        const RX = this._previousElapsedTime * (this._animation.framePerSecond * XX) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - RX
      }
      animate(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const AX = this._animation,
          oX = AX.targetPropertyPath;
        if (!oX || oX.length < 1) return this._stopped = !0, !1;
        let iX, LX = !0;
        const cX = this._events;
        let dX;
        if (this._coreRuntimeAnimation) dX = CX - RX, iX = this._coreRuntimeAnimation.currentFrame, this._currentFrame = iX, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let nX;
          (RX < this._minFrame || RX > this._maxFrame) && (RX = this._minFrame), (CX < this._minFrame || CX > this._maxFrame) && (CX = this._maxFrame), dX = CX - RX;
          let oX = XX * (AX.framePerSecond * aX) / 1e3 + this._absoluteFrameOffset,
            hX = 0,
            PX = !1;
          const GX = fX && this._animationState.TC === ZX.b.ANIMATIONLOOPMODE_YOYO;
          if (GX) {
            const XX = (oX - RX) / dX,
              CX = Math.sin(XX * Math.PI);
            oX = Math.abs(CX) * dX + RX;
            const fX = CX >= 0 ? 1 : -1;
            this._yoyoDirection !== fX && (PX = !0), this._yoyoDirection = fX
          }
          if (this._previousElapsedTime = XX, this._previousAbsoluteFrame = oX, !fX && CX >= RX && (oX >= dX && aX > 0 || oX <= 0 && aX < 0)) LX = !1, hX = AX.evaluate(CX);
          else if (!fX && RX >= CX && (oX <= dX && aX < 0 || oX >= 0 && aX > 0)) LX = !1, hX = AX.evaluate(RX);
          else if (this._animationState.TC !== ZX.b.ANIMATIONLOOPMODE_CYCLE) {
            const XX = CX.toString() + RX.toString();
            if (!this._offsetsCache[XX]) {
              this._animationState.repeatCount = 0, this._animationState.TC = ZX.b.ANIMATIONLOOPMODE_CYCLE;
              const fX = AX._interpolate(RX, this._animationState),
                aX = AX._interpolate(CX, this._animationState);
              switch (this._animationState.TC = this._getCorrectLoopMode(), AX.dataType) {
                case ZX.b.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[XX] = aX - fX;
                  break;
                case ZX.b.ANIMATIONTYPE_QUATERNION:
                case ZX.b.ANIMATIONTYPE_VECTOR3:
                case ZX.b.ANIMATIONTYPE_VECTOR2:
                case ZX.b.ANIMATIONTYPE_SIZE:
                case ZX.b.ANIMATIONTYPE_COLOR3:
                case ZX.b.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[XX] = aX.subtract(fX)
              }
              this._highLimitsCache[XX] = aX
            }
            hX = this._highLimitsCache[XX], nX = this._offsetsCache[XX]
          }
          if (void 0 === nX) switch (AX.dataType) {
            case ZX.b.ANIMATIONTYPE_FLOAT:
              nX = 0;
              break;
            case ZX.b.ANIMATIONTYPE_QUATERNION:
              nX = ZX.p;
              break;
            case ZX.b.ANIMATIONTYPE_VECTOR3:
              nX = ZX.x;
              break;
            case ZX.b.ANIMATIONTYPE_VECTOR2:
              nX = ZX.t;
              break;
            case ZX.b.ANIMATIONTYPE_SIZE:
              nX = ZX.r;
              break;
            case ZX.b.ANIMATIONTYPE_COLOR3:
              nX = ZX.i;
              break;
            case ZX.b.ANIMATIONTYPE_COLOR4:
              nX = ZX.m
          }
          const NX = this._host ? this._host.syncRoot : null;
          let eX, bX = this._playbackFrames,
            QX = !1;
          if (NX) {
            const XX = NX.toFrame - NX.fromFrame,
              CX = NX.masterFrame,
              fX = (CX - NX.fromFrame) / XX;
            iX = RX + dX * fX;
            const aX = NX.getAnimations()[0];
            if (aX && 0 !== XX) {
              const XX = dX * fX,
                RX = aX._playbackTo - aX._playbackFrom;
              if (0 !== RX && aX._playbackFrom <= NX.fromFrame && aX._playbackTo >= NX.toFrame) {
                bX = dX * Math.round((aX._playbackFrames - (aX._currentFrame - aX._playbackFrom)) / RX) + XX
              } else QX = (CX - this._playbackSyncMasterFrame) * (aX._playbackFrames - this._playbackSyncMasterPlayed) < 0, bX = XX;
              QX = QX || aX._playbackJumped, this._playbackSyncMasterPlayed = aX._playbackFrames, this._playbackSyncMasterFrame = CX
            }
          } else iX = oX > 0 && RX > CX || oX < 0 && RX < CX ? LX && 0 !== dX ? CX + oX % dX : RX : LX && 0 !== dX ? RX + oX % dX : CX;
          if (!GX && (aX > 0 && this.currentFrame > iX || aX < 0 && this.currentFrame < iX) || GX && PX) {
            this._onLoop();
            for (let XX = 0; XX < cX.length; XX++) cX[XX].onlyOnce || (cX[XX].isDone = !1);
            this._animationState.key = aX > 0 ? 0 : AX.getKeys().length - 1
          }
          if (this._currentFrame = iX, this._animationState.repeatCount = 0 === dX ? 0 : oX / dX | 0, this._animationState.highLimitValue = hX, this._animationState.offsetValue = nX, this._playbackFrom = RX, this._playbackTo = CX, this._playbackJumped = QX, this._playbackSyncRoot = NX, NX) eX = bX;
          else if (LX) eX = GX ? iX === RX && oX === CX ? dX : iX - RX : oX;
          else {
            const XX = 0 !== dX ? Math.floor(this._playbackFrames / dX) : 0;
            eX = (iX === CX ? XX + 1 : XX) * dX
          }
          this._playbackFrames = eX, this._playbackProgress = this._animationState.TC === ZX.b.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? dX : eX
        }
        const hX = AX._interpolate(iX, this._animationState);
        if (this.setValue(hX, nX), cX.length)
          for (let PX = 0; PX < cX.length; PX++)
            if (dX >= 0 && iX >= cX[PX].frame && cX[PX].frame >= RX || dX < 0 && iX <= cX[PX].frame && cX[PX].frame <= RX) {
              const XX = cX[PX];
              XX.isDone || (XX.onlyOnce && (cX.splice(PX, 1), PX--), XX.isDone = !0, XX.action(iX))
            } return LX || (this._stopped = !0), LX
      }
    }
    var pX = CX(41882);
    class BX {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(XX) {
        this._weight = -1 !== XX ? Math.min(Math.max(XX, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(XX) {
        for (let RX = 0; RX < this._runtimeAnimations.length; RX++) {
          this._runtimeAnimations[RX]._prepareForSpeedRatioChange(XX)
        }
        this._speedRatio = XX, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          oX = arguments.length > 6 ? arguments[6] : void 0,
          iX = arguments.length > 7 ? arguments[7] : void 0,
          LX = arguments.length > 8 ? arguments[8] : void 0,
          cX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          dX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = RX, this.fromFrame = CX, this.toFrame = fX, this.loopAnimation = nX, this.onAnimationEnd = oX, this.onAnimationLoop = LX, this.isAdditive = cX, this.playOrder = dX, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Dd = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new aX.d, this.onAnimationLoopObservable = new aX.d, this._scene = XX, iX && this.appendAnimations(RX, iX), this._speedRatio = AX, XX._activeAnimatables.push(this)
      }
      syncWith(XX) {
        if (this._syncRoot = XX, XX) {
          const XX = this._scene._activeAnimatables.indexOf(this);
          XX > -1 && (this._scene._activeAnimatables.splice(XX, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(XX, RX) {
        for (let CX = 0; CX < RX.length; CX++) {
          const fX = RX[CX],
            aX = new JX(XX, fX, this._scene, this);
          aX._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(aX)
        }
      }
      getAnimationByTargetProperty(XX) {
        const RX = this._runtimeAnimations;
        for (let CX = 0; CX < RX.length; CX++)
          if (RX[CX].animation.targetProperty === XX) return RX[CX].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(XX) {
        const RX = this._runtimeAnimations;
        for (let CX = 0; CX < RX.length; CX++)
          if (RX[CX].animation.targetProperty === XX) return RX[CX];
        return null
      }
      reset() {
        const XX = this._runtimeAnimations;
        for (let RX = 0; RX < XX.length; RX++) XX[RX].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(XX) {
        const RX = this._runtimeAnimations;
        for (let CX = 0; CX < RX.length; CX++) RX[CX].animation.enableBlending = !0, RX[CX].animation.blendingSpeed = XX
      }
      disableBlending() {
        const XX = this._runtimeAnimations;
        for (let RX = 0; RX < XX.length; RX++) XX[RX].animation.enableBlending = !1
      }
      goToFrame(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this._runtimeAnimations;
        if (CX[0]) {
          const RX = CX[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? CX[0].currentFrame;
          const fX = 0 === this.speedRatio ? 0 : (XX - this._frameToSyncFromJump) / RX * 1e3 / this.speedRatio;
          this._manualJumpDelay = -fX
        }
        for (let fX = 0; fX < CX.length; fX++) CX[fX].goToFrame(XX, RX ? this._weight : -1);
        this._goToFrame = XX
      }
      get paused() {
        return this.Dd
      }
      pause() {
        this.Dd || (this.Dd = !0)
      }
      restart() {
        this.Dd = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (XX || RX) {
          const aX = this._scene._activeAnimatables.indexOf(this);
          if (aX > -1) {
            const nX = this._runtimeAnimations;
            for (let CX = nX.length - 1; CX >= 0; CX--) {
              const fX = nX[CX];
              XX && fX.animation.name != XX || (RX && !RX(fX.target) || (fX.dispose(), nX.splice(CX, 1)))
            }
            0 == nX.length && (CX || this._scene._activeAnimatables.splice(aX, 1), fX || this._raiseOnAnimationEnd())
          }
        } else {
          const XX = this._scene._activeAnimatables.indexOf(this);
          if (XX > -1) {
            CX || this._scene._activeAnimatables.splice(XX, 1);
            const RX = this._runtimeAnimations;
            for (let XX = 0; XX < RX.length; XX++) RX[XX].dispose();
            this._runtimeAnimations.length = 0, fX || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((XX => {
          this.onAnimationEndObservable.add((() => {
            XX(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(XX) {
        if (this.Dd) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = XX), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = XX, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += XX - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !BX.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let RX = !1;
        const CX = this._runtimeAnimations;
        let fX;
        for (fX = 0; fX < CX.length; fX++) {
          const aX = CX[fX].animate(XX - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          RX = RX || aX
        }
        if (this.animationStarted = RX, !RX) {
          if (this.disposeOnEnd)
            for (fX = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(fX, 1), fX = 0; fX < CX.length; fX++) CX[fX].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return RX
      }
    }

    function VX(XX) {
      if (0 === XX.totalWeight && 0 === XX.totalAdditiveWeight) return XX.originalValue;
      let RX = 1;
      const CX = nX.m.tG[0],
        fX = nX.m.tG[1],
        aX = nX.m.Quaternion[0];
      let AX = 0;
      const oX = XX.animations[0],
        iX = XX.originalValue;
      let LX, cX = !1;
      if (XX.totalWeight < 1) LX = 1 - XX.totalWeight, iX.decompose(fX, aX, CX);
      else {
        if (AX = 1, RX = XX.totalWeight, LX = oX.weight / RX, 1 == LX) {
          if (!XX.totalAdditiveWeight) return oX.currentValue;
          cX = !0
        }
        oX.currentValue.decompose(fX, aX, CX)
      }
      if (!cX) {
        fX.scaleInPlace(LX), CX.scaleInPlace(LX), aX.scaleInPlace(LX);
        for (let oX = AX; oX < XX.animations.length; oX++) {
          const AX = XX.animations[oX];
          if (0 === AX.weight) continue;
          LX = AX.weight / RX;
          const iX = nX.m.tG[2],
            cX = nX.m.tG[3],
            dX = nX.m.Quaternion[1];
          AX.currentValue.decompose(cX, dX, iX), cX.scaleAndAddToRef(LX, fX), dX.scaleAndAddToRef(nX.f.Dot(aX, dX) > 0 ? LX : -LX, aX), iX.scaleAndAddToRef(LX, CX)
        }
        aX.normalize()
      }
      for (let hX = 0; hX < XX.additiveAnimations.length; hX++) {
        const RX = XX.additiveAnimations[hX];
        if (0 === RX.weight) continue;
        const AX = nX.m.tG[2],
          oX = nX.m.tG[3],
          iX = nX.m.Quaternion[1];
        RX.currentValue.decompose(oX, iX, AX), oX.multiplyToRef(fX, oX), nX.r.LerpToRef(fX, oX, RX.weight, fX), aX.multiplyToRef(iX, iX), nX.f.SlerpToRef(aX, iX, RX.weight, aX), AX.scaleAndAddToRef(RX.weight, CX)
      }
      const dX = oX ? oX._animationState.workValue : nX.m.Matrix[0].clone();
      return nX.b.ComposeToRef(fX, aX, CX, dX), dX
    }

    function MX(XX, RX) {
      if (0 === XX.totalWeight && 0 === XX.totalAdditiveWeight) return RX;
      const CX = XX.animations[0],
        fX = XX.originalValue;
      let aX = RX;
      if (0 === XX.totalWeight && XX.totalAdditiveWeight > 0) aX.YV(fX);
      else if (1 === XX.animations.length) {
        if (nX.f.SlerpToRef(fX, CX.currentValue, Math.min(1, XX.totalWeight), aX), 0 === XX.totalAdditiveWeight) return aX
      } else if (XX.animations.length > 1) {
        let CX, AX, oX = 1;
        if (XX.totalWeight < 1) {
          const RX = 1 - XX.totalWeight;
          CX = [], AX = [], CX.push(fX), AX.push(RX)
        } else {
          if (2 === XX.animations.length && (nX.f.SlerpToRef(XX.animations[0].currentValue, XX.animations[1].currentValue, XX.animations[1].weight / XX.totalWeight, RX), 0 === XX.totalAdditiveWeight)) return RX;
          CX = [], AX = [], oX = XX.totalWeight
        }
        for (let RX = 0; RX < XX.animations.length; RX++) {
          const fX = XX.animations[RX];
          CX.push(fX.currentValue), AX.push(fX.weight / oX)
        }
        let iX = 0;
        for (let XX = 0; XX < CX.length;) XX ? (iX += AX[XX], nX.f.SlerpToRef(aX, CX[XX], AX[XX] / iX, aX), XX++) : (nX.f.SlerpToRef(CX[XX], CX[XX + 1], AX[XX + 1] / (AX[XX] + AX[XX + 1]), RX), aX = RX, iX = AX[XX] + AX[XX + 1], XX += 2)
      }
      for (let AX = 0; AX < XX.additiveAnimations.length; AX++) {
        const RX = XX.additiveAnimations[AX];
        0 !== RX.weight && (aX.multiplyToRef(RX.currentValue, nX.m.Quaternion[0]), nX.f.SlerpToRef(aX, nX.m.Quaternion[0], RX.weight, aX))
      }
      return aX
    }

    function UX(XX, RX) {
      RX && (RX.prototype.copyAnimationRange = function(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ZX.b(this.name, "_matrix", XX.animations[0].framePerSecond, ZX.b.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const nX = XX.animations[0].getRange(RX);
        if (!nX) return !1;
        const AX = nX.from,
          oX = nX.to,
          iX = XX.animations[0].getKeys(),
          LX = XX.length,
          cX = XX.getParent(),
          dX = this.getParent(),
          hX = fX && cX && LX && this.length && LX !== this.length,
          PX = hX && dX && cX ? dX.length / cX.length : 1,
          GX = fX && !dX && aX && (1 !== aX.x || 1 !== aX.y || 1 !== aX.z),
          NX = this.animations[0].getKeys();
        let eX, bX, QX;
        for (let TX = 0, uX = iX.length; TX < uX; TX++) eX = iX[TX], eX.frame >= AX && eX.frame <= oX && (fX ? (QX = eX.value.clone(), hX ? (bX = QX.getTranslation(), QX.setTranslation(bX.scaleInPlace(PX))) : GX && aX ? (bX = QX.getTranslation(), QX.setTranslation(bX.multiplyInPlace(aX))) : QX = eX.value) : QX = eX.value, NX.push({
          frame: eX.frame + CX,
          value: QX
        }));
        return this.animations[0].createRange(RX, AX + CX, oX + CX), !0
      }), XX && (XX.prototype._animate = function(XX) {
        const RX = this._animationWrites,
          CX = this._animationWriteCount;
        let fX = 0;
        for (let nX = this._animationStepWriteCount; nX < CX; nX++) {
          const XX = RX[nX];
          XX.Fe && -1 === XX.weight || (XX.Fe = !0, RX[nX] = RX[fX], RX[fX] = XX, fX++)
        }
        for (let nX = fX; nX < CX; nX++) {
          const XX = RX[nX];
          XX.runtimeAnimation = null, XX.target = null
        }
        if (this._animationWriteCount = fX, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const aX = pX.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = aX
        }
        this.deltaTime = void 0 !== XX ? XX : this.useConstantAnimationDeltaTime ? 16 : (aX - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = aX;
        const AX = this._activeAnimatables;
        if (0 === AX.length) return;
        this._animationTime += this.deltaTime;
        const oX = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let nX = 0; nX < AX.length; nX++) {
          const XX = AX[nX];
          !XX._animate(oX) && XX.disposeOnEnd && nX--
        }! function(XX) {
          if (XX._registeredForLateAnimationBindings.length) {
            for (let RX = 0; RX < XX._registeredForLateAnimationBindings.length; RX++) {
              const CX = XX._registeredForLateAnimationBindings.data[RX];
              for (const XX in CX._lateAnimationHolders) {
                const RX = CX._lateAnimationHolders[XX],
                  fX = RX.animations[0],
                  aX = RX.originalValue;
                if (void 0 === aX || null === aX) continue;
                const AX = ZX.b.AllowMatrixDecomposeForInterpolation && aX.m;
                let oX = CX[XX];
                if (AX) oX = VX(RX);
                else if (void 0 !== aX.w) oX = MX(RX, oX || nX.f.Identity());
                else {
                  let XX = 0,
                    CX = 1;
                  const nX = fX && fX._animationState.TC === ZX.b.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (RX.totalWeight < 1) oX = nX ? aX.clone ? aX.clone() : aX : fX && aX.scale ? aX.scale(1 - RX.totalWeight) : fX ? aX * (1 - RX.totalWeight) : aX.clone ? aX.clone() : aX;
                  else if (fX) {
                    CX = RX.totalWeight;
                    const AX = fX.weight / CX;
                    oX = 1 !== AX ? fX.currentValue.scale ? fX.currentValue.scale(AX) : fX.currentValue * AX : (RX.animations.length > 1 || RX.additiveAnimations.length > 0) && fX.currentValue.clone ? fX.currentValue.clone() : fX.currentValue, nX && (oX.addToRef ? oX.addToRef(aX, oX) : oX += aX), XX = 1
                  }
                  for (let fX = XX; fX < RX.animations.length; fX++) {
                    const XX = RX.animations[fX],
                      aX = XX.weight / CX;
                    aX && (XX.currentValue.scaleAndAddToRef ? XX.currentValue.scaleAndAddToRef(aX, oX) : oX += XX.currentValue * aX)
                  }
                  for (let fX = 0; fX < RX.additiveAnimations.length; fX++) {
                    const XX = RX.additiveAnimations[fX],
                      CX = XX.weight;
                    CX && (XX.currentValue.scaleAndAddToRef ? XX.currentValue.scaleAndAddToRef(CX, oX) : oX += XX.currentValue * CX)
                  }
                }
                CX[XX] = oX
              }
              CX._lateAnimationHolders = {}
            }
            XX._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, XX.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((XX, RX) => XX.playOrder - RX.playOrder))
      }, XX.prototype.beginWeightedAnimation = function(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 ? arguments[7] : void 0,
          iX = arguments.length > 8 ? arguments[8] : void 0,
          LX = arguments.length > 9 ? arguments[9] : void 0,
          cX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const dX = this.beginAnimation(XX, RX, CX, aX, nX, AX, oX, !1, iX, LX, cX);
        return dX.weight = fX, dX
      }, XX.prototype.beginAnimation = function(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          iX = arguments.length > 8 ? arguments[8] : void 0,
          LX = arguments.length > 9 ? arguments[9] : void 0,
          cX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (aX < 0) {
          const XX = RX;
          RX = CX, CX = XX, aX = -aX
        }
        RX > CX && (aX = -aX), oX && this.stopAnimation(XX, void 0, iX), AX || (AX = new BX(this, XX, RX, CX, fX, aX, nX, void 0, LX, cX));
        const dX = !iX || iX(XX);
        if (XX.animations && dX && AX.appendAnimations(XX, XX.animations), XX.getAnimatables) {
          const cX = XX.getAnimatables();
          for (let XX = 0; XX < cX.length; XX++) this.beginAnimation(cX[XX], RX, CX, fX, aX, nX, AX, oX, iX, LX)
        }
        return AX.reset(), AX
      }, XX.prototype.beginHierarchyAnimation = function(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 ? arguments[7] : void 0,
          iX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          LX = arguments.length > 9 ? arguments[9] : void 0,
          cX = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const dX = XX.getDescendants(RX),
          hX = [];
        hX.push(this.beginAnimation(XX, CX, fX, aX, nX, AX, oX, iX, LX, void 0, cX));
        for (const PX of dX) hX.push(this.beginAnimation(PX, CX, fX, aX, nX, AX, oX, iX, LX, void 0, cX));
        return hX
      }, XX.prototype.beginDirectAnimation = function(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (nX < 0) {
          const XX = CX;
          CX = fX, fX = XX, nX = -nX
        }
        CX > fX && (nX = -nX);
        return new BX(this, XX, CX, fX, aX, nX, arguments.length > 6 ? arguments[6] : void 0, RX, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, XX.prototype.beginDirectHierarchyAnimation = function(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        let LX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const cX = XX.getDescendants(RX),
          dX = [];
        dX.push(this.beginDirectAnimation(XX, CX, fX, aX, nX, AX, oX, iX, LX));
        for (const hX of cX) dX.push(this.beginDirectAnimation(hX, CX, fX, aX, nX, AX, oX, iX, LX));
        return dX
      }, XX.prototype.getAnimatableByTarget = function(XX) {
        for (let RX = 0; RX < this._activeAnimatables.length; RX++)
          if (this._activeAnimatables[RX].target === XX) return this._activeAnimatables[RX];
        return null
      }, XX.prototype.getAllAnimatablesByTarget = function(XX) {
        const RX = [];
        for (let CX = 0; CX < this._activeAnimatables.length; CX++) this._activeAnimatables[CX].target === XX && RX.push(this._activeAnimatables[CX]);
        return RX
      }, XX.prototype.stopAnimation = function(XX, RX, CX) {
        const fX = this.getAllAnimatablesByTarget(XX);
        for (const aX of fX) aX.stop(RX, CX)
      }, XX.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let XX = 0; XX < this._activeAnimatables.length; XX++) this._activeAnimatables[XX].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const XX of this.animationGroups) XX.stop()
      })
    }
    BX.ProcessPausedAnimatables = !1;
    var FX, xX = CX(38561),
      yX = CX(42184),
      kX = CX(41861);
    class mX extends yX.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(XX) {
        (XX.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.YV(XX), this._markAsDirtyAndDecompose())
      }
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(XX, RX.Bx(), !1), this.name = XX, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = RX, this._localMatrix = fX?.clone() ?? nX.b.Identity(), this._restMatrix = aX ?? this._localMatrix.clone(), this._bindMatrix = AX ?? this._localMatrix.clone(), this._index = oX, this._absoluteMatrix = new nX.b, this._absoluteBindMatrix = new nX.b, this._absoluteInverseBindMatrix = new nX.b, this._finalMatrix = new nX.b, RX.bones.push(this), this.setParent(CX, !1), this._updateAbsoluteBindMatrices()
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
      set parent(XX) {
        this.setParent(XX)
      }
      setParent(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== XX) {
          if (this.parent) {
            const XX = this.parent.children.indexOf(this); - 1 !== XX && this.parent.children.splice(XX, 1)
          }
          this._parentNode = XX, this.parent && this.parent.children.push(this), RX && this._updateAbsoluteBindMatrices(), this.XCX()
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
      setRestMatrix(XX) {
        this._restMatrix.YV(XX)
      }
      setRestPose(XX) {
        this.setRestMatrix(XX)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(XX) {
        this.I9(XX)
      }
      setBindPose(XX) {
        this.setBindMatrix(XX)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const XX = nX.m.tG[0],
            RX = nX.m.Quaternion[0],
            CX = nX.m.tG[1];
          this.getRestMatrix().decompose(XX, RX, CX), this._linkedTransformNode.position.YV(CX), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? nX.f.Identity(), this._linkedTransformNode.rotationQuaternion.YV(RX), this._linkedTransformNode.qd.YV(XX)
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
      linkTransformNode(XX) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = XX, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.NRX
      }
      set position(XX) {
        this._decompose(), this.NRX.YV(XX), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(XX) {
        this.setRotation(XX)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(XX) {
        this.setRotationQuaternion(XX)
      }
      get qd() {
        return this.getScale()
      }
      set qd(XX) {
        this.setScale(XX)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = nX.r.Zero(), this._localRotation = nX.f.Zero(), this.NRX = nX.r.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.NRX))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, nX.b.ComposeToRef(this._localScaling, this._localRotation, this.NRX, this._localMatrix)) : this._needToCompose = !1)
      }
      I9(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.YV(XX), RX && this._updateAbsoluteBindMatrices(), CX ? this._matrix = XX : this.XCX()
      }
      _updateAbsoluteBindMatrices(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (XX || (XX = this._bindMatrix), this.parent ? XX.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.YV(XX), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), RX)
          for (let CX = 0; CX < this.children.length; CX++) this.children[CX]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      XCX() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.XCX(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.XCX(), this._needToDecompose = !0
      }
      _updatePosition(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aX = this.getLocalMatrix();
        if (0 == RX) fX ? (aX.addAtIndex(12, XX.x), aX.addAtIndex(13, XX.y), aX.addAtIndex(14, XX.z)) : aX.setTranslationFromFloats(XX.x, XX.y, XX.z);
        else {
          const RX = mX._TmpMats[0],
            AX = mX._TmpVecs[0];
          this.parent ? (RX.YV(this.parent.getAbsoluteMatrix()), CX && RX.multiplyToRef(CX.getWorldMatrix(), RX)) : nX.b.IdentityToRef(RX), fX && RX.setTranslationFromFloats(0, 0, 0), RX.invert(), nX.r.TransformCoordinatesToRef(XX, RX, AX), fX ? (aX.addAtIndex(12, AX.x), aX.addAtIndex(13, AX.y), aX.addAtIndex(14, AX.z)) : aX.setTranslationFromFloats(AX.x, AX.y, AX.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(XX, RX, CX, !0)
      }
      setPosition(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(XX, RX, CX, !1)
      }
      setAbsolutePosition(XX, RX) {
        this.setPosition(XX, 1, RX)
      }
      scale(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aX = this.getLocalMatrix(),
          AX = mX._TmpMats[0];
        nX.b.ScalingToRef(XX, RX, CX, AX), AX.multiplyToRef(aX, aX), AX.invert();
        for (const nX of this.children) {
          const fX = nX.getLocalMatrix();
          fX.multiplyToRef(AX, fX), fX.multiplyAtIndex(12, XX), fX.multiplyAtIndex(13, RX), fX.multiplyAtIndex(14, CX), nX._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), fX)
          for (const nX of this.children) nX.scale(XX, RX, CX, fX)
      }
      setScale(XX) {
        this._decompose(), this._localScaling.YV(XX), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(XX) {
        this._decompose(), XX.YV(this._localScaling)
      }
      setYawPitchRoll(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === fX) {
          const AX = mX._TmpQuat;
          return nX.f.RotationYawPitchRollToRef(XX, RX, CX, AX), void this.setRotationQuaternion(AX, fX, aX)
        }
        const AX = mX._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(AX, aX)) return;
        const oX = mX._TmpMats[1];
        nX.b.RotationYawPitchRollToRef(XX, RX, CX, oX), AX.multiplyToRef(oX, oX), this._rotateWithMatrix(oX, fX, aX)
      }
      rotate(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        const aX = mX._TmpMats[0];
        aX.setTranslationFromFloats(0, 0, 0), nX.b.RotationAxisToRef(XX, RX, aX), this._rotateWithMatrix(aX, CX, fX)
      }
      setAxisAngle(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === CX) {
          const aX = mX._TmpQuat;
          return nX.f.RotationAxisToRef(XX, RX, aX), void this.setRotationQuaternion(aX, CX, fX)
        }
        const aX = mX._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(aX, fX)) return;
        const AX = mX._TmpMats[1];
        nX.b.RotationAxisToRef(XX, RX, AX), aX.multiplyToRef(AX, AX), this._rotateWithMatrix(AX, CX, fX)
      }
      setRotation(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(XX.y, XX.x, XX.z, RX, CX)
      }
      setRotationQuaternion(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === RX) return this._decompose(), this._localRotation.YV(XX), void this._markAsDirtyAndCompose();
        const fX = mX._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fX, CX)) return;
        const aX = mX._TmpMats[1];
        nX.b.FromQuaternionToRef(XX, aX), fX.multiplyToRef(aX, aX), this._rotateWithMatrix(aX, RX, CX)
      }
      setRotationMatrix(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === RX) {
          const fX = mX._TmpQuat;
          return nX.f.FromRotationMatrixToRef(XX, fX), void this.setRotationQuaternion(fX, RX, CX)
        }
        const fX = mX._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fX, CX)) return;
        const aX = mX._TmpMats[1];
        aX.YV(XX), fX.multiplyToRef(XX, aX), this._rotateWithMatrix(aX, RX, CX)
      }
      _rotateWithMatrix(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = this.getLocalMatrix(),
          aX = fX.m[12],
          nX = fX.m[13],
          AX = fX.m[14],
          oX = this.getParent(),
          iX = mX._TmpMats[3],
          LX = mX._TmpMats[4];
        oX && 1 == RX ? (CX ? (iX.YV(CX.getWorldMatrix()), oX.getAbsoluteMatrix().multiplyToRef(iX, iX)) : iX.YV(oX.getAbsoluteMatrix()), LX.YV(iX), LX.invert(), fX.multiplyToRef(iX, fX), fX.multiplyToRef(XX, fX), fX.multiplyToRef(LX, fX)) : 1 == RX && CX ? (iX.YV(CX.getWorldMatrix()), LX.YV(iX), LX.invert(), fX.multiplyToRef(iX, fX), fX.multiplyToRef(XX, fX), fX.multiplyToRef(LX, fX)) : fX.multiplyToRef(XX, fX), fX.setTranslationFromFloats(aX, nX, AX), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(XX, RX) {
        const CX = mX._TmpMats[2];
        return XX.YV(this.getAbsoluteMatrix()), RX ? (XX.multiplyToRef(RX.getWorldMatrix(), XX), nX.b.ScalingToRef(RX.qd.x, RX.qd.y, RX.qd.z, CX)) : nX.b.IdentityToRef(CX), XX.invert(), !isNaN(XX.m[0]) && (CX.multiplyAtIndex(0, this._scalingDeterminant), XX.multiplyToRef(CX, XX), !0)
      }
      iW() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.r.Zero();
        return this.getPositionToRef(XX, RX, CX), CX
      }
      getPositionToRef() {
        let XX = arguments.length > 1 ? arguments[1] : void 0,
          RX = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const XX = this.getLocalMatrix();
          RX.x = XX.m[12], RX.y = XX.m[13], RX.z = XX.m[14]
        } else {
          const CX = mX._TmpMats[0].YV(this.getAbsoluteMatrix());
          XX && CX.multiplyToRef(XX.getWorldMatrix(), CX), RX.x = CX.m[12], RX.y = CX.m[13], RX.z = CX.m[14]
        }
      }
      getAbsolutePosition() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const RX = nX.r.Zero();
        return this.getPositionToRef(1, XX, RX), RX
      }
      getAbsolutePositionToRef(XX, RX) {
        this.getPositionToRef(1, XX, RX)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.YV(this._localMatrix);
          const XX = this._skeleton.getPoseMatrix();
          XX && this._absoluteMatrix.multiplyToRef(XX, this._absoluteMatrix)
        }
        const XX = this.children,
          RX = XX.length;
        for (let CX = 0; CX < RX; CX++) XX[CX].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      sH(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.r.Zero();
        return this.getDirectionToRef(XX, RX, CX), CX
      }
      getDirectionToRef(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = mX._TmpMats[0].YV(this.getAbsoluteMatrix());
        RX && fX.multiplyToRef(RX.getWorldMatrix(), fX), nX.r.TransformNormalToRef(XX, fX, CX), CX.normalize()
      }
      getRotation() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.r.Zero();
        return this.getRotationToRef(XX, RX, CX), CX
      }
      getRotationToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = mX._TmpQuat;
        this.getRotationQuaternionToRef(XX, RX, fX), fX.toEulerAnglesToRef(CX)
      }
      getRotationQuaternion() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.f.Identity();
        return this.getRotationQuaternionToRef(XX, RX, CX), CX
      }
      getRotationQuaternionToRef() {
        let XX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RX = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), RX.YV(this._localRotation);
        else {
          const CX = mX._TmpMats[0],
            fX = this.getAbsoluteMatrix();
          XX ? fX.multiplyToRef(XX.getWorldMatrix(), CX) : CX.YV(fX), CX.multiplyAtIndex(0, this._scalingDeterminant), CX.multiplyAtIndex(1, this._scalingDeterminant), CX.multiplyAtIndex(2, this._scalingDeterminant), CX.decompose(void 0, RX, void 0)
        }
      }
      getRotationMatrix() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 ? arguments[1] : void 0;
        const CX = nX.b.Identity();
        return this.getRotationMatrixToRef(XX, RX, CX), CX
      }
      getRotationMatrixToRef() {
        let XX = arguments.length > 1 ? arguments[1] : void 0,
          RX = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(RX);
        else {
          const CX = mX._TmpMats[0],
            fX = this.getAbsoluteMatrix();
          XX ? fX.multiplyToRef(XX.getWorldMatrix(), CX) : CX.YV(fX), CX.multiplyAtIndex(0, this._scalingDeterminant), CX.multiplyAtIndex(1, this._scalingDeterminant), CX.multiplyAtIndex(2, this._scalingDeterminant), CX.getRotationMatrixToRef(RX)
        }
      }
      getAbsolutePositionFromLocal(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.r.Zero();
        return this.getAbsolutePositionFromLocalToRef(XX, RX, CX), CX
      }
      getAbsolutePositionFromLocalToRef(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = mX._TmpMats[0].YV(this.getAbsoluteMatrix());
        RX && fX.multiplyToRef(RX.getWorldMatrix(), fX), nX.r.TransformCoordinatesToRef(XX, fX, CX)
      }
      getLocalPositionFromAbsolute(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const CX = nX.r.Zero();
        return this.getLocalPositionFromAbsoluteToRef(XX, RX, CX), CX
      }
      getLocalPositionFromAbsoluteToRef(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const fX = mX._TmpMats[0].YV(this.getAbsoluteMatrix());
        RX && fX.multiplyToRef(RX.getWorldMatrix(), fX), fX.invert(), nX.r.TransformCoordinatesToRef(XX, fX, CX)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const XX = this._skeleton.bones.indexOf(this);
        if (-1 !== XX && this._skeleton.bones.splice(XX, 1), this._parentNode && this._parentNode.children) {
          const XX = this._parentNode.children,
            RX = XX.indexOf(this); - 1 !== RX && XX.splice(RX, 1)
        }
        super.dispose()
      }
    }
    mX._TmpVecs = (0, xX.d)(2, nX.r.Zero), mX._TmpQuat = nX.f.Identity(), mX._TmpMats = (0, xX.d)(5, nX.b.Identity), (FX = mX.prototype).copyAnimationRange ?? (FX.copyAnimationRange = (0, kX.g)("Bone", "copyAnimationRange"));
    var vX = CX(42062);
    let KX = !1;
    var qX = CX(41939),
      lX = CX(42292),
      YX = CX(42302),
      DX = CX(42297),
      IX = CX(42092);

    function wX(XX, RX) {
      const CX = (0, PX.RandomRange)(0, 1);
      cX.d.LerpToRef(RX.color1, RX.color2, CX, XX.color)
    }

    function HX(XX, RX) {
      RX.colorDead.subtractToRef(XX.color, RX._colorDiff), RX._colorDiff.scaleToRef(1 / XX.lifeTime, XX.colorStep)
    }

    function sX(XX, RX) {
      XX._properties.currentColorGradient = RX._colorGradients[0], XX._properties.currentColorGradient.getColorToRef(XX.color), XX._properties.currentColor1.YV(XX.color), RX._colorGradients.length > 1 ? RX._colorGradients[1].getColorToRef(XX._properties.currentColor2) : XX._properties.currentColor2.YV(XX.color)
    }

    function OX(XX, RX) {
      const CX = RX._colorGradients;
      fX.j.GetCurrentGradient(RX._ratio, CX, ((RX, CX, fX) => {
        RX !== XX._properties.currentColorGradient && (XX._properties.currentColor1.YV(XX._properties.currentColor2), CX.getColorToRef(XX._properties.currentColor2), XX._properties.currentColorGradient = RX), cX.d.LerpToRef(XX._properties.currentColor1, XX._properties.currentColor2, fX, XX.color), XX.color.a < 0 && (XX.color.a = 0)
      }))
    }

    function gX(XX, RX) {
      XX.colorStep.scaleToRef(RX._scaledUpdateSpeed, RX._scaledColorStep), XX.color.addInPlace(RX._scaledColorStep), XX.color.a < 0 && (XX.color.a = 0)
    }

    function EX(XX, RX) {
      fX.j.GetCurrentGradient(RX._ratio, RX._angularSpeedGradients, ((RX, CX, fX) => {
        RX !== XX._properties.currentAngularSpeedGradient && (XX._properties.currentAngularSpeed1 = XX._properties.currentAngularSpeed2, XX._properties.currentAngularSpeed2 = CX.getFactor(), XX._properties.currentAngularSpeedGradient = RX), XX.angularSpeed = (0, PX.Lerp)(XX._properties.currentAngularSpeed1, XX._properties.currentAngularSpeed2, fX)
      }))
    }

    function tX(XX, RX) {
      XX.angle += XX.angularSpeed * RX._scaledUpdateSpeed
    }

    function rX(XX, RX) {
      RX.particleEmitterType.startDirectionFunction(RX._emitterWorldMatrix, XX.direction, XX, RX.isLocal, RX._emitterInverseWorldMatrix)
    }

    function XR(XX, RX) {
      RX.startDirectionFunction(RX._emitterWorldMatrix, XX.direction, XX, RX.isLocal)
    }

    function RR(XX, RX) {
      XX._properties.currentVelocityGradient = RX._velocityGradients[0], XX._properties.currentVelocity1 = XX._properties.currentVelocityGradient.getFactor(), RX._velocityGradients.length > 1 ? XX._properties.currentVelocity2 = RX._velocityGradients[1].getFactor() : XX._properties.currentVelocity2 = XX._properties.currentVelocity1
    }

    function CR(XX, RX) {
      XX._properties.currentLimitVelocityGradient = RX._limitVelocityGradients[0], XX._properties.currentLimitVelocity1 = XX._properties.currentLimitVelocityGradient.getFactor(), RX._limitVelocityGradients.length > 1 ? XX._properties.currentLimitVelocity2 = RX._limitVelocityGradients[1].getFactor() : XX._properties.currentLimitVelocity2 = XX._properties.currentLimitVelocity1
    }

    function fR(XX, RX) {
      fX.j.GetCurrentGradient(RX._ratio, RX._velocityGradients, ((RX, CX, fX) => {
        RX !== XX._properties.currentVelocityGradient && (XX._properties.currentVelocity1 = XX._properties.currentVelocity2, XX._properties.currentVelocity2 = CX.getFactor(), XX._properties.currentVelocityGradient = RX), XX._properties.directionScale *= (0, PX.Lerp)(XX._properties.currentVelocity1, XX._properties.currentVelocity2, fX)
      }))
    }

    function aR(XX, RX) {
      fX.j.GetCurrentGradient(RX._ratio, RX._limitVelocityGradients, ((CX, fX, aX) => {
        CX !== XX._properties.currentLimitVelocityGradient && (XX._properties.currentLimitVelocity1 = XX._properties.currentLimitVelocity2, XX._properties.currentLimitVelocity2 = fX.getFactor(), XX._properties.currentLimitVelocityGradient = CX);
        const nX = (0, PX.Lerp)(XX._properties.currentLimitVelocity1, XX._properties.currentLimitVelocity2, aX);
        XX.direction.length() > nX && XX.direction.scaleInPlace(RX.limitVelocityDamping)
      }))
    }

    function nR(XX) {
      XX.direction.scaleToRef(XX._properties.directionScale, XX._properties.scaledDirection)
    }

    function AR(XX, RX) {
      RX.particleEmitterType.startPositionFunction(RX._emitterWorldMatrix, XX.position, XX, RX.isLocal)
    }

    function oR(XX, RX) {
      RX.startPositionFunction(RX._emitterWorldMatrix, XX.position, XX, RX.isLocal)
    }

    function iR(XX, RX) {
      XX._properties.localPosition ? XX._properties.localPosition.YV(XX.position) : XX._properties.localPosition = XX.position.clone(), nX.r.TransformCoordinatesToRef(XX._properties.localPosition, RX._emitterWorldMatrix, XX.position)
    }

    function LR(XX, RX) {
      RX.isLocal && XX._properties.localPosition ? (XX._properties.localPosition.addInPlace(XX._properties.scaledDirection), nX.r.TransformCoordinatesToRef(XX._properties.localPosition, RX._emitterWorldMatrix, XX.position)) : XX.position.addInPlace(XX._properties.scaledDirection)
    }

    function cR(XX, RX) {
      XX._properties.currentDragGradient = RX._dragGradients[0], XX._properties.currentDrag1 = XX._properties.currentDragGradient.getFactor(), RX._dragGradients.length > 1 ? XX._properties.currentDrag2 = RX._dragGradients[1].getFactor() : XX._properties.currentDrag2 = XX._properties.currentDrag1
    }

    function dR(XX, RX) {
      fX.j.GetCurrentGradient(RX._ratio, RX._dragGradients, ((RX, CX, fX) => {
        RX !== XX._properties.currentDragGradient && (XX._properties.currentDrag1 = XX._properties.currentDrag2, XX._properties.currentDrag2 = CX.getFactor(), XX._properties.currentDragGradient = RX);
        const aX = (0, PX.Lerp)(XX._properties.currentDrag1, XX._properties.currentDrag2, fX);
        XX._properties.scaledDirection.scaleInPlace(1 - aX)
      }))
    }

    function hR(XX, RX) {
      XX._properties.randomNoiseCoordinates1 && XX._properties.randomNoiseCoordinates2 ? (XX._properties.randomNoiseCoordinates1.LXX(Math.random(), Math.random(), Math.random()), XX._properties.randomNoiseCoordinates2.LXX(Math.random(), Math.random(), Math.random())) : (XX._properties.randomNoiseCoordinates1 = new nX.r(Math.random(), Math.random(), Math.random()), XX._properties.randomNoiseCoordinates2 = new nX.r(Math.random(), Math.random(), Math.random()))
    }

    function PR(XX, RX) {
      const CX = RX._noiseTextureData,
        fX = RX._noiseTextureSize;
      if (CX && fX && XX._properties.randomNoiseCoordinates1 && XX._properties.randomNoiseCoordinates2) {
        const aX = RX._fetchR(XX._properties.randomNoiseCoordinates1.x, XX._properties.randomNoiseCoordinates1.y, fX.width, fX.height, CX),
          AX = RX._fetchR(XX._properties.randomNoiseCoordinates1.z, XX._properties.randomNoiseCoordinates2.x, fX.width, fX.height, CX),
          oX = RX._fetchR(XX._properties.randomNoiseCoordinates2.y, XX._properties.randomNoiseCoordinates2.z, fX.width, fX.height, CX),
          iX = nX.m.tG[0],
          LX = nX.m.tG[1];
        iX.LXX((2 * aX - 1) * RX.noiseStrength.x, (2 * AX - 1) * RX.noiseStrength.y, (2 * oX - 1) * RX.noiseStrength.z), iX.scaleToRef(RX._tempScaledUpdateSpeed, LX), XX.direction.addInPlace(LX)
      }
    }

    function GR(XX, RX) {
      RX.gravity.scaleToRef(RX._tempScaledUpdateSpeed, RX._scaledGravity), XX.direction.addInPlace(RX._scaledGravity)
    }

    function NR(XX, RX) {
      XX.size = (0, PX.RandomRange)(RX.minSize, RX.maxSize), XX.scale.LXX((0, PX.RandomRange)(RX.minScaleX, RX.maxScaleX), (0, PX.RandomRange)(RX.minScaleY, RX.maxScaleY))
    }

    function eR(XX, RX) {
      XX._properties.currentSizeGradient = RX._sizeGradients[0], XX._properties.currentSize1 = XX._properties.currentSizeGradient.getFactor(), XX.size = XX._properties.currentSize1, RX._sizeGradients.length > 1 ? XX._properties.currentSize2 = RX._sizeGradients[1].getFactor() : XX._properties.currentSize2 = XX._properties.currentSize1, XX.scale.LXX((0, PX.RandomRange)(RX.minScaleX, RX.maxScaleX), (0, PX.RandomRange)(RX.minScaleY, RX.maxScaleY))
    }

    function bR(XX, RX) {
      const CX = RX._actualFrame / RX.targetStopDuration;
      fX.j.GetCurrentGradient(CX, RX._startSizeGradients, ((CX, fX, aX) => {
        CX !== RX._currentStartSizeGradient && (RX._currentStartSize1 = RX._currentStartSize2, RX._currentStartSize2 = fX.getFactor(), RX._currentStartSizeGradient = CX);
        const nX = (0, PX.Lerp)(RX._currentStartSize1, RX._currentStartSize2, aX);
        XX.scale.scaleInPlace(nX)
      }))
    }

    function QR(XX, RX) {
      fX.j.GetCurrentGradient(RX._ratio, RX._sizeGradients, ((RX, CX, fX) => {
        RX !== XX._properties.currentSizeGradient && (XX._properties.currentSize1 = XX._properties.currentSize2, XX._properties.currentSize2 = CX.getFactor(), XX._properties.currentSizeGradient = RX), XX.size = (0, PX.Lerp)(XX._properties.currentSize1, XX._properties.currentSize2, fX)
      }))
    }

    function TR(XX, RX) {
      XX.remapData = new nX.t(0, 1, 0, 1)
    }

    function uR(XX, RX) {
      RX._colorRemapGradients && RX._colorRemapGradients.length > 0 && fX.j.GetCurrentGradient(RX._ratio, RX._colorRemapGradients, ((RX, CX, fX) => {
        const aX = (0, PX.Lerp)(RX.factor1, CX.factor1, fX),
          nX = (0, PX.Lerp)(RX.factor2, CX.factor2, fX);
        XX.remapData.x = aX, XX.remapData.y = nX - aX
      })), RX._alphaRemapGradients && RX._alphaRemapGradients.length > 0 && fX.j.GetCurrentGradient(RX._ratio, RX._alphaRemapGradients, ((RX, CX, fX) => {
        const aX = (0, PX.Lerp)(RX.factor1, CX.factor1, fX),
          nX = (0, PX.Lerp)(RX.factor2, CX.factor2, fX);
        XX.remapData.z = aX, XX.remapData.w = nX - aX
      }))
    }

    function jR(XX, RX) {
      const CX = (0, PX.Clamp)(RX._actualFrame / RX.targetStopDuration);
      fX.j.GetCurrentGradient(CX, RX._lifeTimeGradients, ((RX, fX) => {
        const aX = RX,
          nX = fX,
          AX = aX.getFactor(),
          oX = nX.getFactor(),
          iX = (CX - aX.gradient) / (nX.gradient - aX.gradient);
        XX.lifeTime = (0, PX.Lerp)(AX, oX, iX)
      })), RX._emitPower = (0, PX.RandomRange)(RX.minEmitPower, RX.maxEmitPower)
    }

    function SR(XX, RX) {
      XX.lifeTime = (0, PX.RandomRange)(RX.minLifeTime, RX.maxLifeTime), RX._emitPower = (0, PX.RandomRange)(RX.minEmitPower, RX.maxEmitPower)
    }

    function zR(XX, RX) {
      0 === RX._emitPower ? (XX._properties.initialDirection ? XX._properties.initialDirection.YV(XX.direction) : XX._properties.initialDirection = XX.direction.clone(), XX.direction.set(0, 0, 0)) : (XX._properties.initialDirection = null, XX.direction.scaleInPlace(RX._emitPower)), XX.direction.addInPlace(RX._inheritedVelocityOffset)
    }

    function WR(XX, RX) {
      XX.angularSpeed = (0, PX.RandomRange)(RX.minAngularSpeed, RX.maxAngularSpeed), XX.angle = (0, PX.RandomRange)(RX.minInitialRotation, RX.maxInitialRotation)
    }

    function ZR(XX, RX) {
      XX._properties.currentAngularSpeedGradient = RX._angularSpeedGradients[0], XX.angularSpeed = XX._properties.currentAngularSpeedGradient.getFactor(), XX._properties.currentAngularSpeed1 = XX.angularSpeed, RX._angularSpeedGradients.length > 1 ? XX._properties.currentAngularSpeed2 = RX._angularSpeedGradients[1].getFactor() : XX._properties.currentAngularSpeed2 = XX._properties.currentAngularSpeed1, XX.angle = (0, PX.RandomRange)(RX.minInitialRotation, RX.maxInitialRotation)
    }

    function JR(XX, RX) {
      XX._properties.initialStartSpriteCellId = RX.startSpriteCellID, XX._properties.initialEndSpriteCellId = RX.endSpriteCellID, XX._properties.initialSpriteCellLoop = RX.spriteCellLoop
    }

    function pR(XX, RX) {
      XX.previousItem = RX.previousItem, XX.nextItem = RX, RX.previousItem && (RX.previousItem.nextItem = XX), RX.previousItem = XX
    }

    function BR(XX, RX) {
      XX.previousItem = RX, XX.nextItem = RX.nextItem, RX.nextItem && (RX.nextItem.previousItem = XX), RX.nextItem = XX
    }

    function VR(XX) {
      XX.previousItem && (XX.previousItem.nextItem = XX.nextItem), XX.nextItem && (XX.nextItem.previousItem = XX.previousItem)
    }
    var MR = CX(42343);
    class UR extends SX {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(XX) {
        this._startDirectionFunction !== XX && (this._startDirectionFunction = XX, this._directionCreation.process = XX ? XR : rX)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(XX) {
        this._startPositionFunction !== XX && (this._startPositionFunction = XX, this._positionCreation.process = XX ? oR : AR)
      }
      set onDispose(XX) {
        this._onDisposeObserver && this.vx.remove(this._onDisposeObserver), this._onDisposeObserver = this.vx.add(XX)
      }
      get mp() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(XX) {
        this._useRampGradients !== XX && (this._useRampGradients = XX, this._resetEffect(), XX ? (this._rampCreation = {
          process: TR,
          previousItem: null,
          nextItem: null
        }, BR(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: uR,
          previousItem: null,
          nextItem: null
        }, BR(this._remapGradientProcessing, this._gravityProcessing))) : (VR(this._rampCreation), VR(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(XX) {
        this._isLocal !== XX && (this._isLocal = XX, XX ? (this._isLocalCreation = {
          process: iR,
          previousItem: null,
          nextItem: null
        }, BR(this._isLocalCreation, this._positionCreation)) : VR(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(XX) {
        this._animationSheetEnabled !== XX && (this._animationSheetEnabled = XX, XX ? (this._sheetCreation = {
          process: JR,
          previousItem: null,
          nextItem: null
        }, BR(this._sheetCreation, this._colorDeadCreation)) : VR(this._sheetCreation), this._reset())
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[XX]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[XX] ?? this._customWrappers[0]
      }
      setCustomEffect(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[RX] = new lX.c(this._engine), this._customWrappers[RX].effect = XX, this._customWrappers[RX].drawContext && (this._customWrappers[RX].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new aX.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(XX) {
        if (this.noiseTexture !== XX) {
          if (this._noiseTexture = XX, !XX) return VR(this._noiseCreation), void VR(this._noiseProcessing);
          this._noiseCreation = {
            process: hR,
            previousItem: null,
            nextItem: null
          }, BR(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: PR,
            previousItem: null,
            nextItem: null
          }, BR(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          oX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          LX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        KX || (KX = !0, UX(vX.g, mX)), (0, qX.c)(), super(XX), this._emitterInverseWorldMatrix = nX.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new nX.r, this.vx = new aX.d, this.onStoppedObservable = new aX.d, this.onStartedObservable = new aX.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new cX.d(0, 0, 0, 0), this._colorDiff = new cX.d(0, 0, 0, 0), this._scaledGravity = nX.r.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = XX => {}, this.recycleParticle = XX => {
          const RX = this._particles.pop();
          RX !== XX && RX.copyTo(XX), RX.metadata = null, this._stockParticles.push(RX)
        }, this._createParticle = () => {
          let XX;
          return 0 !== this._stockParticles.length ? (XX = this._stockParticles.pop(), XX._reset()) : XX = new WX(this), this._prepareParticle(XX), XX
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = RX, this._epsilon = oX, CX && "Scene" !== CX.getClassName() ? (this._engine = CX, this.defaultProjectionMatrix = nX.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = CX || iX.b.LastCreatedScene, this._engine = this._scene.gG(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.mJ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: SR,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: AR,
          previousItem: null,
          nextItem: null
        }, BR(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: rX,
          previousItem: null,
          nextItem: null
        }, BR(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: zR,
          previousItem: null,
          nextItem: null
        }, BR(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: NR,
          previousItem: null,
          nextItem: null
        }, BR(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: WR,
          previousItem: null,
          nextItem: null
        }, BR(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: wX,
          previousItem: null,
          nextItem: null
        }, BR(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: HX,
          previousItem: null,
          nextItem: null
        }, BR(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, LX || (this._colorProcessing = {
          process: gX,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: tX,
          previousItem: null,
          nextItem: null
        }, BR(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: nR,
          previousItem: null,
          nextItem: null
        }, BR(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: LR,
          previousItem: null,
          nextItem: null
        }, BR(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: GR,
          previousItem: null,
          nextItem: null
        }, BR(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = AX, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new lX.c(this._engine)
        }, this._customWrappers[0].effect = fX, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new dX.e, this.updateFunction = XX => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((XX => {
            this._noiseTextureData = XX
          })));
          const RX = XX === this._particles;
          for (let CX = 0; CX < XX.length; CX++) {
            const fX = XX[CX];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const aX = fX.age;
            if (fX.age += this._tempScaledUpdateSpeed, fX.age > fX.lifeTime) {
              const XX = fX.age - aX,
                RX = fX.lifeTime - aX;
              this._tempScaledUpdateSpeed = RX * this._tempScaledUpdateSpeed / XX, fX.age = fX.lifeTime
            }
            this._ratio = fX.age / fX.lifeTime, fX._properties.directionScale = this._tempScaledUpdateSpeed;
            let nX = this._updateQueueStart;
            for (; nX;) nX.process(fX, this), nX = nX.nextItem;
            if (this._isAnimationSheetEnabled && !LX && fX.updateCellIndex(), fX._inheritParticleInfoToSubEmitters(), fX.age >= fX.lifeTime) {
              if (this._emitFromParticle(fX), fX._properties.attachedSubEmitters) {
                for (const XX of fX._properties.attachedSubEmitters) XX.particleSystem.disposeOnStop = !0, XX.particleSystem.stop();
                fX._properties.attachedSubEmitters = null
              }
              this.recycleParticle(fX), RX && CX--
            } else;
          }
        }
      }
      serialize(XX) {
        throw new Error("Method not implemented.")
      }
      clone(XX, RX) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = jR : this._lifeTimeCreation.process = SR
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: bR,
          previousItem: null,
          nextItem: null
        }, BR(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (VR(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(XX) {
        this.targetStopDuration !== XX && (this._targetStopDuration = XX, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(XX, RX, CX) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, XX, RX, CX), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(XX) {
        return this._removeFactorGradient(this._lifeTimeGradients, XX), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(XX, RX, CX) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = eR, this._sizeGradientProcessing = {
          process: QR,
          previousItem: null,
          nextItem: null
        }, pR(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, XX, RX, CX), this
      }
      removeSizeGradient(XX) {
        return this._removeFactorGradient(this._sizeGradients, XX), 0 === this._sizeGradients?.length && (VR(this._sizeGradientProcessing), this._sizeCreation.process = NR), this
      }
      addColorRemapGradient(XX, RX, CX) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, XX, RX, CX), this
      }
      removeColorRemapGradient(XX) {
        return this._removeFactorGradient(this._colorRemapGradients, XX), this
      }
      addAlphaRemapGradient(XX, RX, CX) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, XX, RX, CX), this
      }
      removeAlphaRemapGradient(XX) {
        return this._removeFactorGradient(this._alphaRemapGradients, XX), this
      }
      addAngularSpeedGradient(XX, RX, CX) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = ZR, this._angularSpeedGradientProcessing = {
          process: EX,
          previousItem: null,
          nextItem: null
        }, pR(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, XX, RX, CX), this
      }
      removeAngularSpeedGradient(XX) {
        return this._removeFactorGradient(this._angularSpeedGradients, XX), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = WR, VR(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(XX, RX, CX) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: RR,
          previousItem: null,
          nextItem: null
        }, BR(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: fR,
          previousItem: null,
          nextItem: null
        }, pR(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, XX, RX, CX), this
      }
      removeVelocityGradient(XX) {
        return this._removeFactorGradient(this._velocityGradients, XX), 0 === this._velocityGradients?.length && (VR(this._velocityCreation), VR(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(XX, RX, CX) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: CR,
          previousItem: null,
          nextItem: null
        }, BR(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: aR,
          previousItem: null,
          nextItem: null
        }, BR(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, XX, RX, CX), this
      }
      removeLimitVelocityGradient(XX) {
        return this._removeFactorGradient(this._limitVelocityGradients, XX), 0 === this._limitVelocityGradients?.length && (VR(this._limitVelocityCreation), VR(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(XX, RX, CX) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: cR,
          previousItem: null,
          nextItem: null
        }, pR(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: dR,
          previousItem: null,
          nextItem: null
        }, pR(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, XX, RX, CX), this
      }
      removeDragGradient(XX) {
        return this._removeFactorGradient(this._dragGradients, XX), 0 === this._dragGradients?.length && (VR(this._dragCreation), VR(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(XX, RX, CX) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, XX, RX, CX), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(XX) {
        return this._removeFactorGradient(this._startSizeGradients, XX), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const XX = new Uint8Array(4 * this._rawTextureWidth),
          RX = cX.k.Color3[0];
        for (let CX = 0; CX < this._rawTextureWidth; CX++) {
          const aX = CX / this._rawTextureWidth;
          fX.j.GetCurrentGradient(aX, this._rampGradients, ((fX, aX, nX) => {
            cX.b.LerpToRef(fX.color, aX.color, nX, RX), XX[4 * CX] = 255 * RX.r, XX[4 * CX + 1] = 255 * RX.g, XX[4 * CX + 2] = 255 * RX.b, XX[4 * CX + 3] = 255
          }))
        }
        this._rampGradientsTexture = oX.e.CreateRGBATexture(XX, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((XX, RX) => XX.gradient < RX.gradient ? -1 : XX.gradient > RX.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(XX, RX) {
        this._rampGradients || (this._rampGradients = []);
        const CX = new fX.f(XX, RX);
        return this._rampGradients.push(CX), this._syncRampGradientTexture(), this
      }
      removeRampGradient(XX) {
        return this._removeGradientAndTexture(XX, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(XX, RX, CX) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = sX, this._colorProcessing.process = OX);
        const aX = new fX.c(XX, RX, CX);
        return this._colorGradients.push(aX), this._colorGradients.sort(((XX, RX) => XX.gradient < RX.gradient ? -1 : XX.gradient > RX.gradient ? 1 : 0)), this
      }
      removeColorGradient(XX) {
        if (!this._colorGradients) return this;
        let RX = 0;
        for (const CX of this._colorGradients) {
          if (CX.gradient === XX) {
            this._colorGradients.splice(RX, 1);
            break
          }
          RX++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = wX, this._colorProcessing.process = gX), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const XX of this._drawWrappers)
            if (XX)
              for (const RX of XX) RX?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(XX, RX, CX, fX, aX) {
        return aX[4 * (((XX = .5 * Math.abs(XX) + .5) * CX % CX | 0) + ((RX = .5 * Math.abs(RX) + .5) * fX % fX | 0) * CX)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const XX = this._engine,
          RX = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * RX), this._vertexBuffer = new AX.c(XX, this._vertexData, !0, RX);
        let CX = 0;
        const fX = this._vertexBuffer.createVertexBuffer(AX.i.PositionKind, CX, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[AX.i.PositionKind] = fX, CX += 3;
        const aX = this._vertexBuffer.createVertexBuffer(AX.i.ColorKind, CX, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[AX.i.ColorKind] = aX, CX += 4;
        const nX = this._vertexBuffer.createVertexBuffer("angle", CX, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = nX, CX += 1;
        const oX = this._vertexBuffer.createVertexBuffer("size", CX, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = oX, CX += 2, this._isAnimationSheetEnabled) {
          const XX = this._vertexBuffer.createVertexBuffer("cellIndex", CX, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = XX, CX += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const XX = this._vertexBuffer.createVertexBuffer("direction", CX, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = XX, CX += 3
        }
        if (this._useRampGradients) {
          const XX = this._vertexBuffer.createVertexBuffer("remapData", CX, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = XX, CX += 4
        }
        let iX;
        if (this._useInstancing) {
          const RX = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new AX.c(XX, RX, !1, 2), iX = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else iX = this._vertexBuffer.createVertexBuffer("offset", CX, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = iX, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const XX = [],
          RX = [];
        let CX = 0;
        for (let fX = 0; fX < this._capacity; fX++) XX.push(CX), XX.push(CX + 1), XX.push(CX + 2), XX.push(CX), XX.push(CX + 2), XX.push(CX + 3), RX.push(CX, CX + 1, CX + 1, CX + 2, CX + 2, CX + 3, CX + 3, CX, CX, CX + 3), CX += 4;
        this._indexBuffer = this._engine.createIndexBuffer(XX), this._linesIndexBuffer = this._engine.createIndexBuffer(RX)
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
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (XX) return this.startDelay = XX, void setTimeout((() => {
          this.start(0)
        }), XX);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const XX = this.noiseTexture;
          if (XX && XX.onGeneratedObservable) XX.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let RX = 0; RX < this.preWarmCycles; RX++) this.animate(!0), XX.render()
            }))
          }));
          else
            for (let RX = 0; RX < this.preWarmCycles; RX++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(XX))
      }
      _postStop(XX) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(XX, RX, CX, fX) {
        let aX = XX * this._vertexBufferSize;
        const AX = nX.m.tG[0].YV(this._scene?.floatingOriginOffset || nX.r.ZeroReadOnly);
        if (this._vertexData[aX++] = RX.position.x + this.worldOffset.x - AX.x, this._vertexData[aX++] = RX.position.y + this.worldOffset.y - AX.y, this._vertexData[aX++] = RX.position.z + this.worldOffset.z - AX.z, this._vertexData[aX++] = RX.color.r, this._vertexData[aX++] = RX.color.g, this._vertexData[aX++] = RX.color.b, this._vertexData[aX++] = RX.color.a, this._vertexData[aX++] = RX.angle, this._vertexData[aX++] = RX.scale.x * RX.size, this._vertexData[aX++] = RX.scale.y * RX.size, this._isAnimationSheetEnabled && (this._vertexData[aX++] = RX.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[aX++] = RX.direction.x, this._vertexData[aX++] = RX.direction.y, this._vertexData[aX++] = RX.direction.z);
        else if (RX._properties.initialDirection) {
          let XX = RX._properties.initialDirection;
          this.isLocal && (nX.r.TransformNormalToRef(XX, this._emitterWorldMatrix, nX.m.tG[0]), XX = nX.m.tG[0]), 0 === XX.x && 0 === XX.z && (XX.x = .001), this._vertexData[aX++] = XX.x, this._vertexData[aX++] = XX.y, this._vertexData[aX++] = XX.z
        } else {
          let XX = RX.direction;
          this.isLocal && (nX.r.TransformNormalToRef(XX, this._emitterWorldMatrix, nX.m.tG[0]), XX = nX.m.tG[0]), 0 === XX.x && 0 === XX.z && (XX.x = .001), this._vertexData[aX++] = XX.x, this._vertexData[aX++] = XX.y, this._vertexData[aX++] = XX.z
        }
        this._useRampGradients && RX.remapData && (this._vertexData[aX++] = RX.remapData.x, this._vertexData[aX++] = RX.remapData.y, this._vertexData[aX++] = RX.remapData.z, this._vertexData[aX++] = RX.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === CX ? CX = this._epsilon : 1 === CX && (CX = 1 - this._epsilon), 0 === fX ? fX = this._epsilon : 1 === fX && (fX = 1 - this._epsilon)), this._vertexData[aX++] = CX, this._vertexData[aX] = fX)
      }
      _prepareParticle(XX) {}
      _createNewOnes(XX) {
        let RX;
        for (let CX = 0; CX < XX && this._particles.length !== this._capacity; CX++) {
          RX = this._createParticle(), this._particles.push(RX);
          let XX = this._createQueueStart;
          for (; XX;) XX.process(RX, this), XX = XX.nextItem;
          RX._inheritParticleInfoToSubEmitters()
        }
      }
      _update(XX) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const XX = this.emitter;
          this._emitterWorldMatrix = XX.getWorldMatrix()
        } else {
          const XX = this.emitter;
          this._emitterWorldMatrix = nX.b.Translation(XX.x, XX.y, XX.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(XX)
      }
      static _GetAttributeNamesOrOptions() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = [AX.i.PositionKind, AX.i.ColorKind, "angle", "offset", "size"];
        return XX && fX.push("cellIndex"), RX || fX.push("direction"), CX && fX.push("remapData"), fX
      }
      static _GetEffectCreationOptions() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, YX.d)(fX), XX && fX.push("particlesInfos"), RX && fX.push("logarithmicDepthConstant"), CX && (fX.push("vFogInfos"), fX.push("vFogColor")), fX
      }
      fillDefines(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, YX.h)(this, this._scene, XX), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && XX.push("#define FOG")), this._isAnimationSheetEnabled && XX.push("#define ANIMATESHEET"), this.useLogarithmicDepth && XX.push("#define LOGARITHMICDEPTH"), RX === SX.BLENDMODE_MULTIPLY && XX.push("#define BLENDMULTIPLYMODE"), this.isLocal && XX.push("#define LOCAL"), this._useRampGradients && XX.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (XX.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            XX.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            XX.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && XX.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            XX.push("#define BILLBOARDMODE_ALL")
        }
        CX && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), XX.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(XX, RX, CX) {
        RX.push(...UR._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), XX.push(...UR._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), CX.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, IX.g)(XX, this._imageProcessingConfigurationDefines), (0, IX.e)(CX, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(XX) {
        var RX;
        const CX = this._getCustomDrawWrapper(XX);
        if (CX?.effect) return CX;
        const fX = [];
        this.fillDefines(fX, XX);
        const nX = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          AX = MR.d._PrepareStringDefines(nX, fX),
          oX = AX ? MR.d.GetConfiguration(nX) : void 0;
        let iX = this._drawWrappers[nX];
        iX || (iX = this._drawWrappers[nX] = [], 0 === nX || this._renderPassObserver || (this._renderPassObserver = ((RX = this._engine)._onReleaseRenderPassObservable ?? (RX._onReleaseRenderPassObservable = new aX.d)).add((XX => {
          const RX = this._drawWrappers[XX];
          if (RX) {
            for (const XX of RX) XX?.dispose();
            delete this._drawWrappers[XX]
          }
        }))));
        let LX = iX[XX];
        LX || (LX = new lX.c(this._engine), LX.drawContext && (LX.drawContext.useInstancing = this._useInstancing), iX[XX] = LX);
        const cX = fX.join("\n");
        if (LX.defines !== cX) {
          const XX = [],
            RX = [],
            CX = [];
          this.fillUniformsAttributesAndSamplerNames(RX, XX, CX), AX && (RX.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== oX?.defines.PREPASS_LOCAL_POSITION_INDEX && RX.push("inverseEmitterWM", "geometryWorldOffset")), LX.setEffect(this._engine.createEffect("particles", {
            attributes: XX,
            uniformsNames: RX,
            samplers: CX,
            defines: cX,
            shaderLanguage: this._shaderLanguage,
            multiTarget: AX,
            indexParameters: AX ? {
              buffersCount: oX?._mrtCount ?? 0
            } : void 0
          }, this._engine), cX)
        }
        return LX
      }
      _bindGeometryRendering(XX) {
        const RX = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          CX = MR.d.GetConfiguration(RX);
        if (!CX?._defines) return;
        XX.setFloat("objectId", 0), XX.setInt("meshBlendTag", 0);
        const fX = this._scene?.activeCamera;
        if (XX.setFloat2("cameraInfo", fX?.minZ ?? 0, fX?.maxZ ?? 1), this.isLocal && void 0 !== CX.defines.PREPASS_LOCAL_POSITION_INDEX) {
          XX.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const RX = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || nX.r.ZeroReadOnly, nX.m.tG[0]);
          XX.setVector3("geometryWorldOffset", RX)
        }
      }
      animate() {
        let XX, RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!RX && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (RX ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) XX = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const RX = this._calculateEmitRate();
            XX = RX * this._scaledUpdateSpeed | 0, this._newPartsExcess += RX * this._scaledUpdateSpeed - XX
          }
          if (this._newPartsExcess > 1 && (XX += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? XX = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(XX), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !RX) {
            let XX = 0;
            for (let RX = 0; RX < this._particles.length; RX++) {
              const CX = this._particles[RX];
              this._appendParticleVertices(XX, CX), XX += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const XX = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  RX = this._particles.length;
                RX < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, RX * XX, this._fixedCapacityHighWaterMark * XX), this._fixedCapacityHighWaterMark = RX, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const XX = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * XX), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let XX = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const RX = this._actualFrame / this.targetStopDuration;
          fX.j.GetCurrentGradient(RX, this._emitRateGradients, ((RX, CX, fX) => {
            RX !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = CX.getFactor(), this._currentEmitRateGradient = RX), XX = (0, PX.Lerp)(this._currentEmitRate1, this._currentEmitRate2, fX)
          }))
        }
        return XX
      }
      _appendParticleVertices(XX, RX) {
        this._appendParticleVertex(XX++, RX, 0, 0), this._useInstancing || (this._appendParticleVertex(XX++, RX, 1, 0), this._appendParticleVertex(XX++, RX, 1, 1), this._appendParticleVertex(XX, RX, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !UR.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([CX.e(665).then((() => CX(64816))), CX.e(659).then((() => CX(64820)))])) : await Promise.all([CX.e(648).then((() => CX(64822))), Promise.all([CX.e(641), CX.e(674)]).then((() => CX(64827)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== SX.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(SX.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(SX.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(XX) {
        const RX = this._getWrapper(XX),
          CX = RX.effect,
          fX = this._engine;
        fX.enableEffect(RX);
        const aX = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        CX.setTexture("diffuseSampler", this.particleTexture), CX.setMatrix("view", aX);
        const AX = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (CX.setMatrix("projection", AX), this._isAnimationSheetEnabled && this.particleTexture) {
          const XX = this.particleTexture.getBaseSize();
          CX.setFloat3("particlesInfos", this.spriteCellWidth / XX.width, this.spriteCellHeight / XX.height, this.spriteCellWidth / XX.width)
        }
        if (CX.setVector2("translationPivot", this.translationPivot), CX.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const XX = this._scene.activeCamera;
          CX.setVector3("eyePosition", XX.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), CX.setTexture("rampSampler", this._rampGradientsTexture));
        const oX = CX.defines;
        this._scene && ((0, YX.e)(CX, this, this._scene), this.applyFog && (0, DX.j)(this._scene, void 0, CX)), oX.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (aX.invertToRef(nX.m.Matrix[0]), CX.setMatrix("invView", nX.m.Matrix[0])), CX._multiTarget && this._bindGeometryRendering(CX), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? fX.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, CX) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, CX)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? fX.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, CX) : fX.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, CX), this.useLogarithmicDepth && this._scene && (0, DX.r)(oX, CX, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(CX), this._setEngineBasedOnBlendMode(XX), CX._multiTarget && MR.d._BindZeroAlphaDiscard(fX, CX);
        let iX = !1;
        try {
          MR.d._BindAttachmentsForEffect(fX, CX) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(CX), this._useInstancing ? this._scene?.forceWireframe ? fX.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : fX.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? fX.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : fX.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), iX = !0)
        } finally {
          MR.d._RestoreAttachments(fX)
        }
        return iX ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const XX = this._engine;
        let RX;
        return XX.setState && (XX.setState(!1), this.forceDepthWrite && XX.setDepthWrite(!0)), RX = this.blendMode === SX.BLENDMODE_MULTIPLYADD ? this._render(SX.BLENDMODE_MULTIPLY) + this._render(SX.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), RX
      }
      _onDispose() {}
      dispose() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), XX && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), XX && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(RX, CX), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const XX = this._scene.mJ.indexOf(this);
          XX > -1 && this._scene.mJ.splice(XX, 1), this._scene._activeParticleSystems.dispose()
        }
        this.vx.notifyObservers(this), this.vx.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    UR.ForceGLSL = !1;
    var FR, xR = CX(38593);
    ! function(XX) {
      XX[XX.ATTACHED = 0] = "ATTACHED", XX[XX.END = 1] = "END"
    }(FR || (FR = {}));
    class yR {
      constructor(XX) {
        if (this.particleSystem = XX, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !XX.emitter || !XX.emitter.dispose) {
          const RX = (0, xR.e)("BABYLON.AbstractMesh");
          XX.emitter = new RX("SubemitterSystemEmitter", XX.Bx()), XX._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let XX = this.particleSystem.emitter;
        if (XX) {
          if (XX instanceof nX.r) XX = XX.clone();
          else if (-1 !== XX.getClassName().indexOf("Mesh")) {
            XX = new((0, xR.e)("BABYLON.Mesh"))("", XX.Bx()), XX.isVisible = !1
          }
        } else XX = new nX.r;
        const RX = new yR(this.particleSystem.clone(this.particleSystem.name, XX));
        return RX.particleSystem.name += "Clone", RX.type = this.type, RX.inheritDirection = this.inheritDirection, RX.inheritedVelocityAmount = this.inheritedVelocityAmount, RX.particleSystem._disposeEmitterOnDispose = !0, RX.particleSystem.disposeOnStop = !0, RX
      }
      serialize() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = {};
        return RX.type = this.type, RX.inheritDirection = this.inheritDirection, RX.inheritedVelocityAmount = this.inheritedVelocityAmount, RX.particleSystem = this.particleSystem.serialize(XX), RX
      }
      static _ParseParticleSystem(XX, RX, CX) {
        throw (0, kX.j)("ParseParticle")
      }
      static Parse(XX, RX, CX) {
        const fX = XX.particleSystem,
          aX = new yR(yR._ParseParticleSystem(fX, RX, CX, !0));
        return aX.type = XX.type, aX.inheritDirection = XX.inheritDirection, aX.inheritedVelocityAmount = XX.inheritedVelocityAmount, aX.particleSystem._isSubEmitter = !0, aX
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var kR = CX(41880),
      mR = CX(41994);
    const vR = () => {};
    class KR {
      constructor() {
        this.particlePositionGenerator = vR, this.particleDestinationGenerator = vR, this.particleDirectionGenerator = vR
      }
      startDirectionFunction(XX, RX, CX, fX) {
        const aX = nX.m.tG[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== vR) this.particleDirectionGenerator(-1, CX, aX);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== vR) {
          this.particleDestinationGenerator(-1, CX, aX);
          const XX = nX.m.tG[1];
          aX.subtractToRef(CX.position, XX), XX.scaleToRef(1 / CX.lifeTime, aX)
        } else aX.set(0, 0, 0);
        fX ? RX.YV(aX) : nX.r.TransformNormalToRef(aX, XX, RX)
      }
      startPositionFunction(XX, RX, CX, fX) {
        const aX = nX.m.tG[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== vR ? this.particlePositionGenerator(-1, CX, aX) : aX.set(0, 0, 0), fX ? RX.YV(aX) : nX.r.TransformCoordinatesToRef(aX, XX, RX)
      }
      clone() {
        const XX = new KR;
        return hX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {}
      buildUniformLayout(XX) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.particlePositionGenerator = this.particlePositionGenerator, XX.particleDestinationGenerator = this.particleDestinationGenerator, XX
      }
      parse(XX) {
        XX.particlePositionGenerator && (this.particlePositionGenerator = XX.particlePositionGenerator), XX.particleDestinationGenerator && (this.particleDestinationGenerator = XX.particleDestinationGenerator)
      }
    }
    const qR = nX.r.Zero(),
      lR = nX.r.Zero(),
      YR = nX.r.Zero();
    class DR {
      constructor() {
        this.strength = 0, this.position = nX.r.Zero()
      }
      _processParticle(XX, RX) {
        this.position.subtractToRef(XX.position, qR);
        const CX = qR.lengthSquared() + 1;
        qR.normalize().scaleToRef(this.strength / CX, lR), lR.scaleToRef(RX._tempScaledUpdateSpeed, YR), XX.direction.addInPlace(YR)
      }
      serialize() {
        return {
          position: this.position.CaX(),
          strength: this.strength
        }
      }
    }
    const IR = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class wR extends UR {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = XX => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const RX = Math.floor(Math.random() * this._subEmitters.length);
          for (const CX of this._subEmitters[RX])
            if (1 === CX.type) {
              const RX = CX.clone();
              XX._inheritParticleInfoToSubEmitter(RX), RX.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(RX.particleSystem), RX.particleSystem.start()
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
      set flowMap(XX) {
        this._flowMap !== XX && (this._flowMap = XX, this._flowMapUpdate && (VR(this._flowMapUpdate), this._flowMapUpdate = null), XX && (this._flowMapUpdate = {
          process: XX => {
            const RX = this.Bx()?.getTransformMatrix();
            this._flowMap._processParticle(XX, this.flowMapStrength * this._tempScaledUpdateSpeed, RX)
          },
          previousItem: null,
          nextItem: null
        }, BR(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(XX) {
        super.addAttractor(XX), 1 === this._attractors.length && (this._attractorUpdate = {
          process: XX => {
            for (const RX of this._attractors) RX._processParticle(XX, this)
          },
          previousItem: null,
          nextItem: null
        }, BR(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(XX) {
        super.removeAttractor(XX), 0 === this._attractors.length && this._attractorUpdate && VR(this._attractorUpdate)
      }
      start() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(XX)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const XX of this.subEmitters) XX instanceof wR ? this._subEmitters.push([new yR(XX)]) : XX instanceof yR ? this._subEmitters.push([XX]) : XX instanceof Array && this._subEmitters.push(XX)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const XX of this.activeSubSystems) XX.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const XX = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== XX && this._rootParticleSystem.activeSubSystems.splice(XX, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(XX) {
        XX && this._stopSubEmitters()
      }
      _prepareParticle(XX) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const RX = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          XX._properties.attachedSubEmitters = [];
          for (const CX of RX)
            if (0 === CX.type) {
              const RX = CX.clone();
              XX._properties.attachedSubEmitters.push(RX), RX.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), XX && this.particles)
          for (const CX of this.particles)
            if (CX._properties.attachedSubEmitters)
              for (let XX = CX._properties.attachedSubEmitters.length - 1; XX >= 0; XX -= 1) CX._properties.attachedSubEmitters[XX].dispose();
        if (RX && this.activeSubSystems)
          for (let CX = this.activeSubSystems.length - 1; CX >= 0; CX -= 1) this.activeSubSystems[CX].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let XX = 0; XX < this._subEmitters.length; XX++)
            for (const RX of this._subEmitters[XX]) RX.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(XX, RX, CX, fX) {
        let aX;
        aX = CX instanceof kR.e ? null : CX;
        const AX = (0, xR.e)("BABYLON.Texture");
        if (AX && aX)
          if (XX.texture) RX.particleTexture = AX.Parse(XX.texture, aX, fX);
          else if (XX.textureName) {
          const CX = XX.textureSettings;
          if (RX.particleTexture = new AX(fX + XX.textureName, aX, !1, void 0 === XX.invertY || XX.invertY, CX ? CX.samplingMode : void 0), RX.particleTexture.name = XX.textureName, CX) {
            const XX = RX.particleTexture;
            for (const RX of IR) void 0 !== CX[RX] && (XX[RX] = CX[RX])
          }
        }
        if (XX.emitterId || 0 === XX.emitterId || void 0 !== XX.emitter ? (XX.emitterId || 0 === XX.emitterId) && aX ? (RX.emitter = aX.getLastMeshById(XX.emitterId), RX.emitter || (RX.emitter = nX.r.Zero())) : RX.emitter = nX.r.FromArray(XX.emitter) : RX.emitter = nX.r.Zero(), RX.isLocal = !!XX.isLocal, void 0 !== XX.renderingGroupId && (RX.renderingGroupId = XX.renderingGroupId), void 0 !== XX.isBillboardBased && (RX.isBillboardBased = XX.isBillboardBased), void 0 !== XX.billboardMode && (RX.billboardMode = XX.billboardMode), void 0 !== XX.useLogarithmicDepth && (RX.useLogarithmicDepth = XX.useLogarithmicDepth), XX.animations) {
          for (let CX = 0; CX < XX.animations.length; CX++) {
            const fX = XX.animations[CX],
              aX = (0, xR.e)("BABYLON.Animation");
            aX && RX.animations.push(aX.Parse(fX))
          }
          RX.beginAnimationOnStart = XX.beginAnimationOnStart, RX.beginAnimationFrom = XX.beginAnimationFrom, RX.beginAnimationTo = XX.beginAnimationTo, RX.beginAnimationLoop = XX.beginAnimationLoop
        }
        if (XX.autoAnimate && aX && aX.beginAnimation(RX, XX.autoAnimateFrom, XX.autoAnimateTo, XX.autoAnimateLoop, XX.autoAnimateSpeed || 1), RX.startDelay = 0 | XX.startDelay, RX.minAngularSpeed = XX.minAngularSpeed, RX.maxAngularSpeed = XX.maxAngularSpeed, RX.minSize = XX.minSize, RX.maxSize = XX.maxSize, XX.minScaleX && (RX.minScaleX = XX.minScaleX, RX.maxScaleX = XX.maxScaleX, RX.minScaleY = XX.minScaleY, RX.maxScaleY = XX.maxScaleY), void 0 !== XX.preWarmCycles && (RX.preWarmCycles = XX.preWarmCycles, RX.preWarmStepOffset = XX.preWarmStepOffset), void 0 !== XX.minInitialRotation && (RX.minInitialRotation = XX.minInitialRotation, RX.maxInitialRotation = XX.maxInitialRotation), RX.minLifeTime = XX.minLifeTime, RX.maxLifeTime = XX.maxLifeTime, RX.minEmitPower = XX.minEmitPower, RX.maxEmitPower = XX.maxEmitPower, RX.emitRate = XX.emitRate, RX.gravity = nX.r.FromArray(XX.gravity), XX.noiseStrength && (RX.noiseStrength = nX.r.FromArray(XX.noiseStrength)), RX.color1 = cX.d.FromArray(XX.color1), RX.color2 = cX.d.FromArray(XX.color2), RX.colorDead = cX.d.FromArray(XX.colorDead), RX.updateSpeed = XX.updateSpeed, RX.targetStopDuration = XX.targetStopDuration, RX.blendMode = XX.blendMode, XX.colorGradients)
          for (const nX of XX.colorGradients) RX.addColorGradient(nX.gradient, cX.d.FromArray(nX.color1), nX.color2 ? cX.d.FromArray(nX.color2) : void 0);
        if (XX.rampGradients) {
          for (const CX of XX.rampGradients) RX.addRampGradient(CX.gradient, cX.b.FromArray(CX.color));
          RX.useRampGradients = XX.useRampGradients
        }
        if (XX.colorRemapGradients)
          for (const nX of XX.colorRemapGradients) RX.addColorRemapGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.alphaRemapGradients)
          for (const nX of XX.alphaRemapGradients) RX.addAlphaRemapGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.sizeGradients)
          for (const nX of XX.sizeGradients) RX.addSizeGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.angularSpeedGradients)
          for (const nX of XX.angularSpeedGradients) RX.addAngularSpeedGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.velocityGradients)
          for (const nX of XX.velocityGradients) RX.addVelocityGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.dragGradients)
          for (const nX of XX.dragGradients) RX.addDragGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.emitRateGradients)
          for (const nX of XX.emitRateGradients) RX.addEmitRateGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.startSizeGradients)
          for (const nX of XX.startSizeGradients) RX.addStartSizeGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.lifeTimeGradients)
          for (const nX of XX.lifeTimeGradients) RX.addLifeTimeGradient(nX.gradient, void 0 !== nX.factor1 ? nX.factor1 : nX.factor, nX.factor2);
        if (XX.limitVelocityGradients) {
          for (const CX of XX.limitVelocityGradients) RX.addLimitVelocityGradient(CX.gradient, void 0 !== CX.factor1 ? CX.factor1 : CX.factor, CX.factor2);
          RX.limitVelocityDamping = XX.limitVelocityDamping
        }
        if (XX.noiseTexture && aX) {
          const CX = (0, xR.e)("BABYLON.ProceduralTexture");
          RX.noiseTexture = CX.Parse(XX.noiseTexture, aX, fX)
        }
        let oX;
        if (XX.particleEmitterType) {
          switch (XX.particleEmitterType.type) {
            case "SphereParticleEmitter":
              oX = new eX;
              break;
            case "SphereDirectedParticleEmitter":
              oX = new bX;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              oX = new TX;
              break;
            case "ConeDirectedParticleEmitter":
              oX = new uX;
              break;
            case "CylinderParticleEmitter":
              oX = new QX.h;
              break;
            case "CylinderDirectedParticleEmitter":
              oX = new QX.d;
              break;
            case "HemisphericParticleEmitter":
              oX = new NX;
              break;
            case "PointParticleEmitter":
              oX = new GX;
              break;
            case "MeshParticleEmitter":
              oX = new jX;
              break;
            case "CustomParticleEmitter":
              oX = new KR;
              break;
            default:
              oX = new dX.e
          }
          oX.parse(XX.particleEmitterType, aX)
        } else oX = new dX.e, oX.parse(XX, aX);
        RX.particleEmitterType = oX, RX.startSpriteCellID = XX.startSpriteCellID, RX.endSpriteCellID = XX.endSpriteCellID, RX.spriteCellLoop = XX.spriteCellLoop ?? !0, RX.spriteCellWidth = XX.spriteCellWidth, RX.spriteCellHeight = XX.spriteCellHeight, RX.spriteCellChangeSpeed = XX.spriteCellChangeSpeed, RX.spriteRandomStartCell = XX.spriteRandomStartCell, RX.disposeOnStop = XX.disposeOnStop ?? !1, RX.manualEmitCount = XX.manualEmitCount ?? -1
      }
      static Parse(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aX = arguments.length > 4 ? arguments[4] : void 0;
        const AX = XX.name;
        let oX, iX, LX = null,
          dX = null;
        if (RX instanceof kR.e ? oX = RX : (iX = RX, oX = iX.gG()), XX.customShader && (0, kX.b)(oX.createEffectForParticles)) {
          dX = XX.customShader;
          const RX = dX.shaderOptions.defines.length > 0 ? dX.shaderOptions.defines.join("\n") : "";
          LX = oX.createEffectForParticles(dX.shaderPath.fragmentElement, dX.shaderOptions.uniforms, dX.shaderOptions.samplers, RX)
        }
        const hX = new wR(AX, aX || XX.dh, RX, LX, XX.isAnimationSheetEnabled);
        if (hX.customShader = dX, hX._rootUrl = CX, XX.id && (hX.id = XX.id), XX.subEmitters) {
          hX.subEmitters = [];
          for (const fX of XX.subEmitters) {
            const XX = [];
            for (const aX of fX) XX.push(yR.Parse(aX, RX, CX));
            hX.subEmitters.push(XX)
          }
        }
        if (XX.attractors)
          for (const cX of XX.attractors) {
            const XX = new DR;
            XX.position = nX.r.FromArray(cX.position), XX.strength = cX.strength, hX.addAttractor(XX)
          }
        return wR._Parse(XX, hX, RX, CX), XX.textureMask && (hX.textureMask = cX.d.FromArray(XX.textureMask)), XX.worldOffset && (hX.worldOffset = nX.r.FromArray(XX.worldOffset)), XX.preventAutoStart && (hX.preventAutoStart = XX.preventAutoStart), XX.metadata && (hX.metadata = XX.metadata), fX || hX.preventAutoStart || hX.start(), hX
      }
      serialize() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = {};
        if (wR._Serialize(RX, this, XX), RX.textureMask = this.textureMask.CaX(), RX.customShader = this.customShader, RX.preventAutoStart = this.preventAutoStart, RX.worldOffset = this.worldOffset.CaX(), this.metadata && (RX.metadata = this.metadata), this.subEmitters) {
          RX.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const CX of this._subEmitters) {
            const fX = [];
            for (const RX of CX) RX.particleSystem.doNotSerialize || fX.push(RX.serialize(XX));
            RX.subEmitters.push(fX)
          }
        }
        if (this._attractors && this._attractors.length) {
          RX.attractors = [];
          for (const XX of this._attractors) RX.attractors.push(XX.serialize())
        }
        return RX
      }
      static _Serialize(XX, RX, CX) {
        if (XX.name = RX.name, XX.id = RX.id, XX.dh = RX.getCapacity(), XX.disposeOnStop = RX.disposeOnStop, XX.manualEmitCount = RX.manualEmitCount, RX.emitter.position) {
          const CX = RX.emitter;
          XX.emitterId = CX.id
        } else {
          const CX = RX.emitter;
          XX.emitter = CX.CaX()
        }
        if (RX.particleEmitterType && (XX.particleEmitterType = RX.particleEmitterType.serialize()), RX.particleTexture)
          if (CX) XX.texture = RX.particleTexture.serialize();
          else {
            const CX = RX.particleTexture;
            XX.textureName = RX.particleTexture.name, XX.invertY = !!CX._invertY;
            const fX = {};
            for (const XX of IR) fX[XX] = CX[XX];
            fX.samplingMode = CX.samplingMode, XX.textureSettings = fX
          } XX.isLocal = RX.isLocal, mR.d.AppendSerializedAnimations(RX, XX), XX.beginAnimationOnStart = RX.beginAnimationOnStart, XX.beginAnimationFrom = RX.beginAnimationFrom, XX.beginAnimationTo = RX.beginAnimationTo, XX.beginAnimationLoop = RX.beginAnimationLoop, XX.startDelay = RX.startDelay, XX.renderingGroupId = RX.renderingGroupId, XX.isBillboardBased = RX.isBillboardBased, XX.billboardMode = RX.billboardMode, XX.minAngularSpeed = RX.minAngularSpeed, XX.maxAngularSpeed = RX.maxAngularSpeed, XX.minSize = RX.minSize, XX.maxSize = RX.maxSize, XX.minScaleX = RX.minScaleX, XX.maxScaleX = RX.maxScaleX, XX.minScaleY = RX.minScaleY, XX.maxScaleY = RX.maxScaleY, XX.minEmitPower = RX.minEmitPower, XX.maxEmitPower = RX.maxEmitPower, XX.minLifeTime = RX.minLifeTime, XX.maxLifeTime = RX.maxLifeTime, XX.emitRate = RX.emitRate, XX.gravity = RX.gravity.CaX(), XX.noiseStrength = RX.noiseStrength.CaX(), XX.color1 = RX.color1.CaX(), XX.color2 = RX.color2.CaX(), XX.colorDead = RX.colorDead.CaX(), XX.updateSpeed = RX.updateSpeed, XX.targetStopDuration = RX.targetStopDuration, XX.blendMode = RX.blendMode, XX.preWarmCycles = RX.preWarmCycles, XX.preWarmStepOffset = RX.preWarmStepOffset, XX.minInitialRotation = RX.minInitialRotation, XX.maxInitialRotation = RX.maxInitialRotation, XX.startSpriteCellID = RX.startSpriteCellID, XX.spriteCellLoop = RX.spriteCellLoop, XX.endSpriteCellID = RX.endSpriteCellID, XX.spriteCellChangeSpeed = RX.spriteCellChangeSpeed, XX.spriteCellWidth = RX.spriteCellWidth, XX.spriteCellHeight = RX.spriteCellHeight, XX.spriteRandomStartCell = RX.spriteRandomStartCell, XX.isAnimationSheetEnabled = RX.isAnimationSheetEnabled, XX.useLogarithmicDepth = RX.useLogarithmicDepth;
        const fX = RX.getColorGradients();
        if (fX) {
          XX.colorGradients = [];
          for (const RX of fX) {
            const CX = {
              gradient: RX.gradient,
              color1: RX.color1.CaX()
            };
            RX.color2 ? CX.color2 = RX.color2.CaX() : CX.color2 = RX.color1.CaX(), XX.colorGradients.push(CX)
          }
        }
        const aX = RX.getRampGradients();
        if (aX) {
          XX.rampGradients = [];
          for (const RX of aX) {
            const CX = {
              gradient: RX.gradient,
              color: RX.color.CaX()
            };
            XX.rampGradients.push(CX)
          }
          XX.useRampGradients = RX.useRampGradients
        }
        const nX = RX.getColorRemapGradients();
        if (nX) {
          XX.colorRemapGradients = [];
          for (const RX of nX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.colorRemapGradients.push(CX)
          }
        }
        const AX = RX.getAlphaRemapGradients();
        if (AX) {
          XX.alphaRemapGradients = [];
          for (const RX of AX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.alphaRemapGradients.push(CX)
          }
        }
        const oX = RX.getSizeGradients();
        if (oX) {
          XX.sizeGradients = [];
          for (const RX of oX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.sizeGradients.push(CX)
          }
        }
        const iX = RX.getAngularSpeedGradients();
        if (iX) {
          XX.angularSpeedGradients = [];
          for (const RX of iX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.angularSpeedGradients.push(CX)
          }
        }
        const LX = RX.getVelocityGradients();
        if (LX) {
          XX.velocityGradients = [];
          for (const RX of LX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.velocityGradients.push(CX)
          }
        }
        const cX = RX.getDragGradients();
        if (cX) {
          XX.dragGradients = [];
          for (const RX of cX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.dragGradients.push(CX)
          }
        }
        const dX = RX.getEmitRateGradients();
        if (dX) {
          XX.emitRateGradients = [];
          for (const RX of dX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.emitRateGradients.push(CX)
          }
        }
        const hX = RX.getStartSizeGradients();
        if (hX) {
          XX.startSizeGradients = [];
          for (const RX of hX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.startSizeGradients.push(CX)
          }
        }
        const PX = RX.getLifeTimeGradients();
        if (PX) {
          XX.lifeTimeGradients = [];
          for (const RX of PX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.lifeTimeGradients.push(CX)
          }
        }
        const GX = RX.getLimitVelocityGradients();
        if (GX) {
          XX.limitVelocityGradients = [];
          for (const RX of GX) {
            const CX = {
              gradient: RX.gradient,
              factor1: RX.factor1
            };
            void 0 !== RX.factor2 ? CX.factor2 = RX.factor2 : CX.factor2 = RX.factor1, XX.limitVelocityGradients.push(CX)
          }
          XX.limitVelocityDamping = RX.limitVelocityDamping
        }
        RX.noiseTexture && (XX.noiseTexture = RX.noiseTexture.serialize())
      }
      clone(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = {
          ...this._customWrappers
        };
        let aX = null;
        const nX = this._engine;
        if ((0, kX.b)(nX.createEffectForParticles) && null != this.customShader) {
          aX = this.customShader;
          const XX = aX.shaderOptions.defines.length > 0 ? aX.shaderOptions.defines.join("\n") : "",
            RX = nX.createEffectForParticles(aX.shaderPath.fragmentElement, aX.shaderOptions.uniforms, aX.shaderOptions.samplers, XX);
          fX[0] ? fX[0].effect = RX : this.setCustomEffect(RX, 0)
        }
        const AX = this.serialize(CX),
          oX = !1 === CX && this.particleTexture ? this.particleTexture.clone() : null;
        oX && (AX.textureName = void 0);
        const iX = wR.Parse(AX, this._scene || this._engine, this._rootUrl);
        return iX.name = XX, iX.customShader = aX, iX._customWrappers = fX, oX && (iX.particleTexture = oX), void 0 === RX && (RX = this.emitter), this.noiseTexture && (iX.noiseTexture = this.noiseTexture.clone()), iX.emitter = RX, this.preventAutoStart || iX.start(), iX
      }
    }
    wR.BILLBOARDMODE_Y = 2, wR.BILLBOARDMODE_ALL = 7, wR.BILLBOARDMODE_STRETCHED = 8, wR.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let HR = !1;
    HR || (HR = !0, yR._ParseParticleSystem = wR.Parse)
  },
  54028: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      SkyMaterial: () => TX,
      _MaxColorValueForRenderTarget: () => QX
    });
    var fX = CX(41969),
      aX = CX(41975),
      nX = CX(41994),
      AX = CX(38542),
      oX = CX(42256),
      iX = CX(42316),
      LX = CX(53972),
      cX = CX(43178),
      dX = CX(42057),
      hX = CX(38593),
      PX = CX(42341),
      GX = CX(42322),
      NX = CX(42302),
      eX = CX(42297);
    class bX extends oX.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function QX(XX) {
      switch (XX) {
        case LX.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case LX.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let TX = (() => {
      var XX;
      let RX, oX, LX, hX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX = iX.d,
        UX = [],
        FX = [],
        xX = [],
        yX = [],
        kX = [],
        mX = [],
        vX = [],
        KX = [],
        qX = [],
        lX = [],
        YX = [],
        DX = [],
        IX = [],
        wX = [],
        HX = [],
        sX = [],
        OX = [],
        gX = [],
        EX = [],
        tX = [],
        rX = [],
        XR = [],
        RR = [],
        CR = [],
        fR = [],
        aR = [],
        nR = [],
        AR = [],
        oR = [],
        iR = [];
      return XX = class extends MX {
        constructor(XX, RX) {
          super(XX, RX, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, fX.k)(this, UX, 1), this.turbidity = ((0, fX.k)(this, FX), (0, fX.k)(this, xX, 10)), this.rayleigh = ((0, fX.k)(this, yX), (0, fX.k)(this, kX, 2)), this.mieCoefficient = ((0, fX.k)(this, mX), (0, fX.k)(this, vX, .005)), this.mieDirectionalG = ((0, fX.k)(this, KX), (0, fX.k)(this, qX, .8)), this.distance = ((0, fX.k)(this, lX), (0, fX.k)(this, YX, 500)), this.inclination = ((0, fX.k)(this, DX), (0, fX.k)(this, IX, .49)), this.azimuth = ((0, fX.k)(this, wX), (0, fX.k)(this, HX, .25)), this.sunPosition = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, new AX.tG(0, 100, 0))), this.useSunPosition = ((0, fX.k)(this, gX), (0, fX.k)(this, EX, !1)), this.cameraOffset = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, AX.tG.Zero())), this.up = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, AX.tG.Up())), this.dithering = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, !1)), this.rawHdrOutput = ((0, fX.k)(this, aR), (0, fX.k)(this, nR, !1)), this.cloudiness = ((0, fX.k)(this, AR), (0, fX.k)(this, oR, 0)), this._cameraPosition = ((0, fX.k)(this, iR), AX.tG.Zero()), this._skyOrientation = new AX.Quaternion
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
        isReadyForSubMesh(RX, CX) {
          const fX = CX._drawWrapper;
          if (this.isFrozen && fX.effect && fX._wasPreviouslyReady) return !0;
          CX.materialDefines || (CX.materialDefines = new bX);
          const aX = CX.materialDefines,
            nX = this.Bx();
          if (this._isReadyForSubMesh(CX)) return !0;
          if ((0, eX.cb)(RX, nX, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, aX, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, eX.T)(RX, aX, !0, !1), aX.IMAGEPROCESSINGPOSTPROCESS !== nX.imageProcessingConfiguration.applyByPostProcess && aX.markAsMiscDirty(), aX.DITHER !== this.dithering && aX.markAsMiscDirty(), aX.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && aX.markAsMiscDirty(), aX.isDirty) {
            aX.markAsProcessed(), nX.resetCachedMaterial();
            const RX = new GX.c;
            aX.FOG && RX.addFallback(1, "FOG"), aX.IMAGEPROCESSINGPOSTPROCESS = nX.imageProcessingConfiguration.applyByPostProcess, aX.DITHER = this.dithering, aX.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const fX = [cX.d.PositionKind];
            aX.VERTEXCOLOR && fX.push(cX.d.ColorKind);
            const AX = "sky",
              oX = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, NX.d)(oX);
            const iX = aX.toString();
            CX.setEffect(nX.gG().createEffect(AX, {
              attributes: fX,
              uniformsNames: oX,
              uniformBuffersNames: [],
              samplers: [],
              defines: iX,
              fallbacks: RX,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: XX._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, nX.gG()), aX, this._materialContext)
          }
          return !(!CX.effect || !CX.effect.isReady()) && (aX._renderId = nX.getRenderId(), fX._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(XX, RX, CX) {
          const fX = this.Bx(),
            aX = CX.materialDefines;
          if (!aX) return;
          const nX = CX.effect;
          if (!nX) return;
          this._activeEffect = nX, this.bindOnlyWorldMatrix(XX), this._activeEffect.setMatrix("viewProjection", fX.getTransformMatrix()), this._mustRebind(fX, nX, CX) && ((0, NX.e)(nX, this, fX), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, eX.r)(aX, nX, fX)), fX.fogEnabled && RX.applyFog && fX.fogMode !== dX.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", fX.getViewMatrix()), (0, eX.j)(fX, RX, this._activeEffect, this.rawHdrOutput);
          const oX = fX.activeCamera;
          if (oX) {
            const XX = oX.getWorldMatrix();
            this._cameraPosition.x = XX.m[12], this._cameraPosition.y = XX.m[13], this._cameraPosition.z = XX.m[14], this._activeEffect.setVector3("cameraPosition", AX.TmpVectors.tG[0].YV(this._cameraPosition).QaX(fX.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const XX = fX.gG()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", QX(XX?.texture?.type))
          }
          if (!this.useSunPosition) {
            const XX = Math.PI * (this.inclination - .5),
              RX = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(RX) * Math.cos(XX), this.sunPosition.y = this.distance * Math.sin(-XX), this.sunPosition.z = this.distance * Math.sin(RX) * Math.cos(XX), AX.Quaternion.FromUnitVectorsToRef(AX.tG.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(RX, this._activeEffect, CX)
        }
        getAnimatables() {
          return []
        }
        dispose(XX) {
          super.dispose(XX)
        }
        clone(RX) {
          return nX.d.Clone((() => new XX(RX, this.Bx())), this)
        }
        serialize() {
          const XX = super.serialize();
          return XX.customType = "BABYLON.SkyMaterial", XX
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(RX, CX, fX) {
          return nX.d.Parse((() => new XX(RX.name, CX)), RX, CX, fX)
        }
      }, (() => {
        const CX = "function" === typeof Symbol && Symbol.metadata ? Object.create(MX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, aX.H)()], oX = [(0, aX.H)()], LX = [(0, aX.H)()], hX = [(0, aX.H)()], TX = [(0, aX.H)()], uX = [(0, aX.H)()], jX = [(0, aX.H)()], SX = [(0, aX.H)()], zX = [(0, aX.G)()], WX = [(0, aX.H)()], ZX = [(0, aX.G)()], JX = [(0, aX.G)()], pX = [(0, aX.H)()], BX = [(0, aX.H)()], VX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: XX => "luminance" in XX,
            get: XX => XX.luminance,
            set: (XX, RX) => {
              XX.luminance = RX
            }
          },
          metadata: CX
        }, UX, FX), (0, fX.j)(null, null, oX, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: XX => "turbidity" in XX,
            get: XX => XX.turbidity,
            set: (XX, RX) => {
              XX.turbidity = RX
            }
          },
          metadata: CX
        }, xX, yX), (0, fX.j)(null, null, LX, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: XX => "rayleigh" in XX,
            get: XX => XX.rayleigh,
            set: (XX, RX) => {
              XX.rayleigh = RX
            }
          },
          metadata: CX
        }, kX, mX), (0, fX.j)(null, null, hX, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: XX => "mieCoefficient" in XX,
            get: XX => XX.mieCoefficient,
            set: (XX, RX) => {
              XX.mieCoefficient = RX
            }
          },
          metadata: CX
        }, vX, KX), (0, fX.j)(null, null, TX, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: XX => "mieDirectionalG" in XX,
            get: XX => XX.mieDirectionalG,
            set: (XX, RX) => {
              XX.mieDirectionalG = RX
            }
          },
          metadata: CX
        }, qX, lX), (0, fX.j)(null, null, uX, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: XX => "distance" in XX,
            get: XX => XX.distance,
            set: (XX, RX) => {
              XX.distance = RX
            }
          },
          metadata: CX
        }, YX, DX), (0, fX.j)(null, null, jX, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: XX => "inclination" in XX,
            get: XX => XX.inclination,
            set: (XX, RX) => {
              XX.inclination = RX
            }
          },
          metadata: CX
        }, IX, wX), (0, fX.j)(null, null, SX, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: XX => "azimuth" in XX,
            get: XX => XX.azimuth,
            set: (XX, RX) => {
              XX.azimuth = RX
            }
          },
          metadata: CX
        }, HX, sX), (0, fX.j)(null, null, zX, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: XX => "sunPosition" in XX,
            get: XX => XX.sunPosition,
            set: (XX, RX) => {
              XX.sunPosition = RX
            }
          },
          metadata: CX
        }, OX, gX), (0, fX.j)(null, null, WX, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: XX => "useSunPosition" in XX,
            get: XX => XX.useSunPosition,
            set: (XX, RX) => {
              XX.useSunPosition = RX
            }
          },
          metadata: CX
        }, EX, tX), (0, fX.j)(null, null, ZX, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: XX => "cameraOffset" in XX,
            get: XX => XX.cameraOffset,
            set: (XX, RX) => {
              XX.cameraOffset = RX
            }
          },
          metadata: CX
        }, rX, XR), (0, fX.j)(null, null, JX, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: XX => "up" in XX,
            get: XX => XX.up,
            set: (XX, RX) => {
              XX.up = RX
            }
          },
          metadata: CX
        }, RR, CR), (0, fX.j)(null, null, pX, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: XX => "dithering" in XX,
            get: XX => XX.dithering,
            set: (XX, RX) => {
              XX.dithering = RX
            }
          },
          metadata: CX
        }, fR, aR), (0, fX.j)(null, null, BX, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: XX => "rawHdrOutput" in XX,
            get: XX => XX.rawHdrOutput,
            set: (XX, RX) => {
              XX.rawHdrOutput = RX
            }
          },
          metadata: CX
        }, nR, AR), (0, fX.j)(null, null, VX, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: XX => "cloudiness" in XX,
            get: XX => XX.cloudiness,
            set: (XX, RX) => {
              XX.cloudiness = RX
            }
          },
          metadata: CX
        }, oR, iR), CX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: CX
        })
      })(), XX._ShaderLoader = new PX.b((() => [CX.e(649).then((() => CX(64831))), CX.e(642).then((() => CX(64840)))]), (() => [CX.e(666).then((() => CX(64843))), CX.e(660).then((() => CX(64848)))])), XX
    })();
    (0, hX.f)("BABYLON.SkyMaterial", TX)
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);