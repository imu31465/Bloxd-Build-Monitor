export const id = 403;
export const ids = [403];
export const modules = {
  66232: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(43410),
      sD = FD(66235);
    class UD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = FD, this.XFD = [], this._maxBlockCapacity = JD || 64, this._selectionContent = new kD.e(1024), this._creationFunc = DD
      }
      update(DD, JD, FD) {
        sD.d._CreateBlocks(DD, JD, FD, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      ZFD(DD) {
        for (let JD = 0; JD < this.blocks.length; JD++) {
          this.blocks[JD].addEntry(DD)
        }
      }
      xkD(DD) {
        for (let JD = 0; JD < this.blocks.length; JD++) {
          this.blocks[JD].removeEntry(DD)
        }
      }
      select(DD, JD) {
        this._selectionContent.reset();
        for (let FD = 0; FD < this.blocks.length; FD++) {
          this.blocks[FD].select(DD, this._selectionContent, JD)
        }
        return JD ? this._selectionContent.concat(this.XFD) : this._selectionContent.concatWithNoDuplicate(this.XFD), this._selectionContent
      }
      intersects(DD, JD, FD) {
        this._selectionContent.reset();
        for (let kD = 0; kD < this.blocks.length; kD++) {
          this.blocks[kD].intersects(DD, JD, this._selectionContent, FD)
        }
        return FD ? this._selectionContent.concat(this.XFD) : this._selectionContent.concatWithNoDuplicate(this.XFD), this._selectionContent
      }
      intersectsRay(DD) {
        this._selectionContent.reset();
        for (let JD = 0; JD < this.blocks.length; JD++) {
          this.blocks[JD].intersectsRay(DD, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.XFD), this._selectionContent
      }
    }
    UD.CreationFuncForMeshes = (DD, JD) => {
      const FD = DD.zW();
      !DD.isBlocked && FD.boundingBox.intersectsMinMax(JD.GFD, JD.rFD) && JD.entries.push(DD)
    }, UD.CreationFuncForSubMeshes = (DD, JD) => {
      DD.zW().boundingBox.intersectsMinMax(JD.GFD, JD.rFD) && JD.entries.push(DD)
    }
  },
  66235: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(43276),
      sD = FD(43614);
    class UD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.entries = [], this.WFD = new Array, this._capacity = FD, this._depth = kD, this._maxDepth = sD, this._creationFunc = UD, this._minPoint = DD, this._maxPoint = JD, this.WFD.push(DD.clone()), this.WFD.push(JD.clone()), this.WFD.push(DD.clone()), this.WFD[2].x = JD.x, this.WFD.push(DD.clone()), this.WFD[3].y = JD.y, this.WFD.push(DD.clone()), this.WFD[4].z = JD.z, this.WFD.push(JD.clone()), this.WFD[5].z = DD.z, this.WFD.push(JD.clone()), this.WFD[6].x = DD.x, this.WFD.push(JD.clone()), this.WFD[7].y = DD.y
      }
      get capacity() {
        return this._capacity
      }
      get GFD() {
        return this._minPoint
      }
      get rFD() {
        return this._maxPoint
      }
      addEntry(DD) {
        if (this.blocks)
          for (let JD = 0; JD < this.blocks.length; JD++) {
            this.blocks[JD].addEntry(DD)
          } else this._creationFunc(DD, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(DD) {
        if (this.blocks) {
          for (let JD = 0; JD < this.blocks.length; JD++) {
            this.blocks[JD].removeEntry(DD)
          }
          return
        }
        const JD = this.entries.indexOf(DD);
        JD > -1 && this.entries.splice(JD, 1)
      }
      addEntries(DD) {
        for (let JD = 0; JD < DD.length; JD++) {
          const FD = DD[JD];
          this.addEntry(FD)
        }
      }
      select(DD, JD, FD) {
        if (sD.c.IsInFrustum(this.WFD, DD)) {
          if (this.blocks) {
            for (let kD = 0; kD < this.blocks.length; kD++) {
              this.blocks[kD].select(DD, JD, FD)
            }
            return
          }
          FD ? JD.concat(this.entries) : JD.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(DD, JD, FD, kD) {
        if (sD.c.IntersectsSphere(this._minPoint, this._maxPoint, DD, JD)) {
          if (this.blocks) {
            for (let sD = 0; sD < this.blocks.length; sD++) {
              this.blocks[sD].intersects(DD, JD, FD, kD)
            }
            return
          }
          kD ? FD.concat(this.entries) : FD.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(DD, JD) {
        if (DD.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let FD = 0; FD < this.blocks.length; FD++) {
              this.blocks[FD].intersectsRay(DD, JD)
            }
            return
          }
          JD.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        UD._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(DD, JD, FD, sD, xD, dD, uD, pD) {
        uD.blocks = new Array;
        const zD = new kD.l((JD.x - DD.x) / 2, (JD.y - DD.y) / 2, (JD.z - DD.z) / 2);
        for (let kD = 0; kD < 2; kD++)
          for (let JD = 0; JD < 2; JD++)
            for (let jD = 0; jD < 2; jD++) {
              const tD = DD.add(zD.multiplyByFloats(kD, JD, jD)),
                eD = DD.add(zD.multiplyByFloats(kD + 1, JD + 1, jD + 1)),
                yD = new UD(tD, eD, sD, xD + 1, dD, pD);
              yD.addEntries(FD), uD.blocks.push(yD)
            }
      }
    }
  },
  66241: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(43390),
      sD = FD(43276),
      UD = FD(43730),
      xD = FD(66189),
      dD = FD(43459),
      uD = FD(43115),
      pD = FD(66232);
    class zD {
      constructor(DD) {
        this.name = dD.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new xD.A(sD.l.Zero(), new sD.l(1, 1, 1)), (DD = DD || uD.d.LastCreatedScene) && (this.OF = DD, this.OF.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.OF.getActiveSubMeshCandidates = DD => this.getActiveSubMeshCandidates(DD), this.OF.getCollidingSubMeshCandidates = (DD, JD) => this.getCollidingSubMeshCandidates(DD, JD), this.OF.getIntersectingSubMeshCandidates = (DD, JD) => this.getIntersectingSubMeshCandidates(DD, JD))
      }
      register() {
        this.OF.onMeshRemovedObservable.add((DD => {
          const JD = this.OF.selectionOctree;
          if (void 0 !== JD && null !== JD) {
            const FD = JD.XFD.indexOf(DD); - 1 !== FD && JD.XFD.splice(FD, 1)
          }
        })), this.OF.onMeshImportedObservable.add((DD => {
          const JD = this.OF.selectionOctree;
          void 0 !== JD && null !== JD && JD.ZFD(DD)
        }))
      }
      getActiveMeshCandidates() {
        return this.OF.jkD?.select(this.OF.frustumPlanes) || this.OF._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(DD) {
        if (DD._submeshesOctree && DD.useOctreeForRenderingSelection) {
          return DD._submeshesOctree.select(this.OF.frustumPlanes)
        }
        return this.OF._getDefaultSubMeshCandidates(DD)
      }
      getIntersectingSubMeshCandidates(DD, JD) {
        if (DD._submeshesOctree && DD.useOctreeForPicking) {
          xD.A.TransformToRef(JD, DD.getWorldMatrix(), this._tempRay);
          return DD._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.OF._getDefaultSubMeshCandidates(DD)
      }
      getCollidingSubMeshCandidates(DD, JD) {
        if (DD._submeshesOctree && DD.useOctreeForCollisions) {
          const FD = JD._velocityWorldLength + Math.max(JD._radius.x, JD._radius.y, JD._radius.z);
          return DD._submeshesOctree.intersects(JD._basePointWorld, FD)
        }
        return this.OF._getDefaultSubMeshCandidates(DD)
      }
      rebuild() {}
      dispose() {}
    }
    let jD = !1;
    jD || (jD = !0, kD.f.prototype.createOrUpdateSelectionOctree = function() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        FD = this._getComponent(dD.e.NAME_OCTREE);
      FD || (FD = new zD(this), this.oN(FD)), this.jkD || (this.jkD = new pD.d(pD.d.CreationFuncForMeshes, DD, JD));
      const kD = this.getWorldExtends();
      return this.jkD.update(kD.min, kD.max, this.meshes), this.jkD
    }, Object.defineProperty(kD.f.prototype, "selectionOctree", {
      get: function() {
        return this.jkD
      },
      enumerable: !0,
      configurable: !0
    }), UD.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const FD = this.pW();
      let kD = FD._getComponent(dD.e.NAME_OCTREE);
      kD || (kD = new zD(FD), FD.oN(kD)), this._submeshesOctree || (this._submeshesOctree = new pD.d(pD.d.CreationFuncForSubMeshes, DD, JD)), this.computeWorldMatrix(!0);
      const sD = this.zW().boundingBox;
      return this._submeshesOctree.update(sD.minimumWorld, sD.maximumWorld, this.eZ), this._submeshesOctree
    })
  },
  66189: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => jD,
      e: () => bD,
      g: () => hD,
      h: () => yD,
      i: () => eD,
      l: () => ZD,
      p: () => CD,
      s: () => qD,
      u: () => cD,
      x: () => ID
    });
    var kD = FD(43283),
      sD = FD(43276),
      UD = FD(43287),
      xD = FD(43604),
      dD = FD(43434),
      uD = FD(43115),
      pD = FD(43481);
    const zD = {
      internalPickerForMesh: void 0
    };
    class jD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD.e;
        this.origin = DD, this.direction = JD, this.length = FD, this.epsilon = sD
      }
      clone() {
        return new jD(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kD = jD._TmpVector3[0].LFD(DD.x - FD, DD.y - FD, DD.z - FD),
          sD = jD._TmpVector3[1].LFD(JD.x + FD, JD.y + FD, JD.z + FD);
        let UD, xD, dD, uD, pD = 0,
          zD = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < kD.x || this.origin.x > sD.x) return !1
        } else if (UD = 1 / this.direction.x, xD = (kD.x - this.origin.x) * UD, dD = (sD.x - this.origin.x) * UD, dD === -1 / 0 && (dD = 1 / 0), xD > dD && (uD = xD, xD = dD, dD = uD), pD = Math.max(xD, pD), zD = Math.min(dD, zD), pD > zD) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < kD.y || this.origin.y > sD.y) return !1
        } else if (UD = 1 / this.direction.y, xD = (kD.y - this.origin.y) * UD, dD = (sD.y - this.origin.y) * UD, dD === -1 / 0 && (dD = 1 / 0), xD > dD && (uD = xD, xD = dD, dD = uD), pD = Math.max(xD, pD), zD = Math.min(dD, zD), pD > zD) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < kD.z || this.origin.z > sD.z) return !1
        } else if (UD = 1 / this.direction.z, xD = (kD.z - this.origin.z) * UD, dD = (sD.z - this.origin.z) * UD, dD === -1 / 0 && (dD = 1 / 0), xD > dD && (uD = xD, xD = dD, dD = uD), pD = Math.max(xD, pD), zD = Math.min(dD, zD), pD > zD) return !1;
        return !0
      }
      intersectsBox(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(DD.minimum, DD.maximum, JD)
      }
      intersectsSphere(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = DD.center.x - this.origin.x,
          kD = DD.center.y - this.origin.y,
          sD = DD.center.z - this.origin.z,
          UD = FD * FD + kD * kD + sD * sD,
          xD = DD.radius + JD,
          dD = xD * xD;
        if (UD <= dD) return !0;
        const uD = FD * this.direction.x + kD * this.direction.y + sD * this.direction.z;
        if (uD < 0) return !1;
        return UD - uD * uD <= dD
      }
      intersectsTriangle(DD, JD, FD) {
        const kD = jD._TmpVector3[0],
          UD = jD._TmpVector3[1],
          dD = jD._TmpVector3[2],
          uD = jD._TmpVector3[3],
          pD = jD._TmpVector3[4];
        JD.subtractToRef(DD, kD), FD.subtractToRef(DD, UD), sD.l.CrossToRef(this.direction, UD, dD);
        const zD = sD.l.Dot(kD, dD);
        if (0 === zD) return null;
        const tD = 1 / zD;
        this.origin.subtractToRef(DD, uD);
        const eD = sD.l.Dot(uD, dD) * tD;
        if (eD < -this.epsilon || eD > 1 + this.epsilon) return null;
        sD.l.CrossToRef(uD, kD, pD);
        const yD = sD.l.Dot(this.direction, pD) * tD;
        if (yD < -this.epsilon || eD + yD > 1 + this.epsilon) return null;
        const hD = sD.l.Dot(UD, pD) * tD;
        return hD > this.length || hD < 0 ? null : new xD.d(1 - eD - yD, eD, hD)
      }
      intersectsPlane(DD) {
        let JD;
        const FD = sD.l.Dot(DD.normal, this.direction);
        if (Math.abs(FD) < 9.99999997475243e-7) return null;
        {
          const kD = sD.l.Dot(DD.normal, this.origin);
          return JD = (-DD.d - kD) / FD, JD < 0 ? JD < -9.99999997475243e-7 ? null : 0 : JD
        }
      }
      intersectsAxis(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (DD) {
          case "y": {
            const DD = (this.origin.y - JD) / this.direction.y;
            return DD > 0 ? null : new sD.l(this.origin.x + this.direction.x * -DD, JD, this.origin.z + this.direction.z * -DD)
          }
          case "x": {
            const DD = (this.origin.x - JD) / this.direction.x;
            return DD > 0 ? null : new sD.l(JD, this.origin.y + this.direction.y * -DD, this.origin.z + this.direction.z * -DD)
          }
          case "z": {
            const DD = (this.origin.z - JD) / this.direction.z;
            return DD > 0 ? null : new sD.l(this.origin.x + this.direction.x * -DD, this.origin.y + this.direction.y * -DD, JD)
          }
          default:
            return null
        }
      }
      bkD(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          UD = arguments.length > 4 ? arguments[4] : void 0,
          xD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const dD = sD.i.Matrix[0];
        return DD.getWorldMatrix().invertToRef(dD), this._tmpRay ? jD.TransformToRef(this, dD, this._tmpRay) : this._tmpRay = jD.Transform(this, dD), DD.intersects(this._tmpRay, JD, FD, kD, UD, xD)
      }
      intersectsMeshes(DD, JD, FD) {
        FD ? FD.length = 0 : FD = [];
        for (let kD = 0; kD < DD.length; kD++) {
          const sD = this.bkD(DD[kD], JD);
          sD.hit && FD.push(sD)
        }
        return FD.sort(this._comparePickingInfo), FD
      }
      _comparePickingInfo(DD, JD) {
        return DD.distance < JD.distance ? -1 : DD.distance > JD.distance ? 1 : 0
      }
      intersectionSegment(DD, JD, FD) {
        const kD = this.origin,
          UD = sD.i.mC[0],
          xD = sD.i.mC[1],
          dD = sD.i.mC[2],
          uD = sD.i.mC[3];
        JD.subtractToRef(DD, UD), this.direction.scaleToRef(jD._Rayl, dD), kD.addToRef(dD, xD), DD.subtractToRef(kD, uD);
        const pD = sD.l.Dot(UD, UD),
          zD = sD.l.Dot(UD, dD),
          tD = sD.l.Dot(dD, dD),
          eD = sD.l.Dot(UD, uD),
          yD = sD.l.Dot(dD, uD),
          hD = pD * tD - zD * zD;
        let rD, GD, BD = hD,
          LD = hD;
        hD < jD._Smallnum ? (rD = 0, BD = 1, GD = yD, LD = tD) : (rD = zD * yD - tD * eD, GD = pD * yD - zD * eD, rD < 0 ? (rD = 0, GD = yD, LD = tD) : rD > BD && (rD = BD, GD = yD + zD, LD = tD)), GD < 0 ? (GD = 0, -eD < 0 ? rD = 0 : -eD > pD ? rD = BD : (rD = -eD, BD = pD)) : GD > LD && (GD = LD, -eD + zD < 0 ? rD = 0 : -eD + zD > pD ? rD = BD : (rD = -eD + zD, BD = pD));
        const SD = Math.abs(rD) < jD._Smallnum ? 0 : rD / BD,
          fD = Math.abs(GD) < jD._Smallnum ? 0 : GD / LD,
          nD = sD.i.mC[4];
        dD.scaleToRef(fD, nD);
        const qD = sD.i.mC[5];
        UD.scaleToRef(SD, qD), qD.addInPlace(uD);
        const ID = sD.i.mC[6];
        qD.subtractToRef(nD, ID);
        return fD > 0 && fD <= this.length && ID.lengthSquared() < FD * FD ? qD.length() : -1
      }
      update(DD, JD, FD, kD, UD, xD, dD) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          jD._RayDistant || (jD._RayDistant = jD.Zero()), jD._RayDistant.unprojectRayToRef(DD, JD, FD, kD, sD.c.IdentityReadOnly, xD, dD);
          const uD = sD.i.Matrix[0];
          UD.invertToRef(uD), jD.TransformToRef(jD._RayDistant, uD, this)
        } else this.unprojectRayToRef(DD, JD, FD, kD, UD, xD, dD);
        return this
      }
      static Zero() {
        return new jD(sD.l.Zero(), sD.l.Zero())
      }
      static CreateNew(DD, JD, FD, kD, sD, UD, xD) {
        return jD.Zero().update(DD, JD, FD, kD, sD, UD, xD)
      }
      static CreateNewFromTo(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD.c.IdentityReadOnly;
        const kD = new jD(new sD.l(0, 0, 0), new sD.l(0, 0, 0));
        return jD.CreateFromToToRef(DD, JD, kD, FD)
      }
      static CreateFromToToRef(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sD.c.IdentityReadOnly;
        FD.origin.lH(DD);
        const UD = JD.subtractToRef(DD, FD.direction),
          xD = Math.sqrt(UD.x * UD.x + UD.y * UD.y + UD.z * UD.z);
        return FD.length = xD, FD.direction.normalize(), jD.TransformToRef(FD, kD, FD)
      }
      static Transform(DD, JD) {
        const FD = new jD(new sD.l(0, 0, 0), new sD.l(0, 0, 0));
        return jD.TransformToRef(DD, JD, FD), FD
      }
      static TransformToRef(DD, JD, FD) {
        sD.l.TransformCoordinatesToRef(DD.origin, JD, FD.origin), sD.l.TransformNormalToRef(DD.direction, JD, FD.direction), FD.length = DD.length, FD.epsilon = DD.epsilon;
        const kD = FD.direction,
          UD = kD.length();
        if (0 !== UD && 1 !== UD) {
          const DD = 1 / UD;
          kD.x *= DD, kD.y *= DD, kD.z *= DD, FD.length *= UD
        }
        return FD
      }
      unprojectRayToRef(DD, JD, FD, kD, UD, xD, dD) {
        const pD = sD.i.Matrix[0];
        UD.multiplyToRef(xD, pD), pD.multiplyToRef(dD, pD), pD.invert();
        const zD = uD.d.LastCreatedEngine,
          jD = sD.i.mC[0];
        jD.x = DD / FD * 2 - 1, jD.y = -(JD / kD * 2 - 1), jD.z = zD?.YH ? 1 : zD?.isNDCHalfZRange ? 0 : -1;
        const tD = sD.i.mC[1].LFD(jD.x, jD.y, 1 - 1e-8),
          eD = sD.i.mC[2],
          yD = sD.i.mC[3];
        sD.l.TransformCoordinatesToRef(jD, pD, eD), sD.l.TransformCoordinatesToRef(tD, pD, yD), this.origin.lH(eD), yD.subtractToRef(eD, this.direction), this.direction.normalize()
      }
    }

    function tD(DD, JD, FD, kD, sD) {
      let UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const xD = jD.Zero();
      return eD(DD, JD, FD, kD, xD, sD, UD), xD
    }

    function eD(DD, JD, FD, kD, UD, xD) {
      let dD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        uD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const pD = DD.vG();
      if (!xD && !(xD = DD.activeCamera) && !(xD = DD.cameraToUseForPointers)) return DD;
      const zD = xD.viewport,
        jD = pD.getRenderHeight(),
        {
          x: tD,
          y: eD,
          width: yD,
          height: hD
        } = zD.toGlobal(pD.getRenderWidth(), jD),
        rD = 1 / pD.getHardwareScalingLevel();
      return JD = JD * rD - tD, FD = FD * rD - (jD - eD - hD), UD.update(JD, FD, yD, hD, kD || sD.c.IdentityReadOnly, dD ? sD.c.IdentityReadOnly : xD.getViewMatrix(), xD.getProjectionMatrix(), uD), DD
    }

    function yD(DD, JD, FD, kD) {
      const sD = jD.Zero();
      return hD(DD, JD, FD, sD, kD), sD
    }

    function hD(DD, JD, FD, kD, UD) {
      if (!dD.e) return DD;
      const xD = DD.vG();
      if (!UD && !(UD = DD.activeCamera) && !(UD = DD.cameraToUseForPointers)) throw new Error("Active camera not set");
      const uD = UD.viewport,
        pD = xD.getRenderHeight(),
        {
          x: zD,
          y: jD,
          width: tD,
          height: eD
        } = uD.toGlobal(xD.getRenderWidth(), pD),
        yD = sD.c.Identity(),
        hD = 1 / xD.getHardwareScalingLevel();
      return JD = JD * hD - zD, FD = FD * hD - (pD - jD - eD), kD.update(JD, FD, tD, eD, yD, yD, UD.getProjectionMatrix()), DD
    }

    function rD(DD, JD, FD, kD, sD, UD, xD, dD) {
      return GD(DD, FD, kD, JD(kD, FD.enableDistantPicking), sD, UD, xD, dD)
    }

    function GD(DD, JD, FD, kD, sD, UD, xD, dD) {
      const uD = JD.intersects(kD, sD, xD, UD, FD, dD);
      return uD && uD.hit ? !sD && null != DD && uD.distance >= DD.distance ? null : uD : null
    }

    function BD(DD, JD) {
      return "InstancedLinesMesh" === DD || "LinesMesh" === DD ? JD.intersectionThreshold : 0
    }

    function LD(DD) {
      const JD = DD.getClassName();
      if ("GreasedLineMesh" === JD) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const FD = DD.rawBoundingInfo;
      return {
        rawBoundingInfo: FD,
        intersectionThreshold: FD ? BD(JD, DD) : 0
      }
    }

    function SD(DD, JD, FD, kD, sD) {
      const UD = DD(FD, JD.enableDistantPicking);
      return UD.intersectsSphere(kD.ykD, sD) && UD.intersectsBox(kD.boundingBox, sD) ? UD : null
    }

    function fD(DD, JD, FD, kD, UD, xD) {
      let uD = null;
      const pD = !!(DD.activeCameras && DD.activeCameras.length > 1 && DD.cameraToUseForPointers !== DD.activeCamera),
        jD = DD.cameraToUseForPointers || DD.activeCamera,
        tD = zD.internalPickerForMesh || rD,
        eD = tD === rD;
      for (let dD = 0; dD < DD.meshes.length; dD++) {
        const zD = DD.meshes[dD];
        if (FD) {
          if (!FD(zD, -1)) continue
        } else if (!zD.isEnabled() || !zD.isVisible || !zD.pM) continue;
        const yD = pD && zD.isWorldMatrixCameraDependent(),
          hD = zD.computeWorldMatrix(yD, jD);
        if (zD.hasThinInstances && zD.FsD) {
          const DD = tD(uD, JD, zD, hD, !0, !0, xD);
          if (DD) {
            if (UD) return DD;
            const {
              rawBoundingInfo: dD,
              intersectionThreshold: pD
            } = LD(zD), jD = zD._thinInstanceDataStorage.matrixData;
            if (jD) {
              const DD = sD.i.Matrix[0],
                yD = sD.i.Matrix[1],
                rD = Math.min(zD.ssD, jD.length >> 4);
              for (let BD = 0; BD < rD; BD++) {
                if (FD && !FD(zD, BD)) continue;
                sD.c.FromArrayToRef(jD, BD << 4, DD), DD.multiplyToRef(hD, yD);
                const rD = eD && dD ? SD(JD, zD, yD, dD, pD) : null;
                if (eD && dD && !rD) continue;
                const LD = eD && rD ? GD(uD, zD, yD, rD, kD, UD, xD, !0) : tD(uD, JD, zD, yD, kD, UD, xD, !0);
                if (LD && (uD = LD, uD.thinInstanceIndex = BD, kD)) return uD
              }
            }
          }
        } else {
          const DD = tD(uD, JD, zD, hD, kD, UD, xD);
          if (DD && (uD = DD, kD)) return uD
        }
      }
      return uD || new dD.e
    }

    function nD(DD, JD, FD, kD) {
      if (!dD.e) return null;
      const UD = [],
        xD = !!(DD.activeCameras && DD.activeCameras.length > 1 && DD.cameraToUseForPointers !== DD.activeCamera),
        uD = DD.cameraToUseForPointers || DD.activeCamera,
        pD = zD.internalPickerForMesh || rD,
        jD = pD === rD;
      for (let dD = 0; dD < DD.meshes.length; dD++) {
        const zD = DD.meshes[dD];
        if (FD) {
          if (!FD(zD, -1)) continue
        } else if (!zD.isEnabled() || !zD.isVisible || !zD.pM) continue;
        const tD = xD && zD.isWorldMatrixCameraDependent(),
          eD = zD.computeWorldMatrix(tD, uD);
        if (zD.hasThinInstances && zD.FsD) {
          if (pD(null, JD, zD, eD, !0, !0, kD)) {
            const {
              rawBoundingInfo: DD,
              intersectionThreshold: xD
            } = LD(zD), dD = zD._thinInstanceDataStorage.matrixData;
            if (dD) {
              const uD = sD.i.Matrix[0],
                tD = sD.i.Matrix[1],
                yD = Math.min(zD.ssD, dD.length >> 4);
              for (let hD = 0; hD < yD; hD++) {
                if (FD && !FD(zD, hD)) continue;
                sD.c.FromArrayToRef(dD, hD << 4, uD), uD.multiplyToRef(eD, tD);
                const yD = jD && DD ? SD(JD, zD, tD, DD, xD) : null;
                if (jD && DD && !yD) continue;
                const rD = jD && yD ? GD(null, zD, tD, yD, !1, !1, kD, !0) : pD(null, JD, zD, tD, !1, !1, kD, !0);
                rD && (rD.thinInstanceIndex = hD, UD.push(rD))
              }
            }
          }
        } else {
          const DD = pD(null, JD, zD, eD, !1, !1, kD);
          DD && UD.push(DD)
        }
      }
      return UD
    }

    function qD(DD, JD, FD, kD, UD, xD) {
      if (!dD.e) return null;
      const uD = fD(DD, (kD => (DD._tempPickingRay || (DD._tempPickingRay = jD.Zero()), eD(DD, JD, FD, kD, DD._tempPickingRay, xD || null), DD._tempPickingRay)), kD, UD, !0);
      return uD && (uD.ray = tD(DD, JD, FD, sD.c.Identity(), xD || null)), uD
    }

    function ID(DD, JD, FD, kD, UD, xD, dD) {
      const uD = fD(DD, ((kD, sD) => (DD._tempPickingRay || (DD._tempPickingRay = jD.Zero()), eD(DD, JD, FD, kD, DD._tempPickingRay, xD || null, !1, sD), DD._tempPickingRay)), kD, UD, !1, dD);
      return uD && (uD.ray = tD(DD, JD, FD, sD.c.Identity(), xD || null)), uD
    }

    function cD(DD, JD, FD, kD, UD) {
      const xD = fD(DD, (FD => (DD._pickWithRayInverseMatrix || (DD._pickWithRayInverseMatrix = sD.c.Identity()), FD.invertToRef(DD._pickWithRayInverseMatrix), DD._cachedRayForTransform || (DD._cachedRayForTransform = jD.Zero()), jD.TransformToRef(JD, DD._pickWithRayInverseMatrix, DD._cachedRayForTransform), DD._cachedRayForTransform)), FD, kD, !1, UD);
      return xD && (xD.ray = JD), xD
    }

    function CD(DD, JD, FD, kD, sD, UD) {
      return nD(DD, (kD => tD(DD, JD, FD, kD, sD || null)), kD, UD)
    }

    function ZD(DD, JD, FD, kD) {
      return nD(DD, (FD => (DD._pickWithRayInverseMatrix || (DD._pickWithRayInverseMatrix = sD.c.Identity()), FD.invertToRef(DD._pickWithRayInverseMatrix), DD._cachedRayForTransform || (DD._cachedRayForTransform = jD.Zero()), jD.TransformToRef(JD, DD._pickWithRayInverseMatrix, DD._cachedRayForTransform), DD._cachedRayForTransform)), FD, kD)
    }

    function VD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kD = arguments.length > 3 ? arguments[3] : void 0,
        UD = arguments.length > 4 ? arguments[4] : void 0;
      kD || (kD = DD.getWorldMatrix()), JD.length = FD, UD ? JD.origin.lH(UD) : JD.origin.lH(DD.position);
      const xD = sD.i.mC[2];
      xD.set(0, 0, DD._scene.useRightHandedSystem ? -1 : 1);
      const dD = sD.i.mC[3];
      return sD.l.TransformNormalToRef(xD, kD, dD), sD.l.NormalizeToRef(dD, JD.direction), JD
    }

    function bD(DD, JD) {
      JD && (JD.prototype.getForwardRay = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          JD = arguments.length > 1 ? arguments[1] : void 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        return VD(this, new jD(sD.l.Zero(), sD.l.Zero(), DD), DD, JD, FD)
      }, JD.prototype.getForwardRayToRef = function(DD) {
        return VD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), DD && (pD.c._IsPickingAvailable = !0, DD.prototype.createPickingRay = function(DD, JD, FD, kD) {
        return tD(this, DD, JD, FD, kD, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    jD._TmpVector3 = (0, UD.b)(6, sD.l.Zero), jD._RayDistant = jD.Zero(), jD._Smallnum = 1e-8, jD._Rayl = 1e9
  },
  66184: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD.A
    });
    var kD = FD(43390),
      sD = FD(43521),
      UD = FD(66189);
    let xD = !1;
    xD || (xD = !0, (0, UD.e)(kD.f, sD.b), kD.f.prototype.createPickingRayToRef = function(DD, JD, FD, kD, sD) {
      let xD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        dD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, UD.i)(this, DD, JD, FD, kD, sD, xD, dD)
    }, kD.f.prototype.createPickingRayInCameraSpace = function(DD, JD, FD) {
      return (0, UD.h)(this, DD, JD, FD)
    }, kD.f.prototype.createPickingRayInCameraSpaceToRef = function(DD, JD, FD, kD) {
      return (0, UD.g)(this, DD, JD, FD, kD)
    }, kD.f.prototype.pickWithBoundingInfo = function(DD, JD, FD, kD, sD) {
      return (0, UD.s)(this, DD, JD, FD, kD, sD)
    }, kD.f.prototype.pe = function(DD, JD, FD, kD, sD, xD) {
      let dD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, UD.x)(this, DD, JD, FD, kD, sD, xD, dD)
    }, kD.f.prototype.pickWithRay = function(DD, JD, FD, kD) {
      return (0, UD.u)(this, DD, JD, FD, kD)
    }, kD.f.prototype.multiPick = function(DD, JD, FD, kD, sD) {
      return (0, UD.p)(this, DD, JD, FD, kD, sD)
    }, kD.f.prototype.multiPickWithRay = function(DD, JD, FD) {
      return (0, UD.l)(this, DD, JD, FD)
    })
  },
  66228: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    class kD {}
    kD.AUTOSAMPLERSUFFIX = "Sampler", kD.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", kD.ALPHA_DISABLE = 0, kD.ALPHA_ADD = 1, kD.ALPHA_COMBINE = 2, kD.ALPHA_SUBTRACT = 3, kD.ALPHA_MULTIPLY = 4, kD.ALPHA_MAXIMIZED = 5, kD.ALPHA_ONEONE = 6, kD.ALPHA_PREMULTIPLIED = 7, kD.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, kD.ALPHA_INTERPOLATE = 9, kD.ALPHA_SCREENMODE = 10, kD.ALPHA_ONEONE_ONEONE = 11, kD.ALPHA_ALPHATOCOLOR = 12, kD.ALPHA_REVERSEONEMINUS = 13, kD.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, kD.ALPHA_ONEONE_ONEZERO = 15, kD.ALPHA_EXCLUSION = 16, kD.ALPHA_LAYER_ACCUMULATE = 17, kD.ALPHA_MIN = 18, kD.ALPHA_MAX = 19, kD.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, kD.ALPHA_REPLACE_COLOR = 21, kD.ALPHA_EQUATION_ADD = 0, kD.ALPHA_EQUATION_SUBSTRACT = 1, kD.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, kD.ALPHA_EQUATION_MAX = 3, kD.ALPHA_EQUATION_MIN = 4, kD.ALPHA_EQUATION_DARKEN = 5, kD.DELAYLOADSTATE_NONE = 0, kD.DELAYLOADSTATE_LOADED = 1, kD.DELAYLOADSTATE_LOADING = 2, kD.DELAYLOADSTATE_NOTLOADED = 4, kD.NEVER = 512, kD.ALWAYS = 519, kD.LESS = 513, kD.EQUAL = 514, kD.LEQUAL = 515, kD.GREATER = 516, kD.GEQUAL = 518, kD.NOTEQUAL = 517, kD.KEEP = 7680, kD.ZERO = 0, kD.REPLACE = 7681, kD.INCR = 7682, kD.DECR = 7683, kD.INVERT = 5386, kD.INCR_WRAP = 34055, kD.DECR_WRAP = 34056, kD.TEXTURE_CLAMP_ADDRESSMODE = 0, kD.TEXTURE_WRAP_ADDRESSMODE = 1, kD.TEXTURE_MIRROR_ADDRESSMODE = 2, kD.TEXTURE_REPETITION_NONE = 0, kD.TEXTURE_REPETITION_NOISE_BLEND = 1, kD.TEXTURE_REPETITION_HEX_TILING = 2, kD.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, kD.TEXTURE_REPETITION_VORONOI_BOMBING = 4, kD.TEXTURE_CREATIONFLAG_STORAGE = 1, kD.TEXTUREFORMAT_ALPHA = 0, kD.TEXTUREFORMAT_LUMINANCE = 1, kD.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, kD.TEXTUREFORMAT_RGB = 4, kD.TEXTUREFORMAT_RGBA = 5, kD.TEXTUREFORMAT_RED = 6, kD.TEXTUREFORMAT_R = 6, kD.TEXTUREFORMAT_R16_UNORM = 33322, kD.TEXTUREFORMAT_RG16_UNORM = 33324, kD.TEXTUREFORMAT_RGB16_UNORM = 32852, kD.TEXTUREFORMAT_RGBA16_UNORM = 32859, kD.TEXTUREFORMAT_R16_SNORM = 36760, kD.TEXTUREFORMAT_RG16_SNORM = 36761, kD.TEXTUREFORMAT_RGB16_SNORM = 36762, kD.TEXTUREFORMAT_RGBA16_SNORM = 36763, kD.TEXTUREFORMAT_RG = 7, kD.TEXTUREFORMAT_RED_INTEGER = 8, kD.TEXTUREFORMAT_R_INTEGER = 8, kD.TEXTUREFORMAT_RG_INTEGER = 9, kD.TEXTUREFORMAT_RGB_INTEGER = 10, kD.TEXTUREFORMAT_RGBA_INTEGER = 11, kD.TEXTUREFORMAT_BGRA = 12, kD.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, kD.TEXTUREFORMAT_DEPTH32_FLOAT = 14, kD.TEXTUREFORMAT_DEPTH16 = 15, kD.TEXTUREFORMAT_DEPTH24 = 16, kD.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, kD.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, kD.TEXTUREFORMAT_STENCIL8 = 19, kD.TEXTUREFORMAT_UNDEFINED = 4294967295, kD.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, kD.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, kD.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, kD.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, kD.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, kD.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, kD.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, kD.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, kD.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, kD.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, kD.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, kD.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, kD.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, kD.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, kD.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, kD.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, kD.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, kD.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, kD.TEXTURETYPE_UNSIGNED_BYTE = 0, kD.TEXTURETYPE_UNSIGNED_INT = 0, kD.TEXTURETYPE_FLOAT = 1, kD.TEXTURETYPE_HALF_FLOAT = 2, kD.TEXTURETYPE_BYTE = 3, kD.TEXTURETYPE_SHORT = 4, kD.TEXTURETYPE_UNSIGNED_SHORT = 5, kD.TEXTURETYPE_INT = 6, kD.TEXTURETYPE_UNSIGNED_INTEGER = 7, kD.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, kD.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, kD.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, kD.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, kD.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, kD.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, kD.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, kD.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, kD.TEXTURETYPE_UNDEFINED = 16, kD.TEXTURE_2D = 3553, kD.TEXTURE_2D_ARRAY = 35866, kD.TEXTURE_CUBE_MAP = 34067, kD.TEXTURE_CUBE_MAP_ARRAY = 3735928559, kD.TEXTURE_3D = 32879, kD.TEXTURE_NEAREST_SAMPLINGMODE = 1, kD.TEXTURE_NEAREST_NEAREST = 1, kD.TEXTURE_BILINEAR_SAMPLINGMODE = 2, kD.TEXTURE_LINEAR_LINEAR = 2, kD.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, kD.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, kD.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, kD.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, kD.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, kD.TEXTURE_NEAREST_LINEAR = 7, kD.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, kD.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, kD.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, kD.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, kD.TEXTURE_LINEAR_NEAREST = 12, kD.TEXTURE_EXPLICIT_MODE = 0, kD.TEXTURE_SPHERICAL_MODE = 1, kD.TEXTURE_PLANAR_MODE = 2, kD.TEXTURE_CUBIC_MODE = 3, kD.TEXTURE_PROJECTION_MODE = 4, kD.TEXTURE_SKYBOX_MODE = 5, kD.TEXTURE_INVCUBIC_MODE = 6, kD.TEXTURE_EQUIRECTANGULAR_MODE = 7, kD.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, kD.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, kD.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, kD.TEXTURE_FILTERING_QUALITY_HIGH = 64, kD.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, kD.TEXTURE_FILTERING_QUALITY_LOW = 8, kD.SCALEMODE_FLOOR = 1, kD.SCALEMODE_NEAREST = 2, kD.SCALEMODE_CEILING = 3, kD.MATERIAL_TextureDirtyFlag = 1, kD.MATERIAL_LightDirtyFlag = 2, kD.MATERIAL_FresnelDirtyFlag = 4, kD.MATERIAL_AttributesDirtyFlag = 8, kD.MATERIAL_MiscDirtyFlag = 16, kD.MATERIAL_PrePassDirtyFlag = 32, kD.MATERIAL_ImageProcessingDirtyFlag = 64, kD.MATERIAL_AllDirtyFlag = 127, kD.MATERIAL_TriangleFillMode = 0, kD.MATERIAL_WireFrameFillMode = 1, kD.MATERIAL_PointFillMode = 2, kD.MATERIAL_PointListDrawMode = 3, kD.MATERIAL_LineListDrawMode = 4, kD.MATERIAL_LineLoopDrawMode = 5, kD.MATERIAL_LineStripDrawMode = 6, kD.MATERIAL_TriangleStripDrawMode = 7, kD.MATERIAL_TriangleFanDrawMode = 8, kD.MATERIAL_ClockWiseSideOrientation = 0, kD.MATERIAL_CounterClockWiseSideOrientation = 1, kD.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, kD.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, kD.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, kD.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, kD.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, kD.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, kD.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, kD.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, kD.ACTION_NothingTrigger = 0, kD.ACTION_OnPickTrigger = 1, kD.ACTION_OnLeftPickTrigger = 2, kD.ACTION_OnRightPickTrigger = 3, kD.ACTION_OnCenterPickTrigger = 4, kD.ACTION_OnPickDownTrigger = 5, kD.ACTION_OnDoublePickTrigger = 6, kD.ACTION_OnPickUpTrigger = 7, kD.ACTION_OnPickOutTrigger = 16, kD.ACTION_OnLongPressTrigger = 8, kD.ACTION_OnPointerOverTrigger = 9, kD.ACTION_OnPointerOutTrigger = 10, kD.ACTION_OnEveryFrameTrigger = 11, kD.ACTION_OnIntersectionEnterTrigger = 12, kD.ACTION_OnIntersectionExitTrigger = 13, kD.ACTION_OnKeyDownTrigger = 14, kD.ACTION_OnKeyUpTrigger = 15, kD.PARTICLES_BILLBOARDMODE_Y = 2, kD.PARTICLES_BILLBOARDMODE_ALL = 7, kD.PARTICLES_BILLBOARDMODE_STRETCHED = 8, kD.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, kD.MESHES_CULLINGSTRATEGY_STANDARD = 0, kD.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, kD.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, kD.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, kD.SCENELOADER_NO_LOGGING = 0, kD.SCENELOADER_MINIMAL_LOGGING = 1, kD.SCENELOADER_SUMMARY_LOGGING = 2, kD.SCENELOADER_DETAILED_LOGGING = 3, kD.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, kD.PREPASS_POSITION_TEXTURE_TYPE = 1, kD.PREPASS_VELOCITY_TEXTURE_TYPE = 2, kD.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, kD.PREPASS_COLOR_TEXTURE_TYPE = 4, kD.PREPASS_DEPTH_TEXTURE_TYPE = 5, kD.PREPASS_NORMAL_TEXTURE_TYPE = 6, kD.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, kD.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, kD.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, kD.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, kD.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, kD.PREPASS_ALBEDO_TEXTURE_TYPE = 12, kD.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, kD.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, kD.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, kD.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, kD.BUFFER_CREATIONFLAG_READ = 1, kD.BUFFER_CREATIONFLAG_WRITE = 2, kD.BUFFER_CREATIONFLAG_READWRITE = 3, kD.BUFFER_CREATIONFLAG_UNIFORM = 4, kD.BUFFER_CREATIONFLAG_VERTEX = 8, kD.BUFFER_CREATIONFLAG_INDEX = 16, kD.BUFFER_CREATIONFLAG_STORAGE = 32, kD.BUFFER_CREATIONFLAG_INDIRECT = 64, kD.RENDERPASS_MAIN = 0, kD.INPUT_ALT_KEY = 18, kD.INPUT_CTRL_KEY = 17, kD.INPUT_META_KEY1 = 91, kD.INPUT_META_KEY2 = 92, kD.INPUT_META_KEY3 = 93, kD.INPUT_SHIFT_KEY = 16, kD.SNAPSHOTRENDERING_STANDARD = 0, kD.SNAPSHOTRENDERING_FAST = 1, kD.PERSPECTIVE_CAMERA = 0, kD.ORTHOGRAPHIC_CAMERA = 1, kD.FOVMODE_VERTICAL_FIXED = 0, kD.FOVMODE_HORIZONTAL_FIXED = 1, kD.RIG_MODE_NONE = 0, kD.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, kD.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, kD.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, kD.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, kD.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, kD.RIG_MODE_VR = 20, kD.RIG_MODE_CUSTOM = 22, kD.MAX_SUPPORTED_UV_SETS = 6, kD.GL_ALPHA_EQUATION_ADD = 32774, kD.GL_ALPHA_EQUATION_MIN = 32775, kD.GL_ALPHA_EQUATION_MAX = 32776, kD.GL_ALPHA_EQUATION_SUBTRACT = 32778, kD.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, kD.GL_ALPHA_FUNCTION_SRC = 768, kD.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, kD.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, kD.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, kD.GL_ALPHA_FUNCTION_DST_ALPHA = 772, kD.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, kD.GL_ALPHA_FUNCTION_DST_COLOR = 774, kD.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, kD.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, kD.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, kD.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, kD.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, kD.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, kD.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, kD.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, kD.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, kD.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, kD.SnippetUrl = "https://snippet.babylonjs.com", kD.FOGMODE_NONE = 0, kD.FOGMODE_EXP = 1, kD.FOGMODE_EXP2 = 2, kD.FOGMODE_LINEAR = 3, kD.BYTE = 5120, kD.UNSIGNED_BYTE = 5121, kD.SHORT = 5122, kD.UNSIGNED_SHORT = 5123, kD.INT = 5124, kD.UNSIGNED_INT = 5125, kD.FLOAT = 5126, kD.HALF_FLOAT = 5131, kD.PositionKind = "position", kD.NormalKind = "normal", kD.TangentKind = "tangent", kD.UVKind = "uv", kD.UV2Kind = "uv2", kD.UV3Kind = "uv3", kD.UV4Kind = "uv4", kD.UV5Kind = "uv5", kD.UV6Kind = "uv6", kD.ColorKind = "color", kD.ColorInstanceKind = "instanceColor", kD.MatricesIndicesKind = "matricesIndices", kD.MatricesWeightsKind = "matricesWeights", kD.MatricesIndicesExtraKind = "matricesIndicesExtra", kD.MatricesWeightsExtraKind = "matricesWeightsExtra", kD.ANIMATIONTYPE_FLOAT = 0, kD.ANIMATIONTYPE_VECTOR3 = 1, kD.ANIMATIONTYPE_QUATERNION = 2, kD.ANIMATIONTYPE_MATRIX = 3, kD.ANIMATIONTYPE_COLOR3 = 4, kD.ANIMATIONTYPE_COLOR4 = 7, kD.ANIMATIONTYPE_VECTOR2 = 5, kD.ANIMATIONTYPE_SIZE = 6, kD.ShadowMinZ = 0, kD.ShadowMaxZ = 1e4, kD.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, kD.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66196: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD
    });
    var kD = FD(43307),
      sD = FD(43310),
      UD = FD(43276),
      xD = FD(43557),
      dD = FD(43537);
    let uD = (() => {
      var DD;
      let JD, FD, uD, pD, zD = xD.b,
        jD = [];
      return DD = class extends zD {
        constructor() {
          super(...arguments), this._position = (0, kD.l)(this, jD), this._needProjectionMatrixCompute = !0, this._viewMatrix = UD.c.Identity(), this._projectionMatrix = UD.c.Identity()
        }
        _setPosition(DD) {
          this._position = DD
        }
        get position() {
          return this._position
        }
        set position(DD) {
          this._setPosition(DD)
        }
        _setDirection(DD) {
          this._direction = DD
        }
        get direction() {
          return this._direction
        }
        set direction(DD) {
          this._setDirection(DD)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(DD) {
          this._shadowMinZ = DD, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(DD) {
          this._shadowMaxZ = DD, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = UD.l.Zero()), UD.l.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = UD.l.Zero()), UD.l.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(DD) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(DD) {
          return this.direction = UD.l.Normalize(DD.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const DD = UD.l.Cross(this.direction, dD.c.Y),
            JD = UD.l.Cross(DD, this.direction);
          return UD.l.RotationFromAxis(DD, JD, this.direction)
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
          super._initCache(), this._cache.position = UD.l.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(DD) {
          return !DD && this.isSynchronized() ? (this._currentRenderId = this.pW().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.lH(this.position), this._worldMatrix || (this._worldMatrix = UD.c.Identity()), UD.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(DD) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : DD?.minZ || 0
        }
        getDepthMaxZ(DD) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : DD?.maxZ || 1e4
        }
        setShadowProjectionMatrix(DD, JD, FD) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(JD, FD, DD) : this._setDefaultShadowProjectionMatrix(DD, JD, FD), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(DD) {
          const JD = UD.i.mC[0];
          let FD = this.position;
          this.computeTransformedInformation() && (FD = this.transformedPosition), UD.l.NormalizeToRef(this.getShadowDirection(DD), JD), 1 === Math.abs(UD.l.Dot(JD, UD.l.Up())) && (JD.z = 1e-13);
          const kD = UD.i.mC[1];
          return FD.addToRef(JD, kD), UD.c.LookAtLHToRef(FD, kD, UD.l.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(DD, JD) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, DD ?? this._viewMatrix, JD ?? []), this._projectionMatrix
        }
      }, (() => {
        const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(zD[Symbol.metadata] ?? null) : void 0;
        JD = [(0, sD.G)()], FD = [(0, sD.G)()], uD = [(0, sD.I)()], pD = [(0, sD.I)()], (0, kD.h)(DD, null, JD, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: DD => "position" in DD,
            get: DD => DD.position
          },
          metadata: UD
        }, null, jD), (0, kD.h)(DD, null, FD, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: DD => "direction" in DD,
            get: DD => DD.direction
          },
          metadata: UD
        }, null, jD), (0, kD.h)(DD, null, uD, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: DD => "shadowMinZ" in DD,
            get: DD => DD.shadowMinZ
          },
          metadata: UD
        }, null, jD), (0, kD.h)(DD, null, pD, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: DD => "shadowMaxZ" in DD,
            get: DD => DD.shadowMaxZ
          },
          metadata: UD
        }, null, jD), UD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: UD
        })
      })(), DD
    })();
    var pD = FD(43528),
      zD = FD(43300);
    let jD = (() => {
        var DD;
        let JD, FD, dD, pD, zD, jD, tD, eD, yD = uD,
          hD = [],
          rD = [],
          GD = [],
          BD = [],
          LD = [],
          SD = [],
          fD = [],
          nD = [],
          qD = [],
          ID = [],
          cD = [],
          CD = [],
          ZD = [];
        return DD = class extends yD {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(DD) {
            this._shadowFrustumSize = DD, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(DD) {
            this._shadowOrthoScale = DD, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(DD) {
            this._orthoLeft = DD
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(DD) {
            this._orthoRight = DD
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(DD) {
            this._orthoTop = DD
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(DD) {
            this._orthoBottom = DD
          }
          constructor(DD, JD, FD, sD) {
            super(DD, FD, sD), this._shadowFrustumSize = ((0, kD.l)(this, hD), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, kD.l)(this, rD, !0), this.autoCalcShadowZBounds = ((0, kD.l)(this, GD), (0, kD.l)(this, BD, !1)), this._orthoLeft = ((0, kD.l)(this, LD), (0, kD.l)(this, SD, Number.MAX_VALUE)), this._orthoRight = ((0, kD.l)(this, fD), (0, kD.l)(this, nD, Number.MIN_VALUE)), this._orthoTop = ((0, kD.l)(this, qD), (0, kD.l)(this, ID, Number.MIN_VALUE)), this._orthoBottom = ((0, kD.l)(this, cD), (0, kD.l)(this, CD, Number.MAX_VALUE)), (0, kD.l)(this, ZD), this.position = JD.scale(-1), this.direction = JD
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return xD.b.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(DD, JD, FD) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(DD) : this._setDefaultAutoExtendShadowProjectionMatrix(DD, JD, FD)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(DD) {
            const JD = this.pW().activeCamera;
            UD.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : JD ? JD.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : JD ? JD.maxZ : 1e4, DD, this.pW().vG().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(DD, JD, FD) {
            const kD = this.pW().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const DD = UD.l.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let kD = Number.MAX_VALUE,
                sD = -Number.MAX_VALUE;
              for (let xD = 0; xD < FD.length; xD++) {
                const dD = FD[xD];
                if (!dD) continue;
                const uD = dD.zW().boundingBox;
                for (let FD = 0; FD < uD.vectorsWorld.length; FD++) UD.l.TransformCoordinatesToRef(uD.vectorsWorld[FD], JD, DD), DD.x < this._orthoLeft && (this._orthoLeft = DD.x), DD.y < this._orthoBottom && (this._orthoBottom = DD.y), DD.x > this._orthoRight && (this._orthoRight = DD.x), DD.y > this._orthoTop && (this._orthoTop = DD.y), this.autoCalcShadowZBounds && (DD.z < kD && (kD = DD.z), DD.z > sD && (sD = DD.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = kD, this._shadowMaxZ = sD)
            }
            const sD = this._orthoRight - this._orthoLeft,
              xD = this._orthoTop - this._orthoBottom,
              dD = void 0 !== this.shadowMinZ ? this.shadowMinZ : kD?.minZ || 0,
              uD = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : kD?.maxZ || 1e4,
              pD = this.pW().vG().YH;
            UD.c.OrthoOffCenterLHToRef(this._orthoLeft - sD * this.shadowOrthoScale, this._orthoRight + sD * this.shadowOrthoScale, this._orthoBottom - xD * this.shadowOrthoScale, this._orthoTop + xD * this.shadowOrthoScale, pD ? uD : dD, pD ? dD : uD, DD, this.pW().vG().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(DD, JD) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, JD), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, JD), this)
          }
          transferToNodeMaterialEffect(DD, JD) {
            return this.computeTransformedInformation() ? (DD.setFloat3(JD, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (DD.setFloat3(JD, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(DD) {
            const JD = this._scene.vG();
            return !JD.YH && JD.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(DD) {
            const JD = this._scene.vG();
            return JD.YH && JD.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(DD, JD) {
            DD["DIRLIGHT" + JD] = !0
          }
        }, (() => {
          const UD = "function" === typeof Symbol && Symbol.metadata ? Object.create(yD[Symbol.metadata] ?? null) : void 0;
          JD = [(0, sD.I)()], FD = [(0, sD.I)()], dD = [(0, sD.I)()], pD = [(0, sD.I)()], zD = [(0, sD.I)("orthoLeft")], jD = [(0, sD.I)("orthoRight")], tD = [(0, sD.I)("orthoTop")], eD = [(0, sD.I)("orthoBottom")], (0, kD.h)(DD, null, JD, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: DD => "shadowFrustumSize" in DD,
              get: DD => DD.shadowFrustumSize
            },
            metadata: UD
          }, null, hD), (0, kD.h)(DD, null, FD, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: DD => "shadowOrthoScale" in DD,
              get: DD => DD.shadowOrthoScale
            },
            metadata: UD
          }, null, hD), (0, kD.h)(null, null, dD, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: DD => "autoUpdateExtends" in DD,
              get: DD => DD.autoUpdateExtends,
              set: (DD, JD) => {
                DD.autoUpdateExtends = JD
              }
            },
            metadata: UD
          }, rD, GD), (0, kD.h)(null, null, pD, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: DD => "autoCalcShadowZBounds" in DD,
              get: DD => DD.autoCalcShadowZBounds,
              set: (DD, JD) => {
                DD.autoCalcShadowZBounds = JD
              }
            },
            metadata: UD
          }, BD, LD), (0, kD.h)(null, null, zD, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: DD => "_orthoLeft" in DD,
              get: DD => DD._orthoLeft,
              set: (DD, JD) => {
                DD._orthoLeft = JD
              }
            },
            metadata: UD
          }, SD, fD), (0, kD.h)(null, null, jD, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: DD => "_orthoRight" in DD,
              get: DD => DD._orthoRight,
              set: (DD, JD) => {
                DD._orthoRight = JD
              }
            },
            metadata: UD
          }, nD, qD), (0, kD.h)(null, null, tD, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: DD => "_orthoTop" in DD,
              get: DD => DD._orthoTop,
              set: (DD, JD) => {
                DD._orthoTop = JD
              }
            },
            metadata: UD
          }, ID, cD), (0, kD.h)(null, null, eD, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: DD => "_orthoBottom" in DD,
              get: DD => DD._orthoBottom,
              set: (DD, JD) => {
                DD._orthoBottom = JD
              }
            },
            metadata: UD
          }, CD, ZD), UD && Object.defineProperty(DD, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: UD
          })
        })(), DD
      })(),
      tD = !1;
    tD || (tD = !0, pD.d.AddNodeConstructor("Light_Type_1", ((DD, JD) => () => new jD(DD, UD.l.Zero(), JD))), (0, zD.c)("BABYLON.DirectionalLight", jD))
  },
  66216: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(45703);
    class sD extends kD.g {
      constructor(DD, JD, FD, sD, UD) {
        let xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          dD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          uD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          pD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          zD = arguments.length > 9 ? arguments[9] : void 0,
          jD = arguments.length > 10 ? arguments[10] : void 0,
          tD = arguments.length > 11 ? arguments[11] : void 0,
          eD = arguments.length > 12 ? arguments[12] : void 0;
        super(null, UD, !xD, dD, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, zD), this.format = sD, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== pD || (uD = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== pD || (uD = 1), this._texture = this._engine.createRawTexture(DD, JD, FD, sD, xD, dD, uD, null, pD, zD ?? 0, jD ?? !1, eD), this.wrapU = kD.g.CLAMP_ADDRESSMODE, this.wrapV = kD.g.CLAMP_ADDRESSMODE, this._waitingForData = !!tD && !DD)
      }
      update(DD) {
        this.updateMipLevel(DD, 0)
      }
      updateMipLevel(DD, JD) {
        this._getEngine().updateRawTexture(this._texture, DD, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, JD), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const DD = new sD(null, this.getSize().width, this.getSize().height, this.format, this.pW(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return DD._texture = this._texture, this._texture.incrementReferences(), DD
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 1, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 2, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 0, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 4, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 5, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(DD, JD, FD, kD) {
        return new sD(DD, JD, FD, 5, kD, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(DD, JD, FD, UD) {
        let xD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kD.g.TRILINEAR_SAMPLINGMODE;
        return new sD(DD, JD, FD, 6, UD, xD, dD, uD, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(DD, JD, FD, UD) {
        let xD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kD.g.TRILINEAR_SAMPLINGMODE;
        return new sD(DD, JD, FD, 6, UD, xD, dD, uD, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66250: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.e
    });
    var kD = FD(43730);
    (0, kD.f)()
  },
  66205: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD.d
    });
    var kD = FD(43737);
    (0, kD.h)()
  },
  66214: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      h: () => UD,
      k: () => xD,
      o: () => dD
    });
    var kD = FD(43340);
    class sD {
      constructor(DD, JD, FD) {
        this.gradient = DD, this.color1 = JD, this.color2 = FD
      }
      getColorToRef(DD) {
        this.color2 ? kD.h.LerpToRef(this.color1, this.color2, Math.random(), DD) : DD.lH(this.color1)
      }
    }
    class UD {
      constructor(DD, JD) {
        this.gradient = DD, this.color = JD
      }
    }
    class xD {
      constructor(DD, JD, FD) {
        this.gradient = DD, this.factor1 = JD, this.factor2 = FD
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class dD {
      static GetCurrentGradient(DD, JD, FD) {
        if (JD[0].gradient > DD) return void FD(JD[0], JD[0], 1);
        for (let sD = 0; sD < JD.length - 1; sD++) {
          const kD = JD[sD],
            UD = JD[sD + 1];
          if (DD >= kD.gradient && DD <= UD.gradient) {
            return void FD(kD, UD, (DD - kD.gradient) / (UD.gradient - kD.gradient))
          }
        }
        const kD = JD.length - 1;
        FD(JD[kD], JD[kD], 1)
      }
    }
  },
  66225: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(43276),
      sD = FD(43292),
      UD = FD(43399);
    class xD {
      constructor() {
        this.direction1 = new kD.l(0, 1, 0), this.direction2 = new kD.l(0, 1, 0), this.minEmitBox = new kD.l(-.5, -.5, -.5), this.maxEmitBox = new kD.l(.5, .5, .5)
      }
      startDirectionFunction(DD, JD, FD, UD) {
        const xD = (0, sD.p)(this.direction1.x, this.direction2.x),
          dD = (0, sD.p)(this.direction1.y, this.direction2.y),
          uD = (0, sD.p)(this.direction1.z, this.direction2.z);
        if (UD) return JD.x = xD, JD.y = dD, void(JD.z = uD);
        kD.l.TransformNormalFromFloatsToRef(xD, dD, uD, DD, JD)
      }
      startPositionFunction(DD, JD, FD, UD) {
        const xD = (0, sD.p)(this.minEmitBox.x, this.maxEmitBox.x),
          dD = (0, sD.p)(this.minEmitBox.y, this.maxEmitBox.y),
          uD = (0, sD.p)(this.minEmitBox.z, this.maxEmitBox.z);
        if (UD) return JD.x = xD, JD.y = dD, void(JD.z = uD);
        kD.l.TransformCoordinatesFromFloatsToRef(xD, dD, uD, DD, JD)
      }
      clone() {
        const DD = new xD;
        return UD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2), DD.setVector3("minEmitBox", this.minEmitBox), DD.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(DD) {
        DD.addUniform("direction1", 3), DD.addUniform("direction2", 3), DD.addUniform("minEmitBox", 3), DD.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD.minEmitBox = this.minEmitBox.hFD(), DD.maxEmitBox = this.maxEmitBox.hFD(), DD
      }
      parse(DD) {
        kD.l.FromArrayToRef(DD.direction1, 0, this.direction1), kD.l.FromArrayToRef(DD.direction2, 0, this.direction2), kD.l.FromArrayToRef(DD.minEmitBox, 0, this.minEmitBox), kD.l.FromArrayToRef(DD.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66209: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => lJ
    });
    var kD = FD(66214),
      sD = FD(43112),
      UD = FD(43276),
      xD = FD(43442),
      dD = FD(66216),
      uD = FD(43115),
      pD = FD(43571),
      zD = FD(43340),
      jD = FD(66225),
      tD = FD(43399),
      eD = FD(43292);
    class yD {
      constructor() {
        this.direction1 = new UD.l(0, 1, 0), this.direction2 = new UD.l(0, 1, 0)
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(this.direction1.x, this.direction2.x),
          xD = (0, eD.p)(this.direction1.y, this.direction2.y),
          dD = (0, eD.p)(this.direction1.z, this.direction2.z);
        kD ? JD.LFD(sD, xD, dD) : UD.l.TransformNormalFromFloatsToRef(sD, xD, dD, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        kD ? JD.LFD(0, 0, 0) : UD.l.TransformCoordinatesFromFloatsToRef(0, 0, 0, DD, JD)
      }
      clone() {
        const DD = new yD;
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(DD) {
        DD.addUniform("direction1", 3), DD.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD
      }
      parse(DD) {
        UD.l.FromArrayToRef(DD.direction1, 0, this.direction1), UD.l.FromArrayToRef(DD.direction2, 0, this.direction2)
      }
    }
    class hD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = DD, this.radiusRange = JD, this.directionRandomizer = FD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = FD.position.subtract(DD.getTranslation()).normalize(),
          xD = (0, eD.p)(0, this.directionRandomizer),
          dD = (0, eD.p)(0, this.directionRandomizer),
          uD = (0, eD.p)(0, this.directionRandomizer);
        sD.x += xD, sD.y += dD, sD.z += uD, sD.normalize(), kD ? JD.lH(sD) : UD.l.TransformNormalFromFloatsToRef(sD.x, sD.y, sD.z, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        const sD = this.radius - (0, eD.p)(0, this.radius * this.radiusRange),
          xD = (0, eD.p)(0, 1),
          dD = (0, eD.p)(0, 2 * Math.PI),
          uD = Math.acos(2 * xD - 1),
          pD = sD * Math.cos(dD) * Math.sin(uD),
          zD = sD * Math.cos(uD),
          jD = sD * Math.sin(dD) * Math.sin(uD);
        kD ? JD.LFD(pD, Math.abs(zD), jD) : UD.l.TransformCoordinatesFromFloatsToRef(pD, Math.abs(zD), jD, DD, JD)
      }
      clone() {
        const DD = new hD(this.radius, this.directionRandomizer);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat("radius", this.radius), DD.setFloat("radiusRange", this.radiusRange), DD.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 1), DD.addUniform("radiusRange", 1), DD.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.radius = this.radius, DD.radiusRange = this.radiusRange, DD.directionRandomizer = this.directionRandomizer, DD
      }
      parse(DD) {
        this.radius = DD.radius, this.radiusRange = DD.radiusRange, this.directionRandomizer = DD.directionRandomizer
      }
    }
    class rD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = DD, this.radiusRange = JD, this.directionRandomizer = FD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = FD.position.subtract(DD.getTranslation()).normalize(),
          xD = (0, eD.p)(0, this.directionRandomizer),
          dD = (0, eD.p)(0, this.directionRandomizer),
          uD = (0, eD.p)(0, this.directionRandomizer);
        sD.x += xD, sD.y += dD, sD.z += uD, sD.normalize(), kD ? JD.lH(sD) : UD.l.TransformNormalFromFloatsToRef(sD.x, sD.y, sD.z, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        const sD = this.radius - (0, eD.p)(0, this.radius * this.radiusRange),
          xD = (0, eD.p)(0, 1),
          dD = (0, eD.p)(0, 2 * Math.PI),
          uD = Math.acos(2 * xD - 1),
          pD = sD * Math.cos(dD) * Math.sin(uD),
          zD = sD * Math.cos(uD),
          jD = sD * Math.sin(dD) * Math.sin(uD);
        kD ? JD.LFD(pD, zD, jD) : UD.l.TransformCoordinatesFromFloatsToRef(pD, zD, jD, DD, JD)
      }
      clone() {
        const DD = new rD(this.radius, this.directionRandomizer);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat("radius", this.radius), DD.setFloat("radiusRange", this.radiusRange), DD.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 1), DD.addUniform("radiusRange", 1), DD.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.radius = this.radius, DD.radiusRange = this.radiusRange, DD.directionRandomizer = this.directionRandomizer, DD
      }
      parse(DD) {
        this.radius = DD.radius, this.radiusRange = DD.radiusRange, this.directionRandomizer = DD.directionRandomizer
      }
    }
    class GD extends rD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new UD.l(0, 1, 0),
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0);
        super(DD), this.direction1 = JD, this.direction2 = FD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(this.direction1.x, this.direction2.x),
          xD = (0, eD.p)(this.direction1.y, this.direction2.y),
          dD = (0, eD.p)(this.direction1.z, this.direction2.z);
        kD ? JD.LFD(sD, xD, dD) : UD.l.TransformNormalFromFloatsToRef(sD, xD, dD, DD, JD)
      }
      clone() {
        const DD = new GD(this.radius, this.direction1, this.direction2);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat("radius", this.radius), DD.setFloat("radiusRange", this.radiusRange), DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 1), DD.addUniform("radiusRange", 1), DD.addUniform("direction1", 3), DD.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const DD = super.serialize();
        return DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD
      }
      parse(DD) {
        super.parse(DD), UD.l.FromArrayToRef(DD.direction1, 0, this.direction1), UD.l.FromArrayToRef(DD.direction2, 0, this.direction2)
      }
    }
    class BD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = DD, this.height = JD, this.radiusRange = FD, this.directionRandomizer = kD, this._tempVector = UD.l.Zero()
      }
      startDirectionFunction(DD, JD, FD, kD, sD) {
        FD.position.subtractToRef(DD.getTranslation(), this._tempVector), this._tempVector.normalize(), UD.l.TransformNormalToRef(this._tempVector, sD, this._tempVector);
        const xD = (0, eD.p)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let dD = Math.atan2(this._tempVector.x, this._tempVector.z);
        dD += (0, eD.p)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = xD, this._tempVector.x = Math.sin(dD), this._tempVector.z = Math.cos(dD), this._tempVector.normalize(), kD ? JD.lH(this._tempVector) : UD.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(-this.height / 2, this.height / 2),
          xD = (0, eD.p)(0, 2 * Math.PI),
          dD = (0, eD.p)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          uD = Math.sqrt(dD) * this.radius,
          pD = uD * Math.cos(xD),
          zD = uD * Math.sin(xD);
        kD ? JD.LFD(pD, sD, zD) : UD.l.TransformCoordinatesFromFloatsToRef(pD, sD, zD, DD, JD)
      }
      clone() {
        const DD = new BD(this.radius, this.directionRandomizer);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat("radius", this.radius), DD.setFloat("height", this.height), DD.setFloat("radiusRange", this.radiusRange), DD.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 1), DD.addUniform("height", 1), DD.addUniform("radiusRange", 1), DD.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.radius = this.radius, DD.height = this.height, DD.radiusRange = this.radiusRange, DD.directionRandomizer = this.directionRandomizer, DD
      }
      parse(DD) {
        this.radius = DD.radius, this.height = DD.height, this.radiusRange = DD.radiusRange, this.directionRandomizer = DD.directionRandomizer
      }
    }
    class LD extends BD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0),
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new UD.l(0, 1, 0);
        super(DD, JD, FD), this.direction1 = kD, this.direction2 = sD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(this.direction1.x, this.direction2.x),
          xD = (0, eD.p)(this.direction1.y, this.direction2.y),
          dD = (0, eD.p)(this.direction1.z, this.direction2.z);
        kD ? JD.LFD(sD, xD, dD) : UD.l.TransformNormalFromFloatsToRef(sD, xD, dD, DD, JD)
      }
      clone() {
        const DD = new LD(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat("radius", this.radius), DD.setFloat("height", this.height), DD.setFloat("radiusRange", this.radiusRange), DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 1), DD.addUniform("height", 1), DD.addUniform("radiusRange", 1), DD.addUniform("direction1", 3), DD.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const DD = super.serialize();
        return DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD
      }
      parse(DD) {
        super.parse(DD), UD.l.FromArrayToRef(DD.direction1, 0, this.direction1), UD.l.FromArrayToRef(DD.direction2, 0, this.direction2)
      }
    }
    class SD {
      get radius() {
        return this._radius
      }
      set radius(DD) {
        this._radius = DD, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(DD) {
        this._angle = DD, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = FD, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = JD, this.radius = DD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = FD.position.subtract(DD.getTranslation()).normalize(),
          xD = (0, eD.p)(0, this.directionRandomizer),
          dD = (0, eD.p)(0, this.directionRandomizer),
          uD = (0, eD.p)(0, this.directionRandomizer);
        sD.x += xD, sD.y += dD, sD.z += uD, sD.normalize(), kD ? JD.lH(sD) : UD.l.TransformNormalFromFloatsToRef(sD.x, sD.y, sD.z, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(0, 2 * Math.PI);
        let xD;
        this.emitFromSpawnPointOnly ? xD = 1e-4 : (xD = (0, eD.p)(0, this.heightRange), xD = 1 - xD * xD);
        let dD = this._radius - (0, eD.p)(0, this._radius * this.radiusRange);
        dD *= xD;
        const uD = dD * Math.sin(sD),
          pD = dD * Math.cos(sD),
          zD = xD * this._height;
        if (kD) return JD.x = uD, JD.y = zD, void(JD.z = pD);
        UD.l.TransformCoordinatesFromFloatsToRef(uD, zD, pD, DD, JD)
      }
      clone() {
        const DD = new SD(this._radius, this._angle, this.directionRandomizer);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setFloat2("radius", this._radius, this.radiusRange), DD.setFloat("coneAngle", this._angle), DD.setFloat2("height", this._height, this.heightRange), DD.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(DD) {
        DD.addUniform("radius", 2), DD.addUniform("coneAngle", 1), DD.addUniform("height", 2), DD.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let DD = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (DD += "\n#define CONEEMITTERSPAWNPOINT"), DD
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.radius = this._radius, DD.angle = this._angle, DD.directionRandomizer = this.directionRandomizer, DD.radiusRange = this.radiusRange, DD.heightRange = this.heightRange, DD.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, DD
      }
      parse(DD) {
        this.radius = DD.radius, this.angle = DD.angle, this.directionRandomizer = DD.directionRandomizer, this.radiusRange = void 0 !== DD.radiusRange ? DD.radiusRange : 1, this.heightRange = void 0 !== DD.heightRange ? DD.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== DD.emitFromSpawnPointOnly && DD.emitFromSpawnPointOnly
      }
    }
    class fD extends SD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0),
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0);
        super(DD, JD), this.direction1 = FD, this.direction2 = kD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = (0, eD.p)(this.direction1.x, this.direction2.x),
          xD = (0, eD.p)(this.direction1.y, this.direction2.y),
          dD = (0, eD.p)(this.direction1.z, this.direction2.z);
        kD ? JD.LFD(sD, xD, dD) : UD.l.TransformNormalFromFloatsToRef(sD, xD, dD, DD, JD)
      }
      clone() {
        const DD = new fD(this.radius, this.angle, this.direction1, this.direction2);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        super.applyToShader(DD), DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(DD) {
        super.buildUniformLayout(DD), DD.addUniform("direction1", 3), DD.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const DD = super.serialize();
        return DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD
      }
      parse(DD) {
        super.parse(DD), UD.l.FromArrayToRef(DD.direction1, 0, this.direction1), UD.l.FromArrayToRef(DD.direction2, 0, this.direction2)
      }
    }
    class nD {
      get mesh() {
        return this._mesh
      }
      set mesh(DD) {
        this._mesh !== DD && (this._mesh = DD, DD ? (this._indices = DD.okD(), this._positions = DD.getVerticesData(xD.k.PositionKind), this._normals = DD.getVerticesData(xD.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = UD.l.Zero(), this._mesh = null, this.direction1 = new UD.l(0, 1, 0), this.direction2 = new UD.l(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = DD
      }
      startDirectionFunction(DD, JD, FD, kD) {
        if (this.useMeshNormalsForDirection && this._normals) return void UD.l.TransformNormalToRef(this._storedNormal, DD, JD);
        const sD = (0, eD.p)(this.direction1.x, this.direction2.x),
          xD = (0, eD.p)(this.direction1.y, this.direction2.y),
          dD = (0, eD.p)(this.direction1.z, this.direction2.z);
        kD ? JD.LFD(sD, xD, dD) : UD.l.TransformNormalFromFloatsToRef(sD, xD, dD, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        if (!this._indices || !this._positions) return;
        const sD = 3 * (Math.random() * (this._indices.length / 3) | 0),
          xD = Math.random(),
          dD = Math.random() * (1 - xD),
          uD = 1 - xD - dD,
          pD = this._indices[sD],
          zD = this._indices[sD + 1],
          jD = this._indices[sD + 2],
          tD = UD.i.mC[0],
          eD = UD.i.mC[1],
          yD = UD.i.mC[2],
          hD = UD.i.mC[3];
        UD.l.FromArrayToRef(this._positions, 3 * pD, tD), UD.l.FromArrayToRef(this._positions, 3 * zD, eD), UD.l.FromArrayToRef(this._positions, 3 * jD, yD), hD.x = xD * tD.x + dD * eD.x + uD * yD.x, hD.y = xD * tD.y + dD * eD.y + uD * yD.y, hD.z = xD * tD.z + dD * eD.z + uD * yD.z, kD ? JD.LFD(hD.x, hD.y, hD.z) : UD.l.TransformCoordinatesFromFloatsToRef(hD.x, hD.y, hD.z, DD, JD), this.useMeshNormalsForDirection && this._normals && (UD.l.FromArrayToRef(this._normals, 3 * pD, tD), UD.l.FromArrayToRef(this._normals, 3 * zD, eD), UD.l.FromArrayToRef(this._normals, 3 * jD, yD), this._storedNormal.x = xD * tD.x + dD * eD.x + uD * yD.x, this._storedNormal.y = xD * tD.y + dD * eD.y + uD * yD.y, this._storedNormal.z = xD * tD.z + dD * eD.z + uD * yD.z)
      }
      clone() {
        const DD = new nD(this.mesh);
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {
        DD.setVector3("direction1", this.direction1), DD.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(DD) {
        DD.addUniform("direction1", 3), DD.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.direction1 = this.direction1.hFD(), DD.direction2 = this.direction2.hFD(), DD.meshId = this.mesh?.id, DD.useMeshNormalsForDirection = this.useMeshNormalsForDirection, DD
      }
      parse(DD, JD) {
        UD.l.FromArrayToRef(DD.direction1, 0, this.direction1), UD.l.FromArrayToRef(DD.direction2, 0, this.direction2), DD.meshId && JD && (this.mesh = JD.getLastMeshById(DD.meshId)), this.useMeshNormalsForDirection = DD.useMeshNormalsForDirection
      }
    }
    class qD {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(DD) {
        this._targetStopDuration !== DD && (this._targetStopDuration = DD)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(DD) {
        this._noiseTexture !== DD && (this._noiseTexture = DD, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(DD) {
        this._attractors.push(DD)
      }
      removeAttractor(DD) {
        const JD = this._attractors.indexOf(DD); - 1 !== JD && this._attractors.splice(JD, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(DD) {
        this._animationSheetEnabled !== DD && (this._animationSheetEnabled = DD)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(DD) {
        this._isAnimationSheetEnabled != DD && (this._isAnimationSheetEnabled = DD, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(DD) {
        this._useLogarithmicDepth = DD && this.pW().vG().getCaps().fragmentDepthSupported
      }
      pW() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(DD) {
        switch (DD) {
          case qD.BLENDMODE_MULTIPLYADD:
            return;
          case qD.BLENDMODE_ADD:
            DD = 1;
            break;
          case qD.BLENDMODE_ONEONE:
            DD = 6;
            break;
          case qD.BLENDMODE_STANDARD:
            DD = 2;
            break;
          case qD.BLENDMODE_MULTIPLY:
            DD = 4;
            break;
          case qD.BLENDMODE_SUBTRACT:
            DD = 3
        }
        this._engine.setAlphaMode(DD)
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
      addEmitRateGradient(DD, JD, FD) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, DD, JD, FD), this
      }
      removeEmitRateGradient(DD) {
        return this._removeFactorGradient(this._emitRateGradients, DD), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : UD.l.Zero()
      }
      set direction1(DD) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = DD)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : UD.l.Zero()
      }
      set direction2(DD) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = DD)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : UD.l.Zero()
      }
      set minEmitBox(DD) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = DD)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : UD.l.Zero()
      }
      set maxEmitBox(DD) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = DD)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(DD) {
        this._billboardMode !== DD && (this._billboardMode = DD, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(DD) {
        this._isBillboardBased !== DD && (this._isBillboardBased = DD, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(DD) {
        this._attachImageProcessingConfiguration(DD)
      }
      _attachImageProcessingConfiguration(DD) {
        DD !== this._imageProcessingConfiguration && (!DD && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = DD)
      }
      _reset() {}
      _addFactorGradient(DD, JD, FD, sD) {
        const UD = new kD.k(JD, FD, sD);
        DD.push(UD), DD.sort(((DD, JD) => DD.gradient < JD.gradient ? -1 : DD.gradient > JD.gradient ? 1 : 0))
      }
      _removeFactorGradient(DD, JD) {
        if (!DD) return;
        let FD = 0;
        for (const kD of DD) {
          if (kD.gradient === JD) {
            DD.splice(FD, 1);
            break
          }
          FD++
        }
      }
      _removeGradientAndTexture(DD, JD, FD) {
        if (!JD) return this;
        let kD = 0;
        for (const sD of JD) {
          if (sD.gradient === DD) {
            JD.splice(kD, 1);
            break
          }
          kD++
        }
        return FD && FD.dispose(), this
      }
      constructor(DD) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = UD.l.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new UD.l(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = qD.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new UD.k(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new UD.l(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = UD.l.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new zD.h(1, 1, 1, 1), this.color2 = new zD.h(1, 1, 1, 1), this.colorDead = new zD.h(0, 0, 0, 1), this.textureMask = new zD.h(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new pD.e, this.id = DD, this.name = DD
      }
      createPointEmitter(DD, JD) {
        const FD = function(DD, JD) {
          const FD = new yD;
          return FD.direction1 = DD, FD.direction2 = JD, FD
        }(DD, JD);
        return this.particleEmitterType = FD, FD
      }
      createHemisphericEmitter() {
        const DD = function() {
          return new hD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = DD, DD
      }
      createSphereEmitter() {
        const DD = function() {
          return new rD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = DD, DD
      }
      createDirectedSphereEmitter() {
        const DD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new UD.l(0, 1, 0),
            FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0);
          return new GD(DD, JD, FD)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new UD.l(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0));
        return this.particleEmitterType = DD, DD
      }
      createCylinderEmitter() {
        const DD = function() {
          return new BD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = DD, DD
      }
      createDirectedCylinderEmitter() {
        const DD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0),
            sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new UD.l(0, 1, 0);
          return new LD(DD, JD, FD, kD, sD)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new UD.l(0, 1, 0));
        return this.particleEmitterType = DD, DD
      }
      createConeEmitter() {
        const DD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new SD(DD, JD)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = DD, DD
      }
      createDirectedConeEmitter() {
        const DD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0),
            kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0);
          return new fD(DD, JD, FD, kD)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new UD.l(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new UD.l(0, 1, 0));
        return this.particleEmitterType = DD, DD
      }
      createBoxEmitter(DD, JD, FD, kD) {
        const sD = new jD.b;
        return this.particleEmitterType = sD, this.direction1 = DD, this.direction2 = JD, this.minEmitBox = FD, this.maxEmitBox = kD, sD
      }
      createMeshEmitter() {
        const DD = function() {
          return new nD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = DD, DD
      }
    }
    qD.BLENDMODE_ONEONE = 0, qD.BLENDMODE_STANDARD = 1, qD.BLENDMODE_ADD = 2, qD.BLENDMODE_MULTIPLY = 3, qD.BLENDMODE_MULTIPLYADD = 4, qD.BLENDMODE_SUBTRACT = -1;
    class ID {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new zD.h(0, 0, 0, 0), this.currentColor2 = new zD.h(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = UD.l.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class cD {
      constructor(DD) {
        this.particleSystem = DD, this.position = UD.l.Zero(), this.direction = UD.l.Zero(), this.color = new zD.h(0, 0, 0, 0), this.colorStep = new zD.h(0, 0, 0, 0), this.initialColor = new zD.h(0, 0, 0, 0), this.colorDead = new zD.h(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new UD.k(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new ID, this.id = cD._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let DD = this.age,
          JD = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === JD ? (JD = 1, DD = this._properties.randomCellOffset) : DD += this._properties.randomCellOffset);
        const FD = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let kD;
        kD = this._properties.initialSpriteCellLoop ? (0, eD.c)(DD * JD % this.lifeTime / this.lifeTime) : (0, eD.c)(DD * JD / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + kD * FD | 0
      }
      _inheritParticleInfoToSubEmitter(DD) {
        if (DD.particleSystem.emitter.position) {
          const JD = DD.particleSystem.emitter;
          if (JD.position.lH(this.position), DD.inheritDirection) {
            const DD = UD.i.mC[0];
            this.direction.normalizeToRef(DD), JD.setDirection(DD, 0, Math.PI / 2)
          }
        } else {
          DD.particleSystem.emitter.lH(this.position)
        }
        this.direction.scaleToRef(DD.inheritedVelocityAmount / 2, UD.i.mC[0]), DD.particleSystem._inheritedVelocityOffset.lH(UD.i.mC[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const DD of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(DD)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = cD._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(DD) {
        DD.position.lH(this.position), this._properties.initialDirection ? DD._properties.initialDirection ? DD._properties.initialDirection.lH(this._properties.initialDirection) : DD._properties.initialDirection = this._properties.initialDirection.clone() : DD._properties.initialDirection = null, DD.direction.lH(this.direction), this._properties.localPosition && (DD._properties.localPosition ? DD._properties.localPosition.lH(this._properties.localPosition) : DD._properties.localPosition = this._properties.localPosition.clone()), DD.color.lH(this.color), DD.colorStep.lH(this.colorStep), DD.initialColor.lH(this.initialColor), DD.colorDead.lH(this.colorDead), DD.lifeTime = this.lifeTime, DD.age = this.age, DD._properties.randomCellOffset = this._properties.randomCellOffset, DD.size = this.size, DD.scale.lH(this.scale), DD.angle = this.angle, DD.angularSpeed = this.angularSpeed, DD.particleSystem = this.particleSystem, DD.cellIndex = this.cellIndex, DD.id = this.id, DD._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (DD._properties.currentColorGradient = this._properties.currentColorGradient, DD._properties.currentColor1.lH(this._properties.currentColor1), DD._properties.currentColor2.lH(this._properties.currentColor2)), this._properties.currentSizeGradient && (DD._properties.currentSizeGradient = this._properties.currentSizeGradient, DD._properties.currentSize1 = this._properties.currentSize1, DD._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (DD._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, DD._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, DD._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (DD._properties.currentVelocityGradient = this._properties.currentVelocityGradient, DD._properties.currentVelocity1 = this._properties.currentVelocity1, DD._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (DD._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, DD._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, DD._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (DD._properties.currentDragGradient = this._properties.currentDragGradient, DD._properties.currentDrag1 = this._properties.currentDrag1, DD._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (DD._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, DD._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, DD._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (DD.remapData && this.remapData ? DD.remapData.lH(this.remapData) : DD.remapData = new UD.m(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (DD._properties.randomNoiseCoordinates1 && DD._properties.randomNoiseCoordinates2 ? (DD._properties.randomNoiseCoordinates1.lH(this._properties.randomNoiseCoordinates1), DD._properties.randomNoiseCoordinates2.lH(this._properties.randomNoiseCoordinates2)) : (DD._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), DD._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), DD.metadata = this.metadata
      }
    }
    cD._Count = 0;
    var CD = FD(44812);
    class ZD {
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
      constructor(DD, JD, FD, kD) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = JD, this.Mj = DD, this._scene = FD, this._host = kD, this._activeTargets = [], JD._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            NJ: this._getCorrectLoopMode()
          }, this._animation.dataType === CD.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = UD.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const DD = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, DD)
        }
        if (this.Mj instanceof Array) {
          let DD = 0;
          for (const JD of this.Mj) this._preparePath(JD, DD), this._getOriginalValues(DD), DD++;
          this._targetIsArray = !0
        } else this._preparePath(this.Mj), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const sD = JD.getEvents();
        if (sD && sD.length > 0)
          for (const UD of sD) this._events.push(UD._clone());
        this._enableBlending = DD && DD.animationPropertiesOverride ? DD.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FD = this._animation.targetPropertyPath;
        if (FD.length > 1) {
          let kD = DD;
          for (let DD = 0; DD < FD.length - 1; DD++) {
            const JD = FD[DD];
            if (kD = kD[JD], void 0 === kD) throw new Error(`Invalid property (${JD}) in property path (${FD.join(".")})`)
          }
          this._targetPath = FD[FD.length - 1], this._activeTargets[JD] = kD
        } else this._targetPath = FD[0], this._activeTargets[JD] = DD;
        if (void 0 === this._activeTargets[JD][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${FD.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Mj instanceof Array) {
            let DD = 0;
            for (const JD of this.Mj) void 0 !== this._originalValue[DD] && this._setValue(JD, this._activeTargets[DD], this._originalValue[DD], -1, DD), DD++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Mj, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let DD = 0; DD < this._events.length; DD++) this._events[DD].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const DD = this._animation.runtimeAnimations.indexOf(this);
        DD > -1 && this._animation.runtimeAnimations.splice(DD, 1)
      }
      setValue(DD, JD) {
        if (this._targetIsArray)
          for (let FD = 0; FD < this.Mj.length; FD++) {
            const kD = this.Mj[FD];
            this._setValue(kD, this._activeTargets[FD], DD, JD, FD)
          } else this._setValue(this.Mj, this._directTarget, DD, JD, 0)
      }
      _getOriginalValues() {
        let DD, JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const FD = this._activeTargets[JD];
        if (CD.d.InheritOriginalValueFromActiveAnimations) {
          const DD = this._scene._activeAnimatables;
          for (let kD = 0; kD < DD.length; kD++) {
            const sD = DD[kD]._runtimeAnimations;
            for (let DD = 0; DD < sD.length; DD++) {
              const kD = sD[DD];
              if (kD !== this && kD._targetPath === this._targetPath)
                for (let DD = 0; DD < kD._activeTargets.length; DD++)
                  if (kD._activeTargets[DD] === FD && void 0 !== kD._originalValue[DD]) return void(kD._originalValue[DD] && kD._originalValue[DD].clone ? this._originalValue[JD] = kD._originalValue[DD].clone() : this._originalValue[JD] = kD._originalValue[DD])
            }
          }
        }
        DD = FD.getLocalMatrix && "_matrix" === this._targetPath ? FD.getLocalMatrix() : FD[this._targetPath], DD && DD.clone ? this._originalValue[JD] = DD.clone() : this._originalValue[JD] = DD
      }
      _registerTargetForLateAnimationBinding(DD, JD) {
        const FD = DD.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(FD), FD._lateAnimationHolders || (FD._lateAnimationHolders = {}), FD._lateAnimationHolders[DD.targetPath] || (FD._lateAnimationHolders[DD.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: JD
        }), DD.isAdditive ? (FD._lateAnimationHolders[DD.targetPath].additiveAnimations.push(DD), FD._lateAnimationHolders[DD.targetPath].totalAdditiveWeight += DD.weight) : (FD._lateAnimationHolders[DD.targetPath].animations.push(DD), FD._lateAnimationHolders[DD.targetPath].totalWeight += DD.weight)
      }
      _setValue(DD, JD, FD, kD, sD) {
        const xD = this._scene._animationWrites,
          dD = this._scene._animationWriteCount++;
        let uD = xD[dD];
        if (uD || (uD = xD[dD] = {
            runtimeAnimation: this,
            target: DD,
            weight: kD,
            additive: !1,
            blendingFactor: 1,
            Je: !1
          }), uD.runtimeAnimation = this, uD.target = DD, uD.weight = kD, uD.additive = this.isAdditive, uD.Je = !1, this._currentActiveTarget = JD, this._weight = kD, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const DD = JD[this._targetPath];
            DD.clone ? this._originalBlendValue = DD.clone() : this._originalBlendValue = DD
          }
          this._originalBlendValue.m ? CD.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? UD.c.DecomposeLerpToRef(this._originalBlendValue, FD, this._blendingFactor, this._currentValue) : this._currentValue = UD.c.DecomposeLerp(this._originalBlendValue, FD, this._blendingFactor) : this._currentValue ? UD.c.LerpToRef(this._originalBlendValue, FD, this._blendingFactor, this._currentValue) : this._currentValue = UD.c.Lerp(this._originalBlendValue, FD, this._blendingFactor) : this._currentValue = CD.d._UniversalLerp(this._originalBlendValue, FD, this._blendingFactor);
          const kD = DD && DD.animationPropertiesOverride ? DD.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          uD.blendingFactor = this._blendingFactor, this._blendingFactor += kD
        } else uD.blendingFactor = 1, this._currentValue ? this._currentValue.lH ? this._currentValue.lH(FD) : this._currentValue = FD : this._currentValue = FD?.clone ? FD.clone() : FD; - 1 !== kD ? this._registerTargetForLateAnimationBinding(this, this._originalValue[sD]) : this._animationState.NJ === CD.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[sD], JD[this._targetPath]) : JD[this._targetPath] = this._originalValue[sD] + this._currentValue : JD[this._targetPath] = this._currentValue, DD.MkD && DD.MkD(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Mj && this.Mj.animationPropertiesOverride) {
          return "MorphTarget" === this.Mj.getClassName?.() && null == this.Mj._animationPropertiesOverride ? this._animation.NJ : this.Mj.animationPropertiesOverride.NJ
        }
        return this._animation.NJ
      }
      goToFrame(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const FD = this._animation.getKeys();
        DD < FD[0].frame ? DD = FD[0].frame : DD > FD[FD.length - 1].frame && (DD = FD[FD.length - 1].frame);
        const kD = this._events;
        if (kD.length)
          for (let UD = 0; UD < kD.length; UD++) kD[UD].onlyOnce || (kD[UD].isDone = kD[UD].frame < DD);
        this._currentFrame = DD;
        const sD = this._animation._interpolate(DD, this._animationState);
        this.setValue(sD, JD)
      }
      _prepareForSpeedRatioChange(DD) {
        const JD = this._previousElapsedTime * (this._animation.framePerSecond * DD) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - JD
      }
      animate(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const xD = this._animation,
          dD = xD.targetPropertyPath;
        if (!dD || dD.length < 1) return this._stopped = !0, !1;
        let uD, pD = !0;
        const zD = this._events;
        let jD;
        if (this._coreRuntimeAnimation) jD = FD - JD, uD = this._coreRuntimeAnimation.currentFrame, this._currentFrame = uD, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let UD;
          (JD < this._minFrame || JD > this._maxFrame) && (JD = this._minFrame), (FD < this._minFrame || FD > this._maxFrame) && (FD = this._maxFrame), jD = FD - JD;
          let dD = DD * (xD.framePerSecond * sD) / 1e3 + this._absoluteFrameOffset,
            tD = 0,
            eD = !1;
          const yD = kD && this._animationState.NJ === CD.d.ANIMATIONLOOPMODE_YOYO;
          if (yD) {
            const DD = (dD - JD) / jD,
              FD = Math.sin(DD * Math.PI);
            dD = Math.abs(FD) * jD + JD;
            const kD = FD >= 0 ? 1 : -1;
            this._yoyoDirection !== kD && (eD = !0), this._yoyoDirection = kD
          }
          if (this._previousElapsedTime = DD, this._previousAbsoluteFrame = dD, !kD && FD >= JD && (dD >= jD && sD > 0 || dD <= 0 && sD < 0)) pD = !1, tD = xD.evaluate(FD);
          else if (!kD && JD >= FD && (dD <= jD && sD < 0 || dD >= 0 && sD > 0)) pD = !1, tD = xD.evaluate(JD);
          else if (this._animationState.NJ !== CD.d.ANIMATIONLOOPMODE_CYCLE) {
            const DD = FD.toString() + JD.toString();
            if (!this._offsetsCache[DD]) {
              this._animationState.repeatCount = 0, this._animationState.NJ = CD.d.ANIMATIONLOOPMODE_CYCLE;
              const kD = xD._interpolate(JD, this._animationState),
                sD = xD._interpolate(FD, this._animationState);
              switch (this._animationState.NJ = this._getCorrectLoopMode(), xD.dataType) {
                case CD.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[DD] = sD - kD;
                  break;
                case CD.d.ANIMATIONTYPE_QUATERNION:
                case CD.d.ANIMATIONTYPE_VECTOR3:
                case CD.d.ANIMATIONTYPE_VECTOR2:
                case CD.d.ANIMATIONTYPE_SIZE:
                case CD.d.ANIMATIONTYPE_COLOR3:
                case CD.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[DD] = sD.subtract(kD)
              }
              this._highLimitsCache[DD] = sD
            }
            tD = this._highLimitsCache[DD], UD = this._offsetsCache[DD]
          }
          if (void 0 === UD) switch (xD.dataType) {
            case CD.d.ANIMATIONTYPE_FLOAT:
              UD = 0;
              break;
            case CD.d.ANIMATIONTYPE_QUATERNION:
              UD = CD.l;
              break;
            case CD.d.ANIMATIONTYPE_VECTOR3:
              UD = CD.u;
              break;
            case CD.d.ANIMATIONTYPE_VECTOR2:
              UD = CD.s;
              break;
            case CD.d.ANIMATIONTYPE_SIZE:
              UD = CD.p;
              break;
            case CD.d.ANIMATIONTYPE_COLOR3:
              UD = CD.f;
              break;
            case CD.d.ANIMATIONTYPE_COLOR4:
              UD = CD.j
          }
          const hD = this._host ? this._host.syncRoot : null;
          let rD, GD = this._playbackFrames,
            BD = !1;
          if (hD) {
            const DD = hD.toFrame - hD.fromFrame,
              FD = hD.masterFrame,
              kD = (FD - hD.fromFrame) / DD;
            uD = JD + jD * kD;
            const sD = hD.getAnimations()[0];
            if (sD && 0 !== DD) {
              const DD = jD * kD,
                JD = sD._playbackTo - sD._playbackFrom;
              if (0 !== JD && sD._playbackFrom <= hD.fromFrame && sD._playbackTo >= hD.toFrame) {
                GD = jD * Math.round((sD._playbackFrames - (sD._currentFrame - sD._playbackFrom)) / JD) + DD
              } else BD = (FD - this._playbackSyncMasterFrame) * (sD._playbackFrames - this._playbackSyncMasterPlayed) < 0, GD = DD;
              BD = BD || sD._playbackJumped, this._playbackSyncMasterPlayed = sD._playbackFrames, this._playbackSyncMasterFrame = FD
            }
          } else uD = dD > 0 && JD > FD || dD < 0 && JD < FD ? pD && 0 !== jD ? FD + dD % jD : JD : pD && 0 !== jD ? JD + dD % jD : FD;
          if (!yD && (sD > 0 && this.currentFrame > uD || sD < 0 && this.currentFrame < uD) || yD && eD) {
            this._onLoop();
            for (let DD = 0; DD < zD.length; DD++) zD[DD].onlyOnce || (zD[DD].isDone = !1);
            this._animationState.key = sD > 0 ? 0 : xD.getKeys().length - 1
          }
          if (this._currentFrame = uD, this._animationState.repeatCount = 0 === jD ? 0 : dD / jD | 0, this._animationState.highLimitValue = tD, this._animationState.offsetValue = UD, this._playbackFrom = JD, this._playbackTo = FD, this._playbackJumped = BD, this._playbackSyncRoot = hD, hD) rD = GD;
          else if (pD) rD = yD ? uD === JD && dD === FD ? jD : uD - JD : dD;
          else {
            const DD = 0 !== jD ? Math.floor(this._playbackFrames / jD) : 0;
            rD = (uD === FD ? DD + 1 : DD) * jD
          }
          this._playbackFrames = rD, this._playbackProgress = this._animationState.NJ === CD.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? jD : rD
        }
        const tD = xD._interpolate(uD, this._animationState);
        if (this.setValue(tD, UD), zD.length)
          for (let eD = 0; eD < zD.length; eD++)
            if (jD >= 0 && uD >= zD[eD].frame && zD[eD].frame >= JD || jD < 0 && uD <= zD[eD].frame && zD[eD].frame <= JD) {
              const DD = zD[eD];
              DD.isDone || (DD.onlyOnce && (zD.splice(eD, 1), eD--), DD.isDone = !0, DD.action(uD))
            } return pD || (this._stopped = !0), pD
      }
    }
    var VD = FD(43194);
    class bD {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(DD) {
        this._weight = -1 !== DD ? Math.min(Math.max(DD, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(DD) {
        for (let JD = 0; JD < this._runtimeAnimations.length; JD++) {
          this._runtimeAnimations[JD]._prepareForSpeedRatioChange(DD)
        }
        this._speedRatio = DD, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          dD = arguments.length > 6 ? arguments[6] : void 0,
          uD = arguments.length > 7 ? arguments[7] : void 0,
          pD = arguments.length > 8 ? arguments[8] : void 0,
          zD = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          jD = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = JD, this.fromFrame = FD, this.toFrame = kD, this.loopAnimation = UD, this.onAnimationEnd = dD, this.onAnimationLoop = pD, this.isAdditive = zD, this.playOrder = jD, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Ej = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new sD.e, this.onAnimationLoopObservable = new sD.e, this._scene = DD, uD && this.appendAnimations(JD, uD), this._speedRatio = xD, DD._activeAnimatables.push(this)
      }
      syncWith(DD) {
        if (this._syncRoot = DD, DD) {
          const DD = this._scene._activeAnimatables.indexOf(this);
          DD > -1 && (this._scene._activeAnimatables.splice(DD, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(DD, JD) {
        for (let FD = 0; FD < JD.length; FD++) {
          const kD = JD[FD],
            sD = new ZD(DD, kD, this._scene, this);
          sD._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(sD)
        }
      }
      getAnimationByTargetProperty(DD) {
        const JD = this._runtimeAnimations;
        for (let FD = 0; FD < JD.length; FD++)
          if (JD[FD].animation.targetProperty === DD) return JD[FD].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(DD) {
        const JD = this._runtimeAnimations;
        for (let FD = 0; FD < JD.length; FD++)
          if (JD[FD].animation.targetProperty === DD) return JD[FD];
        return null
      }
      reset() {
        const DD = this._runtimeAnimations;
        for (let JD = 0; JD < DD.length; JD++) DD[JD].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(DD) {
        const JD = this._runtimeAnimations;
        for (let FD = 0; FD < JD.length; FD++) JD[FD].animation.enableBlending = !0, JD[FD].animation.blendingSpeed = DD
      }
      disableBlending() {
        const DD = this._runtimeAnimations;
        for (let JD = 0; JD < DD.length; JD++) DD[JD].animation.enableBlending = !1
      }
      goToFrame(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FD = this._runtimeAnimations;
        if (FD[0]) {
          const JD = FD[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? FD[0].currentFrame;
          const kD = 0 === this.speedRatio ? 0 : (DD - this._frameToSyncFromJump) / JD * 1e3 / this.speedRatio;
          this._manualJumpDelay = -kD
        }
        for (let kD = 0; kD < FD.length; kD++) FD[kD].goToFrame(DD, JD ? this._weight : -1);
        this._goToFrame = DD
      }
      get paused() {
        return this.Ej
      }
      pause() {
        this.Ej || (this.Ej = !0)
      }
      restart() {
        this.Ej = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (DD || JD) {
          const sD = this._scene._activeAnimatables.indexOf(this);
          if (sD > -1) {
            const UD = this._runtimeAnimations;
            for (let FD = UD.length - 1; FD >= 0; FD--) {
              const kD = UD[FD];
              DD && kD.animation.name != DD || (JD && !JD(kD.target) || (kD.dispose(), UD.splice(FD, 1)))
            }
            0 == UD.length && (FD || this._scene._activeAnimatables.splice(sD, 1), kD || this._raiseOnAnimationEnd())
          }
        } else {
          const DD = this._scene._activeAnimatables.indexOf(this);
          if (DD > -1) {
            FD || this._scene._activeAnimatables.splice(DD, 1);
            const JD = this._runtimeAnimations;
            for (let DD = 0; DD < JD.length; DD++) JD[DD].dispose();
            this._runtimeAnimations.length = 0, kD || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((DD => {
          this.onAnimationEndObservable.add((() => {
            DD(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(DD) {
        if (this.Ej) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = DD), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = DD, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += DD - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !bD.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let JD = !1;
        const FD = this._runtimeAnimations;
        let kD;
        for (kD = 0; kD < FD.length; kD++) {
          const sD = FD[kD].animate(DD - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          JD = JD || sD
        }
        if (this.animationStarted = JD, !JD) {
          if (this.disposeOnEnd)
            for (kD = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(kD, 1), kD = 0; kD < FD.length; kD++) FD[kD].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return JD
      }
    }

    function TD(DD) {
      if (0 === DD.totalWeight && 0 === DD.totalAdditiveWeight) return DD.originalValue;
      let JD = 1;
      const FD = UD.i.mC[0],
        kD = UD.i.mC[1],
        sD = UD.i.Quaternion[0];
      let xD = 0;
      const dD = DD.animations[0],
        uD = DD.originalValue;
      let pD, zD = !1;
      if (DD.totalWeight < 1) pD = 1 - DD.totalWeight, uD.decompose(kD, sD, FD);
      else {
        if (xD = 1, JD = DD.totalWeight, pD = dD.weight / JD, 1 == pD) {
          if (!DD.totalAdditiveWeight) return dD.currentValue;
          zD = !0
        }
        dD.currentValue.decompose(kD, sD, FD)
      }
      if (!zD) {
        kD.scaleInPlace(pD), FD.scaleInPlace(pD), sD.scaleInPlace(pD);
        for (let dD = xD; dD < DD.animations.length; dD++) {
          const xD = DD.animations[dD];
          if (0 === xD.weight) continue;
          pD = xD.weight / JD;
          const uD = UD.i.mC[2],
            zD = UD.i.mC[3],
            jD = UD.i.Quaternion[1];
          xD.currentValue.decompose(zD, jD, uD), zD.scaleAndAddToRef(pD, kD), jD.scaleAndAddToRef(UD.d.Dot(sD, jD) > 0 ? pD : -pD, sD), uD.scaleAndAddToRef(pD, FD)
        }
        sD.normalize()
      }
      for (let tD = 0; tD < DD.additiveAnimations.length; tD++) {
        const JD = DD.additiveAnimations[tD];
        if (0 === JD.weight) continue;
        const xD = UD.i.mC[2],
          dD = UD.i.mC[3],
          uD = UD.i.Quaternion[1];
        JD.currentValue.decompose(dD, uD, xD), dD.multiplyToRef(kD, dD), UD.l.LerpToRef(kD, dD, JD.weight, kD), sD.multiplyToRef(uD, uD), UD.d.SlerpToRef(sD, uD, JD.weight, sD), xD.scaleAndAddToRef(JD.weight, FD)
      }
      const jD = dD ? dD._animationState.workValue : UD.i.Matrix[0].clone();
      return UD.c.ComposeToRef(kD, sD, FD, jD), jD
    }

    function iD(DD, JD) {
      if (0 === DD.totalWeight && 0 === DD.totalAdditiveWeight) return JD;
      const FD = DD.animations[0],
        kD = DD.originalValue;
      let sD = JD;
      if (0 === DD.totalWeight && DD.totalAdditiveWeight > 0) sD.lH(kD);
      else if (1 === DD.animations.length) {
        if (UD.d.SlerpToRef(kD, FD.currentValue, Math.min(1, DD.totalWeight), sD), 0 === DD.totalAdditiveWeight) return sD
      } else if (DD.animations.length > 1) {
        let FD, xD, dD = 1;
        if (DD.totalWeight < 1) {
          const JD = 1 - DD.totalWeight;
          FD = [], xD = [], FD.push(kD), xD.push(JD)
        } else {
          if (2 === DD.animations.length && (UD.d.SlerpToRef(DD.animations[0].currentValue, DD.animations[1].currentValue, DD.animations[1].weight / DD.totalWeight, JD), 0 === DD.totalAdditiveWeight)) return JD;
          FD = [], xD = [], dD = DD.totalWeight
        }
        for (let JD = 0; JD < DD.animations.length; JD++) {
          const kD = DD.animations[JD];
          FD.push(kD.currentValue), xD.push(kD.weight / dD)
        }
        let uD = 0;
        for (let DD = 0; DD < FD.length;) DD ? (uD += xD[DD], UD.d.SlerpToRef(sD, FD[DD], xD[DD] / uD, sD), DD++) : (UD.d.SlerpToRef(FD[DD], FD[DD + 1], xD[DD + 1] / (xD[DD] + xD[DD + 1]), JD), sD = JD, uD = xD[DD] + xD[DD + 1], DD += 2)
      }
      for (let xD = 0; xD < DD.additiveAnimations.length; xD++) {
        const JD = DD.additiveAnimations[xD];
        0 !== JD.weight && (sD.multiplyToRef(JD.currentValue, UD.i.Quaternion[0]), UD.d.SlerpToRef(sD, UD.i.Quaternion[0], JD.weight, sD))
      }
      return sD
    }

    function mD(DD, JD) {
      JD && (JD.prototype.copyAnimationRange = function(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new CD.d(this.name, "_matrix", DD.animations[0].framePerSecond, CD.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const UD = DD.animations[0].getRange(JD);
        if (!UD) return !1;
        const xD = UD.from,
          dD = UD.to,
          uD = DD.animations[0].getKeys(),
          pD = DD.length,
          zD = DD.getParent(),
          jD = this.getParent(),
          tD = kD && zD && pD && this.length && pD !== this.length,
          eD = tD && jD && zD ? jD.length / zD.length : 1,
          yD = kD && !jD && sD && (1 !== sD.x || 1 !== sD.y || 1 !== sD.z),
          hD = this.animations[0].getKeys();
        let rD, GD, BD;
        for (let LD = 0, SD = uD.length; LD < SD; LD++) rD = uD[LD], rD.frame >= xD && rD.frame <= dD && (kD ? (BD = rD.value.clone(), tD ? (GD = BD.getTranslation(), BD.setTranslation(GD.scaleInPlace(eD))) : yD && sD ? (GD = BD.getTranslation(), BD.setTranslation(GD.multiplyInPlace(sD))) : BD = rD.value) : BD = rD.value, hD.push({
          frame: rD.frame + FD,
          value: BD
        }));
        return this.animations[0].createRange(JD, xD + FD, dD + FD), !0
      }), DD && (DD.prototype._animate = function(DD) {
        const JD = this._animationWrites,
          FD = this._animationWriteCount;
        let kD = 0;
        for (let UD = this._animationStepWriteCount; UD < FD; UD++) {
          const DD = JD[UD];
          DD.Je && -1 === DD.weight || (DD.Je = !0, JD[UD] = JD[kD], JD[kD] = DD, kD++)
        }
        for (let UD = kD; UD < FD; UD++) {
          const DD = JD[UD];
          DD.runtimeAnimation = null, DD.target = null
        }
        if (this._animationWriteCount = kD, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const sD = VD.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = sD
        }
        this.deltaTime = void 0 !== DD ? DD : this.useConstantAnimationDeltaTime ? 16 : (sD - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = sD;
        const xD = this._activeAnimatables;
        if (0 === xD.length) return;
        this._animationTime += this.deltaTime;
        const dD = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let UD = 0; UD < xD.length; UD++) {
          const DD = xD[UD];
          !DD._animate(dD) && DD.disposeOnEnd && UD--
        }! function(DD) {
          if (DD._registeredForLateAnimationBindings.length) {
            for (let JD = 0; JD < DD._registeredForLateAnimationBindings.length; JD++) {
              const FD = DD._registeredForLateAnimationBindings.data[JD];
              for (const DD in FD._lateAnimationHolders) {
                const JD = FD._lateAnimationHolders[DD],
                  kD = JD.animations[0],
                  sD = JD.originalValue;
                if (void 0 === sD || null === sD) continue;
                const xD = CD.d.AllowMatrixDecomposeForInterpolation && sD.m;
                let dD = FD[DD];
                if (xD) dD = TD(JD);
                else if (void 0 !== sD.w) dD = iD(JD, dD || UD.d.Identity());
                else {
                  let DD = 0,
                    FD = 1;
                  const UD = kD && kD._animationState.NJ === CD.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (JD.totalWeight < 1) dD = UD ? sD.clone ? sD.clone() : sD : kD && sD.scale ? sD.scale(1 - JD.totalWeight) : kD ? sD * (1 - JD.totalWeight) : sD.clone ? sD.clone() : sD;
                  else if (kD) {
                    FD = JD.totalWeight;
                    const xD = kD.weight / FD;
                    dD = 1 !== xD ? kD.currentValue.scale ? kD.currentValue.scale(xD) : kD.currentValue * xD : (JD.animations.length > 1 || JD.additiveAnimations.length > 0) && kD.currentValue.clone ? kD.currentValue.clone() : kD.currentValue, UD && (dD.addToRef ? dD.addToRef(sD, dD) : dD += sD), DD = 1
                  }
                  for (let kD = DD; kD < JD.animations.length; kD++) {
                    const DD = JD.animations[kD],
                      sD = DD.weight / FD;
                    sD && (DD.currentValue.scaleAndAddToRef ? DD.currentValue.scaleAndAddToRef(sD, dD) : dD += DD.currentValue * sD)
                  }
                  for (let kD = 0; kD < JD.additiveAnimations.length; kD++) {
                    const DD = JD.additiveAnimations[kD],
                      FD = DD.weight;
                    FD && (DD.currentValue.scaleAndAddToRef ? DD.currentValue.scaleAndAddToRef(FD, dD) : dD += DD.currentValue * FD)
                  }
                }
                FD[DD] = dD
              }
              FD._lateAnimationHolders = {}
            }
            DD._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, DD.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((DD, JD) => DD.playOrder - JD.playOrder))
      }, DD.prototype.beginWeightedAnimation = function(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sD = arguments.length > 4 ? arguments[4] : void 0,
          UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          xD = arguments.length > 6 ? arguments[6] : void 0,
          dD = arguments.length > 7 ? arguments[7] : void 0,
          uD = arguments.length > 8 ? arguments[8] : void 0,
          pD = arguments.length > 9 ? arguments[9] : void 0,
          zD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const jD = this.beginAnimation(DD, JD, FD, sD, UD, xD, dD, !1, uD, pD, zD);
        return jD.weight = kD, jD
      }, DD.prototype.beginAnimation = function(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          UD = arguments.length > 5 ? arguments[5] : void 0,
          xD = arguments.length > 6 ? arguments[6] : void 0,
          dD = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          uD = arguments.length > 8 ? arguments[8] : void 0,
          pD = arguments.length > 9 ? arguments[9] : void 0,
          zD = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (sD < 0) {
          const DD = JD;
          JD = FD, FD = DD, sD = -sD
        }
        JD > FD && (sD = -sD), dD && this.stopAnimation(DD, void 0, uD), xD || (xD = new bD(this, DD, JD, FD, kD, sD, UD, void 0, pD, zD));
        const jD = !uD || uD(DD);
        if (DD.animations && jD && xD.appendAnimations(DD, DD.animations), DD.getAnimatables) {
          const zD = DD.getAnimatables();
          for (let DD = 0; DD < zD.length; DD++) this.beginAnimation(zD[DD], JD, FD, kD, sD, UD, xD, dD, uD, pD)
        }
        return xD.reset(), xD
      }, DD.prototype.beginHierarchyAnimation = function(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          xD = arguments.length > 6 ? arguments[6] : void 0,
          dD = arguments.length > 7 ? arguments[7] : void 0,
          uD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          pD = arguments.length > 9 ? arguments[9] : void 0,
          zD = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const jD = DD.getDescendants(JD),
          tD = [];
        tD.push(this.beginAnimation(DD, FD, kD, sD, UD, xD, dD, uD, pD, void 0, zD));
        for (const eD of jD) tD.push(this.beginAnimation(eD, FD, kD, sD, UD, xD, dD, uD, pD, void 0, zD));
        return tD
      }, DD.prototype.beginDirectAnimation = function(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (UD < 0) {
          const DD = FD;
          FD = kD, kD = DD, UD = -UD
        }
        FD > kD && (UD = -UD);
        return new bD(this, DD, FD, kD, sD, UD, arguments.length > 6 ? arguments[6] : void 0, JD, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, DD.prototype.beginDirectHierarchyAnimation = function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        let pD = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const zD = DD.getDescendants(JD),
          jD = [];
        jD.push(this.beginDirectAnimation(DD, FD, kD, sD, UD, xD, dD, uD, pD));
        for (const tD of zD) jD.push(this.beginDirectAnimation(tD, FD, kD, sD, UD, xD, dD, uD, pD));
        return jD
      }, DD.prototype.getAnimatableByTarget = function(DD) {
        for (let JD = 0; JD < this._activeAnimatables.length; JD++)
          if (this._activeAnimatables[JD].target === DD) return this._activeAnimatables[JD];
        return null
      }, DD.prototype.getAllAnimatablesByTarget = function(DD) {
        const JD = [];
        for (let FD = 0; FD < this._activeAnimatables.length; FD++) this._activeAnimatables[FD].target === DD && JD.push(this._activeAnimatables[FD]);
        return JD
      }, DD.prototype.stopAnimation = function(DD, JD, FD) {
        const kD = this.getAllAnimatablesByTarget(DD);
        for (const sD of kD) sD.stop(JD, FD)
      }, DD.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let DD = 0; DD < this._activeAnimatables.length; DD++) this._activeAnimatables[DD].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const DD of this.animationGroups) DD.stop()
      })
    }
    bD.ProcessPausedAnimatables = !1;
    var KD, ED = FD(43287),
      YD = FD(43528),
      MD = FD(43163);
    class ND extends YD.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(DD) {
        (DD.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.lH(DD), this._markAsDirtyAndDecompose())
      }
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          dD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(DD, JD.pW(), !1), this.name = DD, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = JD, this._localMatrix = kD?.clone() ?? UD.c.Identity(), this._restMatrix = sD ?? this._localMatrix.clone(), this._bindMatrix = xD ?? this._localMatrix.clone(), this._index = dD, this._absoluteMatrix = new UD.c, this._absoluteBindMatrix = new UD.c, this._absoluteInverseBindMatrix = new UD.c, this._finalMatrix = new UD.c, JD.bones.push(this), this.setParent(FD, !1), this._updateAbsoluteBindMatrices()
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
      set parent(DD) {
        this.setParent(DD)
      }
      setParent(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== DD) {
          if (this.parent) {
            const DD = this.parent.children.indexOf(this); - 1 !== DD && this.parent.children.splice(DD, 1)
          }
          this._parentNode = DD, this.parent && this.parent.children.push(this), JD && this._updateAbsoluteBindMatrices(), this.MkD()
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
      setRestMatrix(DD) {
        this._restMatrix.lH(DD)
      }
      setRestPose(DD) {
        this.setRestMatrix(DD)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(DD) {
        this.vkD(DD)
      }
      setBindPose(DD) {
        this.setBindMatrix(DD)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const DD = UD.i.mC[0],
            JD = UD.i.Quaternion[0],
            FD = UD.i.mC[1];
          this.getRestMatrix().decompose(DD, JD, FD), this._linkedTransformNode.position.lH(FD), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? UD.d.Identity(), this._linkedTransformNode.rotationQuaternion.lH(JD), this._linkedTransformNode.ij.lH(DD)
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
      linkTransformNode(DD) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = DD, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.rsD
      }
      set position(DD) {
        this._decompose(), this.rsD.lH(DD), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(DD) {
        this.setRotation(DD)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(DD) {
        this.setRotationQuaternion(DD)
      }
      get ij() {
        return this.getScale()
      }
      set ij(DD) {
        this.setScale(DD)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = UD.l.Zero(), this._localRotation = UD.d.Zero(), this.rsD = UD.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.rsD))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, UD.c.ComposeToRef(this._localScaling, this._localRotation, this.rsD, this._localMatrix)) : this._needToCompose = !1)
      }
      vkD(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.lH(DD), JD && this._updateAbsoluteBindMatrices(), FD ? this._matrix = DD : this.MkD()
      }
      _updateAbsoluteBindMatrices(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (DD || (DD = this._bindMatrix), this.parent ? DD.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.lH(DD), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), JD)
          for (let FD = 0; FD < this.children.length; FD++) this.children[FD]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      MkD() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.MkD(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.MkD(), this._needToDecompose = !0
      }
      _updatePosition(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0,
          kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sD = this.getLocalMatrix();
        if (0 == JD) kD ? (sD.addAtIndex(12, DD.x), sD.addAtIndex(13, DD.y), sD.addAtIndex(14, DD.z)) : sD.setTranslationFromFloats(DD.x, DD.y, DD.z);
        else {
          const JD = ND._TmpMats[0],
            xD = ND._TmpVecs[0];
          this.parent ? (JD.lH(this.parent.getAbsoluteMatrix()), FD && JD.multiplyToRef(FD.getWorldMatrix(), JD)) : UD.c.IdentityToRef(JD), kD && JD.setTranslationFromFloats(0, 0, 0), JD.invert(), UD.l.TransformCoordinatesToRef(DD, JD, xD), kD ? (sD.addAtIndex(12, xD.x), sD.addAtIndex(13, xD.y), sD.addAtIndex(14, xD.z)) : sD.setTranslationFromFloats(xD.x, xD.y, xD.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(DD, JD, FD, !0)
      }
      setPosition(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(DD, JD, FD, !1)
      }
      setAbsolutePosition(DD, JD) {
        this.setPosition(DD, 1, JD)
      }
      scale(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sD = this.getLocalMatrix(),
          xD = ND._TmpMats[0];
        UD.c.ScalingToRef(DD, JD, FD, xD), xD.multiplyToRef(sD, sD), xD.invert();
        for (const UD of this.children) {
          const kD = UD.getLocalMatrix();
          kD.multiplyToRef(xD, kD), kD.multiplyAtIndex(12, DD), kD.multiplyAtIndex(13, JD), kD.multiplyAtIndex(14, FD), UD._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), kD)
          for (const UD of this.children) UD.scale(DD, JD, FD, kD)
      }
      setScale(DD) {
        this._decompose(), this._localScaling.lH(DD), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(DD) {
        this._decompose(), DD.lH(this._localScaling)
      }
      setYawPitchRoll(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sD = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === kD) {
          const xD = ND._TmpQuat;
          return UD.d.RotationYawPitchRollToRef(DD, JD, FD, xD), void this.setRotationQuaternion(xD, kD, sD)
        }
        const xD = ND._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(xD, sD)) return;
        const dD = ND._TmpMats[1];
        UD.c.RotationYawPitchRollToRef(DD, JD, FD, dD), xD.multiplyToRef(dD, dD), this._rotateWithMatrix(dD, kD, sD)
      }
      rotate(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 ? arguments[3] : void 0;
        const sD = ND._TmpMats[0];
        sD.setTranslationFromFloats(0, 0, 0), UD.c.RotationAxisToRef(DD, JD, sD), this._rotateWithMatrix(sD, FD, kD)
      }
      setAxisAngle(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === FD) {
          const sD = ND._TmpQuat;
          return UD.d.RotationAxisToRef(DD, JD, sD), void this.setRotationQuaternion(sD, FD, kD)
        }
        const sD = ND._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(sD, kD)) return;
        const xD = ND._TmpMats[1];
        UD.c.RotationAxisToRef(DD, JD, xD), sD.multiplyToRef(xD, xD), this._rotateWithMatrix(xD, FD, kD)
      }
      setRotation(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(DD.y, DD.x, DD.z, JD, FD)
      }
      setRotationQuaternion(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JD) return this._decompose(), this._localRotation.lH(DD), void this._markAsDirtyAndCompose();
        const kD = ND._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(kD, FD)) return;
        const sD = ND._TmpMats[1];
        UD.c.FromQuaternionToRef(DD, sD), kD.multiplyToRef(sD, sD), this._rotateWithMatrix(sD, JD, FD)
      }
      setRotationMatrix(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JD) {
          const kD = ND._TmpQuat;
          return UD.d.FromRotationMatrixToRef(DD, kD), void this.setRotationQuaternion(kD, JD, FD)
        }
        const kD = ND._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(kD, FD)) return;
        const sD = ND._TmpMats[1];
        sD.lH(DD), kD.multiplyToRef(DD, sD), this._rotateWithMatrix(sD, JD, FD)
      }
      _rotateWithMatrix(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = this.getLocalMatrix(),
          sD = kD.m[12],
          UD = kD.m[13],
          xD = kD.m[14],
          dD = this.getParent(),
          uD = ND._TmpMats[3],
          pD = ND._TmpMats[4];
        dD && 1 == JD ? (FD ? (uD.lH(FD.getWorldMatrix()), dD.getAbsoluteMatrix().multiplyToRef(uD, uD)) : uD.lH(dD.getAbsoluteMatrix()), pD.lH(uD), pD.invert(), kD.multiplyToRef(uD, kD), kD.multiplyToRef(DD, kD), kD.multiplyToRef(pD, kD)) : 1 == JD && FD ? (uD.lH(FD.getWorldMatrix()), pD.lH(uD), pD.invert(), kD.multiplyToRef(uD, kD), kD.multiplyToRef(DD, kD), kD.multiplyToRef(pD, kD)) : kD.multiplyToRef(DD, kD), kD.setTranslationFromFloats(sD, UD, xD), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(DD, JD) {
        const FD = ND._TmpMats[2];
        return DD.lH(this.getAbsoluteMatrix()), JD ? (DD.multiplyToRef(JD.getWorldMatrix(), DD), UD.c.ScalingToRef(JD.ij.x, JD.ij.y, JD.ij.z, FD)) : UD.c.IdentityToRef(FD), DD.invert(), !isNaN(DD.m[0]) && (FD.multiplyAtIndex(0, this._scalingDeterminant), DD.multiplyToRef(FD, DD), !0)
      }
      PB() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.l.Zero();
        return this.getPositionToRef(DD, JD, FD), FD
      }
      getPositionToRef() {
        let DD = arguments.length > 1 ? arguments[1] : void 0,
          JD = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const DD = this.getLocalMatrix();
          JD.x = DD.m[12], JD.y = DD.m[13], JD.z = DD.m[14]
        } else {
          const FD = ND._TmpMats[0].lH(this.getAbsoluteMatrix());
          DD && FD.multiplyToRef(DD.getWorldMatrix(), FD), JD.x = FD.m[12], JD.y = FD.m[13], JD.z = FD.m[14]
        }
      }
      getAbsolutePosition() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const JD = UD.l.Zero();
        return this.getPositionToRef(1, DD, JD), JD
      }
      getAbsolutePositionToRef(DD, JD) {
        this.getPositionToRef(1, DD, JD)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.lH(this._localMatrix);
          const DD = this._skeleton.getPoseMatrix();
          DD && this._absoluteMatrix.multiplyToRef(DD, this._absoluteMatrix)
        }
        const DD = this.children,
          JD = DD.length;
        for (let FD = 0; FD < JD; FD++) DD[FD].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      RkD(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.l.Zero();
        return this.getDirectionToRef(DD, JD, FD), FD
      }
      getDirectionToRef(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = ND._TmpMats[0].lH(this.getAbsoluteMatrix());
        JD && kD.multiplyToRef(JD.getWorldMatrix(), kD), UD.l.TransformNormalToRef(DD, kD, FD), FD.normalize()
      }
      getRotation() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.l.Zero();
        return this.getRotationToRef(DD, JD, FD), FD
      }
      getRotationToRef() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = ND._TmpQuat;
        this.getRotationQuaternionToRef(DD, JD, kD), kD.toEulerAnglesToRef(FD)
      }
      getRotationQuaternion() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.d.Identity();
        return this.getRotationQuaternionToRef(DD, JD, FD), FD
      }
      getRotationQuaternionToRef() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          JD = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), JD.lH(this._localRotation);
        else {
          const FD = ND._TmpMats[0],
            kD = this.getAbsoluteMatrix();
          DD ? kD.multiplyToRef(DD.getWorldMatrix(), FD) : FD.lH(kD), FD.multiplyAtIndex(0, this._scalingDeterminant), FD.multiplyAtIndex(1, this._scalingDeterminant), FD.multiplyAtIndex(2, this._scalingDeterminant), FD.decompose(void 0, JD, void 0)
        }
      }
      getRotationMatrix() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 ? arguments[1] : void 0;
        const FD = UD.c.Identity();
        return this.getRotationMatrixToRef(DD, JD, FD), FD
      }
      getRotationMatrixToRef() {
        let DD = arguments.length > 1 ? arguments[1] : void 0,
          JD = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(JD);
        else {
          const FD = ND._TmpMats[0],
            kD = this.getAbsoluteMatrix();
          DD ? kD.multiplyToRef(DD.getWorldMatrix(), FD) : FD.lH(kD), FD.multiplyAtIndex(0, this._scalingDeterminant), FD.multiplyAtIndex(1, this._scalingDeterminant), FD.multiplyAtIndex(2, this._scalingDeterminant), FD.getRotationMatrixToRef(JD)
        }
      }
      getAbsolutePositionFromLocal(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.l.Zero();
        return this.getAbsolutePositionFromLocalToRef(DD, JD, FD), FD
      }
      getAbsolutePositionFromLocalToRef(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = ND._TmpMats[0].lH(this.getAbsoluteMatrix());
        JD && kD.multiplyToRef(JD.getWorldMatrix(), kD), UD.l.TransformCoordinatesToRef(DD, kD, FD)
      }
      getLocalPositionFromAbsolute(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FD = UD.l.Zero();
        return this.getLocalPositionFromAbsoluteToRef(DD, JD, FD), FD
      }
      getLocalPositionFromAbsoluteToRef(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        const kD = ND._TmpMats[0].lH(this.getAbsoluteMatrix());
        JD && kD.multiplyToRef(JD.getWorldMatrix(), kD), kD.invert(), UD.l.TransformCoordinatesToRef(DD, kD, FD)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const DD = this._skeleton.bones.indexOf(this);
        if (-1 !== DD && this._skeleton.bones.splice(DD, 1), this._parentNode && this._parentNode.children) {
          const DD = this._parentNode.children,
            JD = DD.indexOf(this); - 1 !== JD && DD.splice(JD, 1)
        }
        super.dispose()
      }
    }
    ND._TmpVecs = (0, ED.b)(2, UD.l.Zero), ND._TmpQuat = UD.d.Identity(), ND._TmpMats = (0, ED.b)(5, UD.c.Identity), (KD = ND.prototype).copyAnimationRange ?? (KD.copyAnimationRange = (0, MD.g)("Bone", "copyAnimationRange"));
    var aD = FD(43390);
    let RD = !1;
    var HD = FD(43257),
      oD = FD(43623),
      gD = FD(43641),
      vD = FD(43632),
      PD = FD(43424);

    function lD(DD, JD) {
      const FD = (0, eD.p)(0, 1);
      zD.h.LerpToRef(JD.color1, JD.color2, FD, DD.color)
    }

    function OD(DD, JD) {
      JD.colorDead.subtractToRef(DD.color, JD._colorDiff), JD._colorDiff.scaleToRef(1 / DD.lifeTime, DD.colorStep)
    }

    function QD(DD, JD) {
      DD._properties.currentColorGradient = JD._colorGradients[0], DD._properties.currentColorGradient.getColorToRef(DD.color), DD._properties.currentColor1.lH(DD.color), JD._colorGradients.length > 1 ? JD._colorGradients[1].getColorToRef(DD._properties.currentColor2) : DD._properties.currentColor2.lH(DD.color)
    }

    function XD(DD, JD) {
      const FD = JD._colorGradients;
      kD.o.GetCurrentGradient(JD._ratio, FD, ((JD, FD, kD) => {
        JD !== DD._properties.currentColorGradient && (DD._properties.currentColor1.lH(DD._properties.currentColor2), FD.getColorToRef(DD._properties.currentColor2), DD._properties.currentColorGradient = JD), zD.h.LerpToRef(DD._properties.currentColor1, DD._properties.currentColor2, kD, DD.color), DD.color.a < 0 && (DD.color.a = 0)
      }))
    }

    function wD(DD, JD) {
      DD.colorStep.scaleToRef(JD._scaledUpdateSpeed, JD._scaledColorStep), DD.color.addInPlace(JD._scaledColorStep), DD.color.a < 0 && (DD.color.a = 0)
    }

    function WD(DD, JD) {
      kD.o.GetCurrentGradient(JD._ratio, JD._angularSpeedGradients, ((JD, FD, kD) => {
        JD !== DD._properties.currentAngularSpeedGradient && (DD._properties.currentAngularSpeed1 = DD._properties.currentAngularSpeed2, DD._properties.currentAngularSpeed2 = FD.getFactor(), DD._properties.currentAngularSpeedGradient = JD), DD.angularSpeed = (0, eD.l)(DD._properties.currentAngularSpeed1, DD._properties.currentAngularSpeed2, kD)
      }))
    }

    function AD(DD, JD) {
      DD.angle += DD.angularSpeed * JD._scaledUpdateSpeed
    }

    function DJ(DD, JD) {
      JD.particleEmitterType.startDirectionFunction(JD._emitterWorldMatrix, DD.direction, DD, JD.isLocal, JD._emitterInverseWorldMatrix)
    }

    function JJ(DD, JD) {
      JD.startDirectionFunction(JD._emitterWorldMatrix, DD.direction, DD, JD.isLocal)
    }

    function FJ(DD, JD) {
      DD._properties.currentVelocityGradient = JD._velocityGradients[0], DD._properties.currentVelocity1 = DD._properties.currentVelocityGradient.getFactor(), JD._velocityGradients.length > 1 ? DD._properties.currentVelocity2 = JD._velocityGradients[1].getFactor() : DD._properties.currentVelocity2 = DD._properties.currentVelocity1
    }

    function kJ(DD, JD) {
      DD._properties.currentLimitVelocityGradient = JD._limitVelocityGradients[0], DD._properties.currentLimitVelocity1 = DD._properties.currentLimitVelocityGradient.getFactor(), JD._limitVelocityGradients.length > 1 ? DD._properties.currentLimitVelocity2 = JD._limitVelocityGradients[1].getFactor() : DD._properties.currentLimitVelocity2 = DD._properties.currentLimitVelocity1
    }

    function sJ(DD, JD) {
      kD.o.GetCurrentGradient(JD._ratio, JD._velocityGradients, ((JD, FD, kD) => {
        JD !== DD._properties.currentVelocityGradient && (DD._properties.currentVelocity1 = DD._properties.currentVelocity2, DD._properties.currentVelocity2 = FD.getFactor(), DD._properties.currentVelocityGradient = JD), DD._properties.directionScale *= (0, eD.l)(DD._properties.currentVelocity1, DD._properties.currentVelocity2, kD)
      }))
    }

    function UJ(DD, JD) {
      kD.o.GetCurrentGradient(JD._ratio, JD._limitVelocityGradients, ((FD, kD, sD) => {
        FD !== DD._properties.currentLimitVelocityGradient && (DD._properties.currentLimitVelocity1 = DD._properties.currentLimitVelocity2, DD._properties.currentLimitVelocity2 = kD.getFactor(), DD._properties.currentLimitVelocityGradient = FD);
        const UD = (0, eD.l)(DD._properties.currentLimitVelocity1, DD._properties.currentLimitVelocity2, sD);
        DD.direction.length() > UD && DD.direction.scaleInPlace(JD.limitVelocityDamping)
      }))
    }

    function xJ(DD) {
      DD.direction.scaleToRef(DD._properties.directionScale, DD._properties.scaledDirection)
    }

    function dJ(DD, JD) {
      JD.particleEmitterType.startPositionFunction(JD._emitterWorldMatrix, DD.position, DD, JD.isLocal)
    }

    function uJ(DD, JD) {
      JD.startPositionFunction(JD._emitterWorldMatrix, DD.position, DD, JD.isLocal)
    }

    function pJ(DD, JD) {
      DD._properties.localPosition ? DD._properties.localPosition.lH(DD.position) : DD._properties.localPosition = DD.position.clone(), UD.l.TransformCoordinatesToRef(DD._properties.localPosition, JD._emitterWorldMatrix, DD.position)
    }

    function zJ(DD, JD) {
      JD.isLocal && DD._properties.localPosition ? (DD._properties.localPosition.addInPlace(DD._properties.scaledDirection), UD.l.TransformCoordinatesToRef(DD._properties.localPosition, JD._emitterWorldMatrix, DD.position)) : DD.position.addInPlace(DD._properties.scaledDirection)
    }

    function jJ(DD, JD) {
      DD._properties.currentDragGradient = JD._dragGradients[0], DD._properties.currentDrag1 = DD._properties.currentDragGradient.getFactor(), JD._dragGradients.length > 1 ? DD._properties.currentDrag2 = JD._dragGradients[1].getFactor() : DD._properties.currentDrag2 = DD._properties.currentDrag1
    }

    function tJ(DD, JD) {
      kD.o.GetCurrentGradient(JD._ratio, JD._dragGradients, ((JD, FD, kD) => {
        JD !== DD._properties.currentDragGradient && (DD._properties.currentDrag1 = DD._properties.currentDrag2, DD._properties.currentDrag2 = FD.getFactor(), DD._properties.currentDragGradient = JD);
        const sD = (0, eD.l)(DD._properties.currentDrag1, DD._properties.currentDrag2, kD);
        DD._properties.scaledDirection.scaleInPlace(1 - sD)
      }))
    }

    function eJ(DD, JD) {
      DD._properties.randomNoiseCoordinates1 && DD._properties.randomNoiseCoordinates2 ? (DD._properties.randomNoiseCoordinates1.LFD(Math.random(), Math.random(), Math.random()), DD._properties.randomNoiseCoordinates2.LFD(Math.random(), Math.random(), Math.random())) : (DD._properties.randomNoiseCoordinates1 = new UD.l(Math.random(), Math.random(), Math.random()), DD._properties.randomNoiseCoordinates2 = new UD.l(Math.random(), Math.random(), Math.random()))
    }

    function yJ(DD, JD) {
      const FD = JD._noiseTextureData,
        kD = JD._noiseTextureSize;
      if (FD && kD && DD._properties.randomNoiseCoordinates1 && DD._properties.randomNoiseCoordinates2) {
        const sD = JD._fetchR(DD._properties.randomNoiseCoordinates1.x, DD._properties.randomNoiseCoordinates1.y, kD.width, kD.height, FD),
          xD = JD._fetchR(DD._properties.randomNoiseCoordinates1.z, DD._properties.randomNoiseCoordinates2.x, kD.width, kD.height, FD),
          dD = JD._fetchR(DD._properties.randomNoiseCoordinates2.y, DD._properties.randomNoiseCoordinates2.z, kD.width, kD.height, FD),
          uD = UD.i.mC[0],
          pD = UD.i.mC[1];
        uD.LFD((2 * sD - 1) * JD.noiseStrength.x, (2 * xD - 1) * JD.noiseStrength.y, (2 * dD - 1) * JD.noiseStrength.z), uD.scaleToRef(JD._tempScaledUpdateSpeed, pD), DD.direction.addInPlace(pD)
      }
    }

    function hJ(DD, JD) {
      JD.gravity.scaleToRef(JD._tempScaledUpdateSpeed, JD._scaledGravity), DD.direction.addInPlace(JD._scaledGravity)
    }

    function rJ(DD, JD) {
      DD.size = (0, eD.p)(JD.minSize, JD.maxSize), DD.scale.LFD((0, eD.p)(JD.minScaleX, JD.maxScaleX), (0, eD.p)(JD.minScaleY, JD.maxScaleY))
    }

    function GJ(DD, JD) {
      DD._properties.currentSizeGradient = JD._sizeGradients[0], DD._properties.currentSize1 = DD._properties.currentSizeGradient.getFactor(), DD.size = DD._properties.currentSize1, JD._sizeGradients.length > 1 ? DD._properties.currentSize2 = JD._sizeGradients[1].getFactor() : DD._properties.currentSize2 = DD._properties.currentSize1, DD.scale.LFD((0, eD.p)(JD.minScaleX, JD.maxScaleX), (0, eD.p)(JD.minScaleY, JD.maxScaleY))
    }

    function BJ(DD, JD) {
      const FD = JD._actualFrame / JD.targetStopDuration;
      kD.o.GetCurrentGradient(FD, JD._startSizeGradients, ((FD, kD, sD) => {
        FD !== JD._currentStartSizeGradient && (JD._currentStartSize1 = JD._currentStartSize2, JD._currentStartSize2 = kD.getFactor(), JD._currentStartSizeGradient = FD);
        const UD = (0, eD.l)(JD._currentStartSize1, JD._currentStartSize2, sD);
        DD.scale.scaleInPlace(UD)
      }))
    }

    function LJ(DD, JD) {
      kD.o.GetCurrentGradient(JD._ratio, JD._sizeGradients, ((JD, FD, kD) => {
        JD !== DD._properties.currentSizeGradient && (DD._properties.currentSize1 = DD._properties.currentSize2, DD._properties.currentSize2 = FD.getFactor(), DD._properties.currentSizeGradient = JD), DD.size = (0, eD.l)(DD._properties.currentSize1, DD._properties.currentSize2, kD)
      }))
    }

    function SJ(DD, JD) {
      DD.remapData = new UD.m(0, 1, 0, 1)
    }

    function fJ(DD, JD) {
      JD._colorRemapGradients && JD._colorRemapGradients.length > 0 && kD.o.GetCurrentGradient(JD._ratio, JD._colorRemapGradients, ((JD, FD, kD) => {
        const sD = (0, eD.l)(JD.factor1, FD.factor1, kD),
          UD = (0, eD.l)(JD.factor2, FD.factor2, kD);
        DD.remapData.x = sD, DD.remapData.y = UD - sD
      })), JD._alphaRemapGradients && JD._alphaRemapGradients.length > 0 && kD.o.GetCurrentGradient(JD._ratio, JD._alphaRemapGradients, ((JD, FD, kD) => {
        const sD = (0, eD.l)(JD.factor1, FD.factor1, kD),
          UD = (0, eD.l)(JD.factor2, FD.factor2, kD);
        DD.remapData.z = sD, DD.remapData.w = UD - sD
      }))
    }

    function nJ(DD, JD) {
      const FD = (0, eD.c)(JD._actualFrame / JD.targetStopDuration);
      kD.o.GetCurrentGradient(FD, JD._lifeTimeGradients, ((JD, kD) => {
        const sD = JD,
          UD = kD,
          xD = sD.getFactor(),
          dD = UD.getFactor(),
          uD = (FD - sD.gradient) / (UD.gradient - sD.gradient);
        DD.lifeTime = (0, eD.l)(xD, dD, uD)
      })), JD._emitPower = (0, eD.p)(JD.minEmitPower, JD.maxEmitPower)
    }

    function qJ(DD, JD) {
      DD.lifeTime = (0, eD.p)(JD.minLifeTime, JD.maxLifeTime), JD._emitPower = (0, eD.p)(JD.minEmitPower, JD.maxEmitPower)
    }

    function IJ(DD, JD) {
      0 === JD._emitPower ? (DD._properties.initialDirection ? DD._properties.initialDirection.lH(DD.direction) : DD._properties.initialDirection = DD.direction.clone(), DD.direction.set(0, 0, 0)) : (DD._properties.initialDirection = null, DD.direction.scaleInPlace(JD._emitPower)), DD.direction.addInPlace(JD._inheritedVelocityOffset)
    }

    function cJ(DD, JD) {
      DD.angularSpeed = (0, eD.p)(JD.minAngularSpeed, JD.maxAngularSpeed), DD.angle = (0, eD.p)(JD.minInitialRotation, JD.maxInitialRotation)
    }

    function CJ(DD, JD) {
      DD._properties.currentAngularSpeedGradient = JD._angularSpeedGradients[0], DD.angularSpeed = DD._properties.currentAngularSpeedGradient.getFactor(), DD._properties.currentAngularSpeed1 = DD.angularSpeed, JD._angularSpeedGradients.length > 1 ? DD._properties.currentAngularSpeed2 = JD._angularSpeedGradients[1].getFactor() : DD._properties.currentAngularSpeed2 = DD._properties.currentAngularSpeed1, DD.angle = (0, eD.p)(JD.minInitialRotation, JD.maxInitialRotation)
    }

    function ZJ(DD, JD) {
      DD._properties.initialStartSpriteCellId = JD.startSpriteCellID, DD._properties.initialEndSpriteCellId = JD.endSpriteCellID, DD._properties.initialSpriteCellLoop = JD.spriteCellLoop
    }

    function VJ(DD, JD) {
      DD.previousItem = JD.previousItem, DD.nextItem = JD, JD.previousItem && (JD.previousItem.nextItem = DD), JD.previousItem = DD
    }

    function bJ(DD, JD) {
      DD.previousItem = JD, DD.nextItem = JD.nextItem, JD.nextItem && (JD.nextItem.previousItem = DD), JD.nextItem = DD
    }

    function TJ(DD) {
      DD.previousItem && (DD.previousItem.nextItem = DD.nextItem), DD.nextItem && (DD.nextItem.previousItem = DD.previousItem)
    }
    var iJ = FD(43671);
    class mJ extends qD {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(DD) {
        this._startDirectionFunction !== DD && (this._startDirectionFunction = DD, this._directionCreation.process = DD ? JJ : DJ)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(DD) {
        this._startPositionFunction !== DD && (this._startPositionFunction = DD, this._positionCreation.process = DD ? uJ : dJ)
      }
      set onDispose(DD) {
        this._onDisposeObserver && this.J9.remove(this._onDisposeObserver), this._onDisposeObserver = this.J9.add(DD)
      }
      get qP() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(DD) {
        this._useRampGradients !== DD && (this._useRampGradients = DD, this._resetEffect(), DD ? (this._rampCreation = {
          process: SJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: fJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._remapGradientProcessing, this._gravityProcessing))) : (TJ(this._rampCreation), TJ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(DD) {
        this._isLocal !== DD && (this._isLocal = DD, DD ? (this._isLocalCreation = {
          process: pJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._isLocalCreation, this._positionCreation)) : TJ(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(DD) {
        this._animationSheetEnabled !== DD && (this._animationSheetEnabled = DD, DD ? (this._sheetCreation = {
          process: ZJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._sheetCreation, this._colorDeadCreation)) : TJ(this._sheetCreation), this._reset())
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[DD]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[DD] ?? this._customWrappers[0]
      }
      setCustomEffect(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[JD] = new oD.d(this._engine), this._customWrappers[JD].effect = DD, this._customWrappers[JD].drawContext && (this._customWrappers[JD].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new sD.e), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(DD) {
        if (this.noiseTexture !== DD) {
          if (this._noiseTexture = DD, !DD) return TJ(this._noiseCreation), void TJ(this._noiseProcessing);
          this._noiseCreation = {
            process: eJ,
            previousItem: null,
            nextItem: null
          }, bJ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: yJ,
            previousItem: null,
            nextItem: null
          }, bJ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          xD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          pD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        RD || (RD = !0, mD(aD.f, ND)), (0, HD.c)(), super(DD), this._emitterInverseWorldMatrix = UD.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new UD.l, this.J9 = new sD.e, this.onStoppedObservable = new sD.e, this.onStartedObservable = new sD.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new zD.h(0, 0, 0, 0), this._colorDiff = new zD.h(0, 0, 0, 0), this._scaledGravity = UD.l.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = DD => {}, this.recycleParticle = DD => {
          const JD = this._particles.pop();
          JD !== DD && JD.copyTo(DD), JD.metadata = null, this._stockParticles.push(JD)
        }, this._createParticle = () => {
          let DD;
          return 0 !== this._stockParticles.length ? (DD = this._stockParticles.pop(), DD._reset()) : DD = new cD(this), this._prepareParticle(DD), DD
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = JD, this._epsilon = dD, FD && "Scene" !== FD.getClassName() ? (this._engine = FD, this.defaultProjectionMatrix = UD.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = FD || uD.d.LastCreatedScene, this._engine = this._scene.vG(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.VZ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: qJ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: dJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: DJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: IJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: rJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: cJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: lD,
          previousItem: null,
          nextItem: null
        }, bJ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: OD,
          previousItem: null,
          nextItem: null
        }, bJ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, pD || (this._colorProcessing = {
          process: wD,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: AD,
          previousItem: null,
          nextItem: null
        }, bJ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: xJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: zJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: hJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = xD, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new oD.d(this._engine)
        }, this._customWrappers[0].effect = kD, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new jD.b, this.updateFunction = DD => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((DD => {
            this._noiseTextureData = DD
          })));
          const JD = DD === this._particles;
          for (let FD = 0; FD < DD.length; FD++) {
            const kD = DD[FD];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const sD = kD.age;
            if (kD.age += this._tempScaledUpdateSpeed, kD.age > kD.lifeTime) {
              const DD = kD.age - sD,
                JD = kD.lifeTime - sD;
              this._tempScaledUpdateSpeed = JD * this._tempScaledUpdateSpeed / DD, kD.age = kD.lifeTime
            }
            this._ratio = kD.age / kD.lifeTime, kD._properties.directionScale = this._tempScaledUpdateSpeed;
            let UD = this._updateQueueStart;
            for (; UD;) UD.process(kD, this), UD = UD.nextItem;
            if (this._isAnimationSheetEnabled && !pD && kD.updateCellIndex(), kD._inheritParticleInfoToSubEmitters(), kD.age >= kD.lifeTime) {
              if (this._emitFromParticle(kD), kD._properties.attachedSubEmitters) {
                for (const DD of kD._properties.attachedSubEmitters) DD.particleSystem.disposeOnStop = !0, DD.particleSystem.stop();
                kD._properties.attachedSubEmitters = null
              }
              this.recycleParticle(kD), JD && FD--
            } else;
          }
        }
      }
      serialize(DD) {
        throw new Error("Method not implemented.")
      }
      clone(DD, JD) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = nJ : this._lifeTimeCreation.process = qJ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: BJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (TJ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(DD) {
        this.targetStopDuration !== DD && (this._targetStopDuration = DD, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(DD, JD, FD) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, DD, JD, FD), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(DD) {
        return this._removeFactorGradient(this._lifeTimeGradients, DD), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(DD, JD, FD) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = GJ, this._sizeGradientProcessing = {
          process: LJ,
          previousItem: null,
          nextItem: null
        }, VJ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, DD, JD, FD), this
      }
      removeSizeGradient(DD) {
        return this._removeFactorGradient(this._sizeGradients, DD), 0 === this._sizeGradients?.length && (TJ(this._sizeGradientProcessing), this._sizeCreation.process = rJ), this
      }
      addColorRemapGradient(DD, JD, FD) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, DD, JD, FD), this
      }
      removeColorRemapGradient(DD) {
        return this._removeFactorGradient(this._colorRemapGradients, DD), this
      }
      addAlphaRemapGradient(DD, JD, FD) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, DD, JD, FD), this
      }
      removeAlphaRemapGradient(DD) {
        return this._removeFactorGradient(this._alphaRemapGradients, DD), this
      }
      addAngularSpeedGradient(DD, JD, FD) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = CJ, this._angularSpeedGradientProcessing = {
          process: WD,
          previousItem: null,
          nextItem: null
        }, VJ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, DD, JD, FD), this
      }
      removeAngularSpeedGradient(DD) {
        return this._removeFactorGradient(this._angularSpeedGradients, DD), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = cJ, TJ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(DD, JD, FD) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: FJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: sJ,
          previousItem: null,
          nextItem: null
        }, VJ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, DD, JD, FD), this
      }
      removeVelocityGradient(DD) {
        return this._removeFactorGradient(this._velocityGradients, DD), 0 === this._velocityGradients?.length && (TJ(this._velocityCreation), TJ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(DD, JD, FD) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: kJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: UJ,
          previousItem: null,
          nextItem: null
        }, bJ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, DD, JD, FD), this
      }
      removeLimitVelocityGradient(DD) {
        return this._removeFactorGradient(this._limitVelocityGradients, DD), 0 === this._limitVelocityGradients?.length && (TJ(this._limitVelocityCreation), TJ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(DD, JD, FD) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: jJ,
          previousItem: null,
          nextItem: null
        }, VJ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: tJ,
          previousItem: null,
          nextItem: null
        }, VJ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, DD, JD, FD), this
      }
      removeDragGradient(DD) {
        return this._removeFactorGradient(this._dragGradients, DD), 0 === this._dragGradients?.length && (TJ(this._dragCreation), TJ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(DD, JD, FD) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, DD, JD, FD), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(DD) {
        return this._removeFactorGradient(this._startSizeGradients, DD), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const DD = new Uint8Array(4 * this._rawTextureWidth),
          JD = zD.n.Color3[0];
        for (let FD = 0; FD < this._rawTextureWidth; FD++) {
          const sD = FD / this._rawTextureWidth;
          kD.o.GetCurrentGradient(sD, this._rampGradients, ((kD, sD, UD) => {
            zD.d.LerpToRef(kD.color, sD.color, UD, JD), DD[4 * FD] = 255 * JD.r, DD[4 * FD + 1] = 255 * JD.g, DD[4 * FD + 2] = 255 * JD.b, DD[4 * FD + 3] = 255
          }))
        }
        this._rampGradientsTexture = dD.d.CreateRGBATexture(DD, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((DD, JD) => DD.gradient < JD.gradient ? -1 : DD.gradient > JD.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(DD, JD) {
        this._rampGradients || (this._rampGradients = []);
        const FD = new kD.h(DD, JD);
        return this._rampGradients.push(FD), this._syncRampGradientTexture(), this
      }
      removeRampGradient(DD) {
        return this._removeGradientAndTexture(DD, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(DD, JD, FD) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = QD, this._colorProcessing.process = XD);
        const sD = new kD.d(DD, JD, FD);
        return this._colorGradients.push(sD), this._colorGradients.sort(((DD, JD) => DD.gradient < JD.gradient ? -1 : DD.gradient > JD.gradient ? 1 : 0)), this
      }
      removeColorGradient(DD) {
        if (!this._colorGradients) return this;
        let JD = 0;
        for (const FD of this._colorGradients) {
          if (FD.gradient === DD) {
            this._colorGradients.splice(JD, 1);
            break
          }
          JD++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = lD, this._colorProcessing.process = wD), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const DD of this._drawWrappers)
            if (DD)
              for (const JD of DD) JD?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(DD, JD, FD, kD, sD) {
        return sD[4 * (((DD = .5 * Math.abs(DD) + .5) * FD % FD | 0) + ((JD = .5 * Math.abs(JD) + .5) * kD % kD | 0) * FD)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const DD = this._engine,
          JD = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * JD), this._vertexBuffer = new xD.e(DD, this._vertexData, !0, JD);
        let FD = 0;
        const kD = this._vertexBuffer.createVertexBuffer(xD.k.PositionKind, FD, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[xD.k.PositionKind] = kD, FD += 3;
        const sD = this._vertexBuffer.createVertexBuffer(xD.k.ColorKind, FD, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[xD.k.ColorKind] = sD, FD += 4;
        const UD = this._vertexBuffer.createVertexBuffer("angle", FD, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = UD, FD += 1;
        const dD = this._vertexBuffer.createVertexBuffer("size", FD, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = dD, FD += 2, this._isAnimationSheetEnabled) {
          const DD = this._vertexBuffer.createVertexBuffer("cellIndex", FD, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = DD, FD += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const DD = this._vertexBuffer.createVertexBuffer("direction", FD, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = DD, FD += 3
        }
        if (this._useRampGradients) {
          const DD = this._vertexBuffer.createVertexBuffer("remapData", FD, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = DD, FD += 4
        }
        let uD;
        if (this._useInstancing) {
          const JD = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new xD.e(DD, JD, !1, 2), uD = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else uD = this._vertexBuffer.createVertexBuffer("offset", FD, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = uD, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const DD = [],
          JD = [];
        let FD = 0;
        for (let kD = 0; kD < this._capacity; kD++) DD.push(FD), DD.push(FD + 1), DD.push(FD + 2), DD.push(FD), DD.push(FD + 2), DD.push(FD + 3), JD.push(FD, FD + 1, FD + 1, FD + 2, FD + 2, FD + 3, FD + 3, FD, FD, FD + 3), FD += 4;
        this._indexBuffer = this._engine.createIndexBuffer(DD), this._linesIndexBuffer = this._engine.createIndexBuffer(JD)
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (DD) return this.startDelay = DD, void setTimeout((() => {
          this.start(0)
        }), DD);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const DD = this.noiseTexture;
          if (DD && DD.onGeneratedObservable) DD.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let JD = 0; JD < this.preWarmCycles; JD++) this.animate(!0), DD.render()
            }))
          }));
          else
            for (let JD = 0; JD < this.preWarmCycles; JD++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(DD))
      }
      _postStop(DD) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(DD, JD, FD, kD) {
        let sD = DD * this._vertexBufferSize;
        const xD = UD.i.mC[0].lH(this._scene?.floatingOriginOffset || UD.l.ZeroReadOnly);
        if (this._vertexData[sD++] = JD.position.x + this.worldOffset.x - xD.x, this._vertexData[sD++] = JD.position.y + this.worldOffset.y - xD.y, this._vertexData[sD++] = JD.position.z + this.worldOffset.z - xD.z, this._vertexData[sD++] = JD.color.r, this._vertexData[sD++] = JD.color.g, this._vertexData[sD++] = JD.color.b, this._vertexData[sD++] = JD.color.a, this._vertexData[sD++] = JD.angle, this._vertexData[sD++] = JD.scale.x * JD.size, this._vertexData[sD++] = JD.scale.y * JD.size, this._isAnimationSheetEnabled && (this._vertexData[sD++] = JD.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[sD++] = JD.direction.x, this._vertexData[sD++] = JD.direction.y, this._vertexData[sD++] = JD.direction.z);
        else if (JD._properties.initialDirection) {
          let DD = JD._properties.initialDirection;
          this.isLocal && (UD.l.TransformNormalToRef(DD, this._emitterWorldMatrix, UD.i.mC[0]), DD = UD.i.mC[0]), 0 === DD.x && 0 === DD.z && (DD.x = .001), this._vertexData[sD++] = DD.x, this._vertexData[sD++] = DD.y, this._vertexData[sD++] = DD.z
        } else {
          let DD = JD.direction;
          this.isLocal && (UD.l.TransformNormalToRef(DD, this._emitterWorldMatrix, UD.i.mC[0]), DD = UD.i.mC[0]), 0 === DD.x && 0 === DD.z && (DD.x = .001), this._vertexData[sD++] = DD.x, this._vertexData[sD++] = DD.y, this._vertexData[sD++] = DD.z
        }
        this._useRampGradients && JD.remapData && (this._vertexData[sD++] = JD.remapData.x, this._vertexData[sD++] = JD.remapData.y, this._vertexData[sD++] = JD.remapData.z, this._vertexData[sD++] = JD.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === FD ? FD = this._epsilon : 1 === FD && (FD = 1 - this._epsilon), 0 === kD ? kD = this._epsilon : 1 === kD && (kD = 1 - this._epsilon)), this._vertexData[sD++] = FD, this._vertexData[sD] = kD)
      }
      _prepareParticle(DD) {}
      _createNewOnes(DD) {
        let JD;
        for (let FD = 0; FD < DD && this._particles.length !== this._capacity; FD++) {
          JD = this._createParticle(), this._particles.push(JD);
          let DD = this._createQueueStart;
          for (; DD;) DD.process(JD, this), DD = DD.nextItem;
          JD._inheritParticleInfoToSubEmitters()
        }
      }
      _update(DD) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const DD = this.emitter;
          this._emitterWorldMatrix = DD.getWorldMatrix()
        } else {
          const DD = this.emitter;
          this._emitterWorldMatrix = UD.c.Translation(DD.x, DD.y, DD.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(DD)
      }
      static _GetAttributeNamesOrOptions() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = [xD.k.PositionKind, xD.k.ColorKind, "angle", "offset", "size"];
        return DD && kD.push("cellIndex"), JD || kD.push("direction"), FD && kD.push("remapData"), kD
      }
      static _GetEffectCreationOptions() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, gD.e)(kD), DD && kD.push("particlesInfos"), JD && kD.push("logarithmicDepthConstant"), FD && (kD.push("vFogInfos"), kD.push("vFogColor")), kD
      }
      fillDefines(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, gD.m)(this, this._scene, DD), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && DD.push("#define FOG")), this._isAnimationSheetEnabled && DD.push("#define ANIMATESHEET"), this.useLogarithmicDepth && DD.push("#define LOGARITHMICDEPTH"), JD === qD.BLENDMODE_MULTIPLY && DD.push("#define BLENDMULTIPLYMODE"), this.isLocal && DD.push("#define LOCAL"), this._useRampGradients && DD.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (DD.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            DD.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            DD.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && DD.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            DD.push("#define BILLBOARDMODE_ALL")
        }
        FD && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), DD.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(DD, JD, FD) {
        JD.push(...mJ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), DD.push(...mJ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), FD.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, PD.h)(DD, this._imageProcessingConfigurationDefines), (0, PD.e)(FD, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(DD) {
        var JD;
        const FD = this._getCustomDrawWrapper(DD);
        if (FD?.effect) return FD;
        const kD = [];
        this.fillDefines(kD, DD);
        const UD = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          xD = iJ.c._PrepareStringDefines(UD, kD),
          dD = xD ? iJ.c.GetConfiguration(UD) : void 0;
        let uD = this._drawWrappers[UD];
        uD || (uD = this._drawWrappers[UD] = [], 0 === UD || this._renderPassObserver || (this._renderPassObserver = ((JD = this._engine)._onReleaseRenderPassObservable ?? (JD._onReleaseRenderPassObservable = new sD.e)).add((DD => {
          const JD = this._drawWrappers[DD];
          if (JD) {
            for (const DD of JD) DD?.dispose();
            delete this._drawWrappers[DD]
          }
        }))));
        let pD = uD[DD];
        pD || (pD = new oD.d(this._engine), pD.drawContext && (pD.drawContext.useInstancing = this._useInstancing), uD[DD] = pD);
        const zD = kD.join("\n");
        if (pD.defines !== zD) {
          const DD = [],
            JD = [],
            FD = [];
          this.fillUniformsAttributesAndSamplerNames(JD, DD, FD), xD && (JD.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== dD?.defines.PREPASS_LOCAL_POSITION_INDEX && JD.push("inverseEmitterWM", "geometryWorldOffset")), pD.setEffect(this._engine.createEffect("particles", {
            attributes: DD,
            uniformsNames: JD,
            samplers: FD,
            defines: zD,
            shaderLanguage: this._shaderLanguage,
            multiTarget: xD,
            indexParameters: xD ? {
              buffersCount: dD?._mrtCount ?? 0
            } : void 0
          }, this._engine), zD)
        }
        return pD
      }
      _bindGeometryRendering(DD) {
        const JD = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          FD = iJ.c.GetConfiguration(JD);
        if (!FD?._defines) return;
        DD.setFloat("objectId", 0), DD.setInt("meshBlendTag", 0);
        const kD = this._scene?.activeCamera;
        if (DD.setFloat2("cameraInfo", kD?.minZ ?? 0, kD?.maxZ ?? 1), this.isLocal && void 0 !== FD.defines.PREPASS_LOCAL_POSITION_INDEX) {
          DD.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const JD = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || UD.l.ZeroReadOnly, UD.i.mC[0]);
          DD.setVector3("geometryWorldOffset", JD)
        }
      }
      animate() {
        let DD, JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!JD && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (JD ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) DD = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const JD = this._calculateEmitRate();
            DD = JD * this._scaledUpdateSpeed | 0, this._newPartsExcess += JD * this._scaledUpdateSpeed - DD
          }
          if (this._newPartsExcess > 1 && (DD += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? DD = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(DD), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !JD) {
            let DD = 0;
            for (let JD = 0; JD < this._particles.length; JD++) {
              const FD = this._particles[JD];
              this._appendParticleVertices(DD, FD), DD += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const DD = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  JD = this._particles.length;
                JD < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, JD * DD, this._fixedCapacityHighWaterMark * DD), this._fixedCapacityHighWaterMark = JD, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const DD = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * DD), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let DD = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const JD = this._actualFrame / this.targetStopDuration;
          kD.o.GetCurrentGradient(JD, this._emitRateGradients, ((JD, FD, kD) => {
            JD !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = FD.getFactor(), this._currentEmitRateGradient = JD), DD = (0, eD.l)(this._currentEmitRate1, this._currentEmitRate2, kD)
          }))
        }
        return DD
      }
      _appendParticleVertices(DD, JD) {
        this._appendParticleVertex(DD++, JD, 0, 0), this._useInstancing || (this._appendParticleVertex(DD++, JD, 1, 0), this._appendParticleVertex(DD++, JD, 1, 1), this._appendParticleVertex(DD, JD, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !mJ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([FD.e(399).then((() => FD(68812))), FD.e(394).then((() => FD(68814)))])) : await Promise.all([FD.e(389).then((() => FD(68821))), Promise.all([FD.e(384), FD.e(721)]).then((() => FD(68827)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== qD.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(qD.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(qD.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(DD) {
        const JD = this._getWrapper(DD),
          FD = JD.effect,
          kD = this._engine;
        kD.enableEffect(JD);
        const sD = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        FD.setTexture("diffuseSampler", this.particleTexture), FD.setMatrix("view", sD);
        const xD = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (FD.setMatrix("projection", xD), this._isAnimationSheetEnabled && this.particleTexture) {
          const DD = this.particleTexture.getBaseSize();
          FD.setFloat3("particlesInfos", this.spriteCellWidth / DD.width, this.spriteCellHeight / DD.height, this.spriteCellWidth / DD.width)
        }
        if (FD.setVector2("translationPivot", this.translationPivot), FD.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const DD = this._scene.activeCamera;
          FD.setVector3("eyePosition", DD.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), FD.setTexture("rampSampler", this._rampGradientsTexture));
        const dD = FD.defines;
        this._scene && ((0, gD.f)(FD, this, this._scene), this.applyFog && (0, vD.l)(this._scene, void 0, FD)), dD.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (sD.invertToRef(UD.i.Matrix[0]), FD.setMatrix("invView", UD.i.Matrix[0])), FD._multiTarget && this._bindGeometryRendering(FD), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? kD.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, FD) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, FD)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? kD.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, FD) : kD.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, FD), this.useLogarithmicDepth && this._scene && (0, vD.p)(dD, FD, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(FD), this._setEngineBasedOnBlendMode(DD), FD._multiTarget && iJ.c._BindZeroAlphaDiscard(kD, FD);
        let uD = !1;
        try {
          iJ.c._BindAttachmentsForEffect(kD, FD) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(FD), this._useInstancing ? this._scene?.forceWireframe ? kD.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : kD.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? kD.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : kD.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), uD = !0)
        } finally {
          iJ.c._RestoreAttachments(kD)
        }
        return uD ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const DD = this._engine;
        let JD;
        return DD.setState && (DD.setState(!1), this.forceDepthWrite && DD.setDepthWrite(!0)), JD = this.blendMode === qD.BLENDMODE_MULTIPLYADD ? this._render(qD.BLENDMODE_MULTIPLY) + this._render(qD.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), JD
      }
      _onDispose() {}
      dispose() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), DD && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), DD && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(JD, FD), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const DD = this._scene.VZ.indexOf(this);
          DD > -1 && this._scene.VZ.splice(DD, 1), this._scene._activeParticleSystems.dispose()
        }
        this.J9.notifyObservers(this), this.J9.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    mJ.ForceGLSL = !1;
    var KJ, EJ = FD(43300);
    ! function(DD) {
      DD[DD.ATTACHED = 0] = "ATTACHED", DD[DD.END = 1] = "END"
    }(KJ || (KJ = {}));
    class YJ {
      constructor(DD) {
        if (this.particleSystem = DD, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !DD.emitter || !DD.emitter.dispose) {
          const JD = (0, EJ.b)("BABYLON.AbstractMesh");
          DD.emitter = new JD("SubemitterSystemEmitter", DD.pW()), DD._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let DD = this.particleSystem.emitter;
        if (DD) {
          if (DD instanceof UD.l) DD = DD.clone();
          else if (-1 !== DD.getClassName().indexOf("Mesh")) {
            DD = new((0, EJ.b)("BABYLON.Mesh"))("", DD.pW()), DD.isVisible = !1
          }
        } else DD = new UD.l;
        const JD = new YJ(this.particleSystem.clone(this.particleSystem.name, DD));
        return JD.particleSystem.name += "Clone", JD.type = this.type, JD.inheritDirection = this.inheritDirection, JD.inheritedVelocityAmount = this.inheritedVelocityAmount, JD.particleSystem._disposeEmitterOnDispose = !0, JD.particleSystem.disposeOnStop = !0, JD
      }
      serialize() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = {};
        return JD.type = this.type, JD.inheritDirection = this.inheritDirection, JD.inheritedVelocityAmount = this.inheritedVelocityAmount, JD.particleSystem = this.particleSystem.serialize(DD), JD
      }
      static _ParseParticleSystem(DD, JD, FD) {
        throw (0, MD.h)("ParseParticle")
      }
      static Parse(DD, JD, FD) {
        const kD = DD.particleSystem,
          sD = new YJ(YJ._ParseParticleSystem(kD, JD, FD, !0));
        return sD.type = DD.type, sD.inheritDirection = DD.inheritDirection, sD.inheritedVelocityAmount = DD.inheritedVelocityAmount, sD.particleSystem._isSubEmitter = !0, sD
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var MJ = FD(43182),
      NJ = FD(43329);
    const aJ = () => {};
    class RJ {
      constructor() {
        this.particlePositionGenerator = aJ, this.particleDestinationGenerator = aJ, this.particleDirectionGenerator = aJ
      }
      startDirectionFunction(DD, JD, FD, kD) {
        const sD = UD.i.mC[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== aJ) this.particleDirectionGenerator(-1, FD, sD);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== aJ) {
          this.particleDestinationGenerator(-1, FD, sD);
          const DD = UD.i.mC[1];
          sD.subtractToRef(FD.position, DD), DD.scaleToRef(1 / FD.lifeTime, sD)
        } else sD.set(0, 0, 0);
        kD ? JD.lH(sD) : UD.l.TransformNormalToRef(sD, DD, JD)
      }
      startPositionFunction(DD, JD, FD, kD) {
        const sD = UD.i.mC[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== aJ ? this.particlePositionGenerator(-1, FD, sD) : sD.set(0, 0, 0), kD ? JD.lH(sD) : UD.l.TransformCoordinatesToRef(sD, DD, JD)
      }
      clone() {
        const DD = new RJ;
        return tD.d.DeepCopy(this, DD), DD
      }
      applyToShader(DD) {}
      buildUniformLayout(DD) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const DD = {};
        return DD.type = this.getClassName(), DD.particlePositionGenerator = this.particlePositionGenerator, DD.particleDestinationGenerator = this.particleDestinationGenerator, DD
      }
      parse(DD) {
        DD.particlePositionGenerator && (this.particlePositionGenerator = DD.particlePositionGenerator), DD.particleDestinationGenerator && (this.particleDestinationGenerator = DD.particleDestinationGenerator)
      }
    }
    const HJ = UD.l.Zero(),
      oJ = UD.l.Zero(),
      gJ = UD.l.Zero();
    class vJ {
      constructor() {
        this.strength = 0, this.position = UD.l.Zero()
      }
      _processParticle(DD, JD) {
        this.position.subtractToRef(DD.position, HJ);
        const FD = HJ.lengthSquared() + 1;
        HJ.normalize().scaleToRef(this.strength / FD, oJ), oJ.scaleToRef(JD._tempScaledUpdateSpeed, gJ), DD.direction.addInPlace(gJ)
      }
      serialize() {
        return {
          position: this.position.hFD(),
          strength: this.strength
        }
      }
    }
    const PJ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class lJ extends mJ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = DD => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const JD = Math.floor(Math.random() * this._subEmitters.length);
          for (const FD of this._subEmitters[JD])
            if (1 === FD.type) {
              const JD = FD.clone();
              DD._inheritParticleInfoToSubEmitter(JD), JD.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(JD.particleSystem), JD.particleSystem.start()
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
      set flowMap(DD) {
        this._flowMap !== DD && (this._flowMap = DD, this._flowMapUpdate && (TJ(this._flowMapUpdate), this._flowMapUpdate = null), DD && (this._flowMapUpdate = {
          process: DD => {
            const JD = this.pW()?.getTransformMatrix();
            this._flowMap._processParticle(DD, this.flowMapStrength * this._tempScaledUpdateSpeed, JD)
          },
          previousItem: null,
          nextItem: null
        }, bJ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(DD) {
        super.addAttractor(DD), 1 === this._attractors.length && (this._attractorUpdate = {
          process: DD => {
            for (const JD of this._attractors) JD._processParticle(DD, this)
          },
          previousItem: null,
          nextItem: null
        }, bJ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(DD) {
        super.removeAttractor(DD), 0 === this._attractors.length && this._attractorUpdate && TJ(this._attractorUpdate)
      }
      start() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(DD)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const DD of this.subEmitters) DD instanceof lJ ? this._subEmitters.push([new YJ(DD)]) : DD instanceof YJ ? this._subEmitters.push([DD]) : DD instanceof Array && this._subEmitters.push(DD)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const DD of this.activeSubSystems) DD.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const DD = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== DD && this._rootParticleSystem.activeSubSystems.splice(DD, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(DD) {
        DD && this._stopSubEmitters()
      }
      _prepareParticle(DD) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const JD = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          DD._properties.attachedSubEmitters = [];
          for (const FD of JD)
            if (0 === FD.type) {
              const JD = FD.clone();
              DD._properties.attachedSubEmitters.push(JD), JD.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), DD && this.particles)
          for (const FD of this.particles)
            if (FD._properties.attachedSubEmitters)
              for (let DD = FD._properties.attachedSubEmitters.length - 1; DD >= 0; DD -= 1) FD._properties.attachedSubEmitters[DD].dispose();
        if (JD && this.activeSubSystems)
          for (let FD = this.activeSubSystems.length - 1; FD >= 0; FD -= 1) this.activeSubSystems[FD].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let DD = 0; DD < this._subEmitters.length; DD++)
            for (const JD of this._subEmitters[DD]) JD.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(DD, JD, FD, kD) {
        let sD;
        sD = FD instanceof MJ.e ? null : FD;
        const xD = (0, EJ.b)("BABYLON.Texture");
        if (xD && sD)
          if (DD.texture) JD.particleTexture = xD.Parse(DD.texture, sD, kD);
          else if (DD.textureName) {
          const FD = DD.textureSettings;
          if (JD.particleTexture = new xD(kD + DD.textureName, sD, !1, void 0 === DD.invertY || DD.invertY, FD ? FD.samplingMode : void 0), JD.particleTexture.name = DD.textureName, FD) {
            const DD = JD.particleTexture;
            for (const JD of PJ) void 0 !== FD[JD] && (DD[JD] = FD[JD])
          }
        }
        if (DD.emitterId || 0 === DD.emitterId || void 0 !== DD.emitter ? (DD.emitterId || 0 === DD.emitterId) && sD ? (JD.emitter = sD.getLastMeshById(DD.emitterId), JD.emitter || (JD.emitter = UD.l.Zero())) : JD.emitter = UD.l.FromArray(DD.emitter) : JD.emitter = UD.l.Zero(), JD.isLocal = !!DD.isLocal, void 0 !== DD.renderingGroupId && (JD.renderingGroupId = DD.renderingGroupId), void 0 !== DD.isBillboardBased && (JD.isBillboardBased = DD.isBillboardBased), void 0 !== DD.billboardMode && (JD.billboardMode = DD.billboardMode), void 0 !== DD.useLogarithmicDepth && (JD.useLogarithmicDepth = DD.useLogarithmicDepth), DD.animations) {
          for (let FD = 0; FD < DD.animations.length; FD++) {
            const kD = DD.animations[FD],
              sD = (0, EJ.b)("BABYLON.Animation");
            sD && JD.animations.push(sD.Parse(kD))
          }
          JD.beginAnimationOnStart = DD.beginAnimationOnStart, JD.beginAnimationFrom = DD.beginAnimationFrom, JD.beginAnimationTo = DD.beginAnimationTo, JD.beginAnimationLoop = DD.beginAnimationLoop
        }
        if (DD.autoAnimate && sD && sD.beginAnimation(JD, DD.autoAnimateFrom, DD.autoAnimateTo, DD.autoAnimateLoop, DD.autoAnimateSpeed || 1), JD.startDelay = 0 | DD.startDelay, JD.minAngularSpeed = DD.minAngularSpeed, JD.maxAngularSpeed = DD.maxAngularSpeed, JD.minSize = DD.minSize, JD.maxSize = DD.maxSize, DD.minScaleX && (JD.minScaleX = DD.minScaleX, JD.maxScaleX = DD.maxScaleX, JD.minScaleY = DD.minScaleY, JD.maxScaleY = DD.maxScaleY), void 0 !== DD.preWarmCycles && (JD.preWarmCycles = DD.preWarmCycles, JD.preWarmStepOffset = DD.preWarmStepOffset), void 0 !== DD.minInitialRotation && (JD.minInitialRotation = DD.minInitialRotation, JD.maxInitialRotation = DD.maxInitialRotation), JD.minLifeTime = DD.minLifeTime, JD.maxLifeTime = DD.maxLifeTime, JD.minEmitPower = DD.minEmitPower, JD.maxEmitPower = DD.maxEmitPower, JD.emitRate = DD.emitRate, JD.gravity = UD.l.FromArray(DD.gravity), DD.noiseStrength && (JD.noiseStrength = UD.l.FromArray(DD.noiseStrength)), JD.color1 = zD.h.FromArray(DD.color1), JD.color2 = zD.h.FromArray(DD.color2), JD.colorDead = zD.h.FromArray(DD.colorDead), JD.updateSpeed = DD.updateSpeed, JD.targetStopDuration = DD.targetStopDuration, JD.blendMode = DD.blendMode, DD.colorGradients)
          for (const UD of DD.colorGradients) JD.addColorGradient(UD.gradient, zD.h.FromArray(UD.color1), UD.color2 ? zD.h.FromArray(UD.color2) : void 0);
        if (DD.rampGradients) {
          for (const FD of DD.rampGradients) JD.addRampGradient(FD.gradient, zD.d.FromArray(FD.color));
          JD.useRampGradients = DD.useRampGradients
        }
        if (DD.colorRemapGradients)
          for (const UD of DD.colorRemapGradients) JD.addColorRemapGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.alphaRemapGradients)
          for (const UD of DD.alphaRemapGradients) JD.addAlphaRemapGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.sizeGradients)
          for (const UD of DD.sizeGradients) JD.addSizeGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.angularSpeedGradients)
          for (const UD of DD.angularSpeedGradients) JD.addAngularSpeedGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.velocityGradients)
          for (const UD of DD.velocityGradients) JD.addVelocityGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.dragGradients)
          for (const UD of DD.dragGradients) JD.addDragGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.emitRateGradients)
          for (const UD of DD.emitRateGradients) JD.addEmitRateGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.startSizeGradients)
          for (const UD of DD.startSizeGradients) JD.addStartSizeGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.lifeTimeGradients)
          for (const UD of DD.lifeTimeGradients) JD.addLifeTimeGradient(UD.gradient, void 0 !== UD.factor1 ? UD.factor1 : UD.factor, UD.factor2);
        if (DD.limitVelocityGradients) {
          for (const FD of DD.limitVelocityGradients) JD.addLimitVelocityGradient(FD.gradient, void 0 !== FD.factor1 ? FD.factor1 : FD.factor, FD.factor2);
          JD.limitVelocityDamping = DD.limitVelocityDamping
        }
        if (DD.noiseTexture && sD) {
          const FD = (0, EJ.b)("BABYLON.ProceduralTexture");
          JD.noiseTexture = FD.Parse(DD.noiseTexture, sD, kD)
        }
        let dD;
        if (DD.particleEmitterType) {
          switch (DD.particleEmitterType.type) {
            case "SphereParticleEmitter":
              dD = new rD;
              break;
            case "SphereDirectedParticleEmitter":
              dD = new GD;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              dD = new SD;
              break;
            case "ConeDirectedParticleEmitter":
              dD = new fD;
              break;
            case "CylinderParticleEmitter":
              dD = new BD;
              break;
            case "CylinderDirectedParticleEmitter":
              dD = new LD;
              break;
            case "HemisphericParticleEmitter":
              dD = new hD;
              break;
            case "PointParticleEmitter":
              dD = new yD;
              break;
            case "MeshParticleEmitter":
              dD = new nD;
              break;
            case "CustomParticleEmitter":
              dD = new RJ;
              break;
            default:
              dD = new jD.b
          }
          dD.parse(DD.particleEmitterType, sD)
        } else dD = new jD.b, dD.parse(DD, sD);
        JD.particleEmitterType = dD, JD.startSpriteCellID = DD.startSpriteCellID, JD.endSpriteCellID = DD.endSpriteCellID, JD.spriteCellLoop = DD.spriteCellLoop ?? !0, JD.spriteCellWidth = DD.spriteCellWidth, JD.spriteCellHeight = DD.spriteCellHeight, JD.spriteCellChangeSpeed = DD.spriteCellChangeSpeed, JD.spriteRandomStartCell = DD.spriteRandomStartCell, JD.disposeOnStop = DD.disposeOnStop ?? !1, JD.manualEmitCount = DD.manualEmitCount ?? -1
      }
      static Parse(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sD = arguments.length > 4 ? arguments[4] : void 0;
        const xD = DD.name;
        let dD, uD, pD = null,
          jD = null;
        if (JD instanceof MJ.e ? dD = JD : (uD = JD, dD = uD.vG()), DD.customShader && (0, MD.b)(dD.createEffectForParticles)) {
          jD = DD.customShader;
          const JD = jD.shaderOptions.defines.length > 0 ? jD.shaderOptions.defines.join("\n") : "";
          pD = dD.createEffectForParticles(jD.shaderPath.fragmentElement, jD.shaderOptions.uniforms, jD.shaderOptions.samplers, JD)
        }
        const tD = new lJ(xD, sD || DD.capacity, JD, pD, DD.isAnimationSheetEnabled);
        if (tD.customShader = jD, tD._rootUrl = FD, DD.id && (tD.id = DD.id), DD.subEmitters) {
          tD.subEmitters = [];
          for (const kD of DD.subEmitters) {
            const DD = [];
            for (const sD of kD) DD.push(YJ.Parse(sD, JD, FD));
            tD.subEmitters.push(DD)
          }
        }
        if (DD.attractors)
          for (const zD of DD.attractors) {
            const DD = new vJ;
            DD.position = UD.l.FromArray(zD.position), DD.strength = zD.strength, tD.addAttractor(DD)
          }
        return lJ._Parse(DD, tD, JD, FD), DD.textureMask && (tD.textureMask = zD.h.FromArray(DD.textureMask)), DD.worldOffset && (tD.worldOffset = UD.l.FromArray(DD.worldOffset)), DD.preventAutoStart && (tD.preventAutoStart = DD.preventAutoStart), DD.metadata && (tD.metadata = DD.metadata), kD || tD.preventAutoStart || tD.start(), tD
      }
      serialize() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = {};
        if (lJ._Serialize(JD, this, DD), JD.textureMask = this.textureMask.hFD(), JD.customShader = this.customShader, JD.preventAutoStart = this.preventAutoStart, JD.worldOffset = this.worldOffset.hFD(), this.metadata && (JD.metadata = this.metadata), this.subEmitters) {
          JD.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const FD of this._subEmitters) {
            const kD = [];
            for (const JD of FD) JD.particleSystem.doNotSerialize || kD.push(JD.serialize(DD));
            JD.subEmitters.push(kD)
          }
        }
        if (this._attractors && this._attractors.length) {
          JD.attractors = [];
          for (const DD of this._attractors) JD.attractors.push(DD.serialize())
        }
        return JD
      }
      static _Serialize(DD, JD, FD) {
        if (DD.name = JD.name, DD.id = JD.id, DD.capacity = JD.getCapacity(), DD.disposeOnStop = JD.disposeOnStop, DD.manualEmitCount = JD.manualEmitCount, JD.emitter.position) {
          const FD = JD.emitter;
          DD.emitterId = FD.id
        } else {
          const FD = JD.emitter;
          DD.emitter = FD.hFD()
        }
        if (JD.particleEmitterType && (DD.particleEmitterType = JD.particleEmitterType.serialize()), JD.particleTexture)
          if (FD) DD.texture = JD.particleTexture.serialize();
          else {
            const FD = JD.particleTexture;
            DD.textureName = JD.particleTexture.name, DD.invertY = !!FD._invertY;
            const kD = {};
            for (const DD of PJ) kD[DD] = FD[DD];
            kD.samplingMode = FD.samplingMode, DD.textureSettings = kD
          } DD.isLocal = JD.isLocal, NJ.b.AppendSerializedAnimations(JD, DD), DD.beginAnimationOnStart = JD.beginAnimationOnStart, DD.beginAnimationFrom = JD.beginAnimationFrom, DD.beginAnimationTo = JD.beginAnimationTo, DD.beginAnimationLoop = JD.beginAnimationLoop, DD.startDelay = JD.startDelay, DD.renderingGroupId = JD.renderingGroupId, DD.isBillboardBased = JD.isBillboardBased, DD.billboardMode = JD.billboardMode, DD.minAngularSpeed = JD.minAngularSpeed, DD.maxAngularSpeed = JD.maxAngularSpeed, DD.minSize = JD.minSize, DD.maxSize = JD.maxSize, DD.minScaleX = JD.minScaleX, DD.maxScaleX = JD.maxScaleX, DD.minScaleY = JD.minScaleY, DD.maxScaleY = JD.maxScaleY, DD.minEmitPower = JD.minEmitPower, DD.maxEmitPower = JD.maxEmitPower, DD.minLifeTime = JD.minLifeTime, DD.maxLifeTime = JD.maxLifeTime, DD.emitRate = JD.emitRate, DD.gravity = JD.gravity.hFD(), DD.noiseStrength = JD.noiseStrength.hFD(), DD.color1 = JD.color1.hFD(), DD.color2 = JD.color2.hFD(), DD.colorDead = JD.colorDead.hFD(), DD.updateSpeed = JD.updateSpeed, DD.targetStopDuration = JD.targetStopDuration, DD.blendMode = JD.blendMode, DD.preWarmCycles = JD.preWarmCycles, DD.preWarmStepOffset = JD.preWarmStepOffset, DD.minInitialRotation = JD.minInitialRotation, DD.maxInitialRotation = JD.maxInitialRotation, DD.startSpriteCellID = JD.startSpriteCellID, DD.spriteCellLoop = JD.spriteCellLoop, DD.endSpriteCellID = JD.endSpriteCellID, DD.spriteCellChangeSpeed = JD.spriteCellChangeSpeed, DD.spriteCellWidth = JD.spriteCellWidth, DD.spriteCellHeight = JD.spriteCellHeight, DD.spriteRandomStartCell = JD.spriteRandomStartCell, DD.isAnimationSheetEnabled = JD.isAnimationSheetEnabled, DD.useLogarithmicDepth = JD.useLogarithmicDepth;
        const kD = JD.getColorGradients();
        if (kD) {
          DD.colorGradients = [];
          for (const JD of kD) {
            const FD = {
              gradient: JD.gradient,
              color1: JD.color1.hFD()
            };
            JD.color2 ? FD.color2 = JD.color2.hFD() : FD.color2 = JD.color1.hFD(), DD.colorGradients.push(FD)
          }
        }
        const sD = JD.getRampGradients();
        if (sD) {
          DD.rampGradients = [];
          for (const JD of sD) {
            const FD = {
              gradient: JD.gradient,
              color: JD.color.hFD()
            };
            DD.rampGradients.push(FD)
          }
          DD.useRampGradients = JD.useRampGradients
        }
        const UD = JD.getColorRemapGradients();
        if (UD) {
          DD.colorRemapGradients = [];
          for (const JD of UD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.colorRemapGradients.push(FD)
          }
        }
        const xD = JD.getAlphaRemapGradients();
        if (xD) {
          DD.alphaRemapGradients = [];
          for (const JD of xD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.alphaRemapGradients.push(FD)
          }
        }
        const dD = JD.getSizeGradients();
        if (dD) {
          DD.sizeGradients = [];
          for (const JD of dD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.sizeGradients.push(FD)
          }
        }
        const uD = JD.getAngularSpeedGradients();
        if (uD) {
          DD.angularSpeedGradients = [];
          for (const JD of uD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.angularSpeedGradients.push(FD)
          }
        }
        const pD = JD.getVelocityGradients();
        if (pD) {
          DD.velocityGradients = [];
          for (const JD of pD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.velocityGradients.push(FD)
          }
        }
        const zD = JD.getDragGradients();
        if (zD) {
          DD.dragGradients = [];
          for (const JD of zD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.dragGradients.push(FD)
          }
        }
        const jD = JD.getEmitRateGradients();
        if (jD) {
          DD.emitRateGradients = [];
          for (const JD of jD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.emitRateGradients.push(FD)
          }
        }
        const tD = JD.getStartSizeGradients();
        if (tD) {
          DD.startSizeGradients = [];
          for (const JD of tD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.startSizeGradients.push(FD)
          }
        }
        const eD = JD.getLifeTimeGradients();
        if (eD) {
          DD.lifeTimeGradients = [];
          for (const JD of eD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.lifeTimeGradients.push(FD)
          }
        }
        const yD = JD.getLimitVelocityGradients();
        if (yD) {
          DD.limitVelocityGradients = [];
          for (const JD of yD) {
            const FD = {
              gradient: JD.gradient,
              factor1: JD.factor1
            };
            void 0 !== JD.factor2 ? FD.factor2 = JD.factor2 : FD.factor2 = JD.factor1, DD.limitVelocityGradients.push(FD)
          }
          DD.limitVelocityDamping = JD.limitVelocityDamping
        }
        JD.noiseTexture && (DD.noiseTexture = JD.noiseTexture.serialize())
      }
      clone(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = {
          ...this._customWrappers
        };
        let sD = null;
        const UD = this._engine;
        if ((0, MD.b)(UD.createEffectForParticles) && null != this.customShader) {
          sD = this.customShader;
          const DD = sD.shaderOptions.defines.length > 0 ? sD.shaderOptions.defines.join("\n") : "",
            JD = UD.createEffectForParticles(sD.shaderPath.fragmentElement, sD.shaderOptions.uniforms, sD.shaderOptions.samplers, DD);
          kD[0] ? kD[0].effect = JD : this.setCustomEffect(JD, 0)
        }
        const xD = this.serialize(FD),
          dD = !1 === FD && this.particleTexture ? this.particleTexture.clone() : null;
        dD && (xD.textureName = void 0);
        const uD = lJ.Parse(xD, this._scene || this._engine, this._rootUrl);
        return uD.name = DD, uD.customShader = sD, uD._customWrappers = kD, dD && (uD.particleTexture = dD), void 0 === JD && (JD = this.emitter), this.noiseTexture && (uD.noiseTexture = this.noiseTexture.clone()), uD.emitter = JD, this.preventAutoStart || uD.start(), uD
      }
    }
    lJ.BILLBOARDMODE_Y = 2, lJ.BILLBOARDMODE_ALL = 7, lJ.BILLBOARDMODE_STRETCHED = 8, lJ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let OJ = !1;
    OJ || (OJ = !0, YJ._ParseParticleSystem = lJ.Parse)
  },
  66264: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SkyMaterial: () => LD,
      _MaxColorValueForRenderTarget: () => BD
    });
    var kD = FD(43307),
      sD = FD(43310),
      UD = FD(43329),
      xD = FD(43682),
      dD = FD(43578),
      uD = FD(43648),
      pD = FD(66228),
      zD = FD(45731),
      jD = FD(43382),
      tD = FD(43300),
      eD = FD(43669),
      yD = FD(43653),
      hD = FD(43641),
      rD = FD(43632);
    class GD extends dD.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function BD(DD) {
      switch (DD) {
        case pD.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case pD.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let LD = (() => {
      var DD;
      let JD, dD, pD, tD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD, TD = uD.b,
        iD = [],
        mD = [],
        KD = [],
        ED = [],
        YD = [],
        MD = [],
        ND = [],
        aD = [],
        RD = [],
        HD = [],
        oD = [],
        gD = [],
        vD = [],
        PD = [],
        lD = [],
        OD = [],
        QD = [],
        XD = [],
        wD = [],
        WD = [],
        AD = [],
        DJ = [],
        JJ = [],
        FJ = [],
        kJ = [],
        sJ = [],
        UJ = [],
        xJ = [],
        dJ = [],
        uJ = [];
      return DD = class extends TD {
        constructor(DD, JD) {
          super(DD, JD, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, kD.l)(this, iD, 1), this.turbidity = ((0, kD.l)(this, mD), (0, kD.l)(this, KD, 10)), this.rayleigh = ((0, kD.l)(this, ED), (0, kD.l)(this, YD, 2)), this.mieCoefficient = ((0, kD.l)(this, MD), (0, kD.l)(this, ND, .005)), this.mieDirectionalG = ((0, kD.l)(this, aD), (0, kD.l)(this, RD, .8)), this.distance = ((0, kD.l)(this, HD), (0, kD.l)(this, oD, 500)), this.inclination = ((0, kD.l)(this, gD), (0, kD.l)(this, vD, .49)), this.azimuth = ((0, kD.l)(this, PD), (0, kD.l)(this, lD, .25)), this.sunPosition = ((0, kD.l)(this, OD), (0, kD.l)(this, QD, new xD.g(0, 100, 0))), this.useSunPosition = ((0, kD.l)(this, XD), (0, kD.l)(this, wD, !1)), this.cameraOffset = ((0, kD.l)(this, WD), (0, kD.l)(this, AD, xD.g.Zero())), this.up = ((0, kD.l)(this, DJ), (0, kD.l)(this, JJ, xD.g.Up())), this.dithering = ((0, kD.l)(this, FJ), (0, kD.l)(this, kJ, !1)), this.rawHdrOutput = ((0, kD.l)(this, sJ), (0, kD.l)(this, UJ, !1)), this.cloudiness = ((0, kD.l)(this, xJ), (0, kD.l)(this, dJ, 0)), this._cameraPosition = ((0, kD.l)(this, uJ), xD.g.Zero()), this._skyOrientation = new xD.e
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
        isReadyForSubMesh(JD, FD) {
          const kD = FD._drawWrapper;
          if (this.isFrozen && kD.effect && kD._wasPreviouslyReady) return !0;
          FD.materialDefines || (FD.materialDefines = new GD);
          const sD = FD.materialDefines,
            UD = this.pW();
          if (this._isReadyForSubMesh(FD)) return !0;
          if ((0, rD.eb)(JD, UD, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, sD, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, rD.Q)(JD, sD, !0, !1), sD.IMAGEPROCESSINGPOSTPROCESS !== UD.imageProcessingConfiguration.applyByPostProcess && sD.markAsMiscDirty(), sD.DITHER !== this.dithering && sD.markAsMiscDirty(), sD.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && sD.markAsMiscDirty(), sD.isDirty) {
            sD.markAsProcessed(), UD.resetCachedMaterial();
            const JD = new yD.d;
            sD.FOG && JD.addFallback(1, "FOG"), sD.IMAGEPROCESSINGPOSTPROCESS = UD.imageProcessingConfiguration.applyByPostProcess, sD.DITHER = this.dithering, sD.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const kD = [zD.d.PositionKind];
            sD.VERTEXCOLOR && kD.push(zD.d.ColorKind);
            const xD = "sky",
              dD = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, hD.e)(dD);
            const uD = sD.toString();
            FD.setEffect(UD.vG().createEffect(xD, {
              attributes: kD,
              uniformsNames: dD,
              uniformBuffersNames: [],
              samplers: [],
              defines: uD,
              fallbacks: JD,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: DD._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, UD.vG()), sD, this._materialContext)
          }
          return !(!FD.effect || !FD.effect.isReady()) && (sD._renderId = UD.getRenderId(), kD._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(DD, JD, FD) {
          const kD = this.pW(),
            sD = FD.materialDefines;
          if (!sD) return;
          const UD = FD.effect;
          if (!UD) return;
          this._activeEffect = UD, this.bindOnlyWorldMatrix(DD), this._activeEffect.setMatrix("viewProjection", kD.getTransformMatrix()), this._mustRebind(kD, UD, FD) && ((0, hD.f)(UD, this, kD), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, rD.p)(sD, UD, kD)), kD.fogEnabled && JD.applyFog && kD.fogMode !== jD.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", kD.getViewMatrix()), (0, rD.l)(kD, JD, this._activeEffect, this.rawHdrOutput);
          const dD = kD.activeCamera;
          if (dD) {
            const DD = dD.getWorldMatrix();
            this._cameraPosition.x = DD.m[12], this._cameraPosition.y = DD.m[13], this._cameraPosition.z = DD.m[14], this._activeEffect.setVector3("cameraPosition", xD.f.mC[0].lH(this._cameraPosition).ukD(kD.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const DD = kD.vG()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", BD(DD?.texture?.type))
          }
          if (!this.useSunPosition) {
            const DD = Math.PI * (this.inclination - .5),
              JD = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(JD) * Math.cos(DD), this.sunPosition.y = this.distance * Math.sin(-DD), this.sunPosition.z = this.distance * Math.sin(JD) * Math.cos(DD), xD.e.FromUnitVectorsToRef(xD.g.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(JD, this._activeEffect, FD)
        }
        getAnimatables() {
          return []
        }
        dispose(DD) {
          super.dispose(DD)
        }
        clone(JD) {
          return UD.b.Clone((() => new DD(JD, this.pW())), this)
        }
        serialize() {
          const DD = super.serialize();
          return DD.customType = "BABYLON.SkyMaterial", DD
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(JD, FD, kD) {
          return UD.b.Parse((() => new DD(JD.name, FD)), JD, FD, kD)
        }
      }, (() => {
        const FD = "function" === typeof Symbol && Symbol.metadata ? Object.create(TD[Symbol.metadata] ?? null) : void 0;
        JD = [(0, sD.I)()], dD = [(0, sD.I)()], pD = [(0, sD.I)()], tD = [(0, sD.I)()], LD = [(0, sD.I)()], SD = [(0, sD.I)()], fD = [(0, sD.I)()], nD = [(0, sD.I)()], qD = [(0, sD.G)()], ID = [(0, sD.I)()], cD = [(0, sD.G)()], CD = [(0, sD.G)()], ZD = [(0, sD.I)()], VD = [(0, sD.I)()], bD = [(0, sD.I)()], (0, kD.h)(null, null, JD, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: DD => "luminance" in DD,
            get: DD => DD.luminance,
            set: (DD, JD) => {
              DD.luminance = JD
            }
          },
          metadata: FD
        }, iD, mD), (0, kD.h)(null, null, dD, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: DD => "turbidity" in DD,
            get: DD => DD.turbidity,
            set: (DD, JD) => {
              DD.turbidity = JD
            }
          },
          metadata: FD
        }, KD, ED), (0, kD.h)(null, null, pD, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: DD => "rayleigh" in DD,
            get: DD => DD.rayleigh,
            set: (DD, JD) => {
              DD.rayleigh = JD
            }
          },
          metadata: FD
        }, YD, MD), (0, kD.h)(null, null, tD, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: DD => "mieCoefficient" in DD,
            get: DD => DD.mieCoefficient,
            set: (DD, JD) => {
              DD.mieCoefficient = JD
            }
          },
          metadata: FD
        }, ND, aD), (0, kD.h)(null, null, LD, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: DD => "mieDirectionalG" in DD,
            get: DD => DD.mieDirectionalG,
            set: (DD, JD) => {
              DD.mieDirectionalG = JD
            }
          },
          metadata: FD
        }, RD, HD), (0, kD.h)(null, null, SD, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: DD => "distance" in DD,
            get: DD => DD.distance,
            set: (DD, JD) => {
              DD.distance = JD
            }
          },
          metadata: FD
        }, oD, gD), (0, kD.h)(null, null, fD, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: DD => "inclination" in DD,
            get: DD => DD.inclination,
            set: (DD, JD) => {
              DD.inclination = JD
            }
          },
          metadata: FD
        }, vD, PD), (0, kD.h)(null, null, nD, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: DD => "azimuth" in DD,
            get: DD => DD.azimuth,
            set: (DD, JD) => {
              DD.azimuth = JD
            }
          },
          metadata: FD
        }, lD, OD), (0, kD.h)(null, null, qD, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: DD => "sunPosition" in DD,
            get: DD => DD.sunPosition,
            set: (DD, JD) => {
              DD.sunPosition = JD
            }
          },
          metadata: FD
        }, QD, XD), (0, kD.h)(null, null, ID, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: DD => "useSunPosition" in DD,
            get: DD => DD.useSunPosition,
            set: (DD, JD) => {
              DD.useSunPosition = JD
            }
          },
          metadata: FD
        }, wD, WD), (0, kD.h)(null, null, cD, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: DD => "cameraOffset" in DD,
            get: DD => DD.cameraOffset,
            set: (DD, JD) => {
              DD.cameraOffset = JD
            }
          },
          metadata: FD
        }, AD, DJ), (0, kD.h)(null, null, CD, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: DD => "up" in DD,
            get: DD => DD.up,
            set: (DD, JD) => {
              DD.up = JD
            }
          },
          metadata: FD
        }, JJ, FJ), (0, kD.h)(null, null, ZD, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: DD => "dithering" in DD,
            get: DD => DD.dithering,
            set: (DD, JD) => {
              DD.dithering = JD
            }
          },
          metadata: FD
        }, kJ, sJ), (0, kD.h)(null, null, VD, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: DD => "rawHdrOutput" in DD,
            get: DD => DD.rawHdrOutput,
            set: (DD, JD) => {
              DD.rawHdrOutput = JD
            }
          },
          metadata: FD
        }, UJ, xJ), (0, kD.h)(null, null, bD, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: DD => "cloudiness" in DD,
            get: DD => DD.cloudiness,
            set: (DD, JD) => {
              DD.cloudiness = JD
            }
          },
          metadata: FD
        }, dJ, uJ), FD && Object.defineProperty(DD, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FD
        })
      })(), DD._ShaderLoader = new eD.e((() => [FD.e(390).then((() => FD(68833))), FD.e(385).then((() => FD(68840)))]), (() => [FD.e(400).then((() => FD(68843))), FD.e(395).then((() => FD(68852)))])), DD
    })();
    (0, tD.c)("BABYLON.SkyMaterial", LD)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);