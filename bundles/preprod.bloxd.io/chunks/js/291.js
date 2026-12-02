export const id = 291;
export const ids = [291];
export const modules = {
  55401: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(43448),
      pV = PV(55405);
    class fV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = PV, this.wgV = [], this._maxBlockCapacity = XV || 64, this._selectionContent = new tV.c(1024), this._creationFunc = VV
      }
      update(VV, XV, PV) {
        pV.b._CreateBlocks(VV, XV, PV, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      YfV(VV) {
        for (let XV = 0; XV < this.blocks.length; XV++) {
          this.blocks[XV].addEntry(VV)
        }
      }
      iN(VV) {
        for (let XV = 0; XV < this.blocks.length; XV++) {
          this.blocks[XV].removeEntry(VV)
        }
      }
      select(VV, XV) {
        this._selectionContent.reset();
        for (let PV = 0; PV < this.blocks.length; PV++) {
          this.blocks[PV].select(VV, this._selectionContent, XV)
        }
        return XV ? this._selectionContent.concat(this.wgV) : this._selectionContent.concatWithNoDuplicate(this.wgV), this._selectionContent
      }
      intersects(VV, XV, PV) {
        this._selectionContent.reset();
        for (let tV = 0; tV < this.blocks.length; tV++) {
          this.blocks[tV].intersects(VV, XV, this._selectionContent, PV)
        }
        return PV ? this._selectionContent.concat(this.wgV) : this._selectionContent.concatWithNoDuplicate(this.wgV), this._selectionContent
      }
      intersectsRay(VV) {
        this._selectionContent.reset();
        for (let XV = 0; XV < this.blocks.length; XV++) {
          this.blocks[XV].intersectsRay(VV, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.wgV), this._selectionContent
      }
    }
    fV.CreationFuncForMeshes = (VV, XV) => {
      const PV = VV.oR();
      !VV.isBlocked && PV.boundingBox.intersectsMinMax(XV.jgV, XV.ggV) && XV.entries.push(VV)
    }, fV.CreationFuncForSubMeshes = (VV, XV) => {
      VV.oR().boundingBox.intersectsMinMax(XV.jgV, XV.ggV) && XV.entries.push(VV)
    }
  },
  55405: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(39969),
      pV = PV(43639);
    class fV {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.entries = [], this.ngV = new Array, this._capacity = PV, this._depth = tV, this._maxDepth = pV, this._creationFunc = fV, this._minPoint = VV, this._maxPoint = XV, this.ngV.push(VV.clone()), this.ngV.push(XV.clone()), this.ngV.push(VV.clone()), this.ngV[2].x = XV.x, this.ngV.push(VV.clone()), this.ngV[3].y = XV.y, this.ngV.push(VV.clone()), this.ngV[4].z = XV.z, this.ngV.push(XV.clone()), this.ngV[5].z = VV.z, this.ngV.push(XV.clone()), this.ngV[6].x = VV.x, this.ngV.push(XV.clone()), this.ngV[7].y = VV.y
      }
      get yc() {
        return this._capacity
      }
      get jgV() {
        return this._minPoint
      }
      get ggV() {
        return this._maxPoint
      }
      addEntry(VV) {
        if (this.blocks)
          for (let XV = 0; XV < this.blocks.length; XV++) {
            this.blocks[XV].addEntry(VV)
          } else this._creationFunc(VV, this), this.entries.length > this.yc && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(VV) {
        if (this.blocks) {
          for (let XV = 0; XV < this.blocks.length; XV++) {
            this.blocks[XV].removeEntry(VV)
          }
          return
        }
        const XV = this.entries.indexOf(VV);
        XV > -1 && this.entries.splice(XV, 1)
      }
      addEntries(VV) {
        for (let XV = 0; XV < VV.length; XV++) {
          const PV = VV[XV];
          this.addEntry(PV)
        }
      }
      select(VV, XV, PV) {
        if (pV.c.IsInFrustum(this.ngV, VV)) {
          if (this.blocks) {
            for (let tV = 0; tV < this.blocks.length; tV++) {
              this.blocks[tV].select(VV, XV, PV)
            }
            return
          }
          PV ? XV.concat(this.entries) : XV.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(VV, XV, PV, tV) {
        if (pV.c.IntersectsSphere(this._minPoint, this._maxPoint, VV, XV)) {
          if (this.blocks) {
            for (let pV = 0; pV < this.blocks.length; pV++) {
              this.blocks[pV].intersects(VV, XV, PV, tV)
            }
            return
          }
          tV ? PV.concat(this.entries) : PV.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(VV, XV) {
        if (VV.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let PV = 0; PV < this.blocks.length; PV++) {
              this.blocks[PV].intersectsRay(VV, XV)
            }
            return
          }
          XV.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        fV._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(VV, XV, PV, pV, IV, SV, gV, jV) {
        gV.blocks = new Array;
        const ZV = new tV.o((XV.x - VV.x) / 2, (XV.y - VV.y) / 2, (XV.z - VV.z) / 2);
        for (let tV = 0; tV < 2; tV++)
          for (let XV = 0; XV < 2; XV++)
            for (let cV = 0; cV < 2; cV++) {
              const bV = VV.add(ZV.multiplyByFloats(tV, XV, cV)),
                kV = VV.add(ZV.multiplyByFloats(tV + 1, XV + 1, cV + 1)),
                LV = new fV(bV, kV, pV, IV + 1, SV, jV);
              LV.addEntries(PV), gV.blocks.push(LV)
            }
      }
    }
  },
  55410: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV
    });
    var tV = PV(43431),
      pV = PV(39969),
      fV = PV(43757),
      IV = PV(55346),
      SV = PV(43501),
      gV = PV(39991),
      jV = PV(55401);
    class ZV {
      constructor(VV) {
        this.name = SV.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new IV.u(pV.o.Zero(), new pV.o(1, 1, 1)), (VV = VV || gV.c.LastCreatedScene) && (this.RT = VV, this.RT.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.RT.getActiveSubMeshCandidates = VV => this.getActiveSubMeshCandidates(VV), this.RT.getCollidingSubMeshCandidates = (VV, XV) => this.getCollidingSubMeshCandidates(VV, XV), this.RT.getIntersectingSubMeshCandidates = (VV, XV) => this.getIntersectingSubMeshCandidates(VV, XV))
      }
      register() {
        this.RT.onMeshRemovedObservable.add((VV => {
          const XV = this.RT.selectionOctree;
          if (void 0 !== XV && null !== XV) {
            const PV = XV.wgV.indexOf(VV); - 1 !== PV && XV.wgV.splice(PV, 1)
          }
        })), this.RT.onMeshImportedObservable.add((VV => {
          const XV = this.RT.selectionOctree;
          void 0 !== XV && null !== XV && XV.YfV(VV)
        }))
      }
      getActiveMeshCandidates() {
        return this.RT.lgV?.select(this.RT.frustumPlanes) || this.RT._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(VV) {
        if (VV._submeshesOctree && VV.useOctreeForRenderingSelection) {
          return VV._submeshesOctree.select(this.RT.frustumPlanes)
        }
        return this.RT._getDefaultSubMeshCandidates(VV)
      }
      getIntersectingSubMeshCandidates(VV, XV) {
        if (VV._submeshesOctree && VV.useOctreeForPicking) {
          IV.u.TransformToRef(XV, VV.getWorldMatrix(), this._tempRay);
          return VV._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.RT._getDefaultSubMeshCandidates(VV)
      }
      getCollidingSubMeshCandidates(VV, XV) {
        if (VV._submeshesOctree && VV.useOctreeForCollisions) {
          const PV = XV._velocityWorldLength + Math.max(XV._radius.x, XV._radius.y, XV._radius.z);
          return VV._submeshesOctree.intersects(XV._basePointWorld, PV)
        }
        return this.RT._getDefaultSubMeshCandidates(VV)
      }
      rebuild() {}
      dispose() {}
    }
    let cV = !1;
    cV || (cV = !0, tV.f.prototype.createOrUpdateSelectionOctree = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        PV = this._getComponent(SV.b.NAME_OCTREE);
      PV || (PV = new ZV(this), this.PfV(PV)), this.lgV || (this.lgV = new jV.e(jV.e.CreationFuncForMeshes, VV, XV));
      const tV = this.getWorldExtends();
      return this.lgV.update(tV.min, tV.max, this.meshes), this.lgV
    }, Object.defineProperty(tV.f.prototype, "selectionOctree", {
      get: function() {
        return this.lgV
      },
      enumerable: !0,
      configurable: !0
    }), fV.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const PV = this.xJ();
      let tV = PV._getComponent(SV.b.NAME_OCTREE);
      tV || (tV = new ZV(PV), PV.PfV(tV)), this._submeshesOctree || (this._submeshesOctree = new jV.e(jV.e.CreationFuncForSubMeshes, VV, XV)), this.computeWorldMatrix(!0);
      const pV = this.oR().boundingBox;
      return this._submeshesOctree.update(pV.minimumWorld, pV.maximumWorld, this.YF), this._submeshesOctree
    })
  },
  55346: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => WV,
      c: () => TV,
      g: () => LV,
      h: () => kV,
      k: () => KV,
      n: () => FV,
      o: () => lV,
      p: () => OV,
      q: () => EV,
      u: () => cV
    });
    var tV = PV(39975),
      pV = PV(39969),
      fV = PV(39982),
      IV = PV(43626),
      SV = PV(43476),
      gV = PV(39991),
      jV = PV(43522);
    const ZV = {
      internalPickerForMesh: void 0
    };
    class cV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tV.e;
        this.origin = VV, this.direction = XV, this.length = PV, this.epsilon = pV
      }
      clone() {
        return new cV(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const tV = cV._TmpVector3[0].IPV(VV.x - PV, VV.y - PV, VV.z - PV),
          pV = cV._TmpVector3[1].IPV(XV.x + PV, XV.y + PV, XV.z + PV);
        let fV, IV, SV, gV, jV = 0,
          ZV = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < tV.x || this.origin.x > pV.x) return !1
        } else if (fV = 1 / this.direction.x, IV = (tV.x - this.origin.x) * fV, SV = (pV.x - this.origin.x) * fV, SV === -1 / 0 && (SV = 1 / 0), IV > SV && (gV = IV, IV = SV, SV = gV), jV = Math.max(IV, jV), ZV = Math.min(SV, ZV), jV > ZV) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < tV.y || this.origin.y > pV.y) return !1
        } else if (fV = 1 / this.direction.y, IV = (tV.y - this.origin.y) * fV, SV = (pV.y - this.origin.y) * fV, SV === -1 / 0 && (SV = 1 / 0), IV > SV && (gV = IV, IV = SV, SV = gV), jV = Math.max(IV, jV), ZV = Math.min(SV, ZV), jV > ZV) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < tV.z || this.origin.z > pV.z) return !1
        } else if (fV = 1 / this.direction.z, IV = (tV.z - this.origin.z) * fV, SV = (pV.z - this.origin.z) * fV, SV === -1 / 0 && (SV = 1 / 0), IV > SV && (gV = IV, IV = SV, SV = gV), jV = Math.max(IV, jV), ZV = Math.min(SV, ZV), jV > ZV) return !1;
        return !0
      }
      intersectsBox(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(VV.minimum, VV.maximum, XV)
      }
      intersectsSphere(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = VV.center.x - this.origin.x,
          tV = VV.center.y - this.origin.y,
          pV = VV.center.z - this.origin.z,
          fV = PV * PV + tV * tV + pV * pV,
          IV = VV.radius + XV,
          SV = IV * IV;
        if (fV <= SV) return !0;
        const gV = PV * this.direction.x + tV * this.direction.y + pV * this.direction.z;
        if (gV < 0) return !1;
        return fV - gV * gV <= SV
      }
      intersectsTriangle(VV, XV, PV) {
        const tV = cV._TmpVector3[0],
          fV = cV._TmpVector3[1],
          SV = cV._TmpVector3[2],
          gV = cV._TmpVector3[3],
          jV = cV._TmpVector3[4];
        XV.subtractToRef(VV, tV), PV.subtractToRef(VV, fV), pV.o.CrossToRef(this.direction, fV, SV);
        const ZV = pV.o.Dot(tV, SV);
        if (0 === ZV) return null;
        const bV = 1 / ZV;
        this.origin.subtractToRef(VV, gV);
        const kV = pV.o.Dot(gV, SV) * bV;
        if (kV < -this.epsilon || kV > 1 + this.epsilon) return null;
        pV.o.CrossToRef(gV, tV, jV);
        const LV = pV.o.Dot(this.direction, jV) * bV;
        if (LV < -this.epsilon || kV + LV > 1 + this.epsilon) return null;
        const TV = pV.o.Dot(fV, jV) * bV;
        return TV > this.length || TV < 0 ? null : new IV.c(1 - kV - LV, kV, TV)
      }
      intersectsPlane(VV) {
        let XV;
        const PV = pV.o.Dot(VV.normal, this.direction);
        if (Math.abs(PV) < 9.99999997475243e-7) return null;
        {
          const tV = pV.o.Dot(VV.normal, this.origin);
          return XV = (-VV.d - tV) / PV, XV < 0 ? XV < -9.99999997475243e-7 ? null : 0 : XV
        }
      }
      intersectsAxis(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (VV) {
          case "y": {
            const VV = (this.origin.y - XV) / this.direction.y;
            return VV > 0 ? null : new pV.o(this.origin.x + this.direction.x * -VV, XV, this.origin.z + this.direction.z * -VV)
          }
          case "x": {
            const VV = (this.origin.x - XV) / this.direction.x;
            return VV > 0 ? null : new pV.o(XV, this.origin.y + this.direction.y * -VV, this.origin.z + this.direction.z * -VV)
          }
          case "z": {
            const VV = (this.origin.z - XV) / this.direction.z;
            return VV > 0 ? null : new pV.o(this.origin.x + this.direction.x * -VV, this.origin.y + this.direction.y * -VV, XV)
          }
          default:
            return null
        }
      }
      hgV(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fV = arguments.length > 4 ? arguments[4] : void 0,
          IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const SV = pV.l.Matrix[0];
        return VV.getWorldMatrix().invertToRef(SV), this._tmpRay ? cV.TransformToRef(this, SV, this._tmpRay) : this._tmpRay = cV.Transform(this, SV), VV.intersects(this._tmpRay, XV, PV, tV, fV, IV)
      }
      intersectsMeshes(VV, XV, PV) {
        PV ? PV.length = 0 : PV = [];
        for (let tV = 0; tV < VV.length; tV++) {
          const pV = this.hgV(VV[tV], XV);
          pV.hit && PV.push(pV)
        }
        return PV.sort(this._comparePickingInfo), PV
      }
      _comparePickingInfo(VV, XV) {
        return VV.distance < XV.distance ? -1 : VV.distance > XV.distance ? 1 : 0
      }
      intersectionSegment(VV, XV, PV) {
        const tV = this.origin,
          fV = pV.l.hL[0],
          IV = pV.l.hL[1],
          SV = pV.l.hL[2],
          gV = pV.l.hL[3];
        XV.subtractToRef(VV, fV), this.direction.scaleToRef(cV._Rayl, SV), tV.addToRef(SV, IV), VV.subtractToRef(tV, gV);
        const jV = pV.o.Dot(fV, fV),
          ZV = pV.o.Dot(fV, SV),
          bV = pV.o.Dot(SV, SV),
          kV = pV.o.Dot(fV, gV),
          LV = pV.o.Dot(SV, gV),
          TV = jV * bV - ZV * ZV;
        let wV, nV, eV = TV,
          sV = TV;
        TV < cV._Smallnum ? (wV = 0, eV = 1, nV = LV, sV = bV) : (wV = ZV * LV - bV * kV, nV = jV * LV - ZV * kV, wV < 0 ? (wV = 0, nV = LV, sV = bV) : wV > eV && (wV = eV, nV = LV + ZV, sV = bV)), nV < 0 ? (nV = 0, -kV < 0 ? wV = 0 : -kV > jV ? wV = eV : (wV = -kV, eV = jV)) : nV > sV && (nV = sV, -kV + ZV < 0 ? wV = 0 : -kV + ZV > jV ? wV = eV : (wV = -kV + ZV, eV = jV));
        const YV = Math.abs(wV) < cV._Smallnum ? 0 : wV / eV,
          UV = Math.abs(nV) < cV._Smallnum ? 0 : nV / sV,
          CV = pV.l.hL[4];
        SV.scaleToRef(UV, CV);
        const lV = pV.l.hL[5];
        fV.scaleToRef(YV, lV), lV.addInPlace(gV);
        const EV = pV.l.hL[6];
        lV.subtractToRef(CV, EV);
        return UV > 0 && UV <= this.length && EV.lengthSquared() < PV * PV ? lV.length() : -1
      }
      update(VV, XV, PV, tV, fV, IV, SV) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          cV._RayDistant || (cV._RayDistant = cV.Zero()), cV._RayDistant.unprojectRayToRef(VV, XV, PV, tV, pV.b.IdentityReadOnly, IV, SV);
          const gV = pV.l.Matrix[0];
          fV.invertToRef(gV), cV.TransformToRef(cV._RayDistant, gV, this)
        } else this.unprojectRayToRef(VV, XV, PV, tV, fV, IV, SV);
        return this
      }
      static Zero() {
        return new cV(pV.o.Zero(), pV.o.Zero())
      }
      static CreateNew(VV, XV, PV, tV, pV, fV, IV) {
        return cV.Zero().update(VV, XV, PV, tV, pV, fV, IV)
      }
      static CreateNewFromTo(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.b.IdentityReadOnly;
        const tV = new cV(new pV.o(0, 0, 0), new pV.o(0, 0, 0));
        return cV.CreateFromToToRef(VV, XV, tV, PV)
      }
      static CreateFromToToRef(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pV.b.IdentityReadOnly;
        PV.origin.oB(VV);
        const fV = XV.subtractToRef(VV, PV.direction),
          IV = Math.sqrt(fV.x * fV.x + fV.y * fV.y + fV.z * fV.z);
        return PV.length = IV, PV.direction.normalize(), cV.TransformToRef(PV, tV, PV)
      }
      static Transform(VV, XV) {
        const PV = new cV(new pV.o(0, 0, 0), new pV.o(0, 0, 0));
        return cV.TransformToRef(VV, XV, PV), PV
      }
      static TransformToRef(VV, XV, PV) {
        pV.o.TransformCoordinatesToRef(VV.origin, XV, PV.origin), pV.o.TransformNormalToRef(VV.direction, XV, PV.direction), PV.length = VV.length, PV.epsilon = VV.epsilon;
        const tV = PV.direction,
          fV = tV.length();
        if (0 !== fV && 1 !== fV) {
          const VV = 1 / fV;
          tV.x *= VV, tV.y *= VV, tV.z *= VV, PV.length *= fV
        }
        return PV
      }
      unprojectRayToRef(VV, XV, PV, tV, fV, IV, SV) {
        const jV = pV.l.Matrix[0];
        fV.multiplyToRef(IV, jV), jV.multiplyToRef(SV, jV), jV.invert();
        const ZV = gV.c.LastCreatedEngine,
          cV = pV.l.hL[0];
        cV.x = VV / PV * 2 - 1, cV.y = -(XV / tV * 2 - 1), cV.z = ZV?.UfV ? 1 : ZV?.isNDCHalfZRange ? 0 : -1;
        const bV = pV.l.hL[1].IPV(cV.x, cV.y, 1 - 1e-8),
          kV = pV.l.hL[2],
          LV = pV.l.hL[3];
        pV.o.TransformCoordinatesToRef(cV, jV, kV), pV.o.TransformCoordinatesToRef(bV, jV, LV), this.origin.oB(kV), LV.subtractToRef(kV, this.direction), this.direction.normalize()
      }
    }

    function bV(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const IV = cV.Zero();
      return kV(VV, XV, PV, tV, IV, pV, fV), IV
    }

    function kV(VV, XV, PV, tV, fV, IV) {
      let SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const jV = VV.QL();
      if (!IV && !(IV = VV.activeCamera) && !(IV = VV.cameraToUseForPointers)) return VV;
      const ZV = IV.viewport,
        cV = jV.getRenderHeight(),
        {
          x: bV,
          y: kV,
          width: LV,
          height: TV
        } = ZV.toGlobal(jV.getRenderWidth(), cV),
        wV = 1 / jV.getHardwareScalingLevel();
      return XV = XV * wV - bV, PV = PV * wV - (cV - kV - TV), fV.update(XV, PV, LV, TV, tV || pV.b.IdentityReadOnly, SV ? pV.b.IdentityReadOnly : IV.getViewMatrix(), IV.getProjectionMatrix(), gV), VV
    }

    function LV(VV, XV, PV, tV) {
      const pV = cV.Zero();
      return TV(VV, XV, PV, pV, tV), pV
    }

    function TV(VV, XV, PV, tV, fV) {
      if (!SV.d) return VV;
      const IV = VV.QL();
      if (!fV && !(fV = VV.activeCamera) && !(fV = VV.cameraToUseForPointers)) throw new Error("Active camera not set");
      const gV = fV.viewport,
        jV = IV.getRenderHeight(),
        {
          x: ZV,
          y: cV,
          width: bV,
          height: kV
        } = gV.toGlobal(IV.getRenderWidth(), jV),
        LV = pV.b.Identity(),
        TV = 1 / IV.getHardwareScalingLevel();
      return XV = XV * TV - ZV, PV = PV * TV - (jV - cV - kV), tV.update(XV, PV, bV, kV, LV, LV, fV.getProjectionMatrix()), VV
    }

    function wV(VV, XV, PV, tV, pV, fV, IV, SV) {
      return nV(VV, PV, tV, XV(tV, PV.enableDistantPicking), pV, fV, IV, SV)
    }

    function nV(VV, XV, PV, tV, pV, fV, IV, SV) {
      const gV = XV.intersects(tV, pV, IV, fV, PV, SV);
      return gV && gV.hit ? !pV && null != VV && gV.distance >= VV.distance ? null : gV : null
    }

    function eV(VV, XV) {
      return "InstancedLinesMesh" === VV || "LinesMesh" === VV ? XV.intersectionThreshold : 0
    }

    function sV(VV) {
      const XV = VV.getClassName();
      if ("GreasedLineMesh" === XV) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const PV = VV.rawBoundingInfo;
      return {
        rawBoundingInfo: PV,
        intersectionThreshold: PV ? eV(XV, VV) : 0
      }
    }

    function YV(VV, XV, PV, tV, pV) {
      const fV = VV(PV, XV.enableDistantPicking);
      return fV.intersectsSphere(tV.OgV, pV) && fV.intersectsBox(tV.boundingBox, pV) ? fV : null
    }

    function UV(VV, XV, PV, tV, fV, IV) {
      let gV = null;
      const jV = !!(VV.activeCameras && VV.activeCameras.length > 1 && VV.cameraToUseForPointers !== VV.activeCamera),
        cV = VV.cameraToUseForPointers || VV.activeCamera,
        bV = ZV.internalPickerForMesh || wV,
        kV = bV === wV;
      for (let SV = 0; SV < VV.meshes.length; SV++) {
        const ZV = VV.meshes[SV];
        if (PV) {
          if (!PV(ZV, -1)) continue
        } else if (!ZV.isEnabled() || !ZV.isVisible || !ZV.AT) continue;
        const LV = jV && ZV.isWorldMatrixCameraDependent(),
          TV = ZV.computeWorldMatrix(LV, cV);
        if (ZV.hasThinInstances && ZV.vtV) {
          const VV = bV(gV, XV, ZV, TV, !0, !0, IV);
          if (VV) {
            if (fV) return VV;
            const {
              rawBoundingInfo: SV,
              intersectionThreshold: jV
            } = sV(ZV), cV = ZV._thinInstanceDataStorage.matrixData;
            if (cV) {
              const VV = pV.l.Matrix[0],
                LV = pV.l.Matrix[1],
                wV = Math.min(ZV.DXV, cV.length >> 4);
              for (let eV = 0; eV < wV; eV++) {
                if (PV && !PV(ZV, eV)) continue;
                pV.b.FromArrayToRef(cV, eV << 4, VV), VV.multiplyToRef(TV, LV);
                const wV = kV && SV ? YV(XV, ZV, LV, SV, jV) : null;
                if (kV && SV && !wV) continue;
                const sV = kV && wV ? nV(gV, ZV, LV, wV, tV, fV, IV, !0) : bV(gV, XV, ZV, LV, tV, fV, IV, !0);
                if (sV && (gV = sV, gV.thinInstanceIndex = eV, tV)) return gV
              }
            }
          }
        } else {
          const VV = bV(gV, XV, ZV, TV, tV, fV, IV);
          if (VV && (gV = VV, tV)) return gV
        }
      }
      return gV || new SV.d
    }

    function CV(VV, XV, PV, tV) {
      if (!SV.d) return null;
      const fV = [],
        IV = !!(VV.activeCameras && VV.activeCameras.length > 1 && VV.cameraToUseForPointers !== VV.activeCamera),
        gV = VV.cameraToUseForPointers || VV.activeCamera,
        jV = ZV.internalPickerForMesh || wV,
        cV = jV === wV;
      for (let SV = 0; SV < VV.meshes.length; SV++) {
        const ZV = VV.meshes[SV];
        if (PV) {
          if (!PV(ZV, -1)) continue
        } else if (!ZV.isEnabled() || !ZV.isVisible || !ZV.AT) continue;
        const bV = IV && ZV.isWorldMatrixCameraDependent(),
          kV = ZV.computeWorldMatrix(bV, gV);
        if (ZV.hasThinInstances && ZV.vtV) {
          if (jV(null, XV, ZV, kV, !0, !0, tV)) {
            const {
              rawBoundingInfo: VV,
              intersectionThreshold: IV
            } = sV(ZV), SV = ZV._thinInstanceDataStorage.matrixData;
            if (SV) {
              const gV = pV.l.Matrix[0],
                bV = pV.l.Matrix[1],
                LV = Math.min(ZV.DXV, SV.length >> 4);
              for (let TV = 0; TV < LV; TV++) {
                if (PV && !PV(ZV, TV)) continue;
                pV.b.FromArrayToRef(SV, TV << 4, gV), gV.multiplyToRef(kV, bV);
                const LV = cV && VV ? YV(XV, ZV, bV, VV, IV) : null;
                if (cV && VV && !LV) continue;
                const wV = cV && LV ? nV(null, ZV, bV, LV, !1, !1, tV, !0) : jV(null, XV, ZV, bV, !1, !1, tV, !0);
                wV && (wV.thinInstanceIndex = TV, fV.push(wV))
              }
            }
          }
        } else {
          const VV = jV(null, XV, ZV, kV, !1, !1, tV);
          VV && fV.push(VV)
        }
      }
      return fV
    }

    function lV(VV, XV, PV, tV, fV, IV) {
      if (!SV.d) return null;
      const gV = UV(VV, (tV => (VV._tempPickingRay || (VV._tempPickingRay = cV.Zero()), kV(VV, XV, PV, tV, VV._tempPickingRay, IV || null), VV._tempPickingRay)), tV, fV, !0);
      return gV && (gV.ray = bV(VV, XV, PV, pV.b.Identity(), IV || null)), gV
    }

    function EV(VV, XV, PV, tV, fV, IV, SV) {
      const gV = UV(VV, ((tV, pV) => (VV._tempPickingRay || (VV._tempPickingRay = cV.Zero()), kV(VV, XV, PV, tV, VV._tempPickingRay, IV || null, !1, pV), VV._tempPickingRay)), tV, fV, !1, SV);
      return gV && (gV.ray = bV(VV, XV, PV, pV.b.Identity(), IV || null)), gV
    }

    function OV(VV, XV, PV, tV, fV) {
      const IV = UV(VV, (PV => (VV._pickWithRayInverseMatrix || (VV._pickWithRayInverseMatrix = pV.b.Identity()), PV.invertToRef(VV._pickWithRayInverseMatrix), VV._cachedRayForTransform || (VV._cachedRayForTransform = cV.Zero()), cV.TransformToRef(XV, VV._pickWithRayInverseMatrix, VV._cachedRayForTransform), VV._cachedRayForTransform)), PV, tV, !1, fV);
      return IV && (IV.ray = XV), IV
    }

    function FV(VV, XV, PV, tV, pV, fV) {
      return CV(VV, (tV => bV(VV, XV, PV, tV, pV || null)), tV, fV)
    }

    function KV(VV, XV, PV, tV) {
      return CV(VV, (PV => (VV._pickWithRayInverseMatrix || (VV._pickWithRayInverseMatrix = pV.b.Identity()), PV.invertToRef(VV._pickWithRayInverseMatrix), VV._cachedRayForTransform || (VV._cachedRayForTransform = cV.Zero()), cV.TransformToRef(XV, VV._pickWithRayInverseMatrix, VV._cachedRayForTransform), VV._cachedRayForTransform)), PV, tV)
    }

    function rV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        tV = arguments.length > 3 ? arguments[3] : void 0,
        fV = arguments.length > 4 ? arguments[4] : void 0;
      tV || (tV = VV.getWorldMatrix()), XV.length = PV, fV ? XV.origin.oB(fV) : XV.origin.oB(VV.position);
      const IV = pV.l.hL[2];
      IV.set(0, 0, VV._scene.useRightHandedSystem ? -1 : 1);
      const SV = pV.l.hL[3];
      return pV.o.TransformNormalToRef(IV, tV, SV), pV.o.NormalizeToRef(SV, XV.direction), XV
    }

    function WV(VV, XV) {
      XV && (XV.prototype.getForwardRay = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        return rV(this, new cV(pV.o.Zero(), pV.o.Zero(), VV), VV, XV, PV)
      }, XV.prototype.getForwardRayToRef = function(VV) {
        return rV(this, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), VV && (jV.c._IsPickingAvailable = !0, VV.prototype.createPickingRay = function(VV, XV, PV, tV) {
        return bV(this, VV, XV, PV, tV, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    cV._TmpVector3 = (0, fV.b)(6, pV.o.Zero), cV._RayDistant = cV.Zero(), cV._Smallnum = 1e-8, cV._Rayl = 1e9
  },
  55342: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV.u
    });
    var tV = PV(43431),
      pV = PV(43544),
      fV = PV(55346);
    let IV = !1;
    IV || (IV = !0, (0, fV.b)(tV.f, pV.e), tV.f.prototype.createPickingRayToRef = function(VV, XV, PV, tV, pV) {
      let IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, fV.h)(this, VV, XV, PV, tV, pV, IV, SV)
    }, tV.f.prototype.createPickingRayInCameraSpace = function(VV, XV, PV) {
      return (0, fV.g)(this, VV, XV, PV)
    }, tV.f.prototype.createPickingRayInCameraSpaceToRef = function(VV, XV, PV, tV) {
      return (0, fV.c)(this, VV, XV, PV, tV)
    }, tV.f.prototype.pickWithBoundingInfo = function(VV, XV, PV, tV, pV) {
      return (0, fV.o)(this, VV, XV, PV, tV, pV)
    }, tV.f.prototype.sk = function(VV, XV, PV, tV, pV, IV) {
      let SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, fV.q)(this, VV, XV, PV, tV, pV, IV, SV)
    }, tV.f.prototype.pickWithRay = function(VV, XV, PV, tV) {
      return (0, fV.p)(this, VV, XV, PV, tV)
    }, tV.f.prototype.multiPick = function(VV, XV, PV, tV, pV) {
      return (0, fV.n)(this, VV, XV, PV, tV, pV)
    }, tV.f.prototype.multiPickWithRay = function(VV, XV, PV) {
      return (0, fV.k)(this, VV, XV, PV)
    })
  },
  55355: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => ZV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(43582),
      SV = PV(55363),
      gV = PV(43549),
      jV = PV(40011);
    let ZV = (() => {
        var VV;
        let XV, PV, gV, jV, ZV, cV, bV, kV, LV = SV.d,
          TV = [],
          wV = [],
          nV = [],
          eV = [],
          sV = [],
          YV = [],
          UV = [],
          CV = [],
          lV = [],
          EV = [],
          OV = [],
          FV = [],
          KV = [];
        return VV = class extends LV {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(VV) {
            this._shadowFrustumSize = VV, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(VV) {
            this._shadowOrthoScale = VV, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(VV) {
            this._orthoLeft = VV
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(VV) {
            this._orthoRight = VV
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(VV) {
            this._orthoTop = VV
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(VV) {
            this._orthoBottom = VV
          }
          constructor(VV, XV, PV, pV) {
            super(VV, PV, pV), this._shadowFrustumSize = ((0, tV.k)(this, TV), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, tV.k)(this, wV, !0), this.autoCalcShadowZBounds = ((0, tV.k)(this, nV), (0, tV.k)(this, eV, !1)), this._orthoLeft = ((0, tV.k)(this, sV), (0, tV.k)(this, YV, Number.MAX_VALUE)), this._orthoRight = ((0, tV.k)(this, UV), (0, tV.k)(this, CV, Number.MIN_VALUE)), this._orthoTop = ((0, tV.k)(this, lV), (0, tV.k)(this, EV, Number.MIN_VALUE)), this._orthoBottom = ((0, tV.k)(this, OV), (0, tV.k)(this, FV, Number.MAX_VALUE)), (0, tV.k)(this, KV), this.position = XV.scale(-1), this.direction = XV
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return IV.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(VV, XV, PV) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(VV) : this._setDefaultAutoExtendShadowProjectionMatrix(VV, XV, PV)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(VV) {
            const XV = this.xJ().activeCamera;
            fV.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : XV ? XV.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : XV ? XV.maxZ : 1e4, VV, this.xJ().QL().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(VV, XV, PV) {
            const tV = this.xJ().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const VV = fV.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let tV = Number.MAX_VALUE,
                pV = -Number.MAX_VALUE;
              for (let IV = 0; IV < PV.length; IV++) {
                const SV = PV[IV];
                if (!SV) continue;
                const gV = SV.oR().boundingBox;
                for (let PV = 0; PV < gV.vectorsWorld.length; PV++) fV.o.TransformCoordinatesToRef(gV.vectorsWorld[PV], XV, VV), VV.x < this._orthoLeft && (this._orthoLeft = VV.x), VV.y < this._orthoBottom && (this._orthoBottom = VV.y), VV.x > this._orthoRight && (this._orthoRight = VV.x), VV.y > this._orthoTop && (this._orthoTop = VV.y), this.autoCalcShadowZBounds && (VV.z < tV && (tV = VV.z), VV.z > pV && (pV = VV.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = tV, this._shadowMaxZ = pV)
            }
            const pV = this._orthoRight - this._orthoLeft,
              IV = this._orthoTop - this._orthoBottom,
              SV = void 0 !== this.shadowMinZ ? this.shadowMinZ : tV?.minZ || 0,
              gV = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tV?.maxZ || 1e4,
              jV = this.xJ().QL().UfV;
            fV.b.OrthoOffCenterLHToRef(this._orthoLeft - pV * this.shadowOrthoScale, this._orthoRight + pV * this.shadowOrthoScale, this._orthoBottom - IV * this.shadowOrthoScale, this._orthoTop + IV * this.shadowOrthoScale, jV ? gV : SV, jV ? SV : gV, VV, this.xJ().QL().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(VV, XV) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, XV), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, XV), this)
          }
          transferToNodeMaterialEffect(VV, XV) {
            return this.computeTransformedInformation() ? (VV.setFloat3(XV, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (VV.setFloat3(XV, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(VV) {
            const XV = this._scene.QL();
            return !XV.UfV && XV.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(VV) {
            const XV = this._scene.QL();
            return XV.UfV && XV.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(VV, XV) {
            VV["DIRLIGHT" + XV] = !0
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(LV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.K)()], PV = [(0, pV.K)()], gV = [(0, pV.K)()], jV = [(0, pV.K)()], ZV = [(0, pV.K)("orthoLeft")], cV = [(0, pV.K)("orthoRight")], bV = [(0, pV.K)("orthoTop")], kV = [(0, pV.K)("orthoBottom")], (0, tV.j)(VV, null, XV, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: VV => "shadowFrustumSize" in VV,
              get: VV => VV.shadowFrustumSize
            },
            metadata: fV
          }, null, TV), (0, tV.j)(VV, null, PV, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: VV => "shadowOrthoScale" in VV,
              get: VV => VV.shadowOrthoScale
            },
            metadata: fV
          }, null, TV), (0, tV.j)(null, null, gV, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: VV => "autoUpdateExtends" in VV,
              get: VV => VV.autoUpdateExtends,
              set: (VV, XV) => {
                VV.autoUpdateExtends = XV
              }
            },
            metadata: fV
          }, wV, nV), (0, tV.j)(null, null, jV, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: VV => "autoCalcShadowZBounds" in VV,
              get: VV => VV.autoCalcShadowZBounds,
              set: (VV, XV) => {
                VV.autoCalcShadowZBounds = XV
              }
            },
            metadata: fV
          }, eV, sV), (0, tV.j)(null, null, ZV, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: VV => "_orthoLeft" in VV,
              get: VV => VV._orthoLeft,
              set: (VV, XV) => {
                VV._orthoLeft = XV
              }
            },
            metadata: fV
          }, YV, UV), (0, tV.j)(null, null, cV, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: VV => "_orthoRight" in VV,
              get: VV => VV._orthoRight,
              set: (VV, XV) => {
                VV._orthoRight = XV
              }
            },
            metadata: fV
          }, CV, lV), (0, tV.j)(null, null, bV, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: VV => "_orthoTop" in VV,
              get: VV => VV._orthoTop,
              set: (VV, XV) => {
                VV._orthoTop = XV
              }
            },
            metadata: fV
          }, EV, OV), (0, tV.j)(null, null, kV, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: VV => "_orthoBottom" in VV,
              get: VV => VV._orthoBottom,
              set: (VV, XV) => {
                VV._orthoBottom = XV
              }
            },
            metadata: fV
          }, FV, KV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      cV = !1;
    cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_1", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.DirectionalLight", ZV))
  },
  41701: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      e: () => fV,
      h: () => IV,
      l: () => SV
    });
    var tV = PV(40089);
    class pV {
      constructor(VV, XV, PV) {
        this.gradient = VV, this.color1 = XV, this.color2 = PV
      }
      getColorToRef(VV) {
        this.color2 ? tV.e.LerpToRef(this.color1, this.color2, Math.random(), VV) : VV.oB(this.color1)
      }
    }
    class fV {
      constructor(VV, XV) {
        this.gradient = VV, this.color = XV
      }
    }
    class IV {
      constructor(VV, XV, PV) {
        this.gradient = VV, this.factor1 = XV, this.factor2 = PV
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class SV {
      static GetCurrentGradient(VV, XV, PV) {
        if (XV[0].gradient > VV) return void PV(XV[0], XV[0], 1);
        for (let pV = 0; pV < XV.length - 1; pV++) {
          const tV = XV[pV],
            fV = XV[pV + 1];
          if (VV >= tV.gradient && VV <= fV.gradient) {
            return void PV(tV, fV, (VV - tV.gradient) / (fV.gradient - tV.gradient))
          }
        }
        const tV = XV.length - 1;
        PV(XV[tV], XV[tV], 1)
      }
    }
  },
  41703: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(41663);
    class IV {
      constructor() {
        this.direction1 = new tV.o(0, 1, 0), this.direction2 = new tV.o(0, 1, 0), this.minEmitBox = new tV.o(-.5, -.5, -.5), this.maxEmitBox = new tV.o(.5, .5, .5)
      }
      startDirectionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
          SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
          gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
        if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
        tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      startPositionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          SV = (0, pV.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          gV = (0, pV.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
        tV.o.TransformCoordinatesFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      clone() {
        const VV = new IV;
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2), VV.setVector3("minEmitBox", this.minEmitBox), VV.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(VV) {
        VV.addUniform("direction1", 3), VV.addUniform("direction2", 3), VV.addUniform("minEmitBox", 3), VV.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV.minEmitBox = this.minEmitBox.lfV(), VV.maxEmitBox = this.maxEmitBox.lfV(), VV
      }
      parse(VV) {
        tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2), tV.o.FromArrayToRef(VV.minEmitBox, 0, this.minEmitBox), tV.o.FromArrayToRef(VV.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41660: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => IV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(41663);
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = VV, this.height = XV, this.radiusRange = PV, this.directionRandomizer = pV, this._tempVector = tV.o.Zero()
      }
      startDirectionFunction(VV, XV, PV, fV, IV) {
        PV.position.subtractToRef(VV.getTranslation(), this._tempVector), this._tempVector.normalize(), tV.o.TransformNormalToRef(this._tempVector, IV, this._tempVector);
        const SV = (0, pV.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let gV = Math.atan2(this._tempVector.x, this._tempVector.z);
        gV += (0, pV.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = SV, this._tempVector.x = Math.sin(gV), this._tempVector.z = Math.cos(gV), this._tempVector.normalize(), fV ? XV.oB(this._tempVector) : tV.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, VV, XV)
      }
      startPositionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(-this.height / 2, this.height / 2),
          SV = (0, pV.RandomRange)(0, 2 * Math.PI),
          gV = (0, pV.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          jV = Math.sqrt(gV) * this.radius,
          ZV = jV * Math.cos(SV),
          cV = jV * Math.sin(SV);
        fV ? XV.IPV(ZV, IV, cV) : tV.o.TransformCoordinatesFromFloatsToRef(ZV, IV, cV, VV, XV)
      }
      clone() {
        const VV = new IV(this.radius, this.directionRandomizer);
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.radius = this.radius, VV.height = this.height, VV.radiusRange = this.radiusRange, VV.directionRandomizer = this.directionRandomizer, VV
      }
      parse(VV) {
        this.radius = VV.radius, this.height = VV.height, this.radiusRange = VV.radiusRange, this.directionRandomizer = VV.directionRandomizer
      }
    }
    class SV extends IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tV.o(0, 1, 0),
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tV.o(0, 1, 0);
        super(VV, XV, PV), this.direction1 = pV, this.direction2 = fV
      }
      startDirectionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
          SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
          gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
        fV ? XV.IPV(IV, SV, gV) : tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      clone() {
        const VV = new SV(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const VV = super.serialize();
        return VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV
      }
      parse(VV) {
        super.parse(VV), tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
      }
    }
  },
  55367: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => NX
    });
    var tV = PV(41701),
      pV = PV(39997),
      fV = PV(39969),
      IV = PV(43483),
      SV = PV(55369),
      gV = PV(39991),
      jV = PV(43605),
      ZV = PV(40089),
      cV = PV(41703),
      bV = PV(41663),
      kV = PV(40003);
    class LV {
      constructor() {
        this.direction1 = new fV.o(0, 1, 0), this.direction2 = new fV.o(0, 1, 0)
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = (0, kV.RandomRange)(this.direction1.x, this.direction2.x),
          IV = (0, kV.RandomRange)(this.direction1.y, this.direction2.y),
          SV = (0, kV.RandomRange)(this.direction1.z, this.direction2.z);
        tV ? XV.IPV(pV, IV, SV) : fV.o.TransformNormalFromFloatsToRef(pV, IV, SV, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        tV ? XV.IPV(0, 0, 0) : fV.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, VV, XV)
      }
      clone() {
        const VV = new LV;
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV
      }
      parse(VV) {
        fV.o.FromArrayToRef(VV.direction1, 0, this.direction1), fV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
      }
    }
    class TV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = VV, this.radiusRange = XV, this.directionRandomizer = PV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = PV.position.subtract(VV.getTranslation()).normalize(),
          IV = (0, kV.RandomRange)(0, this.directionRandomizer),
          SV = (0, kV.RandomRange)(0, this.directionRandomizer),
          gV = (0, kV.RandomRange)(0, this.directionRandomizer);
        pV.x += IV, pV.y += SV, pV.z += gV, pV.normalize(), tV ? XV.oB(pV) : fV.o.TransformNormalFromFloatsToRef(pV.x, pV.y, pV.z, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        const pV = this.radius - (0, kV.RandomRange)(0, this.radius * this.radiusRange),
          IV = (0, kV.RandomRange)(0, 1),
          SV = (0, kV.RandomRange)(0, 2 * Math.PI),
          gV = Math.acos(2 * IV - 1),
          jV = pV * Math.cos(SV) * Math.sin(gV),
          ZV = pV * Math.cos(gV),
          cV = pV * Math.sin(SV) * Math.sin(gV);
        tV ? XV.IPV(jV, Math.abs(ZV), cV) : fV.o.TransformCoordinatesFromFloatsToRef(jV, Math.abs(ZV), cV, VV, XV)
      }
      clone() {
        const VV = new TV(this.radius, this.directionRandomizer);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("radiusRange", this.radiusRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("radiusRange", 1), VV.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.radius = this.radius, VV.radiusRange = this.radiusRange, VV.directionRandomizer = this.directionRandomizer, VV
      }
      parse(VV) {
        this.radius = VV.radius, this.radiusRange = VV.radiusRange, this.directionRandomizer = VV.directionRandomizer
      }
    }
    class wV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = VV, this.radiusRange = XV, this.directionRandomizer = PV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = PV.position.subtract(VV.getTranslation()).normalize(),
          IV = (0, kV.RandomRange)(0, this.directionRandomizer),
          SV = (0, kV.RandomRange)(0, this.directionRandomizer),
          gV = (0, kV.RandomRange)(0, this.directionRandomizer);
        pV.x += IV, pV.y += SV, pV.z += gV, pV.normalize(), tV ? XV.oB(pV) : fV.o.TransformNormalFromFloatsToRef(pV.x, pV.y, pV.z, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        const pV = this.radius - (0, kV.RandomRange)(0, this.radius * this.radiusRange),
          IV = (0, kV.RandomRange)(0, 1),
          SV = (0, kV.RandomRange)(0, 2 * Math.PI),
          gV = Math.acos(2 * IV - 1),
          jV = pV * Math.cos(SV) * Math.sin(gV),
          ZV = pV * Math.cos(gV),
          cV = pV * Math.sin(SV) * Math.sin(gV);
        tV ? XV.IPV(jV, ZV, cV) : fV.o.TransformCoordinatesFromFloatsToRef(jV, ZV, cV, VV, XV)
      }
      clone() {
        const VV = new wV(this.radius, this.directionRandomizer);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("radiusRange", this.radiusRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("radiusRange", 1), VV.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.radius = this.radius, VV.radiusRange = this.radiusRange, VV.directionRandomizer = this.directionRandomizer, VV
      }
      parse(VV) {
        this.radius = VV.radius, this.radiusRange = VV.radiusRange, this.directionRandomizer = VV.directionRandomizer
      }
    }
    class nV extends wV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new fV.o(0, 1, 0),
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0);
        super(VV), this.direction1 = XV, this.direction2 = PV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = (0, kV.RandomRange)(this.direction1.x, this.direction2.x),
          IV = (0, kV.RandomRange)(this.direction1.y, this.direction2.y),
          SV = (0, kV.RandomRange)(this.direction1.z, this.direction2.z);
        tV ? XV.IPV(pV, IV, SV) : fV.o.TransformNormalFromFloatsToRef(pV, IV, SV, VV, XV)
      }
      clone() {
        const VV = new nV(this.radius, this.direction1, this.direction2);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("radiusRange", this.radiusRange), VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("radiusRange", 1), VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const VV = super.serialize();
        return VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV
      }
      parse(VV) {
        super.parse(VV), fV.o.FromArrayToRef(VV.direction1, 0, this.direction1), fV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
      }
    }
    var eV = PV(41660);
    class sV {
      get radius() {
        return this._radius
      }
      set radius(VV) {
        this._radius = VV, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(VV) {
        this._angle = VV, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = PV, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = XV, this.radius = VV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = PV.position.subtract(VV.getTranslation()).normalize(),
          IV = (0, kV.RandomRange)(0, this.directionRandomizer),
          SV = (0, kV.RandomRange)(0, this.directionRandomizer),
          gV = (0, kV.RandomRange)(0, this.directionRandomizer);
        pV.x += IV, pV.y += SV, pV.z += gV, pV.normalize(), tV ? XV.oB(pV) : fV.o.TransformNormalFromFloatsToRef(pV.x, pV.y, pV.z, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        const pV = (0, kV.RandomRange)(0, 2 * Math.PI);
        let IV;
        this.emitFromSpawnPointOnly ? IV = 1e-4 : (IV = (0, kV.RandomRange)(0, this.heightRange), IV = 1 - IV * IV);
        let SV = this._radius - (0, kV.RandomRange)(0, this._radius * this.radiusRange);
        SV *= IV;
        const gV = SV * Math.sin(pV),
          jV = SV * Math.cos(pV),
          ZV = IV * this._height;
        if (tV) return XV.x = gV, XV.y = ZV, void(XV.z = jV);
        fV.o.TransformCoordinatesFromFloatsToRef(gV, ZV, jV, VV, XV)
      }
      clone() {
        const VV = new sV(this._radius, this._angle, this.directionRandomizer);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat2("radius", this._radius, this.radiusRange), VV.setFloat("coneAngle", this._angle), VV.setFloat2("height", this._height, this.heightRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 2), VV.addUniform("coneAngle", 1), VV.addUniform("height", 2), VV.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let VV = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (VV += "\n#define CONEEMITTERSPAWNPOINT"), VV
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.radius = this._radius, VV.angle = this._angle, VV.directionRandomizer = this.directionRandomizer, VV.radiusRange = this.radiusRange, VV.heightRange = this.heightRange, VV.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, VV
      }
      parse(VV) {
        this.radius = VV.radius, this.angle = VV.angle, this.directionRandomizer = VV.directionRandomizer, this.radiusRange = void 0 !== VV.radiusRange ? VV.radiusRange : 1, this.heightRange = void 0 !== VV.heightRange ? VV.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== VV.emitFromSpawnPointOnly && VV.emitFromSpawnPointOnly
      }
    }
    class YV extends sV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0),
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fV.o(0, 1, 0);
        super(VV, XV), this.direction1 = PV, this.direction2 = tV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = (0, kV.RandomRange)(this.direction1.x, this.direction2.x),
          IV = (0, kV.RandomRange)(this.direction1.y, this.direction2.y),
          SV = (0, kV.RandomRange)(this.direction1.z, this.direction2.z);
        tV ? XV.IPV(pV, IV, SV) : fV.o.TransformNormalFromFloatsToRef(pV, IV, SV, VV, XV)
      }
      clone() {
        const VV = new YV(this.radius, this.angle, this.direction1, this.direction2);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        super.applyToShader(VV), VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        super.buildUniformLayout(VV), VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const VV = super.serialize();
        return VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV
      }
      parse(VV) {
        super.parse(VV), fV.o.FromArrayToRef(VV.direction1, 0, this.direction1), fV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
      }
    }
    class UV {
      get mesh() {
        return this._mesh
      }
      set mesh(VV) {
        this._mesh !== VV && (this._mesh = VV, VV ? (this._indices = VV.EfV(), this._positions = VV.getVerticesData(IV.k.PositionKind), this._normals = VV.getVerticesData(IV.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = fV.o.Zero(), this._mesh = null, this.direction1 = new fV.o(0, 1, 0), this.direction2 = new fV.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = VV
      }
      startDirectionFunction(VV, XV, PV, tV) {
        if (this.useMeshNormalsForDirection && this._normals) return void fV.o.TransformNormalToRef(this._storedNormal, VV, XV);
        const pV = (0, kV.RandomRange)(this.direction1.x, this.direction2.x),
          IV = (0, kV.RandomRange)(this.direction1.y, this.direction2.y),
          SV = (0, kV.RandomRange)(this.direction1.z, this.direction2.z);
        tV ? XV.IPV(pV, IV, SV) : fV.o.TransformNormalFromFloatsToRef(pV, IV, SV, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        if (!this._indices || !this._positions) return;
        const pV = 3 * (Math.random() * (this._indices.length / 3) | 0),
          IV = Math.random(),
          SV = Math.random() * (1 - IV),
          gV = 1 - IV - SV,
          jV = this._indices[pV],
          ZV = this._indices[pV + 1],
          cV = this._indices[pV + 2],
          bV = fV.l.hL[0],
          kV = fV.l.hL[1],
          LV = fV.l.hL[2],
          TV = fV.l.hL[3];
        fV.o.FromArrayToRef(this._positions, 3 * jV, bV), fV.o.FromArrayToRef(this._positions, 3 * ZV, kV), fV.o.FromArrayToRef(this._positions, 3 * cV, LV), TV.x = IV * bV.x + SV * kV.x + gV * LV.x, TV.y = IV * bV.y + SV * kV.y + gV * LV.y, TV.z = IV * bV.z + SV * kV.z + gV * LV.z, tV ? XV.IPV(TV.x, TV.y, TV.z) : fV.o.TransformCoordinatesFromFloatsToRef(TV.x, TV.y, TV.z, VV, XV), this.useMeshNormalsForDirection && this._normals && (fV.o.FromArrayToRef(this._normals, 3 * jV, bV), fV.o.FromArrayToRef(this._normals, 3 * ZV, kV), fV.o.FromArrayToRef(this._normals, 3 * cV, LV), this._storedNormal.x = IV * bV.x + SV * kV.x + gV * LV.x, this._storedNormal.y = IV * bV.y + SV * kV.y + gV * LV.y, this._storedNormal.z = IV * bV.z + SV * kV.z + gV * LV.z)
      }
      clone() {
        const VV = new UV(this.mesh);
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV.meshId = this.mesh?.id, VV.useMeshNormalsForDirection = this.useMeshNormalsForDirection, VV
      }
      parse(VV, XV) {
        fV.o.FromArrayToRef(VV.direction1, 0, this.direction1), fV.o.FromArrayToRef(VV.direction2, 0, this.direction2), VV.meshId && XV && (this.mesh = XV.getLastMeshById(VV.meshId)), this.useMeshNormalsForDirection = VV.useMeshNormalsForDirection
      }
    }
    class CV {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(VV) {
        this._targetStopDuration !== VV && (this._targetStopDuration = VV)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(VV) {
        this._noiseTexture !== VV && (this._noiseTexture = VV, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(VV) {
        this._attractors.push(VV)
      }
      removeAttractor(VV) {
        const XV = this._attractors.indexOf(VV); - 1 !== XV && this._attractors.splice(XV, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(VV) {
        this._animationSheetEnabled !== VV && (this._animationSheetEnabled = VV)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(VV) {
        this._isAnimationSheetEnabled != VV && (this._isAnimationSheetEnabled = VV, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(VV) {
        this._useLogarithmicDepth = VV && this.xJ().QL().getCaps().fragmentDepthSupported
      }
      xJ() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(VV) {
        switch (VV) {
          case CV.BLENDMODE_MULTIPLYADD:
            return;
          case CV.BLENDMODE_ADD:
            VV = 1;
            break;
          case CV.BLENDMODE_ONEONE:
            VV = 6;
            break;
          case CV.BLENDMODE_STANDARD:
            VV = 2;
            break;
          case CV.BLENDMODE_MULTIPLY:
            VV = 4;
            break;
          case CV.BLENDMODE_SUBTRACT:
            VV = 3
        }
        this._engine.setAlphaMode(VV)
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
      addEmitRateGradient(VV, XV, PV) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, VV, XV, PV), this
      }
      removeEmitRateGradient(VV) {
        return this._removeFactorGradient(this._emitRateGradients, VV), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : fV.o.Zero()
      }
      set direction1(VV) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = VV)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : fV.o.Zero()
      }
      set direction2(VV) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = VV)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : fV.o.Zero()
      }
      set minEmitBox(VV) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = VV)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : fV.o.Zero()
      }
      set maxEmitBox(VV) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = VV)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(VV) {
        this._billboardMode !== VV && (this._billboardMode = VV, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(VV) {
        this._isBillboardBased !== VV && (this._isBillboardBased = VV, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(VV) {
        this._attachImageProcessingConfiguration(VV)
      }
      _attachImageProcessingConfiguration(VV) {
        VV !== this._imageProcessingConfiguration && (!VV && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = VV)
      }
      _reset() {}
      _addFactorGradient(VV, XV, PV, pV) {
        const fV = new tV.h(XV, PV, pV);
        VV.push(fV), VV.sort(((VV, XV) => VV.gradient < XV.gradient ? -1 : VV.gradient > XV.gradient ? 1 : 0))
      }
      _removeFactorGradient(VV, XV) {
        if (!VV) return;
        let PV = 0;
        for (const tV of VV) {
          if (tV.gradient === XV) {
            VV.splice(PV, 1);
            break
          }
          PV++
        }
      }
      _removeGradientAndTexture(VV, XV, PV) {
        if (!XV) return this;
        let tV = 0;
        for (const pV of XV) {
          if (pV.gradient === VV) {
            XV.splice(tV, 1);
            break
          }
          tV++
        }
        return PV && PV.dispose(), this
      }
      constructor(VV) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = fV.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new fV.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = CV.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new fV.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new fV.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = fV.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new ZV.e(1, 1, 1, 1), this.color2 = new ZV.e(1, 1, 1, 1), this.colorDead = new ZV.e(0, 0, 0, 1), this.textureMask = new ZV.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new jV.b, this.id = VV, this.name = VV
      }
      createPointEmitter(VV, XV) {
        const PV = function(VV, XV) {
          const PV = new LV;
          return PV.direction1 = VV, PV.direction2 = XV, PV
        }(VV, XV);
        return this.particleEmitterType = PV, PV
      }
      createHemisphericEmitter() {
        const VV = function() {
          return new TV(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = VV, VV
      }
      createSphereEmitter() {
        const VV = function() {
          return new wV(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = VV, VV
      }
      createDirectedSphereEmitter() {
        const VV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new fV.o(0, 1, 0),
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0);
          return new nV(VV, XV, PV)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new fV.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0));
        return this.particleEmitterType = VV, VV
      }
      createCylinderEmitter() {
        const VV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new eV.d(VV, XV, PV, tV)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = VV, VV
      }
      createDirectedCylinderEmitter() {
        const VV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fV.o(0, 1, 0),
            pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fV.o(0, 1, 0);
          return new eV.b(VV, XV, PV, tV, pV)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fV.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fV.o(0, 1, 0));
        return this.particleEmitterType = VV, VV
      }
      createConeEmitter() {
        const VV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new sV(VV, XV)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = VV, VV
      }
      createDirectedConeEmitter() {
        const VV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0),
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fV.o(0, 1, 0);
          return new YV(VV, XV, PV, tV)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fV.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fV.o(0, 1, 0));
        return this.particleEmitterType = VV, VV
      }
      createBoxEmitter(VV, XV, PV, tV) {
        const pV = new cV.d;
        return this.particleEmitterType = pV, this.direction1 = VV, this.direction2 = XV, this.minEmitBox = PV, this.maxEmitBox = tV, pV
      }
      createMeshEmitter() {
        const VV = function() {
          return new UV(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = VV, VV
      }
    }
    CV.BLENDMODE_ONEONE = 0, CV.BLENDMODE_STANDARD = 1, CV.BLENDMODE_ADD = 2, CV.BLENDMODE_MULTIPLY = 3, CV.BLENDMODE_MULTIPLYADD = 4, CV.BLENDMODE_SUBTRACT = -1;
    class lV {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new ZV.e(0, 0, 0, 0), this.currentColor2 = new ZV.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = fV.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class EV {
      constructor(VV) {
        this.particleSystem = VV, this.position = fV.o.Zero(), this.direction = fV.o.Zero(), this.color = new ZV.e(0, 0, 0, 0), this.colorStep = new ZV.e(0, 0, 0, 0), this.initialColor = new ZV.e(0, 0, 0, 0), this.colorDead = new ZV.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new fV.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new lV, this.id = EV._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let VV = this.age,
          XV = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === XV ? (XV = 1, VV = this._properties.randomCellOffset) : VV += this._properties.randomCellOffset);
        const PV = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let tV;
        tV = this._properties.initialSpriteCellLoop ? (0, kV.Clamp)(VV * XV % this.lifeTime / this.lifeTime) : (0, kV.Clamp)(VV * XV / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + tV * PV | 0
      }
      _inheritParticleInfoToSubEmitter(VV) {
        if (VV.particleSystem.emitter.position) {
          const XV = VV.particleSystem.emitter;
          if (XV.position.oB(this.position), VV.inheritDirection) {
            const VV = fV.l.hL[0];
            this.direction.normalizeToRef(VV), XV.setDirection(VV, 0, Math.PI / 2)
          }
        } else {
          VV.particleSystem.emitter.oB(this.position)
        }
        this.direction.scaleToRef(VV.inheritedVelocityAmount / 2, fV.l.hL[0]), VV.particleSystem._inheritedVelocityOffset.oB(fV.l.hL[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const VV of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(VV)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = EV._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(VV) {
        VV.position.oB(this.position), this._properties.initialDirection ? VV._properties.initialDirection ? VV._properties.initialDirection.oB(this._properties.initialDirection) : VV._properties.initialDirection = this._properties.initialDirection.clone() : VV._properties.initialDirection = null, VV.direction.oB(this.direction), this._properties.localPosition && (VV._properties.localPosition ? VV._properties.localPosition.oB(this._properties.localPosition) : VV._properties.localPosition = this._properties.localPosition.clone()), VV.color.oB(this.color), VV.colorStep.oB(this.colorStep), VV.initialColor.oB(this.initialColor), VV.colorDead.oB(this.colorDead), VV.lifeTime = this.lifeTime, VV.age = this.age, VV._properties.randomCellOffset = this._properties.randomCellOffset, VV.size = this.size, VV.scale.oB(this.scale), VV.angle = this.angle, VV.angularSpeed = this.angularSpeed, VV.particleSystem = this.particleSystem, VV.cellIndex = this.cellIndex, VV.id = this.id, VV._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (VV._properties.currentColorGradient = this._properties.currentColorGradient, VV._properties.currentColor1.oB(this._properties.currentColor1), VV._properties.currentColor2.oB(this._properties.currentColor2)), this._properties.currentSizeGradient && (VV._properties.currentSizeGradient = this._properties.currentSizeGradient, VV._properties.currentSize1 = this._properties.currentSize1, VV._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (VV._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, VV._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, VV._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (VV._properties.currentVelocityGradient = this._properties.currentVelocityGradient, VV._properties.currentVelocity1 = this._properties.currentVelocity1, VV._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (VV._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, VV._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, VV._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (VV._properties.currentDragGradient = this._properties.currentDragGradient, VV._properties.currentDrag1 = this._properties.currentDrag1, VV._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (VV._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, VV._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, VV._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (VV.remapData && this.remapData ? VV.remapData.oB(this.remapData) : VV.remapData = new fV.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (VV._properties.randomNoiseCoordinates1 && VV._properties.randomNoiseCoordinates2 ? (VV._properties.randomNoiseCoordinates1.oB(this._properties.randomNoiseCoordinates1), VV._properties.randomNoiseCoordinates2.oB(this._properties.randomNoiseCoordinates2)) : (VV._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), VV._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), VV.metadata = this.metadata
      }
    }
    EV._Count = 0;
    var OV = PV(44199);
    class FV {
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
      constructor(VV, XV, PV, tV) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = XV, this.Wc = VV, this._scene = PV, this._host = tV, this._activeTargets = [], XV._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Af: this._getCorrectLoopMode()
          }, this._animation.dataType === OV.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = fV.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const VV = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, VV)
        }
        if (this.Wc instanceof Array) {
          let VV = 0;
          for (const XV of this.Wc) this._preparePath(XV, VV), this._getOriginalValues(VV), VV++;
          this._targetIsArray = !0
        } else this._preparePath(this.Wc), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const pV = XV.getEvents();
        if (pV && pV.length > 0)
          for (const fV of pV) this._events.push(fV._clone());
        this._enableBlending = VV && VV.animationPropertiesOverride ? VV.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this._animation.targetPropertyPath;
        if (PV.length > 1) {
          let tV = VV;
          for (let VV = 0; VV < PV.length - 1; VV++) {
            const XV = PV[VV];
            if (tV = tV[XV], void 0 === tV) throw new Error(`Invalid property (${XV}) in property path (${PV.join(".")})`)
          }
          this._targetPath = PV[PV.length - 1], this._activeTargets[XV] = tV
        } else this._targetPath = PV[0], this._activeTargets[XV] = VV;
        if (void 0 === this._activeTargets[XV][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${PV.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Wc instanceof Array) {
            let VV = 0;
            for (const XV of this.Wc) void 0 !== this._originalValue[VV] && this._setValue(XV, this._activeTargets[VV], this._originalValue[VV], -1, VV), VV++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Wc, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let VV = 0; VV < this._events.length; VV++) this._events[VV].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const VV = this._animation.runtimeAnimations.indexOf(this);
        VV > -1 && this._animation.runtimeAnimations.splice(VV, 1)
      }
      setValue(VV, XV) {
        if (this._targetIsArray)
          for (let PV = 0; PV < this.Wc.length; PV++) {
            const tV = this.Wc[PV];
            this._setValue(tV, this._activeTargets[PV], VV, XV, PV)
          } else this._setValue(this.Wc, this._directTarget, VV, XV, 0)
      }
      _getOriginalValues() {
        let VV, XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const PV = this._activeTargets[XV];
        if (OV.e.InheritOriginalValueFromActiveAnimations) {
          const VV = this._scene._activeAnimatables;
          for (let tV = 0; tV < VV.length; tV++) {
            const pV = VV[tV]._runtimeAnimations;
            for (let VV = 0; VV < pV.length; VV++) {
              const tV = pV[VV];
              if (tV !== this && tV._targetPath === this._targetPath)
                for (let VV = 0; VV < tV._activeTargets.length; VV++)
                  if (tV._activeTargets[VV] === PV && void 0 !== tV._originalValue[VV]) return void(tV._originalValue[VV] && tV._originalValue[VV].clone ? this._originalValue[XV] = tV._originalValue[VV].clone() : this._originalValue[XV] = tV._originalValue[VV])
            }
          }
        }
        VV = PV.getLocalMatrix && "_matrix" === this._targetPath ? PV.getLocalMatrix() : PV[this._targetPath], VV && VV.clone ? this._originalValue[XV] = VV.clone() : this._originalValue[XV] = VV
      }
      _registerTargetForLateAnimationBinding(VV, XV) {
        const PV = VV.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(PV), PV._lateAnimationHolders || (PV._lateAnimationHolders = {}), PV._lateAnimationHolders[VV.targetPath] || (PV._lateAnimationHolders[VV.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: XV
        }), VV.isAdditive ? (PV._lateAnimationHolders[VV.targetPath].additiveAnimations.push(VV), PV._lateAnimationHolders[VV.targetPath].totalAdditiveWeight += VV.weight) : (PV._lateAnimationHolders[VV.targetPath].animations.push(VV), PV._lateAnimationHolders[VV.targetPath].totalWeight += VV.weight)
      }
      _setValue(VV, XV, PV, tV, pV) {
        const IV = this._scene._animationWrites,
          SV = this._scene._animationWriteCount++;
        let gV = IV[SV];
        if (gV || (gV = IV[SV] = {
            runtimeAnimation: this,
            target: VV,
            weight: tV,
            additive: !1,
            blendingFactor: 1,
            Yw: !1
          }), gV.runtimeAnimation = this, gV.target = VV, gV.weight = tV, gV.additive = this.isAdditive, gV.Yw = !1, this._currentActiveTarget = XV, this._weight = tV, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const VV = XV[this._targetPath];
            VV.clone ? this._originalBlendValue = VV.clone() : this._originalBlendValue = VV
          }
          this._originalBlendValue.m ? OV.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? fV.b.DecomposeLerpToRef(this._originalBlendValue, PV, this._blendingFactor, this._currentValue) : this._currentValue = fV.b.DecomposeLerp(this._originalBlendValue, PV, this._blendingFactor) : this._currentValue ? fV.b.LerpToRef(this._originalBlendValue, PV, this._blendingFactor, this._currentValue) : this._currentValue = fV.b.Lerp(this._originalBlendValue, PV, this._blendingFactor) : this._currentValue = OV.e._UniversalLerp(this._originalBlendValue, PV, this._blendingFactor);
          const tV = VV && VV.animationPropertiesOverride ? VV.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          gV.blendingFactor = this._blendingFactor, this._blendingFactor += tV
        } else gV.blendingFactor = 1, this._currentValue ? this._currentValue.oB ? this._currentValue.oB(PV) : this._currentValue = PV : this._currentValue = PV?.clone ? PV.clone() : PV; - 1 !== tV ? this._registerTargetForLateAnimationBinding(this, this._originalValue[pV]) : this._animationState.Af === OV.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[pV], XV[this._targetPath]) : XV[this._targetPath] = this._originalValue[pV] + this._currentValue : XV[this._targetPath] = this._currentValue, VV.NtV && VV.NtV(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Wc && this.Wc.animationPropertiesOverride) {
          return "MorphTarget" === this.Wc.getClassName?.() && null == this.Wc._animationPropertiesOverride ? this._animation.Af : this.Wc.animationPropertiesOverride.Af
        }
        return this._animation.Af
      }
      goToFrame(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const PV = this._animation.getKeys();
        VV < PV[0].frame ? VV = PV[0].frame : VV > PV[PV.length - 1].frame && (VV = PV[PV.length - 1].frame);
        const tV = this._events;
        if (tV.length)
          for (let fV = 0; fV < tV.length; fV++) tV[fV].onlyOnce || (tV[fV].isDone = tV[fV].frame < VV);
        this._currentFrame = VV;
        const pV = this._animation._interpolate(VV, this._animationState);
        this.setValue(pV, XV)
      }
      _prepareForSpeedRatioChange(VV) {
        const XV = this._previousElapsedTime * (this._animation.framePerSecond * VV) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - XV
      }
      animate(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const IV = this._animation,
          SV = IV.targetPropertyPath;
        if (!SV || SV.length < 1) return this._stopped = !0, !1;
        let gV, jV = !0;
        const ZV = this._events;
        let cV;
        if (this._coreRuntimeAnimation) cV = PV - XV, gV = this._coreRuntimeAnimation.currentFrame, this._currentFrame = gV, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let fV;
          (XV < this._minFrame || XV > this._maxFrame) && (XV = this._minFrame), (PV < this._minFrame || PV > this._maxFrame) && (PV = this._maxFrame), cV = PV - XV;
          let SV = VV * (IV.framePerSecond * pV) / 1e3 + this._absoluteFrameOffset,
            bV = 0,
            kV = !1;
          const LV = tV && this._animationState.Af === OV.e.ANIMATIONLOOPMODE_YOYO;
          if (LV) {
            const VV = (SV - XV) / cV,
              PV = Math.sin(VV * Math.PI);
            SV = Math.abs(PV) * cV + XV;
            const tV = PV >= 0 ? 1 : -1;
            this._yoyoDirection !== tV && (kV = !0), this._yoyoDirection = tV
          }
          if (this._previousElapsedTime = VV, this._previousAbsoluteFrame = SV, !tV && PV >= XV && (SV >= cV && pV > 0 || SV <= 0 && pV < 0)) jV = !1, bV = IV.evaluate(PV);
          else if (!tV && XV >= PV && (SV <= cV && pV < 0 || SV >= 0 && pV > 0)) jV = !1, bV = IV.evaluate(XV);
          else if (this._animationState.Af !== OV.e.ANIMATIONLOOPMODE_CYCLE) {
            const VV = PV.toString() + XV.toString();
            if (!this._offsetsCache[VV]) {
              this._animationState.repeatCount = 0, this._animationState.Af = OV.e.ANIMATIONLOOPMODE_CYCLE;
              const tV = IV._interpolate(XV, this._animationState),
                pV = IV._interpolate(PV, this._animationState);
              switch (this._animationState.Af = this._getCorrectLoopMode(), IV.dataType) {
                case OV.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[VV] = pV - tV;
                  break;
                case OV.e.ANIMATIONTYPE_QUATERNION:
                case OV.e.ANIMATIONTYPE_VECTOR3:
                case OV.e.ANIMATIONTYPE_VECTOR2:
                case OV.e.ANIMATIONTYPE_SIZE:
                case OV.e.ANIMATIONTYPE_COLOR3:
                case OV.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[VV] = pV.subtract(tV)
              }
              this._highLimitsCache[VV] = pV
            }
            bV = this._highLimitsCache[VV], fV = this._offsetsCache[VV]
          }
          if (void 0 === fV) switch (IV.dataType) {
            case OV.e.ANIMATIONTYPE_FLOAT:
              fV = 0;
              break;
            case OV.e.ANIMATIONTYPE_QUATERNION:
              fV = OV.m;
              break;
            case OV.e.ANIMATIONTYPE_VECTOR3:
              fV = OV.s;
              break;
            case OV.e.ANIMATIONTYPE_VECTOR2:
              fV = OV.p;
              break;
            case OV.e.ANIMATIONTYPE_SIZE:
              fV = OV.n;
              break;
            case OV.e.ANIMATIONTYPE_COLOR3:
              fV = OV.i;
              break;
            case OV.e.ANIMATIONTYPE_COLOR4:
              fV = OV.l
          }
          const TV = this._host ? this._host.syncRoot : null;
          let wV, nV = this._playbackFrames,
            eV = !1;
          if (TV) {
            const VV = TV.toFrame - TV.fromFrame,
              PV = TV.masterFrame,
              tV = (PV - TV.fromFrame) / VV;
            gV = XV + cV * tV;
            const pV = TV.getAnimations()[0];
            if (pV && 0 !== VV) {
              const VV = cV * tV,
                XV = pV._playbackTo - pV._playbackFrom;
              if (0 !== XV && pV._playbackFrom <= TV.fromFrame && pV._playbackTo >= TV.toFrame) {
                nV = cV * Math.round((pV._playbackFrames - (pV._currentFrame - pV._playbackFrom)) / XV) + VV
              } else eV = (PV - this._playbackSyncMasterFrame) * (pV._playbackFrames - this._playbackSyncMasterPlayed) < 0, nV = VV;
              eV = eV || pV._playbackJumped, this._playbackSyncMasterPlayed = pV._playbackFrames, this._playbackSyncMasterFrame = PV
            }
          } else gV = SV > 0 && XV > PV || SV < 0 && XV < PV ? jV && 0 !== cV ? PV + SV % cV : XV : jV && 0 !== cV ? XV + SV % cV : PV;
          if (!LV && (pV > 0 && this.currentFrame > gV || pV < 0 && this.currentFrame < gV) || LV && kV) {
            this._onLoop();
            for (let VV = 0; VV < ZV.length; VV++) ZV[VV].onlyOnce || (ZV[VV].isDone = !1);
            this._animationState.key = pV > 0 ? 0 : IV.getKeys().length - 1
          }
          if (this._currentFrame = gV, this._animationState.repeatCount = 0 === cV ? 0 : SV / cV | 0, this._animationState.highLimitValue = bV, this._animationState.offsetValue = fV, this._playbackFrom = XV, this._playbackTo = PV, this._playbackJumped = eV, this._playbackSyncRoot = TV, TV) wV = nV;
          else if (jV) wV = LV ? gV === XV && SV === PV ? cV : gV - XV : SV;
          else {
            const VV = 0 !== cV ? Math.floor(this._playbackFrames / cV) : 0;
            wV = (gV === PV ? VV + 1 : VV) * cV
          }
          this._playbackFrames = wV, this._playbackProgress = this._animationState.Af === OV.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? cV : wV
        }
        const bV = IV._interpolate(gV, this._animationState);
        if (this.setValue(bV, fV), ZV.length)
          for (let kV = 0; kV < ZV.length; kV++)
            if (cV >= 0 && gV >= ZV[kV].frame && ZV[kV].frame >= XV || cV < 0 && gV <= ZV[kV].frame && ZV[kV].frame <= XV) {
              const VV = ZV[kV];
              VV.isDone || (VV.onlyOnce && (ZV.splice(kV, 1), kV--), VV.isDone = !0, VV.action(gV))
            } return jV || (this._stopped = !0), jV
      }
    }
    var KV = PV(43247);
    class rV {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(VV) {
        this._weight = -1 !== VV ? Math.min(Math.max(VV, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(VV) {
        for (let XV = 0; XV < this._runtimeAnimations.length; XV++) {
          this._runtimeAnimations[XV]._prepareForSpeedRatioChange(VV)
        }
        this._speedRatio = VV, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          SV = arguments.length > 6 ? arguments[6] : void 0,
          gV = arguments.length > 7 ? arguments[7] : void 0,
          jV = arguments.length > 8 ? arguments[8] : void 0,
          ZV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          cV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = XV, this.fromFrame = PV, this.toFrame = tV, this.loopAnimation = fV, this.onAnimationEnd = SV, this.onAnimationLoop = jV, this.isAdditive = ZV, this.playOrder = cV, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Kc = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new pV.b, this.onAnimationLoopObservable = new pV.b, this._scene = VV, gV && this.appendAnimations(XV, gV), this._speedRatio = IV, VV._activeAnimatables.push(this)
      }
      syncWith(VV) {
        if (this._syncRoot = VV, VV) {
          const VV = this._scene._activeAnimatables.indexOf(this);
          VV > -1 && (this._scene._activeAnimatables.splice(VV, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(VV, XV) {
        for (let PV = 0; PV < XV.length; PV++) {
          const tV = XV[PV],
            pV = new FV(VV, tV, this._scene, this);
          pV._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(pV)
        }
      }
      getAnimationByTargetProperty(VV) {
        const XV = this._runtimeAnimations;
        for (let PV = 0; PV < XV.length; PV++)
          if (XV[PV].animation.targetProperty === VV) return XV[PV].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(VV) {
        const XV = this._runtimeAnimations;
        for (let PV = 0; PV < XV.length; PV++)
          if (XV[PV].animation.targetProperty === VV) return XV[PV];
        return null
      }
      reset() {
        const VV = this._runtimeAnimations;
        for (let XV = 0; XV < VV.length; XV++) VV[XV].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(VV) {
        const XV = this._runtimeAnimations;
        for (let PV = 0; PV < XV.length; PV++) XV[PV].animation.enableBlending = !0, XV[PV].animation.blendingSpeed = VV
      }
      disableBlending() {
        const VV = this._runtimeAnimations;
        for (let XV = 0; XV < VV.length; XV++) VV[XV].animation.enableBlending = !1
      }
      goToFrame(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = this._runtimeAnimations;
        if (PV[0]) {
          const XV = PV[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? PV[0].currentFrame;
          const tV = 0 === this.speedRatio ? 0 : (VV - this._frameToSyncFromJump) / XV * 1e3 / this.speedRatio;
          this._manualJumpDelay = -tV
        }
        for (let tV = 0; tV < PV.length; tV++) PV[tV].goToFrame(VV, XV ? this._weight : -1);
        this._goToFrame = VV
      }
      get paused() {
        return this.Kc
      }
      pause() {
        this.Kc || (this.Kc = !0)
      }
      restart() {
        this.Kc = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (VV || XV) {
          const pV = this._scene._activeAnimatables.indexOf(this);
          if (pV > -1) {
            const fV = this._runtimeAnimations;
            for (let PV = fV.length - 1; PV >= 0; PV--) {
              const tV = fV[PV];
              VV && tV.animation.name != VV || (XV && !XV(tV.target) || (tV.dispose(), fV.splice(PV, 1)))
            }
            0 == fV.length && (PV || this._scene._activeAnimatables.splice(pV, 1), tV || this._raiseOnAnimationEnd())
          }
        } else {
          const VV = this._scene._activeAnimatables.indexOf(this);
          if (VV > -1) {
            PV || this._scene._activeAnimatables.splice(VV, 1);
            const XV = this._runtimeAnimations;
            for (let VV = 0; VV < XV.length; VV++) XV[VV].dispose();
            this._runtimeAnimations.length = 0, tV || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((VV => {
          this.onAnimationEndObservable.add((() => {
            VV(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(VV) {
        if (this.Kc) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = VV), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = VV, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += VV - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !rV.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let XV = !1;
        const PV = this._runtimeAnimations;
        let tV;
        for (tV = 0; tV < PV.length; tV++) {
          const pV = PV[tV].animate(VV - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          XV = XV || pV
        }
        if (this.animationStarted = XV, !XV) {
          if (this.disposeOnEnd)
            for (tV = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(tV, 1), tV = 0; tV < PV.length; tV++) PV[tV].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return XV
      }
    }

    function WV(VV) {
      if (0 === VV.totalWeight && 0 === VV.totalAdditiveWeight) return VV.originalValue;
      let XV = 1;
      const PV = fV.l.hL[0],
        tV = fV.l.hL[1],
        pV = fV.l.Quaternion[0];
      let IV = 0;
      const SV = VV.animations[0],
        gV = VV.originalValue;
      let jV, ZV = !1;
      if (VV.totalWeight < 1) jV = 1 - VV.totalWeight, gV.decompose(tV, pV, PV);
      else {
        if (IV = 1, XV = VV.totalWeight, jV = SV.weight / XV, 1 == jV) {
          if (!VV.totalAdditiveWeight) return SV.currentValue;
          ZV = !0
        }
        SV.currentValue.decompose(tV, pV, PV)
      }
      if (!ZV) {
        tV.scaleInPlace(jV), PV.scaleInPlace(jV), pV.scaleInPlace(jV);
        for (let SV = IV; SV < VV.animations.length; SV++) {
          const IV = VV.animations[SV];
          if (0 === IV.weight) continue;
          jV = IV.weight / XV;
          const gV = fV.l.hL[2],
            ZV = fV.l.hL[3],
            cV = fV.l.Quaternion[1];
          IV.currentValue.decompose(ZV, cV, gV), ZV.scaleAndAddToRef(jV, tV), cV.scaleAndAddToRef(fV.f.Dot(pV, cV) > 0 ? jV : -jV, pV), gV.scaleAndAddToRef(jV, PV)
        }
        pV.normalize()
      }
      for (let bV = 0; bV < VV.additiveAnimations.length; bV++) {
        const XV = VV.additiveAnimations[bV];
        if (0 === XV.weight) continue;
        const IV = fV.l.hL[2],
          SV = fV.l.hL[3],
          gV = fV.l.Quaternion[1];
        XV.currentValue.decompose(SV, gV, IV), SV.multiplyToRef(tV, SV), fV.o.LerpToRef(tV, SV, XV.weight, tV), pV.multiplyToRef(gV, gV), fV.f.SlerpToRef(pV, gV, XV.weight, pV), IV.scaleAndAddToRef(XV.weight, PV)
      }
      const cV = SV ? SV._animationState.workValue : fV.l.Matrix[0].clone();
      return fV.b.ComposeToRef(tV, pV, PV, cV), cV
    }

    function dV(VV, XV) {
      if (0 === VV.totalWeight && 0 === VV.totalAdditiveWeight) return XV;
      const PV = VV.animations[0],
        tV = VV.originalValue;
      let pV = XV;
      if (0 === VV.totalWeight && VV.totalAdditiveWeight > 0) pV.oB(tV);
      else if (1 === VV.animations.length) {
        if (fV.f.SlerpToRef(tV, PV.currentValue, Math.min(1, VV.totalWeight), pV), 0 === VV.totalAdditiveWeight) return pV
      } else if (VV.animations.length > 1) {
        let PV, IV, SV = 1;
        if (VV.totalWeight < 1) {
          const XV = 1 - VV.totalWeight;
          PV = [], IV = [], PV.push(tV), IV.push(XV)
        } else {
          if (2 === VV.animations.length && (fV.f.SlerpToRef(VV.animations[0].currentValue, VV.animations[1].currentValue, VV.animations[1].weight / VV.totalWeight, XV), 0 === VV.totalAdditiveWeight)) return XV;
          PV = [], IV = [], SV = VV.totalWeight
        }
        for (let XV = 0; XV < VV.animations.length; XV++) {
          const tV = VV.animations[XV];
          PV.push(tV.currentValue), IV.push(tV.weight / SV)
        }
        let gV = 0;
        for (let VV = 0; VV < PV.length;) VV ? (gV += IV[VV], fV.f.SlerpToRef(pV, PV[VV], IV[VV] / gV, pV), VV++) : (fV.f.SlerpToRef(PV[VV], PV[VV + 1], IV[VV + 1] / (IV[VV] + IV[VV + 1]), XV), pV = XV, gV = IV[VV] + IV[VV + 1], VV += 2)
      }
      for (let IV = 0; IV < VV.additiveAnimations.length; IV++) {
        const XV = VV.additiveAnimations[IV];
        0 !== XV.weight && (pV.multiplyToRef(XV.currentValue, fV.l.Quaternion[0]), fV.f.SlerpToRef(pV, fV.l.Quaternion[0], XV.weight, pV))
      }
      return pV
    }

    function aV(VV, XV) {
      XV && (XV.prototype.copyAnimationRange = function(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new OV.e(this.name, "_matrix", VV.animations[0].framePerSecond, OV.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const fV = VV.animations[0].getRange(XV);
        if (!fV) return !1;
        const IV = fV.from,
          SV = fV.to,
          gV = VV.animations[0].getKeys(),
          jV = VV.length,
          ZV = VV.getParent(),
          cV = this.getParent(),
          bV = tV && ZV && jV && this.length && jV !== this.length,
          kV = bV && cV && ZV ? cV.length / ZV.length : 1,
          LV = tV && !cV && pV && (1 !== pV.x || 1 !== pV.y || 1 !== pV.z),
          TV = this.animations[0].getKeys();
        let wV, nV, eV;
        for (let sV = 0, YV = gV.length; sV < YV; sV++) wV = gV[sV], wV.frame >= IV && wV.frame <= SV && (tV ? (eV = wV.value.clone(), bV ? (nV = eV.getTranslation(), eV.setTranslation(nV.scaleInPlace(kV))) : LV && pV ? (nV = eV.getTranslation(), eV.setTranslation(nV.multiplyInPlace(pV))) : eV = wV.value) : eV = wV.value, TV.push({
          frame: wV.frame + PV,
          value: eV
        }));
        return this.animations[0].createRange(XV, IV + PV, SV + PV), !0
      }), VV && (VV.prototype._animate = function(VV) {
        const XV = this._animationWrites,
          PV = this._animationWriteCount;
        let tV = 0;
        for (let fV = this._animationStepWriteCount; fV < PV; fV++) {
          const VV = XV[fV];
          VV.Yw && -1 === VV.weight || (VV.Yw = !0, XV[fV] = XV[tV], XV[tV] = VV, tV++)
        }
        for (let fV = tV; fV < PV; fV++) {
          const VV = XV[fV];
          VV.runtimeAnimation = null, VV.target = null
        }
        if (this._animationWriteCount = tV, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const pV = KV.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = pV
        }
        this.deltaTime = void 0 !== VV ? VV : this.useConstantAnimationDeltaTime ? 16 : (pV - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = pV;
        const IV = this._activeAnimatables;
        if (0 === IV.length) return;
        this._animationTime += this.deltaTime;
        const SV = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let fV = 0; fV < IV.length; fV++) {
          const VV = IV[fV];
          !VV._animate(SV) && VV.disposeOnEnd && fV--
        }! function(VV) {
          if (VV._registeredForLateAnimationBindings.length) {
            for (let XV = 0; XV < VV._registeredForLateAnimationBindings.length; XV++) {
              const PV = VV._registeredForLateAnimationBindings.data[XV];
              for (const VV in PV._lateAnimationHolders) {
                const XV = PV._lateAnimationHolders[VV],
                  tV = XV.animations[0],
                  pV = XV.originalValue;
                if (void 0 === pV || null === pV) continue;
                const IV = OV.e.AllowMatrixDecomposeForInterpolation && pV.m;
                let SV = PV[VV];
                if (IV) SV = WV(XV);
                else if (void 0 !== pV.w) SV = dV(XV, SV || fV.f.Identity());
                else {
                  let VV = 0,
                    PV = 1;
                  const fV = tV && tV._animationState.Af === OV.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (XV.totalWeight < 1) SV = fV ? pV.clone ? pV.clone() : pV : tV && pV.scale ? pV.scale(1 - XV.totalWeight) : tV ? pV * (1 - XV.totalWeight) : pV.clone ? pV.clone() : pV;
                  else if (tV) {
                    PV = XV.totalWeight;
                    const IV = tV.weight / PV;
                    SV = 1 !== IV ? tV.currentValue.scale ? tV.currentValue.scale(IV) : tV.currentValue * IV : (XV.animations.length > 1 || XV.additiveAnimations.length > 0) && tV.currentValue.clone ? tV.currentValue.clone() : tV.currentValue, fV && (SV.addToRef ? SV.addToRef(pV, SV) : SV += pV), VV = 1
                  }
                  for (let tV = VV; tV < XV.animations.length; tV++) {
                    const VV = XV.animations[tV],
                      pV = VV.weight / PV;
                    pV && (VV.currentValue.scaleAndAddToRef ? VV.currentValue.scaleAndAddToRef(pV, SV) : SV += VV.currentValue * pV)
                  }
                  for (let tV = 0; tV < XV.additiveAnimations.length; tV++) {
                    const VV = XV.additiveAnimations[tV],
                      PV = VV.weight;
                    PV && (VV.currentValue.scaleAndAddToRef ? VV.currentValue.scaleAndAddToRef(PV, SV) : SV += VV.currentValue * PV)
                  }
                }
                PV[VV] = SV
              }
              PV._lateAnimationHolders = {}
            }
            VV._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, VV.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((VV, XV) => VV.playOrder - XV.playOrder))
      }, VV.prototype.beginWeightedAnimation = function(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 ? arguments[7] : void 0,
          gV = arguments.length > 8 ? arguments[8] : void 0,
          jV = arguments.length > 9 ? arguments[9] : void 0,
          ZV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const cV = this.beginAnimation(VV, XV, PV, pV, fV, IV, SV, !1, gV, jV, ZV);
        return cV.weight = tV, cV
      }, VV.prototype.beginAnimation = function(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          gV = arguments.length > 8 ? arguments[8] : void 0,
          jV = arguments.length > 9 ? arguments[9] : void 0,
          ZV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (pV < 0) {
          const VV = XV;
          XV = PV, PV = VV, pV = -pV
        }
        XV > PV && (pV = -pV), SV && this.stopAnimation(VV, void 0, gV), IV || (IV = new rV(this, VV, XV, PV, tV, pV, fV, void 0, jV, ZV));
        const cV = !gV || gV(VV);
        if (VV.animations && cV && IV.appendAnimations(VV, VV.animations), VV.getAnimatables) {
          const ZV = VV.getAnimatables();
          for (let VV = 0; VV < ZV.length; VV++) this.beginAnimation(ZV[VV], XV, PV, tV, pV, fV, IV, SV, gV, jV)
        }
        return IV.reset(), IV
      }, VV.prototype.beginHierarchyAnimation = function(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 ? arguments[7] : void 0,
          gV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          jV = arguments.length > 9 ? arguments[9] : void 0,
          ZV = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const cV = VV.getDescendants(XV),
          bV = [];
        bV.push(this.beginAnimation(VV, PV, tV, pV, fV, IV, SV, gV, jV, void 0, ZV));
        for (const kV of cV) bV.push(this.beginAnimation(kV, PV, tV, pV, fV, IV, SV, gV, jV, void 0, ZV));
        return bV
      }, VV.prototype.beginDirectAnimation = function(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (fV < 0) {
          const VV = PV;
          PV = tV, tV = VV, fV = -fV
        }
        PV > tV && (fV = -fV);
        return new rV(this, VV, PV, tV, pV, fV, arguments.length > 6 ? arguments[6] : void 0, XV, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, VV.prototype.beginDirectHierarchyAnimation = function(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        let jV = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const ZV = VV.getDescendants(XV),
          cV = [];
        cV.push(this.beginDirectAnimation(VV, PV, tV, pV, fV, IV, SV, gV, jV));
        for (const bV of ZV) cV.push(this.beginDirectAnimation(bV, PV, tV, pV, fV, IV, SV, gV, jV));
        return cV
      }, VV.prototype.getAnimatableByTarget = function(VV) {
        for (let XV = 0; XV < this._activeAnimatables.length; XV++)
          if (this._activeAnimatables[XV].target === VV) return this._activeAnimatables[XV];
        return null
      }, VV.prototype.getAllAnimatablesByTarget = function(VV) {
        const XV = [];
        for (let PV = 0; PV < this._activeAnimatables.length; PV++) this._activeAnimatables[PV].target === VV && XV.push(this._activeAnimatables[PV]);
        return XV
      }, VV.prototype.stopAnimation = function(VV, XV, PV) {
        const tV = this.getAllAnimatablesByTarget(VV);
        for (const pV of tV) pV.stop(XV, PV)
      }, VV.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let VV = 0; VV < this._activeAnimatables.length; VV++) this._activeAnimatables[VV].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const VV of this.animationGroups) VV.stop()
      })
    }
    rV.ProcessPausedAnimatables = !1;
    var iV, zV = PV(39982),
      uV = PV(43549),
      vV = PV(43221);
    class DV extends uV.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(VV) {
        (VV.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.oB(VV), this._markAsDirtyAndDecompose())
      }
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(VV, XV.xJ(), !1), this.name = VV, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = XV, this._localMatrix = tV?.clone() ?? fV.b.Identity(), this._restMatrix = pV ?? this._localMatrix.clone(), this._bindMatrix = IV ?? this._localMatrix.clone(), this._index = SV, this._absoluteMatrix = new fV.b, this._absoluteBindMatrix = new fV.b, this._absoluteInverseBindMatrix = new fV.b, this._finalMatrix = new fV.b, XV.bones.push(this), this.setParent(PV, !1), this._updateAbsoluteBindMatrices()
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
      set parent(VV) {
        this.setParent(VV)
      }
      setParent(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== VV) {
          if (this.parent) {
            const VV = this.parent.children.indexOf(this); - 1 !== VV && this.parent.children.splice(VV, 1)
          }
          this._parentNode = VV, this.parent && this.parent.children.push(this), XV && this._updateAbsoluteBindMatrices(), this.NtV()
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
      setRestMatrix(VV) {
        this._restMatrix.oB(VV)
      }
      setRestPose(VV) {
        this.setRestMatrix(VV)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(VV) {
        this.JXV(VV)
      }
      setBindPose(VV) {
        this.setBindMatrix(VV)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const VV = fV.l.hL[0],
            XV = fV.l.Quaternion[0],
            PV = fV.l.hL[1];
          this.getRestMatrix().decompose(VV, XV, PV), this._linkedTransformNode.position.oB(PV), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? fV.f.Identity(), this._linkedTransformNode.rotationQuaternion.oB(XV), this._linkedTransformNode.Ec.oB(VV)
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
      linkTransformNode(VV) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = VV, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.StV
      }
      set position(VV) {
        this._decompose(), this.StV.oB(VV), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(VV) {
        this.setRotation(VV)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(VV) {
        this.setRotationQuaternion(VV)
      }
      get Ec() {
        return this.getScale()
      }
      set Ec(VV) {
        this.setScale(VV)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = fV.o.Zero(), this._localRotation = fV.f.Zero(), this.StV = fV.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.StV))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, fV.b.ComposeToRef(this._localScaling, this._localRotation, this.StV, this._localMatrix)) : this._needToCompose = !1)
      }
      JXV(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.oB(VV), XV && this._updateAbsoluteBindMatrices(), PV ? this._matrix = VV : this.NtV()
      }
      _updateAbsoluteBindMatrices(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (VV || (VV = this._bindMatrix), this.parent ? VV.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.oB(VV), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), XV)
          for (let PV = 0; PV < this.children.length; PV++) this.children[PV]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      NtV() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.NtV(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.NtV(), this._needToDecompose = !0
      }
      _updatePosition(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const pV = this.getLocalMatrix();
        if (0 == XV) tV ? (pV.addAtIndex(12, VV.x), pV.addAtIndex(13, VV.y), pV.addAtIndex(14, VV.z)) : pV.setTranslationFromFloats(VV.x, VV.y, VV.z);
        else {
          const XV = DV._TmpMats[0],
            IV = DV._TmpVecs[0];
          this.parent ? (XV.oB(this.parent.getAbsoluteMatrix()), PV && XV.multiplyToRef(PV.getWorldMatrix(), XV)) : fV.b.IdentityToRef(XV), tV && XV.setTranslationFromFloats(0, 0, 0), XV.invert(), fV.o.TransformCoordinatesToRef(VV, XV, IV), tV ? (pV.addAtIndex(12, IV.x), pV.addAtIndex(13, IV.y), pV.addAtIndex(14, IV.z)) : pV.setTranslationFromFloats(IV.x, IV.y, IV.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(VV, XV, PV, !0)
      }
      setPosition(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(VV, XV, PV, !1)
      }
      setAbsolutePosition(VV, XV) {
        this.setPosition(VV, 1, XV)
      }
      scale(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pV = this.getLocalMatrix(),
          IV = DV._TmpMats[0];
        fV.b.ScalingToRef(VV, XV, PV, IV), IV.multiplyToRef(pV, pV), IV.invert();
        for (const fV of this.children) {
          const tV = fV.getLocalMatrix();
          tV.multiplyToRef(IV, tV), tV.multiplyAtIndex(12, VV), tV.multiplyAtIndex(13, XV), tV.multiplyAtIndex(14, PV), fV._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), tV)
          for (const fV of this.children) fV.scale(VV, XV, PV, tV)
      }
      setScale(VV) {
        this._decompose(), this._localScaling.oB(VV), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(VV) {
        this._decompose(), VV.oB(this._localScaling)
      }
      setYawPitchRoll(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === tV) {
          const IV = DV._TmpQuat;
          return fV.f.RotationYawPitchRollToRef(VV, XV, PV, IV), void this.setRotationQuaternion(IV, tV, pV)
        }
        const IV = DV._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(IV, pV)) return;
        const SV = DV._TmpMats[1];
        fV.b.RotationYawPitchRollToRef(VV, XV, PV, SV), IV.multiplyToRef(SV, SV), this._rotateWithMatrix(SV, tV, pV)
      }
      rotate(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        const pV = DV._TmpMats[0];
        pV.setTranslationFromFloats(0, 0, 0), fV.b.RotationAxisToRef(VV, XV, pV), this._rotateWithMatrix(pV, PV, tV)
      }
      setAxisAngle(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === PV) {
          const pV = DV._TmpQuat;
          return fV.f.RotationAxisToRef(VV, XV, pV), void this.setRotationQuaternion(pV, PV, tV)
        }
        const pV = DV._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pV, tV)) return;
        const IV = DV._TmpMats[1];
        fV.b.RotationAxisToRef(VV, XV, IV), pV.multiplyToRef(IV, IV), this._rotateWithMatrix(IV, PV, tV)
      }
      setRotation(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(VV.y, VV.x, VV.z, XV, PV)
      }
      setRotationQuaternion(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === XV) return this._decompose(), this._localRotation.oB(VV), void this._markAsDirtyAndCompose();
        const tV = DV._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tV, PV)) return;
        const pV = DV._TmpMats[1];
        fV.b.FromQuaternionToRef(VV, pV), tV.multiplyToRef(pV, pV), this._rotateWithMatrix(pV, XV, PV)
      }
      setRotationMatrix(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === XV) {
          const tV = DV._TmpQuat;
          return fV.f.FromRotationMatrixToRef(VV, tV), void this.setRotationQuaternion(tV, XV, PV)
        }
        const tV = DV._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(tV, PV)) return;
        const pV = DV._TmpMats[1];
        pV.oB(VV), tV.multiplyToRef(VV, pV), this._rotateWithMatrix(pV, XV, PV)
      }
      _rotateWithMatrix(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = this.getLocalMatrix(),
          pV = tV.m[12],
          fV = tV.m[13],
          IV = tV.m[14],
          SV = this.getParent(),
          gV = DV._TmpMats[3],
          jV = DV._TmpMats[4];
        SV && 1 == XV ? (PV ? (gV.oB(PV.getWorldMatrix()), SV.getAbsoluteMatrix().multiplyToRef(gV, gV)) : gV.oB(SV.getAbsoluteMatrix()), jV.oB(gV), jV.invert(), tV.multiplyToRef(gV, tV), tV.multiplyToRef(VV, tV), tV.multiplyToRef(jV, tV)) : 1 == XV && PV ? (gV.oB(PV.getWorldMatrix()), jV.oB(gV), jV.invert(), tV.multiplyToRef(gV, tV), tV.multiplyToRef(VV, tV), tV.multiplyToRef(jV, tV)) : tV.multiplyToRef(VV, tV), tV.setTranslationFromFloats(pV, fV, IV), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(VV, XV) {
        const PV = DV._TmpMats[2];
        return VV.oB(this.getAbsoluteMatrix()), XV ? (VV.multiplyToRef(XV.getWorldMatrix(), VV), fV.b.ScalingToRef(XV.Ec.x, XV.Ec.y, XV.Ec.z, PV)) : fV.b.IdentityToRef(PV), VV.invert(), !isNaN(VV.m[0]) && (PV.multiplyAtIndex(0, this._scalingDeterminant), VV.multiplyToRef(PV, VV), !0)
      }
      jU() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.o.Zero();
        return this.getPositionToRef(VV, XV, PV), PV
      }
      getPositionToRef() {
        let VV = arguments.length > 1 ? arguments[1] : void 0,
          XV = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const VV = this.getLocalMatrix();
          XV.x = VV.m[12], XV.y = VV.m[13], XV.z = VV.m[14]
        } else {
          const PV = DV._TmpMats[0].oB(this.getAbsoluteMatrix());
          VV && PV.multiplyToRef(VV.getWorldMatrix(), PV), XV.x = PV.m[12], XV.y = PV.m[13], XV.z = PV.m[14]
        }
      }
      getAbsolutePosition() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const XV = fV.o.Zero();
        return this.getPositionToRef(1, VV, XV), XV
      }
      getAbsolutePositionToRef(VV, XV) {
        this.getPositionToRef(1, VV, XV)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.oB(this._localMatrix);
          const VV = this._skeleton.getPoseMatrix();
          VV && this._absoluteMatrix.multiplyToRef(VV, this._absoluteMatrix)
        }
        const VV = this.children,
          XV = VV.length;
        for (let PV = 0; PV < XV; PV++) VV[PV].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      SVV(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.o.Zero();
        return this.getDirectionToRef(VV, XV, PV), PV
      }
      getDirectionToRef(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = DV._TmpMats[0].oB(this.getAbsoluteMatrix());
        XV && tV.multiplyToRef(XV.getWorldMatrix(), tV), fV.o.TransformNormalToRef(VV, tV, PV), PV.normalize()
      }
      getRotation() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.o.Zero();
        return this.getRotationToRef(VV, XV, PV), PV
      }
      getRotationToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = DV._TmpQuat;
        this.getRotationQuaternionToRef(VV, XV, tV), tV.toEulerAnglesToRef(PV)
      }
      getRotationQuaternion() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.f.Identity();
        return this.getRotationQuaternionToRef(VV, XV, PV), PV
      }
      getRotationQuaternionToRef() {
        let VV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XV = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), XV.oB(this._localRotation);
        else {
          const PV = DV._TmpMats[0],
            tV = this.getAbsoluteMatrix();
          VV ? tV.multiplyToRef(VV.getWorldMatrix(), PV) : PV.oB(tV), PV.multiplyAtIndex(0, this._scalingDeterminant), PV.multiplyAtIndex(1, this._scalingDeterminant), PV.multiplyAtIndex(2, this._scalingDeterminant), PV.decompose(void 0, XV, void 0)
        }
      }
      getRotationMatrix() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 ? arguments[1] : void 0;
        const PV = fV.b.Identity();
        return this.getRotationMatrixToRef(VV, XV, PV), PV
      }
      getRotationMatrixToRef() {
        let VV = arguments.length > 1 ? arguments[1] : void 0,
          XV = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(XV);
        else {
          const PV = DV._TmpMats[0],
            tV = this.getAbsoluteMatrix();
          VV ? tV.multiplyToRef(VV.getWorldMatrix(), PV) : PV.oB(tV), PV.multiplyAtIndex(0, this._scalingDeterminant), PV.multiplyAtIndex(1, this._scalingDeterminant), PV.multiplyAtIndex(2, this._scalingDeterminant), PV.getRotationMatrixToRef(XV)
        }
      }
      getAbsolutePositionFromLocal(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(VV, XV, PV), PV
      }
      getAbsolutePositionFromLocalToRef(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = DV._TmpMats[0].oB(this.getAbsoluteMatrix());
        XV && tV.multiplyToRef(XV.getWorldMatrix(), tV), fV.o.TransformCoordinatesToRef(VV, tV, PV)
      }
      getLocalPositionFromAbsolute(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = fV.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(VV, XV, PV), PV
      }
      getLocalPositionFromAbsoluteToRef(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = DV._TmpMats[0].oB(this.getAbsoluteMatrix());
        XV && tV.multiplyToRef(XV.getWorldMatrix(), tV), tV.invert(), fV.o.TransformCoordinatesToRef(VV, tV, PV)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const VV = this._skeleton.bones.indexOf(this);
        if (-1 !== VV && this._skeleton.bones.splice(VV, 1), this._parentNode && this._parentNode.children) {
          const VV = this._parentNode.children,
            XV = VV.indexOf(this); - 1 !== XV && VV.splice(XV, 1)
        }
        super.dispose()
      }
    }
    DV._TmpVecs = (0, zV.b)(2, fV.o.Zero), DV._TmpQuat = fV.f.Identity(), DV._TmpMats = (0, zV.b)(5, fV.b.Identity), (iV = DV.prototype).copyAnimationRange ?? (iV.copyAnimationRange = (0, vV.j)("Bone", "copyAnimationRange"));
    var BV = PV(43431);
    let QV = !1;
    var oV = PV(43298),
      hV = PV(43645),
      qV = PV(43659),
      GV = PV(43650),
      JV = PV(43465);

    function NV(VV, XV) {
      const PV = (0, kV.RandomRange)(0, 1);
      ZV.e.LerpToRef(XV.color1, XV.color2, PV, VV.color)
    }

    function RV(VV, XV) {
      XV.colorDead.subtractToRef(VV.color, XV._colorDiff), XV._colorDiff.scaleToRef(1 / VV.lifeTime, VV.colorStep)
    }

    function MV(VV, XV) {
      VV._properties.currentColorGradient = XV._colorGradients[0], VV._properties.currentColorGradient.getColorToRef(VV.color), VV._properties.currentColor1.oB(VV.color), XV._colorGradients.length > 1 ? XV._colorGradients[1].getColorToRef(VV._properties.currentColor2) : VV._properties.currentColor2.oB(VV.color)
    }

    function AV(VV, XV) {
      const PV = XV._colorGradients;
      tV.l.GetCurrentGradient(XV._ratio, PV, ((XV, PV, tV) => {
        XV !== VV._properties.currentColorGradient && (VV._properties.currentColor1.oB(VV._properties.currentColor2), PV.getColorToRef(VV._properties.currentColor2), VV._properties.currentColorGradient = XV), ZV.e.LerpToRef(VV._properties.currentColor1, VV._properties.currentColor2, tV, VV.color), VV.color.a < 0 && (VV.color.a = 0)
      }))
    }

    function yV(VV, XV) {
      VV.colorStep.scaleToRef(XV._scaledUpdateSpeed, XV._scaledColorStep), VV.color.addInPlace(XV._scaledColorStep), VV.color.a < 0 && (VV.color.a = 0)
    }

    function xV(VV, XV) {
      tV.l.GetCurrentGradient(XV._ratio, XV._angularSpeedGradients, ((XV, PV, tV) => {
        XV !== VV._properties.currentAngularSpeedGradient && (VV._properties.currentAngularSpeed1 = VV._properties.currentAngularSpeed2, VV._properties.currentAngularSpeed2 = PV.getFactor(), VV._properties.currentAngularSpeedGradient = XV), VV.angularSpeed = (0, kV.Lerp)(VV._properties.currentAngularSpeed1, VV._properties.currentAngularSpeed2, tV)
      }))
    }

    function HV(VV, XV) {
      VV.angle += VV.angularSpeed * XV._scaledUpdateSpeed
    }

    function mV(VV, XV) {
      XV.particleEmitterType.startDirectionFunction(XV._emitterWorldMatrix, VV.direction, VV, XV.isLocal, XV._emitterInverseWorldMatrix)
    }

    function VX(VV, XV) {
      XV.startDirectionFunction(XV._emitterWorldMatrix, VV.direction, VV, XV.isLocal)
    }

    function XX(VV, XV) {
      VV._properties.currentVelocityGradient = XV._velocityGradients[0], VV._properties.currentVelocity1 = VV._properties.currentVelocityGradient.getFactor(), XV._velocityGradients.length > 1 ? VV._properties.currentVelocity2 = XV._velocityGradients[1].getFactor() : VV._properties.currentVelocity2 = VV._properties.currentVelocity1
    }

    function PX(VV, XV) {
      VV._properties.currentLimitVelocityGradient = XV._limitVelocityGradients[0], VV._properties.currentLimitVelocity1 = VV._properties.currentLimitVelocityGradient.getFactor(), XV._limitVelocityGradients.length > 1 ? VV._properties.currentLimitVelocity2 = XV._limitVelocityGradients[1].getFactor() : VV._properties.currentLimitVelocity2 = VV._properties.currentLimitVelocity1
    }

    function tX(VV, XV) {
      tV.l.GetCurrentGradient(XV._ratio, XV._velocityGradients, ((XV, PV, tV) => {
        XV !== VV._properties.currentVelocityGradient && (VV._properties.currentVelocity1 = VV._properties.currentVelocity2, VV._properties.currentVelocity2 = PV.getFactor(), VV._properties.currentVelocityGradient = XV), VV._properties.directionScale *= (0, kV.Lerp)(VV._properties.currentVelocity1, VV._properties.currentVelocity2, tV)
      }))
    }

    function pX(VV, XV) {
      tV.l.GetCurrentGradient(XV._ratio, XV._limitVelocityGradients, ((PV, tV, pV) => {
        PV !== VV._properties.currentLimitVelocityGradient && (VV._properties.currentLimitVelocity1 = VV._properties.currentLimitVelocity2, VV._properties.currentLimitVelocity2 = tV.getFactor(), VV._properties.currentLimitVelocityGradient = PV);
        const fV = (0, kV.Lerp)(VV._properties.currentLimitVelocity1, VV._properties.currentLimitVelocity2, pV);
        VV.direction.length() > fV && VV.direction.scaleInPlace(XV.limitVelocityDamping)
      }))
    }

    function fX(VV) {
      VV.direction.scaleToRef(VV._properties.directionScale, VV._properties.scaledDirection)
    }

    function IX(VV, XV) {
      XV.particleEmitterType.startPositionFunction(XV._emitterWorldMatrix, VV.position, VV, XV.isLocal)
    }

    function SX(VV, XV) {
      XV.startPositionFunction(XV._emitterWorldMatrix, VV.position, VV, XV.isLocal)
    }

    function gX(VV, XV) {
      VV._properties.localPosition ? VV._properties.localPosition.oB(VV.position) : VV._properties.localPosition = VV.position.clone(), fV.o.TransformCoordinatesToRef(VV._properties.localPosition, XV._emitterWorldMatrix, VV.position)
    }

    function jX(VV, XV) {
      XV.isLocal && VV._properties.localPosition ? (VV._properties.localPosition.addInPlace(VV._properties.scaledDirection), fV.o.TransformCoordinatesToRef(VV._properties.localPosition, XV._emitterWorldMatrix, VV.position)) : VV.position.addInPlace(VV._properties.scaledDirection)
    }

    function ZX(VV, XV) {
      VV._properties.currentDragGradient = XV._dragGradients[0], VV._properties.currentDrag1 = VV._properties.currentDragGradient.getFactor(), XV._dragGradients.length > 1 ? VV._properties.currentDrag2 = XV._dragGradients[1].getFactor() : VV._properties.currentDrag2 = VV._properties.currentDrag1
    }

    function cX(VV, XV) {
      tV.l.GetCurrentGradient(XV._ratio, XV._dragGradients, ((XV, PV, tV) => {
        XV !== VV._properties.currentDragGradient && (VV._properties.currentDrag1 = VV._properties.currentDrag2, VV._properties.currentDrag2 = PV.getFactor(), VV._properties.currentDragGradient = XV);
        const pV = (0, kV.Lerp)(VV._properties.currentDrag1, VV._properties.currentDrag2, tV);
        VV._properties.scaledDirection.scaleInPlace(1 - pV)
      }))
    }

    function bX(VV, XV) {
      VV._properties.randomNoiseCoordinates1 && VV._properties.randomNoiseCoordinates2 ? (VV._properties.randomNoiseCoordinates1.IPV(Math.random(), Math.random(), Math.random()), VV._properties.randomNoiseCoordinates2.IPV(Math.random(), Math.random(), Math.random())) : (VV._properties.randomNoiseCoordinates1 = new fV.o(Math.random(), Math.random(), Math.random()), VV._properties.randomNoiseCoordinates2 = new fV.o(Math.random(), Math.random(), Math.random()))
    }

    function kX(VV, XV) {
      const PV = XV._noiseTextureData,
        tV = XV._noiseTextureSize;
      if (PV && tV && VV._properties.randomNoiseCoordinates1 && VV._properties.randomNoiseCoordinates2) {
        const pV = XV._fetchR(VV._properties.randomNoiseCoordinates1.x, VV._properties.randomNoiseCoordinates1.y, tV.width, tV.height, PV),
          IV = XV._fetchR(VV._properties.randomNoiseCoordinates1.z, VV._properties.randomNoiseCoordinates2.x, tV.width, tV.height, PV),
          SV = XV._fetchR(VV._properties.randomNoiseCoordinates2.y, VV._properties.randomNoiseCoordinates2.z, tV.width, tV.height, PV),
          gV = fV.l.hL[0],
          jV = fV.l.hL[1];
        gV.IPV((2 * pV - 1) * XV.noiseStrength.x, (2 * IV - 1) * XV.noiseStrength.y, (2 * SV - 1) * XV.noiseStrength.z), gV.scaleToRef(XV._tempScaledUpdateSpeed, jV), VV.direction.addInPlace(jV)
      }
    }

    function LX(VV, XV) {
      XV.gravity.scaleToRef(XV._tempScaledUpdateSpeed, XV._scaledGravity), VV.direction.addInPlace(XV._scaledGravity)
    }

    function TX(VV, XV) {
      VV.size = (0, kV.RandomRange)(XV.minSize, XV.maxSize), VV.scale.IPV((0, kV.RandomRange)(XV.minScaleX, XV.maxScaleX), (0, kV.RandomRange)(XV.minScaleY, XV.maxScaleY))
    }

    function wX(VV, XV) {
      VV._properties.currentSizeGradient = XV._sizeGradients[0], VV._properties.currentSize1 = VV._properties.currentSizeGradient.getFactor(), VV.size = VV._properties.currentSize1, XV._sizeGradients.length > 1 ? VV._properties.currentSize2 = XV._sizeGradients[1].getFactor() : VV._properties.currentSize2 = VV._properties.currentSize1, VV.scale.IPV((0, kV.RandomRange)(XV.minScaleX, XV.maxScaleX), (0, kV.RandomRange)(XV.minScaleY, XV.maxScaleY))
    }

    function nX(VV, XV) {
      const PV = XV._actualFrame / XV.targetStopDuration;
      tV.l.GetCurrentGradient(PV, XV._startSizeGradients, ((PV, tV, pV) => {
        PV !== XV._currentStartSizeGradient && (XV._currentStartSize1 = XV._currentStartSize2, XV._currentStartSize2 = tV.getFactor(), XV._currentStartSizeGradient = PV);
        const fV = (0, kV.Lerp)(XV._currentStartSize1, XV._currentStartSize2, pV);
        VV.scale.scaleInPlace(fV)
      }))
    }

    function eX(VV, XV) {
      tV.l.GetCurrentGradient(XV._ratio, XV._sizeGradients, ((XV, PV, tV) => {
        XV !== VV._properties.currentSizeGradient && (VV._properties.currentSize1 = VV._properties.currentSize2, VV._properties.currentSize2 = PV.getFactor(), VV._properties.currentSizeGradient = XV), VV.size = (0, kV.Lerp)(VV._properties.currentSize1, VV._properties.currentSize2, tV)
      }))
    }

    function sX(VV, XV) {
      VV.remapData = new fV.r(0, 1, 0, 1)
    }

    function YX(VV, XV) {
      XV._colorRemapGradients && XV._colorRemapGradients.length > 0 && tV.l.GetCurrentGradient(XV._ratio, XV._colorRemapGradients, ((XV, PV, tV) => {
        const pV = (0, kV.Lerp)(XV.factor1, PV.factor1, tV),
          fV = (0, kV.Lerp)(XV.factor2, PV.factor2, tV);
        VV.remapData.x = pV, VV.remapData.y = fV - pV
      })), XV._alphaRemapGradients && XV._alphaRemapGradients.length > 0 && tV.l.GetCurrentGradient(XV._ratio, XV._alphaRemapGradients, ((XV, PV, tV) => {
        const pV = (0, kV.Lerp)(XV.factor1, PV.factor1, tV),
          fV = (0, kV.Lerp)(XV.factor2, PV.factor2, tV);
        VV.remapData.z = pV, VV.remapData.w = fV - pV
      }))
    }

    function UX(VV, XV) {
      const PV = (0, kV.Clamp)(XV._actualFrame / XV.targetStopDuration);
      tV.l.GetCurrentGradient(PV, XV._lifeTimeGradients, ((XV, tV) => {
        const pV = XV,
          fV = tV,
          IV = pV.getFactor(),
          SV = fV.getFactor(),
          gV = (PV - pV.gradient) / (fV.gradient - pV.gradient);
        VV.lifeTime = (0, kV.Lerp)(IV, SV, gV)
      })), XV._emitPower = (0, kV.RandomRange)(XV.minEmitPower, XV.maxEmitPower)
    }

    function CX(VV, XV) {
      VV.lifeTime = (0, kV.RandomRange)(XV.minLifeTime, XV.maxLifeTime), XV._emitPower = (0, kV.RandomRange)(XV.minEmitPower, XV.maxEmitPower)
    }

    function lX(VV, XV) {
      0 === XV._emitPower ? (VV._properties.initialDirection ? VV._properties.initialDirection.oB(VV.direction) : VV._properties.initialDirection = VV.direction.clone(), VV.direction.set(0, 0, 0)) : (VV._properties.initialDirection = null, VV.direction.scaleInPlace(XV._emitPower)), VV.direction.addInPlace(XV._inheritedVelocityOffset)
    }

    function EX(VV, XV) {
      VV.angularSpeed = (0, kV.RandomRange)(XV.minAngularSpeed, XV.maxAngularSpeed), VV.angle = (0, kV.RandomRange)(XV.minInitialRotation, XV.maxInitialRotation)
    }

    function OX(VV, XV) {
      VV._properties.currentAngularSpeedGradient = XV._angularSpeedGradients[0], VV.angularSpeed = VV._properties.currentAngularSpeedGradient.getFactor(), VV._properties.currentAngularSpeed1 = VV.angularSpeed, XV._angularSpeedGradients.length > 1 ? VV._properties.currentAngularSpeed2 = XV._angularSpeedGradients[1].getFactor() : VV._properties.currentAngularSpeed2 = VV._properties.currentAngularSpeed1, VV.angle = (0, kV.RandomRange)(XV.minInitialRotation, XV.maxInitialRotation)
    }

    function FX(VV, XV) {
      VV._properties.initialStartSpriteCellId = XV.startSpriteCellID, VV._properties.initialEndSpriteCellId = XV.endSpriteCellID, VV._properties.initialSpriteCellLoop = XV.spriteCellLoop
    }

    function KX(VV, XV) {
      VV.previousItem = XV.previousItem, VV.nextItem = XV, XV.previousItem && (XV.previousItem.nextItem = VV), XV.previousItem = VV
    }

    function rX(VV, XV) {
      VV.previousItem = XV, VV.nextItem = XV.nextItem, XV.nextItem && (XV.nextItem.previousItem = VV), XV.nextItem = VV
    }

    function WX(VV) {
      VV.previousItem && (VV.previousItem.nextItem = VV.nextItem), VV.nextItem && (VV.nextItem.previousItem = VV.previousItem)
    }
    var dX = PV(43689);
    class aX extends CV {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(VV) {
        this._startDirectionFunction !== VV && (this._startDirectionFunction = VV, this._directionCreation.process = VV ? VX : mV)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(VV) {
        this._startPositionFunction !== VV && (this._startPositionFunction = VV, this._positionCreation.process = VV ? SX : IX)
      }
      set onDispose(VV) {
        this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
      }
      get WK() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(VV) {
        this._useRampGradients !== VV && (this._useRampGradients = VV, this._resetEffect(), VV ? (this._rampCreation = {
          process: sX,
          previousItem: null,
          nextItem: null
        }, rX(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: YX,
          previousItem: null,
          nextItem: null
        }, rX(this._remapGradientProcessing, this._gravityProcessing))) : (WX(this._rampCreation), WX(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(VV) {
        this._isLocal !== VV && (this._isLocal = VV, VV ? (this._isLocalCreation = {
          process: gX,
          previousItem: null,
          nextItem: null
        }, rX(this._isLocalCreation, this._positionCreation)) : WX(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(VV) {
        this._animationSheetEnabled !== VV && (this._animationSheetEnabled = VV, VV ? (this._sheetCreation = {
          process: FX,
          previousItem: null,
          nextItem: null
        }, rX(this._sheetCreation, this._colorDeadCreation)) : WX(this._sheetCreation), this._reset())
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[VV]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[VV] ?? this._customWrappers[0]
      }
      setCustomEffect(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[XV] = new hV.e(this._engine), this._customWrappers[XV].effect = VV, this._customWrappers[XV].drawContext && (this._customWrappers[XV].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new pV.b), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(VV) {
        if (this.noiseTexture !== VV) {
          if (this._noiseTexture = VV, !VV) return WX(this._noiseCreation), void WX(this._noiseProcessing);
          this._noiseCreation = {
            process: bX,
            previousItem: null,
            nextItem: null
          }, rX(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: kX,
            previousItem: null,
            nextItem: null
          }, rX(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          jV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        QV || (QV = !0, aV(BV.f, DV)), (0, oV.d)(), super(VV), this._emitterInverseWorldMatrix = fV.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new fV.o, this.HJ = new pV.b, this.onStoppedObservable = new pV.b, this.onStartedObservable = new pV.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new ZV.e(0, 0, 0, 0), this._colorDiff = new ZV.e(0, 0, 0, 0), this._scaledGravity = fV.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = VV => {}, this.recycleParticle = VV => {
          const XV = this._particles.pop();
          XV !== VV && XV.copyTo(VV), XV.metadata = null, this._stockParticles.push(XV)
        }, this._createParticle = () => {
          let VV;
          return 0 !== this._stockParticles.length ? (VV = this._stockParticles.pop(), VV._reset()) : VV = new EV(this), this._prepareParticle(VV), VV
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = XV, this._epsilon = SV, PV && "Scene" !== PV.getClassName() ? (this._engine = PV, this.defaultProjectionMatrix = fV.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = PV || gV.c.LastCreatedScene, this._engine = this._scene.QL(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.uF.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: CX,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: IX,
          previousItem: null,
          nextItem: null
        }, rX(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: mV,
          previousItem: null,
          nextItem: null
        }, rX(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: lX,
          previousItem: null,
          nextItem: null
        }, rX(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: TX,
          previousItem: null,
          nextItem: null
        }, rX(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: EX,
          previousItem: null,
          nextItem: null
        }, rX(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: NV,
          previousItem: null,
          nextItem: null
        }, rX(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: RV,
          previousItem: null,
          nextItem: null
        }, rX(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, jV || (this._colorProcessing = {
          process: yV,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: HV,
          previousItem: null,
          nextItem: null
        }, rX(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: fX,
          previousItem: null,
          nextItem: null
        }, rX(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: jX,
          previousItem: null,
          nextItem: null
        }, rX(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: LX,
          previousItem: null,
          nextItem: null
        }, rX(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = IV, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new hV.e(this._engine)
        }, this._customWrappers[0].effect = tV, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new cV.d, this.updateFunction = VV => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((VV => {
            this._noiseTextureData = VV
          })));
          const XV = VV === this._particles;
          for (let PV = 0; PV < VV.length; PV++) {
            const tV = VV[PV];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const pV = tV.age;
            if (tV.age += this._tempScaledUpdateSpeed, tV.age > tV.lifeTime) {
              const VV = tV.age - pV,
                XV = tV.lifeTime - pV;
              this._tempScaledUpdateSpeed = XV * this._tempScaledUpdateSpeed / VV, tV.age = tV.lifeTime
            }
            this._ratio = tV.age / tV.lifeTime, tV._properties.directionScale = this._tempScaledUpdateSpeed;
            let fV = this._updateQueueStart;
            for (; fV;) fV.process(tV, this), fV = fV.nextItem;
            if (this._isAnimationSheetEnabled && !jV && tV.updateCellIndex(), tV._inheritParticleInfoToSubEmitters(), tV.age >= tV.lifeTime) {
              if (this._emitFromParticle(tV), tV._properties.attachedSubEmitters) {
                for (const VV of tV._properties.attachedSubEmitters) VV.particleSystem.disposeOnStop = !0, VV.particleSystem.stop();
                tV._properties.attachedSubEmitters = null
              }
              this.recycleParticle(tV), XV && PV--
            } else;
          }
        }
      }
      serialize(VV) {
        throw new Error("Method not implemented.")
      }
      clone(VV, XV) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = UX : this._lifeTimeCreation.process = CX
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: nX,
          previousItem: null,
          nextItem: null
        }, rX(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (WX(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(VV) {
        this.targetStopDuration !== VV && (this._targetStopDuration = VV, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(VV, XV, PV) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, VV, XV, PV), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(VV) {
        return this._removeFactorGradient(this._lifeTimeGradients, VV), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(VV, XV, PV) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = wX, this._sizeGradientProcessing = {
          process: eX,
          previousItem: null,
          nextItem: null
        }, KX(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, VV, XV, PV), this
      }
      removeSizeGradient(VV) {
        return this._removeFactorGradient(this._sizeGradients, VV), 0 === this._sizeGradients?.length && (WX(this._sizeGradientProcessing), this._sizeCreation.process = TX), this
      }
      addColorRemapGradient(VV, XV, PV) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, VV, XV, PV), this
      }
      removeColorRemapGradient(VV) {
        return this._removeFactorGradient(this._colorRemapGradients, VV), this
      }
      addAlphaRemapGradient(VV, XV, PV) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, VV, XV, PV), this
      }
      removeAlphaRemapGradient(VV) {
        return this._removeFactorGradient(this._alphaRemapGradients, VV), this
      }
      addAngularSpeedGradient(VV, XV, PV) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = OX, this._angularSpeedGradientProcessing = {
          process: xV,
          previousItem: null,
          nextItem: null
        }, KX(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, VV, XV, PV), this
      }
      removeAngularSpeedGradient(VV) {
        return this._removeFactorGradient(this._angularSpeedGradients, VV), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = EX, WX(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(VV, XV, PV) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: XX,
          previousItem: null,
          nextItem: null
        }, rX(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: tX,
          previousItem: null,
          nextItem: null
        }, KX(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, VV, XV, PV), this
      }
      removeVelocityGradient(VV) {
        return this._removeFactorGradient(this._velocityGradients, VV), 0 === this._velocityGradients?.length && (WX(this._velocityCreation), WX(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(VV, XV, PV) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: PX,
          previousItem: null,
          nextItem: null
        }, rX(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: pX,
          previousItem: null,
          nextItem: null
        }, rX(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, VV, XV, PV), this
      }
      removeLimitVelocityGradient(VV) {
        return this._removeFactorGradient(this._limitVelocityGradients, VV), 0 === this._limitVelocityGradients?.length && (WX(this._limitVelocityCreation), WX(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(VV, XV, PV) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: ZX,
          previousItem: null,
          nextItem: null
        }, KX(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: cX,
          previousItem: null,
          nextItem: null
        }, KX(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, VV, XV, PV), this
      }
      removeDragGradient(VV) {
        return this._removeFactorGradient(this._dragGradients, VV), 0 === this._dragGradients?.length && (WX(this._dragCreation), WX(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(VV, XV, PV) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, VV, XV, PV), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(VV) {
        return this._removeFactorGradient(this._startSizeGradients, VV), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const VV = new Uint8Array(4 * this._rawTextureWidth),
          XV = ZV.l.Color3[0];
        for (let PV = 0; PV < this._rawTextureWidth; PV++) {
          const pV = PV / this._rawTextureWidth;
          tV.l.GetCurrentGradient(pV, this._rampGradients, ((tV, pV, fV) => {
            ZV.d.LerpToRef(tV.color, pV.color, fV, XV), VV[4 * PV] = 255 * XV.r, VV[4 * PV + 1] = 255 * XV.g, VV[4 * PV + 2] = 255 * XV.b, VV[4 * PV + 3] = 255
          }))
        }
        this._rampGradientsTexture = SV.e.CreateRGBATexture(VV, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((VV, XV) => VV.gradient < XV.gradient ? -1 : VV.gradient > XV.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(VV, XV) {
        this._rampGradients || (this._rampGradients = []);
        const PV = new tV.e(VV, XV);
        return this._rampGradients.push(PV), this._syncRampGradientTexture(), this
      }
      removeRampGradient(VV) {
        return this._removeGradientAndTexture(VV, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(VV, XV, PV) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = MV, this._colorProcessing.process = AV);
        const pV = new tV.b(VV, XV, PV);
        return this._colorGradients.push(pV), this._colorGradients.sort(((VV, XV) => VV.gradient < XV.gradient ? -1 : VV.gradient > XV.gradient ? 1 : 0)), this
      }
      removeColorGradient(VV) {
        if (!this._colorGradients) return this;
        let XV = 0;
        for (const PV of this._colorGradients) {
          if (PV.gradient === VV) {
            this._colorGradients.splice(XV, 1);
            break
          }
          XV++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = NV, this._colorProcessing.process = yV), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const VV of this._drawWrappers)
            if (VV)
              for (const XV of VV) XV?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(VV, XV, PV, tV, pV) {
        return pV[4 * (((VV = .5 * Math.abs(VV) + .5) * PV % PV | 0) + ((XV = .5 * Math.abs(XV) + .5) * tV % tV | 0) * PV)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const VV = this._engine,
          XV = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * XV), this._vertexBuffer = new IV.b(VV, this._vertexData, !0, XV);
        let PV = 0;
        const tV = this._vertexBuffer.createVertexBuffer(IV.k.PositionKind, PV, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[IV.k.PositionKind] = tV, PV += 3;
        const pV = this._vertexBuffer.createVertexBuffer(IV.k.ColorKind, PV, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[IV.k.ColorKind] = pV, PV += 4;
        const fV = this._vertexBuffer.createVertexBuffer("angle", PV, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = fV, PV += 1;
        const SV = this._vertexBuffer.createVertexBuffer("size", PV, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = SV, PV += 2, this._isAnimationSheetEnabled) {
          const VV = this._vertexBuffer.createVertexBuffer("cellIndex", PV, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = VV, PV += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const VV = this._vertexBuffer.createVertexBuffer("direction", PV, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = VV, PV += 3
        }
        if (this._useRampGradients) {
          const VV = this._vertexBuffer.createVertexBuffer("remapData", PV, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = VV, PV += 4
        }
        let gV;
        if (this._useInstancing) {
          const XV = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new IV.b(VV, XV, !1, 2), gV = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else gV = this._vertexBuffer.createVertexBuffer("offset", PV, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = gV, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const VV = [],
          XV = [];
        let PV = 0;
        for (let tV = 0; tV < this._capacity; tV++) VV.push(PV), VV.push(PV + 1), VV.push(PV + 2), VV.push(PV), VV.push(PV + 2), VV.push(PV + 3), XV.push(PV, PV + 1, PV + 1, PV + 2, PV + 2, PV + 3, PV + 3, PV, PV, PV + 3), PV += 4;
        this._indexBuffer = this._engine.createIndexBuffer(VV), this._linesIndexBuffer = this._engine.createIndexBuffer(XV)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (VV) return this.startDelay = VV, void setTimeout((() => {
          this.start(0)
        }), VV);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const VV = this.noiseTexture;
          if (VV && VV.onGeneratedObservable) VV.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let XV = 0; XV < this.preWarmCycles; XV++) this.animate(!0), VV.render()
            }))
          }));
          else
            for (let XV = 0; XV < this.preWarmCycles; XV++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(VV))
      }
      _postStop(VV) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(VV, XV, PV, tV) {
        let pV = VV * this._vertexBufferSize;
        const IV = fV.l.hL[0].oB(this._scene?.floatingOriginOffset || fV.o.ZeroReadOnly);
        if (this._vertexData[pV++] = XV.position.x + this.worldOffset.x - IV.x, this._vertexData[pV++] = XV.position.y + this.worldOffset.y - IV.y, this._vertexData[pV++] = XV.position.z + this.worldOffset.z - IV.z, this._vertexData[pV++] = XV.color.r, this._vertexData[pV++] = XV.color.g, this._vertexData[pV++] = XV.color.b, this._vertexData[pV++] = XV.color.a, this._vertexData[pV++] = XV.angle, this._vertexData[pV++] = XV.scale.x * XV.size, this._vertexData[pV++] = XV.scale.y * XV.size, this._isAnimationSheetEnabled && (this._vertexData[pV++] = XV.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[pV++] = XV.direction.x, this._vertexData[pV++] = XV.direction.y, this._vertexData[pV++] = XV.direction.z);
        else if (XV._properties.initialDirection) {
          let VV = XV._properties.initialDirection;
          this.isLocal && (fV.o.TransformNormalToRef(VV, this._emitterWorldMatrix, fV.l.hL[0]), VV = fV.l.hL[0]), 0 === VV.x && 0 === VV.z && (VV.x = .001), this._vertexData[pV++] = VV.x, this._vertexData[pV++] = VV.y, this._vertexData[pV++] = VV.z
        } else {
          let VV = XV.direction;
          this.isLocal && (fV.o.TransformNormalToRef(VV, this._emitterWorldMatrix, fV.l.hL[0]), VV = fV.l.hL[0]), 0 === VV.x && 0 === VV.z && (VV.x = .001), this._vertexData[pV++] = VV.x, this._vertexData[pV++] = VV.y, this._vertexData[pV++] = VV.z
        }
        this._useRampGradients && XV.remapData && (this._vertexData[pV++] = XV.remapData.x, this._vertexData[pV++] = XV.remapData.y, this._vertexData[pV++] = XV.remapData.z, this._vertexData[pV++] = XV.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === PV ? PV = this._epsilon : 1 === PV && (PV = 1 - this._epsilon), 0 === tV ? tV = this._epsilon : 1 === tV && (tV = 1 - this._epsilon)), this._vertexData[pV++] = PV, this._vertexData[pV] = tV)
      }
      _prepareParticle(VV) {}
      _createNewOnes(VV) {
        let XV;
        for (let PV = 0; PV < VV && this._particles.length !== this._capacity; PV++) {
          XV = this._createParticle(), this._particles.push(XV);
          let VV = this._createQueueStart;
          for (; VV;) VV.process(XV, this), VV = VV.nextItem;
          XV._inheritParticleInfoToSubEmitters()
        }
      }
      _update(VV) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const VV = this.emitter;
          this._emitterWorldMatrix = VV.getWorldMatrix()
        } else {
          const VV = this.emitter;
          this._emitterWorldMatrix = fV.b.Translation(VV.x, VV.y, VV.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(VV)
      }
      static _GetAttributeNamesOrOptions() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = [IV.k.PositionKind, IV.k.ColorKind, "angle", "offset", "size"];
        return VV && tV.push("cellIndex"), XV || tV.push("direction"), PV && tV.push("remapData"), tV
      }
      static _GetEffectCreationOptions() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, qV.e)(tV), VV && tV.push("particlesInfos"), XV && tV.push("logarithmicDepthConstant"), PV && (tV.push("vFogInfos"), tV.push("vFogColor")), tV
      }
      fillDefines(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, qV.l)(this, this._scene, VV), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && VV.push("#define FOG")), this._isAnimationSheetEnabled && VV.push("#define ANIMATESHEET"), this.useLogarithmicDepth && VV.push("#define LOGARITHMICDEPTH"), XV === CV.BLENDMODE_MULTIPLY && VV.push("#define BLENDMULTIPLYMODE"), this.isLocal && VV.push("#define LOCAL"), this._useRampGradients && VV.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (VV.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            VV.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            VV.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && VV.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            VV.push("#define BILLBOARDMODE_ALL")
        }
        PV && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), VV.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(VV, XV, PV) {
        XV.push(...aX._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), VV.push(...aX._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), PV.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, JV.d)(VV, this._imageProcessingConfigurationDefines), (0, JV.c)(PV, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(VV) {
        var XV;
        const PV = this._getCustomDrawWrapper(VV);
        if (PV?.effect) return PV;
        const tV = [];
        this.fillDefines(tV, VV);
        const fV = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          IV = dX.b._PrepareStringDefines(fV, tV),
          SV = IV ? dX.b.GetConfiguration(fV) : void 0;
        let gV = this._drawWrappers[fV];
        gV || (gV = this._drawWrappers[fV] = [], 0 === fV || this._renderPassObserver || (this._renderPassObserver = ((XV = this._engine)._onReleaseRenderPassObservable ?? (XV._onReleaseRenderPassObservable = new pV.b)).add((VV => {
          const XV = this._drawWrappers[VV];
          if (XV) {
            for (const VV of XV) VV?.dispose();
            delete this._drawWrappers[VV]
          }
        }))));
        let jV = gV[VV];
        jV || (jV = new hV.e(this._engine), jV.drawContext && (jV.drawContext.useInstancing = this._useInstancing), gV[VV] = jV);
        const ZV = tV.join("\n");
        if (jV.defines !== ZV) {
          const VV = [],
            XV = [],
            PV = [];
          this.fillUniformsAttributesAndSamplerNames(XV, VV, PV), IV && (XV.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== SV?.defines.PREPASS_LOCAL_POSITION_INDEX && XV.push("inverseEmitterWM", "geometryWorldOffset")), jV.setEffect(this._engine.createEffect("particles", {
            attributes: VV,
            uniformsNames: XV,
            samplers: PV,
            defines: ZV,
            shaderLanguage: this._shaderLanguage,
            multiTarget: IV,
            indexParameters: IV ? {
              buffersCount: SV?._mrtCount ?? 0
            } : void 0
          }, this._engine), ZV)
        }
        return jV
      }
      _bindGeometryRendering(VV) {
        const XV = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          PV = dX.b.GetConfiguration(XV);
        if (!PV?._defines) return;
        VV.setFloat("objectId", 0), VV.setInt("meshBlendTag", 0);
        const tV = this._scene?.activeCamera;
        if (VV.setFloat2("cameraInfo", tV?.minZ ?? 0, tV?.maxZ ?? 1), this.isLocal && void 0 !== PV.defines.PREPASS_LOCAL_POSITION_INDEX) {
          VV.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const XV = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || fV.o.ZeroReadOnly, fV.l.hL[0]);
          VV.setVector3("geometryWorldOffset", XV)
        }
      }
      animate() {
        let VV, XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!XV && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (XV ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) VV = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const XV = this._calculateEmitRate();
            VV = XV * this._scaledUpdateSpeed | 0, this._newPartsExcess += XV * this._scaledUpdateSpeed - VV
          }
          if (this._newPartsExcess > 1 && (VV += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? VV = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(VV), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !XV) {
            let VV = 0;
            for (let XV = 0; XV < this._particles.length; XV++) {
              const PV = this._particles[XV];
              this._appendParticleVertices(VV, PV), VV += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const VV = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  XV = this._particles.length;
                XV < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, XV * VV, this._fixedCapacityHighWaterMark * VV), this._fixedCapacityHighWaterMark = XV, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const VV = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * VV), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let VV = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const XV = this._actualFrame / this.targetStopDuration;
          tV.l.GetCurrentGradient(XV, this._emitRateGradients, ((XV, PV, tV) => {
            XV !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = PV.getFactor(), this._currentEmitRateGradient = XV), VV = (0, kV.Lerp)(this._currentEmitRate1, this._currentEmitRate2, tV)
          }))
        }
        return VV
      }
      _appendParticleVertices(VV, XV) {
        this._appendParticleVertex(VV++, XV, 0, 0), this._useInstancing || (this._appendParticleVertex(VV++, XV, 1, 0), this._appendParticleVertex(VV++, XV, 1, 1), this._appendParticleVertex(VV, XV, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !aX.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([PV.e(682).then((() => PV(65918))), PV.e(676).then((() => PV(65927)))])) : await Promise.all([PV.e(665).then((() => PV(65933))), Promise.all([PV.e(658), PV.e(691)]).then((() => PV(65936)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== CV.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(CV.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(CV.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(VV) {
        const XV = this._getWrapper(VV),
          PV = XV.effect,
          tV = this._engine;
        tV.enableEffect(XV);
        const pV = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        PV.setTexture("diffuseSampler", this.particleTexture), PV.setMatrix("view", pV);
        const IV = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (PV.setMatrix("projection", IV), this._isAnimationSheetEnabled && this.particleTexture) {
          const VV = this.particleTexture.getBaseSize();
          PV.setFloat3("particlesInfos", this.spriteCellWidth / VV.width, this.spriteCellHeight / VV.height, this.spriteCellWidth / VV.width)
        }
        if (PV.setVector2("translationPivot", this.translationPivot), PV.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const VV = this._scene.activeCamera;
          PV.setVector3("eyePosition", VV.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), PV.setTexture("rampSampler", this._rampGradientsTexture));
        const SV = PV.defines;
        this._scene && ((0, qV.i)(PV, this, this._scene), this.applyFog && (0, GV.h)(this._scene, void 0, PV)), SV.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (pV.invertToRef(fV.l.Matrix[0]), PV.setMatrix("invView", fV.l.Matrix[0])), PV._multiTarget && this._bindGeometryRendering(PV), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? tV.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, PV) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, PV)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? tV.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, PV) : tV.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, PV), this.useLogarithmicDepth && this._scene && (0, GV.o)(SV, PV, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(PV), this._setEngineBasedOnBlendMode(VV), PV._multiTarget && dX.b._BindZeroAlphaDiscard(tV, PV);
        let gV = !1;
        try {
          dX.b._BindAttachmentsForEffect(tV, PV) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(PV), this._useInstancing ? this._scene?.forceWireframe ? tV.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : tV.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? tV.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : tV.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), gV = !0)
        } finally {
          dX.b._RestoreAttachments(tV)
        }
        return gV ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const VV = this._engine;
        let XV;
        return VV.setState && (VV.setState(!1), this.forceDepthWrite && VV.setDepthWrite(!0)), XV = this.blendMode === CV.BLENDMODE_MULTIPLYADD ? this._render(CV.BLENDMODE_MULTIPLY) + this._render(CV.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), XV
      }
      _onDispose() {}
      dispose() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), VV && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), VV && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(XV, PV), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const VV = this._scene.uF.indexOf(this);
          VV > -1 && this._scene.uF.splice(VV, 1), this._scene._activeParticleSystems.dispose()
        }
        this.HJ.notifyObservers(this), this.HJ.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    aX.ForceGLSL = !1;
    var iX, zX = PV(40011);
    ! function(VV) {
      VV[VV.ATTACHED = 0] = "ATTACHED", VV[VV.END = 1] = "END"
    }(iX || (iX = {}));
    class uX {
      constructor(VV) {
        if (this.particleSystem = VV, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !VV.emitter || !VV.emitter.dispose) {
          const XV = (0, zX.d)("BABYLON.AbstractMesh");
          VV.emitter = new XV("SubemitterSystemEmitter", VV.xJ()), VV._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let VV = this.particleSystem.emitter;
        if (VV) {
          if (VV instanceof fV.o) VV = VV.clone();
          else if (-1 !== VV.getClassName().indexOf("Mesh")) {
            VV = new((0, zX.d)("BABYLON.Mesh"))("", VV.xJ()), VV.isVisible = !1
          }
        } else VV = new fV.o;
        const XV = new uX(this.particleSystem.clone(this.particleSystem.name, VV));
        return XV.particleSystem.name += "Clone", XV.type = this.type, XV.inheritDirection = this.inheritDirection, XV.inheritedVelocityAmount = this.inheritedVelocityAmount, XV.particleSystem._disposeEmitterOnDispose = !0, XV.particleSystem.disposeOnStop = !0, XV
      }
      serialize() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = {};
        return XV.type = this.type, XV.inheritDirection = this.inheritDirection, XV.inheritedVelocityAmount = this.inheritedVelocityAmount, XV.particleSystem = this.particleSystem.serialize(VV), XV
      }
      static _ParseParticleSystem(VV, XV, PV) {
        throw (0, vV.l)("ParseParticle")
      }
      static Parse(VV, XV, PV) {
        const tV = VV.particleSystem,
          pV = new uX(uX._ParseParticleSystem(tV, XV, PV, !0));
        return pV.type = VV.type, pV.inheritDirection = VV.inheritDirection, pV.inheritedVelocityAmount = VV.inheritedVelocityAmount, pV.particleSystem._isSubEmitter = !0, pV
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var vX = PV(43238),
      DX = PV(43358);
    const BX = () => {};
    class QX {
      constructor() {
        this.particlePositionGenerator = BX, this.particleDestinationGenerator = BX, this.particleDirectionGenerator = BX
      }
      startDirectionFunction(VV, XV, PV, tV) {
        const pV = fV.l.hL[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== BX) this.particleDirectionGenerator(-1, PV, pV);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== BX) {
          this.particleDestinationGenerator(-1, PV, pV);
          const VV = fV.l.hL[1];
          pV.subtractToRef(PV.position, VV), VV.scaleToRef(1 / PV.lifeTime, pV)
        } else pV.set(0, 0, 0);
        tV ? XV.oB(pV) : fV.o.TransformNormalToRef(pV, VV, XV)
      }
      startPositionFunction(VV, XV, PV, tV) {
        const pV = fV.l.hL[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== BX ? this.particlePositionGenerator(-1, PV, pV) : pV.set(0, 0, 0), tV ? XV.oB(pV) : fV.o.TransformCoordinatesToRef(pV, VV, XV)
      }
      clone() {
        const VV = new QX;
        return bV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {}
      buildUniformLayout(VV) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.particlePositionGenerator = this.particlePositionGenerator, VV.particleDestinationGenerator = this.particleDestinationGenerator, VV
      }
      parse(VV) {
        VV.particlePositionGenerator && (this.particlePositionGenerator = VV.particlePositionGenerator), VV.particleDestinationGenerator && (this.particleDestinationGenerator = VV.particleDestinationGenerator)
      }
    }
    const oX = fV.o.Zero(),
      hX = fV.o.Zero(),
      qX = fV.o.Zero();
    class GX {
      constructor() {
        this.strength = 0, this.position = fV.o.Zero()
      }
      _processParticle(VV, XV) {
        this.position.subtractToRef(VV.position, oX);
        const PV = oX.lengthSquared() + 1;
        oX.normalize().scaleToRef(this.strength / PV, hX), hX.scaleToRef(XV._tempScaledUpdateSpeed, qX), VV.direction.addInPlace(qX)
      }
      serialize() {
        return {
          position: this.position.lfV(),
          strength: this.strength
        }
      }
    }
    const JX = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class NX extends aX {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = VV => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const XV = Math.floor(Math.random() * this._subEmitters.length);
          for (const PV of this._subEmitters[XV])
            if (1 === PV.type) {
              const XV = PV.clone();
              VV._inheritParticleInfoToSubEmitter(XV), XV.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(XV.particleSystem), XV.particleSystem.start()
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
      set flowMap(VV) {
        this._flowMap !== VV && (this._flowMap = VV, this._flowMapUpdate && (WX(this._flowMapUpdate), this._flowMapUpdate = null), VV && (this._flowMapUpdate = {
          process: VV => {
            const XV = this.xJ()?.getTransformMatrix();
            this._flowMap._processParticle(VV, this.flowMapStrength * this._tempScaledUpdateSpeed, XV)
          },
          previousItem: null,
          nextItem: null
        }, rX(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(VV) {
        super.addAttractor(VV), 1 === this._attractors.length && (this._attractorUpdate = {
          process: VV => {
            for (const XV of this._attractors) XV._processParticle(VV, this)
          },
          previousItem: null,
          nextItem: null
        }, rX(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(VV) {
        super.removeAttractor(VV), 0 === this._attractors.length && this._attractorUpdate && WX(this._attractorUpdate)
      }
      start() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(VV)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const VV of this.subEmitters) VV instanceof NX ? this._subEmitters.push([new uX(VV)]) : VV instanceof uX ? this._subEmitters.push([VV]) : VV instanceof Array && this._subEmitters.push(VV)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const VV of this.activeSubSystems) VV.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const VV = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== VV && this._rootParticleSystem.activeSubSystems.splice(VV, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(VV) {
        VV && this._stopSubEmitters()
      }
      _prepareParticle(VV) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const XV = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          VV._properties.attachedSubEmitters = [];
          for (const PV of XV)
            if (0 === PV.type) {
              const XV = PV.clone();
              VV._properties.attachedSubEmitters.push(XV), XV.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), VV && this.particles)
          for (const PV of this.particles)
            if (PV._properties.attachedSubEmitters)
              for (let VV = PV._properties.attachedSubEmitters.length - 1; VV >= 0; VV -= 1) PV._properties.attachedSubEmitters[VV].dispose();
        if (XV && this.activeSubSystems)
          for (let PV = this.activeSubSystems.length - 1; PV >= 0; PV -= 1) this.activeSubSystems[PV].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let VV = 0; VV < this._subEmitters.length; VV++)
            for (const XV of this._subEmitters[VV]) XV.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(VV, XV, PV, tV) {
        let pV;
        pV = PV instanceof vX.d ? null : PV;
        const IV = (0, zX.d)("BABYLON.Texture");
        if (IV && pV)
          if (VV.texture) XV.particleTexture = IV.Parse(VV.texture, pV, tV);
          else if (VV.textureName) {
          const PV = VV.textureSettings;
          if (XV.particleTexture = new IV(tV + VV.textureName, pV, !1, void 0 === VV.invertY || VV.invertY, PV ? PV.samplingMode : void 0), XV.particleTexture.name = VV.textureName, PV) {
            const VV = XV.particleTexture;
            for (const XV of JX) void 0 !== PV[XV] && (VV[XV] = PV[XV])
          }
        }
        if (VV.emitterId || 0 === VV.emitterId || void 0 !== VV.emitter ? (VV.emitterId || 0 === VV.emitterId) && pV ? (XV.emitter = pV.getLastMeshById(VV.emitterId), XV.emitter || (XV.emitter = fV.o.Zero())) : XV.emitter = fV.o.FromArray(VV.emitter) : XV.emitter = fV.o.Zero(), XV.isLocal = !!VV.isLocal, void 0 !== VV.renderingGroupId && (XV.renderingGroupId = VV.renderingGroupId), void 0 !== VV.isBillboardBased && (XV.isBillboardBased = VV.isBillboardBased), void 0 !== VV.billboardMode && (XV.billboardMode = VV.billboardMode), void 0 !== VV.useLogarithmicDepth && (XV.useLogarithmicDepth = VV.useLogarithmicDepth), VV.animations) {
          for (let PV = 0; PV < VV.animations.length; PV++) {
            const tV = VV.animations[PV],
              pV = (0, zX.d)("BABYLON.Animation");
            pV && XV.animations.push(pV.Parse(tV))
          }
          XV.beginAnimationOnStart = VV.beginAnimationOnStart, XV.beginAnimationFrom = VV.beginAnimationFrom, XV.beginAnimationTo = VV.beginAnimationTo, XV.beginAnimationLoop = VV.beginAnimationLoop
        }
        if (VV.autoAnimate && pV && pV.beginAnimation(XV, VV.autoAnimateFrom, VV.autoAnimateTo, VV.autoAnimateLoop, VV.autoAnimateSpeed || 1), XV.startDelay = 0 | VV.startDelay, XV.minAngularSpeed = VV.minAngularSpeed, XV.maxAngularSpeed = VV.maxAngularSpeed, XV.minSize = VV.minSize, XV.maxSize = VV.maxSize, VV.minScaleX && (XV.minScaleX = VV.minScaleX, XV.maxScaleX = VV.maxScaleX, XV.minScaleY = VV.minScaleY, XV.maxScaleY = VV.maxScaleY), void 0 !== VV.preWarmCycles && (XV.preWarmCycles = VV.preWarmCycles, XV.preWarmStepOffset = VV.preWarmStepOffset), void 0 !== VV.minInitialRotation && (XV.minInitialRotation = VV.minInitialRotation, XV.maxInitialRotation = VV.maxInitialRotation), XV.minLifeTime = VV.minLifeTime, XV.maxLifeTime = VV.maxLifeTime, XV.minEmitPower = VV.minEmitPower, XV.maxEmitPower = VV.maxEmitPower, XV.emitRate = VV.emitRate, XV.gravity = fV.o.FromArray(VV.gravity), VV.noiseStrength && (XV.noiseStrength = fV.o.FromArray(VV.noiseStrength)), XV.color1 = ZV.e.FromArray(VV.color1), XV.color2 = ZV.e.FromArray(VV.color2), XV.colorDead = ZV.e.FromArray(VV.colorDead), XV.updateSpeed = VV.updateSpeed, XV.targetStopDuration = VV.targetStopDuration, XV.blendMode = VV.blendMode, VV.colorGradients)
          for (const fV of VV.colorGradients) XV.addColorGradient(fV.gradient, ZV.e.FromArray(fV.color1), fV.color2 ? ZV.e.FromArray(fV.color2) : void 0);
        if (VV.rampGradients) {
          for (const PV of VV.rampGradients) XV.addRampGradient(PV.gradient, ZV.d.FromArray(PV.color));
          XV.useRampGradients = VV.useRampGradients
        }
        if (VV.colorRemapGradients)
          for (const fV of VV.colorRemapGradients) XV.addColorRemapGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.alphaRemapGradients)
          for (const fV of VV.alphaRemapGradients) XV.addAlphaRemapGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.sizeGradients)
          for (const fV of VV.sizeGradients) XV.addSizeGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.angularSpeedGradients)
          for (const fV of VV.angularSpeedGradients) XV.addAngularSpeedGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.velocityGradients)
          for (const fV of VV.velocityGradients) XV.addVelocityGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.dragGradients)
          for (const fV of VV.dragGradients) XV.addDragGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.emitRateGradients)
          for (const fV of VV.emitRateGradients) XV.addEmitRateGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.startSizeGradients)
          for (const fV of VV.startSizeGradients) XV.addStartSizeGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.lifeTimeGradients)
          for (const fV of VV.lifeTimeGradients) XV.addLifeTimeGradient(fV.gradient, void 0 !== fV.factor1 ? fV.factor1 : fV.factor, fV.factor2);
        if (VV.limitVelocityGradients) {
          for (const PV of VV.limitVelocityGradients) XV.addLimitVelocityGradient(PV.gradient, void 0 !== PV.factor1 ? PV.factor1 : PV.factor, PV.factor2);
          XV.limitVelocityDamping = VV.limitVelocityDamping
        }
        if (VV.noiseTexture && pV) {
          const PV = (0, zX.d)("BABYLON.ProceduralTexture");
          XV.noiseTexture = PV.Parse(VV.noiseTexture, pV, tV)
        }
        let SV;
        if (VV.particleEmitterType) {
          switch (VV.particleEmitterType.type) {
            case "SphereParticleEmitter":
              SV = new wV;
              break;
            case "SphereDirectedParticleEmitter":
              SV = new nV;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              SV = new sV;
              break;
            case "ConeDirectedParticleEmitter":
              SV = new YV;
              break;
            case "CylinderParticleEmitter":
              SV = new eV.d;
              break;
            case "CylinderDirectedParticleEmitter":
              SV = new eV.b;
              break;
            case "HemisphericParticleEmitter":
              SV = new TV;
              break;
            case "PointParticleEmitter":
              SV = new LV;
              break;
            case "MeshParticleEmitter":
              SV = new UV;
              break;
            case "CustomParticleEmitter":
              SV = new QX;
              break;
            default:
              SV = new cV.d
          }
          SV.parse(VV.particleEmitterType, pV)
        } else SV = new cV.d, SV.parse(VV, pV);
        XV.particleEmitterType = SV, XV.startSpriteCellID = VV.startSpriteCellID, XV.endSpriteCellID = VV.endSpriteCellID, XV.spriteCellLoop = VV.spriteCellLoop ?? !0, XV.spriteCellWidth = VV.spriteCellWidth, XV.spriteCellHeight = VV.spriteCellHeight, XV.spriteCellChangeSpeed = VV.spriteCellChangeSpeed, XV.spriteRandomStartCell = VV.spriteRandomStartCell, XV.disposeOnStop = VV.disposeOnStop ?? !1, XV.manualEmitCount = VV.manualEmitCount ?? -1
      }
      static Parse(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          pV = arguments.length > 4 ? arguments[4] : void 0;
        const IV = VV.name;
        let SV, gV, jV = null,
          cV = null;
        if (XV instanceof vX.d ? SV = XV : (gV = XV, SV = gV.QL()), VV.customShader && (0, vV.d)(SV.createEffectForParticles)) {
          cV = VV.customShader;
          const XV = cV.shaderOptions.defines.length > 0 ? cV.shaderOptions.defines.join("\n") : "";
          jV = SV.createEffectForParticles(cV.shaderPath.fragmentElement, cV.shaderOptions.uniforms, cV.shaderOptions.samplers, XV)
        }
        const bV = new NX(IV, pV || VV.yc, XV, jV, VV.isAnimationSheetEnabled);
        if (bV.customShader = cV, bV._rootUrl = PV, VV.id && (bV.id = VV.id), VV.subEmitters) {
          bV.subEmitters = [];
          for (const tV of VV.subEmitters) {
            const VV = [];
            for (const pV of tV) VV.push(uX.Parse(pV, XV, PV));
            bV.subEmitters.push(VV)
          }
        }
        if (VV.attractors)
          for (const ZV of VV.attractors) {
            const VV = new GX;
            VV.position = fV.o.FromArray(ZV.position), VV.strength = ZV.strength, bV.addAttractor(VV)
          }
        return NX._Parse(VV, bV, XV, PV), VV.textureMask && (bV.textureMask = ZV.e.FromArray(VV.textureMask)), VV.worldOffset && (bV.worldOffset = fV.o.FromArray(VV.worldOffset)), VV.preventAutoStart && (bV.preventAutoStart = VV.preventAutoStart), VV.metadata && (bV.metadata = VV.metadata), tV || bV.preventAutoStart || bV.start(), bV
      }
      serialize() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = {};
        if (NX._Serialize(XV, this, VV), XV.textureMask = this.textureMask.lfV(), XV.customShader = this.customShader, XV.preventAutoStart = this.preventAutoStart, XV.worldOffset = this.worldOffset.lfV(), this.metadata && (XV.metadata = this.metadata), this.subEmitters) {
          XV.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const PV of this._subEmitters) {
            const tV = [];
            for (const XV of PV) XV.particleSystem.doNotSerialize || tV.push(XV.serialize(VV));
            XV.subEmitters.push(tV)
          }
        }
        if (this._attractors && this._attractors.length) {
          XV.attractors = [];
          for (const VV of this._attractors) XV.attractors.push(VV.serialize())
        }
        return XV
      }
      static _Serialize(VV, XV, PV) {
        if (VV.name = XV.name, VV.id = XV.id, VV.yc = XV.getCapacity(), VV.disposeOnStop = XV.disposeOnStop, VV.manualEmitCount = XV.manualEmitCount, XV.emitter.position) {
          const PV = XV.emitter;
          VV.emitterId = PV.id
        } else {
          const PV = XV.emitter;
          VV.emitter = PV.lfV()
        }
        if (XV.particleEmitterType && (VV.particleEmitterType = XV.particleEmitterType.serialize()), XV.particleTexture)
          if (PV) VV.texture = XV.particleTexture.serialize();
          else {
            const PV = XV.particleTexture;
            VV.textureName = XV.particleTexture.name, VV.invertY = !!PV._invertY;
            const tV = {};
            for (const VV of JX) tV[VV] = PV[VV];
            tV.samplingMode = PV.samplingMode, VV.textureSettings = tV
          } VV.isLocal = XV.isLocal, DX.b.AppendSerializedAnimations(XV, VV), VV.beginAnimationOnStart = XV.beginAnimationOnStart, VV.beginAnimationFrom = XV.beginAnimationFrom, VV.beginAnimationTo = XV.beginAnimationTo, VV.beginAnimationLoop = XV.beginAnimationLoop, VV.startDelay = XV.startDelay, VV.renderingGroupId = XV.renderingGroupId, VV.isBillboardBased = XV.isBillboardBased, VV.billboardMode = XV.billboardMode, VV.minAngularSpeed = XV.minAngularSpeed, VV.maxAngularSpeed = XV.maxAngularSpeed, VV.minSize = XV.minSize, VV.maxSize = XV.maxSize, VV.minScaleX = XV.minScaleX, VV.maxScaleX = XV.maxScaleX, VV.minScaleY = XV.minScaleY, VV.maxScaleY = XV.maxScaleY, VV.minEmitPower = XV.minEmitPower, VV.maxEmitPower = XV.maxEmitPower, VV.minLifeTime = XV.minLifeTime, VV.maxLifeTime = XV.maxLifeTime, VV.emitRate = XV.emitRate, VV.gravity = XV.gravity.lfV(), VV.noiseStrength = XV.noiseStrength.lfV(), VV.color1 = XV.color1.lfV(), VV.color2 = XV.color2.lfV(), VV.colorDead = XV.colorDead.lfV(), VV.updateSpeed = XV.updateSpeed, VV.targetStopDuration = XV.targetStopDuration, VV.blendMode = XV.blendMode, VV.preWarmCycles = XV.preWarmCycles, VV.preWarmStepOffset = XV.preWarmStepOffset, VV.minInitialRotation = XV.minInitialRotation, VV.maxInitialRotation = XV.maxInitialRotation, VV.startSpriteCellID = XV.startSpriteCellID, VV.spriteCellLoop = XV.spriteCellLoop, VV.endSpriteCellID = XV.endSpriteCellID, VV.spriteCellChangeSpeed = XV.spriteCellChangeSpeed, VV.spriteCellWidth = XV.spriteCellWidth, VV.spriteCellHeight = XV.spriteCellHeight, VV.spriteRandomStartCell = XV.spriteRandomStartCell, VV.isAnimationSheetEnabled = XV.isAnimationSheetEnabled, VV.useLogarithmicDepth = XV.useLogarithmicDepth;
        const tV = XV.getColorGradients();
        if (tV) {
          VV.colorGradients = [];
          for (const XV of tV) {
            const PV = {
              gradient: XV.gradient,
              color1: XV.color1.lfV()
            };
            XV.color2 ? PV.color2 = XV.color2.lfV() : PV.color2 = XV.color1.lfV(), VV.colorGradients.push(PV)
          }
        }
        const pV = XV.getRampGradients();
        if (pV) {
          VV.rampGradients = [];
          for (const XV of pV) {
            const PV = {
              gradient: XV.gradient,
              color: XV.color.lfV()
            };
            VV.rampGradients.push(PV)
          }
          VV.useRampGradients = XV.useRampGradients
        }
        const fV = XV.getColorRemapGradients();
        if (fV) {
          VV.colorRemapGradients = [];
          for (const XV of fV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.colorRemapGradients.push(PV)
          }
        }
        const IV = XV.getAlphaRemapGradients();
        if (IV) {
          VV.alphaRemapGradients = [];
          for (const XV of IV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.alphaRemapGradients.push(PV)
          }
        }
        const SV = XV.getSizeGradients();
        if (SV) {
          VV.sizeGradients = [];
          for (const XV of SV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.sizeGradients.push(PV)
          }
        }
        const gV = XV.getAngularSpeedGradients();
        if (gV) {
          VV.angularSpeedGradients = [];
          for (const XV of gV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.angularSpeedGradients.push(PV)
          }
        }
        const jV = XV.getVelocityGradients();
        if (jV) {
          VV.velocityGradients = [];
          for (const XV of jV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.velocityGradients.push(PV)
          }
        }
        const ZV = XV.getDragGradients();
        if (ZV) {
          VV.dragGradients = [];
          for (const XV of ZV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.dragGradients.push(PV)
          }
        }
        const cV = XV.getEmitRateGradients();
        if (cV) {
          VV.emitRateGradients = [];
          for (const XV of cV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.emitRateGradients.push(PV)
          }
        }
        const bV = XV.getStartSizeGradients();
        if (bV) {
          VV.startSizeGradients = [];
          for (const XV of bV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.startSizeGradients.push(PV)
          }
        }
        const kV = XV.getLifeTimeGradients();
        if (kV) {
          VV.lifeTimeGradients = [];
          for (const XV of kV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.lifeTimeGradients.push(PV)
          }
        }
        const LV = XV.getLimitVelocityGradients();
        if (LV) {
          VV.limitVelocityGradients = [];
          for (const XV of LV) {
            const PV = {
              gradient: XV.gradient,
              factor1: XV.factor1
            };
            void 0 !== XV.factor2 ? PV.factor2 = XV.factor2 : PV.factor2 = XV.factor1, VV.limitVelocityGradients.push(PV)
          }
          VV.limitVelocityDamping = XV.limitVelocityDamping
        }
        XV.noiseTexture && (VV.noiseTexture = XV.noiseTexture.serialize())
      }
      clone(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = {
          ...this._customWrappers
        };
        let pV = null;
        const fV = this._engine;
        if ((0, vV.d)(fV.createEffectForParticles) && null != this.customShader) {
          pV = this.customShader;
          const VV = pV.shaderOptions.defines.length > 0 ? pV.shaderOptions.defines.join("\n") : "",
            XV = fV.createEffectForParticles(pV.shaderPath.fragmentElement, pV.shaderOptions.uniforms, pV.shaderOptions.samplers, VV);
          tV[0] ? tV[0].effect = XV : this.setCustomEffect(XV, 0)
        }
        const IV = this.serialize(PV),
          SV = !1 === PV && this.particleTexture ? this.particleTexture.clone() : null;
        SV && (IV.textureName = void 0);
        const gV = NX.Parse(IV, this._scene || this._engine, this._rootUrl);
        return gV.name = VV, gV.customShader = pV, gV._customWrappers = tV, SV && (gV.particleTexture = SV), void 0 === XV && (XV = this.emitter), this.noiseTexture && (gV.noiseTexture = this.noiseTexture.clone()), gV.emitter = XV, this.preventAutoStart || gV.start(), gV
      }
    }
    NX.BILLBOARDMODE_Y = 2, NX.BILLBOARDMODE_ALL = 7, NX.BILLBOARDMODE_STRETCHED = 8, NX.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let RX = !1;
    RX || (RX = !0, uX._ParseParticleSystem = NX.Parse)
  },
  55427: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SkyMaterial: () => sV,
      _MaxColorValueForRenderTarget: () => eV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(43358),
      IV = PV(39964),
      SV = PV(43612),
      gV = PV(43665),
      jV = PV(55377),
      ZV = PV(44255),
      cV = PV(43428),
      bV = PV(40011),
      kV = PV(43686),
      LV = PV(43669),
      TV = PV(43659),
      wV = PV(43650);
    class nV extends SV.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function eV(VV) {
      switch (VV) {
        case jV.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case jV.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let sV = (() => {
      var VV;
      let XV, SV, jV, bV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV = gV.b,
        aV = [],
        iV = [],
        zV = [],
        uV = [],
        vV = [],
        DV = [],
        BV = [],
        QV = [],
        oV = [],
        hV = [],
        qV = [],
        GV = [],
        JV = [],
        NV = [],
        RV = [],
        MV = [],
        AV = [],
        yV = [],
        xV = [],
        HV = [],
        mV = [],
        VX = [],
        XX = [],
        PX = [],
        tX = [],
        pX = [],
        fX = [],
        IX = [],
        SX = [],
        gX = [];
      return VV = class extends dV {
        constructor(VV, XV) {
          super(VV, XV, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, tV.k)(this, aV, 1), this.turbidity = ((0, tV.k)(this, iV), (0, tV.k)(this, zV, 10)), this.rayleigh = ((0, tV.k)(this, uV), (0, tV.k)(this, vV, 2)), this.mieCoefficient = ((0, tV.k)(this, DV), (0, tV.k)(this, BV, .005)), this.mieDirectionalG = ((0, tV.k)(this, QV), (0, tV.k)(this, oV, .8)), this.distance = ((0, tV.k)(this, hV), (0, tV.k)(this, qV, 500)), this.inclination = ((0, tV.k)(this, GV), (0, tV.k)(this, JV, .49)), this.azimuth = ((0, tV.k)(this, NV), (0, tV.k)(this, RV, .25)), this.sunPosition = ((0, tV.k)(this, MV), (0, tV.k)(this, AV, new IV.hL(0, 100, 0))), this.useSunPosition = ((0, tV.k)(this, yV), (0, tV.k)(this, xV, !1)), this.cameraOffset = ((0, tV.k)(this, HV), (0, tV.k)(this, mV, IV.hL.Zero())), this.up = ((0, tV.k)(this, VX), (0, tV.k)(this, XX, IV.hL.Up())), this.dithering = ((0, tV.k)(this, PX), (0, tV.k)(this, tX, !1)), this.rawHdrOutput = ((0, tV.k)(this, pX), (0, tV.k)(this, fX, !1)), this.cloudiness = ((0, tV.k)(this, IX), (0, tV.k)(this, SX, 0)), this._cameraPosition = ((0, tV.k)(this, gX), IV.hL.Zero()), this._skyOrientation = new IV.Quaternion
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
        isReadyForSubMesh(XV, PV) {
          const tV = PV._drawWrapper;
          if (this.isFrozen && tV.effect && tV._wasPreviouslyReady) return !0;
          PV.materialDefines || (PV.materialDefines = new nV);
          const pV = PV.materialDefines,
            fV = this.xJ();
          if (this._isReadyForSubMesh(PV)) return !0;
          if ((0, wV.$)(XV, fV, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, pV, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, wV.P)(XV, pV, !0, !1), pV.IMAGEPROCESSINGPOSTPROCESS !== fV.imageProcessingConfiguration.applyByPostProcess && pV.markAsMiscDirty(), pV.DITHER !== this.dithering && pV.markAsMiscDirty(), pV.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && pV.markAsMiscDirty(), pV.isDirty) {
            pV.markAsProcessed(), fV.resetCachedMaterial();
            const XV = new LV.c;
            pV.FOG && XV.addFallback(1, "FOG"), pV.IMAGEPROCESSINGPOSTPROCESS = fV.imageProcessingConfiguration.applyByPostProcess, pV.DITHER = this.dithering, pV.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const tV = [ZV.e.PositionKind];
            pV.VERTEXCOLOR && tV.push(ZV.e.ColorKind);
            const IV = "sky",
              SV = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, TV.e)(SV);
            const gV = pV.toString();
            PV.setEffect(fV.QL().createEffect(IV, {
              attributes: tV,
              uniformsNames: SV,
              uniformBuffersNames: [],
              samplers: [],
              defines: gV,
              fallbacks: XV,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: VV._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, fV.QL()), pV, this._materialContext)
          }
          return !(!PV.effect || !PV.effect.isReady()) && (pV._renderId = fV.getRenderId(), tV._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(VV, XV, PV) {
          const tV = this.xJ(),
            pV = PV.materialDefines;
          if (!pV) return;
          const fV = PV.effect;
          if (!fV) return;
          this._activeEffect = fV, this.bindOnlyWorldMatrix(VV), this._activeEffect.setMatrix("viewProjection", tV.getTransformMatrix()), this._mustRebind(tV, fV, PV) && ((0, TV.i)(fV, this, tV), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, wV.o)(pV, fV, tV)), tV.fogEnabled && XV.applyFog && tV.fogMode !== cV.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", tV.getViewMatrix()), (0, wV.h)(tV, XV, this._activeEffect, this.rawHdrOutput);
          const SV = tV.activeCamera;
          if (SV) {
            const VV = SV.getWorldMatrix();
            this._cameraPosition.x = VV.m[12], this._cameraPosition.y = VV.m[13], this._cameraPosition.z = VV.m[14], this._activeEffect.setVector3("cameraPosition", IV.TmpVectors.hL[0].oB(this._cameraPosition).UgV(tV.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const VV = tV.QL()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", eV(VV?.texture?.type))
          }
          if (!this.useSunPosition) {
            const VV = Math.PI * (this.inclination - .5),
              XV = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(XV) * Math.cos(VV), this.sunPosition.y = this.distance * Math.sin(-VV), this.sunPosition.z = this.distance * Math.sin(XV) * Math.cos(VV), IV.Quaternion.FromUnitVectorsToRef(IV.hL.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(XV, this._activeEffect, PV)
        }
        getAnimatables() {
          return []
        }
        dispose(VV) {
          super.dispose(VV)
        }
        clone(XV) {
          return fV.b.Clone((() => new VV(XV, this.xJ())), this)
        }
        serialize() {
          const VV = super.serialize();
          return VV.customType = "BABYLON.SkyMaterial", VV
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(XV, PV, tV) {
          return fV.b.Parse((() => new VV(XV.name, PV)), XV, PV, tV)
        }
      }, (() => {
        const PV = "function" === typeof Symbol && Symbol.metadata ? Object.create(dV[Symbol.metadata] ?? null) : void 0;
        XV = [(0, pV.K)()], SV = [(0, pV.K)()], jV = [(0, pV.K)()], bV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.G)()], EV = [(0, pV.K)()], OV = [(0, pV.G)()], FV = [(0, pV.G)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], WV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: VV => "luminance" in VV,
            get: VV => VV.luminance,
            set: (VV, XV) => {
              VV.luminance = XV
            }
          },
          metadata: PV
        }, aV, iV), (0, tV.j)(null, null, SV, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: VV => "turbidity" in VV,
            get: VV => VV.turbidity,
            set: (VV, XV) => {
              VV.turbidity = XV
            }
          },
          metadata: PV
        }, zV, uV), (0, tV.j)(null, null, jV, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: VV => "rayleigh" in VV,
            get: VV => VV.rayleigh,
            set: (VV, XV) => {
              VV.rayleigh = XV
            }
          },
          metadata: PV
        }, vV, DV), (0, tV.j)(null, null, bV, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: VV => "mieCoefficient" in VV,
            get: VV => VV.mieCoefficient,
            set: (VV, XV) => {
              VV.mieCoefficient = XV
            }
          },
          metadata: PV
        }, BV, QV), (0, tV.j)(null, null, sV, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: VV => "mieDirectionalG" in VV,
            get: VV => VV.mieDirectionalG,
            set: (VV, XV) => {
              VV.mieDirectionalG = XV
            }
          },
          metadata: PV
        }, oV, hV), (0, tV.j)(null, null, YV, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: VV => "distance" in VV,
            get: VV => VV.distance,
            set: (VV, XV) => {
              VV.distance = XV
            }
          },
          metadata: PV
        }, qV, GV), (0, tV.j)(null, null, UV, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: VV => "inclination" in VV,
            get: VV => VV.inclination,
            set: (VV, XV) => {
              VV.inclination = XV
            }
          },
          metadata: PV
        }, JV, NV), (0, tV.j)(null, null, CV, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: VV => "azimuth" in VV,
            get: VV => VV.azimuth,
            set: (VV, XV) => {
              VV.azimuth = XV
            }
          },
          metadata: PV
        }, RV, MV), (0, tV.j)(null, null, lV, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: VV => "sunPosition" in VV,
            get: VV => VV.sunPosition,
            set: (VV, XV) => {
              VV.sunPosition = XV
            }
          },
          metadata: PV
        }, AV, yV), (0, tV.j)(null, null, EV, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: VV => "useSunPosition" in VV,
            get: VV => VV.useSunPosition,
            set: (VV, XV) => {
              VV.useSunPosition = XV
            }
          },
          metadata: PV
        }, xV, HV), (0, tV.j)(null, null, OV, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: VV => "cameraOffset" in VV,
            get: VV => VV.cameraOffset,
            set: (VV, XV) => {
              VV.cameraOffset = XV
            }
          },
          metadata: PV
        }, mV, VX), (0, tV.j)(null, null, FV, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: VV => "up" in VV,
            get: VV => VV.up,
            set: (VV, XV) => {
              VV.up = XV
            }
          },
          metadata: PV
        }, XX, PX), (0, tV.j)(null, null, KV, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: VV => "dithering" in VV,
            get: VV => VV.dithering,
            set: (VV, XV) => {
              VV.dithering = XV
            }
          },
          metadata: PV
        }, tX, pX), (0, tV.j)(null, null, rV, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: VV => "rawHdrOutput" in VV,
            get: VV => VV.rawHdrOutput,
            set: (VV, XV) => {
              VV.rawHdrOutput = XV
            }
          },
          metadata: PV
        }, fX, IX), (0, tV.j)(null, null, WV, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: VV => "cloudiness" in VV,
            get: VV => VV.cloudiness,
            set: (VV, XV) => {
              VV.cloudiness = XV
            }
          },
          metadata: PV
        }, SX, gX), PV && Object.defineProperty(VV, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PV
        })
      })(), VV._ShaderLoader = new kV.b((() => [PV.e(666).then((() => PV(65940))), PV.e(659).then((() => PV(65943)))]), (() => [PV.e(683).then((() => PV(65947))), PV.e(677).then((() => PV(65951)))])), VV
    })();
    (0, bV.g)("BABYLON.SkyMaterial", sV)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);