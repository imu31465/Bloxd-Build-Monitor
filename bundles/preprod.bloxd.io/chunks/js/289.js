export const id = 289;
export const ids = [289];
export const modules = {
  55010: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(42920),
      oF = pF(55013);
    class vF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = pF, this.qKF = [], this._maxBlockCapacity = jF || 64, this._selectionContent = new HF.c(1024), this._creationFunc = FF
      }
      update(FF, jF, pF) {
        oF.b._CreateBlocks(FF, jF, pF, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      ZvF(FF) {
        for (let jF = 0; jF < this.blocks.length; jF++) {
          this.blocks[jF].addEntry(FF)
        }
      }
      zB(FF) {
        for (let jF = 0; jF < this.blocks.length; jF++) {
          this.blocks[jF].removeEntry(FF)
        }
      }
      select(FF, jF) {
        this._selectionContent.reset();
        for (let pF = 0; pF < this.blocks.length; pF++) {
          this.blocks[pF].select(FF, this._selectionContent, jF)
        }
        return jF ? this._selectionContent.concat(this.qKF) : this._selectionContent.concatWithNoDuplicate(this.qKF), this._selectionContent
      }
      intersects(FF, jF, pF) {
        this._selectionContent.reset();
        for (let HF = 0; HF < this.blocks.length; HF++) {
          this.blocks[HF].intersects(FF, jF, this._selectionContent, pF)
        }
        return pF ? this._selectionContent.concat(this.qKF) : this._selectionContent.concatWithNoDuplicate(this.qKF), this._selectionContent
      }
      intersectsRay(FF) {
        this._selectionContent.reset();
        for (let jF = 0; jF < this.blocks.length; jF++) {
          this.blocks[jF].intersectsRay(FF, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.qKF), this._selectionContent
      }
    }
    vF.CreationFuncForMeshes = (FF, jF) => {
      const pF = FF.KU();
      !FF.isBlocked && pF.boundingBox.intersectsMinMax(jF.HKF, jF.pKF) && jF.entries.push(FF)
    }, vF.CreationFuncForSubMeshes = (FF, jF) => {
      FF.KU().boundingBox.intersectsMinMax(jF.HKF, jF.pKF) && jF.entries.push(FF)
    }
  },
  55013: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(39410),
      oF = pF(43101);
    class vF {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.entries = [], this.gKF = new Array, this._capacity = pF, this._depth = HF, this._maxDepth = oF, this._creationFunc = vF, this._minPoint = FF, this._maxPoint = jF, this.gKF.push(FF.clone()), this.gKF.push(jF.clone()), this.gKF.push(FF.clone()), this.gKF[2].x = jF.x, this.gKF.push(FF.clone()), this.gKF[3].y = jF.y, this.gKF.push(FF.clone()), this.gKF[4].z = jF.z, this.gKF.push(jF.clone()), this.gKF[5].z = FF.z, this.gKF.push(jF.clone()), this.gKF[6].x = FF.x, this.gKF.push(jF.clone()), this.gKF[7].y = FF.y
      }
      get Nq() {
        return this._capacity
      }
      get HKF() {
        return this._minPoint
      }
      get pKF() {
        return this._maxPoint
      }
      addEntry(FF) {
        if (this.blocks)
          for (let jF = 0; jF < this.blocks.length; jF++) {
            this.blocks[jF].addEntry(FF)
          } else this._creationFunc(FF, this), this.entries.length > this.Nq && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(FF) {
        if (this.blocks) {
          for (let jF = 0; jF < this.blocks.length; jF++) {
            this.blocks[jF].removeEntry(FF)
          }
          return
        }
        const jF = this.entries.indexOf(FF);
        jF > -1 && this.entries.splice(jF, 1)
      }
      addEntries(FF) {
        for (let jF = 0; jF < FF.length; jF++) {
          const pF = FF[jF];
          this.addEntry(pF)
        }
      }
      select(FF, jF, pF) {
        if (oF.d.IsInFrustum(this.gKF, FF)) {
          if (this.blocks) {
            for (let HF = 0; HF < this.blocks.length; HF++) {
              this.blocks[HF].select(FF, jF, pF)
            }
            return
          }
          pF ? jF.concat(this.entries) : jF.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(FF, jF, pF, HF) {
        if (oF.d.IntersectsSphere(this._minPoint, this._maxPoint, FF, jF)) {
          if (this.blocks) {
            for (let oF = 0; oF < this.blocks.length; oF++) {
              this.blocks[oF].intersects(FF, jF, pF, HF)
            }
            return
          }
          HF ? pF.concat(this.entries) : pF.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(FF, jF) {
        if (FF.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let pF = 0; pF < this.blocks.length; pF++) {
              this.blocks[pF].intersectsRay(FF, jF)
            }
            return
          }
          jF.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        vF._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(FF, jF, pF, oF, WF, tF, KF, zF) {
        KF.blocks = new Array;
        const CF = new HF.q((jF.x - FF.x) / 2, (jF.y - FF.y) / 2, (jF.z - FF.z) / 2);
        for (let HF = 0; HF < 2; HF++)
          for (let jF = 0; jF < 2; jF++)
            for (let qF = 0; qF < 2; qF++) {
              const gF = FF.add(CF.multiplyByFloats(HF, jF, qF)),
                iF = FF.add(CF.multiplyByFloats(HF + 1, jF + 1, qF + 1)),
                lF = new vF(gF, iF, oF, WF + 1, tF, zF);
              lF.addEntries(pF), KF.blocks.push(lF)
            }
      }
    }
  },
  55017: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF
    });
    var HF = pF(42907),
      oF = pF(39410),
      vF = pF(43213),
      WF = pF(54961),
      tF = pF(42972),
      KF = pF(39427),
      zF = pF(55010);
    class CF {
      constructor(FF) {
        this.name = tF.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new WF.A(oF.q.Zero(), new oF.q(1, 1, 1)), (FF = FF || KF.e.LastCreatedScene) && (this.CZ = FF, this.CZ.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.CZ.getActiveSubMeshCandidates = FF => this.getActiveSubMeshCandidates(FF), this.CZ.getCollidingSubMeshCandidates = (FF, jF) => this.getCollidingSubMeshCandidates(FF, jF), this.CZ.getIntersectingSubMeshCandidates = (FF, jF) => this.getIntersectingSubMeshCandidates(FF, jF))
      }
      register() {
        this.CZ.onMeshRemovedObservable.add((FF => {
          const jF = this.CZ.selectionOctree;
          if (void 0 !== jF && null !== jF) {
            const pF = jF.qKF.indexOf(FF); - 1 !== pF && jF.qKF.splice(pF, 1)
          }
        })), this.CZ.onMeshImportedObservable.add((FF => {
          const jF = this.CZ.selectionOctree;
          void 0 !== jF && null !== jF && jF.ZvF(FF)
        }))
      }
      getActiveMeshCandidates() {
        return this.CZ.JKF?.select(this.CZ.frustumPlanes) || this.CZ._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(FF) {
        if (FF._submeshesOctree && FF.useOctreeForRenderingSelection) {
          return FF._submeshesOctree.select(this.CZ.frustumPlanes)
        }
        return this.CZ._getDefaultSubMeshCandidates(FF)
      }
      getIntersectingSubMeshCandidates(FF, jF) {
        if (FF._submeshesOctree && FF.useOctreeForPicking) {
          WF.A.TransformToRef(jF, FF.getWorldMatrix(), this._tempRay);
          return FF._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.CZ._getDefaultSubMeshCandidates(FF)
      }
      getCollidingSubMeshCandidates(FF, jF) {
        if (FF._submeshesOctree && FF.useOctreeForCollisions) {
          const pF = jF._velocityWorldLength + Math.max(jF._radius.x, jF._radius.y, jF._radius.z);
          return FF._submeshesOctree.intersects(jF._basePointWorld, pF)
        }
        return this.CZ._getDefaultSubMeshCandidates(FF)
      }
      rebuild() {}
      dispose() {}
    }
    let qF = !1;
    qF || (qF = !0, HF.e.prototype.createOrUpdateSelectionOctree = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        pF = this._getComponent(tF.e.NAME_OCTREE);
      pF || (pF = new CF(this), this.PoF(pF)), this.JKF || (this.JKF = new zF.e(zF.e.CreationFuncForMeshes, FF, jF));
      const HF = this.getWorldExtends();
      return this.JKF.update(HF.min, HF.max, this.meshes), this.JKF
    }, Object.defineProperty(HF.e.prototype, "selectionOctree", {
      get: function() {
        return this.JKF
      },
      enumerable: !0,
      configurable: !0
    }), vF.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const pF = this.TE();
      let HF = pF._getComponent(tF.e.NAME_OCTREE);
      HF || (HF = new CF(pF), pF.PoF(HF)), this._submeshesOctree || (this._submeshesOctree = new zF.e(zF.e.CreationFuncForSubMeshes, FF, jF)), this.computeWorldMatrix(!0);
      const oF = this.KU().boundingBox;
      return this._submeshesOctree.update(oF.minimumWorld, oF.maximumWorld, this.hY), this._submeshesOctree
    })
  },
  54961: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => qF,
      d: () => MF,
      g: () => sF,
      i: () => lF,
      m: () => iF,
      o: () => mF,
      p: () => QF,
      r: () => OF,
      u: () => XF,
      w: () => YF
    });
    var HF = pF(39416),
      oF = pF(39410),
      vF = pF(39420),
      WF = pF(43086),
      tF = pF(42938),
      KF = pF(39427),
      zF = pF(42991);
    const CF = {
      internalPickerForMesh: void 0
    };
    class qF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HF.b;
        this.origin = FF, this.direction = jF, this.length = pF, this.epsilon = oF
      }
      clone() {
        return new qF(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const HF = qF._TmpVector3[0].FpF(FF.x - pF, FF.y - pF, FF.z - pF),
          oF = qF._TmpVector3[1].FpF(jF.x + pF, jF.y + pF, jF.z + pF);
        let vF, WF, tF, KF, zF = 0,
          CF = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < HF.x || this.origin.x > oF.x) return !1
        } else if (vF = 1 / this.direction.x, WF = (HF.x - this.origin.x) * vF, tF = (oF.x - this.origin.x) * vF, tF === -1 / 0 && (tF = 1 / 0), WF > tF && (KF = WF, WF = tF, tF = KF), zF = Math.max(WF, zF), CF = Math.min(tF, CF), zF > CF) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < HF.y || this.origin.y > oF.y) return !1
        } else if (vF = 1 / this.direction.y, WF = (HF.y - this.origin.y) * vF, tF = (oF.y - this.origin.y) * vF, tF === -1 / 0 && (tF = 1 / 0), WF > tF && (KF = WF, WF = tF, tF = KF), zF = Math.max(WF, zF), CF = Math.min(tF, CF), zF > CF) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < HF.z || this.origin.z > oF.z) return !1
        } else if (vF = 1 / this.direction.z, WF = (HF.z - this.origin.z) * vF, tF = (oF.z - this.origin.z) * vF, tF === -1 / 0 && (tF = 1 / 0), WF > tF && (KF = WF, WF = tF, tF = KF), zF = Math.max(WF, zF), CF = Math.min(tF, CF), zF > CF) return !1;
        return !0
      }
      intersectsBox(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(FF.minimum, FF.maximum, jF)
      }
      intersectsSphere(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = FF.center.x - this.origin.x,
          HF = FF.center.y - this.origin.y,
          oF = FF.center.z - this.origin.z,
          vF = pF * pF + HF * HF + oF * oF,
          WF = FF.radius + jF,
          tF = WF * WF;
        if (vF <= tF) return !0;
        const KF = pF * this.direction.x + HF * this.direction.y + oF * this.direction.z;
        if (KF < 0) return !1;
        return vF - KF * KF <= tF
      }
      intersectsTriangle(FF, jF, pF) {
        const HF = qF._TmpVector3[0],
          vF = qF._TmpVector3[1],
          tF = qF._TmpVector3[2],
          KF = qF._TmpVector3[3],
          zF = qF._TmpVector3[4];
        jF.subtractToRef(FF, HF), pF.subtractToRef(FF, vF), oF.q.CrossToRef(this.direction, vF, tF);
        const CF = oF.q.Dot(HF, tF);
        if (0 === CF) return null;
        const gF = 1 / CF;
        this.origin.subtractToRef(FF, KF);
        const iF = oF.q.Dot(KF, tF) * gF;
        if (iF < -this.epsilon || iF > 1 + this.epsilon) return null;
        oF.q.CrossToRef(KF, HF, zF);
        const lF = oF.q.Dot(this.direction, zF) * gF;
        if (lF < -this.epsilon || iF + lF > 1 + this.epsilon) return null;
        const sF = oF.q.Dot(vF, zF) * gF;
        return sF > this.length || sF < 0 ? null : new WF.b(1 - iF - lF, iF, sF)
      }
      intersectsPlane(FF) {
        let jF;
        const pF = oF.q.Dot(FF.normal, this.direction);
        if (Math.abs(pF) < 9.99999997475243e-7) return null;
        {
          const HF = oF.q.Dot(FF.normal, this.origin);
          return jF = (-FF.d - HF) / pF, jF < 0 ? jF < -9.99999997475243e-7 ? null : 0 : jF
        }
      }
      intersectsAxis(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (FF) {
          case "y": {
            const FF = (this.origin.y - jF) / this.direction.y;
            return FF > 0 ? null : new oF.q(this.origin.x + this.direction.x * -FF, jF, this.origin.z + this.direction.z * -FF)
          }
          case "x": {
            const FF = (this.origin.x - jF) / this.direction.x;
            return FF > 0 ? null : new oF.q(jF, this.origin.y + this.direction.y * -FF, this.origin.z + this.direction.z * -FF)
          }
          case "z": {
            const FF = (this.origin.z - jF) / this.direction.z;
            return FF > 0 ? null : new oF.q(this.origin.x + this.direction.x * -FF, this.origin.y + this.direction.y * -FF, jF)
          }
          default:
            return null
        }
      }
      VKF(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vF = arguments.length > 4 ? arguments[4] : void 0,
          WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const tF = oF.m.Matrix[0];
        return FF.getWorldMatrix().invertToRef(tF), this._tmpRay ? qF.TransformToRef(this, tF, this._tmpRay) : this._tmpRay = qF.Transform(this, tF), FF.intersects(this._tmpRay, jF, pF, HF, vF, WF)
      }
      intersectsMeshes(FF, jF, pF) {
        pF ? pF.length = 0 : pF = [];
        for (let HF = 0; HF < FF.length; HF++) {
          const oF = this.VKF(FF[HF], jF);
          oF.hit && pF.push(oF)
        }
        return pF.sort(this._comparePickingInfo), pF
      }
      _comparePickingInfo(FF, jF) {
        return FF.distance < jF.distance ? -1 : FF.distance > jF.distance ? 1 : 0
      }
      intersectionSegment(FF, jF, pF) {
        const HF = this.origin,
          vF = oF.m.wl[0],
          WF = oF.m.wl[1],
          tF = oF.m.wl[2],
          KF = oF.m.wl[3];
        jF.subtractToRef(FF, vF), this.direction.scaleToRef(qF._Rayl, tF), HF.addToRef(tF, WF), FF.subtractToRef(HF, KF);
        const zF = oF.q.Dot(vF, vF),
          CF = oF.q.Dot(vF, tF),
          gF = oF.q.Dot(tF, tF),
          iF = oF.q.Dot(vF, KF),
          lF = oF.q.Dot(tF, KF),
          sF = zF * gF - CF * CF;
        let ZF, yF, JF = sF,
          RF = sF;
        sF < qF._Smallnum ? (ZF = 0, JF = 1, yF = lF, RF = gF) : (ZF = CF * lF - gF * iF, yF = zF * lF - CF * iF, ZF < 0 ? (ZF = 0, yF = lF, RF = gF) : ZF > JF && (ZF = JF, yF = lF + CF, RF = gF)), yF < 0 ? (yF = 0, -iF < 0 ? ZF = 0 : -iF > zF ? ZF = JF : (ZF = -iF, JF = zF)) : yF > RF && (yF = RF, -iF + CF < 0 ? ZF = 0 : -iF + CF > zF ? ZF = JF : (ZF = -iF + CF, JF = zF));
        const DF = Math.abs(ZF) < qF._Smallnum ? 0 : ZF / JF,
          hF = Math.abs(yF) < qF._Smallnum ? 0 : yF / RF,
          bF = oF.m.wl[4];
        tF.scaleToRef(hF, bF);
        const OF = oF.m.wl[5];
        vF.scaleToRef(DF, OF), OF.addInPlace(KF);
        const YF = oF.m.wl[6];
        OF.subtractToRef(bF, YF);
        return hF > 0 && hF <= this.length && YF.lengthSquared() < pF * pF ? OF.length() : -1
      }
      update(FF, jF, pF, HF, vF, WF, tF) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          qF._RayDistant || (qF._RayDistant = qF.Zero()), qF._RayDistant.unprojectRayToRef(FF, jF, pF, HF, oF.e.IdentityReadOnly, WF, tF);
          const KF = oF.m.Matrix[0];
          vF.invertToRef(KF), qF.TransformToRef(qF._RayDistant, KF, this)
        } else this.unprojectRayToRef(FF, jF, pF, HF, vF, WF, tF);
        return this
      }
      static Zero() {
        return new qF(oF.q.Zero(), oF.q.Zero())
      }
      static CreateNew(FF, jF, pF, HF, oF, vF, WF) {
        return qF.Zero().update(FF, jF, pF, HF, oF, vF, WF)
      }
      static CreateNewFromTo(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.e.IdentityReadOnly;
        const HF = new qF(new oF.q(0, 0, 0), new oF.q(0, 0, 0));
        return qF.CreateFromToToRef(FF, jF, HF, pF)
      }
      static CreateFromToToRef(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oF.e.IdentityReadOnly;
        pF.origin.wT(FF);
        const vF = jF.subtractToRef(FF, pF.direction),
          WF = Math.sqrt(vF.x * vF.x + vF.y * vF.y + vF.z * vF.z);
        return pF.length = WF, pF.direction.normalize(), qF.TransformToRef(pF, HF, pF)
      }
      static Transform(FF, jF) {
        const pF = new qF(new oF.q(0, 0, 0), new oF.q(0, 0, 0));
        return qF.TransformToRef(FF, jF, pF), pF
      }
      static TransformToRef(FF, jF, pF) {
        oF.q.TransformCoordinatesToRef(FF.origin, jF, pF.origin), oF.q.TransformNormalToRef(FF.direction, jF, pF.direction), pF.length = FF.length, pF.epsilon = FF.epsilon;
        const HF = pF.direction,
          vF = HF.length();
        if (0 !== vF && 1 !== vF) {
          const FF = 1 / vF;
          HF.x *= FF, HF.y *= FF, HF.z *= FF, pF.length *= vF
        }
        return pF
      }
      unprojectRayToRef(FF, jF, pF, HF, vF, WF, tF) {
        const zF = oF.m.Matrix[0];
        vF.multiplyToRef(WF, zF), zF.multiplyToRef(tF, zF), zF.invert();
        const CF = KF.e.LastCreatedEngine,
          qF = oF.m.wl[0];
        qF.x = FF / pF * 2 - 1, qF.y = -(jF / HF * 2 - 1), qF.z = CF?.yvF ? 1 : CF?.isNDCHalfZRange ? 0 : -1;
        const gF = oF.m.wl[1].FpF(qF.x, qF.y, 1 - 1e-8),
          iF = oF.m.wl[2],
          lF = oF.m.wl[3];
        oF.q.TransformCoordinatesToRef(qF, zF, iF), oF.q.TransformCoordinatesToRef(gF, zF, lF), this.origin.wT(iF), lF.subtractToRef(iF, this.direction), this.direction.normalize()
      }
    }

    function gF(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const WF = qF.Zero();
      return iF(FF, jF, pF, HF, WF, oF, vF), WF
    }

    function iF(FF, jF, pF, HF, vF, WF) {
      let tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const zF = FF.Gl();
      if (!WF && !(WF = FF.activeCamera) && !(WF = FF.cameraToUseForPointers)) return FF;
      const CF = WF.viewport,
        qF = zF.getRenderHeight(),
        {
          x: gF,
          y: iF,
          width: lF,
          height: sF
        } = CF.toGlobal(zF.getRenderWidth(), qF),
        ZF = 1 / zF.getHardwareScalingLevel();
      return jF = jF * ZF - gF, pF = pF * ZF - (qF - iF - sF), vF.update(jF, pF, lF, sF, HF || oF.e.IdentityReadOnly, tF ? oF.e.IdentityReadOnly : WF.getViewMatrix(), WF.getProjectionMatrix(), KF), FF
    }

    function lF(FF, jF, pF, HF) {
      const oF = qF.Zero();
      return sF(FF, jF, pF, oF, HF), oF
    }

    function sF(FF, jF, pF, HF, vF) {
      if (!tF.d) return FF;
      const WF = FF.Gl();
      if (!vF && !(vF = FF.activeCamera) && !(vF = FF.cameraToUseForPointers)) throw new Error("Active camera not set");
      const KF = vF.viewport,
        zF = WF.getRenderHeight(),
        {
          x: CF,
          y: qF,
          width: gF,
          height: iF
        } = KF.toGlobal(WF.getRenderWidth(), zF),
        lF = oF.e.Identity(),
        sF = 1 / WF.getHardwareScalingLevel();
      return jF = jF * sF - CF, pF = pF * sF - (zF - qF - iF), HF.update(jF, pF, gF, iF, lF, lF, vF.getProjectionMatrix()), FF
    }

    function ZF(FF, jF, pF, HF, oF, vF, WF, tF) {
      return yF(FF, pF, HF, jF(HF, pF.enableDistantPicking), oF, vF, WF, tF)
    }

    function yF(FF, jF, pF, HF, oF, vF, WF, tF) {
      const KF = jF.intersects(HF, oF, WF, vF, pF, tF);
      return KF && KF.hit ? !oF && null != FF && KF.distance >= FF.distance ? null : KF : null
    }

    function JF(FF, jF) {
      return "InstancedLinesMesh" === FF || "LinesMesh" === FF ? jF.intersectionThreshold : 0
    }

    function RF(FF) {
      const jF = FF.getClassName();
      if ("GreasedLineMesh" === jF) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const pF = FF.rawBoundingInfo;
      return {
        rawBoundingInfo: pF,
        intersectionThreshold: pF ? JF(jF, FF) : 0
      }
    }

    function DF(FF, jF, pF, HF, oF) {
      const vF = FF(pF, jF.enableDistantPicking);
      return vF.intersectsSphere(HF.DKF, oF) && vF.intersectsBox(HF.boundingBox, oF) ? vF : null
    }

    function hF(FF, jF, pF, HF, vF, WF) {
      let KF = null;
      const zF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
        qF = FF.cameraToUseForPointers || FF.activeCamera,
        gF = CF.internalPickerForMesh || ZF,
        iF = gF === ZF;
      for (let tF = 0; tF < FF.meshes.length; tF++) {
        const CF = FF.meshes[tF];
        if (pF) {
          if (!pF(CF, -1)) continue
        } else if (!CF.isEnabled() || !CF.isVisible || !CF.gZ) continue;
        const lF = zF && CF.isWorldMatrixCameraDependent(),
          sF = CF.computeWorldMatrix(lF, qF);
        if (CF.hasThinInstances && CF.LHF) {
          const FF = gF(KF, jF, CF, sF, !0, !0, WF);
          if (FF) {
            if (vF) return FF;
            const {
              rawBoundingInfo: tF,
              intersectionThreshold: zF
            } = RF(CF), qF = CF._thinInstanceDataStorage.matrixData;
            if (qF) {
              const FF = oF.m.Matrix[0],
                lF = oF.m.Matrix[1],
                ZF = Math.min(CF.TjF, qF.length >> 4);
              for (let JF = 0; JF < ZF; JF++) {
                if (pF && !pF(CF, JF)) continue;
                oF.e.FromArrayToRef(qF, JF << 4, FF), FF.multiplyToRef(sF, lF);
                const ZF = iF && tF ? DF(jF, CF, lF, tF, zF) : null;
                if (iF && tF && !ZF) continue;
                const RF = iF && ZF ? yF(KF, CF, lF, ZF, HF, vF, WF, !0) : gF(KF, jF, CF, lF, HF, vF, WF, !0);
                if (RF && (KF = RF, KF.thinInstanceIndex = JF, HF)) return KF
              }
            }
          }
        } else {
          const FF = gF(KF, jF, CF, sF, HF, vF, WF);
          if (FF && (KF = FF, HF)) return KF
        }
      }
      return KF || new tF.d
    }

    function bF(FF, jF, pF, HF) {
      if (!tF.d) return null;
      const vF = [],
        WF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
        KF = FF.cameraToUseForPointers || FF.activeCamera,
        zF = CF.internalPickerForMesh || ZF,
        qF = zF === ZF;
      for (let tF = 0; tF < FF.meshes.length; tF++) {
        const CF = FF.meshes[tF];
        if (pF) {
          if (!pF(CF, -1)) continue
        } else if (!CF.isEnabled() || !CF.isVisible || !CF.gZ) continue;
        const gF = WF && CF.isWorldMatrixCameraDependent(),
          iF = CF.computeWorldMatrix(gF, KF);
        if (CF.hasThinInstances && CF.LHF) {
          if (zF(null, jF, CF, iF, !0, !0, HF)) {
            const {
              rawBoundingInfo: FF,
              intersectionThreshold: WF
            } = RF(CF), tF = CF._thinInstanceDataStorage.matrixData;
            if (tF) {
              const KF = oF.m.Matrix[0],
                gF = oF.m.Matrix[1],
                lF = Math.min(CF.TjF, tF.length >> 4);
              for (let sF = 0; sF < lF; sF++) {
                if (pF && !pF(CF, sF)) continue;
                oF.e.FromArrayToRef(tF, sF << 4, KF), KF.multiplyToRef(iF, gF);
                const lF = qF && FF ? DF(jF, CF, gF, FF, WF) : null;
                if (qF && FF && !lF) continue;
                const ZF = qF && lF ? yF(null, CF, gF, lF, !1, !1, HF, !0) : zF(null, jF, CF, gF, !1, !1, HF, !0);
                ZF && (ZF.thinInstanceIndex = sF, vF.push(ZF))
              }
            }
          }
        } else {
          const FF = zF(null, jF, CF, iF, !1, !1, HF);
          FF && vF.push(FF)
        }
      }
      return vF
    }

    function OF(FF, jF, pF, HF, vF, WF) {
      if (!tF.d) return null;
      const KF = hF(FF, (HF => (FF._tempPickingRay || (FF._tempPickingRay = qF.Zero()), iF(FF, jF, pF, HF, FF._tempPickingRay, WF || null), FF._tempPickingRay)), HF, vF, !0);
      return KF && (KF.ray = gF(FF, jF, pF, oF.e.Identity(), WF || null)), KF
    }

    function YF(FF, jF, pF, HF, vF, WF, tF) {
      const KF = hF(FF, ((HF, oF) => (FF._tempPickingRay || (FF._tempPickingRay = qF.Zero()), iF(FF, jF, pF, HF, FF._tempPickingRay, WF || null, !1, oF), FF._tempPickingRay)), HF, vF, !1, tF);
      return KF && (KF.ray = gF(FF, jF, pF, oF.e.Identity(), WF || null)), KF
    }

    function XF(FF, jF, pF, HF, vF) {
      const WF = hF(FF, (pF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = oF.e.Identity()), pF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = qF.Zero()), qF.TransformToRef(jF, FF._pickWithRayInverseMatrix, FF._cachedRayForTransform), FF._cachedRayForTransform)), pF, HF, !1, vF);
      return WF && (WF.ray = jF), WF
    }

    function QF(FF, jF, pF, HF, oF, vF) {
      return bF(FF, (HF => gF(FF, jF, pF, HF, oF || null)), HF, vF)
    }

    function mF(FF, jF, pF, HF) {
      return bF(FF, (pF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = oF.e.Identity()), pF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = qF.Zero()), qF.TransformToRef(jF, FF._pickWithRayInverseMatrix, FF._cachedRayForTransform), FF._cachedRayForTransform)), pF, HF)
    }

    function IF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        HF = arguments.length > 3 ? arguments[3] : void 0,
        vF = arguments.length > 4 ? arguments[4] : void 0;
      HF || (HF = FF.getWorldMatrix()), jF.length = pF, vF ? jF.origin.wT(vF) : jF.origin.wT(FF.position);
      const WF = oF.m.wl[2];
      WF.set(0, 0, FF._scene.useRightHandedSystem ? -1 : 1);
      const tF = oF.m.wl[3];
      return oF.q.TransformNormalToRef(WF, HF, tF), oF.q.NormalizeToRef(tF, jF.direction), jF
    }

    function MF(FF, jF) {
      jF && (jF.prototype.getForwardRay = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        return IF(this, new qF(oF.q.Zero(), oF.q.Zero(), FF), FF, jF, pF)
      }, jF.prototype.getForwardRayToRef = function(FF) {
        return IF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), FF && (zF.b._IsPickingAvailable = !0, FF.prototype.createPickingRay = function(FF, jF, pF, HF) {
        return gF(this, FF, jF, pF, HF, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    qF._TmpVector3 = (0, vF.d)(6, oF.q.Zero), qF._RayDistant = qF.Zero(), qF._Smallnum = 1e-8, qF._Rayl = 1e9
  },
  54957: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF.A
    });
    var HF = pF(42907),
      oF = pF(43012),
      vF = pF(54961);
    let WF = !1;
    WF || (WF = !0, (0, vF.d)(HF.e, oF.e), HF.e.prototype.createPickingRayToRef = function(FF, jF, pF, HF, oF) {
      let WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vF.m)(this, FF, jF, pF, HF, oF, WF, tF)
    }, HF.e.prototype.createPickingRayInCameraSpace = function(FF, jF, pF) {
      return (0, vF.i)(this, FF, jF, pF)
    }, HF.e.prototype.createPickingRayInCameraSpaceToRef = function(FF, jF, pF, HF) {
      return (0, vF.g)(this, FF, jF, pF, HF)
    }, HF.e.prototype.pickWithBoundingInfo = function(FF, jF, pF, HF, oF) {
      return (0, vF.r)(this, FF, jF, pF, HF, oF)
    }, HF.e.prototype.Di = function(FF, jF, pF, HF, oF, WF) {
      let tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vF.w)(this, FF, jF, pF, HF, oF, WF, tF)
    }, HF.e.prototype.pickWithRay = function(FF, jF, pF, HF) {
      return (0, vF.u)(this, FF, jF, pF, HF)
    }, HF.e.prototype.multiPick = function(FF, jF, pF, HF, oF) {
      return (0, vF.p)(this, FF, jF, pF, HF, oF)
    }, HF.e.prototype.multiPickWithRay = function(FF, jF, pF) {
      return (0, vF.o)(this, FF, jF, pF)
    })
  },
  54967: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(39410),
      WF = pF(43046),
      tF = pF(54969),
      KF = pF(43015),
      zF = pF(39443);
    let CF = (() => {
        var FF;
        let jF, pF, KF, zF, CF, qF, gF, iF, lF = tF.b,
          sF = [],
          ZF = [],
          yF = [],
          JF = [],
          RF = [],
          DF = [],
          hF = [],
          bF = [],
          OF = [],
          YF = [],
          XF = [],
          QF = [],
          mF = [];
        return FF = class extends lF {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(FF) {
            this._shadowFrustumSize = FF, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(FF) {
            this._shadowOrthoScale = FF, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(FF) {
            this._orthoLeft = FF
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(FF) {
            this._orthoRight = FF
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(FF) {
            this._orthoTop = FF
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(FF) {
            this._orthoBottom = FF
          }
          constructor(FF, jF, pF, oF) {
            super(FF, pF, oF), this._shadowFrustumSize = ((0, HF.k)(this, sF), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, HF.k)(this, ZF, !0), this.autoCalcShadowZBounds = ((0, HF.k)(this, yF), (0, HF.k)(this, JF, !1)), this._orthoLeft = ((0, HF.k)(this, RF), (0, HF.k)(this, DF, Number.MAX_VALUE)), this._orthoRight = ((0, HF.k)(this, hF), (0, HF.k)(this, bF, Number.MIN_VALUE)), this._orthoTop = ((0, HF.k)(this, OF), (0, HF.k)(this, YF, Number.MIN_VALUE)), this._orthoBottom = ((0, HF.k)(this, XF), (0, HF.k)(this, QF, Number.MAX_VALUE)), (0, HF.k)(this, mF), this.position = jF.scale(-1), this.direction = jF
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return WF.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(FF, jF, pF) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(FF) : this._setDefaultAutoExtendShadowProjectionMatrix(FF, jF, pF)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(FF) {
            const jF = this.TE().activeCamera;
            vF.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : jF ? jF.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : jF ? jF.maxZ : 1e4, FF, this.TE().Gl().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(FF, jF, pF) {
            const HF = this.TE().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const FF = vF.q.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let HF = Number.MAX_VALUE,
                oF = -Number.MAX_VALUE;
              for (let WF = 0; WF < pF.length; WF++) {
                const tF = pF[WF];
                if (!tF) continue;
                const KF = tF.KU().boundingBox;
                for (let pF = 0; pF < KF.vectorsWorld.length; pF++) vF.q.TransformCoordinatesToRef(KF.vectorsWorld[pF], jF, FF), FF.x < this._orthoLeft && (this._orthoLeft = FF.x), FF.y < this._orthoBottom && (this._orthoBottom = FF.y), FF.x > this._orthoRight && (this._orthoRight = FF.x), FF.y > this._orthoTop && (this._orthoTop = FF.y), this.autoCalcShadowZBounds && (FF.z < HF && (HF = FF.z), FF.z > oF && (oF = FF.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = HF, this._shadowMaxZ = oF)
            }
            const oF = this._orthoRight - this._orthoLeft,
              WF = this._orthoTop - this._orthoBottom,
              tF = void 0 !== this.shadowMinZ ? this.shadowMinZ : HF?.minZ || 0,
              KF = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : HF?.maxZ || 1e4,
              zF = this.TE().Gl().yvF;
            vF.e.OrthoOffCenterLHToRef(this._orthoLeft - oF * this.shadowOrthoScale, this._orthoRight + oF * this.shadowOrthoScale, this._orthoBottom - WF * this.shadowOrthoScale, this._orthoTop + WF * this.shadowOrthoScale, zF ? KF : tF, zF ? tF : KF, FF, this.TE().Gl().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(FF, jF) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, jF), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, jF), this)
          }
          transferToNodeMaterialEffect(FF, jF) {
            return this.computeTransformedInformation() ? (FF.setFloat3(jF, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (FF.setFloat3(jF, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(FF) {
            const jF = this._scene.Gl();
            return !jF.yvF && jF.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(FF) {
            const jF = this._scene.Gl();
            return jF.yvF && jF.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(FF, jF) {
            FF["DIRLIGHT" + jF] = !0
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(lF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)("orthoLeft")], qF = [(0, oF.I)("orthoRight")], gF = [(0, oF.I)("orthoTop")], iF = [(0, oF.I)("orthoBottom")], (0, HF.i)(FF, null, jF, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: FF => "shadowFrustumSize" in FF,
              get: FF => FF.shadowFrustumSize
            },
            metadata: vF
          }, null, sF), (0, HF.i)(FF, null, pF, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: FF => "shadowOrthoScale" in FF,
              get: FF => FF.shadowOrthoScale
            },
            metadata: vF
          }, null, sF), (0, HF.i)(null, null, KF, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoUpdateExtends" in FF,
              get: FF => FF.autoUpdateExtends,
              set: (FF, jF) => {
                FF.autoUpdateExtends = jF
              }
            },
            metadata: vF
          }, ZF, yF), (0, HF.i)(null, null, zF, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: FF => "autoCalcShadowZBounds" in FF,
              get: FF => FF.autoCalcShadowZBounds,
              set: (FF, jF) => {
                FF.autoCalcShadowZBounds = jF
              }
            },
            metadata: vF
          }, JF, RF), (0, HF.i)(null, null, CF, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoLeft" in FF,
              get: FF => FF._orthoLeft,
              set: (FF, jF) => {
                FF._orthoLeft = jF
              }
            },
            metadata: vF
          }, DF, hF), (0, HF.i)(null, null, qF, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoRight" in FF,
              get: FF => FF._orthoRight,
              set: (FF, jF) => {
                FF._orthoRight = jF
              }
            },
            metadata: vF
          }, bF, OF), (0, HF.i)(null, null, gF, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoTop" in FF,
              get: FF => FF._orthoTop,
              set: (FF, jF) => {
                FF._orthoTop = jF
              }
            },
            metadata: vF
          }, YF, XF), (0, HF.i)(null, null, iF, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: FF => "_orthoBottom" in FF,
              get: FF => FF._orthoBottom,
              set: (FF, jF) => {
                FF._orthoBottom = jF
              }
            },
            metadata: vF
          }, QF, mF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      qF = !1;
    qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_1", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.DirectionalLight", CF))
  },
  41126: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => vF,
      j: () => WF,
      n: () => tF
    });
    var HF = pF(39509);
    class oF {
      constructor(FF, jF, pF) {
        this.gradient = FF, this.color1 = jF, this.color2 = pF
      }
      getColorToRef(FF) {
        this.color2 ? HF.h.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.wT(this.color1)
      }
    }
    class vF {
      constructor(FF, jF) {
        this.gradient = FF, this.color = jF
      }
    }
    class WF {
      constructor(FF, jF, pF) {
        this.gradient = FF, this.factor1 = jF, this.factor2 = pF
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class tF {
      static GetCurrentGradient(FF, jF, pF) {
        if (jF[0].gradient > FF) return void pF(jF[0], jF[0], 1);
        for (let oF = 0; oF < jF.length - 1; oF++) {
          const HF = jF[oF],
            vF = jF[oF + 1];
          if (FF >= HF.gradient && FF <= vF.gradient) {
            return void pF(HF, vF, (FF - HF.gradient) / (vF.gradient - HF.gradient))
          }
        }
        const HF = jF.length - 1;
        pF(jF[HF], jF[HF], 1)
      }
    }
  },
  41129: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(41087);
    class WF {
      constructor() {
        this.direction1 = new HF.q(0, 1, 0), this.direction2 = new HF.q(0, 1, 0), this.minEmitBox = new HF.q(-.5, -.5, -.5), this.maxEmitBox = new HF.q(.5, .5, .5)
      }
      startDirectionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
          tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
          KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
        if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
        HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      startPositionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          tF = (0, oF.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          KF = (0, oF.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
        HF.q.TransformCoordinatesFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      clone() {
        const FF = new WF;
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2), FF.setVector3("minEmitBox", this.minEmitBox), FF.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3), FF.addUniform("minEmitBox", 3), FF.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF.minEmitBox = this.minEmitBox.RvF(), FF.maxEmitBox = this.maxEmitBox.RvF(), FF
      }
      parse(FF) {
        HF.q.FromArrayToRef(FF.direction1, 0, this.direction1), HF.q.FromArrayToRef(FF.direction2, 0, this.direction2), HF.q.FromArrayToRef(FF.minEmitBox, 0, this.minEmitBox), HF.q.FromArrayToRef(FF.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41080: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      d: () => WF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(41087);
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = FF, this.height = jF, this.radiusRange = pF, this.directionRandomizer = oF, this._tempVector = HF.q.Zero()
      }
      startDirectionFunction(FF, jF, pF, vF, WF) {
        pF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), HF.q.TransformNormalToRef(this._tempVector, WF, this._tempVector);
        const tF = (0, oF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let KF = Math.atan2(this._tempVector.x, this._tempVector.z);
        KF += (0, oF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = tF, this._tempVector.x = Math.sin(KF), this._tempVector.z = Math.cos(KF), this._tempVector.normalize(), vF ? jF.wT(this._tempVector) : HF.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, FF, jF)
      }
      startPositionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(-this.height / 2, this.height / 2),
          tF = (0, oF.RandomRange)(0, 2 * Math.PI),
          KF = (0, oF.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          zF = Math.sqrt(KF) * this.radius,
          CF = zF * Math.cos(tF),
          qF = zF * Math.sin(tF);
        vF ? jF.FpF(CF, WF, qF) : HF.q.TransformCoordinatesFromFloatsToRef(CF, WF, qF, FF, jF)
      }
      clone() {
        const FF = new WF(this.radius, this.directionRandomizer);
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.height = this.height, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.height = FF.height, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class tF extends WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HF.q(0, 1, 0),
          vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HF.q(0, 1, 0);
        super(FF, jF, pF), this.direction1 = oF, this.direction2 = vF
      }
      startDirectionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
          tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
          KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
        vF ? jF.FpF(WF, tF, KF) : HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      clone() {
        const FF = new tF(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF
      }
      parse(FF) {
        super.parse(FF), HF.q.FromArrayToRef(FF.direction1, 0, this.direction1), HF.q.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
  },
  54977: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => Sj
    });
    var HF = pF(41126),
      oF = pF(39429),
      vF = pF(39410),
      WF = pF(42944),
      tF = pF(54981),
      KF = pF(39427),
      zF = pF(43064),
      CF = pF(39509),
      qF = pF(41129),
      gF = pF(41087),
      iF = pF(39433);
    class lF {
      constructor() {
        this.direction1 = new vF.q(0, 1, 0), this.direction2 = new vF.q(0, 1, 0)
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = (0, iF.RandomRange)(this.direction1.x, this.direction2.x),
          WF = (0, iF.RandomRange)(this.direction1.y, this.direction2.y),
          tF = (0, iF.RandomRange)(this.direction1.z, this.direction2.z);
        HF ? jF.FpF(oF, WF, tF) : vF.q.TransformNormalFromFloatsToRef(oF, WF, tF, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        HF ? jF.FpF(0, 0, 0) : vF.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, FF, jF)
      }
      clone() {
        const FF = new lF;
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF
      }
      parse(FF) {
        vF.q.FromArrayToRef(FF.direction1, 0, this.direction1), vF.q.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    class sF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = FF, this.radiusRange = jF, this.directionRandomizer = pF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = pF.position.subtract(FF.getTranslation()).normalize(),
          WF = (0, iF.RandomRange)(0, this.directionRandomizer),
          tF = (0, iF.RandomRange)(0, this.directionRandomizer),
          KF = (0, iF.RandomRange)(0, this.directionRandomizer);
        oF.x += WF, oF.y += tF, oF.z += KF, oF.normalize(), HF ? jF.wT(oF) : vF.q.TransformNormalFromFloatsToRef(oF.x, oF.y, oF.z, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        const oF = this.radius - (0, iF.RandomRange)(0, this.radius * this.radiusRange),
          WF = (0, iF.RandomRange)(0, 1),
          tF = (0, iF.RandomRange)(0, 2 * Math.PI),
          KF = Math.acos(2 * WF - 1),
          zF = oF * Math.cos(tF) * Math.sin(KF),
          CF = oF * Math.cos(KF),
          qF = oF * Math.sin(tF) * Math.sin(KF);
        HF ? jF.FpF(zF, Math.abs(CF), qF) : vF.q.TransformCoordinatesFromFloatsToRef(zF, Math.abs(CF), qF, FF, jF)
      }
      clone() {
        const FF = new sF(this.radius, this.directionRandomizer);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = FF, this.radiusRange = jF, this.directionRandomizer = pF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = pF.position.subtract(FF.getTranslation()).normalize(),
          WF = (0, iF.RandomRange)(0, this.directionRandomizer),
          tF = (0, iF.RandomRange)(0, this.directionRandomizer),
          KF = (0, iF.RandomRange)(0, this.directionRandomizer);
        oF.x += WF, oF.y += tF, oF.z += KF, oF.normalize(), HF ? jF.wT(oF) : vF.q.TransformNormalFromFloatsToRef(oF.x, oF.y, oF.z, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        const oF = this.radius - (0, iF.RandomRange)(0, this.radius * this.radiusRange),
          WF = (0, iF.RandomRange)(0, 1),
          tF = (0, iF.RandomRange)(0, 2 * Math.PI),
          KF = Math.acos(2 * WF - 1),
          zF = oF * Math.cos(tF) * Math.sin(KF),
          CF = oF * Math.cos(KF),
          qF = oF * Math.sin(tF) * Math.sin(KF);
        HF ? jF.FpF(zF, CF, qF) : vF.q.TransformCoordinatesFromFloatsToRef(zF, CF, qF, FF, jF)
      }
      clone() {
        const FF = new ZF(this.radius, this.directionRandomizer);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class yF extends ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vF.q(0, 1, 0),
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0);
        super(FF), this.direction1 = jF, this.direction2 = pF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = (0, iF.RandomRange)(this.direction1.x, this.direction2.x),
          WF = (0, iF.RandomRange)(this.direction1.y, this.direction2.y),
          tF = (0, iF.RandomRange)(this.direction1.z, this.direction2.z);
        HF ? jF.FpF(oF, WF, tF) : vF.q.TransformNormalFromFloatsToRef(oF, WF, tF, FF, jF)
      }
      clone() {
        const FF = new yF(this.radius, this.direction1, this.direction2);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("radiusRange", this.radiusRange), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("radiusRange", 1), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF
      }
      parse(FF) {
        super.parse(FF), vF.q.FromArrayToRef(FF.direction1, 0, this.direction1), vF.q.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    var JF = pF(41080);
    class RF {
      get radius() {
        return this._radius
      }
      set radius(FF) {
        this._radius = FF, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(FF) {
        this._angle = FF, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = pF, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = jF, this.radius = FF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = pF.position.subtract(FF.getTranslation()).normalize(),
          WF = (0, iF.RandomRange)(0, this.directionRandomizer),
          tF = (0, iF.RandomRange)(0, this.directionRandomizer),
          KF = (0, iF.RandomRange)(0, this.directionRandomizer);
        oF.x += WF, oF.y += tF, oF.z += KF, oF.normalize(), HF ? jF.wT(oF) : vF.q.TransformNormalFromFloatsToRef(oF.x, oF.y, oF.z, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        const oF = (0, iF.RandomRange)(0, 2 * Math.PI);
        let WF;
        this.emitFromSpawnPointOnly ? WF = 1e-4 : (WF = (0, iF.RandomRange)(0, this.heightRange), WF = 1 - WF * WF);
        let tF = this._radius - (0, iF.RandomRange)(0, this._radius * this.radiusRange);
        tF *= WF;
        const KF = tF * Math.sin(oF),
          zF = tF * Math.cos(oF),
          CF = WF * this._height;
        if (HF) return jF.x = KF, jF.y = CF, void(jF.z = zF);
        vF.q.TransformCoordinatesFromFloatsToRef(KF, CF, zF, FF, jF)
      }
      clone() {
        const FF = new RF(this._radius, this._angle, this.directionRandomizer);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat2("radius", this._radius, this.radiusRange), FF.setFloat("coneAngle", this._angle), FF.setFloat2("height", this._height, this.heightRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 2), FF.addUniform("coneAngle", 1), FF.addUniform("height", 2), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let FF = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (FF += "\n#define CONEEMITTERSPAWNPOINT"), FF
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this._radius, FF.angle = this._angle, FF.directionRandomizer = this.directionRandomizer, FF.radiusRange = this.radiusRange, FF.heightRange = this.heightRange, FF.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.angle = FF.angle, this.directionRandomizer = FF.directionRandomizer, this.radiusRange = void 0 !== FF.radiusRange ? FF.radiusRange : 1, this.heightRange = void 0 !== FF.heightRange ? FF.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== FF.emitFromSpawnPointOnly && FF.emitFromSpawnPointOnly
      }
    }
    class DF extends RF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0),
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vF.q(0, 1, 0);
        super(FF, jF), this.direction1 = pF, this.direction2 = HF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = (0, iF.RandomRange)(this.direction1.x, this.direction2.x),
          WF = (0, iF.RandomRange)(this.direction1.y, this.direction2.y),
          tF = (0, iF.RandomRange)(this.direction1.z, this.direction2.z);
        HF ? jF.FpF(oF, WF, tF) : vF.q.TransformNormalFromFloatsToRef(oF, WF, tF, FF, jF)
      }
      clone() {
        const FF = new DF(this.radius, this.angle, this.direction1, this.direction2);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        super.applyToShader(FF), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        super.buildUniformLayout(FF), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF
      }
      parse(FF) {
        super.parse(FF), vF.q.FromArrayToRef(FF.direction1, 0, this.direction1), vF.q.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
    class hF {
      get mesh() {
        return this._mesh
      }
      set mesh(FF) {
        this._mesh !== FF && (this._mesh = FF, FF ? (this._indices = FF.DvF(), this._positions = FF.getVerticesData(WF.j.PositionKind), this._normals = FF.getVerticesData(WF.j.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = vF.q.Zero(), this._mesh = null, this.direction1 = new vF.q(0, 1, 0), this.direction2 = new vF.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = FF
      }
      startDirectionFunction(FF, jF, pF, HF) {
        if (this.useMeshNormalsForDirection && this._normals) return void vF.q.TransformNormalToRef(this._storedNormal, FF, jF);
        const oF = (0, iF.RandomRange)(this.direction1.x, this.direction2.x),
          WF = (0, iF.RandomRange)(this.direction1.y, this.direction2.y),
          tF = (0, iF.RandomRange)(this.direction1.z, this.direction2.z);
        HF ? jF.FpF(oF, WF, tF) : vF.q.TransformNormalFromFloatsToRef(oF, WF, tF, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        if (!this._indices || !this._positions) return;
        const oF = 3 * (Math.random() * (this._indices.length / 3) | 0),
          WF = Math.random(),
          tF = Math.random() * (1 - WF),
          KF = 1 - WF - tF,
          zF = this._indices[oF],
          CF = this._indices[oF + 1],
          qF = this._indices[oF + 2],
          gF = vF.m.wl[0],
          iF = vF.m.wl[1],
          lF = vF.m.wl[2],
          sF = vF.m.wl[3];
        vF.q.FromArrayToRef(this._positions, 3 * zF, gF), vF.q.FromArrayToRef(this._positions, 3 * CF, iF), vF.q.FromArrayToRef(this._positions, 3 * qF, lF), sF.x = WF * gF.x + tF * iF.x + KF * lF.x, sF.y = WF * gF.y + tF * iF.y + KF * lF.y, sF.z = WF * gF.z + tF * iF.z + KF * lF.z, HF ? jF.FpF(sF.x, sF.y, sF.z) : vF.q.TransformCoordinatesFromFloatsToRef(sF.x, sF.y, sF.z, FF, jF), this.useMeshNormalsForDirection && this._normals && (vF.q.FromArrayToRef(this._normals, 3 * zF, gF), vF.q.FromArrayToRef(this._normals, 3 * CF, iF), vF.q.FromArrayToRef(this._normals, 3 * qF, lF), this._storedNormal.x = WF * gF.x + tF * iF.x + KF * lF.x, this._storedNormal.y = WF * gF.y + tF * iF.y + KF * lF.y, this._storedNormal.z = WF * gF.z + tF * iF.z + KF * lF.z)
      }
      clone() {
        const FF = new hF(this.mesh);
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF.meshId = this.mesh?.id, FF.useMeshNormalsForDirection = this.useMeshNormalsForDirection, FF
      }
      parse(FF, jF) {
        vF.q.FromArrayToRef(FF.direction1, 0, this.direction1), vF.q.FromArrayToRef(FF.direction2, 0, this.direction2), FF.meshId && jF && (this.mesh = jF.getLastMeshById(FF.meshId)), this.useMeshNormalsForDirection = FF.useMeshNormalsForDirection
      }
    }
    class bF {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(FF) {
        this._targetStopDuration !== FF && (this._targetStopDuration = FF)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(FF) {
        this._noiseTexture !== FF && (this._noiseTexture = FF, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(FF) {
        this._attractors.push(FF)
      }
      removeAttractor(FF) {
        const jF = this._attractors.indexOf(FF); - 1 !== jF && this._attractors.splice(jF, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(FF) {
        this._animationSheetEnabled !== FF && (this._animationSheetEnabled = FF)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(FF) {
        this._isAnimationSheetEnabled != FF && (this._isAnimationSheetEnabled = FF, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(FF) {
        this._useLogarithmicDepth = FF && this.TE().Gl().getCaps().fragmentDepthSupported
      }
      TE() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(FF) {
        switch (FF) {
          case bF.BLENDMODE_MULTIPLYADD:
            return;
          case bF.BLENDMODE_ADD:
            FF = 1;
            break;
          case bF.BLENDMODE_ONEONE:
            FF = 6;
            break;
          case bF.BLENDMODE_STANDARD:
            FF = 2;
            break;
          case bF.BLENDMODE_MULTIPLY:
            FF = 4;
            break;
          case bF.BLENDMODE_SUBTRACT:
            FF = 3
        }
        this._engine.setAlphaMode(FF)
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
      addEmitRateGradient(FF, jF, pF) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, FF, jF, pF), this
      }
      removeEmitRateGradient(FF) {
        return this._removeFactorGradient(this._emitRateGradients, FF), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : vF.q.Zero()
      }
      set direction1(FF) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = FF)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : vF.q.Zero()
      }
      set direction2(FF) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = FF)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : vF.q.Zero()
      }
      set minEmitBox(FF) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = FF)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : vF.q.Zero()
      }
      set maxEmitBox(FF) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = FF)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(FF) {
        this._billboardMode !== FF && (this._billboardMode = FF, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(FF) {
        this._isBillboardBased !== FF && (this._isBillboardBased = FF, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(FF) {
        this._attachImageProcessingConfiguration(FF)
      }
      _attachImageProcessingConfiguration(FF) {
        FF !== this._imageProcessingConfiguration && (!FF && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = FF)
      }
      _reset() {}
      _addFactorGradient(FF, jF, pF, oF) {
        const vF = new HF.j(jF, pF, oF);
        FF.push(vF), FF.sort(((FF, jF) => FF.gradient < jF.gradient ? -1 : FF.gradient > jF.gradient ? 1 : 0))
      }
      _removeFactorGradient(FF, jF) {
        if (!FF) return;
        let pF = 0;
        for (const HF of FF) {
          if (HF.gradient === jF) {
            FF.splice(pF, 1);
            break
          }
          pF++
        }
      }
      _removeGradientAndTexture(FF, jF, pF) {
        if (!jF) return this;
        let HF = 0;
        for (const oF of jF) {
          if (oF.gradient === FF) {
            jF.splice(HF, 1);
            break
          }
          HF++
        }
        return pF && pF.dispose(), this
      }
      constructor(FF) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = vF.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new vF.q(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = bF.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new vF.o(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new vF.q(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = vF.q.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new CF.h(1, 1, 1, 1), this.color2 = new CF.h(1, 1, 1, 1), this.colorDead = new CF.h(0, 0, 0, 1), this.textureMask = new CF.h(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new zF.c, this.id = FF, this.name = FF
      }
      createPointEmitter(FF, jF) {
        const pF = function(FF, jF) {
          const pF = new lF;
          return pF.direction1 = FF, pF.direction2 = jF, pF
        }(FF, jF);
        return this.particleEmitterType = pF, pF
      }
      createHemisphericEmitter() {
        const FF = function() {
          return new sF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = FF, FF
      }
      createSphereEmitter() {
        const FF = function() {
          return new ZF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = FF, FF
      }
      createDirectedSphereEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vF.q(0, 1, 0),
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0);
          return new yF(FF, jF, pF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vF.q(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createCylinderEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new JF.d(FF, jF, pF, HF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = FF, FF
      }
      createDirectedCylinderEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vF.q(0, 1, 0),
            oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vF.q(0, 1, 0);
          return new JF.c(FF, jF, pF, HF, oF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vF.q(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vF.q(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createConeEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new RF(FF, jF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = FF, FF
      }
      createDirectedConeEmitter() {
        const FF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0),
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vF.q(0, 1, 0);
          return new DF(FF, jF, pF, HF)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vF.q(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vF.q(0, 1, 0));
        return this.particleEmitterType = FF, FF
      }
      createBoxEmitter(FF, jF, pF, HF) {
        const oF = new qF.b;
        return this.particleEmitterType = oF, this.direction1 = FF, this.direction2 = jF, this.minEmitBox = pF, this.maxEmitBox = HF, oF
      }
      createMeshEmitter() {
        const FF = function() {
          return new hF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = FF, FF
      }
    }
    bF.BLENDMODE_ONEONE = 0, bF.BLENDMODE_STANDARD = 1, bF.BLENDMODE_ADD = 2, bF.BLENDMODE_MULTIPLY = 3, bF.BLENDMODE_MULTIPLYADD = 4, bF.BLENDMODE_SUBTRACT = -1;
    class OF {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new CF.h(0, 0, 0, 0), this.currentColor2 = new CF.h(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = vF.q.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class YF {
      constructor(FF) {
        this.particleSystem = FF, this.position = vF.q.Zero(), this.direction = vF.q.Zero(), this.color = new CF.h(0, 0, 0, 0), this.colorStep = new CF.h(0, 0, 0, 0), this.initialColor = new CF.h(0, 0, 0, 0), this.colorDead = new CF.h(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new vF.o(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new OF, this.id = YF._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let FF = this.age,
          jF = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === jF ? (jF = 1, FF = this._properties.randomCellOffset) : FF += this._properties.randomCellOffset);
        const pF = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let HF;
        HF = this._properties.initialSpriteCellLoop ? (0, iF.Clamp)(FF * jF % this.lifeTime / this.lifeTime) : (0, iF.Clamp)(FF * jF / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + HF * pF | 0
      }
      _inheritParticleInfoToSubEmitter(FF) {
        if (FF.particleSystem.emitter.position) {
          const jF = FF.particleSystem.emitter;
          if (jF.position.wT(this.position), FF.inheritDirection) {
            const FF = vF.m.wl[0];
            this.direction.normalizeToRef(FF), jF.setDirection(FF, 0, Math.PI / 2)
          }
        } else {
          FF.particleSystem.emitter.wT(this.position)
        }
        this.direction.scaleToRef(FF.inheritedVelocityAmount / 2, vF.m.wl[0]), FF.particleSystem._inheritedVelocityOffset.wT(vF.m.wl[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const FF of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(FF)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = YF._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(FF) {
        FF.position.wT(this.position), this._properties.initialDirection ? FF._properties.initialDirection ? FF._properties.initialDirection.wT(this._properties.initialDirection) : FF._properties.initialDirection = this._properties.initialDirection.clone() : FF._properties.initialDirection = null, FF.direction.wT(this.direction), this._properties.localPosition && (FF._properties.localPosition ? FF._properties.localPosition.wT(this._properties.localPosition) : FF._properties.localPosition = this._properties.localPosition.clone()), FF.color.wT(this.color), FF.colorStep.wT(this.colorStep), FF.initialColor.wT(this.initialColor), FF.colorDead.wT(this.colorDead), FF.lifeTime = this.lifeTime, FF.age = this.age, FF._properties.randomCellOffset = this._properties.randomCellOffset, FF.size = this.size, FF.scale.wT(this.scale), FF.angle = this.angle, FF.angularSpeed = this.angularSpeed, FF.particleSystem = this.particleSystem, FF.cellIndex = this.cellIndex, FF.id = this.id, FF._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (FF._properties.currentColorGradient = this._properties.currentColorGradient, FF._properties.currentColor1.wT(this._properties.currentColor1), FF._properties.currentColor2.wT(this._properties.currentColor2)), this._properties.currentSizeGradient && (FF._properties.currentSizeGradient = this._properties.currentSizeGradient, FF._properties.currentSize1 = this._properties.currentSize1, FF._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (FF._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, FF._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, FF._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (FF._properties.currentVelocityGradient = this._properties.currentVelocityGradient, FF._properties.currentVelocity1 = this._properties.currentVelocity1, FF._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (FF._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, FF._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, FF._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (FF._properties.currentDragGradient = this._properties.currentDragGradient, FF._properties.currentDrag1 = this._properties.currentDrag1, FF._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (FF._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, FF._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, FF._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (FF.remapData && this.remapData ? FF.remapData.wT(this.remapData) : FF.remapData = new vF.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2 ? (FF._properties.randomNoiseCoordinates1.wT(this._properties.randomNoiseCoordinates1), FF._properties.randomNoiseCoordinates2.wT(this._properties.randomNoiseCoordinates2)) : (FF._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), FF._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), FF.metadata = this.metadata
      }
    }
    YF._Count = 0;
    var XF = pF(43701);
    class QF {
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
      constructor(FF, jF, pF, HF) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = jF, this.Tq = FF, this._scene = pF, this._host = HF, this._activeTargets = [], jF._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            kv: this._getCorrectLoopMode()
          }, this._animation.dataType === XF.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = vF.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const FF = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, FF)
        }
        if (this.Tq instanceof Array) {
          let FF = 0;
          for (const jF of this.Tq) this._preparePath(jF, FF), this._getOriginalValues(FF), FF++;
          this._targetIsArray = !0
        } else this._preparePath(this.Tq), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const oF = jF.getEvents();
        if (oF && oF.length > 0)
          for (const vF of oF) this._events.push(vF._clone());
        this._enableBlending = FF && FF.animationPropertiesOverride ? FF.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = this._animation.targetPropertyPath;
        if (pF.length > 1) {
          let HF = FF;
          for (let FF = 0; FF < pF.length - 1; FF++) {
            const jF = pF[FF];
            if (HF = HF[jF], void 0 === HF) throw new Error(`Invalid property (${jF}) in property path (${pF.join(".")})`)
          }
          this._targetPath = pF[pF.length - 1], this._activeTargets[jF] = HF
        } else this._targetPath = pF[0], this._activeTargets[jF] = FF;
        if (void 0 === this._activeTargets[jF][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${pF.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Tq instanceof Array) {
            let FF = 0;
            for (const jF of this.Tq) void 0 !== this._originalValue[FF] && this._setValue(jF, this._activeTargets[FF], this._originalValue[FF], -1, FF), FF++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Tq, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let FF = 0; FF < this._events.length; FF++) this._events[FF].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const FF = this._animation.runtimeAnimations.indexOf(this);
        FF > -1 && this._animation.runtimeAnimations.splice(FF, 1)
      }
      setValue(FF, jF) {
        if (this._targetIsArray)
          for (let pF = 0; pF < this.Tq.length; pF++) {
            const HF = this.Tq[pF];
            this._setValue(HF, this._activeTargets[pF], FF, jF, pF)
          } else this._setValue(this.Tq, this._directTarget, FF, jF, 0)
      }
      _getOriginalValues() {
        let FF, jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const pF = this._activeTargets[jF];
        if (XF.d.InheritOriginalValueFromActiveAnimations) {
          const FF = this._scene._activeAnimatables;
          for (let HF = 0; HF < FF.length; HF++) {
            const oF = FF[HF]._runtimeAnimations;
            for (let FF = 0; FF < oF.length; FF++) {
              const HF = oF[FF];
              if (HF !== this && HF._targetPath === this._targetPath)
                for (let FF = 0; FF < HF._activeTargets.length; FF++)
                  if (HF._activeTargets[FF] === pF && void 0 !== HF._originalValue[FF]) return void(HF._originalValue[FF] && HF._originalValue[FF].clone ? this._originalValue[jF] = HF._originalValue[FF].clone() : this._originalValue[jF] = HF._originalValue[FF])
            }
          }
        }
        FF = pF.getLocalMatrix && "_matrix" === this._targetPath ? pF.getLocalMatrix() : pF[this._targetPath], FF && FF.clone ? this._originalValue[jF] = FF.clone() : this._originalValue[jF] = FF
      }
      _registerTargetForLateAnimationBinding(FF, jF) {
        const pF = FF.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(pF), pF._lateAnimationHolders || (pF._lateAnimationHolders = {}), pF._lateAnimationHolders[FF.targetPath] || (pF._lateAnimationHolders[FF.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: jF
        }), FF.isAdditive ? (pF._lateAnimationHolders[FF.targetPath].additiveAnimations.push(FF), pF._lateAnimationHolders[FF.targetPath].totalAdditiveWeight += FF.weight) : (pF._lateAnimationHolders[FF.targetPath].animations.push(FF), pF._lateAnimationHolders[FF.targetPath].totalWeight += FF.weight)
      }
      _setValue(FF, jF, pF, HF, oF) {
        const WF = this._scene._animationWrites,
          tF = this._scene._animationWriteCount++;
        let KF = WF[tF];
        if (KF || (KF = WF[tF] = {
            runtimeAnimation: this,
            target: FF,
            weight: HF,
            additive: !1,
            blendingFactor: 1,
            VZ: !1
          }), KF.runtimeAnimation = this, KF.target = FF, KF.weight = HF, KF.additive = this.isAdditive, KF.VZ = !1, this._currentActiveTarget = jF, this._weight = HF, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const FF = jF[this._targetPath];
            FF.clone ? this._originalBlendValue = FF.clone() : this._originalBlendValue = FF
          }
          this._originalBlendValue.m ? XF.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? vF.e.DecomposeLerpToRef(this._originalBlendValue, pF, this._blendingFactor, this._currentValue) : this._currentValue = vF.e.DecomposeLerp(this._originalBlendValue, pF, this._blendingFactor) : this._currentValue ? vF.e.LerpToRef(this._originalBlendValue, pF, this._blendingFactor, this._currentValue) : this._currentValue = vF.e.Lerp(this._originalBlendValue, pF, this._blendingFactor) : this._currentValue = XF.d._UniversalLerp(this._originalBlendValue, pF, this._blendingFactor);
          const HF = FF && FF.animationPropertiesOverride ? FF.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          KF.blendingFactor = this._blendingFactor, this._blendingFactor += HF
        } else KF.blendingFactor = 1, this._currentValue ? this._currentValue.wT ? this._currentValue.wT(pF) : this._currentValue = pF : this._currentValue = pF?.clone ? pF.clone() : pF; - 1 !== HF ? this._registerTargetForLateAnimationBinding(this, this._originalValue[oF]) : this._animationState.kv === XF.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[oF], jF[this._targetPath]) : jF[this._targetPath] = this._originalValue[oF] + this._currentValue : jF[this._targetPath] = this._currentValue, FF.AHF && FF.AHF(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Tq && this.Tq.animationPropertiesOverride) {
          return "MorphTarget" === this.Tq.getClassName?.() && null == this.Tq._animationPropertiesOverride ? this._animation.kv : this.Tq.animationPropertiesOverride.kv
        }
        return this._animation.kv
      }
      goToFrame(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const pF = this._animation.getKeys();
        FF < pF[0].frame ? FF = pF[0].frame : FF > pF[pF.length - 1].frame && (FF = pF[pF.length - 1].frame);
        const HF = this._events;
        if (HF.length)
          for (let vF = 0; vF < HF.length; vF++) HF[vF].onlyOnce || (HF[vF].isDone = HF[vF].frame < FF);
        this._currentFrame = FF;
        const oF = this._animation._interpolate(FF, this._animationState);
        this.setValue(oF, jF)
      }
      _prepareForSpeedRatioChange(FF) {
        const jF = this._previousElapsedTime * (this._animation.framePerSecond * FF) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - jF
      }
      animate(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const WF = this._animation,
          tF = WF.targetPropertyPath;
        if (!tF || tF.length < 1) return this._stopped = !0, !1;
        let KF, zF = !0;
        const CF = this._events;
        let qF;
        if (this._coreRuntimeAnimation) qF = pF - jF, KF = this._coreRuntimeAnimation.currentFrame, this._currentFrame = KF, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let vF;
          (jF < this._minFrame || jF > this._maxFrame) && (jF = this._minFrame), (pF < this._minFrame || pF > this._maxFrame) && (pF = this._maxFrame), qF = pF - jF;
          let tF = FF * (WF.framePerSecond * oF) / 1e3 + this._absoluteFrameOffset,
            gF = 0,
            iF = !1;
          const lF = HF && this._animationState.kv === XF.d.ANIMATIONLOOPMODE_YOYO;
          if (lF) {
            const FF = (tF - jF) / qF,
              pF = Math.sin(FF * Math.PI);
            tF = Math.abs(pF) * qF + jF;
            const HF = pF >= 0 ? 1 : -1;
            this._yoyoDirection !== HF && (iF = !0), this._yoyoDirection = HF
          }
          if (this._previousElapsedTime = FF, this._previousAbsoluteFrame = tF, !HF && pF >= jF && (tF >= qF && oF > 0 || tF <= 0 && oF < 0)) zF = !1, gF = WF.evaluate(pF);
          else if (!HF && jF >= pF && (tF <= qF && oF < 0 || tF >= 0 && oF > 0)) zF = !1, gF = WF.evaluate(jF);
          else if (this._animationState.kv !== XF.d.ANIMATIONLOOPMODE_CYCLE) {
            const FF = pF.toString() + jF.toString();
            if (!this._offsetsCache[FF]) {
              this._animationState.repeatCount = 0, this._animationState.kv = XF.d.ANIMATIONLOOPMODE_CYCLE;
              const HF = WF._interpolate(jF, this._animationState),
                oF = WF._interpolate(pF, this._animationState);
              switch (this._animationState.kv = this._getCorrectLoopMode(), WF.dataType) {
                case XF.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[FF] = oF - HF;
                  break;
                case XF.d.ANIMATIONTYPE_QUATERNION:
                case XF.d.ANIMATIONTYPE_VECTOR3:
                case XF.d.ANIMATIONTYPE_VECTOR2:
                case XF.d.ANIMATIONTYPE_SIZE:
                case XF.d.ANIMATIONTYPE_COLOR3:
                case XF.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[FF] = oF.subtract(HF)
              }
              this._highLimitsCache[FF] = oF
            }
            gF = this._highLimitsCache[FF], vF = this._offsetsCache[FF]
          }
          if (void 0 === vF) switch (WF.dataType) {
            case XF.d.ANIMATIONTYPE_FLOAT:
              vF = 0;
              break;
            case XF.d.ANIMATIONTYPE_QUATERNION:
              vF = XF.l;
              break;
            case XF.d.ANIMATIONTYPE_VECTOR3:
              vF = XF.r;
              break;
            case XF.d.ANIMATIONTYPE_VECTOR2:
              vF = XF.p;
              break;
            case XF.d.ANIMATIONTYPE_SIZE:
              vF = XF.o;
              break;
            case XF.d.ANIMATIONTYPE_COLOR3:
              vF = XF.g;
              break;
            case XF.d.ANIMATIONTYPE_COLOR4:
              vF = XF.i
          }
          const sF = this._host ? this._host.syncRoot : null;
          let ZF, yF = this._playbackFrames,
            JF = !1;
          if (sF) {
            const FF = sF.toFrame - sF.fromFrame,
              pF = sF.masterFrame,
              HF = (pF - sF.fromFrame) / FF;
            KF = jF + qF * HF;
            const oF = sF.getAnimations()[0];
            if (oF && 0 !== FF) {
              const FF = qF * HF,
                jF = oF._playbackTo - oF._playbackFrom;
              if (0 !== jF && oF._playbackFrom <= sF.fromFrame && oF._playbackTo >= sF.toFrame) {
                yF = qF * Math.round((oF._playbackFrames - (oF._currentFrame - oF._playbackFrom)) / jF) + FF
              } else JF = (pF - this._playbackSyncMasterFrame) * (oF._playbackFrames - this._playbackSyncMasterPlayed) < 0, yF = FF;
              JF = JF || oF._playbackJumped, this._playbackSyncMasterPlayed = oF._playbackFrames, this._playbackSyncMasterFrame = pF
            }
          } else KF = tF > 0 && jF > pF || tF < 0 && jF < pF ? zF && 0 !== qF ? pF + tF % qF : jF : zF && 0 !== qF ? jF + tF % qF : pF;
          if (!lF && (oF > 0 && this.currentFrame > KF || oF < 0 && this.currentFrame < KF) || lF && iF) {
            this._onLoop();
            for (let FF = 0; FF < CF.length; FF++) CF[FF].onlyOnce || (CF[FF].isDone = !1);
            this._animationState.key = oF > 0 ? 0 : WF.getKeys().length - 1
          }
          if (this._currentFrame = KF, this._animationState.repeatCount = 0 === qF ? 0 : tF / qF | 0, this._animationState.highLimitValue = gF, this._animationState.offsetValue = vF, this._playbackFrom = jF, this._playbackTo = pF, this._playbackJumped = JF, this._playbackSyncRoot = sF, sF) ZF = yF;
          else if (zF) ZF = lF ? KF === jF && tF === pF ? qF : KF - jF : tF;
          else {
            const FF = 0 !== qF ? Math.floor(this._playbackFrames / qF) : 0;
            ZF = (KF === pF ? FF + 1 : FF) * qF
          }
          this._playbackFrames = ZF, this._playbackProgress = this._animationState.kv === XF.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? qF : ZF
        }
        const gF = WF._interpolate(KF, this._animationState);
        if (this.setValue(gF, vF), CF.length)
          for (let iF = 0; iF < CF.length; iF++)
            if (qF >= 0 && KF >= CF[iF].frame && CF[iF].frame >= jF || qF < 0 && KF <= CF[iF].frame && CF[iF].frame <= jF) {
              const FF = CF[iF];
              FF.isDone || (FF.onlyOnce && (CF.splice(iF, 1), iF--), FF.isDone = !0, FF.action(KF))
            } return zF || (this._stopped = !0), zF
      }
    }
    var mF = pF(42717);
    class IF {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(FF) {
        this._weight = -1 !== FF ? Math.min(Math.max(FF, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(FF) {
        for (let jF = 0; jF < this._runtimeAnimations.length; jF++) {
          this._runtimeAnimations[jF]._prepareForSpeedRatioChange(FF)
        }
        this._speedRatio = FF, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          tF = arguments.length > 6 ? arguments[6] : void 0,
          KF = arguments.length > 7 ? arguments[7] : void 0,
          zF = arguments.length > 8 ? arguments[8] : void 0,
          CF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          qF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = jF, this.fromFrame = pF, this.toFrame = HF, this.loopAnimation = vF, this.onAnimationEnd = tF, this.onAnimationLoop = zF, this.isAdditive = CF, this.playOrder = qF, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Iq = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new oF.d, this.onAnimationLoopObservable = new oF.d, this._scene = FF, KF && this.appendAnimations(jF, KF), this._speedRatio = WF, FF._activeAnimatables.push(this)
      }
      syncWith(FF) {
        if (this._syncRoot = FF, FF) {
          const FF = this._scene._activeAnimatables.indexOf(this);
          FF > -1 && (this._scene._activeAnimatables.splice(FF, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(FF, jF) {
        for (let pF = 0; pF < jF.length; pF++) {
          const HF = jF[pF],
            oF = new QF(FF, HF, this._scene, this);
          oF._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(oF)
        }
      }
      getAnimationByTargetProperty(FF) {
        const jF = this._runtimeAnimations;
        for (let pF = 0; pF < jF.length; pF++)
          if (jF[pF].animation.targetProperty === FF) return jF[pF].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(FF) {
        const jF = this._runtimeAnimations;
        for (let pF = 0; pF < jF.length; pF++)
          if (jF[pF].animation.targetProperty === FF) return jF[pF];
        return null
      }
      reset() {
        const FF = this._runtimeAnimations;
        for (let jF = 0; jF < FF.length; jF++) FF[jF].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(FF) {
        const jF = this._runtimeAnimations;
        for (let pF = 0; pF < jF.length; pF++) jF[pF].animation.enableBlending = !0, jF[pF].animation.blendingSpeed = FF
      }
      disableBlending() {
        const FF = this._runtimeAnimations;
        for (let jF = 0; jF < FF.length; jF++) FF[jF].animation.enableBlending = !1
      }
      goToFrame(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this._runtimeAnimations;
        if (pF[0]) {
          const jF = pF[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? pF[0].currentFrame;
          const HF = 0 === this.speedRatio ? 0 : (FF - this._frameToSyncFromJump) / jF * 1e3 / this.speedRatio;
          this._manualJumpDelay = -HF
        }
        for (let HF = 0; HF < pF.length; HF++) pF[HF].goToFrame(FF, jF ? this._weight : -1);
        this._goToFrame = FF
      }
      get paused() {
        return this.Iq
      }
      pause() {
        this.Iq || (this.Iq = !0)
      }
      restart() {
        this.Iq = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (FF || jF) {
          const oF = this._scene._activeAnimatables.indexOf(this);
          if (oF > -1) {
            const vF = this._runtimeAnimations;
            for (let pF = vF.length - 1; pF >= 0; pF--) {
              const HF = vF[pF];
              FF && HF.animation.name != FF || (jF && !jF(HF.target) || (HF.dispose(), vF.splice(pF, 1)))
            }
            0 == vF.length && (pF || this._scene._activeAnimatables.splice(oF, 1), HF || this._raiseOnAnimationEnd())
          }
        } else {
          const FF = this._scene._activeAnimatables.indexOf(this);
          if (FF > -1) {
            pF || this._scene._activeAnimatables.splice(FF, 1);
            const jF = this._runtimeAnimations;
            for (let FF = 0; FF < jF.length; FF++) jF[FF].dispose();
            this._runtimeAnimations.length = 0, HF || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((FF => {
          this.onAnimationEndObservable.add((() => {
            FF(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(FF) {
        if (this.Iq) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = FF), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = FF, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += FF - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !IF.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let jF = !1;
        const pF = this._runtimeAnimations;
        let HF;
        for (HF = 0; HF < pF.length; HF++) {
          const oF = pF[HF].animate(FF - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          jF = jF || oF
        }
        if (this.animationStarted = jF, !jF) {
          if (this.disposeOnEnd)
            for (HF = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(HF, 1), HF = 0; HF < pF.length; HF++) pF[HF].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return jF
      }
    }

    function MF(FF) {
      if (0 === FF.totalWeight && 0 === FF.totalAdditiveWeight) return FF.originalValue;
      let jF = 1;
      const pF = vF.m.wl[0],
        HF = vF.m.wl[1],
        oF = vF.m.Quaternion[0];
      let WF = 0;
      const tF = FF.animations[0],
        KF = FF.originalValue;
      let zF, CF = !1;
      if (FF.totalWeight < 1) zF = 1 - FF.totalWeight, KF.decompose(HF, oF, pF);
      else {
        if (WF = 1, jF = FF.totalWeight, zF = tF.weight / jF, 1 == zF) {
          if (!FF.totalAdditiveWeight) return tF.currentValue;
          CF = !0
        }
        tF.currentValue.decompose(HF, oF, pF)
      }
      if (!CF) {
        HF.scaleInPlace(zF), pF.scaleInPlace(zF), oF.scaleInPlace(zF);
        for (let tF = WF; tF < FF.animations.length; tF++) {
          const WF = FF.animations[tF];
          if (0 === WF.weight) continue;
          zF = WF.weight / jF;
          const KF = vF.m.wl[2],
            CF = vF.m.wl[3],
            qF = vF.m.Quaternion[1];
          WF.currentValue.decompose(CF, qF, KF), CF.scaleAndAddToRef(zF, HF), qF.scaleAndAddToRef(vF.f.Dot(oF, qF) > 0 ? zF : -zF, oF), KF.scaleAndAddToRef(zF, pF)
        }
        oF.normalize()
      }
      for (let gF = 0; gF < FF.additiveAnimations.length; gF++) {
        const jF = FF.additiveAnimations[gF];
        if (0 === jF.weight) continue;
        const WF = vF.m.wl[2],
          tF = vF.m.wl[3],
          KF = vF.m.Quaternion[1];
        jF.currentValue.decompose(tF, KF, WF), tF.multiplyToRef(HF, tF), vF.q.LerpToRef(HF, tF, jF.weight, HF), oF.multiplyToRef(KF, KF), vF.f.SlerpToRef(oF, KF, jF.weight, oF), WF.scaleAndAddToRef(jF.weight, pF)
      }
      const qF = tF ? tF._animationState.workValue : vF.m.Matrix[0].clone();
      return vF.e.ComposeToRef(HF, oF, pF, qF), qF
    }

    function TF(FF, jF) {
      if (0 === FF.totalWeight && 0 === FF.totalAdditiveWeight) return jF;
      const pF = FF.animations[0],
        HF = FF.originalValue;
      let oF = jF;
      if (0 === FF.totalWeight && FF.totalAdditiveWeight > 0) oF.wT(HF);
      else if (1 === FF.animations.length) {
        if (vF.f.SlerpToRef(HF, pF.currentValue, Math.min(1, FF.totalWeight), oF), 0 === FF.totalAdditiveWeight) return oF
      } else if (FF.animations.length > 1) {
        let pF, WF, tF = 1;
        if (FF.totalWeight < 1) {
          const jF = 1 - FF.totalWeight;
          pF = [], WF = [], pF.push(HF), WF.push(jF)
        } else {
          if (2 === FF.animations.length && (vF.f.SlerpToRef(FF.animations[0].currentValue, FF.animations[1].currentValue, FF.animations[1].weight / FF.totalWeight, jF), 0 === FF.totalAdditiveWeight)) return jF;
          pF = [], WF = [], tF = FF.totalWeight
        }
        for (let jF = 0; jF < FF.animations.length; jF++) {
          const HF = FF.animations[jF];
          pF.push(HF.currentValue), WF.push(HF.weight / tF)
        }
        let KF = 0;
        for (let FF = 0; FF < pF.length;) FF ? (KF += WF[FF], vF.f.SlerpToRef(oF, pF[FF], WF[FF] / KF, oF), FF++) : (vF.f.SlerpToRef(pF[FF], pF[FF + 1], WF[FF + 1] / (WF[FF] + WF[FF + 1]), jF), oF = jF, KF = WF[FF] + WF[FF + 1], FF += 2)
      }
      for (let WF = 0; WF < FF.additiveAnimations.length; WF++) {
        const jF = FF.additiveAnimations[WF];
        0 !== jF.weight && (oF.multiplyToRef(jF.currentValue, vF.m.Quaternion[0]), vF.f.SlerpToRef(oF, vF.m.Quaternion[0], jF.weight, oF))
      }
      return oF
    }

    function LF(FF, jF) {
      jF && (jF.prototype.copyAnimationRange = function(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new XF.d(this.name, "_matrix", FF.animations[0].framePerSecond, XF.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const vF = FF.animations[0].getRange(jF);
        if (!vF) return !1;
        const WF = vF.from,
          tF = vF.to,
          KF = FF.animations[0].getKeys(),
          zF = FF.length,
          CF = FF.getParent(),
          qF = this.getParent(),
          gF = HF && CF && zF && this.length && zF !== this.length,
          iF = gF && qF && CF ? qF.length / CF.length : 1,
          lF = HF && !qF && oF && (1 !== oF.x || 1 !== oF.y || 1 !== oF.z),
          sF = this.animations[0].getKeys();
        let ZF, yF, JF;
        for (let RF = 0, DF = KF.length; RF < DF; RF++) ZF = KF[RF], ZF.frame >= WF && ZF.frame <= tF && (HF ? (JF = ZF.value.clone(), gF ? (yF = JF.getTranslation(), JF.setTranslation(yF.scaleInPlace(iF))) : lF && oF ? (yF = JF.getTranslation(), JF.setTranslation(yF.multiplyInPlace(oF))) : JF = ZF.value) : JF = ZF.value, sF.push({
          frame: ZF.frame + pF,
          value: JF
        }));
        return this.animations[0].createRange(jF, WF + pF, tF + pF), !0
      }), FF && (FF.prototype._animate = function(FF) {
        const jF = this._animationWrites,
          pF = this._animationWriteCount;
        let HF = 0;
        for (let vF = this._animationStepWriteCount; vF < pF; vF++) {
          const FF = jF[vF];
          FF.VZ && -1 === FF.weight || (FF.VZ = !0, jF[vF] = jF[HF], jF[HF] = FF, HF++)
        }
        for (let vF = HF; vF < pF; vF++) {
          const FF = jF[vF];
          FF.runtimeAnimation = null, FF.target = null
        }
        if (this._animationWriteCount = HF, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const oF = mF.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = oF
        }
        this.deltaTime = void 0 !== FF ? FF : this.useConstantAnimationDeltaTime ? 16 : (oF - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = oF;
        const WF = this._activeAnimatables;
        if (0 === WF.length) return;
        this._animationTime += this.deltaTime;
        const tF = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let vF = 0; vF < WF.length; vF++) {
          const FF = WF[vF];
          !FF._animate(tF) && FF.disposeOnEnd && vF--
        }! function(FF) {
          if (FF._registeredForLateAnimationBindings.length) {
            for (let jF = 0; jF < FF._registeredForLateAnimationBindings.length; jF++) {
              const pF = FF._registeredForLateAnimationBindings.data[jF];
              for (const FF in pF._lateAnimationHolders) {
                const jF = pF._lateAnimationHolders[FF],
                  HF = jF.animations[0],
                  oF = jF.originalValue;
                if (void 0 === oF || null === oF) continue;
                const WF = XF.d.AllowMatrixDecomposeForInterpolation && oF.m;
                let tF = pF[FF];
                if (WF) tF = MF(jF);
                else if (void 0 !== oF.w) tF = TF(jF, tF || vF.f.Identity());
                else {
                  let FF = 0,
                    pF = 1;
                  const vF = HF && HF._animationState.kv === XF.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (jF.totalWeight < 1) tF = vF ? oF.clone ? oF.clone() : oF : HF && oF.scale ? oF.scale(1 - jF.totalWeight) : HF ? oF * (1 - jF.totalWeight) : oF.clone ? oF.clone() : oF;
                  else if (HF) {
                    pF = jF.totalWeight;
                    const WF = HF.weight / pF;
                    tF = 1 !== WF ? HF.currentValue.scale ? HF.currentValue.scale(WF) : HF.currentValue * WF : (jF.animations.length > 1 || jF.additiveAnimations.length > 0) && HF.currentValue.clone ? HF.currentValue.clone() : HF.currentValue, vF && (tF.addToRef ? tF.addToRef(oF, tF) : tF += oF), FF = 1
                  }
                  for (let HF = FF; HF < jF.animations.length; HF++) {
                    const FF = jF.animations[HF],
                      oF = FF.weight / pF;
                    oF && (FF.currentValue.scaleAndAddToRef ? FF.currentValue.scaleAndAddToRef(oF, tF) : tF += FF.currentValue * oF)
                  }
                  for (let HF = 0; HF < jF.additiveAnimations.length; HF++) {
                    const FF = jF.additiveAnimations[HF],
                      pF = FF.weight;
                    pF && (FF.currentValue.scaleAndAddToRef ? FF.currentValue.scaleAndAddToRef(pF, tF) : tF += FF.currentValue * pF)
                  }
                }
                pF[FF] = tF
              }
              pF._lateAnimationHolders = {}
            }
            FF._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, FF.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((FF, jF) => FF.playOrder - jF.playOrder))
      }, FF.prototype.beginWeightedAnimation = function(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 ? arguments[7] : void 0,
          KF = arguments.length > 8 ? arguments[8] : void 0,
          zF = arguments.length > 9 ? arguments[9] : void 0,
          CF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const qF = this.beginAnimation(FF, jF, pF, oF, vF, WF, tF, !1, KF, zF, CF);
        return qF.weight = HF, qF
      }, FF.prototype.beginAnimation = function(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          KF = arguments.length > 8 ? arguments[8] : void 0,
          zF = arguments.length > 9 ? arguments[9] : void 0,
          CF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (oF < 0) {
          const FF = jF;
          jF = pF, pF = FF, oF = -oF
        }
        jF > pF && (oF = -oF), tF && this.stopAnimation(FF, void 0, KF), WF || (WF = new IF(this, FF, jF, pF, HF, oF, vF, void 0, zF, CF));
        const qF = !KF || KF(FF);
        if (FF.animations && qF && WF.appendAnimations(FF, FF.animations), FF.getAnimatables) {
          const CF = FF.getAnimatables();
          for (let FF = 0; FF < CF.length; FF++) this.beginAnimation(CF[FF], jF, pF, HF, oF, vF, WF, tF, KF, zF)
        }
        return WF.reset(), WF
      }, FF.prototype.beginHierarchyAnimation = function(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 ? arguments[7] : void 0,
          KF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          zF = arguments.length > 9 ? arguments[9] : void 0,
          CF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const qF = FF.getDescendants(jF),
          gF = [];
        gF.push(this.beginAnimation(FF, pF, HF, oF, vF, WF, tF, KF, zF, void 0, CF));
        for (const iF of qF) gF.push(this.beginAnimation(iF, pF, HF, oF, vF, WF, tF, KF, zF, void 0, CF));
        return gF
      }, FF.prototype.beginDirectAnimation = function(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (vF < 0) {
          const FF = pF;
          pF = HF, HF = FF, vF = -vF
        }
        pF > HF && (vF = -vF);
        return new IF(this, FF, pF, HF, oF, vF, arguments.length > 6 ? arguments[6] : void 0, jF, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, FF.prototype.beginDirectHierarchyAnimation = function(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        let zF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const CF = FF.getDescendants(jF),
          qF = [];
        qF.push(this.beginDirectAnimation(FF, pF, HF, oF, vF, WF, tF, KF, zF));
        for (const gF of CF) qF.push(this.beginDirectAnimation(gF, pF, HF, oF, vF, WF, tF, KF, zF));
        return qF
      }, FF.prototype.getAnimatableByTarget = function(FF) {
        for (let jF = 0; jF < this._activeAnimatables.length; jF++)
          if (this._activeAnimatables[jF].target === FF) return this._activeAnimatables[jF];
        return null
      }, FF.prototype.getAllAnimatablesByTarget = function(FF) {
        const jF = [];
        for (let pF = 0; pF < this._activeAnimatables.length; pF++) this._activeAnimatables[pF].target === FF && jF.push(this._activeAnimatables[pF]);
        return jF
      }, FF.prototype.stopAnimation = function(FF, jF, pF) {
        const HF = this.getAllAnimatablesByTarget(FF);
        for (const oF of HF) oF.stop(jF, pF)
      }, FF.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let FF = 0; FF < this._activeAnimatables.length; FF++) this._activeAnimatables[FF].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const FF of this.animationGroups) FF.stop()
      })
    }
    IF.ProcessPausedAnimatables = !1;
    var xF, fF = pF(39420),
      aF = pF(43015),
      VF = pF(42697);
    class EF extends aF.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(FF) {
        (FF.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.wT(FF), this._markAsDirtyAndDecompose())
      }
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(FF, jF.TE(), !1), this.name = FF, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = jF, this._localMatrix = HF?.clone() ?? vF.e.Identity(), this._restMatrix = oF ?? this._localMatrix.clone(), this._bindMatrix = WF ?? this._localMatrix.clone(), this._index = tF, this._absoluteMatrix = new vF.e, this._absoluteBindMatrix = new vF.e, this._absoluteInverseBindMatrix = new vF.e, this._finalMatrix = new vF.e, jF.bones.push(this), this.setParent(pF, !1), this._updateAbsoluteBindMatrices()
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
      set parent(FF) {
        this.setParent(FF)
      }
      setParent(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== FF) {
          if (this.parent) {
            const FF = this.parent.children.indexOf(this); - 1 !== FF && this.parent.children.splice(FF, 1)
          }
          this._parentNode = FF, this.parent && this.parent.children.push(this), jF && this._updateAbsoluteBindMatrices(), this.AHF()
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
      setRestMatrix(FF) {
        this._restMatrix.wT(FF)
      }
      setRestPose(FF) {
        this.setRestMatrix(FF)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(FF) {
        this.djF(FF)
      }
      setBindPose(FF) {
        this.setBindMatrix(FF)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const FF = vF.m.wl[0],
            jF = vF.m.Quaternion[0],
            pF = vF.m.wl[1];
          this.getRestMatrix().decompose(FF, jF, pF), this._linkedTransformNode.position.wT(pF), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? vF.f.Identity(), this._linkedTransformNode.rotationQuaternion.wT(jF), this._linkedTransformNode.Xq.wT(FF)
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
      linkTransformNode(FF) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = FF, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.pHF
      }
      set position(FF) {
        this._decompose(), this.pHF.wT(FF), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(FF) {
        this.setRotation(FF)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(FF) {
        this.setRotationQuaternion(FF)
      }
      get Xq() {
        return this.getScale()
      }
      set Xq(FF) {
        this.setScale(FF)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = vF.q.Zero(), this._localRotation = vF.f.Zero(), this.pHF = vF.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.pHF))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, vF.e.ComposeToRef(this._localScaling, this._localRotation, this.pHF, this._localMatrix)) : this._needToCompose = !1)
      }
      djF(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.wT(FF), jF && this._updateAbsoluteBindMatrices(), pF ? this._matrix = FF : this.AHF()
      }
      _updateAbsoluteBindMatrices(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (FF || (FF = this._bindMatrix), this.parent ? FF.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.wT(FF), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), jF)
          for (let pF = 0; pF < this.children.length; pF++) this.children[pF]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      AHF() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.AHF(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.AHF(), this._needToDecompose = !0
      }
      _updatePosition(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const oF = this.getLocalMatrix();
        if (0 == jF) HF ? (oF.addAtIndex(12, FF.x), oF.addAtIndex(13, FF.y), oF.addAtIndex(14, FF.z)) : oF.setTranslationFromFloats(FF.x, FF.y, FF.z);
        else {
          const jF = EF._TmpMats[0],
            WF = EF._TmpVecs[0];
          this.parent ? (jF.wT(this.parent.getAbsoluteMatrix()), pF && jF.multiplyToRef(pF.getWorldMatrix(), jF)) : vF.e.IdentityToRef(jF), HF && jF.setTranslationFromFloats(0, 0, 0), jF.invert(), vF.q.TransformCoordinatesToRef(FF, jF, WF), HF ? (oF.addAtIndex(12, WF.x), oF.addAtIndex(13, WF.y), oF.addAtIndex(14, WF.z)) : oF.setTranslationFromFloats(WF.x, WF.y, WF.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(FF, jF, pF, !0)
      }
      setPosition(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(FF, jF, pF, !1)
      }
      setAbsolutePosition(FF, jF) {
        this.setPosition(FF, 1, jF)
      }
      scale(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const oF = this.getLocalMatrix(),
          WF = EF._TmpMats[0];
        vF.e.ScalingToRef(FF, jF, pF, WF), WF.multiplyToRef(oF, oF), WF.invert();
        for (const vF of this.children) {
          const HF = vF.getLocalMatrix();
          HF.multiplyToRef(WF, HF), HF.multiplyAtIndex(12, FF), HF.multiplyAtIndex(13, jF), HF.multiplyAtIndex(14, pF), vF._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), HF)
          for (const vF of this.children) vF.scale(FF, jF, pF, HF)
      }
      setScale(FF) {
        this._decompose(), this._localScaling.wT(FF), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(FF) {
        this._decompose(), FF.wT(this._localScaling)
      }
      setYawPitchRoll(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === HF) {
          const WF = EF._TmpQuat;
          return vF.f.RotationYawPitchRollToRef(FF, jF, pF, WF), void this.setRotationQuaternion(WF, HF, oF)
        }
        const WF = EF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(WF, oF)) return;
        const tF = EF._TmpMats[1];
        vF.e.RotationYawPitchRollToRef(FF, jF, pF, tF), WF.multiplyToRef(tF, tF), this._rotateWithMatrix(tF, HF, oF)
      }
      rotate(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        const oF = EF._TmpMats[0];
        oF.setTranslationFromFloats(0, 0, 0), vF.e.RotationAxisToRef(FF, jF, oF), this._rotateWithMatrix(oF, pF, HF)
      }
      setAxisAngle(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === pF) {
          const oF = EF._TmpQuat;
          return vF.f.RotationAxisToRef(FF, jF, oF), void this.setRotationQuaternion(oF, pF, HF)
        }
        const oF = EF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(oF, HF)) return;
        const WF = EF._TmpMats[1];
        vF.e.RotationAxisToRef(FF, jF, WF), oF.multiplyToRef(WF, WF), this._rotateWithMatrix(WF, pF, HF)
      }
      setRotation(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(FF.y, FF.x, FF.z, jF, pF)
      }
      setRotationQuaternion(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jF) return this._decompose(), this._localRotation.wT(FF), void this._markAsDirtyAndCompose();
        const HF = EF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(HF, pF)) return;
        const oF = EF._TmpMats[1];
        vF.e.FromQuaternionToRef(FF, oF), HF.multiplyToRef(oF, oF), this._rotateWithMatrix(oF, jF, pF)
      }
      setRotationMatrix(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === jF) {
          const HF = EF._TmpQuat;
          return vF.f.FromRotationMatrixToRef(FF, HF), void this.setRotationQuaternion(HF, jF, pF)
        }
        const HF = EF._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(HF, pF)) return;
        const oF = EF._TmpMats[1];
        oF.wT(FF), HF.multiplyToRef(FF, oF), this._rotateWithMatrix(oF, jF, pF)
      }
      _rotateWithMatrix(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = this.getLocalMatrix(),
          oF = HF.m[12],
          vF = HF.m[13],
          WF = HF.m[14],
          tF = this.getParent(),
          KF = EF._TmpMats[3],
          zF = EF._TmpMats[4];
        tF && 1 == jF ? (pF ? (KF.wT(pF.getWorldMatrix()), tF.getAbsoluteMatrix().multiplyToRef(KF, KF)) : KF.wT(tF.getAbsoluteMatrix()), zF.wT(KF), zF.invert(), HF.multiplyToRef(KF, HF), HF.multiplyToRef(FF, HF), HF.multiplyToRef(zF, HF)) : 1 == jF && pF ? (KF.wT(pF.getWorldMatrix()), zF.wT(KF), zF.invert(), HF.multiplyToRef(KF, HF), HF.multiplyToRef(FF, HF), HF.multiplyToRef(zF, HF)) : HF.multiplyToRef(FF, HF), HF.setTranslationFromFloats(oF, vF, WF), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(FF, jF) {
        const pF = EF._TmpMats[2];
        return FF.wT(this.getAbsoluteMatrix()), jF ? (FF.multiplyToRef(jF.getWorldMatrix(), FF), vF.e.ScalingToRef(jF.Xq.x, jF.Xq.y, jF.Xq.z, pF)) : vF.e.IdentityToRef(pF), FF.invert(), !isNaN(FF.m[0]) && (pF.multiplyAtIndex(0, this._scalingDeterminant), FF.multiplyToRef(pF, FF), !0)
      }
      LJ() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.q.Zero();
        return this.getPositionToRef(FF, jF, pF), pF
      }
      getPositionToRef() {
        let FF = arguments.length > 1 ? arguments[1] : void 0,
          jF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const FF = this.getLocalMatrix();
          jF.x = FF.m[12], jF.y = FF.m[13], jF.z = FF.m[14]
        } else {
          const pF = EF._TmpMats[0].wT(this.getAbsoluteMatrix());
          FF && pF.multiplyToRef(FF.getWorldMatrix(), pF), jF.x = pF.m[12], jF.y = pF.m[13], jF.z = pF.m[14]
        }
      }
      getAbsolutePosition() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const jF = vF.q.Zero();
        return this.getPositionToRef(1, FF, jF), jF
      }
      getAbsolutePositionToRef(FF, jF) {
        this.getPositionToRef(1, FF, jF)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.wT(this._localMatrix);
          const FF = this._skeleton.getPoseMatrix();
          FF && this._absoluteMatrix.multiplyToRef(FF, this._absoluteMatrix)
        }
        const FF = this.children,
          jF = FF.length;
        for (let pF = 0; pF < jF; pF++) FF[pF].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      jFF(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.q.Zero();
        return this.getDirectionToRef(FF, jF, pF), pF
      }
      getDirectionToRef(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = EF._TmpMats[0].wT(this.getAbsoluteMatrix());
        jF && HF.multiplyToRef(jF.getWorldMatrix(), HF), vF.q.TransformNormalToRef(FF, HF, pF), pF.normalize()
      }
      getRotation() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.q.Zero();
        return this.getRotationToRef(FF, jF, pF), pF
      }
      getRotationToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = EF._TmpQuat;
        this.getRotationQuaternionToRef(FF, jF, HF), HF.toEulerAnglesToRef(pF)
      }
      getRotationQuaternion() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.f.Identity();
        return this.getRotationQuaternionToRef(FF, jF, pF), pF
      }
      getRotationQuaternionToRef() {
        let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), jF.wT(this._localRotation);
        else {
          const pF = EF._TmpMats[0],
            HF = this.getAbsoluteMatrix();
          FF ? HF.multiplyToRef(FF.getWorldMatrix(), pF) : pF.wT(HF), pF.multiplyAtIndex(0, this._scalingDeterminant), pF.multiplyAtIndex(1, this._scalingDeterminant), pF.multiplyAtIndex(2, this._scalingDeterminant), pF.decompose(void 0, jF, void 0)
        }
      }
      getRotationMatrix() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 ? arguments[1] : void 0;
        const pF = vF.e.Identity();
        return this.getRotationMatrixToRef(FF, jF, pF), pF
      }
      getRotationMatrixToRef() {
        let FF = arguments.length > 1 ? arguments[1] : void 0,
          jF = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(jF);
        else {
          const pF = EF._TmpMats[0],
            HF = this.getAbsoluteMatrix();
          FF ? HF.multiplyToRef(FF.getWorldMatrix(), pF) : pF.wT(HF), pF.multiplyAtIndex(0, this._scalingDeterminant), pF.multiplyAtIndex(1, this._scalingDeterminant), pF.multiplyAtIndex(2, this._scalingDeterminant), pF.getRotationMatrixToRef(jF)
        }
      }
      getAbsolutePositionFromLocal(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.q.Zero();
        return this.getAbsolutePositionFromLocalToRef(FF, jF, pF), pF
      }
      getAbsolutePositionFromLocalToRef(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = EF._TmpMats[0].wT(this.getAbsoluteMatrix());
        jF && HF.multiplyToRef(jF.getWorldMatrix(), HF), vF.q.TransformCoordinatesToRef(FF, HF, pF)
      }
      getLocalPositionFromAbsolute(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = vF.q.Zero();
        return this.getLocalPositionFromAbsoluteToRef(FF, jF, pF), pF
      }
      getLocalPositionFromAbsoluteToRef(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = EF._TmpMats[0].wT(this.getAbsoluteMatrix());
        jF && HF.multiplyToRef(jF.getWorldMatrix(), HF), HF.invert(), vF.q.TransformCoordinatesToRef(FF, HF, pF)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const FF = this._skeleton.bones.indexOf(this);
        if (-1 !== FF && this._skeleton.bones.splice(FF, 1), this._parentNode && this._parentNode.children) {
          const FF = this._parentNode.children,
            jF = FF.indexOf(this); - 1 !== jF && FF.splice(jF, 1)
        }
        super.dispose()
      }
    }
    EF._TmpVecs = (0, fF.d)(2, vF.q.Zero), EF._TmpQuat = vF.f.Identity(), EF._TmpMats = (0, fF.d)(5, vF.e.Identity), (xF = EF.prototype).copyAnimationRange ?? (xF.copyAnimationRange = (0, VF.k)("Bone", "copyAnimationRange"));
    var dF = pF(42907);
    let nF = !1;
    var BF = pF(42782),
      AF = pF(43106),
      UF = pF(43121),
      eF = pF(43115),
      GF = pF(42931);

    function SF(FF, jF) {
      const pF = (0, iF.RandomRange)(0, 1);
      CF.h.LerpToRef(jF.color1, jF.color2, pF, FF.color)
    }

    function wF(FF, jF) {
      jF.colorDead.subtractToRef(FF.color, jF._colorDiff), jF._colorDiff.scaleToRef(1 / FF.lifeTime, FF.colorStep)
    }

    function cF(FF, jF) {
      FF._properties.currentColorGradient = jF._colorGradients[0], FF._properties.currentColorGradient.getColorToRef(FF.color), FF._properties.currentColor1.wT(FF.color), jF._colorGradients.length > 1 ? jF._colorGradients[1].getColorToRef(FF._properties.currentColor2) : FF._properties.currentColor2.wT(FF.color)
    }

    function uF(FF, jF) {
      const pF = jF._colorGradients;
      HF.n.GetCurrentGradient(jF._ratio, pF, ((jF, pF, HF) => {
        jF !== FF._properties.currentColorGradient && (FF._properties.currentColor1.wT(FF._properties.currentColor2), pF.getColorToRef(FF._properties.currentColor2), FF._properties.currentColorGradient = jF), CF.h.LerpToRef(FF._properties.currentColor1, FF._properties.currentColor2, HF, FF.color), FF.color.a < 0 && (FF.color.a = 0)
      }))
    }

    function rF(FF, jF) {
      FF.colorStep.scaleToRef(jF._scaledUpdateSpeed, jF._scaledColorStep), FF.color.addInPlace(jF._scaledColorStep), FF.color.a < 0 && (FF.color.a = 0)
    }

    function kF(FF, jF) {
      HF.n.GetCurrentGradient(jF._ratio, jF._angularSpeedGradients, ((jF, pF, HF) => {
        jF !== FF._properties.currentAngularSpeedGradient && (FF._properties.currentAngularSpeed1 = FF._properties.currentAngularSpeed2, FF._properties.currentAngularSpeed2 = pF.getFactor(), FF._properties.currentAngularSpeedGradient = jF), FF.angularSpeed = (0, iF.Lerp)(FF._properties.currentAngularSpeed1, FF._properties.currentAngularSpeed2, HF)
      }))
    }

    function PF(FF, jF) {
      FF.angle += FF.angularSpeed * jF._scaledUpdateSpeed
    }

    function NF(FF, jF) {
      jF.particleEmitterType.startDirectionFunction(jF._emitterWorldMatrix, FF.direction, FF, jF.isLocal, jF._emitterInverseWorldMatrix)
    }

    function Fj(FF, jF) {
      jF.startDirectionFunction(jF._emitterWorldMatrix, FF.direction, FF, jF.isLocal)
    }

    function jj(FF, jF) {
      FF._properties.currentVelocityGradient = jF._velocityGradients[0], FF._properties.currentVelocity1 = FF._properties.currentVelocityGradient.getFactor(), jF._velocityGradients.length > 1 ? FF._properties.currentVelocity2 = jF._velocityGradients[1].getFactor() : FF._properties.currentVelocity2 = FF._properties.currentVelocity1
    }

    function pj(FF, jF) {
      FF._properties.currentLimitVelocityGradient = jF._limitVelocityGradients[0], FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocityGradient.getFactor(), jF._limitVelocityGradients.length > 1 ? FF._properties.currentLimitVelocity2 = jF._limitVelocityGradients[1].getFactor() : FF._properties.currentLimitVelocity2 = FF._properties.currentLimitVelocity1
    }

    function Hj(FF, jF) {
      HF.n.GetCurrentGradient(jF._ratio, jF._velocityGradients, ((jF, pF, HF) => {
        jF !== FF._properties.currentVelocityGradient && (FF._properties.currentVelocity1 = FF._properties.currentVelocity2, FF._properties.currentVelocity2 = pF.getFactor(), FF._properties.currentVelocityGradient = jF), FF._properties.directionScale *= (0, iF.Lerp)(FF._properties.currentVelocity1, FF._properties.currentVelocity2, HF)
      }))
    }

    function oj(FF, jF) {
      HF.n.GetCurrentGradient(jF._ratio, jF._limitVelocityGradients, ((pF, HF, oF) => {
        pF !== FF._properties.currentLimitVelocityGradient && (FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocity2, FF._properties.currentLimitVelocity2 = HF.getFactor(), FF._properties.currentLimitVelocityGradient = pF);
        const vF = (0, iF.Lerp)(FF._properties.currentLimitVelocity1, FF._properties.currentLimitVelocity2, oF);
        FF.direction.length() > vF && FF.direction.scaleInPlace(jF.limitVelocityDamping)
      }))
    }

    function vj(FF) {
      FF.direction.scaleToRef(FF._properties.directionScale, FF._properties.scaledDirection)
    }

    function Wj(FF, jF) {
      jF.particleEmitterType.startPositionFunction(jF._emitterWorldMatrix, FF.position, FF, jF.isLocal)
    }

    function tj(FF, jF) {
      jF.startPositionFunction(jF._emitterWorldMatrix, FF.position, FF, jF.isLocal)
    }

    function Kj(FF, jF) {
      FF._properties.localPosition ? FF._properties.localPosition.wT(FF.position) : FF._properties.localPosition = FF.position.clone(), vF.q.TransformCoordinatesToRef(FF._properties.localPosition, jF._emitterWorldMatrix, FF.position)
    }

    function zj(FF, jF) {
      jF.isLocal && FF._properties.localPosition ? (FF._properties.localPosition.addInPlace(FF._properties.scaledDirection), vF.q.TransformCoordinatesToRef(FF._properties.localPosition, jF._emitterWorldMatrix, FF.position)) : FF.position.addInPlace(FF._properties.scaledDirection)
    }

    function Cj(FF, jF) {
      FF._properties.currentDragGradient = jF._dragGradients[0], FF._properties.currentDrag1 = FF._properties.currentDragGradient.getFactor(), jF._dragGradients.length > 1 ? FF._properties.currentDrag2 = jF._dragGradients[1].getFactor() : FF._properties.currentDrag2 = FF._properties.currentDrag1
    }

    function qj(FF, jF) {
      HF.n.GetCurrentGradient(jF._ratio, jF._dragGradients, ((jF, pF, HF) => {
        jF !== FF._properties.currentDragGradient && (FF._properties.currentDrag1 = FF._properties.currentDrag2, FF._properties.currentDrag2 = pF.getFactor(), FF._properties.currentDragGradient = jF);
        const oF = (0, iF.Lerp)(FF._properties.currentDrag1, FF._properties.currentDrag2, HF);
        FF._properties.scaledDirection.scaleInPlace(1 - oF)
      }))
    }

    function gj(FF, jF) {
      FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2 ? (FF._properties.randomNoiseCoordinates1.FpF(Math.random(), Math.random(), Math.random()), FF._properties.randomNoiseCoordinates2.FpF(Math.random(), Math.random(), Math.random())) : (FF._properties.randomNoiseCoordinates1 = new vF.q(Math.random(), Math.random(), Math.random()), FF._properties.randomNoiseCoordinates2 = new vF.q(Math.random(), Math.random(), Math.random()))
    }

    function ij(FF, jF) {
      const pF = jF._noiseTextureData,
        HF = jF._noiseTextureSize;
      if (pF && HF && FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2) {
        const oF = jF._fetchR(FF._properties.randomNoiseCoordinates1.x, FF._properties.randomNoiseCoordinates1.y, HF.width, HF.height, pF),
          WF = jF._fetchR(FF._properties.randomNoiseCoordinates1.z, FF._properties.randomNoiseCoordinates2.x, HF.width, HF.height, pF),
          tF = jF._fetchR(FF._properties.randomNoiseCoordinates2.y, FF._properties.randomNoiseCoordinates2.z, HF.width, HF.height, pF),
          KF = vF.m.wl[0],
          zF = vF.m.wl[1];
        KF.FpF((2 * oF - 1) * jF.noiseStrength.x, (2 * WF - 1) * jF.noiseStrength.y, (2 * tF - 1) * jF.noiseStrength.z), KF.scaleToRef(jF._tempScaledUpdateSpeed, zF), FF.direction.addInPlace(zF)
      }
    }

    function lj(FF, jF) {
      jF.gravity.scaleToRef(jF._tempScaledUpdateSpeed, jF._scaledGravity), FF.direction.addInPlace(jF._scaledGravity)
    }

    function sj(FF, jF) {
      FF.size = (0, iF.RandomRange)(jF.minSize, jF.maxSize), FF.scale.FpF((0, iF.RandomRange)(jF.minScaleX, jF.maxScaleX), (0, iF.RandomRange)(jF.minScaleY, jF.maxScaleY))
    }

    function Zj(FF, jF) {
      FF._properties.currentSizeGradient = jF._sizeGradients[0], FF._properties.currentSize1 = FF._properties.currentSizeGradient.getFactor(), FF.size = FF._properties.currentSize1, jF._sizeGradients.length > 1 ? FF._properties.currentSize2 = jF._sizeGradients[1].getFactor() : FF._properties.currentSize2 = FF._properties.currentSize1, FF.scale.FpF((0, iF.RandomRange)(jF.minScaleX, jF.maxScaleX), (0, iF.RandomRange)(jF.minScaleY, jF.maxScaleY))
    }

    function yj(FF, jF) {
      const pF = jF._actualFrame / jF.targetStopDuration;
      HF.n.GetCurrentGradient(pF, jF._startSizeGradients, ((pF, HF, oF) => {
        pF !== jF._currentStartSizeGradient && (jF._currentStartSize1 = jF._currentStartSize2, jF._currentStartSize2 = HF.getFactor(), jF._currentStartSizeGradient = pF);
        const vF = (0, iF.Lerp)(jF._currentStartSize1, jF._currentStartSize2, oF);
        FF.scale.scaleInPlace(vF)
      }))
    }

    function Jj(FF, jF) {
      HF.n.GetCurrentGradient(jF._ratio, jF._sizeGradients, ((jF, pF, HF) => {
        jF !== FF._properties.currentSizeGradient && (FF._properties.currentSize1 = FF._properties.currentSize2, FF._properties.currentSize2 = pF.getFactor(), FF._properties.currentSizeGradient = jF), FF.size = (0, iF.Lerp)(FF._properties.currentSize1, FF._properties.currentSize2, HF)
      }))
    }

    function Rj(FF, jF) {
      FF.remapData = new vF.r(0, 1, 0, 1)
    }

    function Dj(FF, jF) {
      jF._colorRemapGradients && jF._colorRemapGradients.length > 0 && HF.n.GetCurrentGradient(jF._ratio, jF._colorRemapGradients, ((jF, pF, HF) => {
        const oF = (0, iF.Lerp)(jF.factor1, pF.factor1, HF),
          vF = (0, iF.Lerp)(jF.factor2, pF.factor2, HF);
        FF.remapData.x = oF, FF.remapData.y = vF - oF
      })), jF._alphaRemapGradients && jF._alphaRemapGradients.length > 0 && HF.n.GetCurrentGradient(jF._ratio, jF._alphaRemapGradients, ((jF, pF, HF) => {
        const oF = (0, iF.Lerp)(jF.factor1, pF.factor1, HF),
          vF = (0, iF.Lerp)(jF.factor2, pF.factor2, HF);
        FF.remapData.z = oF, FF.remapData.w = vF - oF
      }))
    }

    function hj(FF, jF) {
      const pF = (0, iF.Clamp)(jF._actualFrame / jF.targetStopDuration);
      HF.n.GetCurrentGradient(pF, jF._lifeTimeGradients, ((jF, HF) => {
        const oF = jF,
          vF = HF,
          WF = oF.getFactor(),
          tF = vF.getFactor(),
          KF = (pF - oF.gradient) / (vF.gradient - oF.gradient);
        FF.lifeTime = (0, iF.Lerp)(WF, tF, KF)
      })), jF._emitPower = (0, iF.RandomRange)(jF.minEmitPower, jF.maxEmitPower)
    }

    function bj(FF, jF) {
      FF.lifeTime = (0, iF.RandomRange)(jF.minLifeTime, jF.maxLifeTime), jF._emitPower = (0, iF.RandomRange)(jF.minEmitPower, jF.maxEmitPower)
    }

    function Oj(FF, jF) {
      0 === jF._emitPower ? (FF._properties.initialDirection ? FF._properties.initialDirection.wT(FF.direction) : FF._properties.initialDirection = FF.direction.clone(), FF.direction.set(0, 0, 0)) : (FF._properties.initialDirection = null, FF.direction.scaleInPlace(jF._emitPower)), FF.direction.addInPlace(jF._inheritedVelocityOffset)
    }

    function Yj(FF, jF) {
      FF.angularSpeed = (0, iF.RandomRange)(jF.minAngularSpeed, jF.maxAngularSpeed), FF.angle = (0, iF.RandomRange)(jF.minInitialRotation, jF.maxInitialRotation)
    }

    function Xj(FF, jF) {
      FF._properties.currentAngularSpeedGradient = jF._angularSpeedGradients[0], FF.angularSpeed = FF._properties.currentAngularSpeedGradient.getFactor(), FF._properties.currentAngularSpeed1 = FF.angularSpeed, jF._angularSpeedGradients.length > 1 ? FF._properties.currentAngularSpeed2 = jF._angularSpeedGradients[1].getFactor() : FF._properties.currentAngularSpeed2 = FF._properties.currentAngularSpeed1, FF.angle = (0, iF.RandomRange)(jF.minInitialRotation, jF.maxInitialRotation)
    }

    function Qj(FF, jF) {
      FF._properties.initialStartSpriteCellId = jF.startSpriteCellID, FF._properties.initialEndSpriteCellId = jF.endSpriteCellID, FF._properties.initialSpriteCellLoop = jF.spriteCellLoop
    }

    function mj(FF, jF) {
      FF.previousItem = jF.previousItem, FF.nextItem = jF, jF.previousItem && (jF.previousItem.nextItem = FF), jF.previousItem = FF
    }

    function Ij(FF, jF) {
      FF.previousItem = jF, FF.nextItem = jF.nextItem, jF.nextItem && (jF.nextItem.previousItem = FF), jF.nextItem = FF
    }

    function Mj(FF) {
      FF.previousItem && (FF.previousItem.nextItem = FF.nextItem), FF.nextItem && (FF.nextItem.previousItem = FF.previousItem)
    }
    var Tj = pF(43164);
    class Lj extends bF {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(FF) {
        this._startDirectionFunction !== FF && (this._startDirectionFunction = FF, this._directionCreation.process = FF ? Fj : NF)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(FF) {
        this._startPositionFunction !== FF && (this._startPositionFunction = FF, this._positionCreation.process = FF ? tj : Wj)
      }
      set onDispose(FF) {
        this._onDisposeObserver && this.aE.remove(this._onDisposeObserver), this._onDisposeObserver = this.aE.add(FF)
      }
      get BX() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(FF) {
        this._useRampGradients !== FF && (this._useRampGradients = FF, this._resetEffect(), FF ? (this._rampCreation = {
          process: Rj,
          previousItem: null,
          nextItem: null
        }, Ij(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: Dj,
          previousItem: null,
          nextItem: null
        }, Ij(this._remapGradientProcessing, this._gravityProcessing))) : (Mj(this._rampCreation), Mj(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(FF) {
        this._isLocal !== FF && (this._isLocal = FF, FF ? (this._isLocalCreation = {
          process: Kj,
          previousItem: null,
          nextItem: null
        }, Ij(this._isLocalCreation, this._positionCreation)) : Mj(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(FF) {
        this._animationSheetEnabled !== FF && (this._animationSheetEnabled = FF, FF ? (this._sheetCreation = {
          process: Qj,
          previousItem: null,
          nextItem: null
        }, Ij(this._sheetCreation, this._colorDeadCreation)) : Mj(this._sheetCreation), this._reset())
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[FF]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[FF] ?? this._customWrappers[0]
      }
      setCustomEffect(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[jF] = new AF.b(this._engine), this._customWrappers[jF].effect = FF, this._customWrappers[jF].drawContext && (this._customWrappers[jF].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new oF.d), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(FF) {
        if (this.noiseTexture !== FF) {
          if (this._noiseTexture = FF, !FF) return Mj(this._noiseCreation), void Mj(this._noiseProcessing);
          this._noiseCreation = {
            process: gj,
            previousItem: null,
            nextItem: null
          }, Ij(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: ij,
            previousItem: null,
            nextItem: null
          }, Ij(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          tF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          zF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        nF || (nF = !0, LF(dF.e, EF)), (0, BF.d)(), super(FF), this._emitterInverseWorldMatrix = vF.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new vF.q, this.aE = new oF.d, this.onStoppedObservable = new oF.d, this.onStartedObservable = new oF.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new CF.h(0, 0, 0, 0), this._colorDiff = new CF.h(0, 0, 0, 0), this._scaledGravity = vF.q.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = FF => {}, this.recycleParticle = FF => {
          const jF = this._particles.pop();
          jF !== FF && jF.copyTo(FF), jF.metadata = null, this._stockParticles.push(jF)
        }, this._createParticle = () => {
          let FF;
          return 0 !== this._stockParticles.length ? (FF = this._stockParticles.pop(), FF._reset()) : FF = new YF(this), this._prepareParticle(FF), FF
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = jF, this._epsilon = tF, pF && "Scene" !== pF.getClassName() ? (this._engine = pF, this.defaultProjectionMatrix = vF.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = pF || KF.e.LastCreatedScene, this._engine = this._scene.Gl(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.bY.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: bj,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: Wj,
          previousItem: null,
          nextItem: null
        }, Ij(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: NF,
          previousItem: null,
          nextItem: null
        }, Ij(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: Oj,
          previousItem: null,
          nextItem: null
        }, Ij(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: sj,
          previousItem: null,
          nextItem: null
        }, Ij(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Yj,
          previousItem: null,
          nextItem: null
        }, Ij(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: SF,
          previousItem: null,
          nextItem: null
        }, Ij(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: wF,
          previousItem: null,
          nextItem: null
        }, Ij(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, zF || (this._colorProcessing = {
          process: rF,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: PF,
          previousItem: null,
          nextItem: null
        }, Ij(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: vj,
          previousItem: null,
          nextItem: null
        }, Ij(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: zj,
          previousItem: null,
          nextItem: null
        }, Ij(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: lj,
          previousItem: null,
          nextItem: null
        }, Ij(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = WF, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new AF.b(this._engine)
        }, this._customWrappers[0].effect = HF, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new qF.b, this.updateFunction = FF => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((FF => {
            this._noiseTextureData = FF
          })));
          const jF = FF === this._particles;
          for (let pF = 0; pF < FF.length; pF++) {
            const HF = FF[pF];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const oF = HF.age;
            if (HF.age += this._tempScaledUpdateSpeed, HF.age > HF.lifeTime) {
              const FF = HF.age - oF,
                jF = HF.lifeTime - oF;
              this._tempScaledUpdateSpeed = jF * this._tempScaledUpdateSpeed / FF, HF.age = HF.lifeTime
            }
            this._ratio = HF.age / HF.lifeTime, HF._properties.directionScale = this._tempScaledUpdateSpeed;
            let vF = this._updateQueueStart;
            for (; vF;) vF.process(HF, this), vF = vF.nextItem;
            if (this._isAnimationSheetEnabled && !zF && HF.updateCellIndex(), HF._inheritParticleInfoToSubEmitters(), HF.age >= HF.lifeTime) {
              if (this._emitFromParticle(HF), HF._properties.attachedSubEmitters) {
                for (const FF of HF._properties.attachedSubEmitters) FF.particleSystem.disposeOnStop = !0, FF.particleSystem.stop();
                HF._properties.attachedSubEmitters = null
              }
              this.recycleParticle(HF), jF && pF--
            } else;
          }
        }
      }
      serialize(FF) {
        throw new Error("Method not implemented.")
      }
      clone(FF, jF) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = hj : this._lifeTimeCreation.process = bj
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: yj,
          previousItem: null,
          nextItem: null
        }, Ij(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Mj(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(FF) {
        this.targetStopDuration !== FF && (this._targetStopDuration = FF, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(FF, jF, pF) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, FF, jF, pF), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(FF) {
        return this._removeFactorGradient(this._lifeTimeGradients, FF), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(FF, jF, pF) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Zj, this._sizeGradientProcessing = {
          process: Jj,
          previousItem: null,
          nextItem: null
        }, mj(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, FF, jF, pF), this
      }
      removeSizeGradient(FF) {
        return this._removeFactorGradient(this._sizeGradients, FF), 0 === this._sizeGradients?.length && (Mj(this._sizeGradientProcessing), this._sizeCreation.process = sj), this
      }
      addColorRemapGradient(FF, jF, pF) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, FF, jF, pF), this
      }
      removeColorRemapGradient(FF) {
        return this._removeFactorGradient(this._colorRemapGradients, FF), this
      }
      addAlphaRemapGradient(FF, jF, pF) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, FF, jF, pF), this
      }
      removeAlphaRemapGradient(FF) {
        return this._removeFactorGradient(this._alphaRemapGradients, FF), this
      }
      addAngularSpeedGradient(FF, jF, pF) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = Xj, this._angularSpeedGradientProcessing = {
          process: kF,
          previousItem: null,
          nextItem: null
        }, mj(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, FF, jF, pF), this
      }
      removeAngularSpeedGradient(FF) {
        return this._removeFactorGradient(this._angularSpeedGradients, FF), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Yj, Mj(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(FF, jF, pF) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: jj,
          previousItem: null,
          nextItem: null
        }, Ij(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Hj,
          previousItem: null,
          nextItem: null
        }, mj(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, FF, jF, pF), this
      }
      removeVelocityGradient(FF) {
        return this._removeFactorGradient(this._velocityGradients, FF), 0 === this._velocityGradients?.length && (Mj(this._velocityCreation), Mj(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(FF, jF, pF) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: pj,
          previousItem: null,
          nextItem: null
        }, Ij(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: oj,
          previousItem: null,
          nextItem: null
        }, Ij(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, FF, jF, pF), this
      }
      removeLimitVelocityGradient(FF) {
        return this._removeFactorGradient(this._limitVelocityGradients, FF), 0 === this._limitVelocityGradients?.length && (Mj(this._limitVelocityCreation), Mj(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(FF, jF, pF) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: Cj,
          previousItem: null,
          nextItem: null
        }, mj(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: qj,
          previousItem: null,
          nextItem: null
        }, mj(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, FF, jF, pF), this
      }
      removeDragGradient(FF) {
        return this._removeFactorGradient(this._dragGradients, FF), 0 === this._dragGradients?.length && (Mj(this._dragCreation), Mj(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(FF, jF, pF) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, FF, jF, pF), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(FF) {
        return this._removeFactorGradient(this._startSizeGradients, FF), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const FF = new Uint8Array(4 * this._rawTextureWidth),
          jF = CF.k.Color3[0];
        for (let pF = 0; pF < this._rawTextureWidth; pF++) {
          const oF = pF / this._rawTextureWidth;
          HF.n.GetCurrentGradient(oF, this._rampGradients, ((HF, oF, vF) => {
            CF.e.LerpToRef(HF.color, oF.color, vF, jF), FF[4 * pF] = 255 * jF.r, FF[4 * pF + 1] = 255 * jF.g, FF[4 * pF + 2] = 255 * jF.b, FF[4 * pF + 3] = 255
          }))
        }
        this._rampGradientsTexture = tF.b.CreateRGBATexture(FF, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((FF, jF) => FF.gradient < jF.gradient ? -1 : FF.gradient > jF.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(FF, jF) {
        this._rampGradients || (this._rampGradients = []);
        const pF = new HF.f(FF, jF);
        return this._rampGradients.push(pF), this._syncRampGradientTexture(), this
      }
      removeRampGradient(FF) {
        return this._removeGradientAndTexture(FF, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(FF, jF, pF) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = cF, this._colorProcessing.process = uF);
        const oF = new HF.d(FF, jF, pF);
        return this._colorGradients.push(oF), this._colorGradients.sort(((FF, jF) => FF.gradient < jF.gradient ? -1 : FF.gradient > jF.gradient ? 1 : 0)), this
      }
      removeColorGradient(FF) {
        if (!this._colorGradients) return this;
        let jF = 0;
        for (const pF of this._colorGradients) {
          if (pF.gradient === FF) {
            this._colorGradients.splice(jF, 1);
            break
          }
          jF++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = SF, this._colorProcessing.process = rF), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const FF of this._drawWrappers)
            if (FF)
              for (const jF of FF) jF?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(FF, jF, pF, HF, oF) {
        return oF[4 * (((FF = .5 * Math.abs(FF) + .5) * pF % pF | 0) + ((jF = .5 * Math.abs(jF) + .5) * HF % HF | 0) * pF)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const FF = this._engine,
          jF = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * jF), this._vertexBuffer = new WF.b(FF, this._vertexData, !0, jF);
        let pF = 0;
        const HF = this._vertexBuffer.createVertexBuffer(WF.j.PositionKind, pF, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[WF.j.PositionKind] = HF, pF += 3;
        const oF = this._vertexBuffer.createVertexBuffer(WF.j.ColorKind, pF, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[WF.j.ColorKind] = oF, pF += 4;
        const vF = this._vertexBuffer.createVertexBuffer("angle", pF, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = vF, pF += 1;
        const tF = this._vertexBuffer.createVertexBuffer("size", pF, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = tF, pF += 2, this._isAnimationSheetEnabled) {
          const FF = this._vertexBuffer.createVertexBuffer("cellIndex", pF, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = FF, pF += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const FF = this._vertexBuffer.createVertexBuffer("direction", pF, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = FF, pF += 3
        }
        if (this._useRampGradients) {
          const FF = this._vertexBuffer.createVertexBuffer("remapData", pF, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = FF, pF += 4
        }
        let KF;
        if (this._useInstancing) {
          const jF = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new WF.b(FF, jF, !1, 2), KF = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else KF = this._vertexBuffer.createVertexBuffer("offset", pF, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = KF, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const FF = [],
          jF = [];
        let pF = 0;
        for (let HF = 0; HF < this._capacity; HF++) FF.push(pF), FF.push(pF + 1), FF.push(pF + 2), FF.push(pF), FF.push(pF + 2), FF.push(pF + 3), jF.push(pF, pF + 1, pF + 1, pF + 2, pF + 2, pF + 3, pF + 3, pF, pF, pF + 3), pF += 4;
        this._indexBuffer = this._engine.createIndexBuffer(FF), this._linesIndexBuffer = this._engine.createIndexBuffer(jF)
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (FF) return this.startDelay = FF, void setTimeout((() => {
          this.start(0)
        }), FF);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const FF = this.noiseTexture;
          if (FF && FF.onGeneratedObservable) FF.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let jF = 0; jF < this.preWarmCycles; jF++) this.animate(!0), FF.render()
            }))
          }));
          else
            for (let jF = 0; jF < this.preWarmCycles; jF++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(FF))
      }
      _postStop(FF) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(FF, jF, pF, HF) {
        let oF = FF * this._vertexBufferSize;
        const WF = vF.m.wl[0].wT(this._scene?.floatingOriginOffset || vF.q.ZeroReadOnly);
        if (this._vertexData[oF++] = jF.position.x + this.worldOffset.x - WF.x, this._vertexData[oF++] = jF.position.y + this.worldOffset.y - WF.y, this._vertexData[oF++] = jF.position.z + this.worldOffset.z - WF.z, this._vertexData[oF++] = jF.color.r, this._vertexData[oF++] = jF.color.g, this._vertexData[oF++] = jF.color.b, this._vertexData[oF++] = jF.color.a, this._vertexData[oF++] = jF.angle, this._vertexData[oF++] = jF.scale.x * jF.size, this._vertexData[oF++] = jF.scale.y * jF.size, this._isAnimationSheetEnabled && (this._vertexData[oF++] = jF.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[oF++] = jF.direction.x, this._vertexData[oF++] = jF.direction.y, this._vertexData[oF++] = jF.direction.z);
        else if (jF._properties.initialDirection) {
          let FF = jF._properties.initialDirection;
          this.isLocal && (vF.q.TransformNormalToRef(FF, this._emitterWorldMatrix, vF.m.wl[0]), FF = vF.m.wl[0]), 0 === FF.x && 0 === FF.z && (FF.x = .001), this._vertexData[oF++] = FF.x, this._vertexData[oF++] = FF.y, this._vertexData[oF++] = FF.z
        } else {
          let FF = jF.direction;
          this.isLocal && (vF.q.TransformNormalToRef(FF, this._emitterWorldMatrix, vF.m.wl[0]), FF = vF.m.wl[0]), 0 === FF.x && 0 === FF.z && (FF.x = .001), this._vertexData[oF++] = FF.x, this._vertexData[oF++] = FF.y, this._vertexData[oF++] = FF.z
        }
        this._useRampGradients && jF.remapData && (this._vertexData[oF++] = jF.remapData.x, this._vertexData[oF++] = jF.remapData.y, this._vertexData[oF++] = jF.remapData.z, this._vertexData[oF++] = jF.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === pF ? pF = this._epsilon : 1 === pF && (pF = 1 - this._epsilon), 0 === HF ? HF = this._epsilon : 1 === HF && (HF = 1 - this._epsilon)), this._vertexData[oF++] = pF, this._vertexData[oF] = HF)
      }
      _prepareParticle(FF) {}
      _createNewOnes(FF) {
        let jF;
        for (let pF = 0; pF < FF && this._particles.length !== this._capacity; pF++) {
          jF = this._createParticle(), this._particles.push(jF);
          let FF = this._createQueueStart;
          for (; FF;) FF.process(jF, this), FF = FF.nextItem;
          jF._inheritParticleInfoToSubEmitters()
        }
      }
      _update(FF) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const FF = this.emitter;
          this._emitterWorldMatrix = FF.getWorldMatrix()
        } else {
          const FF = this.emitter;
          this._emitterWorldMatrix = vF.e.Translation(FF.x, FF.y, FF.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(FF)
      }
      static _GetAttributeNamesOrOptions() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = [WF.j.PositionKind, WF.j.ColorKind, "angle", "offset", "size"];
        return FF && HF.push("cellIndex"), jF || HF.push("direction"), pF && HF.push("remapData"), HF
      }
      static _GetEffectCreationOptions() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, UF.d)(HF), FF && HF.push("particlesInfos"), jF && HF.push("logarithmicDepthConstant"), pF && (HF.push("vFogInfos"), HF.push("vFogColor")), HF
      }
      fillDefines(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, UF.n)(this, this._scene, FF), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && FF.push("#define FOG")), this._isAnimationSheetEnabled && FF.push("#define ANIMATESHEET"), this.useLogarithmicDepth && FF.push("#define LOGARITHMICDEPTH"), jF === bF.BLENDMODE_MULTIPLY && FF.push("#define BLENDMULTIPLYMODE"), this.isLocal && FF.push("#define LOCAL"), this._useRampGradients && FF.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (FF.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            FF.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            FF.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && FF.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            FF.push("#define BILLBOARDMODE_ALL")
        }
        pF && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), FF.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(FF, jF, pF) {
        jF.push(...Lj._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), FF.push(...Lj._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), pF.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, GF.g)(FF, this._imageProcessingConfigurationDefines), (0, GF.d)(pF, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(FF) {
        var jF;
        const pF = this._getCustomDrawWrapper(FF);
        if (pF?.effect) return pF;
        const HF = [];
        this.fillDefines(HF, FF);
        const vF = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          WF = Tj.b._PrepareStringDefines(vF, HF),
          tF = WF ? Tj.b.GetConfiguration(vF) : void 0;
        let KF = this._drawWrappers[vF];
        KF || (KF = this._drawWrappers[vF] = [], 0 === vF || this._renderPassObserver || (this._renderPassObserver = ((jF = this._engine)._onReleaseRenderPassObservable ?? (jF._onReleaseRenderPassObservable = new oF.d)).add((FF => {
          const jF = this._drawWrappers[FF];
          if (jF) {
            for (const FF of jF) FF?.dispose();
            delete this._drawWrappers[FF]
          }
        }))));
        let zF = KF[FF];
        zF || (zF = new AF.b(this._engine), zF.drawContext && (zF.drawContext.useInstancing = this._useInstancing), KF[FF] = zF);
        const CF = HF.join("\n");
        if (zF.defines !== CF) {
          const FF = [],
            jF = [],
            pF = [];
          this.fillUniformsAttributesAndSamplerNames(jF, FF, pF), WF && (jF.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== tF?.defines.PREPASS_LOCAL_POSITION_INDEX && jF.push("inverseEmitterWM", "geometryWorldOffset")), zF.setEffect(this._engine.createEffect("particles", {
            attributes: FF,
            uniformsNames: jF,
            samplers: pF,
            defines: CF,
            shaderLanguage: this._shaderLanguage,
            multiTarget: WF,
            indexParameters: WF ? {
              buffersCount: tF?._mrtCount ?? 0
            } : void 0
          }, this._engine), CF)
        }
        return zF
      }
      _bindGeometryRendering(FF) {
        const jF = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          pF = Tj.b.GetConfiguration(jF);
        if (!pF?._defines) return;
        FF.setFloat("objectId", 0), FF.setInt("meshBlendTag", 0);
        const HF = this._scene?.activeCamera;
        if (FF.setFloat2("cameraInfo", HF?.minZ ?? 0, HF?.maxZ ?? 1), this.isLocal && void 0 !== pF.defines.PREPASS_LOCAL_POSITION_INDEX) {
          FF.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const jF = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || vF.q.ZeroReadOnly, vF.m.wl[0]);
          FF.setVector3("geometryWorldOffset", jF)
        }
      }
      animate() {
        let FF, jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!jF && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (jF ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) FF = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const jF = this._calculateEmitRate();
            FF = jF * this._scaledUpdateSpeed | 0, this._newPartsExcess += jF * this._scaledUpdateSpeed - FF
          }
          if (this._newPartsExcess > 1 && (FF += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? FF = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(FF), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !jF) {
            let FF = 0;
            for (let jF = 0; jF < this._particles.length; jF++) {
              const pF = this._particles[jF];
              this._appendParticleVertices(FF, pF), FF += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const FF = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  jF = this._particles.length;
                jF < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, jF * FF, this._fixedCapacityHighWaterMark * FF), this._fixedCapacityHighWaterMark = jF, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const FF = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * FF), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let FF = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const jF = this._actualFrame / this.targetStopDuration;
          HF.n.GetCurrentGradient(jF, this._emitRateGradients, ((jF, pF, HF) => {
            jF !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = pF.getFactor(), this._currentEmitRateGradient = jF), FF = (0, iF.Lerp)(this._currentEmitRate1, this._currentEmitRate2, HF)
          }))
        }
        return FF
      }
      _appendParticleVertices(FF, jF) {
        this._appendParticleVertex(FF++, jF, 0, 0), this._useInstancing || (this._appendParticleVertex(FF++, jF, 1, 0), this._appendParticleVertex(FF++, jF, 1, 1), this._appendParticleVertex(FF, jF, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Lj.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([pF.e(680).then((() => pF(65755))), pF.e(674).then((() => pF(65759)))])) : await Promise.all([pF.e(663).then((() => pF(65767))), Promise.all([pF.e(656), pF.e(689)]).then((() => pF(65775)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== bF.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(bF.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(bF.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(FF) {
        const jF = this._getWrapper(FF),
          pF = jF.effect,
          HF = this._engine;
        HF.enableEffect(jF);
        const oF = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        pF.setTexture("diffuseSampler", this.particleTexture), pF.setMatrix("view", oF);
        const WF = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (pF.setMatrix("projection", WF), this._isAnimationSheetEnabled && this.particleTexture) {
          const FF = this.particleTexture.getBaseSize();
          pF.setFloat3("particlesInfos", this.spriteCellWidth / FF.width, this.spriteCellHeight / FF.height, this.spriteCellWidth / FF.width)
        }
        if (pF.setVector2("translationPivot", this.translationPivot), pF.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const FF = this._scene.activeCamera;
          pF.setVector3("eyePosition", FF.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), pF.setTexture("rampSampler", this._rampGradientsTexture));
        const tF = pF.defines;
        this._scene && ((0, UF.g)(pF, this, this._scene), this.applyFog && (0, eF.h)(this._scene, void 0, pF)), tF.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (oF.invertToRef(vF.m.Matrix[0]), pF.setMatrix("invView", vF.m.Matrix[0])), pF._multiTarget && this._bindGeometryRendering(pF), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? HF.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, pF) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, pF)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? HF.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, pF) : HF.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, pF), this.useLogarithmicDepth && this._scene && (0, eF.r)(tF, pF, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(pF), this._setEngineBasedOnBlendMode(FF), pF._multiTarget && Tj.b._BindZeroAlphaDiscard(HF, pF);
        let KF = !1;
        try {
          Tj.b._BindAttachmentsForEffect(HF, pF) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(pF), this._useInstancing ? this._scene?.forceWireframe ? HF.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : HF.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? HF.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : HF.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), KF = !0)
        } finally {
          Tj.b._RestoreAttachments(HF)
        }
        return KF ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const FF = this._engine;
        let jF;
        return FF.setState && (FF.setState(!1), this.forceDepthWrite && FF.setDepthWrite(!0)), jF = this.blendMode === bF.BLENDMODE_MULTIPLYADD ? this._render(bF.BLENDMODE_MULTIPLY) + this._render(bF.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), jF
      }
      _onDispose() {}
      dispose() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), FF && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), FF && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(jF, pF), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const FF = this._scene.bY.indexOf(this);
          FF > -1 && this._scene.bY.splice(FF, 1), this._scene._activeParticleSystems.dispose()
        }
        this.aE.notifyObservers(this), this.aE.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Lj.ForceGLSL = !1;
    var xj, fj = pF(39443);
    ! function(FF) {
      FF[FF.ATTACHED = 0] = "ATTACHED", FF[FF.END = 1] = "END"
    }(xj || (xj = {}));
    class aj {
      constructor(FF) {
        if (this.particleSystem = FF, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !FF.emitter || !FF.emitter.dispose) {
          const jF = (0, fj.c)("BABYLON.AbstractMesh");
          FF.emitter = new jF("SubemitterSystemEmitter", FF.TE()), FF._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let FF = this.particleSystem.emitter;
        if (FF) {
          if (FF instanceof vF.q) FF = FF.clone();
          else if (-1 !== FF.getClassName().indexOf("Mesh")) {
            FF = new((0, fj.c)("BABYLON.Mesh"))("", FF.TE()), FF.isVisible = !1
          }
        } else FF = new vF.q;
        const jF = new aj(this.particleSystem.clone(this.particleSystem.name, FF));
        return jF.particleSystem.name += "Clone", jF.type = this.type, jF.inheritDirection = this.inheritDirection, jF.inheritedVelocityAmount = this.inheritedVelocityAmount, jF.particleSystem._disposeEmitterOnDispose = !0, jF.particleSystem.disposeOnStop = !0, jF
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = {};
        return jF.type = this.type, jF.inheritDirection = this.inheritDirection, jF.inheritedVelocityAmount = this.inheritedVelocityAmount, jF.particleSystem = this.particleSystem.serialize(FF), jF
      }
      static _ParseParticleSystem(FF, jF, pF) {
        throw (0, VF.l)("ParseParticle")
      }
      static Parse(FF, jF, pF) {
        const HF = FF.particleSystem,
          oF = new aj(aj._ParseParticleSystem(HF, jF, pF, !0));
        return oF.type = FF.type, oF.inheritDirection = FF.inheritDirection, oF.inheritedVelocityAmount = FF.inheritedVelocityAmount, oF.particleSystem._isSubEmitter = !0, oF
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Vj = pF(42709),
      Ej = pF(42835);
    const dj = () => {};
    class nj {
      constructor() {
        this.particlePositionGenerator = dj, this.particleDestinationGenerator = dj, this.particleDirectionGenerator = dj
      }
      startDirectionFunction(FF, jF, pF, HF) {
        const oF = vF.m.wl[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== dj) this.particleDirectionGenerator(-1, pF, oF);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== dj) {
          this.particleDestinationGenerator(-1, pF, oF);
          const FF = vF.m.wl[1];
          oF.subtractToRef(pF.position, FF), FF.scaleToRef(1 / pF.lifeTime, oF)
        } else oF.set(0, 0, 0);
        HF ? jF.wT(oF) : vF.q.TransformNormalToRef(oF, FF, jF)
      }
      startPositionFunction(FF, jF, pF, HF) {
        const oF = vF.m.wl[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== dj ? this.particlePositionGenerator(-1, pF, oF) : oF.set(0, 0, 0), HF ? jF.wT(oF) : vF.q.TransformCoordinatesToRef(oF, FF, jF)
      }
      clone() {
        const FF = new nj;
        return gF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {}
      buildUniformLayout(FF) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.particlePositionGenerator = this.particlePositionGenerator, FF.particleDestinationGenerator = this.particleDestinationGenerator, FF
      }
      parse(FF) {
        FF.particlePositionGenerator && (this.particlePositionGenerator = FF.particlePositionGenerator), FF.particleDestinationGenerator && (this.particleDestinationGenerator = FF.particleDestinationGenerator)
      }
    }
    const Bj = vF.q.Zero(),
      Aj = vF.q.Zero(),
      Uj = vF.q.Zero();
    class ej {
      constructor() {
        this.strength = 0, this.position = vF.q.Zero()
      }
      _processParticle(FF, jF) {
        this.position.subtractToRef(FF.position, Bj);
        const pF = Bj.lengthSquared() + 1;
        Bj.normalize().scaleToRef(this.strength / pF, Aj), Aj.scaleToRef(jF._tempScaledUpdateSpeed, Uj), FF.direction.addInPlace(Uj)
      }
      serialize() {
        return {
          position: this.position.RvF(),
          strength: this.strength
        }
      }
    }
    const Gj = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Sj extends Lj {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = FF => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const jF = Math.floor(Math.random() * this._subEmitters.length);
          for (const pF of this._subEmitters[jF])
            if (1 === pF.type) {
              const jF = pF.clone();
              FF._inheritParticleInfoToSubEmitter(jF), jF.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(jF.particleSystem), jF.particleSystem.start()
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
      set flowMap(FF) {
        this._flowMap !== FF && (this._flowMap = FF, this._flowMapUpdate && (Mj(this._flowMapUpdate), this._flowMapUpdate = null), FF && (this._flowMapUpdate = {
          process: FF => {
            const jF = this.TE()?.getTransformMatrix();
            this._flowMap._processParticle(FF, this.flowMapStrength * this._tempScaledUpdateSpeed, jF)
          },
          previousItem: null,
          nextItem: null
        }, Ij(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(FF) {
        super.addAttractor(FF), 1 === this._attractors.length && (this._attractorUpdate = {
          process: FF => {
            for (const jF of this._attractors) jF._processParticle(FF, this)
          },
          previousItem: null,
          nextItem: null
        }, Ij(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(FF) {
        super.removeAttractor(FF), 0 === this._attractors.length && this._attractorUpdate && Mj(this._attractorUpdate)
      }
      start() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(FF)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const FF of this.subEmitters) FF instanceof Sj ? this._subEmitters.push([new aj(FF)]) : FF instanceof aj ? this._subEmitters.push([FF]) : FF instanceof Array && this._subEmitters.push(FF)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const FF of this.activeSubSystems) FF.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const FF = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== FF && this._rootParticleSystem.activeSubSystems.splice(FF, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(FF) {
        FF && this._stopSubEmitters()
      }
      _prepareParticle(FF) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const jF = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          FF._properties.attachedSubEmitters = [];
          for (const pF of jF)
            if (0 === pF.type) {
              const jF = pF.clone();
              FF._properties.attachedSubEmitters.push(jF), jF.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), FF && this.particles)
          for (const pF of this.particles)
            if (pF._properties.attachedSubEmitters)
              for (let FF = pF._properties.attachedSubEmitters.length - 1; FF >= 0; FF -= 1) pF._properties.attachedSubEmitters[FF].dispose();
        if (jF && this.activeSubSystems)
          for (let pF = this.activeSubSystems.length - 1; pF >= 0; pF -= 1) this.activeSubSystems[pF].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let FF = 0; FF < this._subEmitters.length; FF++)
            for (const jF of this._subEmitters[FF]) jF.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(FF, jF, pF, HF) {
        let oF;
        oF = pF instanceof Vj.b ? null : pF;
        const WF = (0, fj.c)("BABYLON.Texture");
        if (WF && oF)
          if (FF.texture) jF.particleTexture = WF.Parse(FF.texture, oF, HF);
          else if (FF.textureName) {
          const pF = FF.textureSettings;
          if (jF.particleTexture = new WF(HF + FF.textureName, oF, !1, void 0 === FF.invertY || FF.invertY, pF ? pF.samplingMode : void 0), jF.particleTexture.name = FF.textureName, pF) {
            const FF = jF.particleTexture;
            for (const jF of Gj) void 0 !== pF[jF] && (FF[jF] = pF[jF])
          }
        }
        if (FF.emitterId || 0 === FF.emitterId || void 0 !== FF.emitter ? (FF.emitterId || 0 === FF.emitterId) && oF ? (jF.emitter = oF.getLastMeshById(FF.emitterId), jF.emitter || (jF.emitter = vF.q.Zero())) : jF.emitter = vF.q.FromArray(FF.emitter) : jF.emitter = vF.q.Zero(), jF.isLocal = !!FF.isLocal, void 0 !== FF.renderingGroupId && (jF.renderingGroupId = FF.renderingGroupId), void 0 !== FF.isBillboardBased && (jF.isBillboardBased = FF.isBillboardBased), void 0 !== FF.billboardMode && (jF.billboardMode = FF.billboardMode), void 0 !== FF.useLogarithmicDepth && (jF.useLogarithmicDepth = FF.useLogarithmicDepth), FF.animations) {
          for (let pF = 0; pF < FF.animations.length; pF++) {
            const HF = FF.animations[pF],
              oF = (0, fj.c)("BABYLON.Animation");
            oF && jF.animations.push(oF.Parse(HF))
          }
          jF.beginAnimationOnStart = FF.beginAnimationOnStart, jF.beginAnimationFrom = FF.beginAnimationFrom, jF.beginAnimationTo = FF.beginAnimationTo, jF.beginAnimationLoop = FF.beginAnimationLoop
        }
        if (FF.autoAnimate && oF && oF.beginAnimation(jF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), jF.startDelay = 0 | FF.startDelay, jF.minAngularSpeed = FF.minAngularSpeed, jF.maxAngularSpeed = FF.maxAngularSpeed, jF.minSize = FF.minSize, jF.maxSize = FF.maxSize, FF.minScaleX && (jF.minScaleX = FF.minScaleX, jF.maxScaleX = FF.maxScaleX, jF.minScaleY = FF.minScaleY, jF.maxScaleY = FF.maxScaleY), void 0 !== FF.preWarmCycles && (jF.preWarmCycles = FF.preWarmCycles, jF.preWarmStepOffset = FF.preWarmStepOffset), void 0 !== FF.minInitialRotation && (jF.minInitialRotation = FF.minInitialRotation, jF.maxInitialRotation = FF.maxInitialRotation), jF.minLifeTime = FF.minLifeTime, jF.maxLifeTime = FF.maxLifeTime, jF.minEmitPower = FF.minEmitPower, jF.maxEmitPower = FF.maxEmitPower, jF.emitRate = FF.emitRate, jF.gravity = vF.q.FromArray(FF.gravity), FF.noiseStrength && (jF.noiseStrength = vF.q.FromArray(FF.noiseStrength)), jF.color1 = CF.h.FromArray(FF.color1), jF.color2 = CF.h.FromArray(FF.color2), jF.colorDead = CF.h.FromArray(FF.colorDead), jF.updateSpeed = FF.updateSpeed, jF.targetStopDuration = FF.targetStopDuration, jF.blendMode = FF.blendMode, FF.colorGradients)
          for (const vF of FF.colorGradients) jF.addColorGradient(vF.gradient, CF.h.FromArray(vF.color1), vF.color2 ? CF.h.FromArray(vF.color2) : void 0);
        if (FF.rampGradients) {
          for (const pF of FF.rampGradients) jF.addRampGradient(pF.gradient, CF.e.FromArray(pF.color));
          jF.useRampGradients = FF.useRampGradients
        }
        if (FF.colorRemapGradients)
          for (const vF of FF.colorRemapGradients) jF.addColorRemapGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.alphaRemapGradients)
          for (const vF of FF.alphaRemapGradients) jF.addAlphaRemapGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.sizeGradients)
          for (const vF of FF.sizeGradients) jF.addSizeGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.angularSpeedGradients)
          for (const vF of FF.angularSpeedGradients) jF.addAngularSpeedGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.velocityGradients)
          for (const vF of FF.velocityGradients) jF.addVelocityGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.dragGradients)
          for (const vF of FF.dragGradients) jF.addDragGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.emitRateGradients)
          for (const vF of FF.emitRateGradients) jF.addEmitRateGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.startSizeGradients)
          for (const vF of FF.startSizeGradients) jF.addStartSizeGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.lifeTimeGradients)
          for (const vF of FF.lifeTimeGradients) jF.addLifeTimeGradient(vF.gradient, void 0 !== vF.factor1 ? vF.factor1 : vF.factor, vF.factor2);
        if (FF.limitVelocityGradients) {
          for (const pF of FF.limitVelocityGradients) jF.addLimitVelocityGradient(pF.gradient, void 0 !== pF.factor1 ? pF.factor1 : pF.factor, pF.factor2);
          jF.limitVelocityDamping = FF.limitVelocityDamping
        }
        if (FF.noiseTexture && oF) {
          const pF = (0, fj.c)("BABYLON.ProceduralTexture");
          jF.noiseTexture = pF.Parse(FF.noiseTexture, oF, HF)
        }
        let tF;
        if (FF.particleEmitterType) {
          switch (FF.particleEmitterType.type) {
            case "SphereParticleEmitter":
              tF = new ZF;
              break;
            case "SphereDirectedParticleEmitter":
              tF = new yF;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              tF = new RF;
              break;
            case "ConeDirectedParticleEmitter":
              tF = new DF;
              break;
            case "CylinderParticleEmitter":
              tF = new JF.d;
              break;
            case "CylinderDirectedParticleEmitter":
              tF = new JF.c;
              break;
            case "HemisphericParticleEmitter":
              tF = new sF;
              break;
            case "PointParticleEmitter":
              tF = new lF;
              break;
            case "MeshParticleEmitter":
              tF = new hF;
              break;
            case "CustomParticleEmitter":
              tF = new nj;
              break;
            default:
              tF = new qF.b
          }
          tF.parse(FF.particleEmitterType, oF)
        } else tF = new qF.b, tF.parse(FF, oF);
        jF.particleEmitterType = tF, jF.startSpriteCellID = FF.startSpriteCellID, jF.endSpriteCellID = FF.endSpriteCellID, jF.spriteCellLoop = FF.spriteCellLoop ?? !0, jF.spriteCellWidth = FF.spriteCellWidth, jF.spriteCellHeight = FF.spriteCellHeight, jF.spriteCellChangeSpeed = FF.spriteCellChangeSpeed, jF.spriteRandomStartCell = FF.spriteRandomStartCell, jF.disposeOnStop = FF.disposeOnStop ?? !1, jF.manualEmitCount = FF.manualEmitCount ?? -1
      }
      static Parse(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = arguments.length > 4 ? arguments[4] : void 0;
        const WF = FF.name;
        let tF, KF, zF = null,
          qF = null;
        if (jF instanceof Vj.b ? tF = jF : (KF = jF, tF = KF.Gl()), FF.customShader && (0, VF.d)(tF.createEffectForParticles)) {
          qF = FF.customShader;
          const jF = qF.shaderOptions.defines.length > 0 ? qF.shaderOptions.defines.join("\n") : "";
          zF = tF.createEffectForParticles(qF.shaderPath.fragmentElement, qF.shaderOptions.uniforms, qF.shaderOptions.samplers, jF)
        }
        const gF = new Sj(WF, oF || FF.Nq, jF, zF, FF.isAnimationSheetEnabled);
        if (gF.customShader = qF, gF._rootUrl = pF, FF.id && (gF.id = FF.id), FF.subEmitters) {
          gF.subEmitters = [];
          for (const HF of FF.subEmitters) {
            const FF = [];
            for (const oF of HF) FF.push(aj.Parse(oF, jF, pF));
            gF.subEmitters.push(FF)
          }
        }
        if (FF.attractors)
          for (const CF of FF.attractors) {
            const FF = new ej;
            FF.position = vF.q.FromArray(CF.position), FF.strength = CF.strength, gF.addAttractor(FF)
          }
        return Sj._Parse(FF, gF, jF, pF), FF.textureMask && (gF.textureMask = CF.h.FromArray(FF.textureMask)), FF.worldOffset && (gF.worldOffset = vF.q.FromArray(FF.worldOffset)), FF.preventAutoStart && (gF.preventAutoStart = FF.preventAutoStart), FF.metadata && (gF.metadata = FF.metadata), HF || gF.preventAutoStart || gF.start(), gF
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = {};
        if (Sj._Serialize(jF, this, FF), jF.textureMask = this.textureMask.RvF(), jF.customShader = this.customShader, jF.preventAutoStart = this.preventAutoStart, jF.worldOffset = this.worldOffset.RvF(), this.metadata && (jF.metadata = this.metadata), this.subEmitters) {
          jF.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const pF of this._subEmitters) {
            const HF = [];
            for (const jF of pF) jF.particleSystem.doNotSerialize || HF.push(jF.serialize(FF));
            jF.subEmitters.push(HF)
          }
        }
        if (this._attractors && this._attractors.length) {
          jF.attractors = [];
          for (const FF of this._attractors) jF.attractors.push(FF.serialize())
        }
        return jF
      }
      static _Serialize(FF, jF, pF) {
        if (FF.name = jF.name, FF.id = jF.id, FF.Nq = jF.getCapacity(), FF.disposeOnStop = jF.disposeOnStop, FF.manualEmitCount = jF.manualEmitCount, jF.emitter.position) {
          const pF = jF.emitter;
          FF.emitterId = pF.id
        } else {
          const pF = jF.emitter;
          FF.emitter = pF.RvF()
        }
        if (jF.particleEmitterType && (FF.particleEmitterType = jF.particleEmitterType.serialize()), jF.particleTexture)
          if (pF) FF.texture = jF.particleTexture.serialize();
          else {
            const pF = jF.particleTexture;
            FF.textureName = jF.particleTexture.name, FF.invertY = !!pF._invertY;
            const HF = {};
            for (const FF of Gj) HF[FF] = pF[FF];
            HF.samplingMode = pF.samplingMode, FF.textureSettings = HF
          } FF.isLocal = jF.isLocal, Ej.b.AppendSerializedAnimations(jF, FF), FF.beginAnimationOnStart = jF.beginAnimationOnStart, FF.beginAnimationFrom = jF.beginAnimationFrom, FF.beginAnimationTo = jF.beginAnimationTo, FF.beginAnimationLoop = jF.beginAnimationLoop, FF.startDelay = jF.startDelay, FF.renderingGroupId = jF.renderingGroupId, FF.isBillboardBased = jF.isBillboardBased, FF.billboardMode = jF.billboardMode, FF.minAngularSpeed = jF.minAngularSpeed, FF.maxAngularSpeed = jF.maxAngularSpeed, FF.minSize = jF.minSize, FF.maxSize = jF.maxSize, FF.minScaleX = jF.minScaleX, FF.maxScaleX = jF.maxScaleX, FF.minScaleY = jF.minScaleY, FF.maxScaleY = jF.maxScaleY, FF.minEmitPower = jF.minEmitPower, FF.maxEmitPower = jF.maxEmitPower, FF.minLifeTime = jF.minLifeTime, FF.maxLifeTime = jF.maxLifeTime, FF.emitRate = jF.emitRate, FF.gravity = jF.gravity.RvF(), FF.noiseStrength = jF.noiseStrength.RvF(), FF.color1 = jF.color1.RvF(), FF.color2 = jF.color2.RvF(), FF.colorDead = jF.colorDead.RvF(), FF.updateSpeed = jF.updateSpeed, FF.targetStopDuration = jF.targetStopDuration, FF.blendMode = jF.blendMode, FF.preWarmCycles = jF.preWarmCycles, FF.preWarmStepOffset = jF.preWarmStepOffset, FF.minInitialRotation = jF.minInitialRotation, FF.maxInitialRotation = jF.maxInitialRotation, FF.startSpriteCellID = jF.startSpriteCellID, FF.spriteCellLoop = jF.spriteCellLoop, FF.endSpriteCellID = jF.endSpriteCellID, FF.spriteCellChangeSpeed = jF.spriteCellChangeSpeed, FF.spriteCellWidth = jF.spriteCellWidth, FF.spriteCellHeight = jF.spriteCellHeight, FF.spriteRandomStartCell = jF.spriteRandomStartCell, FF.isAnimationSheetEnabled = jF.isAnimationSheetEnabled, FF.useLogarithmicDepth = jF.useLogarithmicDepth;
        const HF = jF.getColorGradients();
        if (HF) {
          FF.colorGradients = [];
          for (const jF of HF) {
            const pF = {
              gradient: jF.gradient,
              color1: jF.color1.RvF()
            };
            jF.color2 ? pF.color2 = jF.color2.RvF() : pF.color2 = jF.color1.RvF(), FF.colorGradients.push(pF)
          }
        }
        const oF = jF.getRampGradients();
        if (oF) {
          FF.rampGradients = [];
          for (const jF of oF) {
            const pF = {
              gradient: jF.gradient,
              color: jF.color.RvF()
            };
            FF.rampGradients.push(pF)
          }
          FF.useRampGradients = jF.useRampGradients
        }
        const vF = jF.getColorRemapGradients();
        if (vF) {
          FF.colorRemapGradients = [];
          for (const jF of vF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.colorRemapGradients.push(pF)
          }
        }
        const WF = jF.getAlphaRemapGradients();
        if (WF) {
          FF.alphaRemapGradients = [];
          for (const jF of WF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.alphaRemapGradients.push(pF)
          }
        }
        const tF = jF.getSizeGradients();
        if (tF) {
          FF.sizeGradients = [];
          for (const jF of tF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.sizeGradients.push(pF)
          }
        }
        const KF = jF.getAngularSpeedGradients();
        if (KF) {
          FF.angularSpeedGradients = [];
          for (const jF of KF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.angularSpeedGradients.push(pF)
          }
        }
        const zF = jF.getVelocityGradients();
        if (zF) {
          FF.velocityGradients = [];
          for (const jF of zF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.velocityGradients.push(pF)
          }
        }
        const CF = jF.getDragGradients();
        if (CF) {
          FF.dragGradients = [];
          for (const jF of CF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.dragGradients.push(pF)
          }
        }
        const qF = jF.getEmitRateGradients();
        if (qF) {
          FF.emitRateGradients = [];
          for (const jF of qF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.emitRateGradients.push(pF)
          }
        }
        const gF = jF.getStartSizeGradients();
        if (gF) {
          FF.startSizeGradients = [];
          for (const jF of gF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.startSizeGradients.push(pF)
          }
        }
        const iF = jF.getLifeTimeGradients();
        if (iF) {
          FF.lifeTimeGradients = [];
          for (const jF of iF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.lifeTimeGradients.push(pF)
          }
        }
        const lF = jF.getLimitVelocityGradients();
        if (lF) {
          FF.limitVelocityGradients = [];
          for (const jF of lF) {
            const pF = {
              gradient: jF.gradient,
              factor1: jF.factor1
            };
            void 0 !== jF.factor2 ? pF.factor2 = jF.factor2 : pF.factor2 = jF.factor1, FF.limitVelocityGradients.push(pF)
          }
          FF.limitVelocityDamping = jF.limitVelocityDamping
        }
        jF.noiseTexture && (FF.noiseTexture = jF.noiseTexture.serialize())
      }
      clone(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = {
          ...this._customWrappers
        };
        let oF = null;
        const vF = this._engine;
        if ((0, VF.d)(vF.createEffectForParticles) && null != this.customShader) {
          oF = this.customShader;
          const FF = oF.shaderOptions.defines.length > 0 ? oF.shaderOptions.defines.join("\n") : "",
            jF = vF.createEffectForParticles(oF.shaderPath.fragmentElement, oF.shaderOptions.uniforms, oF.shaderOptions.samplers, FF);
          HF[0] ? HF[0].effect = jF : this.setCustomEffect(jF, 0)
        }
        const WF = this.serialize(pF),
          tF = !1 === pF && this.particleTexture ? this.particleTexture.clone() : null;
        tF && (WF.textureName = void 0);
        const KF = Sj.Parse(WF, this._scene || this._engine, this._rootUrl);
        return KF.name = FF, KF.customShader = oF, KF._customWrappers = HF, tF && (KF.particleTexture = tF), void 0 === jF && (jF = this.emitter), this.noiseTexture && (KF.noiseTexture = this.noiseTexture.clone()), KF.emitter = jF, this.preventAutoStart || KF.start(), KF
      }
    }
    Sj.BILLBOARDMODE_Y = 2, Sj.BILLBOARDMODE_ALL = 7, Sj.BILLBOARDMODE_STRETCHED = 8, Sj.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let wj = !1;
    wj || (wj = !0, aj._ParseParticleSystem = Sj.Parse)
  },
  55035: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SkyMaterial: () => RF,
      _MaxColorValueForRenderTarget: () => JF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42835),
      WF = pF(39408),
      tF = pF(43071),
      KF = pF(43129),
      zF = pF(54988),
      CF = pF(43764),
      qF = pF(42903),
      gF = pF(39443),
      iF = pF(43159),
      lF = pF(43131),
      sF = pF(43121),
      ZF = pF(43115);
    class yF extends tF.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function JF(FF) {
      switch (FF) {
        case zF.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case zF.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let RF = (() => {
      var FF;
      let jF, tF, zF, gF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF = KF.c,
        LF = [],
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        AF = [],
        UF = [],
        eF = [],
        GF = [],
        SF = [],
        wF = [],
        cF = [],
        uF = [],
        rF = [],
        kF = [],
        PF = [],
        NF = [],
        Fj = [],
        jj = [],
        pj = [],
        Hj = [],
        oj = [],
        vj = [],
        Wj = [],
        tj = [],
        Kj = [];
      return FF = class extends TF {
        constructor(FF, jF) {
          super(FF, jF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, HF.k)(this, LF, 1), this.turbidity = ((0, HF.k)(this, xF), (0, HF.k)(this, fF, 10)), this.rayleigh = ((0, HF.k)(this, aF), (0, HF.k)(this, VF, 2)), this.mieCoefficient = ((0, HF.k)(this, EF), (0, HF.k)(this, dF, .005)), this.mieDirectionalG = ((0, HF.k)(this, nF), (0, HF.k)(this, BF, .8)), this.distance = ((0, HF.k)(this, AF), (0, HF.k)(this, UF, 500)), this.inclination = ((0, HF.k)(this, eF), (0, HF.k)(this, GF, .49)), this.azimuth = ((0, HF.k)(this, SF), (0, HF.k)(this, wF, .25)), this.sunPosition = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, new WF.wl(0, 100, 0))), this.useSunPosition = ((0, HF.k)(this, rF), (0, HF.k)(this, kF, !1)), this.cameraOffset = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, WF.wl.Zero())), this.up = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, WF.wl.Up())), this.dithering = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, !1)), this.rawHdrOutput = ((0, HF.k)(this, oj), (0, HF.k)(this, vj, !1)), this.cloudiness = ((0, HF.k)(this, Wj), (0, HF.k)(this, tj, 0)), this._cameraPosition = ((0, HF.k)(this, Kj), WF.wl.Zero()), this._skyOrientation = new WF.Quaternion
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
        isReadyForSubMesh(jF, pF) {
          const HF = pF._drawWrapper;
          if (this.isFrozen && HF.effect && HF._wasPreviouslyReady) return !0;
          pF.materialDefines || (pF.materialDefines = new yF);
          const oF = pF.materialDefines,
            vF = this.TE();
          if (this._isReadyForSubMesh(pF)) return !0;
          if ((0, ZF.Z)(jF, vF, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, oF, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, ZF.P)(jF, oF, !0, !1), oF.IMAGEPROCESSINGPOSTPROCESS !== vF.imageProcessingConfiguration.applyByPostProcess && oF.markAsMiscDirty(), oF.DITHER !== this.dithering && oF.markAsMiscDirty(), oF.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && oF.markAsMiscDirty(), oF.isDirty) {
            oF.markAsProcessed(), vF.resetCachedMaterial();
            const jF = new lF.b;
            oF.FOG && jF.addFallback(1, "FOG"), oF.IMAGEPROCESSINGPOSTPROCESS = vF.imageProcessingConfiguration.applyByPostProcess, oF.DITHER = this.dithering, oF.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const HF = [CF.f.PositionKind];
            oF.VERTEXCOLOR && HF.push(CF.f.ColorKind);
            const WF = "sky",
              tF = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, sF.d)(tF);
            const KF = oF.toString();
            pF.setEffect(vF.Gl().createEffect(WF, {
              attributes: HF,
              uniformsNames: tF,
              uniformBuffersNames: [],
              samplers: [],
              defines: KF,
              fallbacks: jF,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: FF._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, vF.Gl()), oF, this._materialContext)
          }
          return !(!pF.effect || !pF.effect.isReady()) && (oF._renderId = vF.getRenderId(), HF._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(FF, jF, pF) {
          const HF = this.TE(),
            oF = pF.materialDefines;
          if (!oF) return;
          const vF = pF.effect;
          if (!vF) return;
          this._activeEffect = vF, this.bindOnlyWorldMatrix(FF), this._activeEffect.setMatrix("viewProjection", HF.getTransformMatrix()), this._mustRebind(HF, vF, pF) && ((0, sF.g)(vF, this, HF), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, ZF.r)(oF, vF, HF)), HF.fogEnabled && jF.applyFog && HF.fogMode !== qF.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", HF.getViewMatrix()), (0, ZF.h)(HF, jF, this._activeEffect, this.rawHdrOutput);
          const tF = HF.activeCamera;
          if (tF) {
            const FF = tF.getWorldMatrix();
            this._cameraPosition.x = FF.m[12], this._cameraPosition.y = FF.m[13], this._cameraPosition.z = FF.m[14], this._activeEffect.setVector3("cameraPosition", WF.TmpVectors.wl[0].wT(this._cameraPosition).ZKF(HF.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const FF = HF.Gl()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", JF(FF?.texture?.type))
          }
          if (!this.useSunPosition) {
            const FF = Math.PI * (this.inclination - .5),
              jF = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(jF) * Math.cos(FF), this.sunPosition.y = this.distance * Math.sin(-FF), this.sunPosition.z = this.distance * Math.sin(jF) * Math.cos(FF), WF.Quaternion.FromUnitVectorsToRef(WF.wl.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(jF, this._activeEffect, pF)
        }
        getAnimatables() {
          return []
        }
        dispose(FF) {
          super.dispose(FF)
        }
        clone(jF) {
          return vF.b.Clone((() => new FF(jF, this.TE())), this)
        }
        serialize() {
          const FF = super.serialize();
          return FF.customType = "BABYLON.SkyMaterial", FF
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(jF, pF, HF) {
          return vF.b.Parse((() => new FF(jF.name, pF)), jF, pF, HF)
        }
      }, (() => {
        const pF = "function" === typeof Symbol && Symbol.metadata ? Object.create(TF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, oF.I)()], tF = [(0, oF.I)()], zF = [(0, oF.I)()], gF = [(0, oF.I)()], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)()], OF = [(0, oF.F)()], YF = [(0, oF.I)()], XF = [(0, oF.F)()], QF = [(0, oF.F)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: FF => "luminance" in FF,
            get: FF => FF.luminance,
            set: (FF, jF) => {
              FF.luminance = jF
            }
          },
          metadata: pF
        }, LF, xF), (0, HF.i)(null, null, tF, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: FF => "turbidity" in FF,
            get: FF => FF.turbidity,
            set: (FF, jF) => {
              FF.turbidity = jF
            }
          },
          metadata: pF
        }, fF, aF), (0, HF.i)(null, null, zF, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: FF => "rayleigh" in FF,
            get: FF => FF.rayleigh,
            set: (FF, jF) => {
              FF.rayleigh = jF
            }
          },
          metadata: pF
        }, VF, EF), (0, HF.i)(null, null, gF, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: FF => "mieCoefficient" in FF,
            get: FF => FF.mieCoefficient,
            set: (FF, jF) => {
              FF.mieCoefficient = jF
            }
          },
          metadata: pF
        }, dF, nF), (0, HF.i)(null, null, RF, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: FF => "mieDirectionalG" in FF,
            get: FF => FF.mieDirectionalG,
            set: (FF, jF) => {
              FF.mieDirectionalG = jF
            }
          },
          metadata: pF
        }, BF, AF), (0, HF.i)(null, null, DF, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: FF => "distance" in FF,
            get: FF => FF.distance,
            set: (FF, jF) => {
              FF.distance = jF
            }
          },
          metadata: pF
        }, UF, eF), (0, HF.i)(null, null, hF, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: FF => "inclination" in FF,
            get: FF => FF.inclination,
            set: (FF, jF) => {
              FF.inclination = jF
            }
          },
          metadata: pF
        }, GF, SF), (0, HF.i)(null, null, bF, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: FF => "azimuth" in FF,
            get: FF => FF.azimuth,
            set: (FF, jF) => {
              FF.azimuth = jF
            }
          },
          metadata: pF
        }, wF, cF), (0, HF.i)(null, null, OF, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: FF => "sunPosition" in FF,
            get: FF => FF.sunPosition,
            set: (FF, jF) => {
              FF.sunPosition = jF
            }
          },
          metadata: pF
        }, uF, rF), (0, HF.i)(null, null, YF, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: FF => "useSunPosition" in FF,
            get: FF => FF.useSunPosition,
            set: (FF, jF) => {
              FF.useSunPosition = jF
            }
          },
          metadata: pF
        }, kF, PF), (0, HF.i)(null, null, XF, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: FF => "cameraOffset" in FF,
            get: FF => FF.cameraOffset,
            set: (FF, jF) => {
              FF.cameraOffset = jF
            }
          },
          metadata: pF
        }, NF, Fj), (0, HF.i)(null, null, QF, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: FF => "up" in FF,
            get: FF => FF.up,
            set: (FF, jF) => {
              FF.up = jF
            }
          },
          metadata: pF
        }, jj, pj), (0, HF.i)(null, null, mF, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: FF => "dithering" in FF,
            get: FF => FF.dithering,
            set: (FF, jF) => {
              FF.dithering = jF
            }
          },
          metadata: pF
        }, Hj, oj), (0, HF.i)(null, null, IF, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: FF => "rawHdrOutput" in FF,
            get: FF => FF.rawHdrOutput,
            set: (FF, jF) => {
              FF.rawHdrOutput = jF
            }
          },
          metadata: pF
        }, vj, Wj), (0, HF.i)(null, null, MF, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: FF => "cloudiness" in FF,
            get: FF => FF.cloudiness,
            set: (FF, jF) => {
              FF.cloudiness = jF
            }
          },
          metadata: pF
        }, tj, Kj), pF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: pF
        })
      })(), FF._ShaderLoader = new iF.d((() => [pF.e(664).then((() => pF(65781))), pF.e(657).then((() => pF(65787)))]), (() => [pF.e(681).then((() => pF(65793))), pF.e(675).then((() => pF(65797)))])), FF
    })();
    (0, gF.d)("BABYLON.SkyMaterial", RF)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);