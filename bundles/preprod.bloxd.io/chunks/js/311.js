export const id = 311;
export const ids = [311];
export const modules = {
  57662: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(44662),
      fP = RP(57666);
    class sP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = RP, this.gIP = [], this._maxBlockCapacity = JP || 64, this._selectionContent = new AP.e(1024), this._creationFunc = PP
      }
      update(PP, JP, RP) {
        fP.d._CreateBlocks(PP, JP, RP, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      JGP(PP) {
        for (let JP = 0; JP < this.blocks.length; JP++) {
          this.blocks[JP].addEntry(PP)
        }
      }
      GV(PP) {
        for (let JP = 0; JP < this.blocks.length; JP++) {
          this.blocks[JP].removeEntry(PP)
        }
      }
      select(PP, JP) {
        this._selectionContent.reset();
        for (let RP = 0; RP < this.blocks.length; RP++) {
          this.blocks[RP].select(PP, this._selectionContent, JP)
        }
        return JP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
      }
      intersects(PP, JP, RP) {
        this._selectionContent.reset();
        for (let AP = 0; AP < this.blocks.length; AP++) {
          this.blocks[AP].intersects(PP, JP, this._selectionContent, RP)
        }
        return RP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
      }
      intersectsRay(PP) {
        this._selectionContent.reset();
        for (let JP = 0; JP < this.blocks.length; JP++) {
          this.blocks[JP].intersectsRay(PP, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
      }
    }
    sP.CreationFuncForMeshes = (PP, JP) => {
      const RP = PP.yE();
      !PP.isBlocked && RP.boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
    }, sP.CreationFuncForSubMeshes = (PP, JP) => {
      PP.yE().boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
    }
  },
  57666: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(40968),
      fP = RP(44861);
    class sP {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.entries = [], this.yIP = new Array, this._capacity = RP, this._depth = AP, this._maxDepth = fP, this._creationFunc = sP, this._minPoint = PP, this._maxPoint = JP, this.yIP.push(PP.clone()), this.yIP.push(JP.clone()), this.yIP.push(PP.clone()), this.yIP[2].x = JP.x, this.yIP.push(PP.clone()), this.yIP[3].y = JP.y, this.yIP.push(PP.clone()), this.yIP[4].z = JP.z, this.yIP.push(JP.clone()), this.yIP[5].z = PP.z, this.yIP.push(JP.clone()), this.yIP[6].x = PP.x, this.yIP.push(JP.clone()), this.yIP[7].y = PP.y
      }
      get capacity() {
        return this._capacity
      }
      get RIP() {
        return this._minPoint
      }
      get JIP() {
        return this._maxPoint
      }
      addEntry(PP) {
        if (this.blocks)
          for (let JP = 0; JP < this.blocks.length; JP++) {
            this.blocks[JP].addEntry(PP)
          } else this._creationFunc(PP, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(PP) {
        if (this.blocks) {
          for (let JP = 0; JP < this.blocks.length; JP++) {
            this.blocks[JP].removeEntry(PP)
          }
          return
        }
        const JP = this.entries.indexOf(PP);
        JP > -1 && this.entries.splice(JP, 1)
      }
      addEntries(PP) {
        for (let JP = 0; JP < PP.length; JP++) {
          const RP = PP[JP];
          this.addEntry(RP)
        }
      }
      select(PP, JP, RP) {
        if (fP.d.IsInFrustum(this.yIP, PP)) {
          if (this.blocks) {
            for (let AP = 0; AP < this.blocks.length; AP++) {
              this.blocks[AP].select(PP, JP, RP)
            }
            return
          }
          RP ? JP.concat(this.entries) : JP.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(PP, JP, RP, AP) {
        if (fP.d.IntersectsSphere(this._minPoint, this._maxPoint, PP, JP)) {
          if (this.blocks) {
            for (let fP = 0; fP < this.blocks.length; fP++) {
              this.blocks[fP].intersects(PP, JP, RP, AP)
            }
            return
          }
          AP ? RP.concat(this.entries) : RP.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(PP, JP) {
        if (PP.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let RP = 0; RP < this.blocks.length; RP++) {
              this.blocks[RP].intersectsRay(PP, JP)
            }
            return
          }
          JP.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        sP._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(PP, JP, RP, fP, SP, GP, lP, wP) {
        lP.blocks = new Array;
        const IP = new AP.s((JP.x - PP.x) / 2, (JP.y - PP.y) / 2, (JP.z - PP.z) / 2);
        for (let AP = 0; AP < 2; AP++)
          for (let JP = 0; JP < 2; JP++)
            for (let gP = 0; gP < 2; gP++) {
              const jP = PP.add(IP.multiplyByFloats(AP, JP, gP)),
                vP = PP.add(IP.multiplyByFloats(AP + 1, JP + 1, gP + 1)),
                yP = new sP(jP, vP, fP, SP + 1, GP, wP);
              yP.addEntries(RP), lP.blocks.push(yP)
            }
      }
    }
  },
  57673: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP
    });
    var AP = RP(44646),
      fP = RP(40968),
      sP = RP(44991),
      SP = RP(57609),
      GP = RP(44713),
      lP = RP(40988),
      wP = RP(57662);
    class IP {
      constructor(PP) {
        this.name = GP.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new SP.z(fP.s.Zero(), new fP.s(1, 1, 1)), (PP = PP || lP.b.LastCreatedScene) && (this.Rp = PP, this.Rp.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rp.getActiveSubMeshCandidates = PP => this.getActiveSubMeshCandidates(PP), this.Rp.getCollidingSubMeshCandidates = (PP, JP) => this.getCollidingSubMeshCandidates(PP, JP), this.Rp.getIntersectingSubMeshCandidates = (PP, JP) => this.getIntersectingSubMeshCandidates(PP, JP))
      }
      register() {
        this.Rp.onMeshRemovedObservable.add((PP => {
          const JP = this.Rp.selectionOctree;
          if (void 0 !== JP && null !== JP) {
            const RP = JP.gIP.indexOf(PP); - 1 !== RP && JP.gIP.splice(RP, 1)
          }
        })), this.Rp.onMeshImportedObservable.add((PP => {
          const JP = this.Rp.selectionOctree;
          void 0 !== JP && null !== JP && JP.JGP(PP)
        }))
      }
      getActiveMeshCandidates() {
        return this.Rp.aIP?.select(this.Rp.frustumPlanes) || this.Rp._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(PP) {
        if (PP._submeshesOctree && PP.useOctreeForRenderingSelection) {
          return PP._submeshesOctree.select(this.Rp.frustumPlanes)
        }
        return this.Rp._getDefaultSubMeshCandidates(PP)
      }
      getIntersectingSubMeshCandidates(PP, JP) {
        if (PP._submeshesOctree && PP.useOctreeForPicking) {
          SP.z.TransformToRef(JP, PP.getWorldMatrix(), this._tempRay);
          return PP._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Rp._getDefaultSubMeshCandidates(PP)
      }
      getCollidingSubMeshCandidates(PP, JP) {
        if (PP._submeshesOctree && PP.useOctreeForCollisions) {
          const RP = JP._velocityWorldLength + Math.max(JP._radius.x, JP._radius.y, JP._radius.z);
          return PP._submeshesOctree.intersects(JP._basePointWorld, RP)
        }
        return this.Rp._getDefaultSubMeshCandidates(PP)
      }
      rebuild() {}
      dispose() {}
    }
    let gP = !1;
    gP || (gP = !0, AP.f.prototype.createOrUpdateSelectionOctree = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        RP = this._getComponent(GP.d.NAME_OCTREE);
      RP || (RP = new IP(this), this.mSP(RP)), this.aIP || (this.aIP = new wP.c(wP.c.CreationFuncForMeshes, PP, JP));
      const AP = this.getWorldExtends();
      return this.aIP.update(AP.min, AP.max, this.meshes), this.aIP
    }, Object.defineProperty(AP.f.prototype, "selectionOctree", {
      get: function() {
        return this.aIP
      },
      enumerable: !0,
      configurable: !0
    }), sP.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const RP = this.YM();
      let AP = RP._getComponent(GP.d.NAME_OCTREE);
      AP || (AP = new IP(RP), RP.mSP(AP)), this._submeshesOctree || (this._submeshesOctree = new wP.c(wP.c.CreationFuncForSubMeshes, PP, JP)), this.computeWorldMatrix(!0);
      const fP = this.yE().boundingBox;
      return this._submeshesOctree.update(fP.minimumWorld, fP.maximumWorld, this.wW), this._submeshesOctree
    })
  },
  57609: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => mP,
      f: () => zP,
      g: () => yP,
      i: () => vP,
      m: () => iP,
      p: () => YP,
      r: () => TP,
      u: () => aP,
      y: () => hP,
      z: () => gP
    });
    var AP = RP(40976),
      fP = RP(40968),
      sP = RP(40981),
      SP = RP(44853),
      GP = RP(44677),
      lP = RP(40988),
      wP = RP(44745);
    const IP = {
      internalPickerForMesh: void 0
    };
    class gP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AP.e;
        this.origin = PP, this.direction = JP, this.length = RP, this.epsilon = fP
      }
      clone() {
        return new gP(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const AP = gP._TmpVector3[0].nAP(PP.x - RP, PP.y - RP, PP.z - RP),
          fP = gP._TmpVector3[1].nAP(JP.x + RP, JP.y + RP, JP.z + RP);
        let sP, SP, GP, lP, wP = 0,
          IP = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < AP.x || this.origin.x > fP.x) return !1
        } else if (sP = 1 / this.direction.x, SP = (AP.x - this.origin.x) * sP, GP = (fP.x - this.origin.x) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < AP.y || this.origin.y > fP.y) return !1
        } else if (sP = 1 / this.direction.y, SP = (AP.y - this.origin.y) * sP, GP = (fP.y - this.origin.y) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < AP.z || this.origin.z > fP.z) return !1
        } else if (sP = 1 / this.direction.z, SP = (AP.z - this.origin.z) * sP, GP = (fP.z - this.origin.z) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
        return !0
      }
      intersectsBox(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(PP.minimum, PP.maximum, JP)
      }
      intersectsSphere(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = PP.center.x - this.origin.x,
          AP = PP.center.y - this.origin.y,
          fP = PP.center.z - this.origin.z,
          sP = RP * RP + AP * AP + fP * fP,
          SP = PP.radius + JP,
          GP = SP * SP;
        if (sP <= GP) return !0;
        const lP = RP * this.direction.x + AP * this.direction.y + fP * this.direction.z;
        if (lP < 0) return !1;
        return sP - lP * lP <= GP
      }
      intersectsTriangle(PP, JP, RP) {
        const AP = gP._TmpVector3[0],
          sP = gP._TmpVector3[1],
          GP = gP._TmpVector3[2],
          lP = gP._TmpVector3[3],
          wP = gP._TmpVector3[4];
        JP.subtractToRef(PP, AP), RP.subtractToRef(PP, sP), fP.s.CrossToRef(this.direction, sP, GP);
        const IP = fP.s.Dot(AP, GP);
        if (0 === IP) return null;
        const jP = 1 / IP;
        this.origin.subtractToRef(PP, lP);
        const vP = fP.s.Dot(lP, GP) * jP;
        if (vP < -this.epsilon || vP > 1 + this.epsilon) return null;
        fP.s.CrossToRef(lP, AP, wP);
        const yP = fP.s.Dot(this.direction, wP) * jP;
        if (yP < -this.epsilon || vP + yP > 1 + this.epsilon) return null;
        const zP = fP.s.Dot(sP, wP) * jP;
        return zP > this.length || zP < 0 ? null : new SP.d(1 - vP - yP, vP, zP)
      }
      intersectsPlane(PP) {
        let JP;
        const RP = fP.s.Dot(PP.normal, this.direction);
        if (Math.abs(RP) < 9.99999997475243e-7) return null;
        {
          const AP = fP.s.Dot(PP.normal, this.origin);
          return JP = (-PP.d - AP) / RP, JP < 0 ? JP < -9.99999997475243e-7 ? null : 0 : JP
        }
      }
      intersectsAxis(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (PP) {
          case "y": {
            const PP = (this.origin.y - JP) / this.direction.y;
            return PP > 0 ? null : new fP.s(this.origin.x + this.direction.x * -PP, JP, this.origin.z + this.direction.z * -PP)
          }
          case "x": {
            const PP = (this.origin.x - JP) / this.direction.x;
            return PP > 0 ? null : new fP.s(JP, this.origin.y + this.direction.y * -PP, this.origin.z + this.direction.z * -PP)
          }
          case "z": {
            const PP = (this.origin.z - JP) / this.direction.z;
            return PP > 0 ? null : new fP.s(this.origin.x + this.direction.x * -PP, this.origin.y + this.direction.y * -PP, JP)
          }
          default:
            return null
        }
      }
      CIP(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sP = arguments.length > 4 ? arguments[4] : void 0,
          SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const GP = fP.m.Matrix[0];
        return PP.getWorldMatrix().invertToRef(GP), this._tmpRay ? gP.TransformToRef(this, GP, this._tmpRay) : this._tmpRay = gP.Transform(this, GP), PP.intersects(this._tmpRay, JP, RP, AP, sP, SP)
      }
      intersectsMeshes(PP, JP, RP) {
        RP ? RP.length = 0 : RP = [];
        for (let AP = 0; AP < PP.length; AP++) {
          const fP = this.CIP(PP[AP], JP);
          fP.hit && RP.push(fP)
        }
        return RP.sort(this._comparePickingInfo), RP
      }
      _comparePickingInfo(PP, JP) {
        return PP.distance < JP.distance ? -1 : PP.distance > JP.distance ? 1 : 0
      }
      intersectionSegment(PP, JP, RP) {
        const AP = this.origin,
          sP = fP.m.Cy[0],
          SP = fP.m.Cy[1],
          GP = fP.m.Cy[2],
          lP = fP.m.Cy[3];
        JP.subtractToRef(PP, sP), this.direction.scaleToRef(gP._Rayl, GP), AP.addToRef(GP, SP), PP.subtractToRef(AP, lP);
        const wP = fP.s.Dot(sP, sP),
          IP = fP.s.Dot(sP, GP),
          jP = fP.s.Dot(GP, GP),
          vP = fP.s.Dot(sP, lP),
          yP = fP.s.Dot(GP, lP),
          zP = wP * jP - IP * IP;
        let pP, xP, LP = zP,
          HP = zP;
        zP < gP._Smallnum ? (pP = 0, LP = 1, xP = yP, HP = jP) : (pP = IP * yP - jP * vP, xP = wP * yP - IP * vP, pP < 0 ? (pP = 0, xP = yP, HP = jP) : pP > LP && (pP = LP, xP = yP + IP, HP = jP)), xP < 0 ? (xP = 0, -vP < 0 ? pP = 0 : -vP > wP ? pP = LP : (pP = -vP, LP = wP)) : xP > HP && (xP = HP, -vP + IP < 0 ? pP = 0 : -vP + IP > wP ? pP = LP : (pP = -vP + IP, LP = wP));
        const ZP = Math.abs(pP) < gP._Smallnum ? 0 : pP / LP,
          nP = Math.abs(xP) < gP._Smallnum ? 0 : xP / HP,
          DP = fP.m.Cy[4];
        GP.scaleToRef(nP, DP);
        const TP = fP.m.Cy[5];
        sP.scaleToRef(ZP, TP), TP.addInPlace(lP);
        const hP = fP.m.Cy[6];
        TP.subtractToRef(DP, hP);
        return nP > 0 && nP <= this.length && hP.lengthSquared() < RP * RP ? TP.length() : -1
      }
      update(PP, JP, RP, AP, sP, SP, GP) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          gP._RayDistant || (gP._RayDistant = gP.Zero()), gP._RayDistant.unprojectRayToRef(PP, JP, RP, AP, fP.d.IdentityReadOnly, SP, GP);
          const lP = fP.m.Matrix[0];
          sP.invertToRef(lP), gP.TransformToRef(gP._RayDistant, lP, this)
        } else this.unprojectRayToRef(PP, JP, RP, AP, sP, SP, GP);
        return this
      }
      static Zero() {
        return new gP(fP.s.Zero(), fP.s.Zero())
      }
      static CreateNew(PP, JP, RP, AP, fP, sP, SP) {
        return gP.Zero().update(PP, JP, RP, AP, fP, sP, SP)
      }
      static CreateNewFromTo(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.d.IdentityReadOnly;
        const AP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
        return gP.CreateFromToToRef(PP, JP, AP, RP)
      }
      static CreateFromToToRef(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.d.IdentityReadOnly;
        RP.origin.Wk(PP);
        const sP = JP.subtractToRef(PP, RP.direction),
          SP = Math.sqrt(sP.x * sP.x + sP.y * sP.y + sP.z * sP.z);
        return RP.length = SP, RP.direction.normalize(), gP.TransformToRef(RP, AP, RP)
      }
      static Transform(PP, JP) {
        const RP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
        return gP.TransformToRef(PP, JP, RP), RP
      }
      static TransformToRef(PP, JP, RP) {
        fP.s.TransformCoordinatesToRef(PP.origin, JP, RP.origin), fP.s.TransformNormalToRef(PP.direction, JP, RP.direction), RP.length = PP.length, RP.epsilon = PP.epsilon;
        const AP = RP.direction,
          sP = AP.length();
        if (0 !== sP && 1 !== sP) {
          const PP = 1 / sP;
          AP.x *= PP, AP.y *= PP, AP.z *= PP, RP.length *= sP
        }
        return RP
      }
      unprojectRayToRef(PP, JP, RP, AP, sP, SP, GP) {
        const wP = fP.m.Matrix[0];
        sP.multiplyToRef(SP, wP), wP.multiplyToRef(GP, wP), wP.invert();
        const IP = lP.b.LastCreatedEngine,
          gP = fP.m.Cy[0];
        gP.x = PP / RP * 2 - 1, gP.y = -(JP / AP * 2 - 1), gP.z = IP?.RGP ? 1 : IP?.isNDCHalfZRange ? 0 : -1;
        const jP = fP.m.Cy[1].nAP(gP.x, gP.y, 1 - 1e-8),
          vP = fP.m.Cy[2],
          yP = fP.m.Cy[3];
        fP.s.TransformCoordinatesToRef(gP, wP, vP), fP.s.TransformCoordinatesToRef(jP, wP, yP), this.origin.Wk(vP), yP.subtractToRef(vP, this.direction), this.direction.normalize()
      }
    }

    function jP(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const SP = gP.Zero();
      return vP(PP, JP, RP, AP, SP, fP, sP), SP
    }

    function vP(PP, JP, RP, AP, sP, SP) {
      let GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const wP = PP.Ky();
      if (!SP && !(SP = PP.activeCamera) && !(SP = PP.cameraToUseForPointers)) return PP;
      const IP = SP.viewport,
        gP = wP.getRenderHeight(),
        {
          x: jP,
          y: vP,
          width: yP,
          height: zP
        } = IP.toGlobal(wP.getRenderWidth(), gP),
        pP = 1 / wP.getHardwareScalingLevel();
      return JP = JP * pP - jP, RP = RP * pP - (gP - vP - zP), sP.update(JP, RP, yP, zP, AP || fP.d.IdentityReadOnly, GP ? fP.d.IdentityReadOnly : SP.getViewMatrix(), SP.getProjectionMatrix(), lP), PP
    }

    function yP(PP, JP, RP, AP) {
      const fP = gP.Zero();
      return zP(PP, JP, RP, fP, AP), fP
    }

    function zP(PP, JP, RP, AP, sP) {
      if (!GP.d) return PP;
      const SP = PP.Ky();
      if (!sP && !(sP = PP.activeCamera) && !(sP = PP.cameraToUseForPointers)) throw new Error("Active camera not set");
      const lP = sP.viewport,
        wP = SP.getRenderHeight(),
        {
          x: IP,
          y: gP,
          width: jP,
          height: vP
        } = lP.toGlobal(SP.getRenderWidth(), wP),
        yP = fP.d.Identity(),
        zP = 1 / SP.getHardwareScalingLevel();
      return JP = JP * zP - IP, RP = RP * zP - (wP - gP - vP), AP.update(JP, RP, jP, vP, yP, yP, sP.getProjectionMatrix()), PP
    }

    function pP(PP, JP, RP, AP, fP, sP, SP, GP) {
      return xP(PP, RP, AP, JP(AP, RP.enableDistantPicking), fP, sP, SP, GP)
    }

    function xP(PP, JP, RP, AP, fP, sP, SP, GP) {
      const lP = JP.intersects(AP, fP, SP, sP, RP, GP);
      return lP && lP.hit ? !fP && null != PP && lP.distance >= PP.distance ? null : lP : null
    }

    function LP(PP, JP) {
      return "InstancedLinesMesh" === PP || "LinesMesh" === PP ? JP.intersectionThreshold : 0
    }

    function HP(PP) {
      const JP = PP.getClassName();
      if ("GreasedLineMesh" === JP) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const RP = PP.rawBoundingInfo;
      return {
        rawBoundingInfo: RP,
        intersectionThreshold: RP ? LP(JP, PP) : 0
      }
    }

    function ZP(PP, JP, RP, AP, fP) {
      const sP = PP(RP, JP.enableDistantPicking);
      return sP.intersectsSphere(AP.iIP, fP) && sP.intersectsBox(AP.boundingBox, fP) ? sP : null
    }

    function nP(PP, JP, RP, AP, sP, SP) {
      let lP = null;
      const wP = !!(PP.activeCameras && PP.activeCameras.length > 1 && PP.cameraToUseForPointers !== PP.activeCamera),
        gP = PP.cameraToUseForPointers || PP.activeCamera,
        jP = IP.internalPickerForMesh || pP,
        vP = jP === pP;
      for (let GP = 0; GP < PP.meshes.length; GP++) {
        const IP = PP.meshes[GP];
        if (RP) {
          if (!RP(IP, -1)) continue
        } else if (!IP.isEnabled() || !IP.isVisible || !IP.sp) continue;
        const yP = wP && IP.isWorldMatrixCameraDependent(),
          zP = IP.computeWorldMatrix(yP, gP);
        if (IP.hasThinInstances && IP.wsP) {
          const PP = jP(lP, JP, IP, zP, !0, !0, SP);
          if (PP) {
            if (sP) return PP;
            const {
              rawBoundingInfo: GP,
              intersectionThreshold: wP
            } = HP(IP), gP = IP._thinInstanceDataStorage.matrixData;
            if (gP) {
              const PP = fP.m.Matrix[0],
                yP = fP.m.Matrix[1],
                pP = Math.min(IP.bRP, gP.length >> 4);
              for (let LP = 0; LP < pP; LP++) {
                if (RP && !RP(IP, LP)) continue;
                fP.d.FromArrayToRef(gP, LP << 4, PP), PP.multiplyToRef(zP, yP);
                const pP = vP && GP ? ZP(JP, IP, yP, GP, wP) : null;
                if (vP && GP && !pP) continue;
                const HP = vP && pP ? xP(lP, IP, yP, pP, AP, sP, SP, !0) : jP(lP, JP, IP, yP, AP, sP, SP, !0);
                if (HP && (lP = HP, lP.thinInstanceIndex = LP, AP)) return lP
              }
            }
          }
        } else {
          const PP = jP(lP, JP, IP, zP, AP, sP, SP);
          if (PP && (lP = PP, AP)) return lP
        }
      }
      return lP || new GP.d
    }

    function DP(PP, JP, RP, AP) {
      if (!GP.d) return null;
      const sP = [],
        SP = !!(PP.activeCameras && PP.activeCameras.length > 1 && PP.cameraToUseForPointers !== PP.activeCamera),
        lP = PP.cameraToUseForPointers || PP.activeCamera,
        wP = IP.internalPickerForMesh || pP,
        gP = wP === pP;
      for (let GP = 0; GP < PP.meshes.length; GP++) {
        const IP = PP.meshes[GP];
        if (RP) {
          if (!RP(IP, -1)) continue
        } else if (!IP.isEnabled() || !IP.isVisible || !IP.sp) continue;
        const jP = SP && IP.isWorldMatrixCameraDependent(),
          vP = IP.computeWorldMatrix(jP, lP);
        if (IP.hasThinInstances && IP.wsP) {
          if (wP(null, JP, IP, vP, !0, !0, AP)) {
            const {
              rawBoundingInfo: PP,
              intersectionThreshold: SP
            } = HP(IP), GP = IP._thinInstanceDataStorage.matrixData;
            if (GP) {
              const lP = fP.m.Matrix[0],
                jP = fP.m.Matrix[1],
                yP = Math.min(IP.bRP, GP.length >> 4);
              for (let zP = 0; zP < yP; zP++) {
                if (RP && !RP(IP, zP)) continue;
                fP.d.FromArrayToRef(GP, zP << 4, lP), lP.multiplyToRef(vP, jP);
                const yP = gP && PP ? ZP(JP, IP, jP, PP, SP) : null;
                if (gP && PP && !yP) continue;
                const pP = gP && yP ? xP(null, IP, jP, yP, !1, !1, AP, !0) : wP(null, JP, IP, jP, !1, !1, AP, !0);
                pP && (pP.thinInstanceIndex = zP, sP.push(pP))
              }
            }
          }
        } else {
          const PP = wP(null, JP, IP, vP, !1, !1, AP);
          PP && sP.push(PP)
        }
      }
      return sP
    }

    function TP(PP, JP, RP, AP, sP, SP) {
      if (!GP.d) return null;
      const lP = nP(PP, (AP => (PP._tempPickingRay || (PP._tempPickingRay = gP.Zero()), vP(PP, JP, RP, AP, PP._tempPickingRay, SP || null), PP._tempPickingRay)), AP, sP, !0);
      return lP && (lP.ray = jP(PP, JP, RP, fP.d.Identity(), SP || null)), lP
    }

    function hP(PP, JP, RP, AP, sP, SP, GP) {
      const lP = nP(PP, ((AP, fP) => (PP._tempPickingRay || (PP._tempPickingRay = gP.Zero()), vP(PP, JP, RP, AP, PP._tempPickingRay, SP || null, !1, fP), PP._tempPickingRay)), AP, sP, !1, GP);
      return lP && (lP.ray = jP(PP, JP, RP, fP.d.Identity(), SP || null)), lP
    }

    function aP(PP, JP, RP, AP, sP) {
      const SP = nP(PP, (RP => (PP._pickWithRayInverseMatrix || (PP._pickWithRayInverseMatrix = fP.d.Identity()), RP.invertToRef(PP._pickWithRayInverseMatrix), PP._cachedRayForTransform || (PP._cachedRayForTransform = gP.Zero()), gP.TransformToRef(JP, PP._pickWithRayInverseMatrix, PP._cachedRayForTransform), PP._cachedRayForTransform)), RP, AP, !1, sP);
      return SP && (SP.ray = JP), SP
    }

    function YP(PP, JP, RP, AP, fP, sP) {
      return DP(PP, (AP => jP(PP, JP, RP, AP, fP || null)), AP, sP)
    }

    function iP(PP, JP, RP, AP) {
      return DP(PP, (RP => (PP._pickWithRayInverseMatrix || (PP._pickWithRayInverseMatrix = fP.d.Identity()), RP.invertToRef(PP._pickWithRayInverseMatrix), PP._cachedRayForTransform || (PP._cachedRayForTransform = gP.Zero()), gP.TransformToRef(JP, PP._pickWithRayInverseMatrix, PP._cachedRayForTransform), PP._cachedRayForTransform)), RP, AP)
    }

    function WP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        AP = arguments.length > 3 ? arguments[3] : void 0,
        sP = arguments.length > 4 ? arguments[4] : void 0;
      AP || (AP = PP.getWorldMatrix()), JP.length = RP, sP ? JP.origin.Wk(sP) : JP.origin.Wk(PP.position);
      const SP = fP.m.Cy[2];
      SP.set(0, 0, PP._scene.useRightHandedSystem ? -1 : 1);
      const GP = fP.m.Cy[3];
      return fP.s.TransformNormalToRef(SP, AP, GP), fP.s.NormalizeToRef(GP, JP.direction), JP
    }

    function mP(PP, JP) {
      JP && (JP.prototype.getForwardRay = function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        return WP(this, new gP(fP.s.Zero(), fP.s.Zero(), PP), PP, JP, RP)
      }, JP.prototype.getForwardRayToRef = function(PP) {
        return WP(this, PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), PP && (wP.b._IsPickingAvailable = !0, PP.prototype.createPickingRay = function(PP, JP, RP, AP) {
        return jP(this, PP, JP, RP, AP, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    gP._TmpVector3 = (0, sP.b)(6, fP.s.Zero), gP._RayDistant = gP.Zero(), gP._Smallnum = 1e-8, gP._Rayl = 1e9
  },
  57602: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP.z
    });
    var AP = RP(44646),
      fP = RP(44764),
      sP = RP(57609);
    let SP = !1;
    SP || (SP = !0, (0, sP.b)(AP.f, fP.e), AP.f.prototype.createPickingRayToRef = function(PP, JP, RP, AP, fP) {
      let SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, sP.i)(this, PP, JP, RP, AP, fP, SP, GP)
    }, AP.f.prototype.createPickingRayInCameraSpace = function(PP, JP, RP) {
      return (0, sP.g)(this, PP, JP, RP)
    }, AP.f.prototype.createPickingRayInCameraSpaceToRef = function(PP, JP, RP, AP) {
      return (0, sP.f)(this, PP, JP, RP, AP)
    }, AP.f.prototype.pickWithBoundingInfo = function(PP, JP, RP, AP, fP) {
      return (0, sP.r)(this, PP, JP, RP, AP, fP)
    }, AP.f.prototype.pv = function(PP, JP, RP, AP, fP, SP) {
      let GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, sP.y)(this, PP, JP, RP, AP, fP, SP, GP)
    }, AP.f.prototype.pickWithRay = function(PP, JP, RP, AP) {
      return (0, sP.u)(this, PP, JP, RP, AP)
    }, AP.f.prototype.multiPick = function(PP, JP, RP, AP, fP) {
      return (0, sP.p)(this, PP, JP, RP, AP, fP)
    }, AP.f.prototype.multiPickWithRay = function(PP, JP, RP) {
      return (0, sP.m)(this, PP, JP, RP)
    })
  },
  57617: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(44813),
      GP = RP(57625),
      lP = RP(44769),
      wP = RP(41014);
    let IP = (() => {
        var PP;
        let JP, RP, lP, wP, IP, gP, jP, vP, yP = GP.d,
          zP = [],
          pP = [],
          xP = [],
          LP = [],
          HP = [],
          ZP = [],
          nP = [],
          DP = [],
          TP = [],
          hP = [],
          aP = [],
          YP = [],
          iP = [];
        return PP = class extends yP {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(PP) {
            this._shadowFrustumSize = PP, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(PP) {
            this._shadowOrthoScale = PP, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(PP) {
            this._orthoLeft = PP
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(PP) {
            this._orthoRight = PP
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(PP) {
            this._orthoTop = PP
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(PP) {
            this._orthoBottom = PP
          }
          constructor(PP, JP, RP, fP) {
            super(PP, RP, fP), this._shadowFrustumSize = ((0, AP.l)(this, zP), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, AP.l)(this, pP, !0), this.autoCalcShadowZBounds = ((0, AP.l)(this, xP), (0, AP.l)(this, LP, !1)), this._orthoLeft = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, Number.MAX_VALUE)), this._orthoRight = ((0, AP.l)(this, nP), (0, AP.l)(this, DP, Number.MIN_VALUE)), this._orthoTop = ((0, AP.l)(this, TP), (0, AP.l)(this, hP, Number.MIN_VALUE)), this._orthoBottom = ((0, AP.l)(this, aP), (0, AP.l)(this, YP, Number.MAX_VALUE)), (0, AP.l)(this, iP), this.position = JP.scale(-1), this.direction = JP
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return SP.d.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(PP, JP, RP) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(PP) : this._setDefaultAutoExtendShadowProjectionMatrix(PP, JP, RP)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(PP) {
            const JP = this.YM().activeCamera;
            sP.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : JP ? JP.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : JP ? JP.maxZ : 1e4, PP, this.YM().Ky().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(PP, JP, RP) {
            const AP = this.YM().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const PP = sP.s.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let AP = Number.MAX_VALUE,
                fP = -Number.MAX_VALUE;
              for (let SP = 0; SP < RP.length; SP++) {
                const GP = RP[SP];
                if (!GP) continue;
                const lP = GP.yE().boundingBox;
                for (let RP = 0; RP < lP.vectorsWorld.length; RP++) sP.s.TransformCoordinatesToRef(lP.vectorsWorld[RP], JP, PP), PP.x < this._orthoLeft && (this._orthoLeft = PP.x), PP.y < this._orthoBottom && (this._orthoBottom = PP.y), PP.x > this._orthoRight && (this._orthoRight = PP.x), PP.y > this._orthoTop && (this._orthoTop = PP.y), this.autoCalcShadowZBounds && (PP.z < AP && (AP = PP.z), PP.z > fP && (fP = PP.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = AP, this._shadowMaxZ = fP)
            }
            const fP = this._orthoRight - this._orthoLeft,
              SP = this._orthoTop - this._orthoBottom,
              GP = void 0 !== this.shadowMinZ ? this.shadowMinZ : AP?.minZ || 0,
              lP = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : AP?.maxZ || 1e4,
              wP = this.YM().Ky().RGP;
            sP.d.OrthoOffCenterLHToRef(this._orthoLeft - fP * this.shadowOrthoScale, this._orthoRight + fP * this.shadowOrthoScale, this._orthoBottom - SP * this.shadowOrthoScale, this._orthoTop + SP * this.shadowOrthoScale, wP ? lP : GP, wP ? GP : lP, PP, this.YM().Ky().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(PP, JP) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, JP), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, JP), this)
          }
          transferToNodeMaterialEffect(PP, JP) {
            return this.computeTransformedInformation() ? (PP.setFloat3(JP, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (PP.setFloat3(JP, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(PP) {
            const JP = this._scene.Ky();
            return !JP.RGP && JP.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(PP) {
            const JP = this._scene.Ky();
            return JP.RGP && JP.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(PP, JP) {
            PP["DIRLIGHT" + JP] = !0
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(yP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.F)()], RP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)("orthoLeft")], gP = [(0, fP.F)("orthoRight")], jP = [(0, fP.F)("orthoTop")], vP = [(0, fP.F)("orthoBottom")], (0, AP.j)(PP, null, JP, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: PP => "shadowFrustumSize" in PP,
              get: PP => PP.shadowFrustumSize
            },
            metadata: sP
          }, null, zP), (0, AP.j)(PP, null, RP, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "shadowOrthoScale" in PP,
              get: PP => PP.shadowOrthoScale
            },
            metadata: sP
          }, null, zP), (0, AP.j)(null, null, lP, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: PP => "autoUpdateExtends" in PP,
              get: PP => PP.autoUpdateExtends,
              set: (PP, JP) => {
                PP.autoUpdateExtends = JP
              }
            },
            metadata: sP
          }, pP, xP), (0, AP.j)(null, null, wP, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: PP => "autoCalcShadowZBounds" in PP,
              get: PP => PP.autoCalcShadowZBounds,
              set: (PP, JP) => {
                PP.autoCalcShadowZBounds = JP
              }
            },
            metadata: sP
          }, LP, HP), (0, AP.j)(null, null, IP, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: PP => "_orthoLeft" in PP,
              get: PP => PP._orthoLeft,
              set: (PP, JP) => {
                PP._orthoLeft = JP
              }
            },
            metadata: sP
          }, ZP, nP), (0, AP.j)(null, null, gP, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: PP => "_orthoRight" in PP,
              get: PP => PP._orthoRight,
              set: (PP, JP) => {
                PP._orthoRight = JP
              }
            },
            metadata: sP
          }, DP, TP), (0, AP.j)(null, null, jP, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: PP => "_orthoTop" in PP,
              get: PP => PP._orthoTop,
              set: (PP, JP) => {
                PP._orthoTop = JP
              }
            },
            metadata: sP
          }, hP, aP), (0, AP.j)(null, null, vP, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: PP => "_orthoBottom" in PP,
              get: PP => PP._orthoBottom,
              set: (PP, JP) => {
                PP._orthoBottom = JP
              }
            },
            metadata: sP
          }, YP, iP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      gP = !1;
    gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_1", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.DirectionalLight", IP))
  },
  42743: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP,
      j: () => SP,
      k: () => GP
    });
    var AP = RP(41088);
    class fP {
      constructor(PP, JP, RP) {
        this.gradient = PP, this.color1 = JP, this.color2 = RP
      }
      getColorToRef(PP) {
        this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
      }
    }
    class sP {
      constructor(PP, JP) {
        this.gradient = PP, this.color = JP
      }
    }
    class SP {
      constructor(PP, JP, RP) {
        this.gradient = PP, this.factor1 = JP, this.factor2 = RP
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class GP {
      static GetCurrentGradient(PP, JP, RP) {
        if (JP[0].gradient > PP) return void RP(JP[0], JP[0], 1);
        for (let fP = 0; fP < JP.length - 1; fP++) {
          const AP = JP[fP],
            sP = JP[fP + 1];
          if (PP >= AP.gradient && PP <= sP.gradient) {
            return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
          }
        }
        const AP = JP.length - 1;
        RP(JP[AP], JP[AP], 1)
      }
    }
  },
  42752: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(42694);
    class SP {
      constructor() {
        this.direction1 = new AP.s(0, 1, 0), this.direction2 = new AP.s(0, 1, 0), this.minEmitBox = new AP.s(-.5, -.5, -.5), this.maxEmitBox = new AP.s(.5, .5, .5)
      }
      startDirectionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
          GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
          lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
        if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
        AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      startPositionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          GP = (0, fP.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          lP = (0, fP.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
        AP.s.TransformCoordinatesFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      clone() {
        const PP = new SP;
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2), PP.setVector3("minEmitBox", this.minEmitBox), PP.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(PP) {
        PP.addUniform("direction1", 3), PP.addUniform("direction2", 3), PP.addUniform("minEmitBox", 3), PP.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP.minEmitBox = this.minEmitBox.sGP(), PP.maxEmitBox = this.maxEmitBox.sGP(), PP
      }
      parse(PP) {
        AP.s.FromArrayToRef(PP.direction1, 0, this.direction1), AP.s.FromArrayToRef(PP.direction2, 0, this.direction2), AP.s.FromArrayToRef(PP.minEmitBox, 0, this.minEmitBox), AP.s.FromArrayToRef(PP.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42688: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      e: () => SP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(42694);
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
      }
      startDirectionFunction(PP, JP, RP, sP, SP) {
        RP.position.subtractToRef(PP.getTranslation(), this._tempVector), this._tempVector.normalize(), AP.s.TransformNormalToRef(this._tempVector, SP, this._tempVector);
        const GP = (0, fP.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let lP = Math.atan2(this._tempVector.x, this._tempVector.z);
        lP += (0, fP.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = GP, this._tempVector.x = Math.sin(lP), this._tempVector.z = Math.cos(lP), this._tempVector.normalize(), sP ? JP.Wk(this._tempVector) : AP.s.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, PP, JP)
      }
      startPositionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(-this.height / 2, this.height / 2),
          GP = (0, fP.RandomRange)(0, 2 * Math.PI),
          lP = (0, fP.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          wP = Math.sqrt(lP) * this.radius,
          IP = wP * Math.cos(GP),
          gP = wP * Math.sin(GP);
        sP ? JP.nAP(IP, SP, gP) : AP.s.TransformCoordinatesFromFloatsToRef(IP, SP, gP, PP, JP)
      }
      clone() {
        const PP = new SP(this.radius, this.directionRandomizer);
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("height", this.height), PP.setFloat("radiusRange", this.radiusRange), PP.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("height", 1), PP.addUniform("radiusRange", 1), PP.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.radius = this.radius, PP.height = this.height, PP.radiusRange = this.radiusRange, PP.directionRandomizer = this.directionRandomizer, PP
      }
      parse(PP) {
        this.radius = PP.radius, this.height = PP.height, this.radiusRange = PP.radiusRange, this.directionRandomizer = PP.directionRandomizer
      }
    }
    class GP extends SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AP.s(0, 1, 0),
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AP.s(0, 1, 0);
        super(PP, JP, RP), this.direction1 = fP, this.direction2 = sP
      }
      startDirectionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
          GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
          lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
        sP ? JP.nAP(SP, GP, lP) : AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      clone() {
        const PP = new GP(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("height", this.height), PP.setFloat("radiusRange", this.radiusRange), PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("height", 1), PP.addUniform("radiusRange", 1), PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const PP = super.serialize();
        return PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP
      }
      parse(PP) {
        super.parse(PP), AP.s.FromArrayToRef(PP.direction1, 0, this.direction1), AP.s.FromArrayToRef(PP.direction2, 0, this.direction2)
      }
    }
  },
  57635: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => CJ
    });
    var AP = RP(42743),
      fP = RP(40997),
      sP = RP(40968),
      SP = RP(44680),
      GP = RP(57642),
      lP = RP(40988),
      wP = RP(44836),
      IP = RP(41088),
      gP = RP(42752),
      jP = RP(42694),
      vP = RP(41003);
    class yP {
      constructor() {
        this.direction1 = new sP.s(0, 1, 0), this.direction2 = new sP.s(0, 1, 0)
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = (0, vP.RandomRange)(this.direction1.x, this.direction2.x),
          SP = (0, vP.RandomRange)(this.direction1.y, this.direction2.y),
          GP = (0, vP.RandomRange)(this.direction1.z, this.direction2.z);
        AP ? JP.nAP(fP, SP, GP) : sP.s.TransformNormalFromFloatsToRef(fP, SP, GP, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        AP ? JP.nAP(0, 0, 0) : sP.s.TransformCoordinatesFromFloatsToRef(0, 0, 0, PP, JP)
      }
      clone() {
        const PP = new yP;
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP
      }
      parse(PP) {
        sP.s.FromArrayToRef(PP.direction1, 0, this.direction1), sP.s.FromArrayToRef(PP.direction2, 0, this.direction2)
      }
    }
    class zP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = PP, this.radiusRange = JP, this.directionRandomizer = RP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = RP.position.subtract(PP.getTranslation()).normalize(),
          SP = (0, vP.RandomRange)(0, this.directionRandomizer),
          GP = (0, vP.RandomRange)(0, this.directionRandomizer),
          lP = (0, vP.RandomRange)(0, this.directionRandomizer);
        fP.x += SP, fP.y += GP, fP.z += lP, fP.normalize(), AP ? JP.Wk(fP) : sP.s.TransformNormalFromFloatsToRef(fP.x, fP.y, fP.z, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        const fP = this.radius - (0, vP.RandomRange)(0, this.radius * this.radiusRange),
          SP = (0, vP.RandomRange)(0, 1),
          GP = (0, vP.RandomRange)(0, 2 * Math.PI),
          lP = Math.acos(2 * SP - 1),
          wP = fP * Math.cos(GP) * Math.sin(lP),
          IP = fP * Math.cos(lP),
          gP = fP * Math.sin(GP) * Math.sin(lP);
        AP ? JP.nAP(wP, Math.abs(IP), gP) : sP.s.TransformCoordinatesFromFloatsToRef(wP, Math.abs(IP), gP, PP, JP)
      }
      clone() {
        const PP = new zP(this.radius, this.directionRandomizer);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("radiusRange", this.radiusRange), PP.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("radiusRange", 1), PP.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.radius = this.radius, PP.radiusRange = this.radiusRange, PP.directionRandomizer = this.directionRandomizer, PP
      }
      parse(PP) {
        this.radius = PP.radius, this.radiusRange = PP.radiusRange, this.directionRandomizer = PP.directionRandomizer
      }
    }
    class pP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = PP, this.radiusRange = JP, this.directionRandomizer = RP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = RP.position.subtract(PP.getTranslation()).normalize(),
          SP = (0, vP.RandomRange)(0, this.directionRandomizer),
          GP = (0, vP.RandomRange)(0, this.directionRandomizer),
          lP = (0, vP.RandomRange)(0, this.directionRandomizer);
        fP.x += SP, fP.y += GP, fP.z += lP, fP.normalize(), AP ? JP.Wk(fP) : sP.s.TransformNormalFromFloatsToRef(fP.x, fP.y, fP.z, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        const fP = this.radius - (0, vP.RandomRange)(0, this.radius * this.radiusRange),
          SP = (0, vP.RandomRange)(0, 1),
          GP = (0, vP.RandomRange)(0, 2 * Math.PI),
          lP = Math.acos(2 * SP - 1),
          wP = fP * Math.cos(GP) * Math.sin(lP),
          IP = fP * Math.cos(lP),
          gP = fP * Math.sin(GP) * Math.sin(lP);
        AP ? JP.nAP(wP, IP, gP) : sP.s.TransformCoordinatesFromFloatsToRef(wP, IP, gP, PP, JP)
      }
      clone() {
        const PP = new pP(this.radius, this.directionRandomizer);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("radiusRange", this.radiusRange), PP.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("radiusRange", 1), PP.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.radius = this.radius, PP.radiusRange = this.radiusRange, PP.directionRandomizer = this.directionRandomizer, PP
      }
      parse(PP) {
        this.radius = PP.radius, this.radiusRange = PP.radiusRange, this.directionRandomizer = PP.directionRandomizer
      }
    }
    class xP extends pP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new sP.s(0, 1, 0),
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0);
        super(PP), this.direction1 = JP, this.direction2 = RP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = (0, vP.RandomRange)(this.direction1.x, this.direction2.x),
          SP = (0, vP.RandomRange)(this.direction1.y, this.direction2.y),
          GP = (0, vP.RandomRange)(this.direction1.z, this.direction2.z);
        AP ? JP.nAP(fP, SP, GP) : sP.s.TransformNormalFromFloatsToRef(fP, SP, GP, PP, JP)
      }
      clone() {
        const PP = new xP(this.radius, this.direction1, this.direction2);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("radiusRange", this.radiusRange), PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("radiusRange", 1), PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const PP = super.serialize();
        return PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP
      }
      parse(PP) {
        super.parse(PP), sP.s.FromArrayToRef(PP.direction1, 0, this.direction1), sP.s.FromArrayToRef(PP.direction2, 0, this.direction2)
      }
    }
    var LP = RP(42688);
    class HP {
      get radius() {
        return this._radius
      }
      set radius(PP) {
        this._radius = PP, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(PP) {
        this._angle = PP, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = RP, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = JP, this.radius = PP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = RP.position.subtract(PP.getTranslation()).normalize(),
          SP = (0, vP.RandomRange)(0, this.directionRandomizer),
          GP = (0, vP.RandomRange)(0, this.directionRandomizer),
          lP = (0, vP.RandomRange)(0, this.directionRandomizer);
        fP.x += SP, fP.y += GP, fP.z += lP, fP.normalize(), AP ? JP.Wk(fP) : sP.s.TransformNormalFromFloatsToRef(fP.x, fP.y, fP.z, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        const fP = (0, vP.RandomRange)(0, 2 * Math.PI);
        let SP;
        this.emitFromSpawnPointOnly ? SP = 1e-4 : (SP = (0, vP.RandomRange)(0, this.heightRange), SP = 1 - SP * SP);
        let GP = this._radius - (0, vP.RandomRange)(0, this._radius * this.radiusRange);
        GP *= SP;
        const lP = GP * Math.sin(fP),
          wP = GP * Math.cos(fP),
          IP = SP * this._height;
        if (AP) return JP.x = lP, JP.y = IP, void(JP.z = wP);
        sP.s.TransformCoordinatesFromFloatsToRef(lP, IP, wP, PP, JP)
      }
      clone() {
        const PP = new HP(this._radius, this._angle, this.directionRandomizer);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat2("radius", this._radius, this.radiusRange), PP.setFloat("coneAngle", this._angle), PP.setFloat2("height", this._height, this.heightRange), PP.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 2), PP.addUniform("coneAngle", 1), PP.addUniform("height", 2), PP.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let PP = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (PP += "\n#define CONEEMITTERSPAWNPOINT"), PP
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.radius = this._radius, PP.angle = this._angle, PP.directionRandomizer = this.directionRandomizer, PP.radiusRange = this.radiusRange, PP.heightRange = this.heightRange, PP.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, PP
      }
      parse(PP) {
        this.radius = PP.radius, this.angle = PP.angle, this.directionRandomizer = PP.directionRandomizer, this.radiusRange = void 0 !== PP.radiusRange ? PP.radiusRange : 1, this.heightRange = void 0 !== PP.heightRange ? PP.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== PP.emitFromSpawnPointOnly && PP.emitFromSpawnPointOnly
      }
    }
    class ZP extends HP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0),
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sP.s(0, 1, 0);
        super(PP, JP), this.direction1 = RP, this.direction2 = AP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = (0, vP.RandomRange)(this.direction1.x, this.direction2.x),
          SP = (0, vP.RandomRange)(this.direction1.y, this.direction2.y),
          GP = (0, vP.RandomRange)(this.direction1.z, this.direction2.z);
        AP ? JP.nAP(fP, SP, GP) : sP.s.TransformNormalFromFloatsToRef(fP, SP, GP, PP, JP)
      }
      clone() {
        const PP = new ZP(this.radius, this.angle, this.direction1, this.direction2);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        super.applyToShader(PP), PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        super.buildUniformLayout(PP), PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const PP = super.serialize();
        return PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP
      }
      parse(PP) {
        super.parse(PP), sP.s.FromArrayToRef(PP.direction1, 0, this.direction1), sP.s.FromArrayToRef(PP.direction2, 0, this.direction2)
      }
    }
    class nP {
      get mesh() {
        return this._mesh
      }
      set mesh(PP) {
        this._mesh !== PP && (this._mesh = PP, PP ? (this._indices = PP.SGP(), this._positions = PP.getVerticesData(SP.k.PositionKind), this._normals = PP.getVerticesData(SP.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = sP.s.Zero(), this._mesh = null, this.direction1 = new sP.s(0, 1, 0), this.direction2 = new sP.s(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = PP
      }
      startDirectionFunction(PP, JP, RP, AP) {
        if (this.useMeshNormalsForDirection && this._normals) return void sP.s.TransformNormalToRef(this._storedNormal, PP, JP);
        const fP = (0, vP.RandomRange)(this.direction1.x, this.direction2.x),
          SP = (0, vP.RandomRange)(this.direction1.y, this.direction2.y),
          GP = (0, vP.RandomRange)(this.direction1.z, this.direction2.z);
        AP ? JP.nAP(fP, SP, GP) : sP.s.TransformNormalFromFloatsToRef(fP, SP, GP, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        if (!this._indices || !this._positions) return;
        const fP = 3 * (Math.random() * (this._indices.length / 3) | 0),
          SP = Math.random(),
          GP = Math.random() * (1 - SP),
          lP = 1 - SP - GP,
          wP = this._indices[fP],
          IP = this._indices[fP + 1],
          gP = this._indices[fP + 2],
          jP = sP.m.Cy[0],
          vP = sP.m.Cy[1],
          yP = sP.m.Cy[2],
          zP = sP.m.Cy[3];
        sP.s.FromArrayToRef(this._positions, 3 * wP, jP), sP.s.FromArrayToRef(this._positions, 3 * IP, vP), sP.s.FromArrayToRef(this._positions, 3 * gP, yP), zP.x = SP * jP.x + GP * vP.x + lP * yP.x, zP.y = SP * jP.y + GP * vP.y + lP * yP.y, zP.z = SP * jP.z + GP * vP.z + lP * yP.z, AP ? JP.nAP(zP.x, zP.y, zP.z) : sP.s.TransformCoordinatesFromFloatsToRef(zP.x, zP.y, zP.z, PP, JP), this.useMeshNormalsForDirection && this._normals && (sP.s.FromArrayToRef(this._normals, 3 * wP, jP), sP.s.FromArrayToRef(this._normals, 3 * IP, vP), sP.s.FromArrayToRef(this._normals, 3 * gP, yP), this._storedNormal.x = SP * jP.x + GP * vP.x + lP * yP.x, this._storedNormal.y = SP * jP.y + GP * vP.y + lP * yP.y, this._storedNormal.z = SP * jP.z + GP * vP.z + lP * yP.z)
      }
      clone() {
        const PP = new nP(this.mesh);
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP.meshId = this.mesh?.id, PP.useMeshNormalsForDirection = this.useMeshNormalsForDirection, PP
      }
      parse(PP, JP) {
        sP.s.FromArrayToRef(PP.direction1, 0, this.direction1), sP.s.FromArrayToRef(PP.direction2, 0, this.direction2), PP.meshId && JP && (this.mesh = JP.getLastMeshById(PP.meshId)), this.useMeshNormalsForDirection = PP.useMeshNormalsForDirection
      }
    }
    class DP {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(PP) {
        this._targetStopDuration !== PP && (this._targetStopDuration = PP)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(PP) {
        this._noiseTexture !== PP && (this._noiseTexture = PP, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(PP) {
        this._attractors.push(PP)
      }
      removeAttractor(PP) {
        const JP = this._attractors.indexOf(PP); - 1 !== JP && this._attractors.splice(JP, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(PP) {
        this._animationSheetEnabled !== PP && (this._animationSheetEnabled = PP)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(PP) {
        this._isAnimationSheetEnabled != PP && (this._isAnimationSheetEnabled = PP, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(PP) {
        this._useLogarithmicDepth = PP && this.YM().Ky().getCaps().fragmentDepthSupported
      }
      YM() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(PP) {
        switch (PP) {
          case DP.BLENDMODE_MULTIPLYADD:
            return;
          case DP.BLENDMODE_ADD:
            PP = 1;
            break;
          case DP.BLENDMODE_ONEONE:
            PP = 6;
            break;
          case DP.BLENDMODE_STANDARD:
            PP = 2;
            break;
          case DP.BLENDMODE_MULTIPLY:
            PP = 4;
            break;
          case DP.BLENDMODE_SUBTRACT:
            PP = 3
        }
        this._engine.setAlphaMode(PP)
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
      addEmitRateGradient(PP, JP, RP) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, PP, JP, RP), this
      }
      removeEmitRateGradient(PP) {
        return this._removeFactorGradient(this._emitRateGradients, PP), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : sP.s.Zero()
      }
      set direction1(PP) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = PP)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : sP.s.Zero()
      }
      set direction2(PP) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = PP)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : sP.s.Zero()
      }
      set minEmitBox(PP) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = PP)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : sP.s.Zero()
      }
      set maxEmitBox(PP) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = PP)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(PP) {
        this._billboardMode !== PP && (this._billboardMode = PP, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(PP) {
        this._isBillboardBased !== PP && (this._isBillboardBased = PP, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(PP) {
        this._attachImageProcessingConfiguration(PP)
      }
      _attachImageProcessingConfiguration(PP) {
        PP !== this._imageProcessingConfiguration && (!PP && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = PP)
      }
      _reset() {}
      _addFactorGradient(PP, JP, RP, fP) {
        const sP = new AP.j(JP, RP, fP);
        PP.push(sP), PP.sort(((PP, JP) => PP.gradient < JP.gradient ? -1 : PP.gradient > JP.gradient ? 1 : 0))
      }
      _removeFactorGradient(PP, JP) {
        if (!PP) return;
        let RP = 0;
        for (const AP of PP) {
          if (AP.gradient === JP) {
            PP.splice(RP, 1);
            break
          }
          RP++
        }
      }
      _removeGradientAndTexture(PP, JP, RP) {
        if (!JP) return this;
        let AP = 0;
        for (const fP of JP) {
          if (fP.gradient === PP) {
            JP.splice(AP, 1);
            break
          }
          AP++
        }
        return RP && RP.dispose(), this
      }
      constructor(PP) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = sP.s.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new sP.s(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = DP.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new sP.o(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new sP.s(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = sP.s.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new IP.g(1, 1, 1, 1), this.color2 = new IP.g(1, 1, 1, 1), this.colorDead = new IP.g(0, 0, 0, 1), this.textureMask = new IP.g(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new wP.c, this.id = PP, this.name = PP
      }
      createPointEmitter(PP, JP) {
        const RP = function(PP, JP) {
          const RP = new yP;
          return RP.direction1 = PP, RP.direction2 = JP, RP
        }(PP, JP);
        return this.particleEmitterType = RP, RP
      }
      createHemisphericEmitter() {
        const PP = function() {
          return new zP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = PP, PP
      }
      createSphereEmitter() {
        const PP = function() {
          return new pP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = PP, PP
      }
      createDirectedSphereEmitter() {
        const PP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new sP.s(0, 1, 0),
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0);
          return new xP(PP, JP, RP)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new sP.s(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0));
        return this.particleEmitterType = PP, PP
      }
      createCylinderEmitter() {
        const PP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new LP.e(PP, JP, RP, AP)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = PP, PP
      }
      createDirectedCylinderEmitter() {
        const PP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sP.s(0, 1, 0),
            fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new sP.s(0, 1, 0);
          return new LP.c(PP, JP, RP, AP, fP)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sP.s(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new sP.s(0, 1, 0));
        return this.particleEmitterType = PP, PP
      }
      createConeEmitter() {
        const PP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new HP(PP, JP)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = PP, PP
      }
      createDirectedConeEmitter() {
        const PP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0),
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sP.s(0, 1, 0);
          return new ZP(PP, JP, RP, AP)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sP.s(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new sP.s(0, 1, 0));
        return this.particleEmitterType = PP, PP
      }
      createBoxEmitter(PP, JP, RP, AP) {
        const fP = new gP.b;
        return this.particleEmitterType = fP, this.direction1 = PP, this.direction2 = JP, this.minEmitBox = RP, this.maxEmitBox = AP, fP
      }
      createMeshEmitter() {
        const PP = function() {
          return new nP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = PP, PP
      }
    }
    DP.BLENDMODE_ONEONE = 0, DP.BLENDMODE_STANDARD = 1, DP.BLENDMODE_ADD = 2, DP.BLENDMODE_MULTIPLY = 3, DP.BLENDMODE_MULTIPLYADD = 4, DP.BLENDMODE_SUBTRACT = -1;
    class TP {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new IP.g(0, 0, 0, 0), this.currentColor2 = new IP.g(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = sP.s.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class hP {
      constructor(PP) {
        this.particleSystem = PP, this.position = sP.s.Zero(), this.direction = sP.s.Zero(), this.color = new IP.g(0, 0, 0, 0), this.colorStep = new IP.g(0, 0, 0, 0), this.initialColor = new IP.g(0, 0, 0, 0), this.colorDead = new IP.g(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new sP.o(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new TP, this.id = hP._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let PP = this.age,
          JP = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === JP ? (JP = 1, PP = this._properties.randomCellOffset) : PP += this._properties.randomCellOffset);
        const RP = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let AP;
        AP = this._properties.initialSpriteCellLoop ? (0, vP.Clamp)(PP * JP % this.lifeTime / this.lifeTime) : (0, vP.Clamp)(PP * JP / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + AP * RP | 0
      }
      _inheritParticleInfoToSubEmitter(PP) {
        if (PP.particleSystem.emitter.position) {
          const JP = PP.particleSystem.emitter;
          if (JP.position.Wk(this.position), PP.inheritDirection) {
            const PP = sP.m.Cy[0];
            this.direction.normalizeToRef(PP), JP.setDirection(PP, 0, Math.PI / 2)
          }
        } else {
          PP.particleSystem.emitter.Wk(this.position)
        }
        this.direction.scaleToRef(PP.inheritedVelocityAmount / 2, sP.m.Cy[0]), PP.particleSystem._inheritedVelocityOffset.Wk(sP.m.Cy[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const PP of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(PP)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = hP._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(PP) {
        PP.position.Wk(this.position), this._properties.initialDirection ? PP._properties.initialDirection ? PP._properties.initialDirection.Wk(this._properties.initialDirection) : PP._properties.initialDirection = this._properties.initialDirection.clone() : PP._properties.initialDirection = null, PP.direction.Wk(this.direction), this._properties.localPosition && (PP._properties.localPosition ? PP._properties.localPosition.Wk(this._properties.localPosition) : PP._properties.localPosition = this._properties.localPosition.clone()), PP.color.Wk(this.color), PP.colorStep.Wk(this.colorStep), PP.initialColor.Wk(this.initialColor), PP.colorDead.Wk(this.colorDead), PP.lifeTime = this.lifeTime, PP.age = this.age, PP._properties.randomCellOffset = this._properties.randomCellOffset, PP.size = this.size, PP.scale.Wk(this.scale), PP.angle = this.angle, PP.angularSpeed = this.angularSpeed, PP.particleSystem = this.particleSystem, PP.cellIndex = this.cellIndex, PP.id = this.id, PP._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (PP._properties.currentColorGradient = this._properties.currentColorGradient, PP._properties.currentColor1.Wk(this._properties.currentColor1), PP._properties.currentColor2.Wk(this._properties.currentColor2)), this._properties.currentSizeGradient && (PP._properties.currentSizeGradient = this._properties.currentSizeGradient, PP._properties.currentSize1 = this._properties.currentSize1, PP._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (PP._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, PP._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, PP._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (PP._properties.currentVelocityGradient = this._properties.currentVelocityGradient, PP._properties.currentVelocity1 = this._properties.currentVelocity1, PP._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (PP._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, PP._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, PP._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (PP._properties.currentDragGradient = this._properties.currentDragGradient, PP._properties.currentDrag1 = this._properties.currentDrag1, PP._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (PP._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, PP._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, PP._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (PP.remapData && this.remapData ? PP.remapData.Wk(this.remapData) : PP.remapData = new sP.v(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (PP._properties.randomNoiseCoordinates1 && PP._properties.randomNoiseCoordinates2 ? (PP._properties.randomNoiseCoordinates1.Wk(this._properties.randomNoiseCoordinates1), PP._properties.randomNoiseCoordinates2.Wk(this._properties.randomNoiseCoordinates2)) : (PP._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), PP._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), PP.metadata = this.metadata
      }
    }
    hP._Count = 0;
    var aP = RP(45608);
    class YP {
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
      constructor(PP, JP, RP, AP) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = JP, this.Fg = PP, this._scene = RP, this._host = AP, this._activeTargets = [], JP._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            nP: this._getCorrectLoopMode()
          }, this._animation.dataType === aP.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = sP.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const PP = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, PP)
        }
        if (this.Fg instanceof Array) {
          let PP = 0;
          for (const JP of this.Fg) this._preparePath(JP, PP), this._getOriginalValues(PP), PP++;
          this._targetIsArray = !0
        } else this._preparePath(this.Fg), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const fP = JP.getEvents();
        if (fP && fP.length > 0)
          for (const sP of fP) this._events.push(sP._clone());
        this._enableBlending = PP && PP.animationPropertiesOverride ? PP.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this._animation.targetPropertyPath;
        if (RP.length > 1) {
          let AP = PP;
          for (let PP = 0; PP < RP.length - 1; PP++) {
            const JP = RP[PP];
            if (AP = AP[JP], void 0 === AP) throw new Error(`Invalid property (${JP}) in property path (${RP.join(".")})`)
          }
          this._targetPath = RP[RP.length - 1], this._activeTargets[JP] = AP
        } else this._targetPath = RP[0], this._activeTargets[JP] = PP;
        if (void 0 === this._activeTargets[JP][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${RP.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Fg instanceof Array) {
            let PP = 0;
            for (const JP of this.Fg) void 0 !== this._originalValue[PP] && this._setValue(JP, this._activeTargets[PP], this._originalValue[PP], -1, PP), PP++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Fg, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let PP = 0; PP < this._events.length; PP++) this._events[PP].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const PP = this._animation.runtimeAnimations.indexOf(this);
        PP > -1 && this._animation.runtimeAnimations.splice(PP, 1)
      }
      setValue(PP, JP) {
        if (this._targetIsArray)
          for (let RP = 0; RP < this.Fg.length; RP++) {
            const AP = this.Fg[RP];
            this._setValue(AP, this._activeTargets[RP], PP, JP, RP)
          } else this._setValue(this.Fg, this._directTarget, PP, JP, 0)
      }
      _getOriginalValues() {
        let PP, JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const RP = this._activeTargets[JP];
        if (aP.c.InheritOriginalValueFromActiveAnimations) {
          const PP = this._scene._activeAnimatables;
          for (let AP = 0; AP < PP.length; AP++) {
            const fP = PP[AP]._runtimeAnimations;
            for (let PP = 0; PP < fP.length; PP++) {
              const AP = fP[PP];
              if (AP !== this && AP._targetPath === this._targetPath)
                for (let PP = 0; PP < AP._activeTargets.length; PP++)
                  if (AP._activeTargets[PP] === RP && void 0 !== AP._originalValue[PP]) return void(AP._originalValue[PP] && AP._originalValue[PP].clone ? this._originalValue[JP] = AP._originalValue[PP].clone() : this._originalValue[JP] = AP._originalValue[PP])
            }
          }
        }
        PP = RP.getLocalMatrix && "_matrix" === this._targetPath ? RP.getLocalMatrix() : RP[this._targetPath], PP && PP.clone ? this._originalValue[JP] = PP.clone() : this._originalValue[JP] = PP
      }
      _registerTargetForLateAnimationBinding(PP, JP) {
        const RP = PP.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(RP), RP._lateAnimationHolders || (RP._lateAnimationHolders = {}), RP._lateAnimationHolders[PP.targetPath] || (RP._lateAnimationHolders[PP.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: JP
        }), PP.isAdditive ? (RP._lateAnimationHolders[PP.targetPath].additiveAnimations.push(PP), RP._lateAnimationHolders[PP.targetPath].totalAdditiveWeight += PP.weight) : (RP._lateAnimationHolders[PP.targetPath].animations.push(PP), RP._lateAnimationHolders[PP.targetPath].totalWeight += PP.weight)
      }
      _setValue(PP, JP, RP, AP, fP) {
        const SP = this._scene._animationWrites,
          GP = this._scene._animationWriteCount++;
        let lP = SP[GP];
        if (lP || (lP = SP[GP] = {
            runtimeAnimation: this,
            target: PP,
            weight: AP,
            additive: !1,
            blendingFactor: 1,
            Wp: !1
          }), lP.runtimeAnimation = this, lP.target = PP, lP.weight = AP, lP.additive = this.isAdditive, lP.Wp = !1, this._currentActiveTarget = JP, this._weight = AP, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const PP = JP[this._targetPath];
            PP.clone ? this._originalBlendValue = PP.clone() : this._originalBlendValue = PP
          }
          this._originalBlendValue.m ? aP.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? sP.d.DecomposeLerpToRef(this._originalBlendValue, RP, this._blendingFactor, this._currentValue) : this._currentValue = sP.d.DecomposeLerp(this._originalBlendValue, RP, this._blendingFactor) : this._currentValue ? sP.d.LerpToRef(this._originalBlendValue, RP, this._blendingFactor, this._currentValue) : this._currentValue = sP.d.Lerp(this._originalBlendValue, RP, this._blendingFactor) : this._currentValue = aP.c._UniversalLerp(this._originalBlendValue, RP, this._blendingFactor);
          const AP = PP && PP.animationPropertiesOverride ? PP.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          lP.blendingFactor = this._blendingFactor, this._blendingFactor += AP
        } else lP.blendingFactor = 1, this._currentValue ? this._currentValue.Wk ? this._currentValue.Wk(RP) : this._currentValue = RP : this._currentValue = RP?.clone ? RP.clone() : RP; - 1 !== AP ? this._registerTargetForLateAnimationBinding(this, this._originalValue[fP]) : this._animationState.nP === aP.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[fP], JP[this._targetPath]) : JP[this._targetPath] = this._originalValue[fP] + this._currentValue : JP[this._targetPath] = this._currentValue, PP.LsP && PP.LsP(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Fg && this.Fg.animationPropertiesOverride) {
          return "MorphTarget" === this.Fg.getClassName?.() && null == this.Fg._animationPropertiesOverride ? this._animation.nP : this.Fg.animationPropertiesOverride.nP
        }
        return this._animation.nP
      }
      goToFrame(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const RP = this._animation.getKeys();
        PP < RP[0].frame ? PP = RP[0].frame : PP > RP[RP.length - 1].frame && (PP = RP[RP.length - 1].frame);
        const AP = this._events;
        if (AP.length)
          for (let sP = 0; sP < AP.length; sP++) AP[sP].onlyOnce || (AP[sP].isDone = AP[sP].frame < PP);
        this._currentFrame = PP;
        const fP = this._animation._interpolate(PP, this._animationState);
        this.setValue(fP, JP)
      }
      _prepareForSpeedRatioChange(PP) {
        const JP = this._previousElapsedTime * (this._animation.framePerSecond * PP) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - JP
      }
      animate(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const SP = this._animation,
          GP = SP.targetPropertyPath;
        if (!GP || GP.length < 1) return this._stopped = !0, !1;
        let lP, wP = !0;
        const IP = this._events;
        let gP;
        if (this._coreRuntimeAnimation) gP = RP - JP, lP = this._coreRuntimeAnimation.currentFrame, this._currentFrame = lP, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let sP;
          (JP < this._minFrame || JP > this._maxFrame) && (JP = this._minFrame), (RP < this._minFrame || RP > this._maxFrame) && (RP = this._maxFrame), gP = RP - JP;
          let GP = PP * (SP.framePerSecond * fP) / 1e3 + this._absoluteFrameOffset,
            jP = 0,
            vP = !1;
          const yP = AP && this._animationState.nP === aP.c.ANIMATIONLOOPMODE_YOYO;
          if (yP) {
            const PP = (GP - JP) / gP,
              RP = Math.sin(PP * Math.PI);
            GP = Math.abs(RP) * gP + JP;
            const AP = RP >= 0 ? 1 : -1;
            this._yoyoDirection !== AP && (vP = !0), this._yoyoDirection = AP
          }
          if (this._previousElapsedTime = PP, this._previousAbsoluteFrame = GP, !AP && RP >= JP && (GP >= gP && fP > 0 || GP <= 0 && fP < 0)) wP = !1, jP = SP.evaluate(RP);
          else if (!AP && JP >= RP && (GP <= gP && fP < 0 || GP >= 0 && fP > 0)) wP = !1, jP = SP.evaluate(JP);
          else if (this._animationState.nP !== aP.c.ANIMATIONLOOPMODE_CYCLE) {
            const PP = RP.toString() + JP.toString();
            if (!this._offsetsCache[PP]) {
              this._animationState.repeatCount = 0, this._animationState.nP = aP.c.ANIMATIONLOOPMODE_CYCLE;
              const AP = SP._interpolate(JP, this._animationState),
                fP = SP._interpolate(RP, this._animationState);
              switch (this._animationState.nP = this._getCorrectLoopMode(), SP.dataType) {
                case aP.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[PP] = fP - AP;
                  break;
                case aP.c.ANIMATIONTYPE_QUATERNION:
                case aP.c.ANIMATIONTYPE_VECTOR3:
                case aP.c.ANIMATIONTYPE_VECTOR2:
                case aP.c.ANIMATIONTYPE_SIZE:
                case aP.c.ANIMATIONTYPE_COLOR3:
                case aP.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[PP] = fP.subtract(AP)
              }
              this._highLimitsCache[PP] = fP
            }
            jP = this._highLimitsCache[PP], sP = this._offsetsCache[PP]
          }
          if (void 0 === sP) switch (SP.dataType) {
            case aP.c.ANIMATIONTYPE_FLOAT:
              sP = 0;
              break;
            case aP.c.ANIMATIONTYPE_QUATERNION:
              sP = aP.l;
              break;
            case aP.c.ANIMATIONTYPE_VECTOR3:
              sP = aP.v;
              break;
            case aP.c.ANIMATIONTYPE_VECTOR2:
              sP = aP.r;
              break;
            case aP.c.ANIMATIONTYPE_SIZE:
              sP = aP.o;
              break;
            case aP.c.ANIMATIONTYPE_COLOR3:
              sP = aP.h;
              break;
            case aP.c.ANIMATIONTYPE_COLOR4:
              sP = aP.k
          }
          const zP = this._host ? this._host.syncRoot : null;
          let pP, xP = this._playbackFrames,
            LP = !1;
          if (zP) {
            const PP = zP.toFrame - zP.fromFrame,
              RP = zP.masterFrame,
              AP = (RP - zP.fromFrame) / PP;
            lP = JP + gP * AP;
            const fP = zP.getAnimations()[0];
            if (fP && 0 !== PP) {
              const PP = gP * AP,
                JP = fP._playbackTo - fP._playbackFrom;
              if (0 !== JP && fP._playbackFrom <= zP.fromFrame && fP._playbackTo >= zP.toFrame) {
                xP = gP * Math.round((fP._playbackFrames - (fP._currentFrame - fP._playbackFrom)) / JP) + PP
              } else LP = (RP - this._playbackSyncMasterFrame) * (fP._playbackFrames - this._playbackSyncMasterPlayed) < 0, xP = PP;
              LP = LP || fP._playbackJumped, this._playbackSyncMasterPlayed = fP._playbackFrames, this._playbackSyncMasterFrame = RP
            }
          } else lP = GP > 0 && JP > RP || GP < 0 && JP < RP ? wP && 0 !== gP ? RP + GP % gP : JP : wP && 0 !== gP ? JP + GP % gP : RP;
          if (!yP && (fP > 0 && this.currentFrame > lP || fP < 0 && this.currentFrame < lP) || yP && vP) {
            this._onLoop();
            for (let PP = 0; PP < IP.length; PP++) IP[PP].onlyOnce || (IP[PP].isDone = !1);
            this._animationState.key = fP > 0 ? 0 : SP.getKeys().length - 1
          }
          if (this._currentFrame = lP, this._animationState.repeatCount = 0 === gP ? 0 : GP / gP | 0, this._animationState.highLimitValue = jP, this._animationState.offsetValue = sP, this._playbackFrom = JP, this._playbackTo = RP, this._playbackJumped = LP, this._playbackSyncRoot = zP, zP) pP = xP;
          else if (wP) pP = yP ? lP === JP && GP === RP ? gP : lP - JP : GP;
          else {
            const PP = 0 !== gP ? Math.floor(this._playbackFrames / gP) : 0;
            pP = (lP === RP ? PP + 1 : PP) * gP
          }
          this._playbackFrames = pP, this._playbackProgress = this._animationState.nP === aP.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? gP : pP
        }
        const jP = SP._interpolate(lP, this._animationState);
        if (this.setValue(jP, sP), IP.length)
          for (let vP = 0; vP < IP.length; vP++)
            if (gP >= 0 && lP >= IP[vP].frame && IP[vP].frame >= JP || gP < 0 && lP <= IP[vP].frame && IP[vP].frame <= JP) {
              const PP = IP[vP];
              PP.isDone || (PP.onlyOnce && (IP.splice(vP, 1), vP--), PP.isDone = !0, PP.action(lP))
            } return wP || (this._stopped = !0), wP
      }
    }
    var iP = RP(44455);
    class WP {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(PP) {
        this._weight = -1 !== PP ? Math.min(Math.max(PP, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(PP) {
        for (let JP = 0; JP < this._runtimeAnimations.length; JP++) {
          this._runtimeAnimations[JP]._prepareForSpeedRatioChange(PP)
        }
        this._speedRatio = PP, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          GP = arguments.length > 6 ? arguments[6] : void 0,
          lP = arguments.length > 7 ? arguments[7] : void 0,
          wP = arguments.length > 8 ? arguments[8] : void 0,
          IP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          gP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = JP, this.fromFrame = RP, this.toFrame = AP, this.loopAnimation = sP, this.onAnimationEnd = GP, this.onAnimationLoop = wP, this.isAdditive = IP, this.playOrder = gP, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Ng = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new fP.b, this.onAnimationLoopObservable = new fP.b, this._scene = PP, lP && this.appendAnimations(JP, lP), this._speedRatio = SP, PP._activeAnimatables.push(this)
      }
      syncWith(PP) {
        if (this._syncRoot = PP, PP) {
          const PP = this._scene._activeAnimatables.indexOf(this);
          PP > -1 && (this._scene._activeAnimatables.splice(PP, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(PP, JP) {
        for (let RP = 0; RP < JP.length; RP++) {
          const AP = JP[RP],
            fP = new YP(PP, AP, this._scene, this);
          fP._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(fP)
        }
      }
      getAnimationByTargetProperty(PP) {
        const JP = this._runtimeAnimations;
        for (let RP = 0; RP < JP.length; RP++)
          if (JP[RP].animation.targetProperty === PP) return JP[RP].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(PP) {
        const JP = this._runtimeAnimations;
        for (let RP = 0; RP < JP.length; RP++)
          if (JP[RP].animation.targetProperty === PP) return JP[RP];
        return null
      }
      reset() {
        const PP = this._runtimeAnimations;
        for (let JP = 0; JP < PP.length; JP++) PP[JP].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(PP) {
        const JP = this._runtimeAnimations;
        for (let RP = 0; RP < JP.length; RP++) JP[RP].animation.enableBlending = !0, JP[RP].animation.blendingSpeed = PP
      }
      disableBlending() {
        const PP = this._runtimeAnimations;
        for (let JP = 0; JP < PP.length; JP++) PP[JP].animation.enableBlending = !1
      }
      goToFrame(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this._runtimeAnimations;
        if (RP[0]) {
          const JP = RP[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? RP[0].currentFrame;
          const AP = 0 === this.speedRatio ? 0 : (PP - this._frameToSyncFromJump) / JP * 1e3 / this.speedRatio;
          this._manualJumpDelay = -AP
        }
        for (let AP = 0; AP < RP.length; AP++) RP[AP].goToFrame(PP, JP ? this._weight : -1);
        this._goToFrame = PP
      }
      get paused() {
        return this.Ng
      }
      pause() {
        this.Ng || (this.Ng = !0)
      }
      restart() {
        this.Ng = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (PP || JP) {
          const fP = this._scene._activeAnimatables.indexOf(this);
          if (fP > -1) {
            const sP = this._runtimeAnimations;
            for (let RP = sP.length - 1; RP >= 0; RP--) {
              const AP = sP[RP];
              PP && AP.animation.name != PP || (JP && !JP(AP.target) || (AP.dispose(), sP.splice(RP, 1)))
            }
            0 == sP.length && (RP || this._scene._activeAnimatables.splice(fP, 1), AP || this._raiseOnAnimationEnd())
          }
        } else {
          const PP = this._scene._activeAnimatables.indexOf(this);
          if (PP > -1) {
            RP || this._scene._activeAnimatables.splice(PP, 1);
            const JP = this._runtimeAnimations;
            for (let PP = 0; PP < JP.length; PP++) JP[PP].dispose();
            this._runtimeAnimations.length = 0, AP || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((PP => {
          this.onAnimationEndObservable.add((() => {
            PP(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(PP) {
        if (this.Ng) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = PP), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = PP, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += PP - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !WP.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let JP = !1;
        const RP = this._runtimeAnimations;
        let AP;
        for (AP = 0; AP < RP.length; AP++) {
          const fP = RP[AP].animate(PP - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          JP = JP || fP
        }
        if (this.animationStarted = JP, !JP) {
          if (this.disposeOnEnd)
            for (AP = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(AP, 1), AP = 0; AP < RP.length; AP++) RP[AP].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return JP
      }
    }

    function mP(PP) {
      if (0 === PP.totalWeight && 0 === PP.totalAdditiveWeight) return PP.originalValue;
      let JP = 1;
      const RP = sP.m.Cy[0],
        AP = sP.m.Cy[1],
        fP = sP.m.Quaternion[0];
      let SP = 0;
      const GP = PP.animations[0],
        lP = PP.originalValue;
      let wP, IP = !1;
      if (PP.totalWeight < 1) wP = 1 - PP.totalWeight, lP.decompose(AP, fP, RP);
      else {
        if (SP = 1, JP = PP.totalWeight, wP = GP.weight / JP, 1 == wP) {
          if (!PP.totalAdditiveWeight) return GP.currentValue;
          IP = !0
        }
        GP.currentValue.decompose(AP, fP, RP)
      }
      if (!IP) {
        AP.scaleInPlace(wP), RP.scaleInPlace(wP), fP.scaleInPlace(wP);
        for (let GP = SP; GP < PP.animations.length; GP++) {
          const SP = PP.animations[GP];
          if (0 === SP.weight) continue;
          wP = SP.weight / JP;
          const lP = sP.m.Cy[2],
            IP = sP.m.Cy[3],
            gP = sP.m.Quaternion[1];
          SP.currentValue.decompose(IP, gP, lP), IP.scaleAndAddToRef(wP, AP), gP.scaleAndAddToRef(sP.g.Dot(fP, gP) > 0 ? wP : -wP, fP), lP.scaleAndAddToRef(wP, RP)
        }
        fP.normalize()
      }
      for (let jP = 0; jP < PP.additiveAnimations.length; jP++) {
        const JP = PP.additiveAnimations[jP];
        if (0 === JP.weight) continue;
        const SP = sP.m.Cy[2],
          GP = sP.m.Cy[3],
          lP = sP.m.Quaternion[1];
        JP.currentValue.decompose(GP, lP, SP), GP.multiplyToRef(AP, GP), sP.s.LerpToRef(AP, GP, JP.weight, AP), fP.multiplyToRef(lP, lP), sP.g.SlerpToRef(fP, lP, JP.weight, fP), SP.scaleAndAddToRef(JP.weight, RP)
      }
      const gP = GP ? GP._animationState.workValue : sP.m.Matrix[0].clone();
      return sP.d.ComposeToRef(AP, fP, RP, gP), gP
    }

    function OP(PP, JP) {
      if (0 === PP.totalWeight && 0 === PP.totalAdditiveWeight) return JP;
      const RP = PP.animations[0],
        AP = PP.originalValue;
      let fP = JP;
      if (0 === PP.totalWeight && PP.totalAdditiveWeight > 0) fP.Wk(AP);
      else if (1 === PP.animations.length) {
        if (sP.g.SlerpToRef(AP, RP.currentValue, Math.min(1, PP.totalWeight), fP), 0 === PP.totalAdditiveWeight) return fP
      } else if (PP.animations.length > 1) {
        let RP, SP, GP = 1;
        if (PP.totalWeight < 1) {
          const JP = 1 - PP.totalWeight;
          RP = [], SP = [], RP.push(AP), SP.push(JP)
        } else {
          if (2 === PP.animations.length && (sP.g.SlerpToRef(PP.animations[0].currentValue, PP.animations[1].currentValue, PP.animations[1].weight / PP.totalWeight, JP), 0 === PP.totalAdditiveWeight)) return JP;
          RP = [], SP = [], GP = PP.totalWeight
        }
        for (let JP = 0; JP < PP.animations.length; JP++) {
          const AP = PP.animations[JP];
          RP.push(AP.currentValue), SP.push(AP.weight / GP)
        }
        let lP = 0;
        for (let PP = 0; PP < RP.length;) PP ? (lP += SP[PP], sP.g.SlerpToRef(fP, RP[PP], SP[PP] / lP, fP), PP++) : (sP.g.SlerpToRef(RP[PP], RP[PP + 1], SP[PP + 1] / (SP[PP] + SP[PP + 1]), JP), fP = JP, lP = SP[PP] + SP[PP + 1], PP += 2)
      }
      for (let SP = 0; SP < PP.additiveAnimations.length; SP++) {
        const JP = PP.additiveAnimations[SP];
        0 !== JP.weight && (fP.multiplyToRef(JP.currentValue, sP.m.Quaternion[0]), sP.g.SlerpToRef(fP, sP.m.Quaternion[0], JP.weight, fP))
      }
      return fP
    }

    function rP(PP, JP) {
      JP && (JP.prototype.copyAnimationRange = function(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new aP.c(this.name, "_matrix", PP.animations[0].framePerSecond, aP.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const sP = PP.animations[0].getRange(JP);
        if (!sP) return !1;
        const SP = sP.from,
          GP = sP.to,
          lP = PP.animations[0].getKeys(),
          wP = PP.length,
          IP = PP.getParent(),
          gP = this.getParent(),
          jP = AP && IP && wP && this.length && wP !== this.length,
          vP = jP && gP && IP ? gP.length / IP.length : 1,
          yP = AP && !gP && fP && (1 !== fP.x || 1 !== fP.y || 1 !== fP.z),
          zP = this.animations[0].getKeys();
        let pP, xP, LP;
        for (let HP = 0, ZP = lP.length; HP < ZP; HP++) pP = lP[HP], pP.frame >= SP && pP.frame <= GP && (AP ? (LP = pP.value.clone(), jP ? (xP = LP.getTranslation(), LP.setTranslation(xP.scaleInPlace(vP))) : yP && fP ? (xP = LP.getTranslation(), LP.setTranslation(xP.multiplyInPlace(fP))) : LP = pP.value) : LP = pP.value, zP.push({
          frame: pP.frame + RP,
          value: LP
        }));
        return this.animations[0].createRange(JP, SP + RP, GP + RP), !0
      }), PP && (PP.prototype._animate = function(PP) {
        const JP = this._animationWrites,
          RP = this._animationWriteCount;
        let AP = 0;
        for (let sP = this._animationStepWriteCount; sP < RP; sP++) {
          const PP = JP[sP];
          PP.Wp && -1 === PP.weight || (PP.Wp = !0, JP[sP] = JP[AP], JP[AP] = PP, AP++)
        }
        for (let sP = AP; sP < RP; sP++) {
          const PP = JP[sP];
          PP.runtimeAnimation = null, PP.target = null
        }
        if (this._animationWriteCount = AP, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const fP = iP.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = fP
        }
        this.deltaTime = void 0 !== PP ? PP : this.useConstantAnimationDeltaTime ? 16 : (fP - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = fP;
        const SP = this._activeAnimatables;
        if (0 === SP.length) return;
        this._animationTime += this.deltaTime;
        const GP = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let sP = 0; sP < SP.length; sP++) {
          const PP = SP[sP];
          !PP._animate(GP) && PP.disposeOnEnd && sP--
        }! function(PP) {
          if (PP._registeredForLateAnimationBindings.length) {
            for (let JP = 0; JP < PP._registeredForLateAnimationBindings.length; JP++) {
              const RP = PP._registeredForLateAnimationBindings.data[JP];
              for (const PP in RP._lateAnimationHolders) {
                const JP = RP._lateAnimationHolders[PP],
                  AP = JP.animations[0],
                  fP = JP.originalValue;
                if (void 0 === fP || null === fP) continue;
                const SP = aP.c.AllowMatrixDecomposeForInterpolation && fP.m;
                let GP = RP[PP];
                if (SP) GP = mP(JP);
                else if (void 0 !== fP.w) GP = OP(JP, GP || sP.g.Identity());
                else {
                  let PP = 0,
                    RP = 1;
                  const sP = AP && AP._animationState.nP === aP.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (JP.totalWeight < 1) GP = sP ? fP.clone ? fP.clone() : fP : AP && fP.scale ? fP.scale(1 - JP.totalWeight) : AP ? fP * (1 - JP.totalWeight) : fP.clone ? fP.clone() : fP;
                  else if (AP) {
                    RP = JP.totalWeight;
                    const SP = AP.weight / RP;
                    GP = 1 !== SP ? AP.currentValue.scale ? AP.currentValue.scale(SP) : AP.currentValue * SP : (JP.animations.length > 1 || JP.additiveAnimations.length > 0) && AP.currentValue.clone ? AP.currentValue.clone() : AP.currentValue, sP && (GP.addToRef ? GP.addToRef(fP, GP) : GP += fP), PP = 1
                  }
                  for (let AP = PP; AP < JP.animations.length; AP++) {
                    const PP = JP.animations[AP],
                      fP = PP.weight / RP;
                    fP && (PP.currentValue.scaleAndAddToRef ? PP.currentValue.scaleAndAddToRef(fP, GP) : GP += PP.currentValue * fP)
                  }
                  for (let AP = 0; AP < JP.additiveAnimations.length; AP++) {
                    const PP = JP.additiveAnimations[AP],
                      RP = PP.weight;
                    RP && (PP.currentValue.scaleAndAddToRef ? PP.currentValue.scaleAndAddToRef(RP, GP) : GP += PP.currentValue * RP)
                  }
                }
                RP[PP] = GP
              }
              RP._lateAnimationHolders = {}
            }
            PP._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, PP.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((PP, JP) => PP.playOrder - JP.playOrder))
      }, PP.prototype.beginWeightedAnimation = function(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 ? arguments[7] : void 0,
          lP = arguments.length > 8 ? arguments[8] : void 0,
          wP = arguments.length > 9 ? arguments[9] : void 0,
          IP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const gP = this.beginAnimation(PP, JP, RP, fP, sP, SP, GP, !1, lP, wP, IP);
        return gP.weight = AP, gP
      }, PP.prototype.beginAnimation = function(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          lP = arguments.length > 8 ? arguments[8] : void 0,
          wP = arguments.length > 9 ? arguments[9] : void 0,
          IP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (fP < 0) {
          const PP = JP;
          JP = RP, RP = PP, fP = -fP
        }
        JP > RP && (fP = -fP), GP && this.stopAnimation(PP, void 0, lP), SP || (SP = new WP(this, PP, JP, RP, AP, fP, sP, void 0, wP, IP));
        const gP = !lP || lP(PP);
        if (PP.animations && gP && SP.appendAnimations(PP, PP.animations), PP.getAnimatables) {
          const IP = PP.getAnimatables();
          for (let PP = 0; PP < IP.length; PP++) this.beginAnimation(IP[PP], JP, RP, AP, fP, sP, SP, GP, lP, wP)
        }
        return SP.reset(), SP
      }, PP.prototype.beginHierarchyAnimation = function(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 ? arguments[7] : void 0,
          lP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          wP = arguments.length > 9 ? arguments[9] : void 0,
          IP = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const gP = PP.getDescendants(JP),
          jP = [];
        jP.push(this.beginAnimation(PP, RP, AP, fP, sP, SP, GP, lP, wP, void 0, IP));
        for (const vP of gP) jP.push(this.beginAnimation(vP, RP, AP, fP, sP, SP, GP, lP, wP, void 0, IP));
        return jP
      }, PP.prototype.beginDirectAnimation = function(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (sP < 0) {
          const PP = RP;
          RP = AP, AP = PP, sP = -sP
        }
        RP > AP && (sP = -sP);
        return new WP(this, PP, RP, AP, fP, sP, arguments.length > 6 ? arguments[6] : void 0, JP, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, PP.prototype.beginDirectHierarchyAnimation = function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        let wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const IP = PP.getDescendants(JP),
          gP = [];
        gP.push(this.beginDirectAnimation(PP, RP, AP, fP, sP, SP, GP, lP, wP));
        for (const jP of IP) gP.push(this.beginDirectAnimation(jP, RP, AP, fP, sP, SP, GP, lP, wP));
        return gP
      }, PP.prototype.getAnimatableByTarget = function(PP) {
        for (let JP = 0; JP < this._activeAnimatables.length; JP++)
          if (this._activeAnimatables[JP].target === PP) return this._activeAnimatables[JP];
        return null
      }, PP.prototype.getAllAnimatablesByTarget = function(PP) {
        const JP = [];
        for (let RP = 0; RP < this._activeAnimatables.length; RP++) this._activeAnimatables[RP].target === PP && JP.push(this._activeAnimatables[RP]);
        return JP
      }, PP.prototype.stopAnimation = function(PP, JP, RP) {
        const AP = this.getAllAnimatablesByTarget(PP);
        for (const fP of AP) fP.stop(JP, RP)
      }, PP.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let PP = 0; PP < this._activeAnimatables.length; PP++) this._activeAnimatables[PP].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const PP of this.animationGroups) PP.stop()
      })
    }
    WP.ProcessPausedAnimatables = !1;
    var XP, oP = RP(40981),
      NP = RP(44769),
      cP = RP(44430);
    class FP extends NP.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(PP) {
        (PP.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.Wk(PP), this._markAsDirtyAndDecompose())
      }
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(PP, JP.YM(), !1), this.name = PP, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = JP, this._localMatrix = AP?.clone() ?? sP.d.Identity(), this._restMatrix = fP ?? this._localMatrix.clone(), this._bindMatrix = SP ?? this._localMatrix.clone(), this._index = GP, this._absoluteMatrix = new sP.d, this._absoluteBindMatrix = new sP.d, this._absoluteInverseBindMatrix = new sP.d, this._finalMatrix = new sP.d, JP.bones.push(this), this.setParent(RP, !1), this._updateAbsoluteBindMatrices()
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
      set parent(PP) {
        this.setParent(PP)
      }
      setParent(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== PP) {
          if (this.parent) {
            const PP = this.parent.children.indexOf(this); - 1 !== PP && this.parent.children.splice(PP, 1)
          }
          this._parentNode = PP, this.parent && this.parent.children.push(this), JP && this._updateAbsoluteBindMatrices(), this.LsP()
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
      setRestMatrix(PP) {
        this._restMatrix.Wk(PP)
      }
      setRestPose(PP) {
        this.setRestMatrix(PP)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(PP) {
        this.fAP(PP)
      }
      setBindPose(PP) {
        this.setBindMatrix(PP)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const PP = sP.m.Cy[0],
            JP = sP.m.Quaternion[0],
            RP = sP.m.Cy[1];
          this.getRestMatrix().decompose(PP, JP, RP), this._linkedTransformNode.position.Wk(RP), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? sP.g.Identity(), this._linkedTransformNode.rotationQuaternion.Wk(JP), this._linkedTransformNode.rg.Wk(PP)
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
      linkTransformNode(PP) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = PP, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.XfP
      }
      set position(PP) {
        this._decompose(), this.XfP.Wk(PP), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(PP) {
        this.setRotation(PP)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(PP) {
        this.setRotationQuaternion(PP)
      }
      get rg() {
        return this.getScale()
      }
      set rg(PP) {
        this.setScale(PP)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = sP.s.Zero(), this._localRotation = sP.g.Zero(), this.XfP = sP.s.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.XfP))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, sP.d.ComposeToRef(this._localScaling, this._localRotation, this.XfP, this._localMatrix)) : this._needToCompose = !1)
      }
      fAP(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.Wk(PP), JP && this._updateAbsoluteBindMatrices(), RP ? this._matrix = PP : this.LsP()
      }
      _updateAbsoluteBindMatrices(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (PP || (PP = this._bindMatrix), this.parent ? PP.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.Wk(PP), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), JP)
          for (let RP = 0; RP < this.children.length; RP++) this.children[RP]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      LsP() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.LsP(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.LsP(), this._needToDecompose = !0
      }
      _updatePosition(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fP = this.getLocalMatrix();
        if (0 == JP) AP ? (fP.addAtIndex(12, PP.x), fP.addAtIndex(13, PP.y), fP.addAtIndex(14, PP.z)) : fP.setTranslationFromFloats(PP.x, PP.y, PP.z);
        else {
          const JP = FP._TmpMats[0],
            SP = FP._TmpVecs[0];
          this.parent ? (JP.Wk(this.parent.getAbsoluteMatrix()), RP && JP.multiplyToRef(RP.getWorldMatrix(), JP)) : sP.d.IdentityToRef(JP), AP && JP.setTranslationFromFloats(0, 0, 0), JP.invert(), sP.s.TransformCoordinatesToRef(PP, JP, SP), AP ? (fP.addAtIndex(12, SP.x), fP.addAtIndex(13, SP.y), fP.addAtIndex(14, SP.z)) : fP.setTranslationFromFloats(SP.x, SP.y, SP.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(PP, JP, RP, !0)
      }
      setPosition(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(PP, JP, RP, !1)
      }
      setAbsolutePosition(PP, JP) {
        this.setPosition(PP, 1, JP)
      }
      scale(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fP = this.getLocalMatrix(),
          SP = FP._TmpMats[0];
        sP.d.ScalingToRef(PP, JP, RP, SP), SP.multiplyToRef(fP, fP), SP.invert();
        for (const sP of this.children) {
          const AP = sP.getLocalMatrix();
          AP.multiplyToRef(SP, AP), AP.multiplyAtIndex(12, PP), AP.multiplyAtIndex(13, JP), AP.multiplyAtIndex(14, RP), sP._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), AP)
          for (const sP of this.children) sP.scale(PP, JP, RP, AP)
      }
      setScale(PP) {
        this._decompose(), this._localScaling.Wk(PP), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(PP) {
        this._decompose(), PP.Wk(this._localScaling)
      }
      setYawPitchRoll(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === AP) {
          const SP = FP._TmpQuat;
          return sP.g.RotationYawPitchRollToRef(PP, JP, RP, SP), void this.setRotationQuaternion(SP, AP, fP)
        }
        const SP = FP._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(SP, fP)) return;
        const GP = FP._TmpMats[1];
        sP.d.RotationYawPitchRollToRef(PP, JP, RP, GP), SP.multiplyToRef(GP, GP), this._rotateWithMatrix(GP, AP, fP)
      }
      rotate(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        const fP = FP._TmpMats[0];
        fP.setTranslationFromFloats(0, 0, 0), sP.d.RotationAxisToRef(PP, JP, fP), this._rotateWithMatrix(fP, RP, AP)
      }
      setAxisAngle(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === RP) {
          const fP = FP._TmpQuat;
          return sP.g.RotationAxisToRef(PP, JP, fP), void this.setRotationQuaternion(fP, RP, AP)
        }
        const fP = FP._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fP, AP)) return;
        const SP = FP._TmpMats[1];
        sP.d.RotationAxisToRef(PP, JP, SP), fP.multiplyToRef(SP, SP), this._rotateWithMatrix(SP, RP, AP)
      }
      setRotation(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(PP.y, PP.x, PP.z, JP, RP)
      }
      setRotationQuaternion(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JP) return this._decompose(), this._localRotation.Wk(PP), void this._markAsDirtyAndCompose();
        const AP = FP._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(AP, RP)) return;
        const fP = FP._TmpMats[1];
        sP.d.FromQuaternionToRef(PP, fP), AP.multiplyToRef(fP, fP), this._rotateWithMatrix(fP, JP, RP)
      }
      setRotationMatrix(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === JP) {
          const AP = FP._TmpQuat;
          return sP.g.FromRotationMatrixToRef(PP, AP), void this.setRotationQuaternion(AP, JP, RP)
        }
        const AP = FP._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(AP, RP)) return;
        const fP = FP._TmpMats[1];
        fP.Wk(PP), AP.multiplyToRef(PP, fP), this._rotateWithMatrix(fP, JP, RP)
      }
      _rotateWithMatrix(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = this.getLocalMatrix(),
          fP = AP.m[12],
          sP = AP.m[13],
          SP = AP.m[14],
          GP = this.getParent(),
          lP = FP._TmpMats[3],
          wP = FP._TmpMats[4];
        GP && 1 == JP ? (RP ? (lP.Wk(RP.getWorldMatrix()), GP.getAbsoluteMatrix().multiplyToRef(lP, lP)) : lP.Wk(GP.getAbsoluteMatrix()), wP.Wk(lP), wP.invert(), AP.multiplyToRef(lP, AP), AP.multiplyToRef(PP, AP), AP.multiplyToRef(wP, AP)) : 1 == JP && RP ? (lP.Wk(RP.getWorldMatrix()), wP.Wk(lP), wP.invert(), AP.multiplyToRef(lP, AP), AP.multiplyToRef(PP, AP), AP.multiplyToRef(wP, AP)) : AP.multiplyToRef(PP, AP), AP.setTranslationFromFloats(fP, sP, SP), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(PP, JP) {
        const RP = FP._TmpMats[2];
        return PP.Wk(this.getAbsoluteMatrix()), JP ? (PP.multiplyToRef(JP.getWorldMatrix(), PP), sP.d.ScalingToRef(JP.rg.x, JP.rg.y, JP.rg.z, RP)) : sP.d.IdentityToRef(RP), PP.invert(), !isNaN(PP.m[0]) && (RP.multiplyAtIndex(0, this._scalingDeterminant), PP.multiplyToRef(RP, PP), !0)
      }
      YH() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.s.Zero();
        return this.getPositionToRef(PP, JP, RP), RP
      }
      getPositionToRef() {
        let PP = arguments.length > 1 ? arguments[1] : void 0,
          JP = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const PP = this.getLocalMatrix();
          JP.x = PP.m[12], JP.y = PP.m[13], JP.z = PP.m[14]
        } else {
          const RP = FP._TmpMats[0].Wk(this.getAbsoluteMatrix());
          PP && RP.multiplyToRef(PP.getWorldMatrix(), RP), JP.x = RP.m[12], JP.y = RP.m[13], JP.z = RP.m[14]
        }
      }
      getAbsolutePosition() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const JP = sP.s.Zero();
        return this.getPositionToRef(1, PP, JP), JP
      }
      getAbsolutePositionToRef(PP, JP) {
        this.getPositionToRef(1, PP, JP)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.Wk(this._localMatrix);
          const PP = this._skeleton.getPoseMatrix();
          PP && this._absoluteMatrix.multiplyToRef(PP, this._absoluteMatrix)
        }
        const PP = this.children,
          JP = PP.length;
        for (let RP = 0; RP < JP; RP++) PP[RP].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      pJP(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.s.Zero();
        return this.getDirectionToRef(PP, JP, RP), RP
      }
      getDirectionToRef(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = FP._TmpMats[0].Wk(this.getAbsoluteMatrix());
        JP && AP.multiplyToRef(JP.getWorldMatrix(), AP), sP.s.TransformNormalToRef(PP, AP, RP), RP.normalize()
      }
      getRotation() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.s.Zero();
        return this.getRotationToRef(PP, JP, RP), RP
      }
      getRotationToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = FP._TmpQuat;
        this.getRotationQuaternionToRef(PP, JP, AP), AP.toEulerAnglesToRef(RP)
      }
      getRotationQuaternion() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.g.Identity();
        return this.getRotationQuaternionToRef(PP, JP, RP), RP
      }
      getRotationQuaternionToRef() {
        let PP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          JP = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), JP.Wk(this._localRotation);
        else {
          const RP = FP._TmpMats[0],
            AP = this.getAbsoluteMatrix();
          PP ? AP.multiplyToRef(PP.getWorldMatrix(), RP) : RP.Wk(AP), RP.multiplyAtIndex(0, this._scalingDeterminant), RP.multiplyAtIndex(1, this._scalingDeterminant), RP.multiplyAtIndex(2, this._scalingDeterminant), RP.decompose(void 0, JP, void 0)
        }
      }
      getRotationMatrix() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 ? arguments[1] : void 0;
        const RP = sP.d.Identity();
        return this.getRotationMatrixToRef(PP, JP, RP), RP
      }
      getRotationMatrixToRef() {
        let PP = arguments.length > 1 ? arguments[1] : void 0,
          JP = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(JP);
        else {
          const RP = FP._TmpMats[0],
            AP = this.getAbsoluteMatrix();
          PP ? AP.multiplyToRef(PP.getWorldMatrix(), RP) : RP.Wk(AP), RP.multiplyAtIndex(0, this._scalingDeterminant), RP.multiplyAtIndex(1, this._scalingDeterminant), RP.multiplyAtIndex(2, this._scalingDeterminant), RP.getRotationMatrixToRef(JP)
        }
      }
      getAbsolutePositionFromLocal(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.s.Zero();
        return this.getAbsolutePositionFromLocalToRef(PP, JP, RP), RP
      }
      getAbsolutePositionFromLocalToRef(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = FP._TmpMats[0].Wk(this.getAbsoluteMatrix());
        JP && AP.multiplyToRef(JP.getWorldMatrix(), AP), sP.s.TransformCoordinatesToRef(PP, AP, RP)
      }
      getLocalPositionFromAbsolute(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = sP.s.Zero();
        return this.getLocalPositionFromAbsoluteToRef(PP, JP, RP), RP
      }
      getLocalPositionFromAbsoluteToRef(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const AP = FP._TmpMats[0].Wk(this.getAbsoluteMatrix());
        JP && AP.multiplyToRef(JP.getWorldMatrix(), AP), AP.invert(), sP.s.TransformCoordinatesToRef(PP, AP, RP)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const PP = this._skeleton.bones.indexOf(this);
        if (-1 !== PP && this._skeleton.bones.splice(PP, 1), this._parentNode && this._parentNode.children) {
          const PP = this._parentNode.children,
            JP = PP.indexOf(this); - 1 !== JP && PP.splice(JP, 1)
        }
        super.dispose()
      }
    }
    FP._TmpVecs = (0, oP.b)(2, sP.s.Zero), FP._TmpQuat = sP.g.Identity(), FP._TmpMats = (0, oP.b)(5, sP.d.Identity), (XP = FP.prototype).copyAnimationRange ?? (XP.copyAnimationRange = (0, cP.j)("Bone", "copyAnimationRange"));
    var kP = RP(44646);
    let qP = !1;
    var eP = RP(44521),
      dP = RP(44869),
      KP = RP(44884),
      BP = RP(44875),
      QP = RP(44669);

    function CP(PP, JP) {
      const RP = (0, vP.RandomRange)(0, 1);
      IP.g.LerpToRef(JP.color1, JP.color2, RP, PP.color)
    }

    function MP(PP, JP) {
      JP.colorDead.subtractToRef(PP.color, JP._colorDiff), JP._colorDiff.scaleToRef(1 / PP.lifeTime, PP.colorStep)
    }

    function UP(PP, JP) {
      PP._properties.currentColorGradient = JP._colorGradients[0], PP._properties.currentColorGradient.getColorToRef(PP.color), PP._properties.currentColor1.Wk(PP.color), JP._colorGradients.length > 1 ? JP._colorGradients[1].getColorToRef(PP._properties.currentColor2) : PP._properties.currentColor2.Wk(PP.color)
    }

    function tP(PP, JP) {
      const RP = JP._colorGradients;
      AP.k.GetCurrentGradient(JP._ratio, RP, ((JP, RP, AP) => {
        JP !== PP._properties.currentColorGradient && (PP._properties.currentColor1.Wk(PP._properties.currentColor2), RP.getColorToRef(PP._properties.currentColor2), PP._properties.currentColorGradient = JP), IP.g.LerpToRef(PP._properties.currentColor1, PP._properties.currentColor2, AP, PP.color), PP.color.a < 0 && (PP.color.a = 0)
      }))
    }

    function bP(PP, JP) {
      PP.colorStep.scaleToRef(JP._scaledUpdateSpeed, JP._scaledColorStep), PP.color.addInPlace(JP._scaledColorStep), PP.color.a < 0 && (PP.color.a = 0)
    }

    function VP(PP, JP) {
      AP.k.GetCurrentGradient(JP._ratio, JP._angularSpeedGradients, ((JP, RP, AP) => {
        JP !== PP._properties.currentAngularSpeedGradient && (PP._properties.currentAngularSpeed1 = PP._properties.currentAngularSpeed2, PP._properties.currentAngularSpeed2 = RP.getFactor(), PP._properties.currentAngularSpeedGradient = JP), PP.angularSpeed = (0, vP.Lerp)(PP._properties.currentAngularSpeed1, PP._properties.currentAngularSpeed2, AP)
      }))
    }

    function EP(PP, JP) {
      PP.angle += PP.angularSpeed * JP._scaledUpdateSpeed
    }

    function uP(PP, JP) {
      JP.particleEmitterType.startDirectionFunction(JP._emitterWorldMatrix, PP.direction, PP, JP.isLocal, JP._emitterInverseWorldMatrix)
    }

    function PJ(PP, JP) {
      JP.startDirectionFunction(JP._emitterWorldMatrix, PP.direction, PP, JP.isLocal)
    }

    function JJ(PP, JP) {
      PP._properties.currentVelocityGradient = JP._velocityGradients[0], PP._properties.currentVelocity1 = PP._properties.currentVelocityGradient.getFactor(), JP._velocityGradients.length > 1 ? PP._properties.currentVelocity2 = JP._velocityGradients[1].getFactor() : PP._properties.currentVelocity2 = PP._properties.currentVelocity1
    }

    function RJ(PP, JP) {
      PP._properties.currentLimitVelocityGradient = JP._limitVelocityGradients[0], PP._properties.currentLimitVelocity1 = PP._properties.currentLimitVelocityGradient.getFactor(), JP._limitVelocityGradients.length > 1 ? PP._properties.currentLimitVelocity2 = JP._limitVelocityGradients[1].getFactor() : PP._properties.currentLimitVelocity2 = PP._properties.currentLimitVelocity1
    }

    function AJ(PP, JP) {
      AP.k.GetCurrentGradient(JP._ratio, JP._velocityGradients, ((JP, RP, AP) => {
        JP !== PP._properties.currentVelocityGradient && (PP._properties.currentVelocity1 = PP._properties.currentVelocity2, PP._properties.currentVelocity2 = RP.getFactor(), PP._properties.currentVelocityGradient = JP), PP._properties.directionScale *= (0, vP.Lerp)(PP._properties.currentVelocity1, PP._properties.currentVelocity2, AP)
      }))
    }

    function fJ(PP, JP) {
      AP.k.GetCurrentGradient(JP._ratio, JP._limitVelocityGradients, ((RP, AP, fP) => {
        RP !== PP._properties.currentLimitVelocityGradient && (PP._properties.currentLimitVelocity1 = PP._properties.currentLimitVelocity2, PP._properties.currentLimitVelocity2 = AP.getFactor(), PP._properties.currentLimitVelocityGradient = RP);
        const sP = (0, vP.Lerp)(PP._properties.currentLimitVelocity1, PP._properties.currentLimitVelocity2, fP);
        PP.direction.length() > sP && PP.direction.scaleInPlace(JP.limitVelocityDamping)
      }))
    }

    function sJ(PP) {
      PP.direction.scaleToRef(PP._properties.directionScale, PP._properties.scaledDirection)
    }

    function SJ(PP, JP) {
      JP.particleEmitterType.startPositionFunction(JP._emitterWorldMatrix, PP.position, PP, JP.isLocal)
    }

    function GJ(PP, JP) {
      JP.startPositionFunction(JP._emitterWorldMatrix, PP.position, PP, JP.isLocal)
    }

    function lJ(PP, JP) {
      PP._properties.localPosition ? PP._properties.localPosition.Wk(PP.position) : PP._properties.localPosition = PP.position.clone(), sP.s.TransformCoordinatesToRef(PP._properties.localPosition, JP._emitterWorldMatrix, PP.position)
    }

    function wJ(PP, JP) {
      JP.isLocal && PP._properties.localPosition ? (PP._properties.localPosition.addInPlace(PP._properties.scaledDirection), sP.s.TransformCoordinatesToRef(PP._properties.localPosition, JP._emitterWorldMatrix, PP.position)) : PP.position.addInPlace(PP._properties.scaledDirection)
    }

    function IJ(PP, JP) {
      PP._properties.currentDragGradient = JP._dragGradients[0], PP._properties.currentDrag1 = PP._properties.currentDragGradient.getFactor(), JP._dragGradients.length > 1 ? PP._properties.currentDrag2 = JP._dragGradients[1].getFactor() : PP._properties.currentDrag2 = PP._properties.currentDrag1
    }

    function gJ(PP, JP) {
      AP.k.GetCurrentGradient(JP._ratio, JP._dragGradients, ((JP, RP, AP) => {
        JP !== PP._properties.currentDragGradient && (PP._properties.currentDrag1 = PP._properties.currentDrag2, PP._properties.currentDrag2 = RP.getFactor(), PP._properties.currentDragGradient = JP);
        const fP = (0, vP.Lerp)(PP._properties.currentDrag1, PP._properties.currentDrag2, AP);
        PP._properties.scaledDirection.scaleInPlace(1 - fP)
      }))
    }

    function jJ(PP, JP) {
      PP._properties.randomNoiseCoordinates1 && PP._properties.randomNoiseCoordinates2 ? (PP._properties.randomNoiseCoordinates1.nAP(Math.random(), Math.random(), Math.random()), PP._properties.randomNoiseCoordinates2.nAP(Math.random(), Math.random(), Math.random())) : (PP._properties.randomNoiseCoordinates1 = new sP.s(Math.random(), Math.random(), Math.random()), PP._properties.randomNoiseCoordinates2 = new sP.s(Math.random(), Math.random(), Math.random()))
    }

    function vJ(PP, JP) {
      const RP = JP._noiseTextureData,
        AP = JP._noiseTextureSize;
      if (RP && AP && PP._properties.randomNoiseCoordinates1 && PP._properties.randomNoiseCoordinates2) {
        const fP = JP._fetchR(PP._properties.randomNoiseCoordinates1.x, PP._properties.randomNoiseCoordinates1.y, AP.width, AP.height, RP),
          SP = JP._fetchR(PP._properties.randomNoiseCoordinates1.z, PP._properties.randomNoiseCoordinates2.x, AP.width, AP.height, RP),
          GP = JP._fetchR(PP._properties.randomNoiseCoordinates2.y, PP._properties.randomNoiseCoordinates2.z, AP.width, AP.height, RP),
          lP = sP.m.Cy[0],
          wP = sP.m.Cy[1];
        lP.nAP((2 * fP - 1) * JP.noiseStrength.x, (2 * SP - 1) * JP.noiseStrength.y, (2 * GP - 1) * JP.noiseStrength.z), lP.scaleToRef(JP._tempScaledUpdateSpeed, wP), PP.direction.addInPlace(wP)
      }
    }

    function yJ(PP, JP) {
      JP.gravity.scaleToRef(JP._tempScaledUpdateSpeed, JP._scaledGravity), PP.direction.addInPlace(JP._scaledGravity)
    }

    function zJ(PP, JP) {
      PP.size = (0, vP.RandomRange)(JP.minSize, JP.maxSize), PP.scale.nAP((0, vP.RandomRange)(JP.minScaleX, JP.maxScaleX), (0, vP.RandomRange)(JP.minScaleY, JP.maxScaleY))
    }

    function pJ(PP, JP) {
      PP._properties.currentSizeGradient = JP._sizeGradients[0], PP._properties.currentSize1 = PP._properties.currentSizeGradient.getFactor(), PP.size = PP._properties.currentSize1, JP._sizeGradients.length > 1 ? PP._properties.currentSize2 = JP._sizeGradients[1].getFactor() : PP._properties.currentSize2 = PP._properties.currentSize1, PP.scale.nAP((0, vP.RandomRange)(JP.minScaleX, JP.maxScaleX), (0, vP.RandomRange)(JP.minScaleY, JP.maxScaleY))
    }

    function xJ(PP, JP) {
      const RP = JP._actualFrame / JP.targetStopDuration;
      AP.k.GetCurrentGradient(RP, JP._startSizeGradients, ((RP, AP, fP) => {
        RP !== JP._currentStartSizeGradient && (JP._currentStartSize1 = JP._currentStartSize2, JP._currentStartSize2 = AP.getFactor(), JP._currentStartSizeGradient = RP);
        const sP = (0, vP.Lerp)(JP._currentStartSize1, JP._currentStartSize2, fP);
        PP.scale.scaleInPlace(sP)
      }))
    }

    function LJ(PP, JP) {
      AP.k.GetCurrentGradient(JP._ratio, JP._sizeGradients, ((JP, RP, AP) => {
        JP !== PP._properties.currentSizeGradient && (PP._properties.currentSize1 = PP._properties.currentSize2, PP._properties.currentSize2 = RP.getFactor(), PP._properties.currentSizeGradient = JP), PP.size = (0, vP.Lerp)(PP._properties.currentSize1, PP._properties.currentSize2, AP)
      }))
    }

    function HJ(PP, JP) {
      PP.remapData = new sP.v(0, 1, 0, 1)
    }

    function ZJ(PP, JP) {
      JP._colorRemapGradients && JP._colorRemapGradients.length > 0 && AP.k.GetCurrentGradient(JP._ratio, JP._colorRemapGradients, ((JP, RP, AP) => {
        const fP = (0, vP.Lerp)(JP.factor1, RP.factor1, AP),
          sP = (0, vP.Lerp)(JP.factor2, RP.factor2, AP);
        PP.remapData.x = fP, PP.remapData.y = sP - fP
      })), JP._alphaRemapGradients && JP._alphaRemapGradients.length > 0 && AP.k.GetCurrentGradient(JP._ratio, JP._alphaRemapGradients, ((JP, RP, AP) => {
        const fP = (0, vP.Lerp)(JP.factor1, RP.factor1, AP),
          sP = (0, vP.Lerp)(JP.factor2, RP.factor2, AP);
        PP.remapData.z = fP, PP.remapData.w = sP - fP
      }))
    }

    function nJ(PP, JP) {
      const RP = (0, vP.Clamp)(JP._actualFrame / JP.targetStopDuration);
      AP.k.GetCurrentGradient(RP, JP._lifeTimeGradients, ((JP, AP) => {
        const fP = JP,
          sP = AP,
          SP = fP.getFactor(),
          GP = sP.getFactor(),
          lP = (RP - fP.gradient) / (sP.gradient - fP.gradient);
        PP.lifeTime = (0, vP.Lerp)(SP, GP, lP)
      })), JP._emitPower = (0, vP.RandomRange)(JP.minEmitPower, JP.maxEmitPower)
    }

    function DJ(PP, JP) {
      PP.lifeTime = (0, vP.RandomRange)(JP.minLifeTime, JP.maxLifeTime), JP._emitPower = (0, vP.RandomRange)(JP.minEmitPower, JP.maxEmitPower)
    }

    function TJ(PP, JP) {
      0 === JP._emitPower ? (PP._properties.initialDirection ? PP._properties.initialDirection.Wk(PP.direction) : PP._properties.initialDirection = PP.direction.clone(), PP.direction.set(0, 0, 0)) : (PP._properties.initialDirection = null, PP.direction.scaleInPlace(JP._emitPower)), PP.direction.addInPlace(JP._inheritedVelocityOffset)
    }

    function hJ(PP, JP) {
      PP.angularSpeed = (0, vP.RandomRange)(JP.minAngularSpeed, JP.maxAngularSpeed), PP.angle = (0, vP.RandomRange)(JP.minInitialRotation, JP.maxInitialRotation)
    }

    function aJ(PP, JP) {
      PP._properties.currentAngularSpeedGradient = JP._angularSpeedGradients[0], PP.angularSpeed = PP._properties.currentAngularSpeedGradient.getFactor(), PP._properties.currentAngularSpeed1 = PP.angularSpeed, JP._angularSpeedGradients.length > 1 ? PP._properties.currentAngularSpeed2 = JP._angularSpeedGradients[1].getFactor() : PP._properties.currentAngularSpeed2 = PP._properties.currentAngularSpeed1, PP.angle = (0, vP.RandomRange)(JP.minInitialRotation, JP.maxInitialRotation)
    }

    function YJ(PP, JP) {
      PP._properties.initialStartSpriteCellId = JP.startSpriteCellID, PP._properties.initialEndSpriteCellId = JP.endSpriteCellID, PP._properties.initialSpriteCellLoop = JP.spriteCellLoop
    }

    function iJ(PP, JP) {
      PP.previousItem = JP.previousItem, PP.nextItem = JP, JP.previousItem && (JP.previousItem.nextItem = PP), JP.previousItem = PP
    }

    function WJ(PP, JP) {
      PP.previousItem = JP, PP.nextItem = JP.nextItem, JP.nextItem && (JP.nextItem.previousItem = PP), JP.nextItem = PP
    }

    function mJ(PP) {
      PP.previousItem && (PP.previousItem.nextItem = PP.nextItem), PP.nextItem && (PP.nextItem.previousItem = PP.previousItem)
    }
    var OJ = RP(44926);
    class rJ extends DP {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(PP) {
        this._startDirectionFunction !== PP && (this._startDirectionFunction = PP, this._directionCreation.process = PP ? PJ : uP)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(PP) {
        this._startPositionFunction !== PP && (this._startPositionFunction = PP, this._positionCreation.process = PP ? GJ : SJ)
      }
      set onDispose(PP) {
        this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
      }
      get qm() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(PP) {
        this._useRampGradients !== PP && (this._useRampGradients = PP, this._resetEffect(), PP ? (this._rampCreation = {
          process: HJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: ZJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._remapGradientProcessing, this._gravityProcessing))) : (mJ(this._rampCreation), mJ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(PP) {
        this._isLocal !== PP && (this._isLocal = PP, PP ? (this._isLocalCreation = {
          process: lJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._isLocalCreation, this._positionCreation)) : mJ(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(PP) {
        this._animationSheetEnabled !== PP && (this._animationSheetEnabled = PP, PP ? (this._sheetCreation = {
          process: YJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._sheetCreation, this._colorDeadCreation)) : mJ(this._sheetCreation), this._reset())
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[PP]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[PP] ?? this._customWrappers[0]
      }
      setCustomEffect(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[JP] = new dP.d(this._engine), this._customWrappers[JP].effect = PP, this._customWrappers[JP].drawContext && (this._customWrappers[JP].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new fP.b), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(PP) {
        if (this.noiseTexture !== PP) {
          if (this._noiseTexture = PP, !PP) return mJ(this._noiseCreation), void mJ(this._noiseProcessing);
          this._noiseCreation = {
            process: jJ,
            previousItem: null,
            nextItem: null
          }, WJ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: vJ,
            previousItem: null,
            nextItem: null
          }, WJ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          wP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        qP || (qP = !0, rP(kP.f, FP)), (0, eP.b)(), super(PP), this._emitterInverseWorldMatrix = sP.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new sP.s, this.PU = new fP.b, this.onStoppedObservable = new fP.b, this.onStartedObservable = new fP.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new IP.g(0, 0, 0, 0), this._colorDiff = new IP.g(0, 0, 0, 0), this._scaledGravity = sP.s.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = PP => {}, this.recycleParticle = PP => {
          const JP = this._particles.pop();
          JP !== PP && JP.copyTo(PP), JP.metadata = null, this._stockParticles.push(JP)
        }, this._createParticle = () => {
          let PP;
          return 0 !== this._stockParticles.length ? (PP = this._stockParticles.pop(), PP._reset()) : PP = new hP(this), this._prepareParticle(PP), PP
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = JP, this._epsilon = GP, RP && "Scene" !== RP.getClassName() ? (this._engine = RP, this.defaultProjectionMatrix = sP.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = RP || lP.b.LastCreatedScene, this._engine = this._scene.Ky(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.jW.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: DJ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: SJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: uP,
          previousItem: null,
          nextItem: null
        }, WJ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: TJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: zJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: hJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: CP,
          previousItem: null,
          nextItem: null
        }, WJ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: MP,
          previousItem: null,
          nextItem: null
        }, WJ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, wP || (this._colorProcessing = {
          process: bP,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: EP,
          previousItem: null,
          nextItem: null
        }, WJ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: sJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: wJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: yJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = SP, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new dP.d(this._engine)
        }, this._customWrappers[0].effect = AP, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new gP.b, this.updateFunction = PP => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((PP => {
            this._noiseTextureData = PP
          })));
          const JP = PP === this._particles;
          for (let RP = 0; RP < PP.length; RP++) {
            const AP = PP[RP];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const fP = AP.age;
            if (AP.age += this._tempScaledUpdateSpeed, AP.age > AP.lifeTime) {
              const PP = AP.age - fP,
                JP = AP.lifeTime - fP;
              this._tempScaledUpdateSpeed = JP * this._tempScaledUpdateSpeed / PP, AP.age = AP.lifeTime
            }
            this._ratio = AP.age / AP.lifeTime, AP._properties.directionScale = this._tempScaledUpdateSpeed;
            let sP = this._updateQueueStart;
            for (; sP;) sP.process(AP, this), sP = sP.nextItem;
            if (this._isAnimationSheetEnabled && !wP && AP.updateCellIndex(), AP._inheritParticleInfoToSubEmitters(), AP.age >= AP.lifeTime) {
              if (this._emitFromParticle(AP), AP._properties.attachedSubEmitters) {
                for (const PP of AP._properties.attachedSubEmitters) PP.particleSystem.disposeOnStop = !0, PP.particleSystem.stop();
                AP._properties.attachedSubEmitters = null
              }
              this.recycleParticle(AP), JP && RP--
            } else;
          }
        }
      }
      serialize(PP) {
        throw new Error("Method not implemented.")
      }
      clone(PP, JP) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = nJ : this._lifeTimeCreation.process = DJ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: xJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (mJ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(PP) {
        this.targetStopDuration !== PP && (this._targetStopDuration = PP, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(PP, JP, RP) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, PP, JP, RP), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(PP) {
        return this._removeFactorGradient(this._lifeTimeGradients, PP), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(PP, JP, RP) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = pJ, this._sizeGradientProcessing = {
          process: LJ,
          previousItem: null,
          nextItem: null
        }, iJ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, PP, JP, RP), this
      }
      removeSizeGradient(PP) {
        return this._removeFactorGradient(this._sizeGradients, PP), 0 === this._sizeGradients?.length && (mJ(this._sizeGradientProcessing), this._sizeCreation.process = zJ), this
      }
      addColorRemapGradient(PP, JP, RP) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, PP, JP, RP), this
      }
      removeColorRemapGradient(PP) {
        return this._removeFactorGradient(this._colorRemapGradients, PP), this
      }
      addAlphaRemapGradient(PP, JP, RP) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, PP, JP, RP), this
      }
      removeAlphaRemapGradient(PP) {
        return this._removeFactorGradient(this._alphaRemapGradients, PP), this
      }
      addAngularSpeedGradient(PP, JP, RP) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = aJ, this._angularSpeedGradientProcessing = {
          process: VP,
          previousItem: null,
          nextItem: null
        }, iJ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, PP, JP, RP), this
      }
      removeAngularSpeedGradient(PP) {
        return this._removeFactorGradient(this._angularSpeedGradients, PP), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = hJ, mJ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(PP, JP, RP) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: JJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: AJ,
          previousItem: null,
          nextItem: null
        }, iJ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, PP, JP, RP), this
      }
      removeVelocityGradient(PP) {
        return this._removeFactorGradient(this._velocityGradients, PP), 0 === this._velocityGradients?.length && (mJ(this._velocityCreation), mJ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(PP, JP, RP) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: RJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: fJ,
          previousItem: null,
          nextItem: null
        }, WJ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, PP, JP, RP), this
      }
      removeLimitVelocityGradient(PP) {
        return this._removeFactorGradient(this._limitVelocityGradients, PP), 0 === this._limitVelocityGradients?.length && (mJ(this._limitVelocityCreation), mJ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(PP, JP, RP) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: IJ,
          previousItem: null,
          nextItem: null
        }, iJ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: gJ,
          previousItem: null,
          nextItem: null
        }, iJ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, PP, JP, RP), this
      }
      removeDragGradient(PP) {
        return this._removeFactorGradient(this._dragGradients, PP), 0 === this._dragGradients?.length && (mJ(this._dragCreation), mJ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(PP, JP, RP) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, PP, JP, RP), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(PP) {
        return this._removeFactorGradient(this._startSizeGradients, PP), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const PP = new Uint8Array(4 * this._rawTextureWidth),
          JP = IP.i.Color3[0];
        for (let RP = 0; RP < this._rawTextureWidth; RP++) {
          const fP = RP / this._rawTextureWidth;
          AP.k.GetCurrentGradient(fP, this._rampGradients, ((AP, fP, sP) => {
            IP.c.LerpToRef(AP.color, fP.color, sP, JP), PP[4 * RP] = 255 * JP.r, PP[4 * RP + 1] = 255 * JP.g, PP[4 * RP + 2] = 255 * JP.b, PP[4 * RP + 3] = 255
          }))
        }
        this._rampGradientsTexture = GP.b.CreateRGBATexture(PP, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((PP, JP) => PP.gradient < JP.gradient ? -1 : PP.gradient > JP.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(PP, JP) {
        this._rampGradients || (this._rampGradients = []);
        const RP = new AP.i(PP, JP);
        return this._rampGradients.push(RP), this._syncRampGradientTexture(), this
      }
      removeRampGradient(PP) {
        return this._removeGradientAndTexture(PP, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(PP, JP, RP) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = UP, this._colorProcessing.process = tP);
        const fP = new AP.e(PP, JP, RP);
        return this._colorGradients.push(fP), this._colorGradients.sort(((PP, JP) => PP.gradient < JP.gradient ? -1 : PP.gradient > JP.gradient ? 1 : 0)), this
      }
      removeColorGradient(PP) {
        if (!this._colorGradients) return this;
        let JP = 0;
        for (const RP of this._colorGradients) {
          if (RP.gradient === PP) {
            this._colorGradients.splice(JP, 1);
            break
          }
          JP++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = CP, this._colorProcessing.process = bP), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const PP of this._drawWrappers)
            if (PP)
              for (const JP of PP) JP?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(PP, JP, RP, AP, fP) {
        return fP[4 * (((PP = .5 * Math.abs(PP) + .5) * RP % RP | 0) + ((JP = .5 * Math.abs(JP) + .5) * AP % AP | 0) * RP)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const PP = this._engine,
          JP = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * JP), this._vertexBuffer = new SP.c(PP, this._vertexData, !0, JP);
        let RP = 0;
        const AP = this._vertexBuffer.createVertexBuffer(SP.k.PositionKind, RP, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[SP.k.PositionKind] = AP, RP += 3;
        const fP = this._vertexBuffer.createVertexBuffer(SP.k.ColorKind, RP, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[SP.k.ColorKind] = fP, RP += 4;
        const sP = this._vertexBuffer.createVertexBuffer("angle", RP, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = sP, RP += 1;
        const GP = this._vertexBuffer.createVertexBuffer("size", RP, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = GP, RP += 2, this._isAnimationSheetEnabled) {
          const PP = this._vertexBuffer.createVertexBuffer("cellIndex", RP, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = PP, RP += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const PP = this._vertexBuffer.createVertexBuffer("direction", RP, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = PP, RP += 3
        }
        if (this._useRampGradients) {
          const PP = this._vertexBuffer.createVertexBuffer("remapData", RP, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = PP, RP += 4
        }
        let lP;
        if (this._useInstancing) {
          const JP = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new SP.c(PP, JP, !1, 2), lP = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else lP = this._vertexBuffer.createVertexBuffer("offset", RP, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = lP, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const PP = [],
          JP = [];
        let RP = 0;
        for (let AP = 0; AP < this._capacity; AP++) PP.push(RP), PP.push(RP + 1), PP.push(RP + 2), PP.push(RP), PP.push(RP + 2), PP.push(RP + 3), JP.push(RP, RP + 1, RP + 1, RP + 2, RP + 2, RP + 3, RP + 3, RP, RP, RP + 3), RP += 4;
        this._indexBuffer = this._engine.createIndexBuffer(PP), this._linesIndexBuffer = this._engine.createIndexBuffer(JP)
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
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (PP) return this.startDelay = PP, void setTimeout((() => {
          this.start(0)
        }), PP);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const PP = this.noiseTexture;
          if (PP && PP.onGeneratedObservable) PP.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let JP = 0; JP < this.preWarmCycles; JP++) this.animate(!0), PP.render()
            }))
          }));
          else
            for (let JP = 0; JP < this.preWarmCycles; JP++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(PP))
      }
      _postStop(PP) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(PP, JP, RP, AP) {
        let fP = PP * this._vertexBufferSize;
        const SP = sP.m.Cy[0].Wk(this._scene?.floatingOriginOffset || sP.s.ZeroReadOnly);
        if (this._vertexData[fP++] = JP.position.x + this.worldOffset.x - SP.x, this._vertexData[fP++] = JP.position.y + this.worldOffset.y - SP.y, this._vertexData[fP++] = JP.position.z + this.worldOffset.z - SP.z, this._vertexData[fP++] = JP.color.r, this._vertexData[fP++] = JP.color.g, this._vertexData[fP++] = JP.color.b, this._vertexData[fP++] = JP.color.a, this._vertexData[fP++] = JP.angle, this._vertexData[fP++] = JP.scale.x * JP.size, this._vertexData[fP++] = JP.scale.y * JP.size, this._isAnimationSheetEnabled && (this._vertexData[fP++] = JP.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[fP++] = JP.direction.x, this._vertexData[fP++] = JP.direction.y, this._vertexData[fP++] = JP.direction.z);
        else if (JP._properties.initialDirection) {
          let PP = JP._properties.initialDirection;
          this.isLocal && (sP.s.TransformNormalToRef(PP, this._emitterWorldMatrix, sP.m.Cy[0]), PP = sP.m.Cy[0]), 0 === PP.x && 0 === PP.z && (PP.x = .001), this._vertexData[fP++] = PP.x, this._vertexData[fP++] = PP.y, this._vertexData[fP++] = PP.z
        } else {
          let PP = JP.direction;
          this.isLocal && (sP.s.TransformNormalToRef(PP, this._emitterWorldMatrix, sP.m.Cy[0]), PP = sP.m.Cy[0]), 0 === PP.x && 0 === PP.z && (PP.x = .001), this._vertexData[fP++] = PP.x, this._vertexData[fP++] = PP.y, this._vertexData[fP++] = PP.z
        }
        this._useRampGradients && JP.remapData && (this._vertexData[fP++] = JP.remapData.x, this._vertexData[fP++] = JP.remapData.y, this._vertexData[fP++] = JP.remapData.z, this._vertexData[fP++] = JP.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === RP ? RP = this._epsilon : 1 === RP && (RP = 1 - this._epsilon), 0 === AP ? AP = this._epsilon : 1 === AP && (AP = 1 - this._epsilon)), this._vertexData[fP++] = RP, this._vertexData[fP] = AP)
      }
      _prepareParticle(PP) {}
      _createNewOnes(PP) {
        let JP;
        for (let RP = 0; RP < PP && this._particles.length !== this._capacity; RP++) {
          JP = this._createParticle(), this._particles.push(JP);
          let PP = this._createQueueStart;
          for (; PP;) PP.process(JP, this), PP = PP.nextItem;
          JP._inheritParticleInfoToSubEmitters()
        }
      }
      _update(PP) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const PP = this.emitter;
          this._emitterWorldMatrix = PP.getWorldMatrix()
        } else {
          const PP = this.emitter;
          this._emitterWorldMatrix = sP.d.Translation(PP.x, PP.y, PP.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(PP)
      }
      static _GetAttributeNamesOrOptions() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = [SP.k.PositionKind, SP.k.ColorKind, "angle", "offset", "size"];
        return PP && AP.push("cellIndex"), JP || AP.push("direction"), RP && AP.push("remapData"), AP
      }
      static _GetEffectCreationOptions() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, KP.e)(AP), PP && AP.push("particlesInfos"), JP && AP.push("logarithmicDepthConstant"), RP && (AP.push("vFogInfos"), AP.push("vFogColor")), AP
      }
      fillDefines(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, KP.m)(this, this._scene, PP), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && PP.push("#define FOG")), this._isAnimationSheetEnabled && PP.push("#define ANIMATESHEET"), this.useLogarithmicDepth && PP.push("#define LOGARITHMICDEPTH"), JP === DP.BLENDMODE_MULTIPLY && PP.push("#define BLENDMULTIPLYMODE"), this.isLocal && PP.push("#define LOCAL"), this._useRampGradients && PP.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (PP.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            PP.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            PP.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && PP.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            PP.push("#define BILLBOARDMODE_ALL")
        }
        RP && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), PP.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(PP, JP, RP) {
        JP.push(...rJ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), PP.push(...rJ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), RP.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, QP.d)(PP, this._imageProcessingConfigurationDefines), (0, QP.c)(RP, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(PP) {
        var JP;
        const RP = this._getCustomDrawWrapper(PP);
        if (RP?.effect) return RP;
        const AP = [];
        this.fillDefines(AP, PP);
        const sP = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          SP = OJ.d._PrepareStringDefines(sP, AP),
          GP = SP ? OJ.d.GetConfiguration(sP) : void 0;
        let lP = this._drawWrappers[sP];
        lP || (lP = this._drawWrappers[sP] = [], 0 === sP || this._renderPassObserver || (this._renderPassObserver = ((JP = this._engine)._onReleaseRenderPassObservable ?? (JP._onReleaseRenderPassObservable = new fP.b)).add((PP => {
          const JP = this._drawWrappers[PP];
          if (JP) {
            for (const PP of JP) PP?.dispose();
            delete this._drawWrappers[PP]
          }
        }))));
        let wP = lP[PP];
        wP || (wP = new dP.d(this._engine), wP.drawContext && (wP.drawContext.useInstancing = this._useInstancing), lP[PP] = wP);
        const IP = AP.join("\n");
        if (wP.defines !== IP) {
          const PP = [],
            JP = [],
            RP = [];
          this.fillUniformsAttributesAndSamplerNames(JP, PP, RP), SP && (JP.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== GP?.defines.PREPASS_LOCAL_POSITION_INDEX && JP.push("inverseEmitterWM", "geometryWorldOffset")), wP.setEffect(this._engine.createEffect("particles", {
            attributes: PP,
            uniformsNames: JP,
            samplers: RP,
            defines: IP,
            shaderLanguage: this._shaderLanguage,
            multiTarget: SP,
            indexParameters: SP ? {
              buffersCount: GP?._mrtCount ?? 0
            } : void 0
          }, this._engine), IP)
        }
        return wP
      }
      _bindGeometryRendering(PP) {
        const JP = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          RP = OJ.d.GetConfiguration(JP);
        if (!RP?._defines) return;
        PP.setFloat("objectId", 0), PP.setInt("meshBlendTag", 0);
        const AP = this._scene?.activeCamera;
        if (PP.setFloat2("cameraInfo", AP?.minZ ?? 0, AP?.maxZ ?? 1), this.isLocal && void 0 !== RP.defines.PREPASS_LOCAL_POSITION_INDEX) {
          PP.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const JP = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || sP.s.ZeroReadOnly, sP.m.Cy[0]);
          PP.setVector3("geometryWorldOffset", JP)
        }
      }
      animate() {
        let PP, JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!JP && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (JP ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) PP = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const JP = this._calculateEmitRate();
            PP = JP * this._scaledUpdateSpeed | 0, this._newPartsExcess += JP * this._scaledUpdateSpeed - PP
          }
          if (this._newPartsExcess > 1 && (PP += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? PP = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(PP), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !JP) {
            let PP = 0;
            for (let JP = 0; JP < this._particles.length; JP++) {
              const RP = this._particles[JP];
              this._appendParticleVertices(PP, RP), PP += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const PP = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  JP = this._particles.length;
                JP < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, JP * PP, this._fixedCapacityHighWaterMark * PP), this._fixedCapacityHighWaterMark = JP, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const PP = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * PP), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let PP = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const JP = this._actualFrame / this.targetStopDuration;
          AP.k.GetCurrentGradient(JP, this._emitRateGradients, ((JP, RP, AP) => {
            JP !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = RP.getFactor(), this._currentEmitRateGradient = JP), PP = (0, vP.Lerp)(this._currentEmitRate1, this._currentEmitRate2, AP)
          }))
        }
        return PP
      }
      _appendParticleVertices(PP, JP) {
        this._appendParticleVertex(PP++, JP, 0, 0), this._useInstancing || (this._appendParticleVertex(PP++, JP, 1, 0), this._appendParticleVertex(PP++, JP, 1, 1), this._appendParticleVertex(PP, JP, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !rJ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([RP.e(708).then((() => RP(68290))), RP.e(702).then((() => RP(68294)))])) : await Promise.all([RP.e(691).then((() => RP(68301))), Promise.all([RP.e(684), RP.e(718)]).then((() => RP(68303)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== DP.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(DP.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(DP.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(PP) {
        const JP = this._getWrapper(PP),
          RP = JP.effect,
          AP = this._engine;
        AP.enableEffect(JP);
        const fP = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        RP.setTexture("diffuseSampler", this.particleTexture), RP.setMatrix("view", fP);
        const SP = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (RP.setMatrix("projection", SP), this._isAnimationSheetEnabled && this.particleTexture) {
          const PP = this.particleTexture.getBaseSize();
          RP.setFloat3("particlesInfos", this.spriteCellWidth / PP.width, this.spriteCellHeight / PP.height, this.spriteCellWidth / PP.width)
        }
        if (RP.setVector2("translationPivot", this.translationPivot), RP.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const PP = this._scene.activeCamera;
          RP.setVector3("eyePosition", PP.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), RP.setTexture("rampSampler", this._rampGradientsTexture));
        const GP = RP.defines;
        this._scene && ((0, KP.g)(RP, this, this._scene), this.applyFog && (0, BP.e)(this._scene, void 0, RP)), GP.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (fP.invertToRef(sP.m.Matrix[0]), RP.setMatrix("invView", sP.m.Matrix[0])), RP._multiTarget && this._bindGeometryRendering(RP), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? AP.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, RP) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, RP)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? AP.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, RP) : AP.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, RP), this.useLogarithmicDepth && this._scene && (0, BP.s)(GP, RP, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(RP), this._setEngineBasedOnBlendMode(PP), RP._multiTarget && OJ.d._BindZeroAlphaDiscard(AP, RP);
        let lP = !1;
        try {
          OJ.d._BindAttachmentsForEffect(AP, RP) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(RP), this._useInstancing ? this._scene?.forceWireframe ? AP.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : AP.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? AP.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : AP.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), lP = !0)
        } finally {
          OJ.d._RestoreAttachments(AP)
        }
        return lP ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const PP = this._engine;
        let JP;
        return PP.setState && (PP.setState(!1), this.forceDepthWrite && PP.setDepthWrite(!0)), JP = this.blendMode === DP.BLENDMODE_MULTIPLYADD ? this._render(DP.BLENDMODE_MULTIPLY) + this._render(DP.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), JP
      }
      _onDispose() {}
      dispose() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), PP && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), PP && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(JP, RP), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const PP = this._scene.jW.indexOf(this);
          PP > -1 && this._scene.jW.splice(PP, 1), this._scene._activeParticleSystems.dispose()
        }
        this.PU.notifyObservers(this), this.PU.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    rJ.ForceGLSL = !1;
    var XJ, oJ = RP(41014);
    ! function(PP) {
      PP[PP.ATTACHED = 0] = "ATTACHED", PP[PP.END = 1] = "END"
    }(XJ || (XJ = {}));
    class NJ {
      constructor(PP) {
        if (this.particleSystem = PP, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !PP.emitter || !PP.emitter.dispose) {
          const JP = (0, oJ.c)("BABYLON.AbstractMesh");
          PP.emitter = new JP("SubemitterSystemEmitter", PP.YM()), PP._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let PP = this.particleSystem.emitter;
        if (PP) {
          if (PP instanceof sP.s) PP = PP.clone();
          else if (-1 !== PP.getClassName().indexOf("Mesh")) {
            PP = new((0, oJ.c)("BABYLON.Mesh"))("", PP.YM()), PP.isVisible = !1
          }
        } else PP = new sP.s;
        const JP = new NJ(this.particleSystem.clone(this.particleSystem.name, PP));
        return JP.particleSystem.name += "Clone", JP.type = this.type, JP.inheritDirection = this.inheritDirection, JP.inheritedVelocityAmount = this.inheritedVelocityAmount, JP.particleSystem._disposeEmitterOnDispose = !0, JP.particleSystem.disposeOnStop = !0, JP
      }
      serialize() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = {};
        return JP.type = this.type, JP.inheritDirection = this.inheritDirection, JP.inheritedVelocityAmount = this.inheritedVelocityAmount, JP.particleSystem = this.particleSystem.serialize(PP), JP
      }
      static _ParseParticleSystem(PP, JP, RP) {
        throw (0, cP.m)("ParseParticle")
      }
      static Parse(PP, JP, RP) {
        const AP = PP.particleSystem,
          fP = new NJ(NJ._ParseParticleSystem(AP, JP, RP, !0));
        return fP.type = PP.type, fP.inheritDirection = PP.inheritDirection, fP.inheritedVelocityAmount = PP.inheritedVelocityAmount, fP.particleSystem._isSubEmitter = !0, fP
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var cJ = RP(44448),
      FJ = RP(44574);
    const kJ = () => {};
    class qJ {
      constructor() {
        this.particlePositionGenerator = kJ, this.particleDestinationGenerator = kJ, this.particleDirectionGenerator = kJ
      }
      startDirectionFunction(PP, JP, RP, AP) {
        const fP = sP.m.Cy[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== kJ) this.particleDirectionGenerator(-1, RP, fP);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== kJ) {
          this.particleDestinationGenerator(-1, RP, fP);
          const PP = sP.m.Cy[1];
          fP.subtractToRef(RP.position, PP), PP.scaleToRef(1 / RP.lifeTime, fP)
        } else fP.set(0, 0, 0);
        AP ? JP.Wk(fP) : sP.s.TransformNormalToRef(fP, PP, JP)
      }
      startPositionFunction(PP, JP, RP, AP) {
        const fP = sP.m.Cy[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== kJ ? this.particlePositionGenerator(-1, RP, fP) : fP.set(0, 0, 0), AP ? JP.Wk(fP) : sP.s.TransformCoordinatesToRef(fP, PP, JP)
      }
      clone() {
        const PP = new qJ;
        return jP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {}
      buildUniformLayout(PP) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.particlePositionGenerator = this.particlePositionGenerator, PP.particleDestinationGenerator = this.particleDestinationGenerator, PP
      }
      parse(PP) {
        PP.particlePositionGenerator && (this.particlePositionGenerator = PP.particlePositionGenerator), PP.particleDestinationGenerator && (this.particleDestinationGenerator = PP.particleDestinationGenerator)
      }
    }
    const eJ = sP.s.Zero(),
      dJ = sP.s.Zero(),
      KJ = sP.s.Zero();
    class BJ {
      constructor() {
        this.strength = 0, this.position = sP.s.Zero()
      }
      _processParticle(PP, JP) {
        this.position.subtractToRef(PP.position, eJ);
        const RP = eJ.lengthSquared() + 1;
        eJ.normalize().scaleToRef(this.strength / RP, dJ), dJ.scaleToRef(JP._tempScaledUpdateSpeed, KJ), PP.direction.addInPlace(KJ)
      }
      serialize() {
        return {
          position: this.position.sGP(),
          strength: this.strength
        }
      }
    }
    const QJ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class CJ extends rJ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = PP => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const JP = Math.floor(Math.random() * this._subEmitters.length);
          for (const RP of this._subEmitters[JP])
            if (1 === RP.type) {
              const JP = RP.clone();
              PP._inheritParticleInfoToSubEmitter(JP), JP.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(JP.particleSystem), JP.particleSystem.start()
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
      set flowMap(PP) {
        this._flowMap !== PP && (this._flowMap = PP, this._flowMapUpdate && (mJ(this._flowMapUpdate), this._flowMapUpdate = null), PP && (this._flowMapUpdate = {
          process: PP => {
            const JP = this.YM()?.getTransformMatrix();
            this._flowMap._processParticle(PP, this.flowMapStrength * this._tempScaledUpdateSpeed, JP)
          },
          previousItem: null,
          nextItem: null
        }, WJ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(PP) {
        super.addAttractor(PP), 1 === this._attractors.length && (this._attractorUpdate = {
          process: PP => {
            for (const JP of this._attractors) JP._processParticle(PP, this)
          },
          previousItem: null,
          nextItem: null
        }, WJ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(PP) {
        super.removeAttractor(PP), 0 === this._attractors.length && this._attractorUpdate && mJ(this._attractorUpdate)
      }
      start() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(PP)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const PP of this.subEmitters) PP instanceof CJ ? this._subEmitters.push([new NJ(PP)]) : PP instanceof NJ ? this._subEmitters.push([PP]) : PP instanceof Array && this._subEmitters.push(PP)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const PP of this.activeSubSystems) PP.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const PP = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== PP && this._rootParticleSystem.activeSubSystems.splice(PP, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(PP) {
        PP && this._stopSubEmitters()
      }
      _prepareParticle(PP) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const JP = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          PP._properties.attachedSubEmitters = [];
          for (const RP of JP)
            if (0 === RP.type) {
              const JP = RP.clone();
              PP._properties.attachedSubEmitters.push(JP), JP.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), PP && this.particles)
          for (const RP of this.particles)
            if (RP._properties.attachedSubEmitters)
              for (let PP = RP._properties.attachedSubEmitters.length - 1; PP >= 0; PP -= 1) RP._properties.attachedSubEmitters[PP].dispose();
        if (JP && this.activeSubSystems)
          for (let RP = this.activeSubSystems.length - 1; RP >= 0; RP -= 1) this.activeSubSystems[RP].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let PP = 0; PP < this._subEmitters.length; PP++)
            for (const JP of this._subEmitters[PP]) JP.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(PP, JP, RP, AP) {
        let fP;
        fP = RP instanceof cJ.d ? null : RP;
        const SP = (0, oJ.c)("BABYLON.Texture");
        if (SP && fP)
          if (PP.texture) JP.particleTexture = SP.Parse(PP.texture, fP, AP);
          else if (PP.textureName) {
          const RP = PP.textureSettings;
          if (JP.particleTexture = new SP(AP + PP.textureName, fP, !1, void 0 === PP.invertY || PP.invertY, RP ? RP.samplingMode : void 0), JP.particleTexture.name = PP.textureName, RP) {
            const PP = JP.particleTexture;
            for (const JP of QJ) void 0 !== RP[JP] && (PP[JP] = RP[JP])
          }
        }
        if (PP.emitterId || 0 === PP.emitterId || void 0 !== PP.emitter ? (PP.emitterId || 0 === PP.emitterId) && fP ? (JP.emitter = fP.getLastMeshById(PP.emitterId), JP.emitter || (JP.emitter = sP.s.Zero())) : JP.emitter = sP.s.FromArray(PP.emitter) : JP.emitter = sP.s.Zero(), JP.isLocal = !!PP.isLocal, void 0 !== PP.renderingGroupId && (JP.renderingGroupId = PP.renderingGroupId), void 0 !== PP.isBillboardBased && (JP.isBillboardBased = PP.isBillboardBased), void 0 !== PP.billboardMode && (JP.billboardMode = PP.billboardMode), void 0 !== PP.useLogarithmicDepth && (JP.useLogarithmicDepth = PP.useLogarithmicDepth), PP.animations) {
          for (let RP = 0; RP < PP.animations.length; RP++) {
            const AP = PP.animations[RP],
              fP = (0, oJ.c)("BABYLON.Animation");
            fP && JP.animations.push(fP.Parse(AP))
          }
          JP.beginAnimationOnStart = PP.beginAnimationOnStart, JP.beginAnimationFrom = PP.beginAnimationFrom, JP.beginAnimationTo = PP.beginAnimationTo, JP.beginAnimationLoop = PP.beginAnimationLoop
        }
        if (PP.autoAnimate && fP && fP.beginAnimation(JP, PP.autoAnimateFrom, PP.autoAnimateTo, PP.autoAnimateLoop, PP.autoAnimateSpeed || 1), JP.startDelay = 0 | PP.startDelay, JP.minAngularSpeed = PP.minAngularSpeed, JP.maxAngularSpeed = PP.maxAngularSpeed, JP.minSize = PP.minSize, JP.maxSize = PP.maxSize, PP.minScaleX && (JP.minScaleX = PP.minScaleX, JP.maxScaleX = PP.maxScaleX, JP.minScaleY = PP.minScaleY, JP.maxScaleY = PP.maxScaleY), void 0 !== PP.preWarmCycles && (JP.preWarmCycles = PP.preWarmCycles, JP.preWarmStepOffset = PP.preWarmStepOffset), void 0 !== PP.minInitialRotation && (JP.minInitialRotation = PP.minInitialRotation, JP.maxInitialRotation = PP.maxInitialRotation), JP.minLifeTime = PP.minLifeTime, JP.maxLifeTime = PP.maxLifeTime, JP.minEmitPower = PP.minEmitPower, JP.maxEmitPower = PP.maxEmitPower, JP.emitRate = PP.emitRate, JP.gravity = sP.s.FromArray(PP.gravity), PP.noiseStrength && (JP.noiseStrength = sP.s.FromArray(PP.noiseStrength)), JP.color1 = IP.g.FromArray(PP.color1), JP.color2 = IP.g.FromArray(PP.color2), JP.colorDead = IP.g.FromArray(PP.colorDead), JP.updateSpeed = PP.updateSpeed, JP.targetStopDuration = PP.targetStopDuration, JP.blendMode = PP.blendMode, PP.colorGradients)
          for (const sP of PP.colorGradients) JP.addColorGradient(sP.gradient, IP.g.FromArray(sP.color1), sP.color2 ? IP.g.FromArray(sP.color2) : void 0);
        if (PP.rampGradients) {
          for (const RP of PP.rampGradients) JP.addRampGradient(RP.gradient, IP.c.FromArray(RP.color));
          JP.useRampGradients = PP.useRampGradients
        }
        if (PP.colorRemapGradients)
          for (const sP of PP.colorRemapGradients) JP.addColorRemapGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.alphaRemapGradients)
          for (const sP of PP.alphaRemapGradients) JP.addAlphaRemapGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.sizeGradients)
          for (const sP of PP.sizeGradients) JP.addSizeGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.angularSpeedGradients)
          for (const sP of PP.angularSpeedGradients) JP.addAngularSpeedGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.velocityGradients)
          for (const sP of PP.velocityGradients) JP.addVelocityGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.dragGradients)
          for (const sP of PP.dragGradients) JP.addDragGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.emitRateGradients)
          for (const sP of PP.emitRateGradients) JP.addEmitRateGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.startSizeGradients)
          for (const sP of PP.startSizeGradients) JP.addStartSizeGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.lifeTimeGradients)
          for (const sP of PP.lifeTimeGradients) JP.addLifeTimeGradient(sP.gradient, void 0 !== sP.factor1 ? sP.factor1 : sP.factor, sP.factor2);
        if (PP.limitVelocityGradients) {
          for (const RP of PP.limitVelocityGradients) JP.addLimitVelocityGradient(RP.gradient, void 0 !== RP.factor1 ? RP.factor1 : RP.factor, RP.factor2);
          JP.limitVelocityDamping = PP.limitVelocityDamping
        }
        if (PP.noiseTexture && fP) {
          const RP = (0, oJ.c)("BABYLON.ProceduralTexture");
          JP.noiseTexture = RP.Parse(PP.noiseTexture, fP, AP)
        }
        let GP;
        if (PP.particleEmitterType) {
          switch (PP.particleEmitterType.type) {
            case "SphereParticleEmitter":
              GP = new pP;
              break;
            case "SphereDirectedParticleEmitter":
              GP = new xP;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              GP = new HP;
              break;
            case "ConeDirectedParticleEmitter":
              GP = new ZP;
              break;
            case "CylinderParticleEmitter":
              GP = new LP.e;
              break;
            case "CylinderDirectedParticleEmitter":
              GP = new LP.c;
              break;
            case "HemisphericParticleEmitter":
              GP = new zP;
              break;
            case "PointParticleEmitter":
              GP = new yP;
              break;
            case "MeshParticleEmitter":
              GP = new nP;
              break;
            case "CustomParticleEmitter":
              GP = new qJ;
              break;
            default:
              GP = new gP.b
          }
          GP.parse(PP.particleEmitterType, fP)
        } else GP = new gP.b, GP.parse(PP, fP);
        JP.particleEmitterType = GP, JP.startSpriteCellID = PP.startSpriteCellID, JP.endSpriteCellID = PP.endSpriteCellID, JP.spriteCellLoop = PP.spriteCellLoop ?? !0, JP.spriteCellWidth = PP.spriteCellWidth, JP.spriteCellHeight = PP.spriteCellHeight, JP.spriteCellChangeSpeed = PP.spriteCellChangeSpeed, JP.spriteRandomStartCell = PP.spriteRandomStartCell, JP.disposeOnStop = PP.disposeOnStop ?? !1, JP.manualEmitCount = PP.manualEmitCount ?? -1
      }
      static Parse(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fP = arguments.length > 4 ? arguments[4] : void 0;
        const SP = PP.name;
        let GP, lP, wP = null,
          gP = null;
        if (JP instanceof cJ.d ? GP = JP : (lP = JP, GP = lP.Ky()), PP.customShader && (0, cP.d)(GP.createEffectForParticles)) {
          gP = PP.customShader;
          const JP = gP.shaderOptions.defines.length > 0 ? gP.shaderOptions.defines.join("\n") : "";
          wP = GP.createEffectForParticles(gP.shaderPath.fragmentElement, gP.shaderOptions.uniforms, gP.shaderOptions.samplers, JP)
        }
        const jP = new CJ(SP, fP || PP.capacity, JP, wP, PP.isAnimationSheetEnabled);
        if (jP.customShader = gP, jP._rootUrl = RP, PP.id && (jP.id = PP.id), PP.subEmitters) {
          jP.subEmitters = [];
          for (const AP of PP.subEmitters) {
            const PP = [];
            for (const fP of AP) PP.push(NJ.Parse(fP, JP, RP));
            jP.subEmitters.push(PP)
          }
        }
        if (PP.attractors)
          for (const IP of PP.attractors) {
            const PP = new BJ;
            PP.position = sP.s.FromArray(IP.position), PP.strength = IP.strength, jP.addAttractor(PP)
          }
        return CJ._Parse(PP, jP, JP, RP), PP.textureMask && (jP.textureMask = IP.g.FromArray(PP.textureMask)), PP.worldOffset && (jP.worldOffset = sP.s.FromArray(PP.worldOffset)), PP.preventAutoStart && (jP.preventAutoStart = PP.preventAutoStart), PP.metadata && (jP.metadata = PP.metadata), AP || jP.preventAutoStart || jP.start(), jP
      }
      serialize() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = {};
        if (CJ._Serialize(JP, this, PP), JP.textureMask = this.textureMask.sGP(), JP.customShader = this.customShader, JP.preventAutoStart = this.preventAutoStart, JP.worldOffset = this.worldOffset.sGP(), this.metadata && (JP.metadata = this.metadata), this.subEmitters) {
          JP.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const RP of this._subEmitters) {
            const AP = [];
            for (const JP of RP) JP.particleSystem.doNotSerialize || AP.push(JP.serialize(PP));
            JP.subEmitters.push(AP)
          }
        }
        if (this._attractors && this._attractors.length) {
          JP.attractors = [];
          for (const PP of this._attractors) JP.attractors.push(PP.serialize())
        }
        return JP
      }
      static _Serialize(PP, JP, RP) {
        if (PP.name = JP.name, PP.id = JP.id, PP.capacity = JP.getCapacity(), PP.disposeOnStop = JP.disposeOnStop, PP.manualEmitCount = JP.manualEmitCount, JP.emitter.position) {
          const RP = JP.emitter;
          PP.emitterId = RP.id
        } else {
          const RP = JP.emitter;
          PP.emitter = RP.sGP()
        }
        if (JP.particleEmitterType && (PP.particleEmitterType = JP.particleEmitterType.serialize()), JP.particleTexture)
          if (RP) PP.texture = JP.particleTexture.serialize();
          else {
            const RP = JP.particleTexture;
            PP.textureName = JP.particleTexture.name, PP.invertY = !!RP._invertY;
            const AP = {};
            for (const PP of QJ) AP[PP] = RP[PP];
            AP.samplingMode = RP.samplingMode, PP.textureSettings = AP
          } PP.isLocal = JP.isLocal, FJ.d.AppendSerializedAnimations(JP, PP), PP.beginAnimationOnStart = JP.beginAnimationOnStart, PP.beginAnimationFrom = JP.beginAnimationFrom, PP.beginAnimationTo = JP.beginAnimationTo, PP.beginAnimationLoop = JP.beginAnimationLoop, PP.startDelay = JP.startDelay, PP.renderingGroupId = JP.renderingGroupId, PP.isBillboardBased = JP.isBillboardBased, PP.billboardMode = JP.billboardMode, PP.minAngularSpeed = JP.minAngularSpeed, PP.maxAngularSpeed = JP.maxAngularSpeed, PP.minSize = JP.minSize, PP.maxSize = JP.maxSize, PP.minScaleX = JP.minScaleX, PP.maxScaleX = JP.maxScaleX, PP.minScaleY = JP.minScaleY, PP.maxScaleY = JP.maxScaleY, PP.minEmitPower = JP.minEmitPower, PP.maxEmitPower = JP.maxEmitPower, PP.minLifeTime = JP.minLifeTime, PP.maxLifeTime = JP.maxLifeTime, PP.emitRate = JP.emitRate, PP.gravity = JP.gravity.sGP(), PP.noiseStrength = JP.noiseStrength.sGP(), PP.color1 = JP.color1.sGP(), PP.color2 = JP.color2.sGP(), PP.colorDead = JP.colorDead.sGP(), PP.updateSpeed = JP.updateSpeed, PP.targetStopDuration = JP.targetStopDuration, PP.blendMode = JP.blendMode, PP.preWarmCycles = JP.preWarmCycles, PP.preWarmStepOffset = JP.preWarmStepOffset, PP.minInitialRotation = JP.minInitialRotation, PP.maxInitialRotation = JP.maxInitialRotation, PP.startSpriteCellID = JP.startSpriteCellID, PP.spriteCellLoop = JP.spriteCellLoop, PP.endSpriteCellID = JP.endSpriteCellID, PP.spriteCellChangeSpeed = JP.spriteCellChangeSpeed, PP.spriteCellWidth = JP.spriteCellWidth, PP.spriteCellHeight = JP.spriteCellHeight, PP.spriteRandomStartCell = JP.spriteRandomStartCell, PP.isAnimationSheetEnabled = JP.isAnimationSheetEnabled, PP.useLogarithmicDepth = JP.useLogarithmicDepth;
        const AP = JP.getColorGradients();
        if (AP) {
          PP.colorGradients = [];
          for (const JP of AP) {
            const RP = {
              gradient: JP.gradient,
              color1: JP.color1.sGP()
            };
            JP.color2 ? RP.color2 = JP.color2.sGP() : RP.color2 = JP.color1.sGP(), PP.colorGradients.push(RP)
          }
        }
        const fP = JP.getRampGradients();
        if (fP) {
          PP.rampGradients = [];
          for (const JP of fP) {
            const RP = {
              gradient: JP.gradient,
              color: JP.color.sGP()
            };
            PP.rampGradients.push(RP)
          }
          PP.useRampGradients = JP.useRampGradients
        }
        const sP = JP.getColorRemapGradients();
        if (sP) {
          PP.colorRemapGradients = [];
          for (const JP of sP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.colorRemapGradients.push(RP)
          }
        }
        const SP = JP.getAlphaRemapGradients();
        if (SP) {
          PP.alphaRemapGradients = [];
          for (const JP of SP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.alphaRemapGradients.push(RP)
          }
        }
        const GP = JP.getSizeGradients();
        if (GP) {
          PP.sizeGradients = [];
          for (const JP of GP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.sizeGradients.push(RP)
          }
        }
        const lP = JP.getAngularSpeedGradients();
        if (lP) {
          PP.angularSpeedGradients = [];
          for (const JP of lP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.angularSpeedGradients.push(RP)
          }
        }
        const wP = JP.getVelocityGradients();
        if (wP) {
          PP.velocityGradients = [];
          for (const JP of wP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.velocityGradients.push(RP)
          }
        }
        const IP = JP.getDragGradients();
        if (IP) {
          PP.dragGradients = [];
          for (const JP of IP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.dragGradients.push(RP)
          }
        }
        const gP = JP.getEmitRateGradients();
        if (gP) {
          PP.emitRateGradients = [];
          for (const JP of gP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.emitRateGradients.push(RP)
          }
        }
        const jP = JP.getStartSizeGradients();
        if (jP) {
          PP.startSizeGradients = [];
          for (const JP of jP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.startSizeGradients.push(RP)
          }
        }
        const vP = JP.getLifeTimeGradients();
        if (vP) {
          PP.lifeTimeGradients = [];
          for (const JP of vP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.lifeTimeGradients.push(RP)
          }
        }
        const yP = JP.getLimitVelocityGradients();
        if (yP) {
          PP.limitVelocityGradients = [];
          for (const JP of yP) {
            const RP = {
              gradient: JP.gradient,
              factor1: JP.factor1
            };
            void 0 !== JP.factor2 ? RP.factor2 = JP.factor2 : RP.factor2 = JP.factor1, PP.limitVelocityGradients.push(RP)
          }
          PP.limitVelocityDamping = JP.limitVelocityDamping
        }
        JP.noiseTexture && (PP.noiseTexture = JP.noiseTexture.serialize())
      }
      clone(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = {
          ...this._customWrappers
        };
        let fP = null;
        const sP = this._engine;
        if ((0, cP.d)(sP.createEffectForParticles) && null != this.customShader) {
          fP = this.customShader;
          const PP = fP.shaderOptions.defines.length > 0 ? fP.shaderOptions.defines.join("\n") : "",
            JP = sP.createEffectForParticles(fP.shaderPath.fragmentElement, fP.shaderOptions.uniforms, fP.shaderOptions.samplers, PP);
          AP[0] ? AP[0].effect = JP : this.setCustomEffect(JP, 0)
        }
        const SP = this.serialize(RP),
          GP = !1 === RP && this.particleTexture ? this.particleTexture.clone() : null;
        GP && (SP.textureName = void 0);
        const lP = CJ.Parse(SP, this._scene || this._engine, this._rootUrl);
        return lP.name = PP, lP.customShader = fP, lP._customWrappers = AP, GP && (lP.particleTexture = GP), void 0 === JP && (JP = this.emitter), this.noiseTexture && (lP.noiseTexture = this.noiseTexture.clone()), lP.emitter = JP, this.preventAutoStart || lP.start(), lP
      }
    }
    CJ.BILLBOARDMODE_Y = 2, CJ.BILLBOARDMODE_ALL = 7, CJ.BILLBOARDMODE_STRETCHED = 8, CJ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let MJ = !1;
    MJ || (MJ = !0, NJ._ParseParticleSystem = CJ.Parse)
  },
  57694: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SkyMaterial: () => HP,
      _MaxColorValueForRenderTarget: () => LP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(44574),
      SP = RP(40965),
      GP = RP(44839),
      lP = RP(44897),
      wP = RP(57651),
      IP = RP(45675),
      gP = RP(44638),
      jP = RP(41014),
      vP = RP(44924),
      yP = RP(44902),
      zP = RP(44884),
      pP = RP(44875);
    class xP extends GP.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function LP(PP) {
      switch (PP) {
        case wP.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case wP.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let HP = (() => {
      var PP;
      let JP, GP, wP, jP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP = lP.c,
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        dP = [],
        KP = [],
        BP = [],
        QP = [],
        CP = [],
        MP = [],
        UP = [],
        tP = [],
        bP = [],
        VP = [],
        EP = [],
        uP = [],
        PJ = [],
        JJ = [],
        RJ = [],
        AJ = [],
        fJ = [],
        sJ = [],
        SJ = [],
        GJ = [],
        lJ = [];
      return PP = class extends OP {
        constructor(PP, JP) {
          super(PP, JP, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, AP.l)(this, rP, 1), this.turbidity = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, 10)), this.rayleigh = ((0, AP.l)(this, NP), (0, AP.l)(this, cP, 2)), this.mieCoefficient = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, .005)), this.mieDirectionalG = ((0, AP.l)(this, qP), (0, AP.l)(this, eP, .8)), this.distance = ((0, AP.l)(this, dP), (0, AP.l)(this, KP, 500)), this.inclination = ((0, AP.l)(this, BP), (0, AP.l)(this, QP, .49)), this.azimuth = ((0, AP.l)(this, CP), (0, AP.l)(this, MP, .25)), this.sunPosition = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, new SP.Cy(0, 100, 0))), this.useSunPosition = ((0, AP.l)(this, bP), (0, AP.l)(this, VP, !1)), this.cameraOffset = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, SP.Cy.Zero())), this.up = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, SP.Cy.Up())), this.dithering = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, !1)), this.rawHdrOutput = ((0, AP.l)(this, fJ), (0, AP.l)(this, sJ, !1)), this.cloudiness = ((0, AP.l)(this, SJ), (0, AP.l)(this, GJ, 0)), this._cameraPosition = ((0, AP.l)(this, lJ), SP.Cy.Zero()), this._skyOrientation = new SP.Quaternion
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
        isReadyForSubMesh(JP, RP) {
          const AP = RP._drawWrapper;
          if (this.isFrozen && AP.effect && AP._wasPreviouslyReady) return !0;
          RP.materialDefines || (RP.materialDefines = new xP);
          const fP = RP.materialDefines,
            sP = this.YM();
          if (this._isReadyForSubMesh(RP)) return !0;
          if ((0, pP.Y)(JP, sP, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, fP, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, pP.P)(JP, fP, !0, !1), fP.IMAGEPROCESSINGPOSTPROCESS !== sP.imageProcessingConfiguration.applyByPostProcess && fP.markAsMiscDirty(), fP.DITHER !== this.dithering && fP.markAsMiscDirty(), fP.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && fP.markAsMiscDirty(), fP.isDirty) {
            fP.markAsProcessed(), sP.resetCachedMaterial();
            const JP = new yP.c;
            fP.FOG && JP.addFallback(1, "FOG"), fP.IMAGEPROCESSINGPOSTPROCESS = sP.imageProcessingConfiguration.applyByPostProcess, fP.DITHER = this.dithering, fP.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const AP = [IP.f.PositionKind];
            fP.VERTEXCOLOR && AP.push(IP.f.ColorKind);
            const SP = "sky",
              GP = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, zP.e)(GP);
            const lP = fP.toString();
            RP.setEffect(sP.Ky().createEffect(SP, {
              attributes: AP,
              uniformsNames: GP,
              uniformBuffersNames: [],
              samplers: [],
              defines: lP,
              fallbacks: JP,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: PP._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, sP.Ky()), fP, this._materialContext)
          }
          return !(!RP.effect || !RP.effect.isReady()) && (fP._renderId = sP.getRenderId(), AP._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(PP, JP, RP) {
          const AP = this.YM(),
            fP = RP.materialDefines;
          if (!fP) return;
          const sP = RP.effect;
          if (!sP) return;
          this._activeEffect = sP, this.bindOnlyWorldMatrix(PP), this._activeEffect.setMatrix("viewProjection", AP.getTransformMatrix()), this._mustRebind(AP, sP, RP) && ((0, zP.g)(sP, this, AP), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, pP.s)(fP, sP, AP)), AP.fogEnabled && JP.applyFog && AP.fogMode !== gP.b.FOGMODE_NONE && this._activeEffect.setMatrix("view", AP.getViewMatrix()), (0, pP.e)(AP, JP, this._activeEffect, this.rawHdrOutput);
          const GP = AP.activeCamera;
          if (GP) {
            const PP = GP.getWorldMatrix();
            this._cameraPosition.x = PP.m[12], this._cameraPosition.y = PP.m[13], this._cameraPosition.z = PP.m[14], this._activeEffect.setVector3("cameraPosition", SP.TmpVectors.Cy[0].Wk(this._cameraPosition).DIP(AP.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const PP = AP.Ky()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", LP(PP?.texture?.type))
          }
          if (!this.useSunPosition) {
            const PP = Math.PI * (this.inclination - .5),
              JP = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(JP) * Math.cos(PP), this.sunPosition.y = this.distance * Math.sin(-PP), this.sunPosition.z = this.distance * Math.sin(JP) * Math.cos(PP), SP.Quaternion.FromUnitVectorsToRef(SP.Cy.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(JP, this._activeEffect, RP)
        }
        getAnimatables() {
          return []
        }
        dispose(PP) {
          super.dispose(PP)
        }
        clone(JP) {
          return sP.d.Clone((() => new PP(JP, this.YM())), this)
        }
        serialize() {
          const PP = super.serialize();
          return PP.customType = "BABYLON.SkyMaterial", PP
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(JP, RP, AP) {
          return sP.d.Parse((() => new PP(JP.name, RP)), JP, RP, AP)
        }
      }, (() => {
        const RP = "function" === typeof Symbol && Symbol.metadata ? Object.create(OP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, fP.F)()], GP = [(0, fP.F)()], wP = [(0, fP.F)()], jP = [(0, fP.F)()], HP = [(0, fP.F)()], ZP = [(0, fP.F)()], nP = [(0, fP.F)()], DP = [(0, fP.F)()], TP = [(0, fP.D)()], hP = [(0, fP.F)()], aP = [(0, fP.D)()], YP = [(0, fP.D)()], iP = [(0, fP.F)()], WP = [(0, fP.F)()], mP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: PP => "luminance" in PP,
            get: PP => PP.luminance,
            set: (PP, JP) => {
              PP.luminance = JP
            }
          },
          metadata: RP
        }, rP, XP), (0, AP.j)(null, null, GP, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: PP => "turbidity" in PP,
            get: PP => PP.turbidity,
            set: (PP, JP) => {
              PP.turbidity = JP
            }
          },
          metadata: RP
        }, oP, NP), (0, AP.j)(null, null, wP, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: PP => "rayleigh" in PP,
            get: PP => PP.rayleigh,
            set: (PP, JP) => {
              PP.rayleigh = JP
            }
          },
          metadata: RP
        }, cP, FP), (0, AP.j)(null, null, jP, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: PP => "mieCoefficient" in PP,
            get: PP => PP.mieCoefficient,
            set: (PP, JP) => {
              PP.mieCoefficient = JP
            }
          },
          metadata: RP
        }, kP, qP), (0, AP.j)(null, null, HP, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: PP => "mieDirectionalG" in PP,
            get: PP => PP.mieDirectionalG,
            set: (PP, JP) => {
              PP.mieDirectionalG = JP
            }
          },
          metadata: RP
        }, eP, dP), (0, AP.j)(null, null, ZP, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: PP => "distance" in PP,
            get: PP => PP.distance,
            set: (PP, JP) => {
              PP.distance = JP
            }
          },
          metadata: RP
        }, KP, BP), (0, AP.j)(null, null, nP, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: PP => "inclination" in PP,
            get: PP => PP.inclination,
            set: (PP, JP) => {
              PP.inclination = JP
            }
          },
          metadata: RP
        }, QP, CP), (0, AP.j)(null, null, DP, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: PP => "azimuth" in PP,
            get: PP => PP.azimuth,
            set: (PP, JP) => {
              PP.azimuth = JP
            }
          },
          metadata: RP
        }, MP, UP), (0, AP.j)(null, null, TP, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: PP => "sunPosition" in PP,
            get: PP => PP.sunPosition,
            set: (PP, JP) => {
              PP.sunPosition = JP
            }
          },
          metadata: RP
        }, tP, bP), (0, AP.j)(null, null, hP, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: PP => "useSunPosition" in PP,
            get: PP => PP.useSunPosition,
            set: (PP, JP) => {
              PP.useSunPosition = JP
            }
          },
          metadata: RP
        }, VP, EP), (0, AP.j)(null, null, aP, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: PP => "cameraOffset" in PP,
            get: PP => PP.cameraOffset,
            set: (PP, JP) => {
              PP.cameraOffset = JP
            }
          },
          metadata: RP
        }, uP, PJ), (0, AP.j)(null, null, YP, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: PP => "up" in PP,
            get: PP => PP.up,
            set: (PP, JP) => {
              PP.up = JP
            }
          },
          metadata: RP
        }, JJ, RJ), (0, AP.j)(null, null, iP, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: PP => "dithering" in PP,
            get: PP => PP.dithering,
            set: (PP, JP) => {
              PP.dithering = JP
            }
          },
          metadata: RP
        }, AJ, fJ), (0, AP.j)(null, null, WP, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: PP => "rawHdrOutput" in PP,
            get: PP => PP.rawHdrOutput,
            set: (PP, JP) => {
              PP.rawHdrOutput = JP
            }
          },
          metadata: RP
        }, sJ, SJ), (0, AP.j)(null, null, mP, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: PP => "cloudiness" in PP,
            get: PP => PP.cloudiness,
            set: (PP, JP) => {
              PP.cloudiness = JP
            }
          },
          metadata: RP
        }, GJ, lJ), RP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RP
        })
      })(), PP._ShaderLoader = new vP.b((() => [RP.e(692).then((() => RP(68312))), RP.e(685).then((() => RP(68320)))]), (() => [RP.e(709).then((() => RP(68322))), RP.e(703).then((() => RP(68328)))])), PP
    })();
    (0, jP.f)("BABYLON.SkyMaterial", HP)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);