export const id = 290;
export const ids = [290];
export const modules = {
  54898: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(42879),
      sr = tr(54901);
    class Kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = tr, this.Gkr = [], this._maxBlockCapacity = Lr || 64, this._selectionContent = new pr.b(1024), this._creationFunc = rr
      }
      update(rr, Lr, tr) {
        sr.e._CreateBlocks(rr, Lr, tr, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      mKr(rr) {
        for (let Lr = 0; Lr < this.blocks.length; Lr++) {
          this.blocks[Lr].addEntry(rr)
        }
      }
      Tm(rr) {
        for (let Lr = 0; Lr < this.blocks.length; Lr++) {
          this.blocks[Lr].removeEntry(rr)
        }
      }
      select(rr, Lr) {
        this._selectionContent.reset();
        for (let tr = 0; tr < this.blocks.length; tr++) {
          this.blocks[tr].select(rr, this._selectionContent, Lr)
        }
        return Lr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
      }
      intersects(rr, Lr, tr) {
        this._selectionContent.reset();
        for (let pr = 0; pr < this.blocks.length; pr++) {
          this.blocks[pr].intersects(rr, Lr, this._selectionContent, tr)
        }
        return tr ? this._selectionContent.concat(this.Gkr) : this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
      }
      intersectsRay(rr) {
        this._selectionContent.reset();
        for (let Lr = 0; Lr < this.blocks.length; Lr++) {
          this.blocks[Lr].intersectsRay(rr, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.Gkr), this._selectionContent
      }
    }
    Kr.CreationFuncForMeshes = (rr, Lr) => {
      const tr = rr.YG();
      !rr.isBlocked && tr.boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
    }, Kr.CreationFuncForSubMeshes = (rr, Lr) => {
      rr.YG().boundingBox.intersectsMinMax(Lr.Akr, Lr.Okr) && Lr.entries.push(rr)
    }
  },
  54901: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(39282),
      sr = tr(43100);
    class Kr {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.entries = [], this.Qkr = new Array, this._capacity = tr, this._depth = pr, this._maxDepth = sr, this._creationFunc = Kr, this._minPoint = rr, this._maxPoint = Lr, this.Qkr.push(rr.clone()), this.Qkr.push(Lr.clone()), this.Qkr.push(rr.clone()), this.Qkr[2].x = Lr.x, this.Qkr.push(rr.clone()), this.Qkr[3].y = Lr.y, this.Qkr.push(rr.clone()), this.Qkr[4].z = Lr.z, this.Qkr.push(Lr.clone()), this.Qkr[5].z = rr.z, this.Qkr.push(Lr.clone()), this.Qkr[6].x = rr.x, this.Qkr.push(Lr.clone()), this.Qkr[7].y = rr.y
      }
      get Ky() {
        return this._capacity
      }
      get Akr() {
        return this._minPoint
      }
      get Okr() {
        return this._maxPoint
      }
      addEntry(rr) {
        if (this.blocks)
          for (let Lr = 0; Lr < this.blocks.length; Lr++) {
            this.blocks[Lr].addEntry(rr)
          } else this._creationFunc(rr, this), this.entries.length > this.Ky && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(rr) {
        if (this.blocks) {
          for (let Lr = 0; Lr < this.blocks.length; Lr++) {
            this.blocks[Lr].removeEntry(rr)
          }
          return
        }
        const Lr = this.entries.indexOf(rr);
        Lr > -1 && this.entries.splice(Lr, 1)
      }
      addEntries(rr) {
        for (let Lr = 0; Lr < rr.length; Lr++) {
          const tr = rr[Lr];
          this.addEntry(tr)
        }
      }
      select(rr, Lr, tr) {
        if (sr.c.IsInFrustum(this.Qkr, rr)) {
          if (this.blocks) {
            for (let pr = 0; pr < this.blocks.length; pr++) {
              this.blocks[pr].select(rr, Lr, tr)
            }
            return
          }
          tr ? Lr.concat(this.entries) : Lr.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(rr, Lr, tr, pr) {
        if (sr.c.IntersectsSphere(this._minPoint, this._maxPoint, rr, Lr)) {
          if (this.blocks) {
            for (let sr = 0; sr < this.blocks.length; sr++) {
              this.blocks[sr].intersects(rr, Lr, tr, pr)
            }
            return
          }
          pr ? tr.concat(this.entries) : tr.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(rr, Lr) {
        if (rr.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let tr = 0; tr < this.blocks.length; tr++) {
              this.blocks[tr].intersectsRay(rr, Lr)
            }
            return
          }
          Lr.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Kr._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(rr, Lr, tr, sr, Cr, br, kr, Sr) {
        kr.blocks = new Array;
        const Rr = new pr.r((Lr.x - rr.x) / 2, (Lr.y - rr.y) / 2, (Lr.z - rr.z) / 2);
        for (let pr = 0; pr < 2; pr++)
          for (let Lr = 0; Lr < 2; Lr++)
            for (let Nr = 0; Nr < 2; Nr++) {
              const yr = rr.add(Rr.multiplyByFloats(pr, Lr, Nr)),
                qr = rr.add(Rr.multiplyByFloats(pr + 1, Lr + 1, Nr + 1)),
                Br = new Kr(yr, qr, sr, Cr + 1, br, Sr);
              Br.addEntries(tr), kr.blocks.push(Br)
            }
      }
    }
  },
  54908: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr
    });
    var pr = tr(42863),
      sr = tr(39282),
      Kr = tr(43219),
      Cr = tr(54847),
      br = tr(42935),
      kr = tr(39303),
      Sr = tr(54898);
    class Rr {
      constructor(rr) {
        this.name = br.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Cr.F(sr.r.Zero(), new sr.r(1, 1, 1)), (rr = rr || kr.c.LastCreatedScene) && (this.Se = rr, this.Se.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Se.getActiveSubMeshCandidates = rr => this.getActiveSubMeshCandidates(rr), this.Se.getCollidingSubMeshCandidates = (rr, Lr) => this.getCollidingSubMeshCandidates(rr, Lr), this.Se.getIntersectingSubMeshCandidates = (rr, Lr) => this.getIntersectingSubMeshCandidates(rr, Lr))
      }
      register() {
        this.Se.onMeshRemovedObservable.add((rr => {
          const Lr = this.Se.selectionOctree;
          if (void 0 !== Lr && null !== Lr) {
            const tr = Lr.Gkr.indexOf(rr); - 1 !== tr && Lr.Gkr.splice(tr, 1)
          }
        })), this.Se.onMeshImportedObservable.add((rr => {
          const Lr = this.Se.selectionOctree;
          void 0 !== Lr && null !== Lr && Lr.mKr(rr)
        }))
      }
      getActiveMeshCandidates() {
        return this.Se.tSr?.select(this.Se.frustumPlanes) || this.Se._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(rr) {
        if (rr._submeshesOctree && rr.useOctreeForRenderingSelection) {
          return rr._submeshesOctree.select(this.Se.frustumPlanes)
        }
        return this.Se._getDefaultSubMeshCandidates(rr)
      }
      getIntersectingSubMeshCandidates(rr, Lr) {
        if (rr._submeshesOctree && rr.useOctreeForPicking) {
          Cr.F.TransformToRef(Lr, rr.getWorldMatrix(), this._tempRay);
          return rr._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Se._getDefaultSubMeshCandidates(rr)
      }
      getCollidingSubMeshCandidates(rr, Lr) {
        if (rr._submeshesOctree && rr.useOctreeForCollisions) {
          const tr = Lr._velocityWorldLength + Math.max(Lr._radius.x, Lr._radius.y, Lr._radius.z);
          return rr._submeshesOctree.intersects(Lr._basePointWorld, tr)
        }
        return this.Se._getDefaultSubMeshCandidates(rr)
      }
      rebuild() {}
      dispose() {}
    }
    let Nr = !1;
    Nr || (Nr = !0, pr.f.prototype.createOrUpdateSelectionOctree = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        tr = this._getComponent(br.b.NAME_OCTREE);
      tr || (tr = new Rr(this), this.EKr(tr)), this.tSr || (this.tSr = new Sr.e(Sr.e.CreationFuncForMeshes, rr, Lr));
      const pr = this.getWorldExtends();
      return this.tSr.update(pr.min, pr.max, this.meshes), this.tSr
    }, Object.defineProperty(pr.f.prototype, "selectionOctree", {
      get: function() {
        return this.tSr
      },
      enumerable: !0,
      configurable: !0
    }), Kr.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const tr = this.rM();
      let pr = tr._getComponent(br.b.NAME_OCTREE);
      pr || (pr = new Rr(tr), tr.EKr(pr)), this._submeshesOctree || (this._submeshesOctree = new Sr.e(Sr.e.CreationFuncForSubMeshes, rr, Lr)), this.computeWorldMatrix(!0);
      const sr = this.YG().boundingBox;
      return this._submeshesOctree.update(sr.minimumWorld, sr.maximumWorld, this.hY), this._submeshesOctree
    })
  },
  54847: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => lr,
      F: () => Nr,
      e: () => Yr,
      i: () => ar,
      k: () => Br,
      l: () => qr,
      p: () => Hr,
      t: () => ur,
      x: () => cr,
      z: () => fr
    });
    var pr = tr(39287),
      sr = tr(39282),
      Kr = tr(39296),
      Cr = tr(43086),
      br = tr(42903),
      kr = tr(39303),
      Sr = tr(42955);
    const Rr = {
      internalPickerForMesh: void 0
    };
    class Nr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pr.b;
        this.origin = rr, this.direction = Lr, this.length = tr, this.epsilon = sr
      }
      clone() {
        return new Nr(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pr = Nr._TmpVector3[0].jtr(rr.x - tr, rr.y - tr, rr.z - tr),
          sr = Nr._TmpVector3[1].jtr(Lr.x + tr, Lr.y + tr, Lr.z + tr);
        let Kr, Cr, br, kr, Sr = 0,
          Rr = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < pr.x || this.origin.x > sr.x) return !1
        } else if (Kr = 1 / this.direction.x, Cr = (pr.x - this.origin.x) * Kr, br = (sr.x - this.origin.x) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < pr.y || this.origin.y > sr.y) return !1
        } else if (Kr = 1 / this.direction.y, Cr = (pr.y - this.origin.y) * Kr, br = (sr.y - this.origin.y) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < pr.z || this.origin.z > sr.z) return !1
        } else if (Kr = 1 / this.direction.z, Cr = (pr.z - this.origin.z) * Kr, br = (sr.z - this.origin.z) * Kr, br === -1 / 0 && (br = 1 / 0), Cr > br && (kr = Cr, Cr = br, br = kr), Sr = Math.max(Cr, Sr), Rr = Math.min(br, Rr), Sr > Rr) return !1;
        return !0
      }
      intersectsBox(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(rr.minimum, rr.maximum, Lr)
      }
      intersectsSphere(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = rr.center.x - this.origin.x,
          pr = rr.center.y - this.origin.y,
          sr = rr.center.z - this.origin.z,
          Kr = tr * tr + pr * pr + sr * sr,
          Cr = rr.radius + Lr,
          br = Cr * Cr;
        if (Kr <= br) return !0;
        const kr = tr * this.direction.x + pr * this.direction.y + sr * this.direction.z;
        if (kr < 0) return !1;
        return Kr - kr * kr <= br
      }
      intersectsTriangle(rr, Lr, tr) {
        const pr = Nr._TmpVector3[0],
          Kr = Nr._TmpVector3[1],
          br = Nr._TmpVector3[2],
          kr = Nr._TmpVector3[3],
          Sr = Nr._TmpVector3[4];
        Lr.subtractToRef(rr, pr), tr.subtractToRef(rr, Kr), sr.r.CrossToRef(this.direction, Kr, br);
        const Rr = sr.r.Dot(pr, br);
        if (0 === Rr) return null;
        const yr = 1 / Rr;
        this.origin.subtractToRef(rr, kr);
        const qr = sr.r.Dot(kr, br) * yr;
        if (qr < -this.epsilon || qr > 1 + this.epsilon) return null;
        sr.r.CrossToRef(kr, pr, Sr);
        const Br = sr.r.Dot(this.direction, Sr) * yr;
        if (Br < -this.epsilon || qr + Br > 1 + this.epsilon) return null;
        const ar = sr.r.Dot(Kr, Sr) * yr;
        return ar > this.length || ar < 0 ? null : new Cr.e(1 - qr - Br, qr, ar)
      }
      intersectsPlane(rr) {
        let Lr;
        const tr = sr.r.Dot(rr.normal, this.direction);
        if (Math.abs(tr) < 9.99999997475243e-7) return null;
        {
          const pr = sr.r.Dot(rr.normal, this.origin);
          return Lr = (-rr.d - pr) / tr, Lr < 0 ? Lr < -9.99999997475243e-7 ? null : 0 : Lr
        }
      }
      intersectsAxis(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (rr) {
          case "y": {
            const rr = (this.origin.y - Lr) / this.direction.y;
            return rr > 0 ? null : new sr.r(this.origin.x + this.direction.x * -rr, Lr, this.origin.z + this.direction.z * -rr)
          }
          case "x": {
            const rr = (this.origin.x - Lr) / this.direction.x;
            return rr > 0 ? null : new sr.r(Lr, this.origin.y + this.direction.y * -rr, this.origin.z + this.direction.z * -rr)
          }
          case "z": {
            const rr = (this.origin.z - Lr) / this.direction.z;
            return rr > 0 ? null : new sr.r(this.origin.x + this.direction.x * -rr, this.origin.y + this.direction.y * -rr, Lr)
          }
          default:
            return null
        }
      }
      xSr(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kr = arguments.length > 4 ? arguments[4] : void 0,
          Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const br = sr.k.Matrix[0];
        return rr.getWorldMatrix().invertToRef(br), this._tmpRay ? Nr.TransformToRef(this, br, this._tmpRay) : this._tmpRay = Nr.Transform(this, br), rr.intersects(this._tmpRay, Lr, tr, pr, Kr, Cr)
      }
      intersectsMeshes(rr, Lr, tr) {
        tr ? tr.length = 0 : tr = [];
        for (let pr = 0; pr < rr.length; pr++) {
          const sr = this.xSr(rr[pr], Lr);
          sr.hit && tr.push(sr)
        }
        return tr.sort(this._comparePickingInfo), tr
      }
      _comparePickingInfo(rr, Lr) {
        return rr.distance < Lr.distance ? -1 : rr.distance > Lr.distance ? 1 : 0
      }
      intersectionSegment(rr, Lr, tr) {
        const pr = this.origin,
          Kr = sr.k.ra[0],
          Cr = sr.k.ra[1],
          br = sr.k.ra[2],
          kr = sr.k.ra[3];
        Lr.subtractToRef(rr, Kr), this.direction.scaleToRef(Nr._Rayl, br), pr.addToRef(br, Cr), rr.subtractToRef(pr, kr);
        const Sr = sr.r.Dot(Kr, Kr),
          Rr = sr.r.Dot(Kr, br),
          yr = sr.r.Dot(br, br),
          qr = sr.r.Dot(Kr, kr),
          Br = sr.r.Dot(br, kr),
          ar = Sr * yr - Rr * Rr;
        let er, Zr, vr = ar,
          wr = ar;
        ar < Nr._Smallnum ? (er = 0, vr = 1, Zr = Br, wr = yr) : (er = Rr * Br - yr * qr, Zr = Sr * Br - Rr * qr, er < 0 ? (er = 0, Zr = Br, wr = yr) : er > vr && (er = vr, Zr = Br + Rr, wr = yr)), Zr < 0 ? (Zr = 0, -qr < 0 ? er = 0 : -qr > Sr ? er = vr : (er = -qr, vr = Sr)) : Zr > wr && (Zr = wr, -qr + Rr < 0 ? er = 0 : -qr + Rr > Sr ? er = vr : (er = -qr + Rr, vr = Sr));
        const xr = Math.abs(er) < Nr._Smallnum ? 0 : er / vr,
          jr = Math.abs(Zr) < Nr._Smallnum ? 0 : Zr / wr,
          gr = sr.k.ra[4];
        br.scaleToRef(jr, gr);
        const cr = sr.k.ra[5];
        Kr.scaleToRef(xr, cr), cr.addInPlace(kr);
        const lr = sr.k.ra[6];
        cr.subtractToRef(gr, lr);
        return jr > 0 && jr <= this.length && lr.lengthSquared() < tr * tr ? cr.length() : -1
      }
      update(rr, Lr, tr, pr, Kr, Cr, br) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Nr._RayDistant || (Nr._RayDistant = Nr.Zero()), Nr._RayDistant.unprojectRayToRef(rr, Lr, tr, pr, sr.c.IdentityReadOnly, Cr, br);
          const kr = sr.k.Matrix[0];
          Kr.invertToRef(kr), Nr.TransformToRef(Nr._RayDistant, kr, this)
        } else this.unprojectRayToRef(rr, Lr, tr, pr, Kr, Cr, br);
        return this
      }
      static Zero() {
        return new Nr(sr.r.Zero(), sr.r.Zero())
      }
      static CreateNew(rr, Lr, tr, pr, sr, Kr, Cr) {
        return Nr.Zero().update(rr, Lr, tr, pr, sr, Kr, Cr)
      }
      static CreateNewFromTo(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.c.IdentityReadOnly;
        const pr = new Nr(new sr.r(0, 0, 0), new sr.r(0, 0, 0));
        return Nr.CreateFromToToRef(rr, Lr, pr, tr)
      }
      static CreateFromToToRef(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sr.c.IdentityReadOnly;
        tr.origin.gJ(rr);
        const Kr = Lr.subtractToRef(rr, tr.direction),
          Cr = Math.sqrt(Kr.x * Kr.x + Kr.y * Kr.y + Kr.z * Kr.z);
        return tr.length = Cr, tr.direction.normalize(), Nr.TransformToRef(tr, pr, tr)
      }
      static Transform(rr, Lr) {
        const tr = new Nr(new sr.r(0, 0, 0), new sr.r(0, 0, 0));
        return Nr.TransformToRef(rr, Lr, tr), tr
      }
      static TransformToRef(rr, Lr, tr) {
        sr.r.TransformCoordinatesToRef(rr.origin, Lr, tr.origin), sr.r.TransformNormalToRef(rr.direction, Lr, tr.direction), tr.length = rr.length, tr.epsilon = rr.epsilon;
        const pr = tr.direction,
          Kr = pr.length();
        if (0 !== Kr && 1 !== Kr) {
          const rr = 1 / Kr;
          pr.x *= rr, pr.y *= rr, pr.z *= rr, tr.length *= Kr
        }
        return tr
      }
      unprojectRayToRef(rr, Lr, tr, pr, Kr, Cr, br) {
        const Sr = sr.k.Matrix[0];
        Kr.multiplyToRef(Cr, Sr), Sr.multiplyToRef(br, Sr), Sr.invert();
        const Rr = kr.c.LastCreatedEngine,
          Nr = sr.k.ra[0];
        Nr.x = rr / tr * 2 - 1, Nr.y = -(Lr / pr * 2 - 1), Nr.z = Rr?.GKr ? 1 : Rr?.isNDCHalfZRange ? 0 : -1;
        const yr = sr.k.ra[1].jtr(Nr.x, Nr.y, 1 - 1e-8),
          qr = sr.k.ra[2],
          Br = sr.k.ra[3];
        sr.r.TransformCoordinatesToRef(Nr, Sr, qr), sr.r.TransformCoordinatesToRef(yr, Sr, Br), this.origin.gJ(qr), Br.subtractToRef(qr, this.direction), this.direction.normalize()
      }
    }

    function yr(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Cr = Nr.Zero();
      return qr(rr, Lr, tr, pr, Cr, sr, Kr), Cr
    }

    function qr(rr, Lr, tr, pr, Kr, Cr) {
      let br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Sr = rr.zB();
      if (!Cr && !(Cr = rr.activeCamera) && !(Cr = rr.cameraToUseForPointers)) return rr;
      const Rr = Cr.viewport,
        Nr = Sr.getRenderHeight(),
        {
          x: yr,
          y: qr,
          width: Br,
          height: ar
        } = Rr.toGlobal(Sr.getRenderWidth(), Nr),
        er = 1 / Sr.getHardwareScalingLevel();
      return Lr = Lr * er - yr, tr = tr * er - (Nr - qr - ar), Kr.update(Lr, tr, Br, ar, pr || sr.c.IdentityReadOnly, br ? sr.c.IdentityReadOnly : Cr.getViewMatrix(), Cr.getProjectionMatrix(), kr), rr
    }

    function Br(rr, Lr, tr, pr) {
      const sr = Nr.Zero();
      return ar(rr, Lr, tr, sr, pr), sr
    }

    function ar(rr, Lr, tr, pr, Kr) {
      if (!br.e) return rr;
      const Cr = rr.zB();
      if (!Kr && !(Kr = rr.activeCamera) && !(Kr = rr.cameraToUseForPointers)) throw new Error("Active camera not set");
      const kr = Kr.viewport,
        Sr = Cr.getRenderHeight(),
        {
          x: Rr,
          y: Nr,
          width: yr,
          height: qr
        } = kr.toGlobal(Cr.getRenderWidth(), Sr),
        Br = sr.c.Identity(),
        ar = 1 / Cr.getHardwareScalingLevel();
      return Lr = Lr * ar - Rr, tr = tr * ar - (Sr - Nr - qr), pr.update(Lr, tr, yr, qr, Br, Br, Kr.getProjectionMatrix()), rr
    }

    function er(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      return Zr(rr, tr, pr, Lr(pr, tr.enableDistantPicking), sr, Kr, Cr, br)
    }

    function Zr(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      const kr = Lr.intersects(pr, sr, Cr, Kr, tr, br);
      return kr && kr.hit ? !sr && null != rr && kr.distance >= rr.distance ? null : kr : null
    }

    function vr(rr, Lr) {
      return "InstancedLinesMesh" === rr || "LinesMesh" === rr ? Lr.intersectionThreshold : 0
    }

    function wr(rr) {
      const Lr = rr.getClassName();
      if ("GreasedLineMesh" === Lr) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const tr = rr.rawBoundingInfo;
      return {
        rawBoundingInfo: tr,
        intersectionThreshold: tr ? vr(Lr, rr) : 0
      }
    }

    function xr(rr, Lr, tr, pr, sr) {
      const Kr = rr(tr, Lr.enableDistantPicking);
      return Kr.intersectsSphere(pr.sSr, sr) && Kr.intersectsBox(pr.boundingBox, sr) ? Kr : null
    }

    function jr(rr, Lr, tr, pr, Kr, Cr) {
      let kr = null;
      const Sr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
        Nr = rr.cameraToUseForPointers || rr.activeCamera,
        yr = Rr.internalPickerForMesh || er,
        qr = yr === er;
      for (let br = 0; br < rr.meshes.length; br++) {
        const Rr = rr.meshes[br];
        if (tr) {
          if (!tr(Rr, -1)) continue
        } else if (!Rr.isEnabled() || !Rr.isVisible || !Rr.ye) continue;
        const Br = Sr && Rr.isWorldMatrixCameraDependent(),
          ar = Rr.computeWorldMatrix(Br, Nr);
        if (Rr.hasThinInstances && Rr.ksr) {
          const rr = yr(kr, Lr, Rr, ar, !0, !0, Cr);
          if (rr) {
            if (Kr) return rr;
            const {
              rawBoundingInfo: br,
              intersectionThreshold: Sr
            } = wr(Rr), Nr = Rr._thinInstanceDataStorage.matrixData;
            if (Nr) {
              const rr = sr.k.Matrix[0],
                Br = sr.k.Matrix[1],
                er = Math.min(Rr.VLr, Nr.length >> 4);
              for (let vr = 0; vr < er; vr++) {
                if (tr && !tr(Rr, vr)) continue;
                sr.c.FromArrayToRef(Nr, vr << 4, rr), rr.multiplyToRef(ar, Br);
                const er = qr && br ? xr(Lr, Rr, Br, br, Sr) : null;
                if (qr && br && !er) continue;
                const wr = qr && er ? Zr(kr, Rr, Br, er, pr, Kr, Cr, !0) : yr(kr, Lr, Rr, Br, pr, Kr, Cr, !0);
                if (wr && (kr = wr, kr.thinInstanceIndex = vr, pr)) return kr
              }
            }
          }
        } else {
          const rr = yr(kr, Lr, Rr, ar, pr, Kr, Cr);
          if (rr && (kr = rr, pr)) return kr
        }
      }
      return kr || new br.e
    }

    function gr(rr, Lr, tr, pr) {
      if (!br.e) return null;
      const Kr = [],
        Cr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
        kr = rr.cameraToUseForPointers || rr.activeCamera,
        Sr = Rr.internalPickerForMesh || er,
        Nr = Sr === er;
      for (let br = 0; br < rr.meshes.length; br++) {
        const Rr = rr.meshes[br];
        if (tr) {
          if (!tr(Rr, -1)) continue
        } else if (!Rr.isEnabled() || !Rr.isVisible || !Rr.ye) continue;
        const yr = Cr && Rr.isWorldMatrixCameraDependent(),
          qr = Rr.computeWorldMatrix(yr, kr);
        if (Rr.hasThinInstances && Rr.ksr) {
          if (Sr(null, Lr, Rr, qr, !0, !0, pr)) {
            const {
              rawBoundingInfo: rr,
              intersectionThreshold: Cr
            } = wr(Rr), br = Rr._thinInstanceDataStorage.matrixData;
            if (br) {
              const kr = sr.k.Matrix[0],
                yr = sr.k.Matrix[1],
                Br = Math.min(Rr.VLr, br.length >> 4);
              for (let ar = 0; ar < Br; ar++) {
                if (tr && !tr(Rr, ar)) continue;
                sr.c.FromArrayToRef(br, ar << 4, kr), kr.multiplyToRef(qr, yr);
                const Br = Nr && rr ? xr(Lr, Rr, yr, rr, Cr) : null;
                if (Nr && rr && !Br) continue;
                const er = Nr && Br ? Zr(null, Rr, yr, Br, !1, !1, pr, !0) : Sr(null, Lr, Rr, yr, !1, !1, pr, !0);
                er && (er.thinInstanceIndex = ar, Kr.push(er))
              }
            }
          }
        } else {
          const rr = Sr(null, Lr, Rr, qr, !1, !1, pr);
          rr && Kr.push(rr)
        }
      }
      return Kr
    }

    function cr(rr, Lr, tr, pr, Kr, Cr) {
      if (!br.e) return null;
      const kr = jr(rr, (pr => (rr._tempPickingRay || (rr._tempPickingRay = Nr.Zero()), qr(rr, Lr, tr, pr, rr._tempPickingRay, Cr || null), rr._tempPickingRay)), pr, Kr, !0);
      return kr && (kr.ray = yr(rr, Lr, tr, sr.c.Identity(), Cr || null)), kr
    }

    function lr(rr, Lr, tr, pr, Kr, Cr, br) {
      const kr = jr(rr, ((pr, sr) => (rr._tempPickingRay || (rr._tempPickingRay = Nr.Zero()), qr(rr, Lr, tr, pr, rr._tempPickingRay, Cr || null, !1, sr), rr._tempPickingRay)), pr, Kr, !1, br);
      return kr && (kr.ray = yr(rr, Lr, tr, sr.c.Identity(), Cr || null)), kr
    }

    function fr(rr, Lr, tr, pr, Kr) {
      const Cr = jr(rr, (tr => (rr._pickWithRayInverseMatrix || (rr._pickWithRayInverseMatrix = sr.c.Identity()), tr.invertToRef(rr._pickWithRayInverseMatrix), rr._cachedRayForTransform || (rr._cachedRayForTransform = Nr.Zero()), Nr.TransformToRef(Lr, rr._pickWithRayInverseMatrix, rr._cachedRayForTransform), rr._cachedRayForTransform)), tr, pr, !1, Kr);
      return Cr && (Cr.ray = Lr), Cr
    }

    function ur(rr, Lr, tr, pr, sr, Kr) {
      return gr(rr, (pr => yr(rr, Lr, tr, pr, sr || null)), pr, Kr)
    }

    function Hr(rr, Lr, tr, pr) {
      return gr(rr, (tr => (rr._pickWithRayInverseMatrix || (rr._pickWithRayInverseMatrix = sr.c.Identity()), tr.invertToRef(rr._pickWithRayInverseMatrix), rr._cachedRayForTransform || (rr._cachedRayForTransform = Nr.Zero()), Nr.TransformToRef(Lr, rr._pickWithRayInverseMatrix, rr._cachedRayForTransform), rr._cachedRayForTransform)), tr, pr)
    }

    function Er(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        pr = arguments.length > 3 ? arguments[3] : void 0,
        Kr = arguments.length > 4 ? arguments[4] : void 0;
      pr || (pr = rr.getWorldMatrix()), Lr.length = tr, Kr ? Lr.origin.gJ(Kr) : Lr.origin.gJ(rr.position);
      const Cr = sr.k.ra[2];
      Cr.set(0, 0, rr._scene.useRightHandedSystem ? -1 : 1);
      const br = sr.k.ra[3];
      return sr.r.TransformNormalToRef(Cr, pr, br), sr.r.NormalizeToRef(br, Lr.direction), Lr
    }

    function Yr(rr, Lr) {
      Lr && (Lr.prototype.getForwardRay = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        return Er(this, new Nr(sr.r.Zero(), sr.r.Zero(), rr), rr, Lr, tr)
      }, Lr.prototype.getForwardRayToRef = function(rr) {
        return Er(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), rr && (Sr.c._IsPickingAvailable = !0, rr.prototype.createPickingRay = function(rr, Lr, tr, pr) {
        return yr(this, rr, Lr, tr, pr, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Nr._TmpVector3 = (0, Kr.d)(6, sr.r.Zero), Nr._RayDistant = Nr.Zero(), Nr._Smallnum = 1e-8, Nr._Rayl = 1e9
  },
  54843: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr.F
    });
    var pr = tr(42863),
      sr = tr(42982),
      Kr = tr(54847);
    let Cr = !1;
    Cr || (Cr = !0, (0, Kr.e)(pr.f, sr.d), pr.f.prototype.createPickingRayToRef = function(rr, Lr, tr, pr, sr) {
      let Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Kr.l)(this, rr, Lr, tr, pr, sr, Cr, br)
    }, pr.f.prototype.createPickingRayInCameraSpace = function(rr, Lr, tr) {
      return (0, Kr.k)(this, rr, Lr, tr)
    }, pr.f.prototype.createPickingRayInCameraSpaceToRef = function(rr, Lr, tr, pr) {
      return (0, Kr.i)(this, rr, Lr, tr, pr)
    }, pr.f.prototype.pickWithBoundingInfo = function(rr, Lr, tr, pr, sr) {
      return (0, Kr.x)(this, rr, Lr, tr, pr, sr)
    }, pr.f.prototype.iq = function(rr, Lr, tr, pr, sr, Cr) {
      let br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Kr.B)(this, rr, Lr, tr, pr, sr, Cr, br)
    }, pr.f.prototype.pickWithRay = function(rr, Lr, tr, pr) {
      return (0, Kr.z)(this, rr, Lr, tr, pr)
    }, pr.f.prototype.multiPick = function(rr, Lr, tr, pr, sr) {
      return (0, Kr.t)(this, rr, Lr, tr, pr, sr)
    }, pr.f.prototype.multiPickWithRay = function(rr, Lr, tr) {
      return (0, Kr.p)(this, rr, Lr, tr)
    })
  },
  54855: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(43042),
      br = tr(54862),
      kr = tr(42988),
      Sr = tr(39332);
    let Rr = (() => {
        var rr;
        let Lr, tr, kr, Sr, Rr, Nr, yr, qr, Br = br.e,
          ar = [],
          er = [],
          Zr = [],
          vr = [],
          wr = [],
          xr = [],
          jr = [],
          gr = [],
          cr = [],
          lr = [],
          fr = [],
          ur = [],
          Hr = [];
        return rr = class extends Br {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(rr) {
            this._shadowFrustumSize = rr, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(rr) {
            this._shadowOrthoScale = rr, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(rr) {
            this._orthoLeft = rr
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(rr) {
            this._orthoRight = rr
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(rr) {
            this._orthoTop = rr
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(rr) {
            this._orthoBottom = rr
          }
          constructor(rr, Lr, tr, sr) {
            super(rr, tr, sr), this._shadowFrustumSize = ((0, pr.j)(this, ar), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, pr.j)(this, er, !0), this.autoCalcShadowZBounds = ((0, pr.j)(this, Zr), (0, pr.j)(this, vr, !1)), this._orthoLeft = ((0, pr.j)(this, wr), (0, pr.j)(this, xr, Number.MAX_VALUE)), this._orthoRight = ((0, pr.j)(this, jr), (0, pr.j)(this, gr, Number.MIN_VALUE)), this._orthoTop = ((0, pr.j)(this, cr), (0, pr.j)(this, lr, Number.MIN_VALUE)), this._orthoBottom = ((0, pr.j)(this, fr), (0, pr.j)(this, ur, Number.MAX_VALUE)), (0, pr.j)(this, Hr), this.position = Lr.scale(-1), this.direction = Lr
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Cr.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(rr, Lr, tr) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(rr) : this._setDefaultAutoExtendShadowProjectionMatrix(rr, Lr, tr)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(rr) {
            const Lr = this.rM().activeCamera;
            Kr.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Lr ? Lr.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Lr ? Lr.maxZ : 1e4, rr, this.rM().zB().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(rr, Lr, tr) {
            const pr = this.rM().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const rr = Kr.r.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let pr = Number.MAX_VALUE,
                sr = -Number.MAX_VALUE;
              for (let Cr = 0; Cr < tr.length; Cr++) {
                const br = tr[Cr];
                if (!br) continue;
                const kr = br.YG().boundingBox;
                for (let tr = 0; tr < kr.vectorsWorld.length; tr++) Kr.r.TransformCoordinatesToRef(kr.vectorsWorld[tr], Lr, rr), rr.x < this._orthoLeft && (this._orthoLeft = rr.x), rr.y < this._orthoBottom && (this._orthoBottom = rr.y), rr.x > this._orthoRight && (this._orthoRight = rr.x), rr.y > this._orthoTop && (this._orthoTop = rr.y), this.autoCalcShadowZBounds && (rr.z < pr && (pr = rr.z), rr.z > sr && (sr = rr.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = pr, this._shadowMaxZ = sr)
            }
            const sr = this._orthoRight - this._orthoLeft,
              Cr = this._orthoTop - this._orthoBottom,
              br = void 0 !== this.shadowMinZ ? this.shadowMinZ : pr?.minZ || 0,
              kr = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : pr?.maxZ || 1e4,
              Sr = this.rM().zB().GKr;
            Kr.c.OrthoOffCenterLHToRef(this._orthoLeft - sr * this.shadowOrthoScale, this._orthoRight + sr * this.shadowOrthoScale, this._orthoBottom - Cr * this.shadowOrthoScale, this._orthoTop + Cr * this.shadowOrthoScale, Sr ? kr : br, Sr ? br : kr, rr, this.rM().zB().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(rr, Lr) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Lr), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Lr), this)
          }
          transferToNodeMaterialEffect(rr, Lr) {
            return this.computeTransformedInformation() ? (rr.setFloat3(Lr, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (rr.setFloat3(Lr, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(rr) {
            const Lr = this._scene.zB();
            return !Lr.GKr && Lr.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(rr) {
            const Lr = this._scene.zB();
            return Lr.GKr && Lr.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(rr, Lr) {
            rr["DIRLIGHT" + Lr] = !0
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Br[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)("orthoLeft")], Nr = [(0, sr.T)("orthoRight")], yr = [(0, sr.T)("orthoTop")], qr = [(0, sr.T)("orthoBottom")], (0, pr.h)(rr, null, Lr, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: rr => "shadowFrustumSize" in rr,
              get: rr => rr.shadowFrustumSize
            },
            metadata: Kr
          }, null, ar), (0, pr.h)(rr, null, tr, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "shadowOrthoScale" in rr,
              get: rr => rr.shadowOrthoScale
            },
            metadata: Kr
          }, null, ar), (0, pr.h)(null, null, kr, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoUpdateExtends" in rr,
              get: rr => rr.autoUpdateExtends,
              set: (rr, Lr) => {
                rr.autoUpdateExtends = Lr
              }
            },
            metadata: Kr
          }, er, Zr), (0, pr.h)(null, null, Sr, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoCalcShadowZBounds" in rr,
              get: rr => rr.autoCalcShadowZBounds,
              set: (rr, Lr) => {
                rr.autoCalcShadowZBounds = Lr
              }
            },
            metadata: Kr
          }, vr, wr), (0, pr.h)(null, null, Rr, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoLeft" in rr,
              get: rr => rr._orthoLeft,
              set: (rr, Lr) => {
                rr._orthoLeft = Lr
              }
            },
            metadata: Kr
          }, xr, jr), (0, pr.h)(null, null, Nr, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoRight" in rr,
              get: rr => rr._orthoRight,
              set: (rr, Lr) => {
                rr._orthoRight = Lr
              }
            },
            metadata: Kr
          }, gr, cr), (0, pr.h)(null, null, yr, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoTop" in rr,
              get: rr => rr._orthoTop,
              set: (rr, Lr) => {
                rr._orthoTop = Lr
              }
            },
            metadata: Kr
          }, lr, fr), (0, pr.h)(null, null, qr, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoBottom" in rr,
              get: rr => rr._orthoBottom,
              set: (rr, Lr) => {
                rr._orthoBottom = Lr
              }
            },
            metadata: Kr
          }, ur, Hr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Nr = !1;
    Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_1", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.DirectionalLight", Rr))
  },
  41056: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => Kr,
      e: () => Cr,
      g: () => br
    });
    var pr = tr(39406);
    class sr {
      constructor(rr, Lr, tr) {
        this.gradient = rr, this.color1 = Lr, this.color2 = tr
      }
      getColorToRef(rr) {
        this.color2 ? pr.f.LerpToRef(this.color1, this.color2, Math.random(), rr) : rr.gJ(this.color1)
      }
    }
    class Kr {
      constructor(rr, Lr) {
        this.gradient = rr, this.color = Lr
      }
    }
    class Cr {
      constructor(rr, Lr, tr) {
        this.gradient = rr, this.factor1 = Lr, this.factor2 = tr
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class br {
      static GetCurrentGradient(rr, Lr, tr) {
        if (Lr[0].gradient > rr) return void tr(Lr[0], Lr[0], 1);
        for (let sr = 0; sr < Lr.length - 1; sr++) {
          const pr = Lr[sr],
            Kr = Lr[sr + 1];
          if (rr >= pr.gradient && rr <= Kr.gradient) {
            return void tr(pr, Kr, (rr - pr.gradient) / (Kr.gradient - pr.gradient))
          }
        }
        const pr = Lr.length - 1;
        tr(Lr[pr], Lr[pr], 1)
      }
    }
  },
  41064: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(41024);
    class Cr {
      constructor() {
        this.direction1 = new pr.r(0, 1, 0), this.direction2 = new pr.r(0, 1, 0), this.minEmitBox = new pr.r(-.5, -.5, -.5), this.maxEmitBox = new pr.r(.5, .5, .5)
      }
      startDirectionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
          br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
          kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
        if (Kr) return Lr.x = Cr, Lr.y = br, void(Lr.z = kr);
        pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          br = (0, sr.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          kr = (0, sr.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Kr) return Lr.x = Cr, Lr.y = br, void(Lr.z = kr);
        pr.r.TransformCoordinatesFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      clone() {
        const rr = new Cr;
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2), rr.setVector3("minEmitBox", this.minEmitBox), rr.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(rr) {
        rr.addUniform("direction1", 3), rr.addUniform("direction2", 3), rr.addUniform("minEmitBox", 3), rr.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr.minEmitBox = this.minEmitBox.VKr(), rr.maxEmitBox = this.maxEmitBox.VKr(), rr
      }
      parse(rr) {
        pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2), pr.r.FromArrayToRef(rr.minEmitBox, 0, this.minEmitBox), pr.r.FromArrayToRef(rr.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41020: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Cr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(41024);
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = rr, this.height = Lr, this.radiusRange = tr, this.directionRandomizer = sr, this._tempVector = pr.r.Zero()
      }
      startDirectionFunction(rr, Lr, tr, Kr, Cr) {
        tr.position.subtractToRef(rr.getTranslation(), this._tempVector), this._tempVector.normalize(), pr.r.TransformNormalToRef(this._tempVector, Cr, this._tempVector);
        const br = (0, sr.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let kr = Math.atan2(this._tempVector.x, this._tempVector.z);
        kr += (0, sr.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = br, this._tempVector.x = Math.sin(kr), this._tempVector.z = Math.cos(kr), this._tempVector.normalize(), Kr ? Lr.gJ(this._tempVector) : pr.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(-this.height / 2, this.height / 2),
          br = (0, sr.RandomRange)(0, 2 * Math.PI),
          kr = (0, sr.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Sr = Math.sqrt(kr) * this.radius,
          Rr = Sr * Math.cos(br),
          Nr = Sr * Math.sin(br);
        Kr ? Lr.jtr(Rr, Cr, Nr) : pr.r.TransformCoordinatesFromFloatsToRef(Rr, Cr, Nr, rr, Lr)
      }
      clone() {
        const rr = new Cr(this.radius, this.directionRandomizer);
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.radius = this.radius, rr.height = this.height, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
      }
      parse(rr) {
        this.radius = rr.radius, this.height = rr.height, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
      }
    }
    class br extends Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new pr.r(0, 1, 0),
          Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new pr.r(0, 1, 0);
        super(rr, Lr, tr), this.direction1 = sr, this.direction2 = Kr
      }
      startDirectionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
          br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
          kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
        Kr ? Lr.jtr(Cr, br, kr) : pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      clone() {
        const rr = new br(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const rr = super.serialize();
        return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
      }
      parse(rr) {
        super.parse(rr), pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
  },
  54871: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => ML
    });
    var pr = tr(41056),
      sr = tr(39312),
      Kr = tr(39282),
      Cr = tr(42911),
      br = tr(54880),
      kr = tr(39303),
      Sr = tr(43063),
      Rr = tr(39406),
      Nr = tr(41064),
      yr = tr(41024),
      qr = tr(39319);
    class Br {
      constructor() {
        this.direction1 = new Kr.r(0, 1, 0), this.direction2 = new Kr.r(0, 1, 0)
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
          Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
          br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
        pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        pr ? Lr.jtr(0, 0, 0) : Kr.r.TransformCoordinatesFromFloatsToRef(0, 0, 0, rr, Lr)
      }
      clone() {
        const rr = new Br;
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
      }
      parse(rr) {
        Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class ar {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = rr, this.radiusRange = Lr, this.directionRandomizer = tr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = tr.position.subtract(rr.getTranslation()).normalize(),
          Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
          br = (0, qr.RandomRange)(0, this.directionRandomizer),
          kr = (0, qr.RandomRange)(0, this.directionRandomizer);
        sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        const sr = this.radius - (0, qr.RandomRange)(0, this.radius * this.radiusRange),
          Cr = (0, qr.RandomRange)(0, 1),
          br = (0, qr.RandomRange)(0, 2 * Math.PI),
          kr = Math.acos(2 * Cr - 1),
          Sr = sr * Math.cos(br) * Math.sin(kr),
          Rr = sr * Math.cos(kr),
          Nr = sr * Math.sin(br) * Math.sin(kr);
        pr ? Lr.jtr(Sr, Math.abs(Rr), Nr) : Kr.r.TransformCoordinatesFromFloatsToRef(Sr, Math.abs(Rr), Nr, rr, Lr)
      }
      clone() {
        const rr = new ar(this.radius, this.directionRandomizer);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.radius = this.radius, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
      }
      parse(rr) {
        this.radius = rr.radius, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
      }
    }
    class er {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = rr, this.radiusRange = Lr, this.directionRandomizer = tr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = tr.position.subtract(rr.getTranslation()).normalize(),
          Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
          br = (0, qr.RandomRange)(0, this.directionRandomizer),
          kr = (0, qr.RandomRange)(0, this.directionRandomizer);
        sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        const sr = this.radius - (0, qr.RandomRange)(0, this.radius * this.radiusRange),
          Cr = (0, qr.RandomRange)(0, 1),
          br = (0, qr.RandomRange)(0, 2 * Math.PI),
          kr = Math.acos(2 * Cr - 1),
          Sr = sr * Math.cos(br) * Math.sin(kr),
          Rr = sr * Math.cos(kr),
          Nr = sr * Math.sin(br) * Math.sin(kr);
        pr ? Lr.jtr(Sr, Rr, Nr) : Kr.r.TransformCoordinatesFromFloatsToRef(Sr, Rr, Nr, rr, Lr)
      }
      clone() {
        const rr = new er(this.radius, this.directionRandomizer);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.radius = this.radius, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
      }
      parse(rr) {
        this.radius = rr.radius, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
      }
    }
    class Zr extends er {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kr.r(0, 1, 0),
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0);
        super(rr), this.direction1 = Lr, this.direction2 = tr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
          Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
          br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
        pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
      }
      clone() {
        const rr = new Zr(this.radius, this.direction1, this.direction2);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("radiusRange", this.radiusRange), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("radiusRange", 1), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const rr = super.serialize();
        return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
      }
      parse(rr) {
        super.parse(rr), Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    var vr = tr(41020);
    class wr {
      get radius() {
        return this._radius
      }
      set radius(rr) {
        this._radius = rr, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(rr) {
        this._angle = rr, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = tr, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Lr, this.radius = rr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = tr.position.subtract(rr.getTranslation()).normalize(),
          Cr = (0, qr.RandomRange)(0, this.directionRandomizer),
          br = (0, qr.RandomRange)(0, this.directionRandomizer),
          kr = (0, qr.RandomRange)(0, this.directionRandomizer);
        sr.x += Cr, sr.y += br, sr.z += kr, sr.normalize(), pr ? Lr.gJ(sr) : Kr.r.TransformNormalFromFloatsToRef(sr.x, sr.y, sr.z, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        const sr = (0, qr.RandomRange)(0, 2 * Math.PI);
        let Cr;
        this.emitFromSpawnPointOnly ? Cr = 1e-4 : (Cr = (0, qr.RandomRange)(0, this.heightRange), Cr = 1 - Cr * Cr);
        let br = this._radius - (0, qr.RandomRange)(0, this._radius * this.radiusRange);
        br *= Cr;
        const kr = br * Math.sin(sr),
          Sr = br * Math.cos(sr),
          Rr = Cr * this._height;
        if (pr) return Lr.x = kr, Lr.y = Rr, void(Lr.z = Sr);
        Kr.r.TransformCoordinatesFromFloatsToRef(kr, Rr, Sr, rr, Lr)
      }
      clone() {
        const rr = new wr(this._radius, this._angle, this.directionRandomizer);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat2("radius", this._radius, this.radiusRange), rr.setFloat("coneAngle", this._angle), rr.setFloat2("height", this._height, this.heightRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 2), rr.addUniform("coneAngle", 1), rr.addUniform("height", 2), rr.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let rr = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (rr += "\n#define CONEEMITTERSPAWNPOINT"), rr
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.radius = this._radius, rr.angle = this._angle, rr.directionRandomizer = this.directionRandomizer, rr.radiusRange = this.radiusRange, rr.heightRange = this.heightRange, rr.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, rr
      }
      parse(rr) {
        this.radius = rr.radius, this.angle = rr.angle, this.directionRandomizer = rr.directionRandomizer, this.radiusRange = void 0 !== rr.radiusRange ? rr.radiusRange : 1, this.heightRange = void 0 !== rr.heightRange ? rr.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== rr.emitFromSpawnPointOnly && rr.emitFromSpawnPointOnly
      }
    }
    class xr extends wr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0),
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0);
        super(rr, Lr), this.direction1 = tr, this.direction2 = pr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
          Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
          br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
        pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
      }
      clone() {
        const rr = new xr(this.radius, this.angle, this.direction1, this.direction2);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        super.applyToShader(rr), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        super.buildUniformLayout(rr), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const rr = super.serialize();
        return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
      }
      parse(rr) {
        super.parse(rr), Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class jr {
      get mesh() {
        return this._mesh
      }
      set mesh(rr) {
        this._mesh !== rr && (this._mesh = rr, rr ? (this._indices = rr.zKr(), this._positions = rr.getVerticesData(Cr.m.PositionKind), this._normals = rr.getVerticesData(Cr.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Kr.r.Zero(), this._mesh = null, this.direction1 = new Kr.r(0, 1, 0), this.direction2 = new Kr.r(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = rr
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        if (this.useMeshNormalsForDirection && this._normals) return void Kr.r.TransformNormalToRef(this._storedNormal, rr, Lr);
        const sr = (0, qr.RandomRange)(this.direction1.x, this.direction2.x),
          Cr = (0, qr.RandomRange)(this.direction1.y, this.direction2.y),
          br = (0, qr.RandomRange)(this.direction1.z, this.direction2.z);
        pr ? Lr.jtr(sr, Cr, br) : Kr.r.TransformNormalFromFloatsToRef(sr, Cr, br, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        if (!this._indices || !this._positions) return;
        const sr = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Cr = Math.random(),
          br = Math.random() * (1 - Cr),
          kr = 1 - Cr - br,
          Sr = this._indices[sr],
          Rr = this._indices[sr + 1],
          Nr = this._indices[sr + 2],
          yr = Kr.k.ra[0],
          qr = Kr.k.ra[1],
          Br = Kr.k.ra[2],
          ar = Kr.k.ra[3];
        Kr.r.FromArrayToRef(this._positions, 3 * Sr, yr), Kr.r.FromArrayToRef(this._positions, 3 * Rr, qr), Kr.r.FromArrayToRef(this._positions, 3 * Nr, Br), ar.x = Cr * yr.x + br * qr.x + kr * Br.x, ar.y = Cr * yr.y + br * qr.y + kr * Br.y, ar.z = Cr * yr.z + br * qr.z + kr * Br.z, pr ? Lr.jtr(ar.x, ar.y, ar.z) : Kr.r.TransformCoordinatesFromFloatsToRef(ar.x, ar.y, ar.z, rr, Lr), this.useMeshNormalsForDirection && this._normals && (Kr.r.FromArrayToRef(this._normals, 3 * Sr, yr), Kr.r.FromArrayToRef(this._normals, 3 * Rr, qr), Kr.r.FromArrayToRef(this._normals, 3 * Nr, Br), this._storedNormal.x = Cr * yr.x + br * qr.x + kr * Br.x, this._storedNormal.y = Cr * yr.y + br * qr.y + kr * Br.y, this._storedNormal.z = Cr * yr.z + br * qr.z + kr * Br.z)
      }
      clone() {
        const rr = new jr(this.mesh);
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr.meshId = this.mesh?.id, rr.useMeshNormalsForDirection = this.useMeshNormalsForDirection, rr
      }
      parse(rr, Lr) {
        Kr.r.FromArrayToRef(rr.direction1, 0, this.direction1), Kr.r.FromArrayToRef(rr.direction2, 0, this.direction2), rr.meshId && Lr && (this.mesh = Lr.getLastMeshById(rr.meshId)), this.useMeshNormalsForDirection = rr.useMeshNormalsForDirection
      }
    }
    class gr {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(rr) {
        this._targetStopDuration !== rr && (this._targetStopDuration = rr)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(rr) {
        this._noiseTexture !== rr && (this._noiseTexture = rr, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(rr) {
        this._attractors.push(rr)
      }
      removeAttractor(rr) {
        const Lr = this._attractors.indexOf(rr); - 1 !== Lr && this._attractors.splice(Lr, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(rr) {
        this._animationSheetEnabled !== rr && (this._animationSheetEnabled = rr)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(rr) {
        this._isAnimationSheetEnabled != rr && (this._isAnimationSheetEnabled = rr, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(rr) {
        this._useLogarithmicDepth = rr && this.rM().zB().getCaps().fragmentDepthSupported
      }
      rM() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(rr) {
        switch (rr) {
          case gr.BLENDMODE_MULTIPLYADD:
            return;
          case gr.BLENDMODE_ADD:
            rr = 1;
            break;
          case gr.BLENDMODE_ONEONE:
            rr = 6;
            break;
          case gr.BLENDMODE_STANDARD:
            rr = 2;
            break;
          case gr.BLENDMODE_MULTIPLY:
            rr = 4;
            break;
          case gr.BLENDMODE_SUBTRACT:
            rr = 3
        }
        this._engine.setAlphaMode(rr)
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
      addEmitRateGradient(rr, Lr, tr) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, rr, Lr, tr), this
      }
      removeEmitRateGradient(rr) {
        return this._removeFactorGradient(this._emitRateGradients, rr), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Kr.r.Zero()
      }
      set direction1(rr) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = rr)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Kr.r.Zero()
      }
      set direction2(rr) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = rr)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Kr.r.Zero()
      }
      set minEmitBox(rr) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = rr)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Kr.r.Zero()
      }
      set maxEmitBox(rr) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = rr)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(rr) {
        this._billboardMode !== rr && (this._billboardMode = rr, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(rr) {
        this._isBillboardBased !== rr && (this._isBillboardBased = rr, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(rr) {
        this._attachImageProcessingConfiguration(rr)
      }
      _attachImageProcessingConfiguration(rr) {
        rr !== this._imageProcessingConfiguration && (!rr && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = rr)
      }
      _reset() {}
      _addFactorGradient(rr, Lr, tr, sr) {
        const Kr = new pr.e(Lr, tr, sr);
        rr.push(Kr), rr.sort(((rr, Lr) => rr.gradient < Lr.gradient ? -1 : rr.gradient > Lr.gradient ? 1 : 0))
      }
      _removeFactorGradient(rr, Lr) {
        if (!rr) return;
        let tr = 0;
        for (const pr of rr) {
          if (pr.gradient === Lr) {
            rr.splice(tr, 1);
            break
          }
          tr++
        }
      }
      _removeGradientAndTexture(rr, Lr, tr) {
        if (!Lr) return this;
        let pr = 0;
        for (const sr of Lr) {
          if (sr.gradient === rr) {
            Lr.splice(pr, 1);
            break
          }
          pr++
        }
        return tr && tr.dispose(), this
      }
      constructor(rr) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Kr.r.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Kr.r(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = gr.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Kr.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Kr.r(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Kr.r.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Rr.f(1, 1, 1, 1), this.color2 = new Rr.f(1, 1, 1, 1), this.colorDead = new Rr.f(0, 0, 0, 1), this.textureMask = new Rr.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Sr.c, this.id = rr, this.name = rr
      }
      createPointEmitter(rr, Lr) {
        const tr = function(rr, Lr) {
          const tr = new Br;
          return tr.direction1 = rr, tr.direction2 = Lr, tr
        }(rr, Lr);
        return this.particleEmitterType = tr, tr
      }
      createHemisphericEmitter() {
        const rr = function() {
          return new ar(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = rr, rr
      }
      createSphereEmitter() {
        const rr = function() {
          return new er(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = rr, rr
      }
      createDirectedSphereEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kr.r(0, 1, 0),
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0);
          return new Zr(rr, Lr, tr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Kr.r(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createCylinderEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new vr.g(rr, Lr, tr, pr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = rr, rr
      }
      createDirectedCylinderEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0),
            sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Kr.r(0, 1, 0);
          return new vr.e(rr, Lr, tr, pr, sr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Kr.r(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createConeEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new wr(rr, Lr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = rr, rr
      }
      createDirectedConeEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0),
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0);
          return new xr(rr, Lr, tr, pr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Kr.r(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Kr.r(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createBoxEmitter(rr, Lr, tr, pr) {
        const sr = new Nr.e;
        return this.particleEmitterType = sr, this.direction1 = rr, this.direction2 = Lr, this.minEmitBox = tr, this.maxEmitBox = pr, sr
      }
      createMeshEmitter() {
        const rr = function() {
          return new jr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = rr, rr
      }
    }
    gr.BLENDMODE_ONEONE = 0, gr.BLENDMODE_STANDARD = 1, gr.BLENDMODE_ADD = 2, gr.BLENDMODE_MULTIPLY = 3, gr.BLENDMODE_MULTIPLYADD = 4, gr.BLENDMODE_SUBTRACT = -1;
    class cr {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Rr.f(0, 0, 0, 0), this.currentColor2 = new Rr.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Kr.r.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class lr {
      constructor(rr) {
        this.particleSystem = rr, this.position = Kr.r.Zero(), this.direction = Kr.r.Zero(), this.color = new Rr.f(0, 0, 0, 0), this.colorStep = new Rr.f(0, 0, 0, 0), this.initialColor = new Rr.f(0, 0, 0, 0), this.colorDead = new Rr.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Kr.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new cr, this.id = lr._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let rr = this.age,
          Lr = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Lr ? (Lr = 1, rr = this._properties.randomCellOffset) : rr += this._properties.randomCellOffset);
        const tr = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let pr;
        pr = this._properties.initialSpriteCellLoop ? (0, qr.Clamp)(rr * Lr % this.lifeTime / this.lifeTime) : (0, qr.Clamp)(rr * Lr / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + pr * tr | 0
      }
      _inheritParticleInfoToSubEmitter(rr) {
        if (rr.particleSystem.emitter.position) {
          const Lr = rr.particleSystem.emitter;
          if (Lr.position.gJ(this.position), rr.inheritDirection) {
            const rr = Kr.k.ra[0];
            this.direction.normalizeToRef(rr), Lr.setDirection(rr, 0, Math.PI / 2)
          }
        } else {
          rr.particleSystem.emitter.gJ(this.position)
        }
        this.direction.scaleToRef(rr.inheritedVelocityAmount / 2, Kr.k.ra[0]), rr.particleSystem._inheritedVelocityOffset.gJ(Kr.k.ra[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const rr of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(rr)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = lr._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(rr) {
        rr.position.gJ(this.position), this._properties.initialDirection ? rr._properties.initialDirection ? rr._properties.initialDirection.gJ(this._properties.initialDirection) : rr._properties.initialDirection = this._properties.initialDirection.clone() : rr._properties.initialDirection = null, rr.direction.gJ(this.direction), this._properties.localPosition && (rr._properties.localPosition ? rr._properties.localPosition.gJ(this._properties.localPosition) : rr._properties.localPosition = this._properties.localPosition.clone()), rr.color.gJ(this.color), rr.colorStep.gJ(this.colorStep), rr.initialColor.gJ(this.initialColor), rr.colorDead.gJ(this.colorDead), rr.lifeTime = this.lifeTime, rr.age = this.age, rr._properties.randomCellOffset = this._properties.randomCellOffset, rr.size = this.size, rr.scale.gJ(this.scale), rr.angle = this.angle, rr.angularSpeed = this.angularSpeed, rr.particleSystem = this.particleSystem, rr.cellIndex = this.cellIndex, rr.id = this.id, rr._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (rr._properties.currentColorGradient = this._properties.currentColorGradient, rr._properties.currentColor1.gJ(this._properties.currentColor1), rr._properties.currentColor2.gJ(this._properties.currentColor2)), this._properties.currentSizeGradient && (rr._properties.currentSizeGradient = this._properties.currentSizeGradient, rr._properties.currentSize1 = this._properties.currentSize1, rr._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (rr._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, rr._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, rr._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (rr._properties.currentVelocityGradient = this._properties.currentVelocityGradient, rr._properties.currentVelocity1 = this._properties.currentVelocity1, rr._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (rr._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, rr._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, rr._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (rr._properties.currentDragGradient = this._properties.currentDragGradient, rr._properties.currentDrag1 = this._properties.currentDrag1, rr._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (rr._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, rr._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, rr._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (rr.remapData && this.remapData ? rr.remapData.gJ(this.remapData) : rr.remapData = new Kr.u(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2 ? (rr._properties.randomNoiseCoordinates1.gJ(this._properties.randomNoiseCoordinates1), rr._properties.randomNoiseCoordinates2.gJ(this._properties.randomNoiseCoordinates2)) : (rr._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), rr._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), rr.metadata = this.metadata
      }
    }
    lr._Count = 0;
    var fr = tr(43699);
    class ur {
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
      constructor(rr, Lr, tr, pr) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Lr, this.dN = rr, this._scene = tr, this._host = pr, this._activeTargets = [], Lr._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            CC: this._getCorrectLoopMode()
          }, this._animation.dataType === fr.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Kr.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const rr = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, rr)
        }
        if (this.dN instanceof Array) {
          let rr = 0;
          for (const Lr of this.dN) this._preparePath(Lr, rr), this._getOriginalValues(rr), rr++;
          this._targetIsArray = !0
        } else this._preparePath(this.dN), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const sr = Lr.getEvents();
        if (sr && sr.length > 0)
          for (const Kr of sr) this._events.push(Kr._clone());
        this._enableBlending = rr && rr.animationPropertiesOverride ? rr.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this._animation.targetPropertyPath;
        if (tr.length > 1) {
          let pr = rr;
          for (let rr = 0; rr < tr.length - 1; rr++) {
            const Lr = tr[rr];
            if (pr = pr[Lr], void 0 === pr) throw new Error(`Invalid property (${Lr}) in property path (${tr.join(".")})`)
          }
          this._targetPath = tr[tr.length - 1], this._activeTargets[Lr] = pr
        } else this._targetPath = tr[0], this._activeTargets[Lr] = rr;
        if (void 0 === this._activeTargets[Lr][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${tr.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.dN instanceof Array) {
            let rr = 0;
            for (const Lr of this.dN) void 0 !== this._originalValue[rr] && this._setValue(Lr, this._activeTargets[rr], this._originalValue[rr], -1, rr), rr++
          } else void 0 !== this._originalValue[0] && this._setValue(this.dN, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let rr = 0; rr < this._events.length; rr++) this._events[rr].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const rr = this._animation.runtimeAnimations.indexOf(this);
        rr > -1 && this._animation.runtimeAnimations.splice(rr, 1)
      }
      setValue(rr, Lr) {
        if (this._targetIsArray)
          for (let tr = 0; tr < this.dN.length; tr++) {
            const pr = this.dN[tr];
            this._setValue(pr, this._activeTargets[tr], rr, Lr, tr)
          } else this._setValue(this.dN, this._directTarget, rr, Lr, 0)
      }
      _getOriginalValues() {
        let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const tr = this._activeTargets[Lr];
        if (fr.c.InheritOriginalValueFromActiveAnimations) {
          const rr = this._scene._activeAnimatables;
          for (let pr = 0; pr < rr.length; pr++) {
            const sr = rr[pr]._runtimeAnimations;
            for (let rr = 0; rr < sr.length; rr++) {
              const pr = sr[rr];
              if (pr !== this && pr._targetPath === this._targetPath)
                for (let rr = 0; rr < pr._activeTargets.length; rr++)
                  if (pr._activeTargets[rr] === tr && void 0 !== pr._originalValue[rr]) return void(pr._originalValue[rr] && pr._originalValue[rr].clone ? this._originalValue[Lr] = pr._originalValue[rr].clone() : this._originalValue[Lr] = pr._originalValue[rr])
            }
          }
        }
        rr = tr.getLocalMatrix && "_matrix" === this._targetPath ? tr.getLocalMatrix() : tr[this._targetPath], rr && rr.clone ? this._originalValue[Lr] = rr.clone() : this._originalValue[Lr] = rr
      }
      _registerTargetForLateAnimationBinding(rr, Lr) {
        const tr = rr.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(tr), tr._lateAnimationHolders || (tr._lateAnimationHolders = {}), tr._lateAnimationHolders[rr.targetPath] || (tr._lateAnimationHolders[rr.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Lr
        }), rr.isAdditive ? (tr._lateAnimationHolders[rr.targetPath].additiveAnimations.push(rr), tr._lateAnimationHolders[rr.targetPath].totalAdditiveWeight += rr.weight) : (tr._lateAnimationHolders[rr.targetPath].animations.push(rr), tr._lateAnimationHolders[rr.targetPath].totalWeight += rr.weight)
      }
      _setValue(rr, Lr, tr, pr, sr) {
        const Cr = this._scene._animationWrites,
          br = this._scene._animationWriteCount++;
        let kr = Cr[br];
        if (kr || (kr = Cr[br] = {
            runtimeAnimation: this,
            target: rr,
            weight: pr,
            additive: !1,
            blendingFactor: 1,
            Te: !1
          }), kr.runtimeAnimation = this, kr.target = rr, kr.weight = pr, kr.additive = this.isAdditive, kr.Te = !1, this._currentActiveTarget = Lr, this._weight = pr, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const rr = Lr[this._targetPath];
            rr.clone ? this._originalBlendValue = rr.clone() : this._originalBlendValue = rr
          }
          this._originalBlendValue.m ? fr.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Kr.c.DecomposeLerpToRef(this._originalBlendValue, tr, this._blendingFactor, this._currentValue) : this._currentValue = Kr.c.DecomposeLerp(this._originalBlendValue, tr, this._blendingFactor) : this._currentValue ? Kr.c.LerpToRef(this._originalBlendValue, tr, this._blendingFactor, this._currentValue) : this._currentValue = Kr.c.Lerp(this._originalBlendValue, tr, this._blendingFactor) : this._currentValue = fr.c._UniversalLerp(this._originalBlendValue, tr, this._blendingFactor);
          const pr = rr && rr.animationPropertiesOverride ? rr.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          kr.blendingFactor = this._blendingFactor, this._blendingFactor += pr
        } else kr.blendingFactor = 1, this._currentValue ? this._currentValue.gJ ? this._currentValue.gJ(tr) : this._currentValue = tr : this._currentValue = tr?.clone ? tr.clone() : tr; - 1 !== pr ? this._registerTargetForLateAnimationBinding(this, this._originalValue[sr]) : this._animationState.CC === fr.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[sr], Lr[this._targetPath]) : Lr[this._targetPath] = this._originalValue[sr] + this._currentValue : Lr[this._targetPath] = this._currentValue, rr.Zsr && rr.Zsr(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.dN && this.dN.animationPropertiesOverride) {
          return "MorphTarget" === this.dN.getClassName?.() && null == this.dN._animationPropertiesOverride ? this._animation.CC : this.dN.animationPropertiesOverride.CC
        }
        return this._animation.CC
      }
      goToFrame(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const tr = this._animation.getKeys();
        rr < tr[0].frame ? rr = tr[0].frame : rr > tr[tr.length - 1].frame && (rr = tr[tr.length - 1].frame);
        const pr = this._events;
        if (pr.length)
          for (let Kr = 0; Kr < pr.length; Kr++) pr[Kr].onlyOnce || (pr[Kr].isDone = pr[Kr].frame < rr);
        this._currentFrame = rr;
        const sr = this._animation._interpolate(rr, this._animationState);
        this.setValue(sr, Lr)
      }
      _prepareForSpeedRatioChange(rr) {
        const Lr = this._previousElapsedTime * (this._animation.framePerSecond * rr) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Lr
      }
      animate(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Cr = this._animation,
          br = Cr.targetPropertyPath;
        if (!br || br.length < 1) return this._stopped = !0, !1;
        let kr, Sr = !0;
        const Rr = this._events;
        let Nr;
        if (this._coreRuntimeAnimation) Nr = tr - Lr, kr = this._coreRuntimeAnimation.currentFrame, this._currentFrame = kr, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Kr;
          (Lr < this._minFrame || Lr > this._maxFrame) && (Lr = this._minFrame), (tr < this._minFrame || tr > this._maxFrame) && (tr = this._maxFrame), Nr = tr - Lr;
          let br = rr * (Cr.framePerSecond * sr) / 1e3 + this._absoluteFrameOffset,
            yr = 0,
            qr = !1;
          const Br = pr && this._animationState.CC === fr.c.ANIMATIONLOOPMODE_YOYO;
          if (Br) {
            const rr = (br - Lr) / Nr,
              tr = Math.sin(rr * Math.PI);
            br = Math.abs(tr) * Nr + Lr;
            const pr = tr >= 0 ? 1 : -1;
            this._yoyoDirection !== pr && (qr = !0), this._yoyoDirection = pr
          }
          if (this._previousElapsedTime = rr, this._previousAbsoluteFrame = br, !pr && tr >= Lr && (br >= Nr && sr > 0 || br <= 0 && sr < 0)) Sr = !1, yr = Cr.evaluate(tr);
          else if (!pr && Lr >= tr && (br <= Nr && sr < 0 || br >= 0 && sr > 0)) Sr = !1, yr = Cr.evaluate(Lr);
          else if (this._animationState.CC !== fr.c.ANIMATIONLOOPMODE_CYCLE) {
            const rr = tr.toString() + Lr.toString();
            if (!this._offsetsCache[rr]) {
              this._animationState.repeatCount = 0, this._animationState.CC = fr.c.ANIMATIONLOOPMODE_CYCLE;
              const pr = Cr._interpolate(Lr, this._animationState),
                sr = Cr._interpolate(tr, this._animationState);
              switch (this._animationState.CC = this._getCorrectLoopMode(), Cr.dataType) {
                case fr.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[rr] = sr - pr;
                  break;
                case fr.c.ANIMATIONTYPE_QUATERNION:
                case fr.c.ANIMATIONTYPE_VECTOR3:
                case fr.c.ANIMATIONTYPE_VECTOR2:
                case fr.c.ANIMATIONTYPE_SIZE:
                case fr.c.ANIMATIONTYPE_COLOR3:
                case fr.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[rr] = sr.subtract(pr)
              }
              this._highLimitsCache[rr] = sr
            }
            yr = this._highLimitsCache[rr], Kr = this._offsetsCache[rr]
          }
          if (void 0 === Kr) switch (Cr.dataType) {
            case fr.c.ANIMATIONTYPE_FLOAT:
              Kr = 0;
              break;
            case fr.c.ANIMATIONTYPE_QUATERNION:
              Kr = fr.q;
              break;
            case fr.c.ANIMATIONTYPE_VECTOR3:
              Kr = fr.w;
              break;
            case fr.c.ANIMATIONTYPE_VECTOR2:
              Kr = fr.v;
              break;
            case fr.c.ANIMATIONTYPE_SIZE:
              Kr = fr.r;
              break;
            case fr.c.ANIMATIONTYPE_COLOR3:
              Kr = fr.j;
              break;
            case fr.c.ANIMATIONTYPE_COLOR4:
              Kr = fr.m
          }
          const ar = this._host ? this._host.syncRoot : null;
          let er, Zr = this._playbackFrames,
            vr = !1;
          if (ar) {
            const rr = ar.toFrame - ar.fromFrame,
              tr = ar.masterFrame,
              pr = (tr - ar.fromFrame) / rr;
            kr = Lr + Nr * pr;
            const sr = ar.getAnimations()[0];
            if (sr && 0 !== rr) {
              const rr = Nr * pr,
                Lr = sr._playbackTo - sr._playbackFrom;
              if (0 !== Lr && sr._playbackFrom <= ar.fromFrame && sr._playbackTo >= ar.toFrame) {
                Zr = Nr * Math.round((sr._playbackFrames - (sr._currentFrame - sr._playbackFrom)) / Lr) + rr
              } else vr = (tr - this._playbackSyncMasterFrame) * (sr._playbackFrames - this._playbackSyncMasterPlayed) < 0, Zr = rr;
              vr = vr || sr._playbackJumped, this._playbackSyncMasterPlayed = sr._playbackFrames, this._playbackSyncMasterFrame = tr
            }
          } else kr = br > 0 && Lr > tr || br < 0 && Lr < tr ? Sr && 0 !== Nr ? tr + br % Nr : Lr : Sr && 0 !== Nr ? Lr + br % Nr : tr;
          if (!Br && (sr > 0 && this.currentFrame > kr || sr < 0 && this.currentFrame < kr) || Br && qr) {
            this._onLoop();
            for (let rr = 0; rr < Rr.length; rr++) Rr[rr].onlyOnce || (Rr[rr].isDone = !1);
            this._animationState.key = sr > 0 ? 0 : Cr.getKeys().length - 1
          }
          if (this._currentFrame = kr, this._animationState.repeatCount = 0 === Nr ? 0 : br / Nr | 0, this._animationState.highLimitValue = yr, this._animationState.offsetValue = Kr, this._playbackFrom = Lr, this._playbackTo = tr, this._playbackJumped = vr, this._playbackSyncRoot = ar, ar) er = Zr;
          else if (Sr) er = Br ? kr === Lr && br === tr ? Nr : kr - Lr : br;
          else {
            const rr = 0 !== Nr ? Math.floor(this._playbackFrames / Nr) : 0;
            er = (kr === tr ? rr + 1 : rr) * Nr
          }
          this._playbackFrames = er, this._playbackProgress = this._animationState.CC === fr.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Nr : er
        }
        const yr = Cr._interpolate(kr, this._animationState);
        if (this.setValue(yr, Kr), Rr.length)
          for (let qr = 0; qr < Rr.length; qr++)
            if (Nr >= 0 && kr >= Rr[qr].frame && Rr[qr].frame >= Lr || Nr < 0 && kr <= Rr[qr].frame && Rr[qr].frame <= Lr) {
              const rr = Rr[qr];
              rr.isDone || (rr.onlyOnce && (Rr.splice(qr, 1), qr--), rr.isDone = !0, rr.action(kr))
            } return Sr || (this._stopped = !0), Sr
      }
    }
    var Hr = tr(42683);
    class Er {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(rr) {
        this._weight = -1 !== rr ? Math.min(Math.max(rr, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(rr) {
        for (let Lr = 0; Lr < this._runtimeAnimations.length; Lr++) {
          this._runtimeAnimations[Lr]._prepareForSpeedRatioChange(rr)
        }
        this._speedRatio = rr, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          br = arguments.length > 6 ? arguments[6] : void 0,
          kr = arguments.length > 7 ? arguments[7] : void 0,
          Sr = arguments.length > 8 ? arguments[8] : void 0,
          Rr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Lr, this.fromFrame = tr, this.toFrame = pr, this.loopAnimation = Kr, this.onAnimationEnd = br, this.onAnimationLoop = Sr, this.isAdditive = Rr, this.playOrder = Nr, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.oN = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new sr.c, this.onAnimationLoopObservable = new sr.c, this._scene = rr, kr && this.appendAnimations(Lr, kr), this._speedRatio = Cr, rr._activeAnimatables.push(this)
      }
      syncWith(rr) {
        if (this._syncRoot = rr, rr) {
          const rr = this._scene._activeAnimatables.indexOf(this);
          rr > -1 && (this._scene._activeAnimatables.splice(rr, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(rr, Lr) {
        for (let tr = 0; tr < Lr.length; tr++) {
          const pr = Lr[tr],
            sr = new ur(rr, pr, this._scene, this);
          sr._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(sr)
        }
      }
      getAnimationByTargetProperty(rr) {
        const Lr = this._runtimeAnimations;
        for (let tr = 0; tr < Lr.length; tr++)
          if (Lr[tr].animation.targetProperty === rr) return Lr[tr].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(rr) {
        const Lr = this._runtimeAnimations;
        for (let tr = 0; tr < Lr.length; tr++)
          if (Lr[tr].animation.targetProperty === rr) return Lr[tr];
        return null
      }
      reset() {
        const rr = this._runtimeAnimations;
        for (let Lr = 0; Lr < rr.length; Lr++) rr[Lr].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(rr) {
        const Lr = this._runtimeAnimations;
        for (let tr = 0; tr < Lr.length; tr++) Lr[tr].animation.enableBlending = !0, Lr[tr].animation.blendingSpeed = rr
      }
      disableBlending() {
        const rr = this._runtimeAnimations;
        for (let Lr = 0; Lr < rr.length; Lr++) rr[Lr].animation.enableBlending = !1
      }
      goToFrame(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this._runtimeAnimations;
        if (tr[0]) {
          const Lr = tr[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? tr[0].currentFrame;
          const pr = 0 === this.speedRatio ? 0 : (rr - this._frameToSyncFromJump) / Lr * 1e3 / this.speedRatio;
          this._manualJumpDelay = -pr
        }
        for (let pr = 0; pr < tr.length; pr++) tr[pr].goToFrame(rr, Lr ? this._weight : -1);
        this._goToFrame = rr
      }
      get paused() {
        return this.oN
      }
      pause() {
        this.oN || (this.oN = !0)
      }
      restart() {
        this.oN = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (rr || Lr) {
          const sr = this._scene._activeAnimatables.indexOf(this);
          if (sr > -1) {
            const Kr = this._runtimeAnimations;
            for (let tr = Kr.length - 1; tr >= 0; tr--) {
              const pr = Kr[tr];
              rr && pr.animation.name != rr || (Lr && !Lr(pr.target) || (pr.dispose(), Kr.splice(tr, 1)))
            }
            0 == Kr.length && (tr || this._scene._activeAnimatables.splice(sr, 1), pr || this._raiseOnAnimationEnd())
          }
        } else {
          const rr = this._scene._activeAnimatables.indexOf(this);
          if (rr > -1) {
            tr || this._scene._activeAnimatables.splice(rr, 1);
            const Lr = this._runtimeAnimations;
            for (let rr = 0; rr < Lr.length; rr++) Lr[rr].dispose();
            this._runtimeAnimations.length = 0, pr || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((rr => {
          this.onAnimationEndObservable.add((() => {
            rr(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(rr) {
        if (this.oN) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = rr), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = rr, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += rr - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Er.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Lr = !1;
        const tr = this._runtimeAnimations;
        let pr;
        for (pr = 0; pr < tr.length; pr++) {
          const sr = tr[pr].animate(rr - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Lr = Lr || sr
        }
        if (this.animationStarted = Lr, !Lr) {
          if (this.disposeOnEnd)
            for (pr = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(pr, 1), pr = 0; pr < tr.length; pr++) tr[pr].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Lr
      }
    }

    function Yr(rr) {
      if (0 === rr.totalWeight && 0 === rr.totalAdditiveWeight) return rr.originalValue;
      let Lr = 1;
      const tr = Kr.k.ra[0],
        pr = Kr.k.ra[1],
        sr = Kr.k.Quaternion[0];
      let Cr = 0;
      const br = rr.animations[0],
        kr = rr.originalValue;
      let Sr, Rr = !1;
      if (rr.totalWeight < 1) Sr = 1 - rr.totalWeight, kr.decompose(pr, sr, tr);
      else {
        if (Cr = 1, Lr = rr.totalWeight, Sr = br.weight / Lr, 1 == Sr) {
          if (!rr.totalAdditiveWeight) return br.currentValue;
          Rr = !0
        }
        br.currentValue.decompose(pr, sr, tr)
      }
      if (!Rr) {
        pr.scaleInPlace(Sr), tr.scaleInPlace(Sr), sr.scaleInPlace(Sr);
        for (let br = Cr; br < rr.animations.length; br++) {
          const Cr = rr.animations[br];
          if (0 === Cr.weight) continue;
          Sr = Cr.weight / Lr;
          const kr = Kr.k.ra[2],
            Rr = Kr.k.ra[3],
            Nr = Kr.k.Quaternion[1];
          Cr.currentValue.decompose(Rr, Nr, kr), Rr.scaleAndAddToRef(Sr, pr), Nr.scaleAndAddToRef(Kr.e.Dot(sr, Nr) > 0 ? Sr : -Sr, sr), kr.scaleAndAddToRef(Sr, tr)
        }
        sr.normalize()
      }
      for (let yr = 0; yr < rr.additiveAnimations.length; yr++) {
        const Lr = rr.additiveAnimations[yr];
        if (0 === Lr.weight) continue;
        const Cr = Kr.k.ra[2],
          br = Kr.k.ra[3],
          kr = Kr.k.Quaternion[1];
        Lr.currentValue.decompose(br, kr, Cr), br.multiplyToRef(pr, br), Kr.r.LerpToRef(pr, br, Lr.weight, pr), sr.multiplyToRef(kr, kr), Kr.e.SlerpToRef(sr, kr, Lr.weight, sr), Cr.scaleAndAddToRef(Lr.weight, tr)
      }
      const Nr = br ? br._animationState.workValue : Kr.k.Matrix[0].clone();
      return Kr.c.ComposeToRef(pr, sr, tr, Nr), Nr
    }

    function Fr(rr, Lr) {
      if (0 === rr.totalWeight && 0 === rr.totalAdditiveWeight) return Lr;
      const tr = rr.animations[0],
        pr = rr.originalValue;
      let sr = Lr;
      if (0 === rr.totalWeight && rr.totalAdditiveWeight > 0) sr.gJ(pr);
      else if (1 === rr.animations.length) {
        if (Kr.e.SlerpToRef(pr, tr.currentValue, Math.min(1, rr.totalWeight), sr), 0 === rr.totalAdditiveWeight) return sr
      } else if (rr.animations.length > 1) {
        let tr, Cr, br = 1;
        if (rr.totalWeight < 1) {
          const Lr = 1 - rr.totalWeight;
          tr = [], Cr = [], tr.push(pr), Cr.push(Lr)
        } else {
          if (2 === rr.animations.length && (Kr.e.SlerpToRef(rr.animations[0].currentValue, rr.animations[1].currentValue, rr.animations[1].weight / rr.totalWeight, Lr), 0 === rr.totalAdditiveWeight)) return Lr;
          tr = [], Cr = [], br = rr.totalWeight
        }
        for (let Lr = 0; Lr < rr.animations.length; Lr++) {
          const pr = rr.animations[Lr];
          tr.push(pr.currentValue), Cr.push(pr.weight / br)
        }
        let kr = 0;
        for (let rr = 0; rr < tr.length;) rr ? (kr += Cr[rr], Kr.e.SlerpToRef(sr, tr[rr], Cr[rr] / kr, sr), rr++) : (Kr.e.SlerpToRef(tr[rr], tr[rr + 1], Cr[rr + 1] / (Cr[rr] + Cr[rr + 1]), Lr), sr = Lr, kr = Cr[rr] + Cr[rr + 1], rr += 2)
      }
      for (let Cr = 0; Cr < rr.additiveAnimations.length; Cr++) {
        const Lr = rr.additiveAnimations[Cr];
        0 !== Lr.weight && (sr.multiplyToRef(Lr.currentValue, Kr.k.Quaternion[0]), Kr.e.SlerpToRef(sr, Kr.k.Quaternion[0], Lr.weight, sr))
      }
      return sr
    }

    function ir(rr, Lr) {
      Lr && (Lr.prototype.copyAnimationRange = function(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new fr.c(this.name, "_matrix", rr.animations[0].framePerSecond, fr.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Kr = rr.animations[0].getRange(Lr);
        if (!Kr) return !1;
        const Cr = Kr.from,
          br = Kr.to,
          kr = rr.animations[0].getKeys(),
          Sr = rr.length,
          Rr = rr.getParent(),
          Nr = this.getParent(),
          yr = pr && Rr && Sr && this.length && Sr !== this.length,
          qr = yr && Nr && Rr ? Nr.length / Rr.length : 1,
          Br = pr && !Nr && sr && (1 !== sr.x || 1 !== sr.y || 1 !== sr.z),
          ar = this.animations[0].getKeys();
        let er, Zr, vr;
        for (let wr = 0, xr = kr.length; wr < xr; wr++) er = kr[wr], er.frame >= Cr && er.frame <= br && (pr ? (vr = er.value.clone(), yr ? (Zr = vr.getTranslation(), vr.setTranslation(Zr.scaleInPlace(qr))) : Br && sr ? (Zr = vr.getTranslation(), vr.setTranslation(Zr.multiplyInPlace(sr))) : vr = er.value) : vr = er.value, ar.push({
          frame: er.frame + tr,
          value: vr
        }));
        return this.animations[0].createRange(Lr, Cr + tr, br + tr), !0
      }), rr && (rr.prototype._animate = function(rr) {
        const Lr = this._animationWrites,
          tr = this._animationWriteCount;
        let pr = 0;
        for (let Kr = this._animationStepWriteCount; Kr < tr; Kr++) {
          const rr = Lr[Kr];
          rr.Te && -1 === rr.weight || (rr.Te = !0, Lr[Kr] = Lr[pr], Lr[pr] = rr, pr++)
        }
        for (let Kr = pr; Kr < tr; Kr++) {
          const rr = Lr[Kr];
          rr.runtimeAnimation = null, rr.target = null
        }
        if (this._animationWriteCount = pr, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const sr = Hr.b.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = sr
        }
        this.deltaTime = void 0 !== rr ? rr : this.useConstantAnimationDeltaTime ? 16 : (sr - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = sr;
        const Cr = this._activeAnimatables;
        if (0 === Cr.length) return;
        this._animationTime += this.deltaTime;
        const br = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Kr = 0; Kr < Cr.length; Kr++) {
          const rr = Cr[Kr];
          !rr._animate(br) && rr.disposeOnEnd && Kr--
        }! function(rr) {
          if (rr._registeredForLateAnimationBindings.length) {
            for (let Lr = 0; Lr < rr._registeredForLateAnimationBindings.length; Lr++) {
              const tr = rr._registeredForLateAnimationBindings.data[Lr];
              for (const rr in tr._lateAnimationHolders) {
                const Lr = tr._lateAnimationHolders[rr],
                  pr = Lr.animations[0],
                  sr = Lr.originalValue;
                if (void 0 === sr || null === sr) continue;
                const Cr = fr.c.AllowMatrixDecomposeForInterpolation && sr.m;
                let br = tr[rr];
                if (Cr) br = Yr(Lr);
                else if (void 0 !== sr.w) br = Fr(Lr, br || Kr.e.Identity());
                else {
                  let rr = 0,
                    tr = 1;
                  const Kr = pr && pr._animationState.CC === fr.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Lr.totalWeight < 1) br = Kr ? sr.clone ? sr.clone() : sr : pr && sr.scale ? sr.scale(1 - Lr.totalWeight) : pr ? sr * (1 - Lr.totalWeight) : sr.clone ? sr.clone() : sr;
                  else if (pr) {
                    tr = Lr.totalWeight;
                    const Cr = pr.weight / tr;
                    br = 1 !== Cr ? pr.currentValue.scale ? pr.currentValue.scale(Cr) : pr.currentValue * Cr : (Lr.animations.length > 1 || Lr.additiveAnimations.length > 0) && pr.currentValue.clone ? pr.currentValue.clone() : pr.currentValue, Kr && (br.addToRef ? br.addToRef(sr, br) : br += sr), rr = 1
                  }
                  for (let pr = rr; pr < Lr.animations.length; pr++) {
                    const rr = Lr.animations[pr],
                      sr = rr.weight / tr;
                    sr && (rr.currentValue.scaleAndAddToRef ? rr.currentValue.scaleAndAddToRef(sr, br) : br += rr.currentValue * sr)
                  }
                  for (let pr = 0; pr < Lr.additiveAnimations.length; pr++) {
                    const rr = Lr.additiveAnimations[pr],
                      tr = rr.weight;
                    tr && (rr.currentValue.scaleAndAddToRef ? rr.currentValue.scaleAndAddToRef(tr, br) : br += rr.currentValue * tr)
                  }
                }
                tr[rr] = br
              }
              tr._lateAnimationHolders = {}
            }
            rr._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, rr.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((rr, Lr) => rr.playOrder - Lr.playOrder))
      }, rr.prototype.beginWeightedAnimation = function(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 ? arguments[7] : void 0,
          kr = arguments.length > 8 ? arguments[8] : void 0,
          Sr = arguments.length > 9 ? arguments[9] : void 0,
          Rr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Nr = this.beginAnimation(rr, Lr, tr, sr, Kr, Cr, br, !1, kr, Sr, Rr);
        return Nr.weight = pr, Nr
      }, rr.prototype.beginAnimation = function(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kr = arguments.length > 8 ? arguments[8] : void 0,
          Sr = arguments.length > 9 ? arguments[9] : void 0,
          Rr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (sr < 0) {
          const rr = Lr;
          Lr = tr, tr = rr, sr = -sr
        }
        Lr > tr && (sr = -sr), br && this.stopAnimation(rr, void 0, kr), Cr || (Cr = new Er(this, rr, Lr, tr, pr, sr, Kr, void 0, Sr, Rr));
        const Nr = !kr || kr(rr);
        if (rr.animations && Nr && Cr.appendAnimations(rr, rr.animations), rr.getAnimatables) {
          const Rr = rr.getAnimatables();
          for (let rr = 0; rr < Rr.length; rr++) this.beginAnimation(Rr[rr], Lr, tr, pr, sr, Kr, Cr, br, kr, Sr)
        }
        return Cr.reset(), Cr
      }, rr.prototype.beginHierarchyAnimation = function(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 ? arguments[7] : void 0,
          kr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Sr = arguments.length > 9 ? arguments[9] : void 0,
          Rr = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Nr = rr.getDescendants(Lr),
          yr = [];
        yr.push(this.beginAnimation(rr, tr, pr, sr, Kr, Cr, br, kr, Sr, void 0, Rr));
        for (const qr of Nr) yr.push(this.beginAnimation(qr, tr, pr, sr, Kr, Cr, br, kr, Sr, void 0, Rr));
        return yr
      }, rr.prototype.beginDirectAnimation = function(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Kr < 0) {
          const rr = tr;
          tr = pr, pr = rr, Kr = -Kr
        }
        tr > pr && (Kr = -Kr);
        return new Er(this, rr, tr, pr, sr, Kr, arguments.length > 6 ? arguments[6] : void 0, Lr, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, rr.prototype.beginDirectHierarchyAnimation = function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        let Sr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Rr = rr.getDescendants(Lr),
          Nr = [];
        Nr.push(this.beginDirectAnimation(rr, tr, pr, sr, Kr, Cr, br, kr, Sr));
        for (const yr of Rr) Nr.push(this.beginDirectAnimation(yr, tr, pr, sr, Kr, Cr, br, kr, Sr));
        return Nr
      }, rr.prototype.getAnimatableByTarget = function(rr) {
        for (let Lr = 0; Lr < this._activeAnimatables.length; Lr++)
          if (this._activeAnimatables[Lr].target === rr) return this._activeAnimatables[Lr];
        return null
      }, rr.prototype.getAllAnimatablesByTarget = function(rr) {
        const Lr = [];
        for (let tr = 0; tr < this._activeAnimatables.length; tr++) this._activeAnimatables[tr].target === rr && Lr.push(this._activeAnimatables[tr]);
        return Lr
      }, rr.prototype.stopAnimation = function(rr, Lr, tr) {
        const pr = this.getAllAnimatablesByTarget(rr);
        for (const sr of pr) sr.stop(Lr, tr)
      }, rr.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let rr = 0; rr < this._activeAnimatables.length; rr++) this._activeAnimatables[rr].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const rr of this.animationGroups) rr.stop()
      })
    }
    Er.ProcessPausedAnimatables = !1;
    var nr, Dr = tr(39296),
      Tr = tr(42988),
      Jr = tr(42666);
    class Wr extends Tr.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(rr) {
        (rr.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.gJ(rr), this._markAsDirtyAndDecompose())
      }
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(rr, Lr.rM(), !1), this.name = rr, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Lr, this._localMatrix = pr?.clone() ?? Kr.c.Identity(), this._restMatrix = sr ?? this._localMatrix.clone(), this._bindMatrix = Cr ?? this._localMatrix.clone(), this._index = br, this._absoluteMatrix = new Kr.c, this._absoluteBindMatrix = new Kr.c, this._absoluteInverseBindMatrix = new Kr.c, this._finalMatrix = new Kr.c, Lr.bones.push(this), this.setParent(tr, !1), this._updateAbsoluteBindMatrices()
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
      set parent(rr) {
        this.setParent(rr)
      }
      setParent(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== rr) {
          if (this.parent) {
            const rr = this.parent.children.indexOf(this); - 1 !== rr && this.parent.children.splice(rr, 1)
          }
          this._parentNode = rr, this.parent && this.parent.children.push(this), Lr && this._updateAbsoluteBindMatrices(), this.Zsr()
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
      setRestMatrix(rr) {
        this._restMatrix.gJ(rr)
      }
      setRestPose(rr) {
        this.setRestMatrix(rr)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(rr) {
        this.Ctr(rr)
      }
      setBindPose(rr) {
        this.setBindMatrix(rr)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const rr = Kr.k.ra[0],
            Lr = Kr.k.Quaternion[0],
            tr = Kr.k.ra[1];
          this.getRestMatrix().decompose(rr, Lr, tr), this._linkedTransformNode.position.gJ(tr), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Kr.e.Identity(), this._linkedTransformNode.rotationQuaternion.gJ(Lr), this._linkedTransformNode.JN.gJ(rr)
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
      linkTransformNode(rr) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = rr, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.Epr
      }
      set position(rr) {
        this._decompose(), this.Epr.gJ(rr), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(rr) {
        this.setRotation(rr)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(rr) {
        this.setRotationQuaternion(rr)
      }
      get JN() {
        return this.getScale()
      }
      set JN(rr) {
        this.setScale(rr)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Kr.r.Zero(), this._localRotation = Kr.e.Zero(), this.Epr = Kr.r.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.Epr))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Kr.c.ComposeToRef(this._localScaling, this._localRotation, this.Epr, this._localMatrix)) : this._needToCompose = !1)
      }
      Ctr(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.gJ(rr), Lr && this._updateAbsoluteBindMatrices(), tr ? this._matrix = rr : this.Zsr()
      }
      _updateAbsoluteBindMatrices(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (rr || (rr = this._bindMatrix), this.parent ? rr.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.gJ(rr), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Lr)
          for (let tr = 0; tr < this.children.length; tr++) this.children[tr]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      Zsr() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.Zsr(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.Zsr(), this._needToDecompose = !0
      }
      _updatePosition(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sr = this.getLocalMatrix();
        if (0 == Lr) pr ? (sr.addAtIndex(12, rr.x), sr.addAtIndex(13, rr.y), sr.addAtIndex(14, rr.z)) : sr.setTranslationFromFloats(rr.x, rr.y, rr.z);
        else {
          const Lr = Wr._TmpMats[0],
            Cr = Wr._TmpVecs[0];
          this.parent ? (Lr.gJ(this.parent.getAbsoluteMatrix()), tr && Lr.multiplyToRef(tr.getWorldMatrix(), Lr)) : Kr.c.IdentityToRef(Lr), pr && Lr.setTranslationFromFloats(0, 0, 0), Lr.invert(), Kr.r.TransformCoordinatesToRef(rr, Lr, Cr), pr ? (sr.addAtIndex(12, Cr.x), sr.addAtIndex(13, Cr.y), sr.addAtIndex(14, Cr.z)) : sr.setTranslationFromFloats(Cr.x, Cr.y, Cr.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(rr, Lr, tr, !0)
      }
      setPosition(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(rr, Lr, tr, !1)
      }
      setAbsolutePosition(rr, Lr) {
        this.setPosition(rr, 1, Lr)
      }
      scale(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sr = this.getLocalMatrix(),
          Cr = Wr._TmpMats[0];
        Kr.c.ScalingToRef(rr, Lr, tr, Cr), Cr.multiplyToRef(sr, sr), Cr.invert();
        for (const Kr of this.children) {
          const pr = Kr.getLocalMatrix();
          pr.multiplyToRef(Cr, pr), pr.multiplyAtIndex(12, rr), pr.multiplyAtIndex(13, Lr), pr.multiplyAtIndex(14, tr), Kr._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), pr)
          for (const Kr of this.children) Kr.scale(rr, Lr, tr, pr)
      }
      setScale(rr) {
        this._decompose(), this._localScaling.gJ(rr), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(rr) {
        this._decompose(), rr.gJ(this._localScaling)
      }
      setYawPitchRoll(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === pr) {
          const Cr = Wr._TmpQuat;
          return Kr.e.RotationYawPitchRollToRef(rr, Lr, tr, Cr), void this.setRotationQuaternion(Cr, pr, sr)
        }
        const Cr = Wr._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Cr, sr)) return;
        const br = Wr._TmpMats[1];
        Kr.c.RotationYawPitchRollToRef(rr, Lr, tr, br), Cr.multiplyToRef(br, br), this._rotateWithMatrix(br, pr, sr)
      }
      rotate(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        const sr = Wr._TmpMats[0];
        sr.setTranslationFromFloats(0, 0, 0), Kr.c.RotationAxisToRef(rr, Lr, sr), this._rotateWithMatrix(sr, tr, pr)
      }
      setAxisAngle(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === tr) {
          const sr = Wr._TmpQuat;
          return Kr.e.RotationAxisToRef(rr, Lr, sr), void this.setRotationQuaternion(sr, tr, pr)
        }
        const sr = Wr._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(sr, pr)) return;
        const Cr = Wr._TmpMats[1];
        Kr.c.RotationAxisToRef(rr, Lr, Cr), sr.multiplyToRef(Cr, Cr), this._rotateWithMatrix(Cr, tr, pr)
      }
      setRotation(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(rr.y, rr.x, rr.z, Lr, tr)
      }
      setRotationQuaternion(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Lr) return this._decompose(), this._localRotation.gJ(rr), void this._markAsDirtyAndCompose();
        const pr = Wr._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pr, tr)) return;
        const sr = Wr._TmpMats[1];
        Kr.c.FromQuaternionToRef(rr, sr), pr.multiplyToRef(sr, sr), this._rotateWithMatrix(sr, Lr, tr)
      }
      setRotationMatrix(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Lr) {
          const pr = Wr._TmpQuat;
          return Kr.e.FromRotationMatrixToRef(rr, pr), void this.setRotationQuaternion(pr, Lr, tr)
        }
        const pr = Wr._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(pr, tr)) return;
        const sr = Wr._TmpMats[1];
        sr.gJ(rr), pr.multiplyToRef(rr, sr), this._rotateWithMatrix(sr, Lr, tr)
      }
      _rotateWithMatrix(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = this.getLocalMatrix(),
          sr = pr.m[12],
          Kr = pr.m[13],
          Cr = pr.m[14],
          br = this.getParent(),
          kr = Wr._TmpMats[3],
          Sr = Wr._TmpMats[4];
        br && 1 == Lr ? (tr ? (kr.gJ(tr.getWorldMatrix()), br.getAbsoluteMatrix().multiplyToRef(kr, kr)) : kr.gJ(br.getAbsoluteMatrix()), Sr.gJ(kr), Sr.invert(), pr.multiplyToRef(kr, pr), pr.multiplyToRef(rr, pr), pr.multiplyToRef(Sr, pr)) : 1 == Lr && tr ? (kr.gJ(tr.getWorldMatrix()), Sr.gJ(kr), Sr.invert(), pr.multiplyToRef(kr, pr), pr.multiplyToRef(rr, pr), pr.multiplyToRef(Sr, pr)) : pr.multiplyToRef(rr, pr), pr.setTranslationFromFloats(sr, Kr, Cr), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(rr, Lr) {
        const tr = Wr._TmpMats[2];
        return rr.gJ(this.getAbsoluteMatrix()), Lr ? (rr.multiplyToRef(Lr.getWorldMatrix(), rr), Kr.c.ScalingToRef(Lr.JN.x, Lr.JN.y, Lr.JN.z, tr)) : Kr.c.IdentityToRef(tr), rr.invert(), !isNaN(rr.m[0]) && (tr.multiplyAtIndex(0, this._scalingDeterminant), rr.multiplyToRef(tr, rr), !0)
      }
      ZH() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.r.Zero();
        return this.getPositionToRef(rr, Lr, tr), tr
      }
      getPositionToRef() {
        let rr = arguments.length > 1 ? arguments[1] : void 0,
          Lr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const rr = this.getLocalMatrix();
          Lr.x = rr.m[12], Lr.y = rr.m[13], Lr.z = rr.m[14]
        } else {
          const tr = Wr._TmpMats[0].gJ(this.getAbsoluteMatrix());
          rr && tr.multiplyToRef(rr.getWorldMatrix(), tr), Lr.x = tr.m[12], Lr.y = tr.m[13], Lr.z = tr.m[14]
        }
      }
      getAbsolutePosition() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Lr = Kr.r.Zero();
        return this.getPositionToRef(1, rr, Lr), Lr
      }
      getAbsolutePositionToRef(rr, Lr) {
        this.getPositionToRef(1, rr, Lr)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.gJ(this._localMatrix);
          const rr = this._skeleton.getPoseMatrix();
          rr && this._absoluteMatrix.multiplyToRef(rr, this._absoluteMatrix)
        }
        const rr = this.children,
          Lr = rr.length;
        for (let tr = 0; tr < Lr; tr++) rr[tr].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      xrr(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.r.Zero();
        return this.getDirectionToRef(rr, Lr, tr), tr
      }
      getDirectionToRef(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = Wr._TmpMats[0].gJ(this.getAbsoluteMatrix());
        Lr && pr.multiplyToRef(Lr.getWorldMatrix(), pr), Kr.r.TransformNormalToRef(rr, pr, tr), tr.normalize()
      }
      getRotation() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.r.Zero();
        return this.getRotationToRef(rr, Lr, tr), tr
      }
      getRotationToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = Wr._TmpQuat;
        this.getRotationQuaternionToRef(rr, Lr, pr), pr.toEulerAnglesToRef(tr)
      }
      getRotationQuaternion() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.e.Identity();
        return this.getRotationQuaternionToRef(rr, Lr, tr), tr
      }
      getRotationQuaternionToRef() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Lr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Lr.gJ(this._localRotation);
        else {
          const tr = Wr._TmpMats[0],
            pr = this.getAbsoluteMatrix();
          rr ? pr.multiplyToRef(rr.getWorldMatrix(), tr) : tr.gJ(pr), tr.multiplyAtIndex(0, this._scalingDeterminant), tr.multiplyAtIndex(1, this._scalingDeterminant), tr.multiplyAtIndex(2, this._scalingDeterminant), tr.decompose(void 0, Lr, void 0)
        }
      }
      getRotationMatrix() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 ? arguments[1] : void 0;
        const tr = Kr.c.Identity();
        return this.getRotationMatrixToRef(rr, Lr, tr), tr
      }
      getRotationMatrixToRef() {
        let rr = arguments.length > 1 ? arguments[1] : void 0,
          Lr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Lr);
        else {
          const tr = Wr._TmpMats[0],
            pr = this.getAbsoluteMatrix();
          rr ? pr.multiplyToRef(rr.getWorldMatrix(), tr) : tr.gJ(pr), tr.multiplyAtIndex(0, this._scalingDeterminant), tr.multiplyAtIndex(1, this._scalingDeterminant), tr.multiplyAtIndex(2, this._scalingDeterminant), tr.getRotationMatrixToRef(Lr)
        }
      }
      getAbsolutePositionFromLocal(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.r.Zero();
        return this.getAbsolutePositionFromLocalToRef(rr, Lr, tr), tr
      }
      getAbsolutePositionFromLocalToRef(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = Wr._TmpMats[0].gJ(this.getAbsoluteMatrix());
        Lr && pr.multiplyToRef(Lr.getWorldMatrix(), pr), Kr.r.TransformCoordinatesToRef(rr, pr, tr)
      }
      getLocalPositionFromAbsolute(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const tr = Kr.r.Zero();
        return this.getLocalPositionFromAbsoluteToRef(rr, Lr, tr), tr
      }
      getLocalPositionFromAbsoluteToRef(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = Wr._TmpMats[0].gJ(this.getAbsoluteMatrix());
        Lr && pr.multiplyToRef(Lr.getWorldMatrix(), pr), pr.invert(), Kr.r.TransformCoordinatesToRef(rr, pr, tr)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const rr = this._skeleton.bones.indexOf(this);
        if (-1 !== rr && this._skeleton.bones.splice(rr, 1), this._parentNode && this._parentNode.children) {
          const rr = this._parentNode.children,
            Lr = rr.indexOf(this); - 1 !== Lr && rr.splice(Lr, 1)
        }
        super.dispose()
      }
    }
    Wr._TmpVecs = (0, Dr.d)(2, Kr.r.Zero), Wr._TmpQuat = Kr.e.Identity(), Wr._TmpMats = (0, Dr.d)(5, Kr.c.Identity), (nr = Wr.prototype).copyAnimationRange ?? (nr.copyAnimationRange = (0, Jr.h)("Bone", "copyAnimationRange"));
    var Pr = tr(42863);
    let or = !1;
    var Or = tr(42742),
      Ar = tr(43106),
      dr = tr(43117),
      Ir = tr(43108),
      Xr = tr(42897);

    function Mr(rr, Lr) {
      const tr = (0, qr.RandomRange)(0, 1);
      Rr.f.LerpToRef(Lr.color1, Lr.color2, tr, rr.color)
    }

    function hr(rr, Lr) {
      Lr.colorDead.subtractToRef(rr.color, Lr._colorDiff), Lr._colorDiff.scaleToRef(1 / rr.lifeTime, rr.colorStep)
    }

    function mr(rr, Lr) {
      rr._properties.currentColorGradient = Lr._colorGradients[0], rr._properties.currentColorGradient.getColorToRef(rr.color), rr._properties.currentColor1.gJ(rr.color), Lr._colorGradients.length > 1 ? Lr._colorGradients[1].getColorToRef(rr._properties.currentColor2) : rr._properties.currentColor2.gJ(rr.color)
    }

    function Gr(rr, Lr) {
      const tr = Lr._colorGradients;
      pr.g.GetCurrentGradient(Lr._ratio, tr, ((Lr, tr, pr) => {
        Lr !== rr._properties.currentColorGradient && (rr._properties.currentColor1.gJ(rr._properties.currentColor2), tr.getColorToRef(rr._properties.currentColor2), rr._properties.currentColorGradient = Lr), Rr.f.LerpToRef(rr._properties.currentColor1, rr._properties.currentColor2, pr, rr.color), rr.color.a < 0 && (rr.color.a = 0)
      }))
    }

    function Qr(rr, Lr) {
      rr.colorStep.scaleToRef(Lr._scaledUpdateSpeed, Lr._scaledColorStep), rr.color.addInPlace(Lr._scaledColorStep), rr.color.a < 0 && (rr.color.a = 0)
    }

    function Vr(rr, Lr) {
      pr.g.GetCurrentGradient(Lr._ratio, Lr._angularSpeedGradients, ((Lr, tr, pr) => {
        Lr !== rr._properties.currentAngularSpeedGradient && (rr._properties.currentAngularSpeed1 = rr._properties.currentAngularSpeed2, rr._properties.currentAngularSpeed2 = tr.getFactor(), rr._properties.currentAngularSpeedGradient = Lr), rr.angularSpeed = (0, qr.Lerp)(rr._properties.currentAngularSpeed1, rr._properties.currentAngularSpeed2, pr)
      }))
    }

    function zr(rr, Lr) {
      rr.angle += rr.angularSpeed * Lr._scaledUpdateSpeed
    }

    function Ur(rr, Lr) {
      Lr.particleEmitterType.startDirectionFunction(Lr._emitterWorldMatrix, rr.direction, rr, Lr.isLocal, Lr._emitterInverseWorldMatrix)
    }

    function rL(rr, Lr) {
      Lr.startDirectionFunction(Lr._emitterWorldMatrix, rr.direction, rr, Lr.isLocal)
    }

    function LL(rr, Lr) {
      rr._properties.currentVelocityGradient = Lr._velocityGradients[0], rr._properties.currentVelocity1 = rr._properties.currentVelocityGradient.getFactor(), Lr._velocityGradients.length > 1 ? rr._properties.currentVelocity2 = Lr._velocityGradients[1].getFactor() : rr._properties.currentVelocity2 = rr._properties.currentVelocity1
    }

    function tL(rr, Lr) {
      rr._properties.currentLimitVelocityGradient = Lr._limitVelocityGradients[0], rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocityGradient.getFactor(), Lr._limitVelocityGradients.length > 1 ? rr._properties.currentLimitVelocity2 = Lr._limitVelocityGradients[1].getFactor() : rr._properties.currentLimitVelocity2 = rr._properties.currentLimitVelocity1
    }

    function pL(rr, Lr) {
      pr.g.GetCurrentGradient(Lr._ratio, Lr._velocityGradients, ((Lr, tr, pr) => {
        Lr !== rr._properties.currentVelocityGradient && (rr._properties.currentVelocity1 = rr._properties.currentVelocity2, rr._properties.currentVelocity2 = tr.getFactor(), rr._properties.currentVelocityGradient = Lr), rr._properties.directionScale *= (0, qr.Lerp)(rr._properties.currentVelocity1, rr._properties.currentVelocity2, pr)
      }))
    }

    function sL(rr, Lr) {
      pr.g.GetCurrentGradient(Lr._ratio, Lr._limitVelocityGradients, ((tr, pr, sr) => {
        tr !== rr._properties.currentLimitVelocityGradient && (rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocity2, rr._properties.currentLimitVelocity2 = pr.getFactor(), rr._properties.currentLimitVelocityGradient = tr);
        const Kr = (0, qr.Lerp)(rr._properties.currentLimitVelocity1, rr._properties.currentLimitVelocity2, sr);
        rr.direction.length() > Kr && rr.direction.scaleInPlace(Lr.limitVelocityDamping)
      }))
    }

    function KL(rr) {
      rr.direction.scaleToRef(rr._properties.directionScale, rr._properties.scaledDirection)
    }

    function CL(rr, Lr) {
      Lr.particleEmitterType.startPositionFunction(Lr._emitterWorldMatrix, rr.position, rr, Lr.isLocal)
    }

    function bL(rr, Lr) {
      Lr.startPositionFunction(Lr._emitterWorldMatrix, rr.position, rr, Lr.isLocal)
    }

    function kL(rr, Lr) {
      rr._properties.localPosition ? rr._properties.localPosition.gJ(rr.position) : rr._properties.localPosition = rr.position.clone(), Kr.r.TransformCoordinatesToRef(rr._properties.localPosition, Lr._emitterWorldMatrix, rr.position)
    }

    function SL(rr, Lr) {
      Lr.isLocal && rr._properties.localPosition ? (rr._properties.localPosition.addInPlace(rr._properties.scaledDirection), Kr.r.TransformCoordinatesToRef(rr._properties.localPosition, Lr._emitterWorldMatrix, rr.position)) : rr.position.addInPlace(rr._properties.scaledDirection)
    }

    function RL(rr, Lr) {
      rr._properties.currentDragGradient = Lr._dragGradients[0], rr._properties.currentDrag1 = rr._properties.currentDragGradient.getFactor(), Lr._dragGradients.length > 1 ? rr._properties.currentDrag2 = Lr._dragGradients[1].getFactor() : rr._properties.currentDrag2 = rr._properties.currentDrag1
    }

    function NL(rr, Lr) {
      pr.g.GetCurrentGradient(Lr._ratio, Lr._dragGradients, ((Lr, tr, pr) => {
        Lr !== rr._properties.currentDragGradient && (rr._properties.currentDrag1 = rr._properties.currentDrag2, rr._properties.currentDrag2 = tr.getFactor(), rr._properties.currentDragGradient = Lr);
        const sr = (0, qr.Lerp)(rr._properties.currentDrag1, rr._properties.currentDrag2, pr);
        rr._properties.scaledDirection.scaleInPlace(1 - sr)
      }))
    }

    function yL(rr, Lr) {
      rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2 ? (rr._properties.randomNoiseCoordinates1.jtr(Math.random(), Math.random(), Math.random()), rr._properties.randomNoiseCoordinates2.jtr(Math.random(), Math.random(), Math.random())) : (rr._properties.randomNoiseCoordinates1 = new Kr.r(Math.random(), Math.random(), Math.random()), rr._properties.randomNoiseCoordinates2 = new Kr.r(Math.random(), Math.random(), Math.random()))
    }

    function qL(rr, Lr) {
      const tr = Lr._noiseTextureData,
        pr = Lr._noiseTextureSize;
      if (tr && pr && rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2) {
        const sr = Lr._fetchR(rr._properties.randomNoiseCoordinates1.x, rr._properties.randomNoiseCoordinates1.y, pr.width, pr.height, tr),
          Cr = Lr._fetchR(rr._properties.randomNoiseCoordinates1.z, rr._properties.randomNoiseCoordinates2.x, pr.width, pr.height, tr),
          br = Lr._fetchR(rr._properties.randomNoiseCoordinates2.y, rr._properties.randomNoiseCoordinates2.z, pr.width, pr.height, tr),
          kr = Kr.k.ra[0],
          Sr = Kr.k.ra[1];
        kr.jtr((2 * sr - 1) * Lr.noiseStrength.x, (2 * Cr - 1) * Lr.noiseStrength.y, (2 * br - 1) * Lr.noiseStrength.z), kr.scaleToRef(Lr._tempScaledUpdateSpeed, Sr), rr.direction.addInPlace(Sr)
      }
    }

    function BL(rr, Lr) {
      Lr.gravity.scaleToRef(Lr._tempScaledUpdateSpeed, Lr._scaledGravity), rr.direction.addInPlace(Lr._scaledGravity)
    }

    function aL(rr, Lr) {
      rr.size = (0, qr.RandomRange)(Lr.minSize, Lr.maxSize), rr.scale.jtr((0, qr.RandomRange)(Lr.minScaleX, Lr.maxScaleX), (0, qr.RandomRange)(Lr.minScaleY, Lr.maxScaleY))
    }

    function eL(rr, Lr) {
      rr._properties.currentSizeGradient = Lr._sizeGradients[0], rr._properties.currentSize1 = rr._properties.currentSizeGradient.getFactor(), rr.size = rr._properties.currentSize1, Lr._sizeGradients.length > 1 ? rr._properties.currentSize2 = Lr._sizeGradients[1].getFactor() : rr._properties.currentSize2 = rr._properties.currentSize1, rr.scale.jtr((0, qr.RandomRange)(Lr.minScaleX, Lr.maxScaleX), (0, qr.RandomRange)(Lr.minScaleY, Lr.maxScaleY))
    }

    function ZL(rr, Lr) {
      const tr = Lr._actualFrame / Lr.targetStopDuration;
      pr.g.GetCurrentGradient(tr, Lr._startSizeGradients, ((tr, pr, sr) => {
        tr !== Lr._currentStartSizeGradient && (Lr._currentStartSize1 = Lr._currentStartSize2, Lr._currentStartSize2 = pr.getFactor(), Lr._currentStartSizeGradient = tr);
        const Kr = (0, qr.Lerp)(Lr._currentStartSize1, Lr._currentStartSize2, sr);
        rr.scale.scaleInPlace(Kr)
      }))
    }

    function vL(rr, Lr) {
      pr.g.GetCurrentGradient(Lr._ratio, Lr._sizeGradients, ((Lr, tr, pr) => {
        Lr !== rr._properties.currentSizeGradient && (rr._properties.currentSize1 = rr._properties.currentSize2, rr._properties.currentSize2 = tr.getFactor(), rr._properties.currentSizeGradient = Lr), rr.size = (0, qr.Lerp)(rr._properties.currentSize1, rr._properties.currentSize2, pr)
      }))
    }

    function wL(rr, Lr) {
      rr.remapData = new Kr.u(0, 1, 0, 1)
    }

    function xL(rr, Lr) {
      Lr._colorRemapGradients && Lr._colorRemapGradients.length > 0 && pr.g.GetCurrentGradient(Lr._ratio, Lr._colorRemapGradients, ((Lr, tr, pr) => {
        const sr = (0, qr.Lerp)(Lr.factor1, tr.factor1, pr),
          Kr = (0, qr.Lerp)(Lr.factor2, tr.factor2, pr);
        rr.remapData.x = sr, rr.remapData.y = Kr - sr
      })), Lr._alphaRemapGradients && Lr._alphaRemapGradients.length > 0 && pr.g.GetCurrentGradient(Lr._ratio, Lr._alphaRemapGradients, ((Lr, tr, pr) => {
        const sr = (0, qr.Lerp)(Lr.factor1, tr.factor1, pr),
          Kr = (0, qr.Lerp)(Lr.factor2, tr.factor2, pr);
        rr.remapData.z = sr, rr.remapData.w = Kr - sr
      }))
    }

    function jL(rr, Lr) {
      const tr = (0, qr.Clamp)(Lr._actualFrame / Lr.targetStopDuration);
      pr.g.GetCurrentGradient(tr, Lr._lifeTimeGradients, ((Lr, pr) => {
        const sr = Lr,
          Kr = pr,
          Cr = sr.getFactor(),
          br = Kr.getFactor(),
          kr = (tr - sr.gradient) / (Kr.gradient - sr.gradient);
        rr.lifeTime = (0, qr.Lerp)(Cr, br, kr)
      })), Lr._emitPower = (0, qr.RandomRange)(Lr.minEmitPower, Lr.maxEmitPower)
    }

    function gL(rr, Lr) {
      rr.lifeTime = (0, qr.RandomRange)(Lr.minLifeTime, Lr.maxLifeTime), Lr._emitPower = (0, qr.RandomRange)(Lr.minEmitPower, Lr.maxEmitPower)
    }

    function cL(rr, Lr) {
      0 === Lr._emitPower ? (rr._properties.initialDirection ? rr._properties.initialDirection.gJ(rr.direction) : rr._properties.initialDirection = rr.direction.clone(), rr.direction.set(0, 0, 0)) : (rr._properties.initialDirection = null, rr.direction.scaleInPlace(Lr._emitPower)), rr.direction.addInPlace(Lr._inheritedVelocityOffset)
    }

    function lL(rr, Lr) {
      rr.angularSpeed = (0, qr.RandomRange)(Lr.minAngularSpeed, Lr.maxAngularSpeed), rr.angle = (0, qr.RandomRange)(Lr.minInitialRotation, Lr.maxInitialRotation)
    }

    function fL(rr, Lr) {
      rr._properties.currentAngularSpeedGradient = Lr._angularSpeedGradients[0], rr.angularSpeed = rr._properties.currentAngularSpeedGradient.getFactor(), rr._properties.currentAngularSpeed1 = rr.angularSpeed, Lr._angularSpeedGradients.length > 1 ? rr._properties.currentAngularSpeed2 = Lr._angularSpeedGradients[1].getFactor() : rr._properties.currentAngularSpeed2 = rr._properties.currentAngularSpeed1, rr.angle = (0, qr.RandomRange)(Lr.minInitialRotation, Lr.maxInitialRotation)
    }

    function uL(rr, Lr) {
      rr._properties.initialStartSpriteCellId = Lr.startSpriteCellID, rr._properties.initialEndSpriteCellId = Lr.endSpriteCellID, rr._properties.initialSpriteCellLoop = Lr.spriteCellLoop
    }

    function HL(rr, Lr) {
      rr.previousItem = Lr.previousItem, rr.nextItem = Lr, Lr.previousItem && (Lr.previousItem.nextItem = rr), Lr.previousItem = rr
    }

    function EL(rr, Lr) {
      rr.previousItem = Lr, rr.nextItem = Lr.nextItem, Lr.nextItem && (Lr.nextItem.previousItem = rr), Lr.nextItem = rr
    }

    function YL(rr) {
      rr.previousItem && (rr.previousItem.nextItem = rr.nextItem), rr.nextItem && (rr.nextItem.previousItem = rr.previousItem)
    }
    var FL = tr(43163);
    class iL extends gr {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(rr) {
        this._startDirectionFunction !== rr && (this._startDirectionFunction = rr, this._directionCreation.process = rr ? rL : Ur)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(rr) {
        this._startPositionFunction !== rr && (this._startPositionFunction = rr, this._positionCreation.process = rr ? bL : CL)
      }
      set onDispose(rr) {
        this._onDisposeObserver && this.pM.remove(this._onDisposeObserver), this._onDisposeObserver = this.pM.add(rr)
      }
      get fn() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(rr) {
        this._useRampGradients !== rr && (this._useRampGradients = rr, this._resetEffect(), rr ? (this._rampCreation = {
          process: wL,
          previousItem: null,
          nextItem: null
        }, EL(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: xL,
          previousItem: null,
          nextItem: null
        }, EL(this._remapGradientProcessing, this._gravityProcessing))) : (YL(this._rampCreation), YL(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(rr) {
        this._isLocal !== rr && (this._isLocal = rr, rr ? (this._isLocalCreation = {
          process: kL,
          previousItem: null,
          nextItem: null
        }, EL(this._isLocalCreation, this._positionCreation)) : YL(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(rr) {
        this._animationSheetEnabled !== rr && (this._animationSheetEnabled = rr, rr ? (this._sheetCreation = {
          process: uL,
          previousItem: null,
          nextItem: null
        }, EL(this._sheetCreation, this._colorDeadCreation)) : YL(this._sheetCreation), this._reset())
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[rr]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[rr] ?? this._customWrappers[0]
      }
      setCustomEffect(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Lr] = new Ar.c(this._engine), this._customWrappers[Lr].effect = rr, this._customWrappers[Lr].drawContext && (this._customWrappers[Lr].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new sr.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(rr) {
        if (this.noiseTexture !== rr) {
          if (this._noiseTexture = rr, !rr) return YL(this._noiseCreation), void YL(this._noiseProcessing);
          this._noiseCreation = {
            process: yL,
            previousItem: null,
            nextItem: null
          }, EL(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: qL,
            previousItem: null,
            nextItem: null
          }, EL(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Sr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        or || (or = !0, ir(Pr.f, Wr)), (0, Or.e)(), super(rr), this._emitterInverseWorldMatrix = Kr.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Kr.r, this.pM = new sr.c, this.onStoppedObservable = new sr.c, this.onStartedObservable = new sr.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Rr.f(0, 0, 0, 0), this._colorDiff = new Rr.f(0, 0, 0, 0), this._scaledGravity = Kr.r.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = rr => {}, this.recycleParticle = rr => {
          const Lr = this._particles.pop();
          Lr !== rr && Lr.copyTo(rr), Lr.metadata = null, this._stockParticles.push(Lr)
        }, this._createParticle = () => {
          let rr;
          return 0 !== this._stockParticles.length ? (rr = this._stockParticles.pop(), rr._reset()) : rr = new lr(this), this._prepareParticle(rr), rr
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Lr, this._epsilon = br, tr && "Scene" !== tr.getClassName() ? (this._engine = tr, this.defaultProjectionMatrix = Kr.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = tr || kr.c.LastCreatedScene, this._engine = this._scene.zB(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.mY.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: gL,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: CL,
          previousItem: null,
          nextItem: null
        }, EL(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: Ur,
          previousItem: null,
          nextItem: null
        }, EL(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: cL,
          previousItem: null,
          nextItem: null
        }, EL(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: aL,
          previousItem: null,
          nextItem: null
        }, EL(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: lL,
          previousItem: null,
          nextItem: null
        }, EL(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Mr,
          previousItem: null,
          nextItem: null
        }, EL(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: hr,
          previousItem: null,
          nextItem: null
        }, EL(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Sr || (this._colorProcessing = {
          process: Qr,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: zr,
          previousItem: null,
          nextItem: null
        }, EL(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: KL,
          previousItem: null,
          nextItem: null
        }, EL(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: SL,
          previousItem: null,
          nextItem: null
        }, EL(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: BL,
          previousItem: null,
          nextItem: null
        }, EL(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Cr, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Ar.c(this._engine)
        }, this._customWrappers[0].effect = pr, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Nr.e, this.updateFunction = rr => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((rr => {
            this._noiseTextureData = rr
          })));
          const Lr = rr === this._particles;
          for (let tr = 0; tr < rr.length; tr++) {
            const pr = rr[tr];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const sr = pr.age;
            if (pr.age += this._tempScaledUpdateSpeed, pr.age > pr.lifeTime) {
              const rr = pr.age - sr,
                Lr = pr.lifeTime - sr;
              this._tempScaledUpdateSpeed = Lr * this._tempScaledUpdateSpeed / rr, pr.age = pr.lifeTime
            }
            this._ratio = pr.age / pr.lifeTime, pr._properties.directionScale = this._tempScaledUpdateSpeed;
            let Kr = this._updateQueueStart;
            for (; Kr;) Kr.process(pr, this), Kr = Kr.nextItem;
            if (this._isAnimationSheetEnabled && !Sr && pr.updateCellIndex(), pr._inheritParticleInfoToSubEmitters(), pr.age >= pr.lifeTime) {
              if (this._emitFromParticle(pr), pr._properties.attachedSubEmitters) {
                for (const rr of pr._properties.attachedSubEmitters) rr.particleSystem.disposeOnStop = !0, rr.particleSystem.stop();
                pr._properties.attachedSubEmitters = null
              }
              this.recycleParticle(pr), Lr && tr--
            } else;
          }
        }
      }
      serialize(rr) {
        throw new Error("Method not implemented.")
      }
      clone(rr, Lr) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = jL : this._lifeTimeCreation.process = gL
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: ZL,
          previousItem: null,
          nextItem: null
        }, EL(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (YL(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(rr) {
        this.targetStopDuration !== rr && (this._targetStopDuration = rr, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(rr, Lr, tr) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, rr, Lr, tr), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(rr) {
        return this._removeFactorGradient(this._lifeTimeGradients, rr), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(rr, Lr, tr) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = eL, this._sizeGradientProcessing = {
          process: vL,
          previousItem: null,
          nextItem: null
        }, HL(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, rr, Lr, tr), this
      }
      removeSizeGradient(rr) {
        return this._removeFactorGradient(this._sizeGradients, rr), 0 === this._sizeGradients?.length && (YL(this._sizeGradientProcessing), this._sizeCreation.process = aL), this
      }
      addColorRemapGradient(rr, Lr, tr) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, rr, Lr, tr), this
      }
      removeColorRemapGradient(rr) {
        return this._removeFactorGradient(this._colorRemapGradients, rr), this
      }
      addAlphaRemapGradient(rr, Lr, tr) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, rr, Lr, tr), this
      }
      removeAlphaRemapGradient(rr) {
        return this._removeFactorGradient(this._alphaRemapGradients, rr), this
      }
      addAngularSpeedGradient(rr, Lr, tr) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = fL, this._angularSpeedGradientProcessing = {
          process: Vr,
          previousItem: null,
          nextItem: null
        }, HL(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, rr, Lr, tr), this
      }
      removeAngularSpeedGradient(rr) {
        return this._removeFactorGradient(this._angularSpeedGradients, rr), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = lL, YL(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(rr, Lr, tr) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: LL,
          previousItem: null,
          nextItem: null
        }, EL(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: pL,
          previousItem: null,
          nextItem: null
        }, HL(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, rr, Lr, tr), this
      }
      removeVelocityGradient(rr) {
        return this._removeFactorGradient(this._velocityGradients, rr), 0 === this._velocityGradients?.length && (YL(this._velocityCreation), YL(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(rr, Lr, tr) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: tL,
          previousItem: null,
          nextItem: null
        }, EL(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: sL,
          previousItem: null,
          nextItem: null
        }, EL(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, rr, Lr, tr), this
      }
      removeLimitVelocityGradient(rr) {
        return this._removeFactorGradient(this._limitVelocityGradients, rr), 0 === this._limitVelocityGradients?.length && (YL(this._limitVelocityCreation), YL(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(rr, Lr, tr) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: RL,
          previousItem: null,
          nextItem: null
        }, HL(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: NL,
          previousItem: null,
          nextItem: null
        }, HL(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, rr, Lr, tr), this
      }
      removeDragGradient(rr) {
        return this._removeFactorGradient(this._dragGradients, rr), 0 === this._dragGradients?.length && (YL(this._dragCreation), YL(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(rr, Lr, tr) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, rr, Lr, tr), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(rr) {
        return this._removeFactorGradient(this._startSizeGradients, rr), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const rr = new Uint8Array(4 * this._rawTextureWidth),
          Lr = Rr.k.Color3[0];
        for (let tr = 0; tr < this._rawTextureWidth; tr++) {
          const sr = tr / this._rawTextureWidth;
          pr.g.GetCurrentGradient(sr, this._rampGradients, ((pr, sr, Kr) => {
            Rr.d.LerpToRef(pr.color, sr.color, Kr, Lr), rr[4 * tr] = 255 * Lr.r, rr[4 * tr + 1] = 255 * Lr.g, rr[4 * tr + 2] = 255 * Lr.b, rr[4 * tr + 3] = 255
          }))
        }
        this._rampGradientsTexture = br.c.CreateRGBATexture(rr, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((rr, Lr) => rr.gradient < Lr.gradient ? -1 : rr.gradient > Lr.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(rr, Lr) {
        this._rampGradients || (this._rampGradients = []);
        const tr = new pr.c(rr, Lr);
        return this._rampGradients.push(tr), this._syncRampGradientTexture(), this
      }
      removeRampGradient(rr) {
        return this._removeGradientAndTexture(rr, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(rr, Lr, tr) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = mr, this._colorProcessing.process = Gr);
        const sr = new pr.b(rr, Lr, tr);
        return this._colorGradients.push(sr), this._colorGradients.sort(((rr, Lr) => rr.gradient < Lr.gradient ? -1 : rr.gradient > Lr.gradient ? 1 : 0)), this
      }
      removeColorGradient(rr) {
        if (!this._colorGradients) return this;
        let Lr = 0;
        for (const tr of this._colorGradients) {
          if (tr.gradient === rr) {
            this._colorGradients.splice(Lr, 1);
            break
          }
          Lr++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Mr, this._colorProcessing.process = Qr), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const rr of this._drawWrappers)
            if (rr)
              for (const Lr of rr) Lr?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(rr, Lr, tr, pr, sr) {
        return sr[4 * (((rr = .5 * Math.abs(rr) + .5) * tr % tr | 0) + ((Lr = .5 * Math.abs(Lr) + .5) * pr % pr | 0) * tr)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const rr = this._engine,
          Lr = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Lr), this._vertexBuffer = new Cr.e(rr, this._vertexData, !0, Lr);
        let tr = 0;
        const pr = this._vertexBuffer.createVertexBuffer(Cr.m.PositionKind, tr, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Cr.m.PositionKind] = pr, tr += 3;
        const sr = this._vertexBuffer.createVertexBuffer(Cr.m.ColorKind, tr, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Cr.m.ColorKind] = sr, tr += 4;
        const Kr = this._vertexBuffer.createVertexBuffer("angle", tr, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Kr, tr += 1;
        const br = this._vertexBuffer.createVertexBuffer("size", tr, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = br, tr += 2, this._isAnimationSheetEnabled) {
          const rr = this._vertexBuffer.createVertexBuffer("cellIndex", tr, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = rr, tr += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const rr = this._vertexBuffer.createVertexBuffer("direction", tr, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = rr, tr += 3
        }
        if (this._useRampGradients) {
          const rr = this._vertexBuffer.createVertexBuffer("remapData", tr, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = rr, tr += 4
        }
        let kr;
        if (this._useInstancing) {
          const Lr = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Cr.e(rr, Lr, !1, 2), kr = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else kr = this._vertexBuffer.createVertexBuffer("offset", tr, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = kr, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const rr = [],
          Lr = [];
        let tr = 0;
        for (let pr = 0; pr < this._capacity; pr++) rr.push(tr), rr.push(tr + 1), rr.push(tr + 2), rr.push(tr), rr.push(tr + 2), rr.push(tr + 3), Lr.push(tr, tr + 1, tr + 1, tr + 2, tr + 2, tr + 3, tr + 3, tr, tr, tr + 3), tr += 4;
        this._indexBuffer = this._engine.createIndexBuffer(rr), this._linesIndexBuffer = this._engine.createIndexBuffer(Lr)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (rr) return this.startDelay = rr, void setTimeout((() => {
          this.start(0)
        }), rr);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const rr = this.noiseTexture;
          if (rr && rr.onGeneratedObservable) rr.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Lr = 0; Lr < this.preWarmCycles; Lr++) this.animate(!0), rr.render()
            }))
          }));
          else
            for (let Lr = 0; Lr < this.preWarmCycles; Lr++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(rr))
      }
      _postStop(rr) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(rr, Lr, tr, pr) {
        let sr = rr * this._vertexBufferSize;
        const Cr = Kr.k.ra[0].gJ(this._scene?.floatingOriginOffset || Kr.r.ZeroReadOnly);
        if (this._vertexData[sr++] = Lr.position.x + this.worldOffset.x - Cr.x, this._vertexData[sr++] = Lr.position.y + this.worldOffset.y - Cr.y, this._vertexData[sr++] = Lr.position.z + this.worldOffset.z - Cr.z, this._vertexData[sr++] = Lr.color.r, this._vertexData[sr++] = Lr.color.g, this._vertexData[sr++] = Lr.color.b, this._vertexData[sr++] = Lr.color.a, this._vertexData[sr++] = Lr.angle, this._vertexData[sr++] = Lr.scale.x * Lr.size, this._vertexData[sr++] = Lr.scale.y * Lr.size, this._isAnimationSheetEnabled && (this._vertexData[sr++] = Lr.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[sr++] = Lr.direction.x, this._vertexData[sr++] = Lr.direction.y, this._vertexData[sr++] = Lr.direction.z);
        else if (Lr._properties.initialDirection) {
          let rr = Lr._properties.initialDirection;
          this.isLocal && (Kr.r.TransformNormalToRef(rr, this._emitterWorldMatrix, Kr.k.ra[0]), rr = Kr.k.ra[0]), 0 === rr.x && 0 === rr.z && (rr.x = .001), this._vertexData[sr++] = rr.x, this._vertexData[sr++] = rr.y, this._vertexData[sr++] = rr.z
        } else {
          let rr = Lr.direction;
          this.isLocal && (Kr.r.TransformNormalToRef(rr, this._emitterWorldMatrix, Kr.k.ra[0]), rr = Kr.k.ra[0]), 0 === rr.x && 0 === rr.z && (rr.x = .001), this._vertexData[sr++] = rr.x, this._vertexData[sr++] = rr.y, this._vertexData[sr++] = rr.z
        }
        this._useRampGradients && Lr.remapData && (this._vertexData[sr++] = Lr.remapData.x, this._vertexData[sr++] = Lr.remapData.y, this._vertexData[sr++] = Lr.remapData.z, this._vertexData[sr++] = Lr.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === tr ? tr = this._epsilon : 1 === tr && (tr = 1 - this._epsilon), 0 === pr ? pr = this._epsilon : 1 === pr && (pr = 1 - this._epsilon)), this._vertexData[sr++] = tr, this._vertexData[sr] = pr)
      }
      _prepareParticle(rr) {}
      _createNewOnes(rr) {
        let Lr;
        for (let tr = 0; tr < rr && this._particles.length !== this._capacity; tr++) {
          Lr = this._createParticle(), this._particles.push(Lr);
          let rr = this._createQueueStart;
          for (; rr;) rr.process(Lr, this), rr = rr.nextItem;
          Lr._inheritParticleInfoToSubEmitters()
        }
      }
      _update(rr) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const rr = this.emitter;
          this._emitterWorldMatrix = rr.getWorldMatrix()
        } else {
          const rr = this.emitter;
          this._emitterWorldMatrix = Kr.c.Translation(rr.x, rr.y, rr.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(rr)
      }
      static _GetAttributeNamesOrOptions() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = [Cr.m.PositionKind, Cr.m.ColorKind, "angle", "offset", "size"];
        return rr && pr.push("cellIndex"), Lr || pr.push("direction"), tr && pr.push("remapData"), pr
      }
      static _GetEffectCreationOptions() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, dr.d)(pr), rr && pr.push("particlesInfos"), Lr && pr.push("logarithmicDepthConstant"), tr && (pr.push("vFogInfos"), pr.push("vFogColor")), pr
      }
      fillDefines(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, dr.j)(this, this._scene, rr), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && rr.push("#define FOG")), this._isAnimationSheetEnabled && rr.push("#define ANIMATESHEET"), this.useLogarithmicDepth && rr.push("#define LOGARITHMICDEPTH"), Lr === gr.BLENDMODE_MULTIPLY && rr.push("#define BLENDMULTIPLYMODE"), this.isLocal && rr.push("#define LOCAL"), this._useRampGradients && rr.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (rr.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            rr.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            rr.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && rr.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            rr.push("#define BILLBOARDMODE_ALL")
        }
        tr && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), rr.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(rr, Lr, tr) {
        Lr.push(...iL._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), rr.push(...iL._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), tr.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Xr.g)(rr, this._imageProcessingConfigurationDefines), (0, Xr.e)(tr, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(rr) {
        var Lr;
        const tr = this._getCustomDrawWrapper(rr);
        if (tr?.effect) return tr;
        const pr = [];
        this.fillDefines(pr, rr);
        const Kr = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Cr = FL.c._PrepareStringDefines(Kr, pr),
          br = Cr ? FL.c.GetConfiguration(Kr) : void 0;
        let kr = this._drawWrappers[Kr];
        kr || (kr = this._drawWrappers[Kr] = [], 0 === Kr || this._renderPassObserver || (this._renderPassObserver = ((Lr = this._engine)._onReleaseRenderPassObservable ?? (Lr._onReleaseRenderPassObservable = new sr.c)).add((rr => {
          const Lr = this._drawWrappers[rr];
          if (Lr) {
            for (const rr of Lr) rr?.dispose();
            delete this._drawWrappers[rr]
          }
        }))));
        let Sr = kr[rr];
        Sr || (Sr = new Ar.c(this._engine), Sr.drawContext && (Sr.drawContext.useInstancing = this._useInstancing), kr[rr] = Sr);
        const Rr = pr.join("\n");
        if (Sr.defines !== Rr) {
          const rr = [],
            Lr = [],
            tr = [];
          this.fillUniformsAttributesAndSamplerNames(Lr, rr, tr), Cr && (Lr.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== br?.defines.PREPASS_LOCAL_POSITION_INDEX && Lr.push("inverseEmitterWM", "geometryWorldOffset")), Sr.setEffect(this._engine.createEffect("particles", {
            attributes: rr,
            uniformsNames: Lr,
            samplers: tr,
            defines: Rr,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Cr,
            indexParameters: Cr ? {
              buffersCount: br?._mrtCount ?? 0
            } : void 0
          }, this._engine), Rr)
        }
        return Sr
      }
      _bindGeometryRendering(rr) {
        const Lr = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          tr = FL.c.GetConfiguration(Lr);
        if (!tr?._defines) return;
        rr.setFloat("objectId", 0), rr.setInt("meshBlendTag", 0);
        const pr = this._scene?.activeCamera;
        if (rr.setFloat2("cameraInfo", pr?.minZ ?? 0, pr?.maxZ ?? 1), this.isLocal && void 0 !== tr.defines.PREPASS_LOCAL_POSITION_INDEX) {
          rr.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Lr = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Kr.r.ZeroReadOnly, Kr.k.ra[0]);
          rr.setVector3("geometryWorldOffset", Lr)
        }
      }
      animate() {
        let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Lr && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Lr ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) rr = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Lr = this._calculateEmitRate();
            rr = Lr * this._scaledUpdateSpeed | 0, this._newPartsExcess += Lr * this._scaledUpdateSpeed - rr
          }
          if (this._newPartsExcess > 1 && (rr += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? rr = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(rr), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Lr) {
            let rr = 0;
            for (let Lr = 0; Lr < this._particles.length; Lr++) {
              const tr = this._particles[Lr];
              this._appendParticleVertices(rr, tr), rr += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const rr = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Lr = this._particles.length;
                Lr < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Lr * rr, this._fixedCapacityHighWaterMark * rr), this._fixedCapacityHighWaterMark = Lr, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const rr = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * rr), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let rr = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Lr = this._actualFrame / this.targetStopDuration;
          pr.g.GetCurrentGradient(Lr, this._emitRateGradients, ((Lr, tr, pr) => {
            Lr !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = tr.getFactor(), this._currentEmitRateGradient = Lr), rr = (0, qr.Lerp)(this._currentEmitRate1, this._currentEmitRate2, pr)
          }))
        }
        return rr
      }
      _appendParticleVertices(rr, Lr) {
        this._appendParticleVertex(rr++, Lr, 0, 0), this._useInstancing || (this._appendParticleVertex(rr++, Lr, 1, 0), this._appendParticleVertex(rr++, Lr, 1, 1), this._appendParticleVertex(rr, Lr, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !iL.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([tr.e(680).then((() => tr(65552))), tr.e(674).then((() => tr(65555)))])) : await Promise.all([tr.e(663).then((() => tr(65563))), Promise.all([tr.e(656), tr.e(689)]).then((() => tr(65566)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== gr.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(gr.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(gr.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(rr) {
        const Lr = this._getWrapper(rr),
          tr = Lr.effect,
          pr = this._engine;
        pr.enableEffect(Lr);
        const sr = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        tr.setTexture("diffuseSampler", this.particleTexture), tr.setMatrix("view", sr);
        const Cr = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (tr.setMatrix("projection", Cr), this._isAnimationSheetEnabled && this.particleTexture) {
          const rr = this.particleTexture.getBaseSize();
          tr.setFloat3("particlesInfos", this.spriteCellWidth / rr.width, this.spriteCellHeight / rr.height, this.spriteCellWidth / rr.width)
        }
        if (tr.setVector2("translationPivot", this.translationPivot), tr.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const rr = this._scene.activeCamera;
          tr.setVector3("eyePosition", rr.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), tr.setTexture("rampSampler", this._rampGradientsTexture));
        const br = tr.defines;
        this._scene && ((0, dr.g)(tr, this, this._scene), this.applyFog && (0, Ir.g)(this._scene, void 0, tr)), br.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (sr.invertToRef(Kr.k.Matrix[0]), tr.setMatrix("invView", Kr.k.Matrix[0])), tr._multiTarget && this._bindGeometryRendering(tr), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? pr.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, tr) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, tr)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? pr.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, tr) : pr.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, tr), this.useLogarithmicDepth && this._scene && (0, Ir.p)(br, tr, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(tr), this._setEngineBasedOnBlendMode(rr), tr._multiTarget && FL.c._BindZeroAlphaDiscard(pr, tr);
        let kr = !1;
        try {
          FL.c._BindAttachmentsForEffect(pr, tr) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(tr), this._useInstancing ? this._scene?.forceWireframe ? pr.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : pr.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? pr.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : pr.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), kr = !0)
        } finally {
          FL.c._RestoreAttachments(pr)
        }
        return kr ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const rr = this._engine;
        let Lr;
        return rr.setState && (rr.setState(!1), this.forceDepthWrite && rr.setDepthWrite(!0)), Lr = this.blendMode === gr.BLENDMODE_MULTIPLYADD ? this._render(gr.BLENDMODE_MULTIPLY) + this._render(gr.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Lr
      }
      _onDispose() {}
      dispose() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), rr && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), rr && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Lr, tr), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const rr = this._scene.mY.indexOf(this);
          rr > -1 && this._scene.mY.splice(rr, 1), this._scene._activeParticleSystems.dispose()
        }
        this.pM.notifyObservers(this), this.pM.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    iL.ForceGLSL = !1;
    var nL, DL = tr(39332);
    ! function(rr) {
      rr[rr.ATTACHED = 0] = "ATTACHED", rr[rr.END = 1] = "END"
    }(nL || (nL = {}));
    class TL {
      constructor(rr) {
        if (this.particleSystem = rr, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !rr.emitter || !rr.emitter.dispose) {
          const Lr = (0, DL.d)("BABYLON.AbstractMesh");
          rr.emitter = new Lr("SubemitterSystemEmitter", rr.rM()), rr._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let rr = this.particleSystem.emitter;
        if (rr) {
          if (rr instanceof Kr.r) rr = rr.clone();
          else if (-1 !== rr.getClassName().indexOf("Mesh")) {
            rr = new((0, DL.d)("BABYLON.Mesh"))("", rr.rM()), rr.isVisible = !1
          }
        } else rr = new Kr.r;
        const Lr = new TL(this.particleSystem.clone(this.particleSystem.name, rr));
        return Lr.particleSystem.name += "Clone", Lr.type = this.type, Lr.inheritDirection = this.inheritDirection, Lr.inheritedVelocityAmount = this.inheritedVelocityAmount, Lr.particleSystem._disposeEmitterOnDispose = !0, Lr.particleSystem.disposeOnStop = !0, Lr
      }
      serialize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = {};
        return Lr.type = this.type, Lr.inheritDirection = this.inheritDirection, Lr.inheritedVelocityAmount = this.inheritedVelocityAmount, Lr.particleSystem = this.particleSystem.serialize(rr), Lr
      }
      static _ParseParticleSystem(rr, Lr, tr) {
        throw (0, Jr.k)("ParseParticle")
      }
      static Parse(rr, Lr, tr) {
        const pr = rr.particleSystem,
          sr = new TL(TL._ParseParticleSystem(pr, Lr, tr, !0));
        return sr.type = rr.type, sr.inheritDirection = rr.inheritDirection, sr.inheritedVelocityAmount = rr.inheritedVelocityAmount, sr.particleSystem._isSubEmitter = !0, sr
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var JL = tr(42680),
      WL = tr(42797);
    const PL = () => {};
    class oL {
      constructor() {
        this.particlePositionGenerator = PL, this.particleDestinationGenerator = PL, this.particleDirectionGenerator = PL
      }
      startDirectionFunction(rr, Lr, tr, pr) {
        const sr = Kr.k.ra[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== PL) this.particleDirectionGenerator(-1, tr, sr);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== PL) {
          this.particleDestinationGenerator(-1, tr, sr);
          const rr = Kr.k.ra[1];
          sr.subtractToRef(tr.position, rr), rr.scaleToRef(1 / tr.lifeTime, sr)
        } else sr.set(0, 0, 0);
        pr ? Lr.gJ(sr) : Kr.r.TransformNormalToRef(sr, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, pr) {
        const sr = Kr.k.ra[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== PL ? this.particlePositionGenerator(-1, tr, sr) : sr.set(0, 0, 0), pr ? Lr.gJ(sr) : Kr.r.TransformCoordinatesToRef(sr, rr, Lr)
      }
      clone() {
        const rr = new oL;
        return yr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {}
      buildUniformLayout(rr) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.particlePositionGenerator = this.particlePositionGenerator, rr.particleDestinationGenerator = this.particleDestinationGenerator, rr
      }
      parse(rr) {
        rr.particlePositionGenerator && (this.particlePositionGenerator = rr.particlePositionGenerator), rr.particleDestinationGenerator && (this.particleDestinationGenerator = rr.particleDestinationGenerator)
      }
    }
    const OL = Kr.r.Zero(),
      AL = Kr.r.Zero(),
      dL = Kr.r.Zero();
    class IL {
      constructor() {
        this.strength = 0, this.position = Kr.r.Zero()
      }
      _processParticle(rr, Lr) {
        this.position.subtractToRef(rr.position, OL);
        const tr = OL.lengthSquared() + 1;
        OL.normalize().scaleToRef(this.strength / tr, AL), AL.scaleToRef(Lr._tempScaledUpdateSpeed, dL), rr.direction.addInPlace(dL)
      }
      serialize() {
        return {
          position: this.position.VKr(),
          strength: this.strength
        }
      }
    }
    const XL = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class ML extends iL {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = rr => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Lr = Math.floor(Math.random() * this._subEmitters.length);
          for (const tr of this._subEmitters[Lr])
            if (1 === tr.type) {
              const Lr = tr.clone();
              rr._inheritParticleInfoToSubEmitter(Lr), Lr.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Lr.particleSystem), Lr.particleSystem.start()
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
      set flowMap(rr) {
        this._flowMap !== rr && (this._flowMap = rr, this._flowMapUpdate && (YL(this._flowMapUpdate), this._flowMapUpdate = null), rr && (this._flowMapUpdate = {
          process: rr => {
            const Lr = this.rM()?.getTransformMatrix();
            this._flowMap._processParticle(rr, this.flowMapStrength * this._tempScaledUpdateSpeed, Lr)
          },
          previousItem: null,
          nextItem: null
        }, EL(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(rr) {
        super.addAttractor(rr), 1 === this._attractors.length && (this._attractorUpdate = {
          process: rr => {
            for (const Lr of this._attractors) Lr._processParticle(rr, this)
          },
          previousItem: null,
          nextItem: null
        }, EL(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(rr) {
        super.removeAttractor(rr), 0 === this._attractors.length && this._attractorUpdate && YL(this._attractorUpdate)
      }
      start() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(rr)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const rr of this.subEmitters) rr instanceof ML ? this._subEmitters.push([new TL(rr)]) : rr instanceof TL ? this._subEmitters.push([rr]) : rr instanceof Array && this._subEmitters.push(rr)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const rr of this.activeSubSystems) rr.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const rr = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== rr && this._rootParticleSystem.activeSubSystems.splice(rr, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(rr) {
        rr && this._stopSubEmitters()
      }
      _prepareParticle(rr) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Lr = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          rr._properties.attachedSubEmitters = [];
          for (const tr of Lr)
            if (0 === tr.type) {
              const Lr = tr.clone();
              rr._properties.attachedSubEmitters.push(Lr), Lr.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), rr && this.particles)
          for (const tr of this.particles)
            if (tr._properties.attachedSubEmitters)
              for (let rr = tr._properties.attachedSubEmitters.length - 1; rr >= 0; rr -= 1) tr._properties.attachedSubEmitters[rr].dispose();
        if (Lr && this.activeSubSystems)
          for (let tr = this.activeSubSystems.length - 1; tr >= 0; tr -= 1) this.activeSubSystems[tr].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let rr = 0; rr < this._subEmitters.length; rr++)
            for (const Lr of this._subEmitters[rr]) Lr.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(rr, Lr, tr, pr) {
        let sr;
        sr = tr instanceof JL.e ? null : tr;
        const Cr = (0, DL.d)("BABYLON.Texture");
        if (Cr && sr)
          if (rr.texture) Lr.particleTexture = Cr.Parse(rr.texture, sr, pr);
          else if (rr.textureName) {
          const tr = rr.textureSettings;
          if (Lr.particleTexture = new Cr(pr + rr.textureName, sr, !1, void 0 === rr.invertY || rr.invertY, tr ? tr.samplingMode : void 0), Lr.particleTexture.name = rr.textureName, tr) {
            const rr = Lr.particleTexture;
            for (const Lr of XL) void 0 !== tr[Lr] && (rr[Lr] = tr[Lr])
          }
        }
        if (rr.emitterId || 0 === rr.emitterId || void 0 !== rr.emitter ? (rr.emitterId || 0 === rr.emitterId) && sr ? (Lr.emitter = sr.getLastMeshById(rr.emitterId), Lr.emitter || (Lr.emitter = Kr.r.Zero())) : Lr.emitter = Kr.r.FromArray(rr.emitter) : Lr.emitter = Kr.r.Zero(), Lr.isLocal = !!rr.isLocal, void 0 !== rr.renderingGroupId && (Lr.renderingGroupId = rr.renderingGroupId), void 0 !== rr.isBillboardBased && (Lr.isBillboardBased = rr.isBillboardBased), void 0 !== rr.billboardMode && (Lr.billboardMode = rr.billboardMode), void 0 !== rr.useLogarithmicDepth && (Lr.useLogarithmicDepth = rr.useLogarithmicDepth), rr.animations) {
          for (let tr = 0; tr < rr.animations.length; tr++) {
            const pr = rr.animations[tr],
              sr = (0, DL.d)("BABYLON.Animation");
            sr && Lr.animations.push(sr.Parse(pr))
          }
          Lr.beginAnimationOnStart = rr.beginAnimationOnStart, Lr.beginAnimationFrom = rr.beginAnimationFrom, Lr.beginAnimationTo = rr.beginAnimationTo, Lr.beginAnimationLoop = rr.beginAnimationLoop
        }
        if (rr.autoAnimate && sr && sr.beginAnimation(Lr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), Lr.startDelay = 0 | rr.startDelay, Lr.minAngularSpeed = rr.minAngularSpeed, Lr.maxAngularSpeed = rr.maxAngularSpeed, Lr.minSize = rr.minSize, Lr.maxSize = rr.maxSize, rr.minScaleX && (Lr.minScaleX = rr.minScaleX, Lr.maxScaleX = rr.maxScaleX, Lr.minScaleY = rr.minScaleY, Lr.maxScaleY = rr.maxScaleY), void 0 !== rr.preWarmCycles && (Lr.preWarmCycles = rr.preWarmCycles, Lr.preWarmStepOffset = rr.preWarmStepOffset), void 0 !== rr.minInitialRotation && (Lr.minInitialRotation = rr.minInitialRotation, Lr.maxInitialRotation = rr.maxInitialRotation), Lr.minLifeTime = rr.minLifeTime, Lr.maxLifeTime = rr.maxLifeTime, Lr.minEmitPower = rr.minEmitPower, Lr.maxEmitPower = rr.maxEmitPower, Lr.emitRate = rr.emitRate, Lr.gravity = Kr.r.FromArray(rr.gravity), rr.noiseStrength && (Lr.noiseStrength = Kr.r.FromArray(rr.noiseStrength)), Lr.color1 = Rr.f.FromArray(rr.color1), Lr.color2 = Rr.f.FromArray(rr.color2), Lr.colorDead = Rr.f.FromArray(rr.colorDead), Lr.updateSpeed = rr.updateSpeed, Lr.targetStopDuration = rr.targetStopDuration, Lr.blendMode = rr.blendMode, rr.colorGradients)
          for (const Kr of rr.colorGradients) Lr.addColorGradient(Kr.gradient, Rr.f.FromArray(Kr.color1), Kr.color2 ? Rr.f.FromArray(Kr.color2) : void 0);
        if (rr.rampGradients) {
          for (const tr of rr.rampGradients) Lr.addRampGradient(tr.gradient, Rr.d.FromArray(tr.color));
          Lr.useRampGradients = rr.useRampGradients
        }
        if (rr.colorRemapGradients)
          for (const Kr of rr.colorRemapGradients) Lr.addColorRemapGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.alphaRemapGradients)
          for (const Kr of rr.alphaRemapGradients) Lr.addAlphaRemapGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.sizeGradients)
          for (const Kr of rr.sizeGradients) Lr.addSizeGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.angularSpeedGradients)
          for (const Kr of rr.angularSpeedGradients) Lr.addAngularSpeedGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.velocityGradients)
          for (const Kr of rr.velocityGradients) Lr.addVelocityGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.dragGradients)
          for (const Kr of rr.dragGradients) Lr.addDragGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.emitRateGradients)
          for (const Kr of rr.emitRateGradients) Lr.addEmitRateGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.startSizeGradients)
          for (const Kr of rr.startSizeGradients) Lr.addStartSizeGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.lifeTimeGradients)
          for (const Kr of rr.lifeTimeGradients) Lr.addLifeTimeGradient(Kr.gradient, void 0 !== Kr.factor1 ? Kr.factor1 : Kr.factor, Kr.factor2);
        if (rr.limitVelocityGradients) {
          for (const tr of rr.limitVelocityGradients) Lr.addLimitVelocityGradient(tr.gradient, void 0 !== tr.factor1 ? tr.factor1 : tr.factor, tr.factor2);
          Lr.limitVelocityDamping = rr.limitVelocityDamping
        }
        if (rr.noiseTexture && sr) {
          const tr = (0, DL.d)("BABYLON.ProceduralTexture");
          Lr.noiseTexture = tr.Parse(rr.noiseTexture, sr, pr)
        }
        let br;
        if (rr.particleEmitterType) {
          switch (rr.particleEmitterType.type) {
            case "SphereParticleEmitter":
              br = new er;
              break;
            case "SphereDirectedParticleEmitter":
              br = new Zr;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              br = new wr;
              break;
            case "ConeDirectedParticleEmitter":
              br = new xr;
              break;
            case "CylinderParticleEmitter":
              br = new vr.g;
              break;
            case "CylinderDirectedParticleEmitter":
              br = new vr.e;
              break;
            case "HemisphericParticleEmitter":
              br = new ar;
              break;
            case "PointParticleEmitter":
              br = new Br;
              break;
            case "MeshParticleEmitter":
              br = new jr;
              break;
            case "CustomParticleEmitter":
              br = new oL;
              break;
            default:
              br = new Nr.e
          }
          br.parse(rr.particleEmitterType, sr)
        } else br = new Nr.e, br.parse(rr, sr);
        Lr.particleEmitterType = br, Lr.startSpriteCellID = rr.startSpriteCellID, Lr.endSpriteCellID = rr.endSpriteCellID, Lr.spriteCellLoop = rr.spriteCellLoop ?? !0, Lr.spriteCellWidth = rr.spriteCellWidth, Lr.spriteCellHeight = rr.spriteCellHeight, Lr.spriteCellChangeSpeed = rr.spriteCellChangeSpeed, Lr.spriteRandomStartCell = rr.spriteRandomStartCell, Lr.disposeOnStop = rr.disposeOnStop ?? !1, Lr.manualEmitCount = rr.manualEmitCount ?? -1
      }
      static Parse(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sr = arguments.length > 4 ? arguments[4] : void 0;
        const Cr = rr.name;
        let br, kr, Sr = null,
          Nr = null;
        if (Lr instanceof JL.e ? br = Lr : (kr = Lr, br = kr.zB()), rr.customShader && (0, Jr.b)(br.createEffectForParticles)) {
          Nr = rr.customShader;
          const Lr = Nr.shaderOptions.defines.length > 0 ? Nr.shaderOptions.defines.join("\n") : "";
          Sr = br.createEffectForParticles(Nr.shaderPath.fragmentElement, Nr.shaderOptions.uniforms, Nr.shaderOptions.samplers, Lr)
        }
        const yr = new ML(Cr, sr || rr.Ky, Lr, Sr, rr.isAnimationSheetEnabled);
        if (yr.customShader = Nr, yr._rootUrl = tr, rr.id && (yr.id = rr.id), rr.subEmitters) {
          yr.subEmitters = [];
          for (const pr of rr.subEmitters) {
            const rr = [];
            for (const sr of pr) rr.push(TL.Parse(sr, Lr, tr));
            yr.subEmitters.push(rr)
          }
        }
        if (rr.attractors)
          for (const Rr of rr.attractors) {
            const rr = new IL;
            rr.position = Kr.r.FromArray(Rr.position), rr.strength = Rr.strength, yr.addAttractor(rr)
          }
        return ML._Parse(rr, yr, Lr, tr), rr.textureMask && (yr.textureMask = Rr.f.FromArray(rr.textureMask)), rr.worldOffset && (yr.worldOffset = Kr.r.FromArray(rr.worldOffset)), rr.preventAutoStart && (yr.preventAutoStart = rr.preventAutoStart), rr.metadata && (yr.metadata = rr.metadata), pr || yr.preventAutoStart || yr.start(), yr
      }
      serialize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = {};
        if (ML._Serialize(Lr, this, rr), Lr.textureMask = this.textureMask.VKr(), Lr.customShader = this.customShader, Lr.preventAutoStart = this.preventAutoStart, Lr.worldOffset = this.worldOffset.VKr(), this.metadata && (Lr.metadata = this.metadata), this.subEmitters) {
          Lr.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const tr of this._subEmitters) {
            const pr = [];
            for (const Lr of tr) Lr.particleSystem.doNotSerialize || pr.push(Lr.serialize(rr));
            Lr.subEmitters.push(pr)
          }
        }
        if (this._attractors && this._attractors.length) {
          Lr.attractors = [];
          for (const rr of this._attractors) Lr.attractors.push(rr.serialize())
        }
        return Lr
      }
      static _Serialize(rr, Lr, tr) {
        if (rr.name = Lr.name, rr.id = Lr.id, rr.Ky = Lr.getCapacity(), rr.disposeOnStop = Lr.disposeOnStop, rr.manualEmitCount = Lr.manualEmitCount, Lr.emitter.position) {
          const tr = Lr.emitter;
          rr.emitterId = tr.id
        } else {
          const tr = Lr.emitter;
          rr.emitter = tr.VKr()
        }
        if (Lr.particleEmitterType && (rr.particleEmitterType = Lr.particleEmitterType.serialize()), Lr.particleTexture)
          if (tr) rr.texture = Lr.particleTexture.serialize();
          else {
            const tr = Lr.particleTexture;
            rr.textureName = Lr.particleTexture.name, rr.invertY = !!tr._invertY;
            const pr = {};
            for (const rr of XL) pr[rr] = tr[rr];
            pr.samplingMode = tr.samplingMode, rr.textureSettings = pr
          } rr.isLocal = Lr.isLocal, WL.e.AppendSerializedAnimations(Lr, rr), rr.beginAnimationOnStart = Lr.beginAnimationOnStart, rr.beginAnimationFrom = Lr.beginAnimationFrom, rr.beginAnimationTo = Lr.beginAnimationTo, rr.beginAnimationLoop = Lr.beginAnimationLoop, rr.startDelay = Lr.startDelay, rr.renderingGroupId = Lr.renderingGroupId, rr.isBillboardBased = Lr.isBillboardBased, rr.billboardMode = Lr.billboardMode, rr.minAngularSpeed = Lr.minAngularSpeed, rr.maxAngularSpeed = Lr.maxAngularSpeed, rr.minSize = Lr.minSize, rr.maxSize = Lr.maxSize, rr.minScaleX = Lr.minScaleX, rr.maxScaleX = Lr.maxScaleX, rr.minScaleY = Lr.minScaleY, rr.maxScaleY = Lr.maxScaleY, rr.minEmitPower = Lr.minEmitPower, rr.maxEmitPower = Lr.maxEmitPower, rr.minLifeTime = Lr.minLifeTime, rr.maxLifeTime = Lr.maxLifeTime, rr.emitRate = Lr.emitRate, rr.gravity = Lr.gravity.VKr(), rr.noiseStrength = Lr.noiseStrength.VKr(), rr.color1 = Lr.color1.VKr(), rr.color2 = Lr.color2.VKr(), rr.colorDead = Lr.colorDead.VKr(), rr.updateSpeed = Lr.updateSpeed, rr.targetStopDuration = Lr.targetStopDuration, rr.blendMode = Lr.blendMode, rr.preWarmCycles = Lr.preWarmCycles, rr.preWarmStepOffset = Lr.preWarmStepOffset, rr.minInitialRotation = Lr.minInitialRotation, rr.maxInitialRotation = Lr.maxInitialRotation, rr.startSpriteCellID = Lr.startSpriteCellID, rr.spriteCellLoop = Lr.spriteCellLoop, rr.endSpriteCellID = Lr.endSpriteCellID, rr.spriteCellChangeSpeed = Lr.spriteCellChangeSpeed, rr.spriteCellWidth = Lr.spriteCellWidth, rr.spriteCellHeight = Lr.spriteCellHeight, rr.spriteRandomStartCell = Lr.spriteRandomStartCell, rr.isAnimationSheetEnabled = Lr.isAnimationSheetEnabled, rr.useLogarithmicDepth = Lr.useLogarithmicDepth;
        const pr = Lr.getColorGradients();
        if (pr) {
          rr.colorGradients = [];
          for (const Lr of pr) {
            const tr = {
              gradient: Lr.gradient,
              color1: Lr.color1.VKr()
            };
            Lr.color2 ? tr.color2 = Lr.color2.VKr() : tr.color2 = Lr.color1.VKr(), rr.colorGradients.push(tr)
          }
        }
        const sr = Lr.getRampGradients();
        if (sr) {
          rr.rampGradients = [];
          for (const Lr of sr) {
            const tr = {
              gradient: Lr.gradient,
              color: Lr.color.VKr()
            };
            rr.rampGradients.push(tr)
          }
          rr.useRampGradients = Lr.useRampGradients
        }
        const Kr = Lr.getColorRemapGradients();
        if (Kr) {
          rr.colorRemapGradients = [];
          for (const Lr of Kr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.colorRemapGradients.push(tr)
          }
        }
        const Cr = Lr.getAlphaRemapGradients();
        if (Cr) {
          rr.alphaRemapGradients = [];
          for (const Lr of Cr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.alphaRemapGradients.push(tr)
          }
        }
        const br = Lr.getSizeGradients();
        if (br) {
          rr.sizeGradients = [];
          for (const Lr of br) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.sizeGradients.push(tr)
          }
        }
        const kr = Lr.getAngularSpeedGradients();
        if (kr) {
          rr.angularSpeedGradients = [];
          for (const Lr of kr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.angularSpeedGradients.push(tr)
          }
        }
        const Sr = Lr.getVelocityGradients();
        if (Sr) {
          rr.velocityGradients = [];
          for (const Lr of Sr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.velocityGradients.push(tr)
          }
        }
        const Rr = Lr.getDragGradients();
        if (Rr) {
          rr.dragGradients = [];
          for (const Lr of Rr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.dragGradients.push(tr)
          }
        }
        const Nr = Lr.getEmitRateGradients();
        if (Nr) {
          rr.emitRateGradients = [];
          for (const Lr of Nr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.emitRateGradients.push(tr)
          }
        }
        const yr = Lr.getStartSizeGradients();
        if (yr) {
          rr.startSizeGradients = [];
          for (const Lr of yr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.startSizeGradients.push(tr)
          }
        }
        const qr = Lr.getLifeTimeGradients();
        if (qr) {
          rr.lifeTimeGradients = [];
          for (const Lr of qr) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.lifeTimeGradients.push(tr)
          }
        }
        const Br = Lr.getLimitVelocityGradients();
        if (Br) {
          rr.limitVelocityGradients = [];
          for (const Lr of Br) {
            const tr = {
              gradient: Lr.gradient,
              factor1: Lr.factor1
            };
            void 0 !== Lr.factor2 ? tr.factor2 = Lr.factor2 : tr.factor2 = Lr.factor1, rr.limitVelocityGradients.push(tr)
          }
          rr.limitVelocityDamping = Lr.limitVelocityDamping
        }
        Lr.noiseTexture && (rr.noiseTexture = Lr.noiseTexture.serialize())
      }
      clone(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = {
          ...this._customWrappers
        };
        let sr = null;
        const Kr = this._engine;
        if ((0, Jr.b)(Kr.createEffectForParticles) && null != this.customShader) {
          sr = this.customShader;
          const rr = sr.shaderOptions.defines.length > 0 ? sr.shaderOptions.defines.join("\n") : "",
            Lr = Kr.createEffectForParticles(sr.shaderPath.fragmentElement, sr.shaderOptions.uniforms, sr.shaderOptions.samplers, rr);
          pr[0] ? pr[0].effect = Lr : this.setCustomEffect(Lr, 0)
        }
        const Cr = this.serialize(tr),
          br = !1 === tr && this.particleTexture ? this.particleTexture.clone() : null;
        br && (Cr.textureName = void 0);
        const kr = ML.Parse(Cr, this._scene || this._engine, this._rootUrl);
        return kr.name = rr, kr.customShader = sr, kr._customWrappers = pr, br && (kr.particleTexture = br), void 0 === Lr && (Lr = this.emitter), this.noiseTexture && (kr.noiseTexture = this.noiseTexture.clone()), kr.emitter = Lr, this.preventAutoStart || kr.start(), kr
      }
    }
    ML.BILLBOARDMODE_Y = 2, ML.BILLBOARDMODE_ALL = 7, ML.BILLBOARDMODE_STRETCHED = 8, ML.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let hL = !1;
    hL || (hL = !0, TL._ParseParticleSystem = ML.Parse)
  },
  54934: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SkyMaterial: () => wr,
      _MaxColorValueForRenderTarget: () => vr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42797),
      Cr = tr(39277),
      br = tr(43068),
      kr = tr(43131),
      Sr = tr(54882),
      Rr = tr(43761),
      Nr = tr(42860),
      yr = tr(39332),
      qr = tr(43160),
      Br = tr(43135),
      ar = tr(43117),
      er = tr(43108);
    class Zr extends br.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function vr(rr) {
      switch (rr) {
        case Sr.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Sr.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let wr = (() => {
      var rr;
      let Lr, br, Sr, yr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr = kr.b,
        ir = [],
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        Ar = [],
        dr = [],
        Ir = [],
        Xr = [],
        Mr = [],
        hr = [],
        mr = [],
        Gr = [],
        Qr = [],
        Vr = [],
        zr = [],
        Ur = [],
        rL = [],
        LL = [],
        tL = [],
        pL = [],
        sL = [],
        KL = [],
        CL = [],
        bL = [],
        kL = [];
      return rr = class extends Fr {
        constructor(rr, Lr) {
          super(rr, Lr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, pr.j)(this, ir, 1), this.turbidity = ((0, pr.j)(this, nr), (0, pr.j)(this, Dr, 10)), this.rayleigh = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, 2)), this.mieCoefficient = ((0, pr.j)(this, Wr), (0, pr.j)(this, Pr, .005)), this.mieDirectionalG = ((0, pr.j)(this, or), (0, pr.j)(this, Or, .8)), this.distance = ((0, pr.j)(this, Ar), (0, pr.j)(this, dr, 500)), this.inclination = ((0, pr.j)(this, Ir), (0, pr.j)(this, Xr, .49)), this.azimuth = ((0, pr.j)(this, Mr), (0, pr.j)(this, hr, .25)), this.sunPosition = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, new Cr.ra(0, 100, 0))), this.useSunPosition = ((0, pr.j)(this, Qr), (0, pr.j)(this, Vr, !1)), this.cameraOffset = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, Cr.ra.Zero())), this.up = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, Cr.ra.Up())), this.dithering = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, !1)), this.rawHdrOutput = ((0, pr.j)(this, sL), (0, pr.j)(this, KL, !1)), this.cloudiness = ((0, pr.j)(this, CL), (0, pr.j)(this, bL, 0)), this._cameraPosition = ((0, pr.j)(this, kL), Cr.ra.Zero()), this._skyOrientation = new Cr.Quaternion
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
        isReadyForSubMesh(Lr, tr) {
          const pr = tr._drawWrapper;
          if (this.isFrozen && pr.effect && pr._wasPreviouslyReady) return !0;
          tr.materialDefines || (tr.materialDefines = new Zr);
          const sr = tr.materialDefines,
            Kr = this.rM();
          if (this._isReadyForSubMesh(tr)) return !0;
          if ((0, er.ab)(Lr, Kr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, sr, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, er.T)(Lr, sr, !0, !1), sr.IMAGEPROCESSINGPOSTPROCESS !== Kr.imageProcessingConfiguration.applyByPostProcess && sr.markAsMiscDirty(), sr.DITHER !== this.dithering && sr.markAsMiscDirty(), sr.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && sr.markAsMiscDirty(), sr.isDirty) {
            sr.markAsProcessed(), Kr.resetCachedMaterial();
            const Lr = new Br.d;
            sr.FOG && Lr.addFallback(1, "FOG"), sr.IMAGEPROCESSINGPOSTPROCESS = Kr.imageProcessingConfiguration.applyByPostProcess, sr.DITHER = this.dithering, sr.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const pr = [Rr.f.PositionKind];
            sr.VERTEXCOLOR && pr.push(Rr.f.ColorKind);
            const Cr = "sky",
              br = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, ar.d)(br);
            const kr = sr.toString();
            tr.setEffect(Kr.zB().createEffect(Cr, {
              attributes: pr,
              uniformsNames: br,
              uniformBuffersNames: [],
              samplers: [],
              defines: kr,
              fallbacks: Lr,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: rr._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Kr.zB()), sr, this._materialContext)
          }
          return !(!tr.effect || !tr.effect.isReady()) && (sr._renderId = Kr.getRenderId(), pr._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(rr, Lr, tr) {
          const pr = this.rM(),
            sr = tr.materialDefines;
          if (!sr) return;
          const Kr = tr.effect;
          if (!Kr) return;
          this._activeEffect = Kr, this.bindOnlyWorldMatrix(rr), this._activeEffect.setMatrix("viewProjection", pr.getTransformMatrix()), this._mustRebind(pr, Kr, tr) && ((0, ar.g)(Kr, this, pr), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, er.p)(sr, Kr, pr)), pr.fogEnabled && Lr.applyFog && pr.fogMode !== Nr.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", pr.getViewMatrix()), (0, er.g)(pr, Lr, this._activeEffect, this.rawHdrOutput);
          const br = pr.activeCamera;
          if (br) {
            const rr = br.getWorldMatrix();
            this._cameraPosition.x = rr.m[12], this._cameraPosition.y = rr.m[13], this._cameraPosition.z = rr.m[14], this._activeEffect.setVector3("cameraPosition", Cr.TmpVectors.ra[0].gJ(this._cameraPosition).rSr(pr.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const rr = pr.zB()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", vr(rr?.texture?.type))
          }
          if (!this.useSunPosition) {
            const rr = Math.PI * (this.inclination - .5),
              Lr = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Lr) * Math.cos(rr), this.sunPosition.y = this.distance * Math.sin(-rr), this.sunPosition.z = this.distance * Math.sin(Lr) * Math.cos(rr), Cr.Quaternion.FromUnitVectorsToRef(Cr.ra.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Lr, this._activeEffect, tr)
        }
        getAnimatables() {
          return []
        }
        dispose(rr) {
          super.dispose(rr)
        }
        clone(Lr) {
          return Kr.e.Clone((() => new rr(Lr, this.rM())), this)
        }
        serialize() {
          const rr = super.serialize();
          return rr.customType = "BABYLON.SkyMaterial", rr
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Lr, tr, pr) {
          return Kr.e.Parse((() => new rr(Lr.name, tr)), Lr, tr, pr)
        }
      }, (() => {
        const tr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fr[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, sr.T)()], br = [(0, sr.T)()], Sr = [(0, sr.T)()], yr = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.P)()], lr = [(0, sr.T)()], fr = [(0, sr.P)()], ur = [(0, sr.P)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: rr => "luminance" in rr,
            get: rr => rr.luminance,
            set: (rr, Lr) => {
              rr.luminance = Lr
            }
          },
          metadata: tr
        }, ir, nr), (0, pr.h)(null, null, br, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: rr => "turbidity" in rr,
            get: rr => rr.turbidity,
            set: (rr, Lr) => {
              rr.turbidity = Lr
            }
          },
          metadata: tr
        }, Dr, Tr), (0, pr.h)(null, null, Sr, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: rr => "rayleigh" in rr,
            get: rr => rr.rayleigh,
            set: (rr, Lr) => {
              rr.rayleigh = Lr
            }
          },
          metadata: tr
        }, Jr, Wr), (0, pr.h)(null, null, yr, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: rr => "mieCoefficient" in rr,
            get: rr => rr.mieCoefficient,
            set: (rr, Lr) => {
              rr.mieCoefficient = Lr
            }
          },
          metadata: tr
        }, Pr, or), (0, pr.h)(null, null, wr, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: rr => "mieDirectionalG" in rr,
            get: rr => rr.mieDirectionalG,
            set: (rr, Lr) => {
              rr.mieDirectionalG = Lr
            }
          },
          metadata: tr
        }, Or, Ar), (0, pr.h)(null, null, xr, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: rr => "distance" in rr,
            get: rr => rr.distance,
            set: (rr, Lr) => {
              rr.distance = Lr
            }
          },
          metadata: tr
        }, dr, Ir), (0, pr.h)(null, null, jr, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: rr => "inclination" in rr,
            get: rr => rr.inclination,
            set: (rr, Lr) => {
              rr.inclination = Lr
            }
          },
          metadata: tr
        }, Xr, Mr), (0, pr.h)(null, null, gr, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: rr => "azimuth" in rr,
            get: rr => rr.azimuth,
            set: (rr, Lr) => {
              rr.azimuth = Lr
            }
          },
          metadata: tr
        }, hr, mr), (0, pr.h)(null, null, cr, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: rr => "sunPosition" in rr,
            get: rr => rr.sunPosition,
            set: (rr, Lr) => {
              rr.sunPosition = Lr
            }
          },
          metadata: tr
        }, Gr, Qr), (0, pr.h)(null, null, lr, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSunPosition" in rr,
            get: rr => rr.useSunPosition,
            set: (rr, Lr) => {
              rr.useSunPosition = Lr
            }
          },
          metadata: tr
        }, Vr, zr), (0, pr.h)(null, null, fr, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: rr => "cameraOffset" in rr,
            get: rr => rr.cameraOffset,
            set: (rr, Lr) => {
              rr.cameraOffset = Lr
            }
          },
          metadata: tr
        }, Ur, rL), (0, pr.h)(null, null, ur, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: rr => "up" in rr,
            get: rr => rr.up,
            set: (rr, Lr) => {
              rr.up = Lr
            }
          },
          metadata: tr
        }, LL, tL), (0, pr.h)(null, null, Hr, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: rr => "dithering" in rr,
            get: rr => rr.dithering,
            set: (rr, Lr) => {
              rr.dithering = Lr
            }
          },
          metadata: tr
        }, pL, sL), (0, pr.h)(null, null, Er, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: rr => "rawHdrOutput" in rr,
            get: rr => rr.rawHdrOutput,
            set: (rr, Lr) => {
              rr.rawHdrOutput = Lr
            }
          },
          metadata: tr
        }, KL, CL), (0, pr.h)(null, null, Yr, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: rr => "cloudiness" in rr,
            get: rr => rr.cloudiness,
            set: (rr, Lr) => {
              rr.cloudiness = Lr
            }
          },
          metadata: tr
        }, bL, kL), tr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: tr
        })
      })(), rr._ShaderLoader = new qr.c((() => [tr.e(664).then((() => tr(65569))), tr.e(657).then((() => tr(65571)))]), (() => [tr.e(681).then((() => tr(65579))), tr.e(675).then((() => tr(65584)))])), rr
    })();
    (0, yr.h)("BABYLON.SkyMaterial", wr)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);