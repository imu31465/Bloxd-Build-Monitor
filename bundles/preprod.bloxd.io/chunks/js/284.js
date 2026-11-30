export const id = 284;
export const ids = [284];
export const modules = {
  54449: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(42669),
      aC = lC(54458);
    class PC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = lC, this.OKC = [], this._maxBlockCapacity = DC || 64, this._selectionContent = new oC.c(1024), this._creationFunc = CC
      }
      update(CC, DC, lC) {
        aC.b._CreateBlocks(CC, DC, lC, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      taC(CC) {
        for (let DC = 0; DC < this.blocks.length; DC++) {
          this.blocks[DC].addEntry(CC)
        }
      }
      jH(CC) {
        for (let DC = 0; DC < this.blocks.length; DC++) {
          this.blocks[DC].removeEntry(CC)
        }
      }
      select(CC, DC) {
        this._selectionContent.reset();
        for (let lC = 0; lC < this.blocks.length; lC++) {
          this.blocks[lC].select(CC, this._selectionContent, DC)
        }
        return DC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
      }
      intersects(CC, DC, lC) {
        this._selectionContent.reset();
        for (let oC = 0; oC < this.blocks.length; oC++) {
          this.blocks[oC].intersects(CC, DC, this._selectionContent, lC)
        }
        return lC ? this._selectionContent.concat(this.OKC) : this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
      }
      intersectsRay(CC) {
        this._selectionContent.reset();
        for (let DC = 0; DC < this.blocks.length; DC++) {
          this.blocks[DC].intersectsRay(CC, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.OKC), this._selectionContent
      }
    }
    PC.CreationFuncForMeshes = (CC, DC) => {
      const lC = CC.cW();
      !CC.isBlocked && lC.boundingBox.intersectsMinMax(DC.MKC, DC.dKC) && DC.entries.push(CC)
    }, PC.CreationFuncForSubMeshes = (CC, DC) => {
      CC.cW().boundingBox.intersectsMinMax(DC.MKC, DC.dKC) && DC.entries.push(CC)
    }
  },
  54458: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(39144),
      aC = lC(42858);
    class PC {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.entries = [], this.VKC = new Array, this._capacity = lC, this._depth = oC, this._maxDepth = aC, this._creationFunc = PC, this._minPoint = CC, this._maxPoint = DC, this.VKC.push(CC.clone()), this.VKC.push(DC.clone()), this.VKC.push(CC.clone()), this.VKC[2].x = DC.x, this.VKC.push(CC.clone()), this.VKC[3].y = DC.y, this.VKC.push(CC.clone()), this.VKC[4].z = DC.z, this.VKC.push(DC.clone()), this.VKC[5].z = CC.z, this.VKC.push(DC.clone()), this.VKC[6].x = CC.x, this.VKC.push(DC.clone()), this.VKC[7].y = CC.y
      }
      get mc() {
        return this._capacity
      }
      get MKC() {
        return this._minPoint
      }
      get dKC() {
        return this._maxPoint
      }
      addEntry(CC) {
        if (this.blocks)
          for (let DC = 0; DC < this.blocks.length; DC++) {
            this.blocks[DC].addEntry(CC)
          } else this._creationFunc(CC, this), this.entries.length > this.mc && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(CC) {
        if (this.blocks) {
          for (let DC = 0; DC < this.blocks.length; DC++) {
            this.blocks[DC].removeEntry(CC)
          }
          return
        }
        const DC = this.entries.indexOf(CC);
        DC > -1 && this.entries.splice(DC, 1)
      }
      addEntries(CC) {
        for (let DC = 0; DC < CC.length; DC++) {
          const lC = CC[DC];
          this.addEntry(lC)
        }
      }
      select(CC, DC, lC) {
        if (aC.e.IsInFrustum(this.VKC, CC)) {
          if (this.blocks) {
            for (let oC = 0; oC < this.blocks.length; oC++) {
              this.blocks[oC].select(CC, DC, lC)
            }
            return
          }
          lC ? DC.concat(this.entries) : DC.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(CC, DC, lC, oC) {
        if (aC.e.IntersectsSphere(this._minPoint, this._maxPoint, CC, DC)) {
          if (this.blocks) {
            for (let aC = 0; aC < this.blocks.length; aC++) {
              this.blocks[aC].intersects(CC, DC, lC, oC)
            }
            return
          }
          oC ? lC.concat(this.entries) : lC.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(CC, DC) {
        if (CC.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let lC = 0; lC < this.blocks.length; lC++) {
              this.blocks[lC].intersectsRay(CC, DC)
            }
            return
          }
          DC.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        PC._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(CC, DC, lC, aC, AC, KC, LC, vC) {
        LC.blocks = new Array;
        const bC = new oC.k((DC.x - CC.x) / 2, (DC.y - CC.y) / 2, (DC.z - CC.z) / 2);
        for (let oC = 0; oC < 2; oC++)
          for (let DC = 0; DC < 2; DC++)
            for (let cC = 0; cC < 2; cC++) {
              const hC = CC.add(bC.multiplyByFloats(oC, DC, cC)),
                kC = CC.add(bC.multiplyByFloats(oC + 1, DC + 1, cC + 1)),
                QC = new PC(hC, kC, aC, AC + 1, KC, vC);
              QC.addEntries(lC), LC.blocks.push(QC)
            }
      }
    }
  },
  54461: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC
    });
    var oC = lC(42644),
      aC = lC(39144),
      PC = lC(42968),
      AC = lC(54407),
      KC = lC(42721),
      LC = lC(39165),
      vC = lC(54449);
    class bC {
      constructor(CC) {
        this.name = KC.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new AC.x(aC.k.Zero(), new aC.k(1, 1, 1)), (CC = CC || LC.b.LastCreatedScene) && (this.mr = CC, this.mr.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.mr.getActiveSubMeshCandidates = CC => this.getActiveSubMeshCandidates(CC), this.mr.getCollidingSubMeshCandidates = (CC, DC) => this.getCollidingSubMeshCandidates(CC, DC), this.mr.getIntersectingSubMeshCandidates = (CC, DC) => this.getIntersectingSubMeshCandidates(CC, DC))
      }
      register() {
        this.mr.onMeshRemovedObservable.add((CC => {
          const DC = this.mr.selectionOctree;
          if (void 0 !== DC && null !== DC) {
            const lC = DC.OKC.indexOf(CC); - 1 !== lC && DC.OKC.splice(lC, 1)
          }
        })), this.mr.onMeshImportedObservable.add((CC => {
          const DC = this.mr.selectionOctree;
          void 0 !== DC && null !== DC && DC.taC(CC)
        }))
      }
      getActiveMeshCandidates() {
        return this.mr.gKC?.select(this.mr.frustumPlanes) || this.mr._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(CC) {
        if (CC._submeshesOctree && CC.useOctreeForRenderingSelection) {
          return CC._submeshesOctree.select(this.mr.frustumPlanes)
        }
        return this.mr._getDefaultSubMeshCandidates(CC)
      }
      getIntersectingSubMeshCandidates(CC, DC) {
        if (CC._submeshesOctree && CC.useOctreeForPicking) {
          AC.x.TransformToRef(DC, CC.getWorldMatrix(), this._tempRay);
          return CC._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.mr._getDefaultSubMeshCandidates(CC)
      }
      getCollidingSubMeshCandidates(CC, DC) {
        if (CC._submeshesOctree && CC.useOctreeForCollisions) {
          const lC = DC._velocityWorldLength + Math.max(DC._radius.x, DC._radius.y, DC._radius.z);
          return CC._submeshesOctree.intersects(DC._basePointWorld, lC)
        }
        return this.mr._getDefaultSubMeshCandidates(CC)
      }
      rebuild() {}
      dispose() {}
    }
    let cC = !1;
    cC || (cC = !0, oC.e.prototype.createOrUpdateSelectionOctree = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        lC = this._getComponent(KC.d.NAME_OCTREE);
      lC || (lC = new bC(this), this.saC(lC)), this.gKC || (this.gKC = new vC.d(vC.d.CreationFuncForMeshes, CC, DC));
      const oC = this.getWorldExtends();
      return this.gKC.update(oC.min, oC.max, this.meshes), this.gKC
    }, Object.defineProperty(oC.e.prototype, "selectionOctree", {
      get: function() {
        return this.gKC
      },
      enumerable: !0,
      configurable: !0
    }), PC.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const lC = this.YV();
      let oC = lC._getComponent(KC.d.NAME_OCTREE);
      oC || (oC = new bC(lC), lC.saC(oC)), this._submeshesOctree || (this._submeshesOctree = new vC.d(vC.d.CreationFuncForSubMeshes, CC, DC)), this.computeWorldMatrix(!0);
      const aC = this.cW().boundingBox;
      return this._submeshesOctree.update(aC.minimumWorld, aC.maximumWorld, this.PU), this._submeshesOctree
    })
  },
  54407: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => ZC,
      e: () => rC,
      h: () => QC,
      i: () => kC,
      k: () => BC,
      o: () => SC,
      p: () => wC,
      r: () => jC,
      v: () => uC,
      x: () => cC
    });
    var oC = lC(39147),
      aC = lC(39144),
      PC = lC(39150),
      AC = lC(42852),
      KC = lC(42701),
      LC = lC(39165),
      vC = lC(42736);
    const bC = {
      internalPickerForMesh: void 0
    };
    class cC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC.c;
        this.origin = CC, this.direction = DC, this.length = lC, this.epsilon = aC
      }
      clone() {
        return new cC(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const oC = cC._TmpVector3[0].ZDC(CC.x - lC, CC.y - lC, CC.z - lC),
          aC = cC._TmpVector3[1].ZDC(DC.x + lC, DC.y + lC, DC.z + lC);
        let PC, AC, KC, LC, vC = 0,
          bC = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < oC.x || this.origin.x > aC.x) return !1
        } else if (PC = 1 / this.direction.x, AC = (oC.x - this.origin.x) * PC, KC = (aC.x - this.origin.x) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < oC.y || this.origin.y > aC.y) return !1
        } else if (PC = 1 / this.direction.y, AC = (oC.y - this.origin.y) * PC, KC = (aC.y - this.origin.y) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < oC.z || this.origin.z > aC.z) return !1
        } else if (PC = 1 / this.direction.z, AC = (oC.z - this.origin.z) * PC, KC = (aC.z - this.origin.z) * PC, KC === -1 / 0 && (KC = 1 / 0), AC > KC && (LC = AC, AC = KC, KC = LC), vC = Math.max(AC, vC), bC = Math.min(KC, bC), vC > bC) return !1;
        return !0
      }
      intersectsBox(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(CC.minimum, CC.maximum, DC)
      }
      intersectsSphere(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = CC.center.x - this.origin.x,
          oC = CC.center.y - this.origin.y,
          aC = CC.center.z - this.origin.z,
          PC = lC * lC + oC * oC + aC * aC,
          AC = CC.radius + DC,
          KC = AC * AC;
        if (PC <= KC) return !0;
        const LC = lC * this.direction.x + oC * this.direction.y + aC * this.direction.z;
        if (LC < 0) return !1;
        return PC - LC * LC <= KC
      }
      intersectsTriangle(CC, DC, lC) {
        const oC = cC._TmpVector3[0],
          PC = cC._TmpVector3[1],
          KC = cC._TmpVector3[2],
          LC = cC._TmpVector3[3],
          vC = cC._TmpVector3[4];
        DC.subtractToRef(CC, oC), lC.subtractToRef(CC, PC), aC.k.CrossToRef(this.direction, PC, KC);
        const bC = aC.k.Dot(oC, KC);
        if (0 === bC) return null;
        const hC = 1 / bC;
        this.origin.subtractToRef(CC, LC);
        const kC = aC.k.Dot(LC, KC) * hC;
        if (kC < -this.epsilon || kC > 1 + this.epsilon) return null;
        aC.k.CrossToRef(LC, oC, vC);
        const QC = aC.k.Dot(this.direction, vC) * hC;
        if (QC < -this.epsilon || kC + QC > 1 + this.epsilon) return null;
        const rC = aC.k.Dot(PC, vC) * hC;
        return rC > this.length || rC < 0 ? null : new AC.c(1 - kC - QC, kC, rC)
      }
      intersectsPlane(CC) {
        let DC;
        const lC = aC.k.Dot(CC.normal, this.direction);
        if (Math.abs(lC) < 9.99999997475243e-7) return null;
        {
          const oC = aC.k.Dot(CC.normal, this.origin);
          return DC = (-CC.d - oC) / lC, DC < 0 ? DC < -9.99999997475243e-7 ? null : 0 : DC
        }
      }
      intersectsAxis(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (CC) {
          case "y": {
            const CC = (this.origin.y - DC) / this.direction.y;
            return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, DC, this.origin.z + this.direction.z * -CC)
          }
          case "x": {
            const CC = (this.origin.x - DC) / this.direction.x;
            return CC > 0 ? null : new aC.k(DC, this.origin.y + this.direction.y * -CC, this.origin.z + this.direction.z * -CC)
          }
          case "z": {
            const CC = (this.origin.z - DC) / this.direction.z;
            return CC > 0 ? null : new aC.k(this.origin.x + this.direction.x * -CC, this.origin.y + this.direction.y * -CC, DC)
          }
          default:
            return null
        }
      }
      QLC(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          PC = arguments.length > 4 ? arguments[4] : void 0,
          AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const KC = aC.g.Matrix[0];
        return CC.getWorldMatrix().invertToRef(KC), this._tmpRay ? cC.TransformToRef(this, KC, this._tmpRay) : this._tmpRay = cC.Transform(this, KC), CC.intersects(this._tmpRay, DC, lC, oC, PC, AC)
      }
      intersectsMeshes(CC, DC, lC) {
        lC ? lC.length = 0 : lC = [];
        for (let oC = 0; oC < CC.length; oC++) {
          const aC = this.QLC(CC[oC], DC);
          aC.hit && lC.push(aC)
        }
        return lC.sort(this._comparePickingInfo), lC
      }
      _comparePickingInfo(CC, DC) {
        return CC.distance < DC.distance ? -1 : CC.distance > DC.distance ? 1 : 0
      }
      intersectionSegment(CC, DC, lC) {
        const oC = this.origin,
          PC = aC.g.tQ[0],
          AC = aC.g.tQ[1],
          KC = aC.g.tQ[2],
          LC = aC.g.tQ[3];
        DC.subtractToRef(CC, PC), this.direction.scaleToRef(cC._Rayl, KC), oC.addToRef(KC, AC), CC.subtractToRef(oC, LC);
        const vC = aC.k.Dot(PC, PC),
          bC = aC.k.Dot(PC, KC),
          hC = aC.k.Dot(KC, KC),
          kC = aC.k.Dot(PC, LC),
          QC = aC.k.Dot(KC, LC),
          rC = vC * hC - bC * bC;
        let yC, iC, XC = rC,
          RC = rC;
        rC < cC._Smallnum ? (yC = 0, XC = 1, iC = QC, RC = hC) : (yC = bC * QC - hC * kC, iC = vC * QC - bC * kC, yC < 0 ? (yC = 0, iC = QC, RC = hC) : yC > XC && (yC = XC, iC = QC + bC, RC = hC)), iC < 0 ? (iC = 0, -kC < 0 ? yC = 0 : -kC > vC ? yC = XC : (yC = -kC, XC = vC)) : iC > RC && (iC = RC, -kC + bC < 0 ? yC = 0 : -kC + bC > vC ? yC = XC : (yC = -kC + bC, XC = vC));
        const EC = Math.abs(yC) < cC._Smallnum ? 0 : yC / XC,
          xC = Math.abs(iC) < cC._Smallnum ? 0 : iC / RC,
          nC = aC.g.tQ[4];
        KC.scaleToRef(xC, nC);
        const wC = aC.g.tQ[5];
        PC.scaleToRef(EC, wC), wC.addInPlace(LC);
        const uC = aC.g.tQ[6];
        wC.subtractToRef(nC, uC);
        return xC > 0 && xC <= this.length && uC.lengthSquared() < lC * lC ? wC.length() : -1
      }
      update(CC, DC, lC, oC, PC, AC, KC) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          cC._RayDistant || (cC._RayDistant = cC.Zero()), cC._RayDistant.unprojectRayToRef(CC, DC, lC, oC, aC.d.IdentityReadOnly, AC, KC);
          const LC = aC.g.Matrix[0];
          PC.invertToRef(LC), cC.TransformToRef(cC._RayDistant, LC, this)
        } else this.unprojectRayToRef(CC, DC, lC, oC, PC, AC, KC);
        return this
      }
      static Zero() {
        return new cC(aC.k.Zero(), aC.k.Zero())
      }
      static CreateNew(CC, DC, lC, oC, aC, PC, AC) {
        return cC.Zero().update(CC, DC, lC, oC, aC, PC, AC)
      }
      static CreateNewFromTo(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.d.IdentityReadOnly;
        const oC = new cC(new aC.k(0, 0, 0), new aC.k(0, 0, 0));
        return cC.CreateFromToToRef(CC, DC, oC, lC)
      }
      static CreateFromToToRef(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aC.d.IdentityReadOnly;
        lC.origin.mF(CC);
        const PC = DC.subtractToRef(CC, lC.direction),
          AC = Math.sqrt(PC.x * PC.x + PC.y * PC.y + PC.z * PC.z);
        return lC.length = AC, lC.direction.normalize(), cC.TransformToRef(lC, oC, lC)
      }
      static Transform(CC, DC) {
        const lC = new cC(new aC.k(0, 0, 0), new aC.k(0, 0, 0));
        return cC.TransformToRef(CC, DC, lC), lC
      }
      static TransformToRef(CC, DC, lC) {
        aC.k.TransformCoordinatesToRef(CC.origin, DC, lC.origin), aC.k.TransformNormalToRef(CC.direction, DC, lC.direction), lC.length = CC.length, lC.epsilon = CC.epsilon;
        const oC = lC.direction,
          PC = oC.length();
        if (0 !== PC && 1 !== PC) {
          const CC = 1 / PC;
          oC.x *= CC, oC.y *= CC, oC.z *= CC, lC.length *= PC
        }
        return lC
      }
      unprojectRayToRef(CC, DC, lC, oC, PC, AC, KC) {
        const vC = aC.g.Matrix[0];
        PC.multiplyToRef(AC, vC), vC.multiplyToRef(KC, vC), vC.invert();
        const bC = LC.b.LastCreatedEngine,
          cC = aC.g.tQ[0];
        cC.x = CC / lC * 2 - 1, cC.y = -(DC / oC * 2 - 1), cC.z = bC?.FaC ? 1 : bC?.isNDCHalfZRange ? 0 : -1;
        const hC = aC.g.tQ[1].ZDC(cC.x, cC.y, 1 - 1e-8),
          kC = aC.g.tQ[2],
          QC = aC.g.tQ[3];
        aC.k.TransformCoordinatesToRef(cC, vC, kC), aC.k.TransformCoordinatesToRef(hC, vC, QC), this.origin.mF(kC), QC.subtractToRef(kC, this.direction), this.direction.normalize()
      }
    }

    function hC(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const AC = cC.Zero();
      return kC(CC, DC, lC, oC, AC, aC, PC), AC
    }

    function kC(CC, DC, lC, oC, PC, AC) {
      let KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const vC = CC.eQ();
      if (!AC && !(AC = CC.activeCamera) && !(AC = CC.cameraToUseForPointers)) return CC;
      const bC = AC.viewport,
        cC = vC.getRenderHeight(),
        {
          x: hC,
          y: kC,
          width: QC,
          height: rC
        } = bC.toGlobal(vC.getRenderWidth(), cC),
        yC = 1 / vC.getHardwareScalingLevel();
      return DC = DC * yC - hC, lC = lC * yC - (cC - kC - rC), PC.update(DC, lC, QC, rC, oC || aC.d.IdentityReadOnly, KC ? aC.d.IdentityReadOnly : AC.getViewMatrix(), AC.getProjectionMatrix(), LC), CC
    }

    function QC(CC, DC, lC, oC) {
      const aC = cC.Zero();
      return rC(CC, DC, lC, aC, oC), aC
    }

    function rC(CC, DC, lC, oC, PC) {
      if (!KC.d) return CC;
      const AC = CC.eQ();
      if (!PC && !(PC = CC.activeCamera) && !(PC = CC.cameraToUseForPointers)) throw new Error("Active camera not set");
      const LC = PC.viewport,
        vC = AC.getRenderHeight(),
        {
          x: bC,
          y: cC,
          width: hC,
          height: kC
        } = LC.toGlobal(AC.getRenderWidth(), vC),
        QC = aC.d.Identity(),
        rC = 1 / AC.getHardwareScalingLevel();
      return DC = DC * rC - bC, lC = lC * rC - (vC - cC - kC), oC.update(DC, lC, hC, kC, QC, QC, PC.getProjectionMatrix()), CC
    }

    function yC(CC, DC, lC, oC, aC, PC, AC, KC) {
      return iC(CC, lC, oC, DC(oC, lC.enableDistantPicking), aC, PC, AC, KC)
    }

    function iC(CC, DC, lC, oC, aC, PC, AC, KC) {
      const LC = DC.intersects(oC, aC, AC, PC, lC, KC);
      return LC && LC.hit ? !aC && null != CC && LC.distance >= CC.distance ? null : LC : null
    }

    function XC(CC, DC) {
      return "InstancedLinesMesh" === CC || "LinesMesh" === CC ? DC.intersectionThreshold : 0
    }

    function RC(CC) {
      const DC = CC.getClassName();
      if ("GreasedLineMesh" === DC) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const lC = CC.rawBoundingInfo;
      return {
        rawBoundingInfo: lC,
        intersectionThreshold: lC ? XC(DC, CC) : 0
      }
    }

    function EC(CC, DC, lC, oC, aC) {
      const PC = CC(lC, DC.enableDistantPicking);
      return PC.intersectsSphere(oC.YKC, aC) && PC.intersectsBox(oC.boundingBox, aC) ? PC : null
    }

    function xC(CC, DC, lC, oC, PC, AC) {
      let LC = null;
      const vC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
        cC = CC.cameraToUseForPointers || CC.activeCamera,
        hC = bC.internalPickerForMesh || yC,
        kC = hC === yC;
      for (let KC = 0; KC < CC.meshes.length; KC++) {
        const bC = CC.meshes[KC];
        if (lC) {
          if (!lC(bC, -1)) continue
        } else if (!bC.isEnabled() || !bC.isVisible || !bC.zr) continue;
        const QC = vC && bC.isWorldMatrixCameraDependent(),
          rC = bC.computeWorldMatrix(QC, cC);
        if (bC.hasThinInstances && bC.boC) {
          const CC = hC(LC, DC, bC, rC, !0, !0, AC);
          if (CC) {
            if (PC) return CC;
            const {
              rawBoundingInfo: KC,
              intersectionThreshold: vC
            } = RC(bC), cC = bC._thinInstanceDataStorage.matrixData;
            if (cC) {
              const CC = aC.g.Matrix[0],
                QC = aC.g.Matrix[1],
                yC = Math.min(bC.ADC, cC.length >> 4);
              for (let XC = 0; XC < yC; XC++) {
                if (lC && !lC(bC, XC)) continue;
                aC.d.FromArrayToRef(cC, XC << 4, CC), CC.multiplyToRef(rC, QC);
                const yC = kC && KC ? EC(DC, bC, QC, KC, vC) : null;
                if (kC && KC && !yC) continue;
                const RC = kC && yC ? iC(LC, bC, QC, yC, oC, PC, AC, !0) : hC(LC, DC, bC, QC, oC, PC, AC, !0);
                if (RC && (LC = RC, LC.thinInstanceIndex = XC, oC)) return LC
              }
            }
          }
        } else {
          const CC = hC(LC, DC, bC, rC, oC, PC, AC);
          if (CC && (LC = CC, oC)) return LC
        }
      }
      return LC || new KC.d
    }

    function nC(CC, DC, lC, oC) {
      if (!KC.d) return null;
      const PC = [],
        AC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
        LC = CC.cameraToUseForPointers || CC.activeCamera,
        vC = bC.internalPickerForMesh || yC,
        cC = vC === yC;
      for (let KC = 0; KC < CC.meshes.length; KC++) {
        const bC = CC.meshes[KC];
        if (lC) {
          if (!lC(bC, -1)) continue
        } else if (!bC.isEnabled() || !bC.isVisible || !bC.zr) continue;
        const hC = AC && bC.isWorldMatrixCameraDependent(),
          kC = bC.computeWorldMatrix(hC, LC);
        if (bC.hasThinInstances && bC.boC) {
          if (vC(null, DC, bC, kC, !0, !0, oC)) {
            const {
              rawBoundingInfo: CC,
              intersectionThreshold: AC
            } = RC(bC), KC = bC._thinInstanceDataStorage.matrixData;
            if (KC) {
              const LC = aC.g.Matrix[0],
                hC = aC.g.Matrix[1],
                QC = Math.min(bC.ADC, KC.length >> 4);
              for (let rC = 0; rC < QC; rC++) {
                if (lC && !lC(bC, rC)) continue;
                aC.d.FromArrayToRef(KC, rC << 4, LC), LC.multiplyToRef(kC, hC);
                const QC = cC && CC ? EC(DC, bC, hC, CC, AC) : null;
                if (cC && CC && !QC) continue;
                const yC = cC && QC ? iC(null, bC, hC, QC, !1, !1, oC, !0) : vC(null, DC, bC, hC, !1, !1, oC, !0);
                yC && (yC.thinInstanceIndex = rC, PC.push(yC))
              }
            }
          }
        } else {
          const CC = vC(null, DC, bC, kC, !1, !1, oC);
          CC && PC.push(CC)
        }
      }
      return PC
    }

    function wC(CC, DC, lC, oC, PC, AC) {
      if (!KC.d) return null;
      const LC = xC(CC, (oC => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null), CC._tempPickingRay)), oC, PC, !0);
      return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
    }

    function uC(CC, DC, lC, oC, PC, AC, KC) {
      const LC = xC(CC, ((oC, aC) => (CC._tempPickingRay || (CC._tempPickingRay = cC.Zero()), kC(CC, DC, lC, oC, CC._tempPickingRay, AC || null, !1, aC), CC._tempPickingRay)), oC, PC, !1, KC);
      return LC && (LC.ray = hC(CC, DC, lC, aC.d.Identity(), AC || null)), LC
    }

    function jC(CC, DC, lC, oC, PC) {
      const AC = xC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix, CC._cachedRayForTransform), CC._cachedRayForTransform)), lC, oC, !1, PC);
      return AC && (AC.ray = DC), AC
    }

    function SC(CC, DC, lC, oC, aC, PC) {
      return nC(CC, (oC => hC(CC, DC, lC, oC, aC || null)), oC, PC)
    }

    function BC(CC, DC, lC, oC) {
      return nC(CC, (lC => (CC._pickWithRayInverseMatrix || (CC._pickWithRayInverseMatrix = aC.d.Identity()), lC.invertToRef(CC._pickWithRayInverseMatrix), CC._cachedRayForTransform || (CC._cachedRayForTransform = cC.Zero()), cC.TransformToRef(DC, CC._pickWithRayInverseMatrix, CC._cachedRayForTransform), CC._cachedRayForTransform)), lC, oC)
    }

    function sC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        oC = arguments.length > 3 ? arguments[3] : void 0,
        PC = arguments.length > 4 ? arguments[4] : void 0;
      oC || (oC = CC.getWorldMatrix()), DC.length = lC, PC ? DC.origin.mF(PC) : DC.origin.mF(CC.position);
      const AC = aC.g.tQ[2];
      AC.set(0, 0, CC._scene.useRightHandedSystem ? -1 : 1);
      const KC = aC.g.tQ[3];
      return aC.k.TransformNormalToRef(AC, oC, KC), aC.k.NormalizeToRef(KC, DC.direction), DC
    }

    function ZC(CC, DC) {
      DC && (DC.prototype.getForwardRay = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        return sC(this, new cC(aC.k.Zero(), aC.k.Zero(), CC), CC, DC, lC)
      }, DC.prototype.getForwardRayToRef = function(CC) {
        return sC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), CC && (vC.e._IsPickingAvailable = !0, CC.prototype.createPickingRay = function(CC, DC, lC, oC) {
        return hC(this, CC, DC, lC, oC, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    cC._TmpVector3 = (0, PC.d)(6, aC.k.Zero), cC._RayDistant = cC.Zero(), cC._Smallnum = 1e-8, cC._Rayl = 1e9
  },
  54399: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC.x
    });
    var oC = lC(42644),
      aC = lC(42756),
      PC = lC(54407);
    let AC = !1;
    AC || (AC = !0, (0, PC.d)(oC.e, aC.d), oC.e.prototype.createPickingRayToRef = function(CC, DC, lC, oC, aC) {
      let AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, PC.i)(this, CC, DC, lC, oC, aC, AC, KC)
    }, oC.e.prototype.createPickingRayInCameraSpace = function(CC, DC, lC) {
      return (0, PC.h)(this, CC, DC, lC)
    }, oC.e.prototype.createPickingRayInCameraSpaceToRef = function(CC, DC, lC, oC) {
      return (0, PC.e)(this, CC, DC, lC, oC)
    }, oC.e.prototype.pickWithBoundingInfo = function(CC, DC, lC, oC, aC) {
      return (0, PC.p)(this, CC, DC, lC, oC, aC)
    }, oC.e.prototype.yk = function(CC, DC, lC, oC, aC, AC) {
      let KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, PC.v)(this, CC, DC, lC, oC, aC, AC, KC)
    }, oC.e.prototype.pickWithRay = function(CC, DC, lC, oC) {
      return (0, PC.r)(this, CC, DC, lC, oC)
    }, oC.e.prototype.multiPick = function(CC, DC, lC, oC, aC) {
      return (0, PC.o)(this, CC, DC, lC, oC, aC)
    }, oC.e.prototype.multiPickWithRay = function(CC, DC, lC) {
      return (0, PC.k)(this, CC, DC, lC)
    })
  },
  54410: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(42801),
      KC = lC(54413),
      LC = lC(42763),
      vC = lC(39182);
    let bC = (() => {
        var CC;
        let DC, lC, LC, vC, bC, cC, hC, kC, QC = KC.d,
          rC = [],
          yC = [],
          iC = [],
          XC = [],
          RC = [],
          EC = [],
          xC = [],
          nC = [],
          wC = [],
          uC = [],
          jC = [],
          SC = [],
          BC = [];
        return CC = class extends QC {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(CC) {
            this._shadowFrustumSize = CC, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(CC) {
            this._shadowOrthoScale = CC, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(CC) {
            this._orthoLeft = CC
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(CC) {
            this._orthoRight = CC
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(CC) {
            this._orthoTop = CC
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(CC) {
            this._orthoBottom = CC
          }
          constructor(CC, DC, lC, aC) {
            super(CC, lC, aC), this._shadowFrustumSize = ((0, oC.k)(this, rC), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, oC.k)(this, yC, !0), this.autoCalcShadowZBounds = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, !1)), this._orthoLeft = ((0, oC.k)(this, RC), (0, oC.k)(this, EC, Number.MAX_VALUE)), this._orthoRight = ((0, oC.k)(this, xC), (0, oC.k)(this, nC, Number.MIN_VALUE)), this._orthoTop = ((0, oC.k)(this, wC), (0, oC.k)(this, uC, Number.MIN_VALUE)), this._orthoBottom = ((0, oC.k)(this, jC), (0, oC.k)(this, SC, Number.MAX_VALUE)), (0, oC.k)(this, BC), this.position = DC.scale(-1), this.direction = DC
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return AC.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(CC, DC, lC) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(CC) : this._setDefaultAutoExtendShadowProjectionMatrix(CC, DC, lC)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(CC) {
            const DC = this.YV().activeCamera;
            PC.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : DC ? DC.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : DC ? DC.maxZ : 1e4, CC, this.YV().eQ().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(CC, DC, lC) {
            const oC = this.YV().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const CC = PC.k.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let oC = Number.MAX_VALUE,
                aC = -Number.MAX_VALUE;
              for (let AC = 0; AC < lC.length; AC++) {
                const KC = lC[AC];
                if (!KC) continue;
                const LC = KC.cW().boundingBox;
                for (let lC = 0; lC < LC.vectorsWorld.length; lC++) PC.k.TransformCoordinatesToRef(LC.vectorsWorld[lC], DC, CC), CC.x < this._orthoLeft && (this._orthoLeft = CC.x), CC.y < this._orthoBottom && (this._orthoBottom = CC.y), CC.x > this._orthoRight && (this._orthoRight = CC.x), CC.y > this._orthoTop && (this._orthoTop = CC.y), this.autoCalcShadowZBounds && (CC.z < oC && (oC = CC.z), CC.z > aC && (aC = CC.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = oC, this._shadowMaxZ = aC)
            }
            const aC = this._orthoRight - this._orthoLeft,
              AC = this._orthoTop - this._orthoBottom,
              KC = void 0 !== this.shadowMinZ ? this.shadowMinZ : oC?.minZ || 0,
              LC = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : oC?.maxZ || 1e4,
              vC = this.YV().eQ().FaC;
            PC.d.OrthoOffCenterLHToRef(this._orthoLeft - aC * this.shadowOrthoScale, this._orthoRight + aC * this.shadowOrthoScale, this._orthoBottom - AC * this.shadowOrthoScale, this._orthoTop + AC * this.shadowOrthoScale, vC ? LC : KC, vC ? KC : LC, CC, this.YV().eQ().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(CC, DC) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, DC), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, DC), this)
          }
          transferToNodeMaterialEffect(CC, DC) {
            return this.computeTransformedInformation() ? (CC.setFloat3(DC, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (CC.setFloat3(DC, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(CC) {
            const DC = this._scene.eQ();
            return !DC.FaC && DC.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(CC) {
            const DC = this._scene.eQ();
            return DC.FaC && DC.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(CC, DC) {
            CC["DIRLIGHT" + DC] = !0
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(QC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)("orthoLeft")], cC = [(0, aC.J)("orthoRight")], hC = [(0, aC.J)("orthoTop")], kC = [(0, aC.J)("orthoBottom")], (0, oC.g)(CC, null, DC, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: CC => "shadowFrustumSize" in CC,
              get: CC => CC.shadowFrustumSize
            },
            metadata: PC
          }, null, rC), (0, oC.g)(CC, null, lC, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "shadowOrthoScale" in CC,
              get: CC => CC.shadowOrthoScale
            },
            metadata: PC
          }, null, rC), (0, oC.g)(null, null, LC, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: CC => "autoUpdateExtends" in CC,
              get: CC => CC.autoUpdateExtends,
              set: (CC, DC) => {
                CC.autoUpdateExtends = DC
              }
            },
            metadata: PC
          }, yC, iC), (0, oC.g)(null, null, vC, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: CC => "autoCalcShadowZBounds" in CC,
              get: CC => CC.autoCalcShadowZBounds,
              set: (CC, DC) => {
                CC.autoCalcShadowZBounds = DC
              }
            },
            metadata: PC
          }, XC, RC), (0, oC.g)(null, null, bC, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: CC => "_orthoLeft" in CC,
              get: CC => CC._orthoLeft,
              set: (CC, DC) => {
                CC._orthoLeft = DC
              }
            },
            metadata: PC
          }, EC, xC), (0, oC.g)(null, null, cC, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: CC => "_orthoRight" in CC,
              get: CC => CC._orthoRight,
              set: (CC, DC) => {
                CC._orthoRight = DC
              }
            },
            metadata: PC
          }, nC, wC), (0, oC.g)(null, null, hC, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: CC => "_orthoTop" in CC,
              get: CC => CC._orthoTop,
              set: (CC, DC) => {
                CC._orthoTop = DC
              }
            },
            metadata: PC
          }, uC, jC), (0, oC.g)(null, null, kC, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: CC => "_orthoBottom" in CC,
              get: CC => CC._orthoBottom,
              set: (CC, DC) => {
                CC._orthoBottom = DC
              }
            },
            metadata: PC
          }, SC, BC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      cC = !1;
    cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_1", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.DirectionalLight", bC))
  },
  40844: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => PC,
      j: () => AC,
      n: () => KC
    });
    var oC = lC(39268);
    class aC {
      constructor(CC, DC, lC) {
        this.gradient = CC, this.color1 = DC, this.color2 = lC
      }
      getColorToRef(CC) {
        this.color2 ? oC.f.LerpToRef(this.color1, this.color2, Math.random(), CC) : CC.mF(this.color1)
      }
    }
    class PC {
      constructor(CC, DC) {
        this.gradient = CC, this.color = DC
      }
    }
    class AC {
      constructor(CC, DC, lC) {
        this.gradient = CC, this.factor1 = DC, this.factor2 = lC
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class KC {
      static GetCurrentGradient(CC, DC, lC) {
        if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
        for (let aC = 0; aC < DC.length - 1; aC++) {
          const oC = DC[aC],
            PC = DC[aC + 1];
          if (CC >= oC.gradient && CC <= PC.gradient) {
            return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
          }
        }
        const oC = DC.length - 1;
        lC(DC[oC], DC[oC], 1)
      }
    }
  },
  40851: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(40806);
    class AC {
      constructor() {
        this.direction1 = new oC.k(0, 1, 0), this.direction2 = new oC.k(0, 1, 0), this.minEmitBox = new oC.k(-.5, -.5, -.5), this.maxEmitBox = new oC.k(.5, .5, .5)
      }
      startDirectionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
          KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
          LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
        if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
        oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      startPositionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          KC = (0, aC.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          LC = (0, aC.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
        oC.k.TransformCoordinatesFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      clone() {
        const CC = new AC;
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2), CC.setVector3("minEmitBox", this.minEmitBox), CC.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(CC) {
        CC.addUniform("direction1", 3), CC.addUniform("direction2", 3), CC.addUniform("minEmitBox", 3), CC.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC.minEmitBox = this.minEmitBox.OaC(), CC.maxEmitBox = this.maxEmitBox.OaC(), CC
      }
      parse(CC) {
        oC.k.FromArrayToRef(CC.direction1, 0, this.direction1), oC.k.FromArrayToRef(CC.direction2, 0, this.direction2), oC.k.FromArrayToRef(CC.minEmitBox, 0, this.minEmitBox), oC.k.FromArrayToRef(CC.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40797: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => AC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(40806);
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = CC, this.height = DC, this.radiusRange = lC, this.directionRandomizer = aC, this._tempVector = oC.k.Zero()
      }
      startDirectionFunction(CC, DC, lC, PC, AC) {
        lC.position.subtractToRef(CC.getTranslation(), this._tempVector), this._tempVector.normalize(), oC.k.TransformNormalToRef(this._tempVector, AC, this._tempVector);
        const KC = (0, aC.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let LC = Math.atan2(this._tempVector.x, this._tempVector.z);
        LC += (0, aC.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KC, this._tempVector.x = Math.sin(LC), this._tempVector.z = Math.cos(LC), this._tempVector.normalize(), PC ? DC.mF(this._tempVector) : oC.k.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, CC, DC)
      }
      startPositionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(-this.height / 2, this.height / 2),
          KC = (0, aC.RandomRange)(0, 2 * Math.PI),
          LC = (0, aC.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          vC = Math.sqrt(LC) * this.radius,
          bC = vC * Math.cos(KC),
          cC = vC * Math.sin(KC);
        PC ? DC.ZDC(bC, AC, cC) : oC.k.TransformCoordinatesFromFloatsToRef(bC, AC, cC, CC, DC)
      }
      clone() {
        const CC = new AC(this.radius, this.directionRandomizer);
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("height", this.height), CC.setFloat("radiusRange", this.radiusRange), CC.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("height", 1), CC.addUniform("radiusRange", 1), CC.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.radius = this.radius, CC.height = this.height, CC.radiusRange = this.radiusRange, CC.directionRandomizer = this.directionRandomizer, CC
      }
      parse(CC) {
        this.radius = CC.radius, this.height = CC.height, this.radiusRange = CC.radiusRange, this.directionRandomizer = CC.directionRandomizer
      }
    }
    class KC extends AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oC.k(0, 1, 0),
          PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new oC.k(0, 1, 0);
        super(CC, DC, lC), this.direction1 = aC, this.direction2 = PC
      }
      startDirectionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
          KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
          LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
        PC ? DC.ZDC(AC, KC, LC) : oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      clone() {
        const CC = new KC(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("height", this.height), CC.setFloat("radiusRange", this.radiusRange), CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("height", 1), CC.addUniform("radiusRange", 1), CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const CC = super.serialize();
        return CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC
      }
      parse(CC) {
        super.parse(CC), oC.k.FromArrayToRef(CC.direction1, 0, this.direction1), oC.k.FromArrayToRef(CC.direction2, 0, this.direction2)
      }
    }
  },
  54426: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => mD
    });
    var oC = lC(40844),
      aC = lC(39174),
      PC = lC(39144),
      AC = lC(42704),
      KC = lC(54429),
      LC = lC(39165),
      vC = lC(42828),
      bC = lC(39268),
      cC = lC(40851),
      hC = lC(40806),
      kC = lC(39177);
    class QC {
      constructor() {
        this.direction1 = new PC.k(0, 1, 0), this.direction2 = new PC.k(0, 1, 0)
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
          AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
          KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
        oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        oC ? DC.ZDC(0, 0, 0) : PC.k.TransformCoordinatesFromFloatsToRef(0, 0, 0, CC, DC)
      }
      clone() {
        const CC = new QC;
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC
      }
      parse(CC) {
        PC.k.FromArrayToRef(CC.direction1, 0, this.direction1), PC.k.FromArrayToRef(CC.direction2, 0, this.direction2)
      }
    }
    class rC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = CC, this.radiusRange = DC, this.directionRandomizer = lC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = lC.position.subtract(CC.getTranslation()).normalize(),
          AC = (0, kC.RandomRange)(0, this.directionRandomizer),
          KC = (0, kC.RandomRange)(0, this.directionRandomizer),
          LC = (0, kC.RandomRange)(0, this.directionRandomizer);
        aC.x += AC, aC.y += KC, aC.z += LC, aC.normalize(), oC ? DC.mF(aC) : PC.k.TransformNormalFromFloatsToRef(aC.x, aC.y, aC.z, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        const aC = this.radius - (0, kC.RandomRange)(0, this.radius * this.radiusRange),
          AC = (0, kC.RandomRange)(0, 1),
          KC = (0, kC.RandomRange)(0, 2 * Math.PI),
          LC = Math.acos(2 * AC - 1),
          vC = aC * Math.cos(KC) * Math.sin(LC),
          bC = aC * Math.cos(LC),
          cC = aC * Math.sin(KC) * Math.sin(LC);
        oC ? DC.ZDC(vC, Math.abs(bC), cC) : PC.k.TransformCoordinatesFromFloatsToRef(vC, Math.abs(bC), cC, CC, DC)
      }
      clone() {
        const CC = new rC(this.radius, this.directionRandomizer);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("radiusRange", this.radiusRange), CC.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("radiusRange", 1), CC.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.radius = this.radius, CC.radiusRange = this.radiusRange, CC.directionRandomizer = this.directionRandomizer, CC
      }
      parse(CC) {
        this.radius = CC.radius, this.radiusRange = CC.radiusRange, this.directionRandomizer = CC.directionRandomizer
      }
    }
    class yC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = CC, this.radiusRange = DC, this.directionRandomizer = lC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = lC.position.subtract(CC.getTranslation()).normalize(),
          AC = (0, kC.RandomRange)(0, this.directionRandomizer),
          KC = (0, kC.RandomRange)(0, this.directionRandomizer),
          LC = (0, kC.RandomRange)(0, this.directionRandomizer);
        aC.x += AC, aC.y += KC, aC.z += LC, aC.normalize(), oC ? DC.mF(aC) : PC.k.TransformNormalFromFloatsToRef(aC.x, aC.y, aC.z, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        const aC = this.radius - (0, kC.RandomRange)(0, this.radius * this.radiusRange),
          AC = (0, kC.RandomRange)(0, 1),
          KC = (0, kC.RandomRange)(0, 2 * Math.PI),
          LC = Math.acos(2 * AC - 1),
          vC = aC * Math.cos(KC) * Math.sin(LC),
          bC = aC * Math.cos(LC),
          cC = aC * Math.sin(KC) * Math.sin(LC);
        oC ? DC.ZDC(vC, bC, cC) : PC.k.TransformCoordinatesFromFloatsToRef(vC, bC, cC, CC, DC)
      }
      clone() {
        const CC = new yC(this.radius, this.directionRandomizer);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("radiusRange", this.radiusRange), CC.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("radiusRange", 1), CC.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.radius = this.radius, CC.radiusRange = this.radiusRange, CC.directionRandomizer = this.directionRandomizer, CC
      }
      parse(CC) {
        this.radius = CC.radius, this.radiusRange = CC.radiusRange, this.directionRandomizer = CC.directionRandomizer
      }
    }
    class iC extends yC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0),
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0);
        super(CC), this.direction1 = DC, this.direction2 = lC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
          AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
          KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
        oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
      }
      clone() {
        const CC = new iC(this.radius, this.direction1, this.direction2);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("radiusRange", this.radiusRange), CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("radiusRange", 1), CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const CC = super.serialize();
        return CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC
      }
      parse(CC) {
        super.parse(CC), PC.k.FromArrayToRef(CC.direction1, 0, this.direction1), PC.k.FromArrayToRef(CC.direction2, 0, this.direction2)
      }
    }
    var XC = lC(40797);
    class RC {
      get radius() {
        return this._radius
      }
      set radius(CC) {
        this._radius = CC, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(CC) {
        this._angle = CC, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = lC, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = DC, this.radius = CC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = lC.position.subtract(CC.getTranslation()).normalize(),
          AC = (0, kC.RandomRange)(0, this.directionRandomizer),
          KC = (0, kC.RandomRange)(0, this.directionRandomizer),
          LC = (0, kC.RandomRange)(0, this.directionRandomizer);
        aC.x += AC, aC.y += KC, aC.z += LC, aC.normalize(), oC ? DC.mF(aC) : PC.k.TransformNormalFromFloatsToRef(aC.x, aC.y, aC.z, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        const aC = (0, kC.RandomRange)(0, 2 * Math.PI);
        let AC;
        this.emitFromSpawnPointOnly ? AC = 1e-4 : (AC = (0, kC.RandomRange)(0, this.heightRange), AC = 1 - AC * AC);
        let KC = this._radius - (0, kC.RandomRange)(0, this._radius * this.radiusRange);
        KC *= AC;
        const LC = KC * Math.sin(aC),
          vC = KC * Math.cos(aC),
          bC = AC * this._height;
        if (oC) return DC.x = LC, DC.y = bC, void(DC.z = vC);
        PC.k.TransformCoordinatesFromFloatsToRef(LC, bC, vC, CC, DC)
      }
      clone() {
        const CC = new RC(this._radius, this._angle, this.directionRandomizer);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat2("radius", this._radius, this.radiusRange), CC.setFloat("coneAngle", this._angle), CC.setFloat2("height", this._height, this.heightRange), CC.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 2), CC.addUniform("coneAngle", 1), CC.addUniform("height", 2), CC.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let CC = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (CC += "\n#define CONEEMITTERSPAWNPOINT"), CC
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.radius = this._radius, CC.angle = this._angle, CC.directionRandomizer = this.directionRandomizer, CC.radiusRange = this.radiusRange, CC.heightRange = this.heightRange, CC.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, CC
      }
      parse(CC) {
        this.radius = CC.radius, this.angle = CC.angle, this.directionRandomizer = CC.directionRandomizer, this.radiusRange = void 0 !== CC.radiusRange ? CC.radiusRange : 1, this.heightRange = void 0 !== CC.heightRange ? CC.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== CC.emitFromSpawnPointOnly && CC.emitFromSpawnPointOnly
      }
    }
    class EC extends RC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0),
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0);
        super(CC, DC), this.direction1 = lC, this.direction2 = oC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
          AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
          KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
        oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
      }
      clone() {
        const CC = new EC(this.radius, this.angle, this.direction1, this.direction2);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        super.applyToShader(CC), CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        super.buildUniformLayout(CC), CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const CC = super.serialize();
        return CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC
      }
      parse(CC) {
        super.parse(CC), PC.k.FromArrayToRef(CC.direction1, 0, this.direction1), PC.k.FromArrayToRef(CC.direction2, 0, this.direction2)
      }
    }
    class xC {
      get mesh() {
        return this._mesh
      }
      set mesh(CC) {
        this._mesh !== CC && (this._mesh = CC, CC ? (this._indices = CC.VaC(), this._positions = CC.getVerticesData(AC.l.PositionKind), this._normals = CC.getVerticesData(AC.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = PC.k.Zero(), this._mesh = null, this.direction1 = new PC.k(0, 1, 0), this.direction2 = new PC.k(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = CC
      }
      startDirectionFunction(CC, DC, lC, oC) {
        if (this.useMeshNormalsForDirection && this._normals) return void PC.k.TransformNormalToRef(this._storedNormal, CC, DC);
        const aC = (0, kC.RandomRange)(this.direction1.x, this.direction2.x),
          AC = (0, kC.RandomRange)(this.direction1.y, this.direction2.y),
          KC = (0, kC.RandomRange)(this.direction1.z, this.direction2.z);
        oC ? DC.ZDC(aC, AC, KC) : PC.k.TransformNormalFromFloatsToRef(aC, AC, KC, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        if (!this._indices || !this._positions) return;
        const aC = 3 * (Math.random() * (this._indices.length / 3) | 0),
          AC = Math.random(),
          KC = Math.random() * (1 - AC),
          LC = 1 - AC - KC,
          vC = this._indices[aC],
          bC = this._indices[aC + 1],
          cC = this._indices[aC + 2],
          hC = PC.g.tQ[0],
          kC = PC.g.tQ[1],
          QC = PC.g.tQ[2],
          rC = PC.g.tQ[3];
        PC.k.FromArrayToRef(this._positions, 3 * vC, hC), PC.k.FromArrayToRef(this._positions, 3 * bC, kC), PC.k.FromArrayToRef(this._positions, 3 * cC, QC), rC.x = AC * hC.x + KC * kC.x + LC * QC.x, rC.y = AC * hC.y + KC * kC.y + LC * QC.y, rC.z = AC * hC.z + KC * kC.z + LC * QC.z, oC ? DC.ZDC(rC.x, rC.y, rC.z) : PC.k.TransformCoordinatesFromFloatsToRef(rC.x, rC.y, rC.z, CC, DC), this.useMeshNormalsForDirection && this._normals && (PC.k.FromArrayToRef(this._normals, 3 * vC, hC), PC.k.FromArrayToRef(this._normals, 3 * bC, kC), PC.k.FromArrayToRef(this._normals, 3 * cC, QC), this._storedNormal.x = AC * hC.x + KC * kC.x + LC * QC.x, this._storedNormal.y = AC * hC.y + KC * kC.y + LC * QC.y, this._storedNormal.z = AC * hC.z + KC * kC.z + LC * QC.z)
      }
      clone() {
        const CC = new xC(this.mesh);
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC.meshId = this.mesh?.id, CC.useMeshNormalsForDirection = this.useMeshNormalsForDirection, CC
      }
      parse(CC, DC) {
        PC.k.FromArrayToRef(CC.direction1, 0, this.direction1), PC.k.FromArrayToRef(CC.direction2, 0, this.direction2), CC.meshId && DC && (this.mesh = DC.getLastMeshById(CC.meshId)), this.useMeshNormalsForDirection = CC.useMeshNormalsForDirection
      }
    }
    class nC {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(CC) {
        this._targetStopDuration !== CC && (this._targetStopDuration = CC)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(CC) {
        this._noiseTexture !== CC && (this._noiseTexture = CC, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(CC) {
        this._attractors.push(CC)
      }
      removeAttractor(CC) {
        const DC = this._attractors.indexOf(CC); - 1 !== DC && this._attractors.splice(DC, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(CC) {
        this._animationSheetEnabled !== CC && (this._animationSheetEnabled = CC)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(CC) {
        this._isAnimationSheetEnabled != CC && (this._isAnimationSheetEnabled = CC, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(CC) {
        this._useLogarithmicDepth = CC && this.YV().eQ().getCaps().fragmentDepthSupported
      }
      YV() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(CC) {
        switch (CC) {
          case nC.BLENDMODE_MULTIPLYADD:
            return;
          case nC.BLENDMODE_ADD:
            CC = 1;
            break;
          case nC.BLENDMODE_ONEONE:
            CC = 6;
            break;
          case nC.BLENDMODE_STANDARD:
            CC = 2;
            break;
          case nC.BLENDMODE_MULTIPLY:
            CC = 4;
            break;
          case nC.BLENDMODE_SUBTRACT:
            CC = 3
        }
        this._engine.setAlphaMode(CC)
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
      addEmitRateGradient(CC, DC, lC) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, CC, DC, lC), this
      }
      removeEmitRateGradient(CC) {
        return this._removeFactorGradient(this._emitRateGradients, CC), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : PC.k.Zero()
      }
      set direction1(CC) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = CC)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : PC.k.Zero()
      }
      set direction2(CC) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = CC)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : PC.k.Zero()
      }
      set minEmitBox(CC) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = CC)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : PC.k.Zero()
      }
      set maxEmitBox(CC) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = CC)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(CC) {
        this._billboardMode !== CC && (this._billboardMode = CC, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(CC) {
        this._isBillboardBased !== CC && (this._isBillboardBased = CC, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(CC) {
        this._attachImageProcessingConfiguration(CC)
      }
      _attachImageProcessingConfiguration(CC) {
        CC !== this._imageProcessingConfiguration && (!CC && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = CC)
      }
      _reset() {}
      _addFactorGradient(CC, DC, lC, aC) {
        const PC = new oC.j(DC, lC, aC);
        CC.push(PC), CC.sort(((CC, DC) => CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0))
      }
      _removeFactorGradient(CC, DC) {
        if (!CC) return;
        let lC = 0;
        for (const oC of CC) {
          if (oC.gradient === DC) {
            CC.splice(lC, 1);
            break
          }
          lC++
        }
      }
      _removeGradientAndTexture(CC, DC, lC) {
        if (!DC) return this;
        let oC = 0;
        for (const aC of DC) {
          if (aC.gradient === CC) {
            DC.splice(oC, 1);
            break
          }
          oC++
        }
        return lC && lC.dispose(), this
      }
      constructor(CC) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = PC.k.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new PC.k(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = nC.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new PC.i(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new PC.k(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = PC.k.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new bC.f(1, 1, 1, 1), this.color2 = new bC.f(1, 1, 1, 1), this.colorDead = new bC.f(0, 0, 0, 1), this.textureMask = new bC.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new vC.b, this.id = CC, this.name = CC
      }
      createPointEmitter(CC, DC) {
        const lC = function(CC, DC) {
          const lC = new QC;
          return lC.direction1 = CC, lC.direction2 = DC, lC
        }(CC, DC);
        return this.particleEmitterType = lC, lC
      }
      createHemisphericEmitter() {
        const CC = function() {
          return new rC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = CC, CC
      }
      createSphereEmitter() {
        const CC = function() {
          return new yC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = CC, CC
      }
      createDirectedSphereEmitter() {
        const CC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0),
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0);
          return new iC(CC, DC, lC)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new PC.k(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0));
        return this.particleEmitterType = CC, CC
      }
      createCylinderEmitter() {
        const CC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new XC.e(CC, DC, lC, oC)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = CC, CC
      }
      createDirectedCylinderEmitter() {
        const CC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0),
            aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new PC.k(0, 1, 0);
          return new XC.d(CC, DC, lC, oC, aC)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new PC.k(0, 1, 0));
        return this.particleEmitterType = CC, CC
      }
      createConeEmitter() {
        const CC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new RC(CC, DC)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = CC, CC
      }
      createDirectedConeEmitter() {
        const CC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0),
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0);
          return new EC(CC, DC, lC, oC)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new PC.k(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PC.k(0, 1, 0));
        return this.particleEmitterType = CC, CC
      }
      createBoxEmitter(CC, DC, lC, oC) {
        const aC = new cC.b;
        return this.particleEmitterType = aC, this.direction1 = CC, this.direction2 = DC, this.minEmitBox = lC, this.maxEmitBox = oC, aC
      }
      createMeshEmitter() {
        const CC = function() {
          return new xC(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = CC, CC
      }
    }
    nC.BLENDMODE_ONEONE = 0, nC.BLENDMODE_STANDARD = 1, nC.BLENDMODE_ADD = 2, nC.BLENDMODE_MULTIPLY = 3, nC.BLENDMODE_MULTIPLYADD = 4, nC.BLENDMODE_SUBTRACT = -1;
    class wC {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new bC.f(0, 0, 0, 0), this.currentColor2 = new bC.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = PC.k.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class uC {
      constructor(CC) {
        this.particleSystem = CC, this.position = PC.k.Zero(), this.direction = PC.k.Zero(), this.color = new bC.f(0, 0, 0, 0), this.colorStep = new bC.f(0, 0, 0, 0), this.initialColor = new bC.f(0, 0, 0, 0), this.colorDead = new bC.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new PC.i(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new wC, this.id = uC._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let CC = this.age,
          DC = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === DC ? (DC = 1, CC = this._properties.randomCellOffset) : CC += this._properties.randomCellOffset);
        const lC = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let oC;
        oC = this._properties.initialSpriteCellLoop ? (0, kC.Clamp)(CC * DC % this.lifeTime / this.lifeTime) : (0, kC.Clamp)(CC * DC / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + oC * lC | 0
      }
      _inheritParticleInfoToSubEmitter(CC) {
        if (CC.particleSystem.emitter.position) {
          const DC = CC.particleSystem.emitter;
          if (DC.position.mF(this.position), CC.inheritDirection) {
            const CC = PC.g.tQ[0];
            this.direction.normalizeToRef(CC), DC.setDirection(CC, 0, Math.PI / 2)
          }
        } else {
          CC.particleSystem.emitter.mF(this.position)
        }
        this.direction.scaleToRef(CC.inheritedVelocityAmount / 2, PC.g.tQ[0]), CC.particleSystem._inheritedVelocityOffset.mF(PC.g.tQ[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const CC of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(CC)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = uC._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(CC) {
        CC.position.mF(this.position), this._properties.initialDirection ? CC._properties.initialDirection ? CC._properties.initialDirection.mF(this._properties.initialDirection) : CC._properties.initialDirection = this._properties.initialDirection.clone() : CC._properties.initialDirection = null, CC.direction.mF(this.direction), this._properties.localPosition && (CC._properties.localPosition ? CC._properties.localPosition.mF(this._properties.localPosition) : CC._properties.localPosition = this._properties.localPosition.clone()), CC.color.mF(this.color), CC.colorStep.mF(this.colorStep), CC.initialColor.mF(this.initialColor), CC.colorDead.mF(this.colorDead), CC.lifeTime = this.lifeTime, CC.age = this.age, CC._properties.randomCellOffset = this._properties.randomCellOffset, CC.size = this.size, CC.scale.mF(this.scale), CC.angle = this.angle, CC.angularSpeed = this.angularSpeed, CC.particleSystem = this.particleSystem, CC.cellIndex = this.cellIndex, CC.id = this.id, CC._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (CC._properties.currentColorGradient = this._properties.currentColorGradient, CC._properties.currentColor1.mF(this._properties.currentColor1), CC._properties.currentColor2.mF(this._properties.currentColor2)), this._properties.currentSizeGradient && (CC._properties.currentSizeGradient = this._properties.currentSizeGradient, CC._properties.currentSize1 = this._properties.currentSize1, CC._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (CC._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, CC._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, CC._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (CC._properties.currentVelocityGradient = this._properties.currentVelocityGradient, CC._properties.currentVelocity1 = this._properties.currentVelocity1, CC._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (CC._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, CC._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, CC._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (CC._properties.currentDragGradient = this._properties.currentDragGradient, CC._properties.currentDrag1 = this._properties.currentDrag1, CC._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (CC._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, CC._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, CC._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (CC.remapData && this.remapData ? CC.remapData.mF(this.remapData) : CC.remapData = new PC.l(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (CC._properties.randomNoiseCoordinates1 && CC._properties.randomNoiseCoordinates2 ? (CC._properties.randomNoiseCoordinates1.mF(this._properties.randomNoiseCoordinates1), CC._properties.randomNoiseCoordinates2.mF(this._properties.randomNoiseCoordinates2)) : (CC._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), CC._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), CC.metadata = this.metadata
      }
    }
    uC._Count = 0;
    var jC = lC(43433);
    class SC {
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
      constructor(CC, DC, lC, oC) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = DC, this.Sc = CC, this._scene = lC, this._host = oC, this._activeTargets = [], DC._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            EP: this._getCorrectLoopMode()
          }, this._animation.dataType === jC.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = PC.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const CC = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, CC)
        }
        if (this.Sc instanceof Array) {
          let CC = 0;
          for (const DC of this.Sc) this._preparePath(DC, CC), this._getOriginalValues(CC), CC++;
          this._targetIsArray = !0
        } else this._preparePath(this.Sc), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const aC = DC.getEvents();
        if (aC && aC.length > 0)
          for (const PC of aC) this._events.push(PC._clone());
        this._enableBlending = CC && CC.animationPropertiesOverride ? CC.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this._animation.targetPropertyPath;
        if (lC.length > 1) {
          let oC = CC;
          for (let CC = 0; CC < lC.length - 1; CC++) {
            const DC = lC[CC];
            if (oC = oC[DC], void 0 === oC) throw new Error(`Invalid property (${DC}) in property path (${lC.join(".")})`)
          }
          this._targetPath = lC[lC.length - 1], this._activeTargets[DC] = oC
        } else this._targetPath = lC[0], this._activeTargets[DC] = CC;
        if (void 0 === this._activeTargets[DC][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${lC.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Sc instanceof Array) {
            let CC = 0;
            for (const DC of this.Sc) void 0 !== this._originalValue[CC] && this._setValue(DC, this._activeTargets[CC], this._originalValue[CC], -1, CC), CC++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Sc, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let CC = 0; CC < this._events.length; CC++) this._events[CC].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const CC = this._animation.runtimeAnimations.indexOf(this);
        CC > -1 && this._animation.runtimeAnimations.splice(CC, 1)
      }
      setValue(CC, DC) {
        if (this._targetIsArray)
          for (let lC = 0; lC < this.Sc.length; lC++) {
            const oC = this.Sc[lC];
            this._setValue(oC, this._activeTargets[lC], CC, DC, lC)
          } else this._setValue(this.Sc, this._directTarget, CC, DC, 0)
      }
      _getOriginalValues() {
        let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const lC = this._activeTargets[DC];
        if (jC.c.InheritOriginalValueFromActiveAnimations) {
          const CC = this._scene._activeAnimatables;
          for (let oC = 0; oC < CC.length; oC++) {
            const aC = CC[oC]._runtimeAnimations;
            for (let CC = 0; CC < aC.length; CC++) {
              const oC = aC[CC];
              if (oC !== this && oC._targetPath === this._targetPath)
                for (let CC = 0; CC < oC._activeTargets.length; CC++)
                  if (oC._activeTargets[CC] === lC && void 0 !== oC._originalValue[CC]) return void(oC._originalValue[CC] && oC._originalValue[CC].clone ? this._originalValue[DC] = oC._originalValue[CC].clone() : this._originalValue[DC] = oC._originalValue[CC])
            }
          }
        }
        CC = lC.getLocalMatrix && "_matrix" === this._targetPath ? lC.getLocalMatrix() : lC[this._targetPath], CC && CC.clone ? this._originalValue[DC] = CC.clone() : this._originalValue[DC] = CC
      }
      _registerTargetForLateAnimationBinding(CC, DC) {
        const lC = CC.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(lC), lC._lateAnimationHolders || (lC._lateAnimationHolders = {}), lC._lateAnimationHolders[CC.targetPath] || (lC._lateAnimationHolders[CC.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: DC
        }), CC.isAdditive ? (lC._lateAnimationHolders[CC.targetPath].additiveAnimations.push(CC), lC._lateAnimationHolders[CC.targetPath].totalAdditiveWeight += CC.weight) : (lC._lateAnimationHolders[CC.targetPath].animations.push(CC), lC._lateAnimationHolders[CC.targetPath].totalWeight += CC.weight)
      }
      _setValue(CC, DC, lC, oC, aC) {
        const AC = this._scene._animationWrites,
          KC = this._scene._animationWriteCount++;
        let LC = AC[KC];
        if (LC || (LC = AC[KC] = {
            runtimeAnimation: this,
            target: CC,
            weight: oC,
            additive: !1,
            blendingFactor: 1,
            Uy: !1
          }), LC.runtimeAnimation = this, LC.target = CC, LC.weight = oC, LC.additive = this.isAdditive, LC.Uy = !1, this._currentActiveTarget = DC, this._weight = oC, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const CC = DC[this._targetPath];
            CC.clone ? this._originalBlendValue = CC.clone() : this._originalBlendValue = CC
          }
          this._originalBlendValue.m ? jC.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? PC.d.DecomposeLerpToRef(this._originalBlendValue, lC, this._blendingFactor, this._currentValue) : this._currentValue = PC.d.DecomposeLerp(this._originalBlendValue, lC, this._blendingFactor) : this._currentValue ? PC.d.LerpToRef(this._originalBlendValue, lC, this._blendingFactor, this._currentValue) : this._currentValue = PC.d.Lerp(this._originalBlendValue, lC, this._blendingFactor) : this._currentValue = jC.c._UniversalLerp(this._originalBlendValue, lC, this._blendingFactor);
          const oC = CC && CC.animationPropertiesOverride ? CC.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          LC.blendingFactor = this._blendingFactor, this._blendingFactor += oC
        } else LC.blendingFactor = 1, this._currentValue ? this._currentValue.mF ? this._currentValue.mF(lC) : this._currentValue = lC : this._currentValue = lC?.clone ? lC.clone() : lC; - 1 !== oC ? this._registerTargetForLateAnimationBinding(this, this._originalValue[aC]) : this._animationState.EP === jC.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[aC], DC[this._targetPath]) : DC[this._targetPath] = this._originalValue[aC] + this._currentValue : DC[this._targetPath] = this._currentValue, CC.RoC && CC.RoC(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Sc && this.Sc.animationPropertiesOverride) {
          return "MorphTarget" === this.Sc.getClassName?.() && null == this.Sc._animationPropertiesOverride ? this._animation.EP : this.Sc.animationPropertiesOverride.EP
        }
        return this._animation.EP
      }
      goToFrame(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const lC = this._animation.getKeys();
        CC < lC[0].frame ? CC = lC[0].frame : CC > lC[lC.length - 1].frame && (CC = lC[lC.length - 1].frame);
        const oC = this._events;
        if (oC.length)
          for (let PC = 0; PC < oC.length; PC++) oC[PC].onlyOnce || (oC[PC].isDone = oC[PC].frame < CC);
        this._currentFrame = CC;
        const aC = this._animation._interpolate(CC, this._animationState);
        this.setValue(aC, DC)
      }
      _prepareForSpeedRatioChange(CC) {
        const DC = this._previousElapsedTime * (this._animation.framePerSecond * CC) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - DC
      }
      animate(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const AC = this._animation,
          KC = AC.targetPropertyPath;
        if (!KC || KC.length < 1) return this._stopped = !0, !1;
        let LC, vC = !0;
        const bC = this._events;
        let cC;
        if (this._coreRuntimeAnimation) cC = lC - DC, LC = this._coreRuntimeAnimation.currentFrame, this._currentFrame = LC, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let PC;
          (DC < this._minFrame || DC > this._maxFrame) && (DC = this._minFrame), (lC < this._minFrame || lC > this._maxFrame) && (lC = this._maxFrame), cC = lC - DC;
          let KC = CC * (AC.framePerSecond * aC) / 1e3 + this._absoluteFrameOffset,
            hC = 0,
            kC = !1;
          const QC = oC && this._animationState.EP === jC.c.ANIMATIONLOOPMODE_YOYO;
          if (QC) {
            const CC = (KC - DC) / cC,
              lC = Math.sin(CC * Math.PI);
            KC = Math.abs(lC) * cC + DC;
            const oC = lC >= 0 ? 1 : -1;
            this._yoyoDirection !== oC && (kC = !0), this._yoyoDirection = oC
          }
          if (this._previousElapsedTime = CC, this._previousAbsoluteFrame = KC, !oC && lC >= DC && (KC >= cC && aC > 0 || KC <= 0 && aC < 0)) vC = !1, hC = AC.evaluate(lC);
          else if (!oC && DC >= lC && (KC <= cC && aC < 0 || KC >= 0 && aC > 0)) vC = !1, hC = AC.evaluate(DC);
          else if (this._animationState.EP !== jC.c.ANIMATIONLOOPMODE_CYCLE) {
            const CC = lC.toString() + DC.toString();
            if (!this._offsetsCache[CC]) {
              this._animationState.repeatCount = 0, this._animationState.EP = jC.c.ANIMATIONLOOPMODE_CYCLE;
              const oC = AC._interpolate(DC, this._animationState),
                aC = AC._interpolate(lC, this._animationState);
              switch (this._animationState.EP = this._getCorrectLoopMode(), AC.dataType) {
                case jC.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[CC] = aC - oC;
                  break;
                case jC.c.ANIMATIONTYPE_QUATERNION:
                case jC.c.ANIMATIONTYPE_VECTOR3:
                case jC.c.ANIMATIONTYPE_VECTOR2:
                case jC.c.ANIMATIONTYPE_SIZE:
                case jC.c.ANIMATIONTYPE_COLOR3:
                case jC.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[CC] = aC.subtract(oC)
              }
              this._highLimitsCache[CC] = aC
            }
            hC = this._highLimitsCache[CC], PC = this._offsetsCache[CC]
          }
          if (void 0 === PC) switch (AC.dataType) {
            case jC.c.ANIMATIONTYPE_FLOAT:
              PC = 0;
              break;
            case jC.c.ANIMATIONTYPE_QUATERNION:
              PC = jC.m;
              break;
            case jC.c.ANIMATIONTYPE_VECTOR3:
              PC = jC.s;
              break;
            case jC.c.ANIMATIONTYPE_VECTOR2:
              PC = jC.r;
              break;
            case jC.c.ANIMATIONTYPE_SIZE:
              PC = jC.p;
              break;
            case jC.c.ANIMATIONTYPE_COLOR3:
              PC = jC.j;
              break;
            case jC.c.ANIMATIONTYPE_COLOR4:
              PC = jC.k
          }
          const rC = this._host ? this._host.syncRoot : null;
          let yC, iC = this._playbackFrames,
            XC = !1;
          if (rC) {
            const CC = rC.toFrame - rC.fromFrame,
              lC = rC.masterFrame,
              oC = (lC - rC.fromFrame) / CC;
            LC = DC + cC * oC;
            const aC = rC.getAnimations()[0];
            if (aC && 0 !== CC) {
              const CC = cC * oC,
                DC = aC._playbackTo - aC._playbackFrom;
              if (0 !== DC && aC._playbackFrom <= rC.fromFrame && aC._playbackTo >= rC.toFrame) {
                iC = cC * Math.round((aC._playbackFrames - (aC._currentFrame - aC._playbackFrom)) / DC) + CC
              } else XC = (lC - this._playbackSyncMasterFrame) * (aC._playbackFrames - this._playbackSyncMasterPlayed) < 0, iC = CC;
              XC = XC || aC._playbackJumped, this._playbackSyncMasterPlayed = aC._playbackFrames, this._playbackSyncMasterFrame = lC
            }
          } else LC = KC > 0 && DC > lC || KC < 0 && DC < lC ? vC && 0 !== cC ? lC + KC % cC : DC : vC && 0 !== cC ? DC + KC % cC : lC;
          if (!QC && (aC > 0 && this.currentFrame > LC || aC < 0 && this.currentFrame < LC) || QC && kC) {
            this._onLoop();
            for (let CC = 0; CC < bC.length; CC++) bC[CC].onlyOnce || (bC[CC].isDone = !1);
            this._animationState.key = aC > 0 ? 0 : AC.getKeys().length - 1
          }
          if (this._currentFrame = LC, this._animationState.repeatCount = 0 === cC ? 0 : KC / cC | 0, this._animationState.highLimitValue = hC, this._animationState.offsetValue = PC, this._playbackFrom = DC, this._playbackTo = lC, this._playbackJumped = XC, this._playbackSyncRoot = rC, rC) yC = iC;
          else if (vC) yC = QC ? LC === DC && KC === lC ? cC : LC - DC : KC;
          else {
            const CC = 0 !== cC ? Math.floor(this._playbackFrames / cC) : 0;
            yC = (LC === lC ? CC + 1 : CC) * cC
          }
          this._playbackFrames = yC, this._playbackProgress = this._animationState.EP === jC.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? cC : yC
        }
        const hC = AC._interpolate(LC, this._animationState);
        if (this.setValue(hC, PC), bC.length)
          for (let kC = 0; kC < bC.length; kC++)
            if (cC >= 0 && LC >= bC[kC].frame && bC[kC].frame >= DC || cC < 0 && LC <= bC[kC].frame && bC[kC].frame <= DC) {
              const CC = bC[kC];
              CC.isDone || (CC.onlyOnce && (bC.splice(kC, 1), kC--), CC.isDone = !0, CC.action(LC))
            } return vC || (this._stopped = !0), vC
      }
    }
    var BC = lC(42430);
    class sC {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(CC) {
        this._weight = -1 !== CC ? Math.min(Math.max(CC, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(CC) {
        for (let DC = 0; DC < this._runtimeAnimations.length; DC++) {
          this._runtimeAnimations[DC]._prepareForSpeedRatioChange(CC)
        }
        this._speedRatio = CC, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          KC = arguments.length > 6 ? arguments[6] : void 0,
          LC = arguments.length > 7 ? arguments[7] : void 0,
          vC = arguments.length > 8 ? arguments[8] : void 0,
          bC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          cC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = DC, this.fromFrame = lC, this.toFrame = oC, this.loopAnimation = PC, this.onAnimationEnd = KC, this.onAnimationLoop = vC, this.isAdditive = bC, this.playOrder = cC, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.uc = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new aC.c, this.onAnimationLoopObservable = new aC.c, this._scene = CC, LC && this.appendAnimations(DC, LC), this._speedRatio = AC, CC._activeAnimatables.push(this)
      }
      syncWith(CC) {
        if (this._syncRoot = CC, CC) {
          const CC = this._scene._activeAnimatables.indexOf(this);
          CC > -1 && (this._scene._activeAnimatables.splice(CC, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(CC, DC) {
        for (let lC = 0; lC < DC.length; lC++) {
          const oC = DC[lC],
            aC = new SC(CC, oC, this._scene, this);
          aC._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(aC)
        }
      }
      getAnimationByTargetProperty(CC) {
        const DC = this._runtimeAnimations;
        for (let lC = 0; lC < DC.length; lC++)
          if (DC[lC].animation.targetProperty === CC) return DC[lC].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(CC) {
        const DC = this._runtimeAnimations;
        for (let lC = 0; lC < DC.length; lC++)
          if (DC[lC].animation.targetProperty === CC) return DC[lC];
        return null
      }
      reset() {
        const CC = this._runtimeAnimations;
        for (let DC = 0; DC < CC.length; DC++) CC[DC].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(CC) {
        const DC = this._runtimeAnimations;
        for (let lC = 0; lC < DC.length; lC++) DC[lC].animation.enableBlending = !0, DC[lC].animation.blendingSpeed = CC
      }
      disableBlending() {
        const CC = this._runtimeAnimations;
        for (let DC = 0; DC < CC.length; DC++) CC[DC].animation.enableBlending = !1
      }
      goToFrame(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this._runtimeAnimations;
        if (lC[0]) {
          const DC = lC[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? lC[0].currentFrame;
          const oC = 0 === this.speedRatio ? 0 : (CC - this._frameToSyncFromJump) / DC * 1e3 / this.speedRatio;
          this._manualJumpDelay = -oC
        }
        for (let oC = 0; oC < lC.length; oC++) lC[oC].goToFrame(CC, DC ? this._weight : -1);
        this._goToFrame = CC
      }
      get paused() {
        return this.uc
      }
      pause() {
        this.uc || (this.uc = !0)
      }
      restart() {
        this.uc = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (CC || DC) {
          const aC = this._scene._activeAnimatables.indexOf(this);
          if (aC > -1) {
            const PC = this._runtimeAnimations;
            for (let lC = PC.length - 1; lC >= 0; lC--) {
              const oC = PC[lC];
              CC && oC.animation.name != CC || (DC && !DC(oC.target) || (oC.dispose(), PC.splice(lC, 1)))
            }
            0 == PC.length && (lC || this._scene._activeAnimatables.splice(aC, 1), oC || this._raiseOnAnimationEnd())
          }
        } else {
          const CC = this._scene._activeAnimatables.indexOf(this);
          if (CC > -1) {
            lC || this._scene._activeAnimatables.splice(CC, 1);
            const DC = this._runtimeAnimations;
            for (let CC = 0; CC < DC.length; CC++) DC[CC].dispose();
            this._runtimeAnimations.length = 0, oC || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((CC => {
          this.onAnimationEndObservable.add((() => {
            CC(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(CC) {
        if (this.uc) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = CC), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = CC, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += CC - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !sC.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let DC = !1;
        const lC = this._runtimeAnimations;
        let oC;
        for (oC = 0; oC < lC.length; oC++) {
          const aC = lC[oC].animate(CC - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          DC = DC || aC
        }
        if (this.animationStarted = DC, !DC) {
          if (this.disposeOnEnd)
            for (oC = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(oC, 1), oC = 0; oC < lC.length; oC++) lC[oC].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return DC
      }
    }

    function ZC(CC) {
      if (0 === CC.totalWeight && 0 === CC.totalAdditiveWeight) return CC.originalValue;
      let DC = 1;
      const lC = PC.g.tQ[0],
        oC = PC.g.tQ[1],
        aC = PC.g.Quaternion[0];
      let AC = 0;
      const KC = CC.animations[0],
        LC = CC.originalValue;
      let vC, bC = !1;
      if (CC.totalWeight < 1) vC = 1 - CC.totalWeight, LC.decompose(oC, aC, lC);
      else {
        if (AC = 1, DC = CC.totalWeight, vC = KC.weight / DC, 1 == vC) {
          if (!CC.totalAdditiveWeight) return KC.currentValue;
          bC = !0
        }
        KC.currentValue.decompose(oC, aC, lC)
      }
      if (!bC) {
        oC.scaleInPlace(vC), lC.scaleInPlace(vC), aC.scaleInPlace(vC);
        for (let KC = AC; KC < CC.animations.length; KC++) {
          const AC = CC.animations[KC];
          if (0 === AC.weight) continue;
          vC = AC.weight / DC;
          const LC = PC.g.tQ[2],
            bC = PC.g.tQ[3],
            cC = PC.g.Quaternion[1];
          AC.currentValue.decompose(bC, cC, LC), bC.scaleAndAddToRef(vC, oC), cC.scaleAndAddToRef(PC.e.Dot(aC, cC) > 0 ? vC : -vC, aC), LC.scaleAndAddToRef(vC, lC)
        }
        aC.normalize()
      }
      for (let hC = 0; hC < CC.additiveAnimations.length; hC++) {
        const DC = CC.additiveAnimations[hC];
        if (0 === DC.weight) continue;
        const AC = PC.g.tQ[2],
          KC = PC.g.tQ[3],
          LC = PC.g.Quaternion[1];
        DC.currentValue.decompose(KC, LC, AC), KC.multiplyToRef(oC, KC), PC.k.LerpToRef(oC, KC, DC.weight, oC), aC.multiplyToRef(LC, LC), PC.e.SlerpToRef(aC, LC, DC.weight, aC), AC.scaleAndAddToRef(DC.weight, lC)
      }
      const cC = KC ? KC._animationState.workValue : PC.g.Matrix[0].clone();
      return PC.d.ComposeToRef(oC, aC, lC, cC), cC
    }

    function UC(CC, DC) {
      if (0 === CC.totalWeight && 0 === CC.totalAdditiveWeight) return DC;
      const lC = CC.animations[0],
        oC = CC.originalValue;
      let aC = DC;
      if (0 === CC.totalWeight && CC.totalAdditiveWeight > 0) aC.mF(oC);
      else if (1 === CC.animations.length) {
        if (PC.e.SlerpToRef(oC, lC.currentValue, Math.min(1, CC.totalWeight), aC), 0 === CC.totalAdditiveWeight) return aC
      } else if (CC.animations.length > 1) {
        let lC, AC, KC = 1;
        if (CC.totalWeight < 1) {
          const DC = 1 - CC.totalWeight;
          lC = [], AC = [], lC.push(oC), AC.push(DC)
        } else {
          if (2 === CC.animations.length && (PC.e.SlerpToRef(CC.animations[0].currentValue, CC.animations[1].currentValue, CC.animations[1].weight / CC.totalWeight, DC), 0 === CC.totalAdditiveWeight)) return DC;
          lC = [], AC = [], KC = CC.totalWeight
        }
        for (let DC = 0; DC < CC.animations.length; DC++) {
          const oC = CC.animations[DC];
          lC.push(oC.currentValue), AC.push(oC.weight / KC)
        }
        let LC = 0;
        for (let CC = 0; CC < lC.length;) CC ? (LC += AC[CC], PC.e.SlerpToRef(aC, lC[CC], AC[CC] / LC, aC), CC++) : (PC.e.SlerpToRef(lC[CC], lC[CC + 1], AC[CC + 1] / (AC[CC] + AC[CC + 1]), DC), aC = DC, LC = AC[CC] + AC[CC + 1], CC += 2)
      }
      for (let AC = 0; AC < CC.additiveAnimations.length; AC++) {
        const DC = CC.additiveAnimations[AC];
        0 !== DC.weight && (aC.multiplyToRef(DC.currentValue, PC.g.Quaternion[0]), PC.e.SlerpToRef(aC, PC.g.Quaternion[0], DC.weight, aC))
      }
      return aC
    }

    function TC(CC, DC) {
      DC && (DC.prototype.copyAnimationRange = function(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new jC.c(this.name, "_matrix", CC.animations[0].framePerSecond, jC.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const PC = CC.animations[0].getRange(DC);
        if (!PC) return !1;
        const AC = PC.from,
          KC = PC.to,
          LC = CC.animations[0].getKeys(),
          vC = CC.length,
          bC = CC.getParent(),
          cC = this.getParent(),
          hC = oC && bC && vC && this.length && vC !== this.length,
          kC = hC && cC && bC ? cC.length / bC.length : 1,
          QC = oC && !cC && aC && (1 !== aC.x || 1 !== aC.y || 1 !== aC.z),
          rC = this.animations[0].getKeys();
        let yC, iC, XC;
        for (let RC = 0, EC = LC.length; RC < EC; RC++) yC = LC[RC], yC.frame >= AC && yC.frame <= KC && (oC ? (XC = yC.value.clone(), hC ? (iC = XC.getTranslation(), XC.setTranslation(iC.scaleInPlace(kC))) : QC && aC ? (iC = XC.getTranslation(), XC.setTranslation(iC.multiplyInPlace(aC))) : XC = yC.value) : XC = yC.value, rC.push({
          frame: yC.frame + lC,
          value: XC
        }));
        return this.animations[0].createRange(DC, AC + lC, KC + lC), !0
      }), CC && (CC.prototype._animate = function(CC) {
        const DC = this._animationWrites,
          lC = this._animationWriteCount;
        let oC = 0;
        for (let PC = this._animationStepWriteCount; PC < lC; PC++) {
          const CC = DC[PC];
          CC.Uy && -1 === CC.weight || (CC.Uy = !0, DC[PC] = DC[oC], DC[oC] = CC, oC++)
        }
        for (let PC = oC; PC < lC; PC++) {
          const CC = DC[PC];
          CC.runtimeAnimation = null, CC.target = null
        }
        if (this._animationWriteCount = oC, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const aC = BC.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = aC
        }
        this.deltaTime = void 0 !== CC ? CC : this.useConstantAnimationDeltaTime ? 16 : (aC - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = aC;
        const AC = this._activeAnimatables;
        if (0 === AC.length) return;
        this._animationTime += this.deltaTime;
        const KC = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let PC = 0; PC < AC.length; PC++) {
          const CC = AC[PC];
          !CC._animate(KC) && CC.disposeOnEnd && PC--
        }! function(CC) {
          if (CC._registeredForLateAnimationBindings.length) {
            for (let DC = 0; DC < CC._registeredForLateAnimationBindings.length; DC++) {
              const lC = CC._registeredForLateAnimationBindings.data[DC];
              for (const CC in lC._lateAnimationHolders) {
                const DC = lC._lateAnimationHolders[CC],
                  oC = DC.animations[0],
                  aC = DC.originalValue;
                if (void 0 === aC || null === aC) continue;
                const AC = jC.c.AllowMatrixDecomposeForInterpolation && aC.m;
                let KC = lC[CC];
                if (AC) KC = ZC(DC);
                else if (void 0 !== aC.w) KC = UC(DC, KC || PC.e.Identity());
                else {
                  let CC = 0,
                    lC = 1;
                  const PC = oC && oC._animationState.EP === jC.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (DC.totalWeight < 1) KC = PC ? aC.clone ? aC.clone() : aC : oC && aC.scale ? aC.scale(1 - DC.totalWeight) : oC ? aC * (1 - DC.totalWeight) : aC.clone ? aC.clone() : aC;
                  else if (oC) {
                    lC = DC.totalWeight;
                    const AC = oC.weight / lC;
                    KC = 1 !== AC ? oC.currentValue.scale ? oC.currentValue.scale(AC) : oC.currentValue * AC : (DC.animations.length > 1 || DC.additiveAnimations.length > 0) && oC.currentValue.clone ? oC.currentValue.clone() : oC.currentValue, PC && (KC.addToRef ? KC.addToRef(aC, KC) : KC += aC), CC = 1
                  }
                  for (let oC = CC; oC < DC.animations.length; oC++) {
                    const CC = DC.animations[oC],
                      aC = CC.weight / lC;
                    aC && (CC.currentValue.scaleAndAddToRef ? CC.currentValue.scaleAndAddToRef(aC, KC) : KC += CC.currentValue * aC)
                  }
                  for (let oC = 0; oC < DC.additiveAnimations.length; oC++) {
                    const CC = DC.additiveAnimations[oC],
                      lC = CC.weight;
                    lC && (CC.currentValue.scaleAndAddToRef ? CC.currentValue.scaleAndAddToRef(lC, KC) : KC += CC.currentValue * lC)
                  }
                }
                lC[CC] = KC
              }
              lC._lateAnimationHolders = {}
            }
            CC._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, CC.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((CC, DC) => CC.playOrder - DC.playOrder))
      }, CC.prototype.beginWeightedAnimation = function(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 ? arguments[7] : void 0,
          LC = arguments.length > 8 ? arguments[8] : void 0,
          vC = arguments.length > 9 ? arguments[9] : void 0,
          bC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const cC = this.beginAnimation(CC, DC, lC, aC, PC, AC, KC, !1, LC, vC, bC);
        return cC.weight = oC, cC
      }, CC.prototype.beginAnimation = function(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          LC = arguments.length > 8 ? arguments[8] : void 0,
          vC = arguments.length > 9 ? arguments[9] : void 0,
          bC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (aC < 0) {
          const CC = DC;
          DC = lC, lC = CC, aC = -aC
        }
        DC > lC && (aC = -aC), KC && this.stopAnimation(CC, void 0, LC), AC || (AC = new sC(this, CC, DC, lC, oC, aC, PC, void 0, vC, bC));
        const cC = !LC || LC(CC);
        if (CC.animations && cC && AC.appendAnimations(CC, CC.animations), CC.getAnimatables) {
          const bC = CC.getAnimatables();
          for (let CC = 0; CC < bC.length; CC++) this.beginAnimation(bC[CC], DC, lC, oC, aC, PC, AC, KC, LC, vC)
        }
        return AC.reset(), AC
      }, CC.prototype.beginHierarchyAnimation = function(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 ? arguments[7] : void 0,
          LC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          vC = arguments.length > 9 ? arguments[9] : void 0,
          bC = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const cC = CC.getDescendants(DC),
          hC = [];
        hC.push(this.beginAnimation(CC, lC, oC, aC, PC, AC, KC, LC, vC, void 0, bC));
        for (const kC of cC) hC.push(this.beginAnimation(kC, lC, oC, aC, PC, AC, KC, LC, vC, void 0, bC));
        return hC
      }, CC.prototype.beginDirectAnimation = function(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (PC < 0) {
          const CC = lC;
          lC = oC, oC = CC, PC = -PC
        }
        lC > oC && (PC = -PC);
        return new sC(this, CC, lC, oC, aC, PC, arguments.length > 6 ? arguments[6] : void 0, DC, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, CC.prototype.beginDirectHierarchyAnimation = function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        let vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const bC = CC.getDescendants(DC),
          cC = [];
        cC.push(this.beginDirectAnimation(CC, lC, oC, aC, PC, AC, KC, LC, vC));
        for (const hC of bC) cC.push(this.beginDirectAnimation(hC, lC, oC, aC, PC, AC, KC, LC, vC));
        return cC
      }, CC.prototype.getAnimatableByTarget = function(CC) {
        for (let DC = 0; DC < this._activeAnimatables.length; DC++)
          if (this._activeAnimatables[DC].target === CC) return this._activeAnimatables[DC];
        return null
      }, CC.prototype.getAllAnimatablesByTarget = function(CC) {
        const DC = [];
        for (let lC = 0; lC < this._activeAnimatables.length; lC++) this._activeAnimatables[lC].target === CC && DC.push(this._activeAnimatables[lC]);
        return DC
      }, CC.prototype.stopAnimation = function(CC, DC, lC) {
        const oC = this.getAllAnimatablesByTarget(CC);
        for (const aC of oC) aC.stop(DC, lC)
      }, CC.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let CC = 0; CC < this._activeAnimatables.length; CC++) this._activeAnimatables[CC].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const CC of this.animationGroups) CC.stop()
      })
    }
    sC.ProcessPausedAnimatables = !1;
    var dC, MC = lC(39150),
      IC = lC(42763),
      eC = lC(42405);
    class qC extends IC.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(CC) {
        (CC.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.mF(CC), this._markAsDirtyAndDecompose())
      }
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(CC, DC.YV(), !1), this.name = CC, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = DC, this._localMatrix = oC?.clone() ?? PC.d.Identity(), this._restMatrix = aC ?? this._localMatrix.clone(), this._bindMatrix = AC ?? this._localMatrix.clone(), this._index = KC, this._absoluteMatrix = new PC.d, this._absoluteBindMatrix = new PC.d, this._absoluteInverseBindMatrix = new PC.d, this._finalMatrix = new PC.d, DC.bones.push(this), this.setParent(lC, !1), this._updateAbsoluteBindMatrices()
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
      set parent(CC) {
        this.setParent(CC)
      }
      setParent(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== CC) {
          if (this.parent) {
            const CC = this.parent.children.indexOf(this); - 1 !== CC && this.parent.children.splice(CC, 1)
          }
          this._parentNode = CC, this.parent && this.parent.children.push(this), DC && this._updateAbsoluteBindMatrices(), this.RoC()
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
      setRestMatrix(CC) {
        this._restMatrix.mF(CC)
      }
      setRestPose(CC) {
        this.setRestMatrix(CC)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(CC) {
        this.QDC(CC)
      }
      setBindPose(CC) {
        this.setBindMatrix(CC)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const CC = PC.g.tQ[0],
            DC = PC.g.Quaternion[0],
            lC = PC.g.tQ[1];
          this.getRestMatrix().decompose(CC, DC, lC), this._linkedTransformNode.position.mF(lC), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? PC.e.Identity(), this._linkedTransformNode.rotationQuaternion.mF(DC), this._linkedTransformNode.xc.mF(CC)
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
      linkTransformNode(CC) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = CC, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.IlC
      }
      set position(CC) {
        this._decompose(), this.IlC.mF(CC), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(CC) {
        this.setRotation(CC)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(CC) {
        this.setRotationQuaternion(CC)
      }
      get xc() {
        return this.getScale()
      }
      set xc(CC) {
        this.setScale(CC)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = PC.k.Zero(), this._localRotation = PC.e.Zero(), this.IlC = PC.k.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.IlC))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, PC.d.ComposeToRef(this._localScaling, this._localRotation, this.IlC, this._localMatrix)) : this._needToCompose = !1)
      }
      QDC(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.mF(CC), DC && this._updateAbsoluteBindMatrices(), lC ? this._matrix = CC : this.RoC()
      }
      _updateAbsoluteBindMatrices(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (CC || (CC = this._bindMatrix), this.parent ? CC.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.mF(CC), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), DC)
          for (let lC = 0; lC < this.children.length; lC++) this.children[lC]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      RoC() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.RoC(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.RoC(), this._needToDecompose = !0
      }
      _updatePosition(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aC = this.getLocalMatrix();
        if (0 == DC) oC ? (aC.addAtIndex(12, CC.x), aC.addAtIndex(13, CC.y), aC.addAtIndex(14, CC.z)) : aC.setTranslationFromFloats(CC.x, CC.y, CC.z);
        else {
          const DC = qC._TmpMats[0],
            AC = qC._TmpVecs[0];
          this.parent ? (DC.mF(this.parent.getAbsoluteMatrix()), lC && DC.multiplyToRef(lC.getWorldMatrix(), DC)) : PC.d.IdentityToRef(DC), oC && DC.setTranslationFromFloats(0, 0, 0), DC.invert(), PC.k.TransformCoordinatesToRef(CC, DC, AC), oC ? (aC.addAtIndex(12, AC.x), aC.addAtIndex(13, AC.y), aC.addAtIndex(14, AC.z)) : aC.setTranslationFromFloats(AC.x, AC.y, AC.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(CC, DC, lC, !0)
      }
      setPosition(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(CC, DC, lC, !1)
      }
      setAbsolutePosition(CC, DC) {
        this.setPosition(CC, 1, DC)
      }
      scale(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aC = this.getLocalMatrix(),
          AC = qC._TmpMats[0];
        PC.d.ScalingToRef(CC, DC, lC, AC), AC.multiplyToRef(aC, aC), AC.invert();
        for (const PC of this.children) {
          const oC = PC.getLocalMatrix();
          oC.multiplyToRef(AC, oC), oC.multiplyAtIndex(12, CC), oC.multiplyAtIndex(13, DC), oC.multiplyAtIndex(14, lC), PC._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), oC)
          for (const PC of this.children) PC.scale(CC, DC, lC, oC)
      }
      setScale(CC) {
        this._decompose(), this._localScaling.mF(CC), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(CC) {
        this._decompose(), CC.mF(this._localScaling)
      }
      setYawPitchRoll(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === oC) {
          const AC = qC._TmpQuat;
          return PC.e.RotationYawPitchRollToRef(CC, DC, lC, AC), void this.setRotationQuaternion(AC, oC, aC)
        }
        const AC = qC._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(AC, aC)) return;
        const KC = qC._TmpMats[1];
        PC.d.RotationYawPitchRollToRef(CC, DC, lC, KC), AC.multiplyToRef(KC, KC), this._rotateWithMatrix(KC, oC, aC)
      }
      rotate(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        const aC = qC._TmpMats[0];
        aC.setTranslationFromFloats(0, 0, 0), PC.d.RotationAxisToRef(CC, DC, aC), this._rotateWithMatrix(aC, lC, oC)
      }
      setAxisAngle(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === lC) {
          const aC = qC._TmpQuat;
          return PC.e.RotationAxisToRef(CC, DC, aC), void this.setRotationQuaternion(aC, lC, oC)
        }
        const aC = qC._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(aC, oC)) return;
        const AC = qC._TmpMats[1];
        PC.d.RotationAxisToRef(CC, DC, AC), aC.multiplyToRef(AC, AC), this._rotateWithMatrix(AC, lC, oC)
      }
      setRotation(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(CC.y, CC.x, CC.z, DC, lC)
      }
      setRotationQuaternion(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === DC) return this._decompose(), this._localRotation.mF(CC), void this._markAsDirtyAndCompose();
        const oC = qC._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(oC, lC)) return;
        const aC = qC._TmpMats[1];
        PC.d.FromQuaternionToRef(CC, aC), oC.multiplyToRef(aC, aC), this._rotateWithMatrix(aC, DC, lC)
      }
      setRotationMatrix(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === DC) {
          const oC = qC._TmpQuat;
          return PC.e.FromRotationMatrixToRef(CC, oC), void this.setRotationQuaternion(oC, DC, lC)
        }
        const oC = qC._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(oC, lC)) return;
        const aC = qC._TmpMats[1];
        aC.mF(CC), oC.multiplyToRef(CC, aC), this._rotateWithMatrix(aC, DC, lC)
      }
      _rotateWithMatrix(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = this.getLocalMatrix(),
          aC = oC.m[12],
          PC = oC.m[13],
          AC = oC.m[14],
          KC = this.getParent(),
          LC = qC._TmpMats[3],
          vC = qC._TmpMats[4];
        KC && 1 == DC ? (lC ? (LC.mF(lC.getWorldMatrix()), KC.getAbsoluteMatrix().multiplyToRef(LC, LC)) : LC.mF(KC.getAbsoluteMatrix()), vC.mF(LC), vC.invert(), oC.multiplyToRef(LC, oC), oC.multiplyToRef(CC, oC), oC.multiplyToRef(vC, oC)) : 1 == DC && lC ? (LC.mF(lC.getWorldMatrix()), vC.mF(LC), vC.invert(), oC.multiplyToRef(LC, oC), oC.multiplyToRef(CC, oC), oC.multiplyToRef(vC, oC)) : oC.multiplyToRef(CC, oC), oC.setTranslationFromFloats(aC, PC, AC), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(CC, DC) {
        const lC = qC._TmpMats[2];
        return CC.mF(this.getAbsoluteMatrix()), DC ? (CC.multiplyToRef(DC.getWorldMatrix(), CC), PC.d.ScalingToRef(DC.xc.x, DC.xc.y, DC.xc.z, lC)) : PC.d.IdentityToRef(lC), CC.invert(), !isNaN(CC.m[0]) && (lC.multiplyAtIndex(0, this._scalingDeterminant), CC.multiplyToRef(lC, CC), !0)
      }
      ZE() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.k.Zero();
        return this.getPositionToRef(CC, DC, lC), lC
      }
      getPositionToRef() {
        let CC = arguments.length > 1 ? arguments[1] : void 0,
          DC = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const CC = this.getLocalMatrix();
          DC.x = CC.m[12], DC.y = CC.m[13], DC.z = CC.m[14]
        } else {
          const lC = qC._TmpMats[0].mF(this.getAbsoluteMatrix());
          CC && lC.multiplyToRef(CC.getWorldMatrix(), lC), DC.x = lC.m[12], DC.y = lC.m[13], DC.z = lC.m[14]
        }
      }
      getAbsolutePosition() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const DC = PC.k.Zero();
        return this.getPositionToRef(1, CC, DC), DC
      }
      getAbsolutePositionToRef(CC, DC) {
        this.getPositionToRef(1, CC, DC)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.mF(this._localMatrix);
          const CC = this._skeleton.getPoseMatrix();
          CC && this._absoluteMatrix.multiplyToRef(CC, this._absoluteMatrix)
        }
        const CC = this.children,
          DC = CC.length;
        for (let lC = 0; lC < DC; lC++) CC[lC].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Z5(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.k.Zero();
        return this.getDirectionToRef(CC, DC, lC), lC
      }
      getDirectionToRef(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = qC._TmpMats[0].mF(this.getAbsoluteMatrix());
        DC && oC.multiplyToRef(DC.getWorldMatrix(), oC), PC.k.TransformNormalToRef(CC, oC, lC), lC.normalize()
      }
      getRotation() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.k.Zero();
        return this.getRotationToRef(CC, DC, lC), lC
      }
      getRotationToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = qC._TmpQuat;
        this.getRotationQuaternionToRef(CC, DC, oC), oC.toEulerAnglesToRef(lC)
      }
      getRotationQuaternion() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.e.Identity();
        return this.getRotationQuaternionToRef(CC, DC, lC), lC
      }
      getRotationQuaternionToRef() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          DC = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), DC.mF(this._localRotation);
        else {
          const lC = qC._TmpMats[0],
            oC = this.getAbsoluteMatrix();
          CC ? oC.multiplyToRef(CC.getWorldMatrix(), lC) : lC.mF(oC), lC.multiplyAtIndex(0, this._scalingDeterminant), lC.multiplyAtIndex(1, this._scalingDeterminant), lC.multiplyAtIndex(2, this._scalingDeterminant), lC.decompose(void 0, DC, void 0)
        }
      }
      getRotationMatrix() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 ? arguments[1] : void 0;
        const lC = PC.d.Identity();
        return this.getRotationMatrixToRef(CC, DC, lC), lC
      }
      getRotationMatrixToRef() {
        let CC = arguments.length > 1 ? arguments[1] : void 0,
          DC = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(DC);
        else {
          const lC = qC._TmpMats[0],
            oC = this.getAbsoluteMatrix();
          CC ? oC.multiplyToRef(CC.getWorldMatrix(), lC) : lC.mF(oC), lC.multiplyAtIndex(0, this._scalingDeterminant), lC.multiplyAtIndex(1, this._scalingDeterminant), lC.multiplyAtIndex(2, this._scalingDeterminant), lC.getRotationMatrixToRef(DC)
        }
      }
      getAbsolutePositionFromLocal(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.k.Zero();
        return this.getAbsolutePositionFromLocalToRef(CC, DC, lC), lC
      }
      getAbsolutePositionFromLocalToRef(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = qC._TmpMats[0].mF(this.getAbsoluteMatrix());
        DC && oC.multiplyToRef(DC.getWorldMatrix(), oC), PC.k.TransformCoordinatesToRef(CC, oC, lC)
      }
      getLocalPositionFromAbsolute(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = PC.k.Zero();
        return this.getLocalPositionFromAbsoluteToRef(CC, DC, lC), lC
      }
      getLocalPositionFromAbsoluteToRef(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = qC._TmpMats[0].mF(this.getAbsoluteMatrix());
        DC && oC.multiplyToRef(DC.getWorldMatrix(), oC), oC.invert(), PC.k.TransformCoordinatesToRef(CC, oC, lC)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const CC = this._skeleton.bones.indexOf(this);
        if (-1 !== CC && this._skeleton.bones.splice(CC, 1), this._parentNode && this._parentNode.children) {
          const CC = this._parentNode.children,
            DC = CC.indexOf(this); - 1 !== DC && CC.splice(DC, 1)
        }
        super.dispose()
      }
    }
    qC._TmpVecs = (0, MC.d)(2, PC.k.Zero), qC._TmpQuat = PC.e.Identity(), qC._TmpMats = (0, MC.d)(5, PC.d.Identity), (dC = qC.prototype).copyAnimationRange ?? (dC.copyAnimationRange = (0, eC.i)("Bone", "copyAnimationRange"));
    var tC = lC(42644);
    let FC = !1;
    var JC = lC(42492),
      OC = lC(42871),
      VC = lC(42880),
      HC = lC(42873),
      WC = lC(42687);

    function mC(CC, DC) {
      const lC = (0, kC.RandomRange)(0, 1);
      bC.f.LerpToRef(DC.color1, DC.color2, lC, CC.color)
    }

    function fC(CC, DC) {
      DC.colorDead.subtractToRef(CC.color, DC._colorDiff), DC._colorDiff.scaleToRef(1 / CC.lifeTime, CC.colorStep)
    }

    function GC(CC, DC) {
      CC._properties.currentColorGradient = DC._colorGradients[0], CC._properties.currentColorGradient.getColorToRef(CC.color), CC._properties.currentColor1.mF(CC.color), DC._colorGradients.length > 1 ? DC._colorGradients[1].getColorToRef(CC._properties.currentColor2) : CC._properties.currentColor2.mF(CC.color)
    }

    function gC(CC, DC) {
      const lC = DC._colorGradients;
      oC.n.GetCurrentGradient(DC._ratio, lC, ((DC, lC, oC) => {
        DC !== CC._properties.currentColorGradient && (CC._properties.currentColor1.mF(CC._properties.currentColor2), lC.getColorToRef(CC._properties.currentColor2), CC._properties.currentColorGradient = DC), bC.f.LerpToRef(CC._properties.currentColor1, CC._properties.currentColor2, oC, CC.color), CC.color.a < 0 && (CC.color.a = 0)
      }))
    }

    function zC(CC, DC) {
      CC.colorStep.scaleToRef(DC._scaledUpdateSpeed, DC._scaledColorStep), CC.color.addInPlace(DC._scaledColorStep), CC.color.a < 0 && (CC.color.a = 0)
    }

    function YC(CC, DC) {
      oC.n.GetCurrentGradient(DC._ratio, DC._angularSpeedGradients, ((DC, lC, oC) => {
        DC !== CC._properties.currentAngularSpeedGradient && (CC._properties.currentAngularSpeed1 = CC._properties.currentAngularSpeed2, CC._properties.currentAngularSpeed2 = lC.getFactor(), CC._properties.currentAngularSpeedGradient = DC), CC.angularSpeed = (0, kC.Lerp)(CC._properties.currentAngularSpeed1, CC._properties.currentAngularSpeed2, oC)
      }))
    }

    function NC(CC, DC) {
      CC.angle += CC.angularSpeed * DC._scaledUpdateSpeed
    }

    function pC(CC, DC) {
      DC.particleEmitterType.startDirectionFunction(DC._emitterWorldMatrix, CC.direction, CC, DC.isLocal, DC._emitterInverseWorldMatrix)
    }

    function CD(CC, DC) {
      DC.startDirectionFunction(DC._emitterWorldMatrix, CC.direction, CC, DC.isLocal)
    }

    function DD(CC, DC) {
      CC._properties.currentVelocityGradient = DC._velocityGradients[0], CC._properties.currentVelocity1 = CC._properties.currentVelocityGradient.getFactor(), DC._velocityGradients.length > 1 ? CC._properties.currentVelocity2 = DC._velocityGradients[1].getFactor() : CC._properties.currentVelocity2 = CC._properties.currentVelocity1
    }

    function lD(CC, DC) {
      CC._properties.currentLimitVelocityGradient = DC._limitVelocityGradients[0], CC._properties.currentLimitVelocity1 = CC._properties.currentLimitVelocityGradient.getFactor(), DC._limitVelocityGradients.length > 1 ? CC._properties.currentLimitVelocity2 = DC._limitVelocityGradients[1].getFactor() : CC._properties.currentLimitVelocity2 = CC._properties.currentLimitVelocity1
    }

    function oD(CC, DC) {
      oC.n.GetCurrentGradient(DC._ratio, DC._velocityGradients, ((DC, lC, oC) => {
        DC !== CC._properties.currentVelocityGradient && (CC._properties.currentVelocity1 = CC._properties.currentVelocity2, CC._properties.currentVelocity2 = lC.getFactor(), CC._properties.currentVelocityGradient = DC), CC._properties.directionScale *= (0, kC.Lerp)(CC._properties.currentVelocity1, CC._properties.currentVelocity2, oC)
      }))
    }

    function aD(CC, DC) {
      oC.n.GetCurrentGradient(DC._ratio, DC._limitVelocityGradients, ((lC, oC, aC) => {
        lC !== CC._properties.currentLimitVelocityGradient && (CC._properties.currentLimitVelocity1 = CC._properties.currentLimitVelocity2, CC._properties.currentLimitVelocity2 = oC.getFactor(), CC._properties.currentLimitVelocityGradient = lC);
        const PC = (0, kC.Lerp)(CC._properties.currentLimitVelocity1, CC._properties.currentLimitVelocity2, aC);
        CC.direction.length() > PC && CC.direction.scaleInPlace(DC.limitVelocityDamping)
      }))
    }

    function PD(CC) {
      CC.direction.scaleToRef(CC._properties.directionScale, CC._properties.scaledDirection)
    }

    function AD(CC, DC) {
      DC.particleEmitterType.startPositionFunction(DC._emitterWorldMatrix, CC.position, CC, DC.isLocal)
    }

    function KD(CC, DC) {
      DC.startPositionFunction(DC._emitterWorldMatrix, CC.position, CC, DC.isLocal)
    }

    function LD(CC, DC) {
      CC._properties.localPosition ? CC._properties.localPosition.mF(CC.position) : CC._properties.localPosition = CC.position.clone(), PC.k.TransformCoordinatesToRef(CC._properties.localPosition, DC._emitterWorldMatrix, CC.position)
    }

    function vD(CC, DC) {
      DC.isLocal && CC._properties.localPosition ? (CC._properties.localPosition.addInPlace(CC._properties.scaledDirection), PC.k.TransformCoordinatesToRef(CC._properties.localPosition, DC._emitterWorldMatrix, CC.position)) : CC.position.addInPlace(CC._properties.scaledDirection)
    }

    function bD(CC, DC) {
      CC._properties.currentDragGradient = DC._dragGradients[0], CC._properties.currentDrag1 = CC._properties.currentDragGradient.getFactor(), DC._dragGradients.length > 1 ? CC._properties.currentDrag2 = DC._dragGradients[1].getFactor() : CC._properties.currentDrag2 = CC._properties.currentDrag1
    }

    function cD(CC, DC) {
      oC.n.GetCurrentGradient(DC._ratio, DC._dragGradients, ((DC, lC, oC) => {
        DC !== CC._properties.currentDragGradient && (CC._properties.currentDrag1 = CC._properties.currentDrag2, CC._properties.currentDrag2 = lC.getFactor(), CC._properties.currentDragGradient = DC);
        const aC = (0, kC.Lerp)(CC._properties.currentDrag1, CC._properties.currentDrag2, oC);
        CC._properties.scaledDirection.scaleInPlace(1 - aC)
      }))
    }

    function hD(CC, DC) {
      CC._properties.randomNoiseCoordinates1 && CC._properties.randomNoiseCoordinates2 ? (CC._properties.randomNoiseCoordinates1.ZDC(Math.random(), Math.random(), Math.random()), CC._properties.randomNoiseCoordinates2.ZDC(Math.random(), Math.random(), Math.random())) : (CC._properties.randomNoiseCoordinates1 = new PC.k(Math.random(), Math.random(), Math.random()), CC._properties.randomNoiseCoordinates2 = new PC.k(Math.random(), Math.random(), Math.random()))
    }

    function kD(CC, DC) {
      const lC = DC._noiseTextureData,
        oC = DC._noiseTextureSize;
      if (lC && oC && CC._properties.randomNoiseCoordinates1 && CC._properties.randomNoiseCoordinates2) {
        const aC = DC._fetchR(CC._properties.randomNoiseCoordinates1.x, CC._properties.randomNoiseCoordinates1.y, oC.width, oC.height, lC),
          AC = DC._fetchR(CC._properties.randomNoiseCoordinates1.z, CC._properties.randomNoiseCoordinates2.x, oC.width, oC.height, lC),
          KC = DC._fetchR(CC._properties.randomNoiseCoordinates2.y, CC._properties.randomNoiseCoordinates2.z, oC.width, oC.height, lC),
          LC = PC.g.tQ[0],
          vC = PC.g.tQ[1];
        LC.ZDC((2 * aC - 1) * DC.noiseStrength.x, (2 * AC - 1) * DC.noiseStrength.y, (2 * KC - 1) * DC.noiseStrength.z), LC.scaleToRef(DC._tempScaledUpdateSpeed, vC), CC.direction.addInPlace(vC)
      }
    }

    function QD(CC, DC) {
      DC.gravity.scaleToRef(DC._tempScaledUpdateSpeed, DC._scaledGravity), CC.direction.addInPlace(DC._scaledGravity)
    }

    function rD(CC, DC) {
      CC.size = (0, kC.RandomRange)(DC.minSize, DC.maxSize), CC.scale.ZDC((0, kC.RandomRange)(DC.minScaleX, DC.maxScaleX), (0, kC.RandomRange)(DC.minScaleY, DC.maxScaleY))
    }

    function yD(CC, DC) {
      CC._properties.currentSizeGradient = DC._sizeGradients[0], CC._properties.currentSize1 = CC._properties.currentSizeGradient.getFactor(), CC.size = CC._properties.currentSize1, DC._sizeGradients.length > 1 ? CC._properties.currentSize2 = DC._sizeGradients[1].getFactor() : CC._properties.currentSize2 = CC._properties.currentSize1, CC.scale.ZDC((0, kC.RandomRange)(DC.minScaleX, DC.maxScaleX), (0, kC.RandomRange)(DC.minScaleY, DC.maxScaleY))
    }

    function iD(CC, DC) {
      const lC = DC._actualFrame / DC.targetStopDuration;
      oC.n.GetCurrentGradient(lC, DC._startSizeGradients, ((lC, oC, aC) => {
        lC !== DC._currentStartSizeGradient && (DC._currentStartSize1 = DC._currentStartSize2, DC._currentStartSize2 = oC.getFactor(), DC._currentStartSizeGradient = lC);
        const PC = (0, kC.Lerp)(DC._currentStartSize1, DC._currentStartSize2, aC);
        CC.scale.scaleInPlace(PC)
      }))
    }

    function XD(CC, DC) {
      oC.n.GetCurrentGradient(DC._ratio, DC._sizeGradients, ((DC, lC, oC) => {
        DC !== CC._properties.currentSizeGradient && (CC._properties.currentSize1 = CC._properties.currentSize2, CC._properties.currentSize2 = lC.getFactor(), CC._properties.currentSizeGradient = DC), CC.size = (0, kC.Lerp)(CC._properties.currentSize1, CC._properties.currentSize2, oC)
      }))
    }

    function RD(CC, DC) {
      CC.remapData = new PC.l(0, 1, 0, 1)
    }

    function ED(CC, DC) {
      DC._colorRemapGradients && DC._colorRemapGradients.length > 0 && oC.n.GetCurrentGradient(DC._ratio, DC._colorRemapGradients, ((DC, lC, oC) => {
        const aC = (0, kC.Lerp)(DC.factor1, lC.factor1, oC),
          PC = (0, kC.Lerp)(DC.factor2, lC.factor2, oC);
        CC.remapData.x = aC, CC.remapData.y = PC - aC
      })), DC._alphaRemapGradients && DC._alphaRemapGradients.length > 0 && oC.n.GetCurrentGradient(DC._ratio, DC._alphaRemapGradients, ((DC, lC, oC) => {
        const aC = (0, kC.Lerp)(DC.factor1, lC.factor1, oC),
          PC = (0, kC.Lerp)(DC.factor2, lC.factor2, oC);
        CC.remapData.z = aC, CC.remapData.w = PC - aC
      }))
    }

    function xD(CC, DC) {
      const lC = (0, kC.Clamp)(DC._actualFrame / DC.targetStopDuration);
      oC.n.GetCurrentGradient(lC, DC._lifeTimeGradients, ((DC, oC) => {
        const aC = DC,
          PC = oC,
          AC = aC.getFactor(),
          KC = PC.getFactor(),
          LC = (lC - aC.gradient) / (PC.gradient - aC.gradient);
        CC.lifeTime = (0, kC.Lerp)(AC, KC, LC)
      })), DC._emitPower = (0, kC.RandomRange)(DC.minEmitPower, DC.maxEmitPower)
    }

    function nD(CC, DC) {
      CC.lifeTime = (0, kC.RandomRange)(DC.minLifeTime, DC.maxLifeTime), DC._emitPower = (0, kC.RandomRange)(DC.minEmitPower, DC.maxEmitPower)
    }

    function wD(CC, DC) {
      0 === DC._emitPower ? (CC._properties.initialDirection ? CC._properties.initialDirection.mF(CC.direction) : CC._properties.initialDirection = CC.direction.clone(), CC.direction.set(0, 0, 0)) : (CC._properties.initialDirection = null, CC.direction.scaleInPlace(DC._emitPower)), CC.direction.addInPlace(DC._inheritedVelocityOffset)
    }

    function uD(CC, DC) {
      CC.angularSpeed = (0, kC.RandomRange)(DC.minAngularSpeed, DC.maxAngularSpeed), CC.angle = (0, kC.RandomRange)(DC.minInitialRotation, DC.maxInitialRotation)
    }

    function jD(CC, DC) {
      CC._properties.currentAngularSpeedGradient = DC._angularSpeedGradients[0], CC.angularSpeed = CC._properties.currentAngularSpeedGradient.getFactor(), CC._properties.currentAngularSpeed1 = CC.angularSpeed, DC._angularSpeedGradients.length > 1 ? CC._properties.currentAngularSpeed2 = DC._angularSpeedGradients[1].getFactor() : CC._properties.currentAngularSpeed2 = CC._properties.currentAngularSpeed1, CC.angle = (0, kC.RandomRange)(DC.minInitialRotation, DC.maxInitialRotation)
    }

    function SD(CC, DC) {
      CC._properties.initialStartSpriteCellId = DC.startSpriteCellID, CC._properties.initialEndSpriteCellId = DC.endSpriteCellID, CC._properties.initialSpriteCellLoop = DC.spriteCellLoop
    }

    function BD(CC, DC) {
      CC.previousItem = DC.previousItem, CC.nextItem = DC, DC.previousItem && (DC.previousItem.nextItem = CC), DC.previousItem = CC
    }

    function sD(CC, DC) {
      CC.previousItem = DC, CC.nextItem = DC.nextItem, DC.nextItem && (DC.nextItem.previousItem = CC), DC.nextItem = CC
    }

    function ZD(CC) {
      CC.previousItem && (CC.previousItem.nextItem = CC.nextItem), CC.nextItem && (CC.nextItem.previousItem = CC.previousItem)
    }
    var UD = lC(42910);
    class TD extends nC {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(CC) {
        this._startDirectionFunction !== CC && (this._startDirectionFunction = CC, this._directionCreation.process = CC ? CD : pC)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(CC) {
        this._startPositionFunction !== CC && (this._startPositionFunction = CC, this._positionCreation.process = CC ? KD : AD)
      }
      set onDispose(CC) {
        this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
      }
      get jT() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(CC) {
        this._useRampGradients !== CC && (this._useRampGradients = CC, this._resetEffect(), CC ? (this._rampCreation = {
          process: RD,
          previousItem: null,
          nextItem: null
        }, sD(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: ED,
          previousItem: null,
          nextItem: null
        }, sD(this._remapGradientProcessing, this._gravityProcessing))) : (ZD(this._rampCreation), ZD(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(CC) {
        this._isLocal !== CC && (this._isLocal = CC, CC ? (this._isLocalCreation = {
          process: LD,
          previousItem: null,
          nextItem: null
        }, sD(this._isLocalCreation, this._positionCreation)) : ZD(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(CC) {
        this._animationSheetEnabled !== CC && (this._animationSheetEnabled = CC, CC ? (this._sheetCreation = {
          process: SD,
          previousItem: null,
          nextItem: null
        }, sD(this._sheetCreation, this._colorDeadCreation)) : ZD(this._sheetCreation), this._reset())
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[CC]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[CC] ?? this._customWrappers[0]
      }
      setCustomEffect(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[DC] = new OC.b(this._engine), this._customWrappers[DC].effect = CC, this._customWrappers[DC].drawContext && (this._customWrappers[DC].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new aC.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(CC) {
        if (this.noiseTexture !== CC) {
          if (this._noiseTexture = CC, !CC) return ZD(this._noiseCreation), void ZD(this._noiseProcessing);
          this._noiseCreation = {
            process: hD,
            previousItem: null,
            nextItem: null
          }, sD(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: kD,
            previousItem: null,
            nextItem: null
          }, sD(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          vC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        FC || (FC = !0, TC(tC.e, qC)), (0, JC.e)(), super(CC), this._emitterInverseWorldMatrix = PC.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new PC.k, this.DH = new aC.c, this.onStoppedObservable = new aC.c, this.onStartedObservable = new aC.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new bC.f(0, 0, 0, 0), this._colorDiff = new bC.f(0, 0, 0, 0), this._scaledGravity = PC.k.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = CC => {}, this.recycleParticle = CC => {
          const DC = this._particles.pop();
          DC !== CC && DC.copyTo(CC), DC.metadata = null, this._stockParticles.push(DC)
        }, this._createParticle = () => {
          let CC;
          return 0 !== this._stockParticles.length ? (CC = this._stockParticles.pop(), CC._reset()) : CC = new uC(this), this._prepareParticle(CC), CC
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = DC, this._epsilon = KC, lC && "Scene" !== lC.getClassName() ? (this._engine = lC, this.defaultProjectionMatrix = PC.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = lC || LC.b.LastCreatedScene, this._engine = this._scene.eQ(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.KU.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: nD,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: AD,
          previousItem: null,
          nextItem: null
        }, sD(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: pC,
          previousItem: null,
          nextItem: null
        }, sD(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: wD,
          previousItem: null,
          nextItem: null
        }, sD(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: rD,
          previousItem: null,
          nextItem: null
        }, sD(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: uD,
          previousItem: null,
          nextItem: null
        }, sD(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: mC,
          previousItem: null,
          nextItem: null
        }, sD(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: fC,
          previousItem: null,
          nextItem: null
        }, sD(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, vC || (this._colorProcessing = {
          process: zC,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: NC,
          previousItem: null,
          nextItem: null
        }, sD(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: PD,
          previousItem: null,
          nextItem: null
        }, sD(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: vD,
          previousItem: null,
          nextItem: null
        }, sD(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: QD,
          previousItem: null,
          nextItem: null
        }, sD(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = AC, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new OC.b(this._engine)
        }, this._customWrappers[0].effect = oC, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new cC.b, this.updateFunction = CC => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((CC => {
            this._noiseTextureData = CC
          })));
          const DC = CC === this._particles;
          for (let lC = 0; lC < CC.length; lC++) {
            const oC = CC[lC];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const aC = oC.age;
            if (oC.age += this._tempScaledUpdateSpeed, oC.age > oC.lifeTime) {
              const CC = oC.age - aC,
                DC = oC.lifeTime - aC;
              this._tempScaledUpdateSpeed = DC * this._tempScaledUpdateSpeed / CC, oC.age = oC.lifeTime
            }
            this._ratio = oC.age / oC.lifeTime, oC._properties.directionScale = this._tempScaledUpdateSpeed;
            let PC = this._updateQueueStart;
            for (; PC;) PC.process(oC, this), PC = PC.nextItem;
            if (this._isAnimationSheetEnabled && !vC && oC.updateCellIndex(), oC._inheritParticleInfoToSubEmitters(), oC.age >= oC.lifeTime) {
              if (this._emitFromParticle(oC), oC._properties.attachedSubEmitters) {
                for (const CC of oC._properties.attachedSubEmitters) CC.particleSystem.disposeOnStop = !0, CC.particleSystem.stop();
                oC._properties.attachedSubEmitters = null
              }
              this.recycleParticle(oC), DC && lC--
            } else;
          }
        }
      }
      serialize(CC) {
        throw new Error("Method not implemented.")
      }
      clone(CC, DC) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = xD : this._lifeTimeCreation.process = nD
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: iD,
          previousItem: null,
          nextItem: null
        }, sD(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (ZD(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(CC) {
        this.targetStopDuration !== CC && (this._targetStopDuration = CC, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(CC, DC, lC) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, CC, DC, lC), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(CC) {
        return this._removeFactorGradient(this._lifeTimeGradients, CC), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(CC, DC, lC) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = yD, this._sizeGradientProcessing = {
          process: XD,
          previousItem: null,
          nextItem: null
        }, BD(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, CC, DC, lC), this
      }
      removeSizeGradient(CC) {
        return this._removeFactorGradient(this._sizeGradients, CC), 0 === this._sizeGradients?.length && (ZD(this._sizeGradientProcessing), this._sizeCreation.process = rD), this
      }
      addColorRemapGradient(CC, DC, lC) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, CC, DC, lC), this
      }
      removeColorRemapGradient(CC) {
        return this._removeFactorGradient(this._colorRemapGradients, CC), this
      }
      addAlphaRemapGradient(CC, DC, lC) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, CC, DC, lC), this
      }
      removeAlphaRemapGradient(CC) {
        return this._removeFactorGradient(this._alphaRemapGradients, CC), this
      }
      addAngularSpeedGradient(CC, DC, lC) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = jD, this._angularSpeedGradientProcessing = {
          process: YC,
          previousItem: null,
          nextItem: null
        }, BD(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, CC, DC, lC), this
      }
      removeAngularSpeedGradient(CC) {
        return this._removeFactorGradient(this._angularSpeedGradients, CC), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = uD, ZD(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(CC, DC, lC) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: DD,
          previousItem: null,
          nextItem: null
        }, sD(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: oD,
          previousItem: null,
          nextItem: null
        }, BD(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, CC, DC, lC), this
      }
      removeVelocityGradient(CC) {
        return this._removeFactorGradient(this._velocityGradients, CC), 0 === this._velocityGradients?.length && (ZD(this._velocityCreation), ZD(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(CC, DC, lC) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: lD,
          previousItem: null,
          nextItem: null
        }, sD(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: aD,
          previousItem: null,
          nextItem: null
        }, sD(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, CC, DC, lC), this
      }
      removeLimitVelocityGradient(CC) {
        return this._removeFactorGradient(this._limitVelocityGradients, CC), 0 === this._limitVelocityGradients?.length && (ZD(this._limitVelocityCreation), ZD(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(CC, DC, lC) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: bD,
          previousItem: null,
          nextItem: null
        }, BD(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: cD,
          previousItem: null,
          nextItem: null
        }, BD(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, CC, DC, lC), this
      }
      removeDragGradient(CC) {
        return this._removeFactorGradient(this._dragGradients, CC), 0 === this._dragGradients?.length && (ZD(this._dragCreation), ZD(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(CC, DC, lC) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, CC, DC, lC), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(CC) {
        return this._removeFactorGradient(this._startSizeGradients, CC), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const CC = new Uint8Array(4 * this._rawTextureWidth),
          DC = bC.j.Color3[0];
        for (let lC = 0; lC < this._rawTextureWidth; lC++) {
          const aC = lC / this._rawTextureWidth;
          oC.n.GetCurrentGradient(aC, this._rampGradients, ((oC, aC, PC) => {
            bC.e.LerpToRef(oC.color, aC.color, PC, DC), CC[4 * lC] = 255 * DC.r, CC[4 * lC + 1] = 255 * DC.g, CC[4 * lC + 2] = 255 * DC.b, CC[4 * lC + 3] = 255
          }))
        }
        this._rampGradientsTexture = KC.b.CreateRGBATexture(CC, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((CC, DC) => CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(CC, DC) {
        this._rampGradients || (this._rampGradients = []);
        const lC = new oC.f(CC, DC);
        return this._rampGradients.push(lC), this._syncRampGradientTexture(), this
      }
      removeRampGradient(CC) {
        return this._removeGradientAndTexture(CC, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(CC, DC, lC) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = GC, this._colorProcessing.process = gC);
        const aC = new oC.e(CC, DC, lC);
        return this._colorGradients.push(aC), this._colorGradients.sort(((CC, DC) => CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0)), this
      }
      removeColorGradient(CC) {
        if (!this._colorGradients) return this;
        let DC = 0;
        for (const lC of this._colorGradients) {
          if (lC.gradient === CC) {
            this._colorGradients.splice(DC, 1);
            break
          }
          DC++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = mC, this._colorProcessing.process = zC), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const CC of this._drawWrappers)
            if (CC)
              for (const DC of CC) DC?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(CC, DC, lC, oC, aC) {
        return aC[4 * (((CC = .5 * Math.abs(CC) + .5) * lC % lC | 0) + ((DC = .5 * Math.abs(DC) + .5) * oC % oC | 0) * lC)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const CC = this._engine,
          DC = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * DC), this._vertexBuffer = new AC.b(CC, this._vertexData, !0, DC);
        let lC = 0;
        const oC = this._vertexBuffer.createVertexBuffer(AC.l.PositionKind, lC, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[AC.l.PositionKind] = oC, lC += 3;
        const aC = this._vertexBuffer.createVertexBuffer(AC.l.ColorKind, lC, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[AC.l.ColorKind] = aC, lC += 4;
        const PC = this._vertexBuffer.createVertexBuffer("angle", lC, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = PC, lC += 1;
        const KC = this._vertexBuffer.createVertexBuffer("size", lC, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = KC, lC += 2, this._isAnimationSheetEnabled) {
          const CC = this._vertexBuffer.createVertexBuffer("cellIndex", lC, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = CC, lC += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const CC = this._vertexBuffer.createVertexBuffer("direction", lC, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = CC, lC += 3
        }
        if (this._useRampGradients) {
          const CC = this._vertexBuffer.createVertexBuffer("remapData", lC, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = CC, lC += 4
        }
        let LC;
        if (this._useInstancing) {
          const DC = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new AC.b(CC, DC, !1, 2), LC = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else LC = this._vertexBuffer.createVertexBuffer("offset", lC, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = LC, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const CC = [],
          DC = [];
        let lC = 0;
        for (let oC = 0; oC < this._capacity; oC++) CC.push(lC), CC.push(lC + 1), CC.push(lC + 2), CC.push(lC), CC.push(lC + 2), CC.push(lC + 3), DC.push(lC, lC + 1, lC + 1, lC + 2, lC + 2, lC + 3, lC + 3, lC, lC, lC + 3), lC += 4;
        this._indexBuffer = this._engine.createIndexBuffer(CC), this._linesIndexBuffer = this._engine.createIndexBuffer(DC)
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (CC) return this.startDelay = CC, void setTimeout((() => {
          this.start(0)
        }), CC);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const CC = this.noiseTexture;
          if (CC && CC.onGeneratedObservable) CC.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let DC = 0; DC < this.preWarmCycles; DC++) this.animate(!0), CC.render()
            }))
          }));
          else
            for (let DC = 0; DC < this.preWarmCycles; DC++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(CC))
      }
      _postStop(CC) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(CC, DC, lC, oC) {
        let aC = CC * this._vertexBufferSize;
        const AC = PC.g.tQ[0].mF(this._scene?.floatingOriginOffset || PC.k.ZeroReadOnly);
        if (this._vertexData[aC++] = DC.position.x + this.worldOffset.x - AC.x, this._vertexData[aC++] = DC.position.y + this.worldOffset.y - AC.y, this._vertexData[aC++] = DC.position.z + this.worldOffset.z - AC.z, this._vertexData[aC++] = DC.color.r, this._vertexData[aC++] = DC.color.g, this._vertexData[aC++] = DC.color.b, this._vertexData[aC++] = DC.color.a, this._vertexData[aC++] = DC.angle, this._vertexData[aC++] = DC.scale.x * DC.size, this._vertexData[aC++] = DC.scale.y * DC.size, this._isAnimationSheetEnabled && (this._vertexData[aC++] = DC.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[aC++] = DC.direction.x, this._vertexData[aC++] = DC.direction.y, this._vertexData[aC++] = DC.direction.z);
        else if (DC._properties.initialDirection) {
          let CC = DC._properties.initialDirection;
          this.isLocal && (PC.k.TransformNormalToRef(CC, this._emitterWorldMatrix, PC.g.tQ[0]), CC = PC.g.tQ[0]), 0 === CC.x && 0 === CC.z && (CC.x = .001), this._vertexData[aC++] = CC.x, this._vertexData[aC++] = CC.y, this._vertexData[aC++] = CC.z
        } else {
          let CC = DC.direction;
          this.isLocal && (PC.k.TransformNormalToRef(CC, this._emitterWorldMatrix, PC.g.tQ[0]), CC = PC.g.tQ[0]), 0 === CC.x && 0 === CC.z && (CC.x = .001), this._vertexData[aC++] = CC.x, this._vertexData[aC++] = CC.y, this._vertexData[aC++] = CC.z
        }
        this._useRampGradients && DC.remapData && (this._vertexData[aC++] = DC.remapData.x, this._vertexData[aC++] = DC.remapData.y, this._vertexData[aC++] = DC.remapData.z, this._vertexData[aC++] = DC.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === lC ? lC = this._epsilon : 1 === lC && (lC = 1 - this._epsilon), 0 === oC ? oC = this._epsilon : 1 === oC && (oC = 1 - this._epsilon)), this._vertexData[aC++] = lC, this._vertexData[aC] = oC)
      }
      _prepareParticle(CC) {}
      _createNewOnes(CC) {
        let DC;
        for (let lC = 0; lC < CC && this._particles.length !== this._capacity; lC++) {
          DC = this._createParticle(), this._particles.push(DC);
          let CC = this._createQueueStart;
          for (; CC;) CC.process(DC, this), CC = CC.nextItem;
          DC._inheritParticleInfoToSubEmitters()
        }
      }
      _update(CC) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const CC = this.emitter;
          this._emitterWorldMatrix = CC.getWorldMatrix()
        } else {
          const CC = this.emitter;
          this._emitterWorldMatrix = PC.d.Translation(CC.x, CC.y, CC.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(CC)
      }
      static _GetAttributeNamesOrOptions() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = [AC.l.PositionKind, AC.l.ColorKind, "angle", "offset", "size"];
        return CC && oC.push("cellIndex"), DC || oC.push("direction"), lC && oC.push("remapData"), oC
      }
      static _GetEffectCreationOptions() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, VC.b)(oC), CC && oC.push("particlesInfos"), DC && oC.push("logarithmicDepthConstant"), lC && (oC.push("vFogInfos"), oC.push("vFogColor")), oC
      }
      fillDefines(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, VC.f)(this, this._scene, CC), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && CC.push("#define FOG")), this._isAnimationSheetEnabled && CC.push("#define ANIMATESHEET"), this.useLogarithmicDepth && CC.push("#define LOGARITHMICDEPTH"), DC === nC.BLENDMODE_MULTIPLY && CC.push("#define BLENDMULTIPLYMODE"), this.isLocal && CC.push("#define LOCAL"), this._useRampGradients && CC.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (CC.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            CC.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            CC.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && CC.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            CC.push("#define BILLBOARDMODE_ALL")
        }
        lC && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), CC.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(CC, DC, lC) {
        DC.push(...TD._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), CC.push(...TD._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), lC.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, WC.g)(CC, this._imageProcessingConfigurationDefines), (0, WC.e)(lC, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(CC) {
        var DC;
        const lC = this._getCustomDrawWrapper(CC);
        if (lC?.effect) return lC;
        const oC = [];
        this.fillDefines(oC, CC);
        const PC = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          AC = UD.d._PrepareStringDefines(PC, oC),
          KC = AC ? UD.d.GetConfiguration(PC) : void 0;
        let LC = this._drawWrappers[PC];
        LC || (LC = this._drawWrappers[PC] = [], 0 === PC || this._renderPassObserver || (this._renderPassObserver = ((DC = this._engine)._onReleaseRenderPassObservable ?? (DC._onReleaseRenderPassObservable = new aC.c)).add((CC => {
          const DC = this._drawWrappers[CC];
          if (DC) {
            for (const CC of DC) CC?.dispose();
            delete this._drawWrappers[CC]
          }
        }))));
        let vC = LC[CC];
        vC || (vC = new OC.b(this._engine), vC.drawContext && (vC.drawContext.useInstancing = this._useInstancing), LC[CC] = vC);
        const bC = oC.join("\n");
        if (vC.defines !== bC) {
          const CC = [],
            DC = [],
            lC = [];
          this.fillUniformsAttributesAndSamplerNames(DC, CC, lC), AC && (DC.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== KC?.defines.PREPASS_LOCAL_POSITION_INDEX && DC.push("inverseEmitterWM", "geometryWorldOffset")), vC.setEffect(this._engine.createEffect("particles", {
            attributes: CC,
            uniformsNames: DC,
            samplers: lC,
            defines: bC,
            shaderLanguage: this._shaderLanguage,
            multiTarget: AC,
            indexParameters: AC ? {
              buffersCount: KC?._mrtCount ?? 0
            } : void 0
          }, this._engine), bC)
        }
        return vC
      }
      _bindGeometryRendering(CC) {
        const DC = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          lC = UD.d.GetConfiguration(DC);
        if (!lC?._defines) return;
        CC.setFloat("objectId", 0), CC.setInt("meshBlendTag", 0);
        const oC = this._scene?.activeCamera;
        if (CC.setFloat2("cameraInfo", oC?.minZ ?? 0, oC?.maxZ ?? 1), this.isLocal && void 0 !== lC.defines.PREPASS_LOCAL_POSITION_INDEX) {
          CC.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const DC = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || PC.k.ZeroReadOnly, PC.g.tQ[0]);
          CC.setVector3("geometryWorldOffset", DC)
        }
      }
      animate() {
        let CC, DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!DC && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (DC ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) CC = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const DC = this._calculateEmitRate();
            CC = DC * this._scaledUpdateSpeed | 0, this._newPartsExcess += DC * this._scaledUpdateSpeed - CC
          }
          if (this._newPartsExcess > 1 && (CC += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? CC = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(CC), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !DC) {
            let CC = 0;
            for (let DC = 0; DC < this._particles.length; DC++) {
              const lC = this._particles[DC];
              this._appendParticleVertices(CC, lC), CC += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const CC = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  DC = this._particles.length;
                DC < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, DC * CC, this._fixedCapacityHighWaterMark * CC), this._fixedCapacityHighWaterMark = DC, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const CC = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * CC), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let CC = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const DC = this._actualFrame / this.targetStopDuration;
          oC.n.GetCurrentGradient(DC, this._emitRateGradients, ((DC, lC, oC) => {
            DC !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = lC.getFactor(), this._currentEmitRateGradient = DC), CC = (0, kC.Lerp)(this._currentEmitRate1, this._currentEmitRate2, oC)
          }))
        }
        return CC
      }
      _appendParticleVertices(CC, DC) {
        this._appendParticleVertex(CC++, DC, 0, 0), this._useInstancing || (this._appendParticleVertex(CC++, DC, 1, 0), this._appendParticleVertex(CC++, DC, 1, 1), this._appendParticleVertex(CC, DC, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !TD.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([lC.e(670).then((() => lC(65096))), lC.e(664).then((() => lC(65102)))])) : await Promise.all([lC.e(653).then((() => lC(65108))), Promise.all([lC.e(646), lC.e(679)]).then((() => lC(65113)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== nC.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(nC.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(nC.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(CC) {
        const DC = this._getWrapper(CC),
          lC = DC.effect,
          oC = this._engine;
        oC.enableEffect(DC);
        const aC = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        lC.setTexture("diffuseSampler", this.particleTexture), lC.setMatrix("view", aC);
        const AC = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (lC.setMatrix("projection", AC), this._isAnimationSheetEnabled && this.particleTexture) {
          const CC = this.particleTexture.getBaseSize();
          lC.setFloat3("particlesInfos", this.spriteCellWidth / CC.width, this.spriteCellHeight / CC.height, this.spriteCellWidth / CC.width)
        }
        if (lC.setVector2("translationPivot", this.translationPivot), lC.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const CC = this._scene.activeCamera;
          lC.setVector3("eyePosition", CC.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), lC.setTexture("rampSampler", this._rampGradientsTexture));
        const KC = lC.defines;
        this._scene && ((0, VC.c)(lC, this, this._scene), this.applyFog && (0, HC.i)(this._scene, void 0, lC)), KC.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (aC.invertToRef(PC.g.Matrix[0]), lC.setMatrix("invView", PC.g.Matrix[0])), lC._multiTarget && this._bindGeometryRendering(lC), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? oC.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, lC) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, lC)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? oC.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, lC) : oC.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, lC), this.useLogarithmicDepth && this._scene && (0, HC.u)(KC, lC, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(lC), this._setEngineBasedOnBlendMode(CC), lC._multiTarget && UD.d._BindZeroAlphaDiscard(oC, lC);
        let LC = !1;
        try {
          UD.d._BindAttachmentsForEffect(oC, lC) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(lC), this._useInstancing ? this._scene?.forceWireframe ? oC.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : oC.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? oC.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : oC.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), LC = !0)
        } finally {
          UD.d._RestoreAttachments(oC)
        }
        return LC ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const CC = this._engine;
        let DC;
        return CC.setState && (CC.setState(!1), this.forceDepthWrite && CC.setDepthWrite(!0)), DC = this.blendMode === nC.BLENDMODE_MULTIPLYADD ? this._render(nC.BLENDMODE_MULTIPLY) + this._render(nC.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), DC
      }
      _onDispose() {}
      dispose() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), CC && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), CC && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(DC, lC), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const CC = this._scene.KU.indexOf(this);
          CC > -1 && this._scene.KU.splice(CC, 1), this._scene._activeParticleSystems.dispose()
        }
        this.DH.notifyObservers(this), this.DH.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    TD.ForceGLSL = !1;
    var dD, MD = lC(39182);
    ! function(CC) {
      CC[CC.ATTACHED = 0] = "ATTACHED", CC[CC.END = 1] = "END"
    }(dD || (dD = {}));
    class ID {
      constructor(CC) {
        if (this.particleSystem = CC, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !CC.emitter || !CC.emitter.dispose) {
          const DC = (0, MD.e)("BABYLON.AbstractMesh");
          CC.emitter = new DC("SubemitterSystemEmitter", CC.YV()), CC._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let CC = this.particleSystem.emitter;
        if (CC) {
          if (CC instanceof PC.k) CC = CC.clone();
          else if (-1 !== CC.getClassName().indexOf("Mesh")) {
            CC = new((0, MD.e)("BABYLON.Mesh"))("", CC.YV()), CC.isVisible = !1
          }
        } else CC = new PC.k;
        const DC = new ID(this.particleSystem.clone(this.particleSystem.name, CC));
        return DC.particleSystem.name += "Clone", DC.type = this.type, DC.inheritDirection = this.inheritDirection, DC.inheritedVelocityAmount = this.inheritedVelocityAmount, DC.particleSystem._disposeEmitterOnDispose = !0, DC.particleSystem.disposeOnStop = !0, DC
      }
      serialize() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = {};
        return DC.type = this.type, DC.inheritDirection = this.inheritDirection, DC.inheritedVelocityAmount = this.inheritedVelocityAmount, DC.particleSystem = this.particleSystem.serialize(CC), DC
      }
      static _ParseParticleSystem(CC, DC, lC) {
        throw (0, eC.l)("ParseParticle")
      }
      static Parse(CC, DC, lC) {
        const oC = CC.particleSystem,
          aC = new ID(ID._ParseParticleSystem(oC, DC, lC, !0));
        return aC.type = CC.type, aC.inheritDirection = CC.inheritDirection, aC.inheritedVelocityAmount = CC.inheritedVelocityAmount, aC.particleSystem._isSubEmitter = !0, aC
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var eD = lC(42421),
      qD = lC(42557);
    const tD = () => {};
    class FD {
      constructor() {
        this.particlePositionGenerator = tD, this.particleDestinationGenerator = tD, this.particleDirectionGenerator = tD
      }
      startDirectionFunction(CC, DC, lC, oC) {
        const aC = PC.g.tQ[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== tD) this.particleDirectionGenerator(-1, lC, aC);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== tD) {
          this.particleDestinationGenerator(-1, lC, aC);
          const CC = PC.g.tQ[1];
          aC.subtractToRef(lC.position, CC), CC.scaleToRef(1 / lC.lifeTime, aC)
        } else aC.set(0, 0, 0);
        oC ? DC.mF(aC) : PC.k.TransformNormalToRef(aC, CC, DC)
      }
      startPositionFunction(CC, DC, lC, oC) {
        const aC = PC.g.tQ[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== tD ? this.particlePositionGenerator(-1, lC, aC) : aC.set(0, 0, 0), oC ? DC.mF(aC) : PC.k.TransformCoordinatesToRef(aC, CC, DC)
      }
      clone() {
        const CC = new FD;
        return hC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {}
      buildUniformLayout(CC) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.particlePositionGenerator = this.particlePositionGenerator, CC.particleDestinationGenerator = this.particleDestinationGenerator, CC
      }
      parse(CC) {
        CC.particlePositionGenerator && (this.particlePositionGenerator = CC.particlePositionGenerator), CC.particleDestinationGenerator && (this.particleDestinationGenerator = CC.particleDestinationGenerator)
      }
    }
    const JD = PC.k.Zero(),
      OD = PC.k.Zero(),
      VD = PC.k.Zero();
    class HD {
      constructor() {
        this.strength = 0, this.position = PC.k.Zero()
      }
      _processParticle(CC, DC) {
        this.position.subtractToRef(CC.position, JD);
        const lC = JD.lengthSquared() + 1;
        JD.normalize().scaleToRef(this.strength / lC, OD), OD.scaleToRef(DC._tempScaledUpdateSpeed, VD), CC.direction.addInPlace(VD)
      }
      serialize() {
        return {
          position: this.position.OaC(),
          strength: this.strength
        }
      }
    }
    const WD = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class mD extends TD {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = CC => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const DC = Math.floor(Math.random() * this._subEmitters.length);
          for (const lC of this._subEmitters[DC])
            if (1 === lC.type) {
              const DC = lC.clone();
              CC._inheritParticleInfoToSubEmitter(DC), DC.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(DC.particleSystem), DC.particleSystem.start()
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
      set flowMap(CC) {
        this._flowMap !== CC && (this._flowMap = CC, this._flowMapUpdate && (ZD(this._flowMapUpdate), this._flowMapUpdate = null), CC && (this._flowMapUpdate = {
          process: CC => {
            const DC = this.YV()?.getTransformMatrix();
            this._flowMap._processParticle(CC, this.flowMapStrength * this._tempScaledUpdateSpeed, DC)
          },
          previousItem: null,
          nextItem: null
        }, sD(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(CC) {
        super.addAttractor(CC), 1 === this._attractors.length && (this._attractorUpdate = {
          process: CC => {
            for (const DC of this._attractors) DC._processParticle(CC, this)
          },
          previousItem: null,
          nextItem: null
        }, sD(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(CC) {
        super.removeAttractor(CC), 0 === this._attractors.length && this._attractorUpdate && ZD(this._attractorUpdate)
      }
      start() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(CC)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const CC of this.subEmitters) CC instanceof mD ? this._subEmitters.push([new ID(CC)]) : CC instanceof ID ? this._subEmitters.push([CC]) : CC instanceof Array && this._subEmitters.push(CC)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const CC of this.activeSubSystems) CC.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const CC = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== CC && this._rootParticleSystem.activeSubSystems.splice(CC, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(CC) {
        CC && this._stopSubEmitters()
      }
      _prepareParticle(CC) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const DC = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          CC._properties.attachedSubEmitters = [];
          for (const lC of DC)
            if (0 === lC.type) {
              const DC = lC.clone();
              CC._properties.attachedSubEmitters.push(DC), DC.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), CC && this.particles)
          for (const lC of this.particles)
            if (lC._properties.attachedSubEmitters)
              for (let CC = lC._properties.attachedSubEmitters.length - 1; CC >= 0; CC -= 1) lC._properties.attachedSubEmitters[CC].dispose();
        if (DC && this.activeSubSystems)
          for (let lC = this.activeSubSystems.length - 1; lC >= 0; lC -= 1) this.activeSubSystems[lC].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let CC = 0; CC < this._subEmitters.length; CC++)
            for (const DC of this._subEmitters[CC]) DC.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(CC, DC, lC, oC) {
        let aC;
        aC = lC instanceof eD.c ? null : lC;
        const AC = (0, MD.e)("BABYLON.Texture");
        if (AC && aC)
          if (CC.texture) DC.particleTexture = AC.Parse(CC.texture, aC, oC);
          else if (CC.textureName) {
          const lC = CC.textureSettings;
          if (DC.particleTexture = new AC(oC + CC.textureName, aC, !1, void 0 === CC.invertY || CC.invertY, lC ? lC.samplingMode : void 0), DC.particleTexture.name = CC.textureName, lC) {
            const CC = DC.particleTexture;
            for (const DC of WD) void 0 !== lC[DC] && (CC[DC] = lC[DC])
          }
        }
        if (CC.emitterId || 0 === CC.emitterId || void 0 !== CC.emitter ? (CC.emitterId || 0 === CC.emitterId) && aC ? (DC.emitter = aC.getLastMeshById(CC.emitterId), DC.emitter || (DC.emitter = PC.k.Zero())) : DC.emitter = PC.k.FromArray(CC.emitter) : DC.emitter = PC.k.Zero(), DC.isLocal = !!CC.isLocal, void 0 !== CC.renderingGroupId && (DC.renderingGroupId = CC.renderingGroupId), void 0 !== CC.isBillboardBased && (DC.isBillboardBased = CC.isBillboardBased), void 0 !== CC.billboardMode && (DC.billboardMode = CC.billboardMode), void 0 !== CC.useLogarithmicDepth && (DC.useLogarithmicDepth = CC.useLogarithmicDepth), CC.animations) {
          for (let lC = 0; lC < CC.animations.length; lC++) {
            const oC = CC.animations[lC],
              aC = (0, MD.e)("BABYLON.Animation");
            aC && DC.animations.push(aC.Parse(oC))
          }
          DC.beginAnimationOnStart = CC.beginAnimationOnStart, DC.beginAnimationFrom = CC.beginAnimationFrom, DC.beginAnimationTo = CC.beginAnimationTo, DC.beginAnimationLoop = CC.beginAnimationLoop
        }
        if (CC.autoAnimate && aC && aC.beginAnimation(DC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), DC.startDelay = 0 | CC.startDelay, DC.minAngularSpeed = CC.minAngularSpeed, DC.maxAngularSpeed = CC.maxAngularSpeed, DC.minSize = CC.minSize, DC.maxSize = CC.maxSize, CC.minScaleX && (DC.minScaleX = CC.minScaleX, DC.maxScaleX = CC.maxScaleX, DC.minScaleY = CC.minScaleY, DC.maxScaleY = CC.maxScaleY), void 0 !== CC.preWarmCycles && (DC.preWarmCycles = CC.preWarmCycles, DC.preWarmStepOffset = CC.preWarmStepOffset), void 0 !== CC.minInitialRotation && (DC.minInitialRotation = CC.minInitialRotation, DC.maxInitialRotation = CC.maxInitialRotation), DC.minLifeTime = CC.minLifeTime, DC.maxLifeTime = CC.maxLifeTime, DC.minEmitPower = CC.minEmitPower, DC.maxEmitPower = CC.maxEmitPower, DC.emitRate = CC.emitRate, DC.gravity = PC.k.FromArray(CC.gravity), CC.noiseStrength && (DC.noiseStrength = PC.k.FromArray(CC.noiseStrength)), DC.color1 = bC.f.FromArray(CC.color1), DC.color2 = bC.f.FromArray(CC.color2), DC.colorDead = bC.f.FromArray(CC.colorDead), DC.updateSpeed = CC.updateSpeed, DC.targetStopDuration = CC.targetStopDuration, DC.blendMode = CC.blendMode, CC.colorGradients)
          for (const PC of CC.colorGradients) DC.addColorGradient(PC.gradient, bC.f.FromArray(PC.color1), PC.color2 ? bC.f.FromArray(PC.color2) : void 0);
        if (CC.rampGradients) {
          for (const lC of CC.rampGradients) DC.addRampGradient(lC.gradient, bC.e.FromArray(lC.color));
          DC.useRampGradients = CC.useRampGradients
        }
        if (CC.colorRemapGradients)
          for (const PC of CC.colorRemapGradients) DC.addColorRemapGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.alphaRemapGradients)
          for (const PC of CC.alphaRemapGradients) DC.addAlphaRemapGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.sizeGradients)
          for (const PC of CC.sizeGradients) DC.addSizeGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.angularSpeedGradients)
          for (const PC of CC.angularSpeedGradients) DC.addAngularSpeedGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.velocityGradients)
          for (const PC of CC.velocityGradients) DC.addVelocityGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.dragGradients)
          for (const PC of CC.dragGradients) DC.addDragGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.emitRateGradients)
          for (const PC of CC.emitRateGradients) DC.addEmitRateGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.startSizeGradients)
          for (const PC of CC.startSizeGradients) DC.addStartSizeGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.lifeTimeGradients)
          for (const PC of CC.lifeTimeGradients) DC.addLifeTimeGradient(PC.gradient, void 0 !== PC.factor1 ? PC.factor1 : PC.factor, PC.factor2);
        if (CC.limitVelocityGradients) {
          for (const lC of CC.limitVelocityGradients) DC.addLimitVelocityGradient(lC.gradient, void 0 !== lC.factor1 ? lC.factor1 : lC.factor, lC.factor2);
          DC.limitVelocityDamping = CC.limitVelocityDamping
        }
        if (CC.noiseTexture && aC) {
          const lC = (0, MD.e)("BABYLON.ProceduralTexture");
          DC.noiseTexture = lC.Parse(CC.noiseTexture, aC, oC)
        }
        let KC;
        if (CC.particleEmitterType) {
          switch (CC.particleEmitterType.type) {
            case "SphereParticleEmitter":
              KC = new yC;
              break;
            case "SphereDirectedParticleEmitter":
              KC = new iC;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              KC = new RC;
              break;
            case "ConeDirectedParticleEmitter":
              KC = new EC;
              break;
            case "CylinderParticleEmitter":
              KC = new XC.e;
              break;
            case "CylinderDirectedParticleEmitter":
              KC = new XC.d;
              break;
            case "HemisphericParticleEmitter":
              KC = new rC;
              break;
            case "PointParticleEmitter":
              KC = new QC;
              break;
            case "MeshParticleEmitter":
              KC = new xC;
              break;
            case "CustomParticleEmitter":
              KC = new FD;
              break;
            default:
              KC = new cC.b
          }
          KC.parse(CC.particleEmitterType, aC)
        } else KC = new cC.b, KC.parse(CC, aC);
        DC.particleEmitterType = KC, DC.startSpriteCellID = CC.startSpriteCellID, DC.endSpriteCellID = CC.endSpriteCellID, DC.spriteCellLoop = CC.spriteCellLoop ?? !0, DC.spriteCellWidth = CC.spriteCellWidth, DC.spriteCellHeight = CC.spriteCellHeight, DC.spriteCellChangeSpeed = CC.spriteCellChangeSpeed, DC.spriteRandomStartCell = CC.spriteRandomStartCell, DC.disposeOnStop = CC.disposeOnStop ?? !1, DC.manualEmitCount = CC.manualEmitCount ?? -1
      }
      static Parse(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aC = arguments.length > 4 ? arguments[4] : void 0;
        const AC = CC.name;
        let KC, LC, vC = null,
          cC = null;
        if (DC instanceof eD.c ? KC = DC : (LC = DC, KC = LC.eQ()), CC.customShader && (0, eC.e)(KC.createEffectForParticles)) {
          cC = CC.customShader;
          const DC = cC.shaderOptions.defines.length > 0 ? cC.shaderOptions.defines.join("\n") : "";
          vC = KC.createEffectForParticles(cC.shaderPath.fragmentElement, cC.shaderOptions.uniforms, cC.shaderOptions.samplers, DC)
        }
        const hC = new mD(AC, aC || CC.mc, DC, vC, CC.isAnimationSheetEnabled);
        if (hC.customShader = cC, hC._rootUrl = lC, CC.id && (hC.id = CC.id), CC.subEmitters) {
          hC.subEmitters = [];
          for (const oC of CC.subEmitters) {
            const CC = [];
            for (const aC of oC) CC.push(ID.Parse(aC, DC, lC));
            hC.subEmitters.push(CC)
          }
        }
        if (CC.attractors)
          for (const bC of CC.attractors) {
            const CC = new HD;
            CC.position = PC.k.FromArray(bC.position), CC.strength = bC.strength, hC.addAttractor(CC)
          }
        return mD._Parse(CC, hC, DC, lC), CC.textureMask && (hC.textureMask = bC.f.FromArray(CC.textureMask)), CC.worldOffset && (hC.worldOffset = PC.k.FromArray(CC.worldOffset)), CC.preventAutoStart && (hC.preventAutoStart = CC.preventAutoStart), CC.metadata && (hC.metadata = CC.metadata), oC || hC.preventAutoStart || hC.start(), hC
      }
      serialize() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = {};
        if (mD._Serialize(DC, this, CC), DC.textureMask = this.textureMask.OaC(), DC.customShader = this.customShader, DC.preventAutoStart = this.preventAutoStart, DC.worldOffset = this.worldOffset.OaC(), this.metadata && (DC.metadata = this.metadata), this.subEmitters) {
          DC.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const lC of this._subEmitters) {
            const oC = [];
            for (const DC of lC) DC.particleSystem.doNotSerialize || oC.push(DC.serialize(CC));
            DC.subEmitters.push(oC)
          }
        }
        if (this._attractors && this._attractors.length) {
          DC.attractors = [];
          for (const CC of this._attractors) DC.attractors.push(CC.serialize())
        }
        return DC
      }
      static _Serialize(CC, DC, lC) {
        if (CC.name = DC.name, CC.id = DC.id, CC.mc = DC.getCapacity(), CC.disposeOnStop = DC.disposeOnStop, CC.manualEmitCount = DC.manualEmitCount, DC.emitter.position) {
          const lC = DC.emitter;
          CC.emitterId = lC.id
        } else {
          const lC = DC.emitter;
          CC.emitter = lC.OaC()
        }
        if (DC.particleEmitterType && (CC.particleEmitterType = DC.particleEmitterType.serialize()), DC.particleTexture)
          if (lC) CC.texture = DC.particleTexture.serialize();
          else {
            const lC = DC.particleTexture;
            CC.textureName = DC.particleTexture.name, CC.invertY = !!lC._invertY;
            const oC = {};
            for (const CC of WD) oC[CC] = lC[CC];
            oC.samplingMode = lC.samplingMode, CC.textureSettings = oC
          } CC.isLocal = DC.isLocal, qD.e.AppendSerializedAnimations(DC, CC), CC.beginAnimationOnStart = DC.beginAnimationOnStart, CC.beginAnimationFrom = DC.beginAnimationFrom, CC.beginAnimationTo = DC.beginAnimationTo, CC.beginAnimationLoop = DC.beginAnimationLoop, CC.startDelay = DC.startDelay, CC.renderingGroupId = DC.renderingGroupId, CC.isBillboardBased = DC.isBillboardBased, CC.billboardMode = DC.billboardMode, CC.minAngularSpeed = DC.minAngularSpeed, CC.maxAngularSpeed = DC.maxAngularSpeed, CC.minSize = DC.minSize, CC.maxSize = DC.maxSize, CC.minScaleX = DC.minScaleX, CC.maxScaleX = DC.maxScaleX, CC.minScaleY = DC.minScaleY, CC.maxScaleY = DC.maxScaleY, CC.minEmitPower = DC.minEmitPower, CC.maxEmitPower = DC.maxEmitPower, CC.minLifeTime = DC.minLifeTime, CC.maxLifeTime = DC.maxLifeTime, CC.emitRate = DC.emitRate, CC.gravity = DC.gravity.OaC(), CC.noiseStrength = DC.noiseStrength.OaC(), CC.color1 = DC.color1.OaC(), CC.color2 = DC.color2.OaC(), CC.colorDead = DC.colorDead.OaC(), CC.updateSpeed = DC.updateSpeed, CC.targetStopDuration = DC.targetStopDuration, CC.blendMode = DC.blendMode, CC.preWarmCycles = DC.preWarmCycles, CC.preWarmStepOffset = DC.preWarmStepOffset, CC.minInitialRotation = DC.minInitialRotation, CC.maxInitialRotation = DC.maxInitialRotation, CC.startSpriteCellID = DC.startSpriteCellID, CC.spriteCellLoop = DC.spriteCellLoop, CC.endSpriteCellID = DC.endSpriteCellID, CC.spriteCellChangeSpeed = DC.spriteCellChangeSpeed, CC.spriteCellWidth = DC.spriteCellWidth, CC.spriteCellHeight = DC.spriteCellHeight, CC.spriteRandomStartCell = DC.spriteRandomStartCell, CC.isAnimationSheetEnabled = DC.isAnimationSheetEnabled, CC.useLogarithmicDepth = DC.useLogarithmicDepth;
        const oC = DC.getColorGradients();
        if (oC) {
          CC.colorGradients = [];
          for (const DC of oC) {
            const lC = {
              gradient: DC.gradient,
              color1: DC.color1.OaC()
            };
            DC.color2 ? lC.color2 = DC.color2.OaC() : lC.color2 = DC.color1.OaC(), CC.colorGradients.push(lC)
          }
        }
        const aC = DC.getRampGradients();
        if (aC) {
          CC.rampGradients = [];
          for (const DC of aC) {
            const lC = {
              gradient: DC.gradient,
              color: DC.color.OaC()
            };
            CC.rampGradients.push(lC)
          }
          CC.useRampGradients = DC.useRampGradients
        }
        const PC = DC.getColorRemapGradients();
        if (PC) {
          CC.colorRemapGradients = [];
          for (const DC of PC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.colorRemapGradients.push(lC)
          }
        }
        const AC = DC.getAlphaRemapGradients();
        if (AC) {
          CC.alphaRemapGradients = [];
          for (const DC of AC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.alphaRemapGradients.push(lC)
          }
        }
        const KC = DC.getSizeGradients();
        if (KC) {
          CC.sizeGradients = [];
          for (const DC of KC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.sizeGradients.push(lC)
          }
        }
        const LC = DC.getAngularSpeedGradients();
        if (LC) {
          CC.angularSpeedGradients = [];
          for (const DC of LC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.angularSpeedGradients.push(lC)
          }
        }
        const vC = DC.getVelocityGradients();
        if (vC) {
          CC.velocityGradients = [];
          for (const DC of vC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.velocityGradients.push(lC)
          }
        }
        const bC = DC.getDragGradients();
        if (bC) {
          CC.dragGradients = [];
          for (const DC of bC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.dragGradients.push(lC)
          }
        }
        const cC = DC.getEmitRateGradients();
        if (cC) {
          CC.emitRateGradients = [];
          for (const DC of cC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.emitRateGradients.push(lC)
          }
        }
        const hC = DC.getStartSizeGradients();
        if (hC) {
          CC.startSizeGradients = [];
          for (const DC of hC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.startSizeGradients.push(lC)
          }
        }
        const kC = DC.getLifeTimeGradients();
        if (kC) {
          CC.lifeTimeGradients = [];
          for (const DC of kC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.lifeTimeGradients.push(lC)
          }
        }
        const QC = DC.getLimitVelocityGradients();
        if (QC) {
          CC.limitVelocityGradients = [];
          for (const DC of QC) {
            const lC = {
              gradient: DC.gradient,
              factor1: DC.factor1
            };
            void 0 !== DC.factor2 ? lC.factor2 = DC.factor2 : lC.factor2 = DC.factor1, CC.limitVelocityGradients.push(lC)
          }
          CC.limitVelocityDamping = DC.limitVelocityDamping
        }
        DC.noiseTexture && (CC.noiseTexture = DC.noiseTexture.serialize())
      }
      clone(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = {
          ...this._customWrappers
        };
        let aC = null;
        const PC = this._engine;
        if ((0, eC.e)(PC.createEffectForParticles) && null != this.customShader) {
          aC = this.customShader;
          const CC = aC.shaderOptions.defines.length > 0 ? aC.shaderOptions.defines.join("\n") : "",
            DC = PC.createEffectForParticles(aC.shaderPath.fragmentElement, aC.shaderOptions.uniforms, aC.shaderOptions.samplers, CC);
          oC[0] ? oC[0].effect = DC : this.setCustomEffect(DC, 0)
        }
        const AC = this.serialize(lC),
          KC = !1 === lC && this.particleTexture ? this.particleTexture.clone() : null;
        KC && (AC.textureName = void 0);
        const LC = mD.Parse(AC, this._scene || this._engine, this._rootUrl);
        return LC.name = CC, LC.customShader = aC, LC._customWrappers = oC, KC && (LC.particleTexture = KC), void 0 === DC && (DC = this.emitter), this.noiseTexture && (LC.noiseTexture = this.noiseTexture.clone()), LC.emitter = DC, this.preventAutoStart || LC.start(), LC
      }
    }
    mD.BILLBOARDMODE_Y = 2, mD.BILLBOARDMODE_ALL = 7, mD.BILLBOARDMODE_STRETCHED = 8, mD.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let fD = !1;
    fD || (fD = !0, ID._ParseParticleSystem = mD.Parse)
  },
  54493: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      SkyMaterial: () => RC,
      _MaxColorValueForRenderTarget: () => XC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42557),
      AC = lC(39136),
      KC = lC(42837),
      LC = lC(42890),
      vC = lC(54434),
      bC = lC(43496),
      cC = lC(42639),
      hC = lC(39182),
      kC = lC(42905),
      QC = lC(42892),
      rC = lC(42880),
      yC = lC(42873);
    class iC extends KC.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function XC(CC) {
      switch (CC) {
        case vC.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case vC.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let RC = (() => {
      var CC;
      let DC, KC, vC, hC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC = LC.b,
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        OC = [],
        VC = [],
        HC = [],
        WC = [],
        mC = [],
        fC = [],
        GC = [],
        gC = [],
        zC = [],
        YC = [],
        NC = [],
        pC = [],
        CD = [],
        DD = [],
        lD = [],
        oD = [],
        aD = [],
        PD = [],
        AD = [],
        KD = [],
        LD = [];
      return CC = class extends UC {
        constructor(CC, DC) {
          super(CC, DC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, oC.k)(this, TC, 1), this.turbidity = ((0, oC.k)(this, dC), (0, oC.k)(this, MC, 10)), this.rayleigh = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, 2)), this.mieCoefficient = ((0, oC.k)(this, qC), (0, oC.k)(this, tC, .005)), this.mieDirectionalG = ((0, oC.k)(this, FC), (0, oC.k)(this, JC, .8)), this.distance = ((0, oC.k)(this, OC), (0, oC.k)(this, VC, 500)), this.inclination = ((0, oC.k)(this, HC), (0, oC.k)(this, WC, .49)), this.azimuth = ((0, oC.k)(this, mC), (0, oC.k)(this, fC, .25)), this.sunPosition = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, new AC.tQ(0, 100, 0))), this.useSunPosition = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, !1)), this.cameraOffset = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, AC.tQ.Zero())), this.up = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, AC.tQ.Up())), this.dithering = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, !1)), this.rawHdrOutput = ((0, oC.k)(this, aD), (0, oC.k)(this, PD, !1)), this.cloudiness = ((0, oC.k)(this, AD), (0, oC.k)(this, KD, 0)), this._cameraPosition = ((0, oC.k)(this, LD), AC.tQ.Zero()), this._skyOrientation = new AC.Quaternion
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
        isReadyForSubMesh(DC, lC) {
          const oC = lC._drawWrapper;
          if (this.isFrozen && oC.effect && oC._wasPreviouslyReady) return !0;
          lC.materialDefines || (lC.materialDefines = new iC);
          const aC = lC.materialDefines,
            PC = this.YV();
          if (this._isReadyForSubMesh(lC)) return !0;
          if ((0, yC.gb)(DC, PC, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, aC, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, yC.W)(DC, aC, !0, !1), aC.IMAGEPROCESSINGPOSTPROCESS !== PC.imageProcessingConfiguration.applyByPostProcess && aC.markAsMiscDirty(), aC.DITHER !== this.dithering && aC.markAsMiscDirty(), aC.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && aC.markAsMiscDirty(), aC.isDirty) {
            aC.markAsProcessed(), PC.resetCachedMaterial();
            const DC = new QC.b;
            aC.FOG && DC.addFallback(1, "FOG"), aC.IMAGEPROCESSINGPOSTPROCESS = PC.imageProcessingConfiguration.applyByPostProcess, aC.DITHER = this.dithering, aC.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const oC = [bC.d.PositionKind];
            aC.VERTEXCOLOR && oC.push(bC.d.ColorKind);
            const AC = "sky",
              KC = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, rC.b)(KC);
            const LC = aC.toString();
            lC.setEffect(PC.eQ().createEffect(AC, {
              attributes: oC,
              uniformsNames: KC,
              uniformBuffersNames: [],
              samplers: [],
              defines: LC,
              fallbacks: DC,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: CC._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, PC.eQ()), aC, this._materialContext)
          }
          return !(!lC.effect || !lC.effect.isReady()) && (aC._renderId = PC.getRenderId(), oC._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(CC, DC, lC) {
          const oC = this.YV(),
            aC = lC.materialDefines;
          if (!aC) return;
          const PC = lC.effect;
          if (!PC) return;
          this._activeEffect = PC, this.bindOnlyWorldMatrix(CC), this._activeEffect.setMatrix("viewProjection", oC.getTransformMatrix()), this._mustRebind(oC, PC, lC) && ((0, rC.c)(PC, this, oC), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, yC.u)(aC, PC, oC)), oC.fogEnabled && DC.applyFog && oC.fogMode !== cC.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", oC.getViewMatrix()), (0, yC.i)(oC, DC, this._activeEffect, this.rawHdrOutput);
          const KC = oC.activeCamera;
          if (KC) {
            const CC = KC.getWorldMatrix();
            this._cameraPosition.x = CC.m[12], this._cameraPosition.y = CC.m[13], this._cameraPosition.z = CC.m[14], this._activeEffect.setVector3("cameraPosition", AC.TmpVectors.tQ[0].mF(this._cameraPosition).fKC(oC.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const CC = oC.eQ()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", XC(CC?.texture?.type))
          }
          if (!this.useSunPosition) {
            const CC = Math.PI * (this.inclination - .5),
              DC = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(DC) * Math.cos(CC), this.sunPosition.y = this.distance * Math.sin(-CC), this.sunPosition.z = this.distance * Math.sin(DC) * Math.cos(CC), AC.Quaternion.FromUnitVectorsToRef(AC.tQ.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(DC, this._activeEffect, lC)
        }
        getAnimatables() {
          return []
        }
        dispose(CC) {
          super.dispose(CC)
        }
        clone(DC) {
          return PC.e.Clone((() => new CC(DC, this.YV())), this)
        }
        serialize() {
          const CC = super.serialize();
          return CC.customType = "BABYLON.SkyMaterial", CC
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(DC, lC, oC) {
          return PC.e.Parse((() => new CC(DC.name, lC)), DC, lC, oC)
        }
      }, (() => {
        const lC = "function" === typeof Symbol && Symbol.metadata ? Object.create(UC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, aC.J)()], KC = [(0, aC.J)()], vC = [(0, aC.J)()], hC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.F)()], uC = [(0, aC.J)()], jC = [(0, aC.F)()], SC = [(0, aC.F)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: CC => "luminance" in CC,
            get: CC => CC.luminance,
            set: (CC, DC) => {
              CC.luminance = DC
            }
          },
          metadata: lC
        }, TC, dC), (0, oC.g)(null, null, KC, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: CC => "turbidity" in CC,
            get: CC => CC.turbidity,
            set: (CC, DC) => {
              CC.turbidity = DC
            }
          },
          metadata: lC
        }, MC, IC), (0, oC.g)(null, null, vC, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: CC => "rayleigh" in CC,
            get: CC => CC.rayleigh,
            set: (CC, DC) => {
              CC.rayleigh = DC
            }
          },
          metadata: lC
        }, eC, qC), (0, oC.g)(null, null, hC, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: CC => "mieCoefficient" in CC,
            get: CC => CC.mieCoefficient,
            set: (CC, DC) => {
              CC.mieCoefficient = DC
            }
          },
          metadata: lC
        }, tC, FC), (0, oC.g)(null, null, RC, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: CC => "mieDirectionalG" in CC,
            get: CC => CC.mieDirectionalG,
            set: (CC, DC) => {
              CC.mieDirectionalG = DC
            }
          },
          metadata: lC
        }, JC, OC), (0, oC.g)(null, null, EC, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: CC => "distance" in CC,
            get: CC => CC.distance,
            set: (CC, DC) => {
              CC.distance = DC
            }
          },
          metadata: lC
        }, VC, HC), (0, oC.g)(null, null, xC, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: CC => "inclination" in CC,
            get: CC => CC.inclination,
            set: (CC, DC) => {
              CC.inclination = DC
            }
          },
          metadata: lC
        }, WC, mC), (0, oC.g)(null, null, nC, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: CC => "azimuth" in CC,
            get: CC => CC.azimuth,
            set: (CC, DC) => {
              CC.azimuth = DC
            }
          },
          metadata: lC
        }, fC, GC), (0, oC.g)(null, null, wC, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: CC => "sunPosition" in CC,
            get: CC => CC.sunPosition,
            set: (CC, DC) => {
              CC.sunPosition = DC
            }
          },
          metadata: lC
        }, gC, zC), (0, oC.g)(null, null, uC, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: CC => "useSunPosition" in CC,
            get: CC => CC.useSunPosition,
            set: (CC, DC) => {
              CC.useSunPosition = DC
            }
          },
          metadata: lC
        }, YC, NC), (0, oC.g)(null, null, jC, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: CC => "cameraOffset" in CC,
            get: CC => CC.cameraOffset,
            set: (CC, DC) => {
              CC.cameraOffset = DC
            }
          },
          metadata: lC
        }, pC, CD), (0, oC.g)(null, null, SC, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: CC => "up" in CC,
            get: CC => CC.up,
            set: (CC, DC) => {
              CC.up = DC
            }
          },
          metadata: lC
        }, DD, lD), (0, oC.g)(null, null, BC, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: CC => "dithering" in CC,
            get: CC => CC.dithering,
            set: (CC, DC) => {
              CC.dithering = DC
            }
          },
          metadata: lC
        }, oD, aD), (0, oC.g)(null, null, sC, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: CC => "rawHdrOutput" in CC,
            get: CC => CC.rawHdrOutput,
            set: (CC, DC) => {
              CC.rawHdrOutput = DC
            }
          },
          metadata: lC
        }, PD, AD), (0, oC.g)(null, null, ZC, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: CC => "cloudiness" in CC,
            get: CC => CC.cloudiness,
            set: (CC, DC) => {
              CC.cloudiness = DC
            }
          },
          metadata: lC
        }, KD, LD), lC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: lC
        })
      })(), CC._ShaderLoader = new kC.d((() => [lC.e(654).then((() => lC(65117))), lC.e(647).then((() => lC(65125)))]), (() => [lC.e(671).then((() => lC(65128))), lC.e(665).then((() => lC(65135)))])), CC
    })();
    (0, hC.f)("BABYLON.SkyMaterial", RC)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);