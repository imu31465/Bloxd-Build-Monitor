export const id = 362;
export const ids = [362];
export const modules = {
  63843: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(41527),
      xr = or(63845);
    class Vr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = or, this.Amr = [], this._maxBlockCapacity = Wr || 64, this._selectionContent = new mr.c(1024), this._creationFunc = rr
      }
      update(rr, Wr, or) {
        xr.d._CreateBlocks(rr, Wr, or, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Rmr(rr) {
        for (let Wr = 0; Wr < this.blocks.length; Wr++) {
          this.blocks[Wr].addEntry(rr)
        }
      }
      tmr(rr) {
        for (let Wr = 0; Wr < this.blocks.length; Wr++) {
          this.blocks[Wr].removeEntry(rr)
        }
      }
      select(rr, Wr) {
        this._selectionContent.reset();
        for (let or = 0; or < this.blocks.length; or++) {
          this.blocks[or].select(rr, this._selectionContent, Wr)
        }
        return Wr ? this._selectionContent.concat(this.Amr) : this._selectionContent.concatWithNoDuplicate(this.Amr), this._selectionContent
      }
      intersects(rr, Wr, or) {
        this._selectionContent.reset();
        for (let mr = 0; mr < this.blocks.length; mr++) {
          this.blocks[mr].intersects(rr, Wr, this._selectionContent, or)
        }
        return or ? this._selectionContent.concat(this.Amr) : this._selectionContent.concatWithNoDuplicate(this.Amr), this._selectionContent
      }
      intersectsRay(rr) {
        this._selectionContent.reset();
        for (let Wr = 0; Wr < this.blocks.length; Wr++) {
          this.blocks[Wr].intersectsRay(rr, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.Amr), this._selectionContent
      }
    }
    Vr.CreationFuncForMeshes = (rr, Wr) => {
      const or = rr.p_();
      !rr.isBlocked && or.boundingBox.intersectsMinMax(Wr.Yor, Wr.Tor) && Wr.entries.push(rr)
    }, Vr.CreationFuncForSubMeshes = (rr, Wr) => {
      rr.p_().boundingBox.intersectsMinMax(Wr.Yor, Wr.Tor) && Wr.entries.push(rr)
    }
  },
  63845: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(41374),
      xr = or(41712);
    class Vr {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.entries = [], this.fmr = new Array, this._capacity = or, this._depth = mr, this._maxDepth = xr, this._creationFunc = Vr, this._minPoint = rr, this._maxPoint = Wr, this.fmr.push(rr.clone()), this.fmr.push(Wr.clone()), this.fmr.push(rr.clone()), this.fmr[2].x = Wr.x, this.fmr.push(rr.clone()), this.fmr[3].y = Wr.y, this.fmr.push(rr.clone()), this.fmr[4].z = Wr.z, this.fmr.push(Wr.clone()), this.fmr[5].z = rr.z, this.fmr.push(Wr.clone()), this.fmr[6].x = rr.x, this.fmr.push(Wr.clone()), this.fmr[7].y = rr.y
      }
      get capacity() {
        return this._capacity
      }
      get Yor() {
        return this._minPoint
      }
      get Tor() {
        return this._maxPoint
      }
      addEntry(rr) {
        if (this.blocks)
          for (let Wr = 0; Wr < this.blocks.length; Wr++) {
            this.blocks[Wr].addEntry(rr)
          } else this._creationFunc(rr, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(rr) {
        if (this.blocks) {
          for (let Wr = 0; Wr < this.blocks.length; Wr++) {
            this.blocks[Wr].removeEntry(rr)
          }
          return
        }
        const Wr = this.entries.indexOf(rr);
        Wr > -1 && this.entries.splice(Wr, 1)
      }
      addEntries(rr) {
        for (let Wr = 0; Wr < rr.length; Wr++) {
          const or = rr[Wr];
          this.addEntry(or)
        }
      }
      select(rr, Wr, or) {
        if (xr.e.IsInFrustum(this.fmr, rr)) {
          if (this.blocks) {
            for (let mr = 0; mr < this.blocks.length; mr++) {
              this.blocks[mr].select(rr, Wr, or)
            }
            return
          }
          or ? Wr.concat(this.entries) : Wr.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(rr, Wr, or, mr) {
        if (xr.e.IntersectsSphere(this._minPoint, this._maxPoint, rr, Wr)) {
          if (this.blocks) {
            for (let xr = 0; xr < this.blocks.length; xr++) {
              this.blocks[xr].intersects(rr, Wr, or, mr)
            }
            return
          }
          mr ? or.concat(this.entries) : or.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(rr, Wr) {
        if (rr.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let or = 0; or < this.blocks.length; or++) {
              this.blocks[or].intersectsRay(rr, Wr)
            }
            return
          }
          Wr.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Vr._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(rr, Wr, or, xr, Zr, dr, Rr, gr) {
        Rr.blocks = new Array;
        const Xr = new mr.j((Wr.x - rr.x) / 2, (Wr.y - rr.y) / 2, (Wr.z - rr.z) / 2);
        for (let mr = 0; mr < 2; mr++)
          for (let Wr = 0; Wr < 2; Wr++)
            for (let nr = 0; nr < 2; nr++) {
              const Sr = rr.add(Xr.multiplyByFloats(mr, Wr, nr)),
                Er = rr.add(Xr.multiplyByFloats(mr + 1, Wr + 1, nr + 1)),
                Br = new Vr(Sr, Er, xr, Zr + 1, dr, gr);
              Br.addEntries(or), Rr.blocks.push(Br)
            }
      }
    }
  },
  63852: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr
    });
    var mr = or(41510),
      xr = or(41374),
      Vr = or(41820),
      Zr = or(63803),
      dr = or(41575),
      Rr = or(41209),
      gr = or(63843);
    class Xr {
      constructor(rr) {
        this.name = dr.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Zr.D(xr.j.Zero(), new xr.j(1, 1, 1)), (rr = rr || Rr.d.LastCreatedScene) && (this.xx = rr, this.xx.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.xx.getActiveSubMeshCandidates = rr => this.getActiveSubMeshCandidates(rr), this.xx.getCollidingSubMeshCandidates = (rr, Wr) => this.getCollidingSubMeshCandidates(rr, Wr), this.xx.getIntersectingSubMeshCandidates = (rr, Wr) => this.getIntersectingSubMeshCandidates(rr, Wr))
      }
      register() {
        this.xx.onMeshRemovedObservable.add((rr => {
          const Wr = this.xx.selectionOctree;
          if (void 0 !== Wr && null !== Wr) {
            const or = Wr.Amr.indexOf(rr); - 1 !== or && Wr.Amr.splice(or, 1)
          }
        })), this.xx.onMeshImportedObservable.add((rr => {
          const Wr = this.xx.selectionOctree;
          void 0 !== Wr && null !== Wr && Wr.Rmr(rr)
        }))
      }
      getActiveMeshCandidates() {
        return this.xx.Jmr?.select(this.xx.frustumPlanes) || this.xx._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(rr) {
        if (rr._submeshesOctree && rr.useOctreeForRenderingSelection) {
          return rr._submeshesOctree.select(this.xx.frustumPlanes)
        }
        return this.xx._getDefaultSubMeshCandidates(rr)
      }
      getIntersectingSubMeshCandidates(rr, Wr) {
        if (rr._submeshesOctree && rr.useOctreeForPicking) {
          Zr.D.TransformToRef(Wr, rr.getWorldMatrix(), this._tempRay);
          return rr._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.xx._getDefaultSubMeshCandidates(rr)
      }
      getCollidingSubMeshCandidates(rr, Wr) {
        if (rr._submeshesOctree && rr.useOctreeForCollisions) {
          const or = Wr._velocityWorldLength + Math.max(Wr._radius.x, Wr._radius.y, Wr._radius.z);
          return rr._submeshesOctree.intersects(Wr._basePointWorld, or)
        }
        return this.xx._getDefaultSubMeshCandidates(rr)
      }
      rebuild() {}
      dispose() {}
    }
    let nr = !1;
    nr || (nr = !0, mr.g.prototype.createOrUpdateSelectionOctree = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        or = this._getComponent(dr.b.NAME_OCTREE);
      or || (or = new Xr(this), this.ZY(or)), this.Jmr || (this.Jmr = new gr.b(gr.b.CreationFuncForMeshes, rr, Wr));
      const mr = this.getWorldExtends();
      return this.Jmr.update(mr.min, mr.max, this.meshes), this.Jmr
    }, Object.defineProperty(mr.g.prototype, "selectionOctree", {
      get: function() {
        return this.Jmr
      },
      enumerable: !0,
      configurable: !0
    }), Vr.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const or = this.U_();
      let mr = or._getComponent(dr.b.NAME_OCTREE);
      mr || (mr = new Xr(or), or.ZY(mr)), this._submeshesOctree || (this._submeshesOctree = new gr.b(gr.b.CreationFuncForSubMeshes, rr, Wr)), this.computeWorldMatrix(!0);
      const xr = this.p_().boundingBox;
      return this._submeshesOctree.update(xr.minimumWorld, xr.maximumWorld, this.Xw), this._submeshesOctree
    })
  },
  63803: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => ar,
      B: () => Fr,
      D: () => nr,
      d: () => wr,
      g: () => Nr,
      k: () => Br,
      n: () => Er,
      q: () => Ar,
      t: () => Cr,
      w: () => Qr
    });
    var mr = or(41379),
      xr = or(41374),
      Vr = or(41387),
      Zr = or(41703),
      dr = or(41540),
      Rr = or(41209),
      gr = or(41592);
    const Xr = {
      internalPickerForMesh: void 0
    };
    class nr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mr.c;
        this.origin = rr, this.direction = Wr, this.length = or, this.epsilon = xr
      }
      clone() {
        return new nr(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const mr = nr._TmpVector3[0].ior(rr.x - or, rr.y - or, rr.z - or),
          xr = nr._TmpVector3[1].ior(Wr.x + or, Wr.y + or, Wr.z + or);
        let Vr, Zr, dr, Rr, gr = 0,
          Xr = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < mr.x || this.origin.x > xr.x) return !1
        } else if (Vr = 1 / this.direction.x, Zr = (mr.x - this.origin.x) * Vr, dr = (xr.x - this.origin.x) * Vr, dr === -1 / 0 && (dr = 1 / 0), Zr > dr && (Rr = Zr, Zr = dr, dr = Rr), gr = Math.max(Zr, gr), Xr = Math.min(dr, Xr), gr > Xr) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < mr.y || this.origin.y > xr.y) return !1
        } else if (Vr = 1 / this.direction.y, Zr = (mr.y - this.origin.y) * Vr, dr = (xr.y - this.origin.y) * Vr, dr === -1 / 0 && (dr = 1 / 0), Zr > dr && (Rr = Zr, Zr = dr, dr = Rr), gr = Math.max(Zr, gr), Xr = Math.min(dr, Xr), gr > Xr) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < mr.z || this.origin.z > xr.z) return !1
        } else if (Vr = 1 / this.direction.z, Zr = (mr.z - this.origin.z) * Vr, dr = (xr.z - this.origin.z) * Vr, dr === -1 / 0 && (dr = 1 / 0), Zr > dr && (Rr = Zr, Zr = dr, dr = Rr), gr = Math.max(Zr, gr), Xr = Math.min(dr, Xr), gr > Xr) return !1;
        return !0
      }
      intersectsBox(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(rr.minimum, rr.maximum, Wr)
      }
      intersectsSphere(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = rr.center.x - this.origin.x,
          mr = rr.center.y - this.origin.y,
          xr = rr.center.z - this.origin.z,
          Vr = or * or + mr * mr + xr * xr,
          Zr = rr.radius + Wr,
          dr = Zr * Zr;
        if (Vr <= dr) return !0;
        const Rr = or * this.direction.x + mr * this.direction.y + xr * this.direction.z;
        if (Rr < 0) return !1;
        return Vr - Rr * Rr <= dr
      }
      intersectsTriangle(rr, Wr, or) {
        const mr = nr._TmpVector3[0],
          Vr = nr._TmpVector3[1],
          dr = nr._TmpVector3[2],
          Rr = nr._TmpVector3[3],
          gr = nr._TmpVector3[4];
        Wr.subtractToRef(rr, mr), or.subtractToRef(rr, Vr), xr.j.CrossToRef(this.direction, Vr, dr);
        const Xr = xr.j.Dot(mr, dr);
        if (0 === Xr) return null;
        const Sr = 1 / Xr;
        this.origin.subtractToRef(rr, Rr);
        const Er = xr.j.Dot(Rr, dr) * Sr;
        if (Er < -this.epsilon || Er > 1 + this.epsilon) return null;
        xr.j.CrossToRef(Rr, mr, gr);
        const Br = xr.j.Dot(this.direction, gr) * Sr;
        if (Br < -this.epsilon || Er + Br > 1 + this.epsilon) return null;
        const Nr = xr.j.Dot(Vr, gr) * Sr;
        return Nr > this.length || Nr < 0 ? null : new Zr.c(1 - Er - Br, Er, Nr)
      }
      intersectsPlane(rr) {
        let Wr;
        const or = xr.j.Dot(rr.normal, this.direction);
        if (Math.abs(or) < 9.99999997475243e-7) return null;
        {
          const mr = xr.j.Dot(rr.normal, this.origin);
          return Wr = (-rr.d - mr) / or, Wr < 0 ? Wr < -9.99999997475243e-7 ? null : 0 : Wr
        }
      }
      intersectsAxis(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (rr) {
          case "y": {
            const rr = (this.origin.y - Wr) / this.direction.y;
            return rr > 0 ? null : new xr.j(this.origin.x + this.direction.x * -rr, Wr, this.origin.z + this.direction.z * -rr)
          }
          case "x": {
            const rr = (this.origin.x - Wr) / this.direction.x;
            return rr > 0 ? null : new xr.j(Wr, this.origin.y + this.direction.y * -rr, this.origin.z + this.direction.z * -rr)
          }
          case "z": {
            const rr = (this.origin.z - Wr) / this.direction.z;
            return rr > 0 ? null : new xr.j(this.origin.x + this.direction.x * -rr, this.origin.y + this.direction.y * -rr, Wr)
          }
          default:
            return null
        }
      }
      gxr(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vr = arguments.length > 4 ? arguments[4] : void 0,
          Zr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const dr = xr.h.Matrix[0];
        return rr.getWorldMatrix().invertToRef(dr), this._tmpRay ? nr.TransformToRef(this, dr, this._tmpRay) : this._tmpRay = nr.Transform(this, dr), rr.intersects(this._tmpRay, Wr, or, mr, Vr, Zr)
      }
      intersectsMeshes(rr, Wr, or) {
        or ? or.length = 0 : or = [];
        for (let mr = 0; mr < rr.length; mr++) {
          const xr = this.gxr(rr[mr], Wr);
          xr.hit && or.push(xr)
        }
        return or.sort(this._comparePickingInfo), or
      }
      _comparePickingInfo(rr, Wr) {
        return rr.QS < Wr.QS ? -1 : rr.QS > Wr.QS ? 1 : 0
      }
      intersectionSegment(rr, Wr, or) {
        const mr = this.origin,
          Vr = xr.h.uC[0],
          Zr = xr.h.uC[1],
          dr = xr.h.uC[2],
          Rr = xr.h.uC[3];
        Wr.subtractToRef(rr, Vr), this.direction.scaleToRef(nr._Rayl, dr), mr.addToRef(dr, Zr), rr.subtractToRef(mr, Rr);
        const gr = xr.j.Dot(Vr, Vr),
          Xr = xr.j.Dot(Vr, dr),
          Sr = xr.j.Dot(dr, dr),
          Er = xr.j.Dot(Vr, Rr),
          Br = xr.j.Dot(dr, Rr),
          Nr = gr * Sr - Xr * Xr;
        let Ur, zr, Dr = Nr,
          pr = Nr;
        Nr < nr._Smallnum ? (Ur = 0, Dr = 1, zr = Br, pr = Sr) : (Ur = Xr * Br - Sr * Er, zr = gr * Br - Xr * Er, Ur < 0 ? (Ur = 0, zr = Br, pr = Sr) : Ur > Dr && (Ur = Dr, zr = Br + Xr, pr = Sr)), zr < 0 ? (zr = 0, -Er < 0 ? Ur = 0 : -Er > gr ? Ur = Dr : (Ur = -Er, Dr = gr)) : zr > pr && (zr = pr, -Er + Xr < 0 ? Ur = 0 : -Er + Xr > gr ? Ur = Dr : (Ur = -Er + Xr, Dr = gr));
        const Kr = Math.abs(Ur) < nr._Smallnum ? 0 : Ur / Dr,
          Lr = Math.abs(zr) < nr._Smallnum ? 0 : zr / pr,
          lr = xr.h.uC[4];
        dr.scaleToRef(Lr, lr);
        const Qr = xr.h.uC[5];
        Vr.scaleToRef(Kr, Qr), Qr.addInPlace(Rr);
        const Fr = xr.h.uC[6];
        Qr.subtractToRef(lr, Fr);
        return Lr > 0 && Lr <= this.length && Fr.lengthSquared() < or * or ? Qr.length() : -1
      }
      update(rr, Wr, or, mr, Vr, Zr, dr) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          nr._RayDistant || (nr._RayDistant = nr.Zero()), nr._RayDistant.unprojectRayToRef(rr, Wr, or, mr, xr.b.IdentityReadOnly, Zr, dr);
          const Rr = xr.h.Matrix[0];
          Vr.invertToRef(Rr), nr.TransformToRef(nr._RayDistant, Rr, this)
        } else this.unprojectRayToRef(rr, Wr, or, mr, Vr, Zr, dr);
        return this
      }
      static Zero() {
        return new nr(xr.j.Zero(), xr.j.Zero())
      }
      static CreateNew(rr, Wr, or, mr, xr, Vr, Zr) {
        return nr.Zero().update(rr, Wr, or, mr, xr, Vr, Zr)
      }
      static CreateNewFromTo(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xr.b.IdentityReadOnly;
        const mr = new nr(new xr.j(0, 0, 0), new xr.j(0, 0, 0));
        return nr.CreateFromToToRef(rr, Wr, mr, or)
      }
      static CreateFromToToRef(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xr.b.IdentityReadOnly;
        or.origin.f4(rr);
        const Vr = Wr.subtractToRef(rr, or.direction),
          Zr = Math.sqrt(Vr.x * Vr.x + Vr.y * Vr.y + Vr.z * Vr.z);
        return or.length = Zr, or.direction.normalize(), nr.TransformToRef(or, mr, or)
      }
      static Transform(rr, Wr) {
        const or = new nr(new xr.j(0, 0, 0), new xr.j(0, 0, 0));
        return nr.TransformToRef(rr, Wr, or), or
      }
      static TransformToRef(rr, Wr, or) {
        xr.j.TransformCoordinatesToRef(rr.origin, Wr, or.origin), xr.j.TransformNormalToRef(rr.direction, Wr, or.direction), or.length = rr.length, or.epsilon = rr.epsilon;
        const mr = or.direction,
          Vr = mr.length();
        if (0 !== Vr && 1 !== Vr) {
          const rr = 1 / Vr;
          mr.x *= rr, mr.y *= rr, mr.z *= rr, or.length *= Vr
        }
        return or
      }
      unprojectRayToRef(rr, Wr, or, mr, Vr, Zr, dr) {
        const gr = xr.h.Matrix[0];
        Vr.multiplyToRef(Zr, gr), gr.multiplyToRef(dr, gr), gr.invert();
        const Xr = Rr.d.LastCreatedEngine,
          nr = xr.h.uC[0];
        nr.x = rr / or * 2 - 1, nr.y = -(Wr / mr * 2 - 1), nr.z = Xr?.K4 ? 1 : Xr?.isNDCHalfZRange ? 0 : -1;
        const Sr = xr.h.uC[1].ior(nr.x, nr.y, 1 - 1e-8),
          Er = xr.h.uC[2],
          Br = xr.h.uC[3];
        xr.j.TransformCoordinatesToRef(nr, gr, Er), xr.j.TransformCoordinatesToRef(Sr, gr, Br), this.origin.f4(Er), Br.subtractToRef(Er, this.direction), this.direction.normalize()
      }
    }

    function Sr(rr, Wr, or, mr, xr) {
      let Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Zr = nr.Zero();
      return Er(rr, Wr, or, mr, Zr, xr, Vr), Zr
    }

    function Er(rr, Wr, or, mr, Vr, Zr) {
      let dr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Rr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const gr = rr.pD();
      if (!Zr && !(Zr = rr.activeCamera) && !(Zr = rr.cameraToUseForPointers)) return rr;
      const Xr = Zr.viewport,
        nr = gr.getRenderHeight(),
        {
          x: Sr,
          y: Er,
          width: Br,
          height: Nr
        } = Xr.toGlobal(gr.getRenderWidth(), nr),
        Ur = 1 / gr.getHardwareScalingLevel();
      return Wr = Wr * Ur - Sr, or = or * Ur - (nr - Er - Nr), Vr.update(Wr, or, Br, Nr, mr || xr.b.IdentityReadOnly, dr ? xr.b.IdentityReadOnly : Zr.getViewMatrix(), Zr.getProjectionMatrix(), Rr), rr
    }

    function Br(rr, Wr, or, mr) {
      const xr = nr.Zero();
      return Nr(rr, Wr, or, xr, mr), xr
    }

    function Nr(rr, Wr, or, mr, Vr) {
      if (!dr.c) return rr;
      const Zr = rr.pD();
      if (!Vr && !(Vr = rr.activeCamera) && !(Vr = rr.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Rr = Vr.viewport,
        gr = Zr.getRenderHeight(),
        {
          x: Xr,
          y: nr,
          width: Sr,
          height: Er
        } = Rr.toGlobal(Zr.getRenderWidth(), gr),
        Br = xr.b.Identity(),
        Nr = 1 / Zr.getHardwareScalingLevel();
      return Wr = Wr * Nr - Xr, or = or * Nr - (gr - nr - Er), mr.update(Wr, or, Sr, Er, Br, Br, Vr.getProjectionMatrix()), rr
    }

    function Ur(rr, Wr, or, mr, xr, Vr, Zr, dr) {
      return zr(rr, or, mr, Wr(mr, or.enableDistantPicking), xr, Vr, Zr, dr)
    }

    function zr(rr, Wr, or, mr, xr, Vr, Zr, dr) {
      const Rr = Wr.intersects(mr, xr, Zr, Vr, or, dr);
      return Rr && Rr.hit ? !xr && null != rr && Rr.QS >= rr.QS ? null : Rr : null
    }

    function Dr(rr, Wr) {
      return "InstancedLinesMesh" === rr || "LinesMesh" === rr ? Wr.intersectionThreshold : 0
    }

    function pr(rr) {
      const Wr = rr.getClassName();
      if ("GreasedLineMesh" === Wr) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const or = rr.rawBoundingInfo;
      return {
        rawBoundingInfo: or,
        intersectionThreshold: or ? Dr(Wr, rr) : 0
      }
    }

    function Kr(rr, Wr, or, mr, xr) {
      const Vr = rr(or, Wr.enableDistantPicking);
      return Vr.intersectsSphere(mr.umr, xr) && Vr.intersectsBox(mr.boundingBox, xr) ? Vr : null
    }

    function Lr(rr, Wr, or, mr, Vr, Zr) {
      let Rr = null;
      const gr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
        nr = rr.cameraToUseForPointers || rr.activeCamera,
        Sr = Xr.internalPickerForMesh || Ur,
        Er = Sr === Ur;
      for (let dr = 0; dr < rr.meshes.length; dr++) {
        const Xr = rr.meshes[dr];
        if (or) {
          if (!or(Xr, -1)) continue
        } else if (!Xr.isEnabled() || !Xr.isVisible || !Xr.nH) continue;
        const Br = gr && Xr.isWorldMatrixCameraDependent(),
          Nr = Xr.computeWorldMatrix(Br, nr);
        if (Xr.hasThinInstances && Xr.cxr) {
          const rr = Sr(Rr, Wr, Xr, Nr, !0, !0, Zr);
          if (rr) {
            if (Vr) return rr;
            const {
              rawBoundingInfo: dr,
              intersectionThreshold: gr
            } = pr(Xr), nr = Xr._thinInstanceDataStorage.matrixData;
            if (nr) {
              const rr = xr.h.Matrix[0],
                Br = xr.h.Matrix[1],
                Ur = Math.min(Xr.Gxr, nr.length >> 4);
              for (let Dr = 0; Dr < Ur; Dr++) {
                if (or && !or(Xr, Dr)) continue;
                xr.b.FromArrayToRef(nr, Dr << 4, rr), rr.multiplyToRef(Nr, Br);
                const Ur = Er && dr ? Kr(Wr, Xr, Br, dr, gr) : null;
                if (Er && dr && !Ur) continue;
                const pr = Er && Ur ? zr(Rr, Xr, Br, Ur, mr, Vr, Zr, !0) : Sr(Rr, Wr, Xr, Br, mr, Vr, Zr, !0);
                if (pr && (Rr = pr, Rr.thinInstanceIndex = Dr, mr)) return Rr
              }
            }
          }
        } else {
          const rr = Sr(Rr, Wr, Xr, Nr, mr, Vr, Zr);
          if (rr && (Rr = rr, mr)) return Rr
        }
      }
      return Rr || new dr.c
    }

    function lr(rr, Wr, or, mr) {
      if (!dr.c) return null;
      const Vr = [],
        Zr = !!(rr.activeCameras && rr.activeCameras.length > 1 && rr.cameraToUseForPointers !== rr.activeCamera),
        Rr = rr.cameraToUseForPointers || rr.activeCamera,
        gr = Xr.internalPickerForMesh || Ur,
        nr = gr === Ur;
      for (let dr = 0; dr < rr.meshes.length; dr++) {
        const Xr = rr.meshes[dr];
        if (or) {
          if (!or(Xr, -1)) continue
        } else if (!Xr.isEnabled() || !Xr.isVisible || !Xr.nH) continue;
        const Sr = Zr && Xr.isWorldMatrixCameraDependent(),
          Er = Xr.computeWorldMatrix(Sr, Rr);
        if (Xr.hasThinInstances && Xr.cxr) {
          if (gr(null, Wr, Xr, Er, !0, !0, mr)) {
            const {
              rawBoundingInfo: rr,
              intersectionThreshold: Zr
            } = pr(Xr), dr = Xr._thinInstanceDataStorage.matrixData;
            if (dr) {
              const Rr = xr.h.Matrix[0],
                Sr = xr.h.Matrix[1],
                Br = Math.min(Xr.Gxr, dr.length >> 4);
              for (let Nr = 0; Nr < Br; Nr++) {
                if (or && !or(Xr, Nr)) continue;
                xr.b.FromArrayToRef(dr, Nr << 4, Rr), Rr.multiplyToRef(Er, Sr);
                const Br = nr && rr ? Kr(Wr, Xr, Sr, rr, Zr) : null;
                if (nr && rr && !Br) continue;
                const Ur = nr && Br ? zr(null, Xr, Sr, Br, !1, !1, mr, !0) : gr(null, Wr, Xr, Sr, !1, !1, mr, !0);
                Ur && (Ur.thinInstanceIndex = Nr, Vr.push(Ur))
              }
            }
          }
        } else {
          const rr = gr(null, Wr, Xr, Er, !1, !1, mr);
          rr && Vr.push(rr)
        }
      }
      return Vr
    }

    function Qr(rr, Wr, or, mr, Vr, Zr) {
      if (!dr.c) return null;
      const Rr = Lr(rr, (mr => (rr._tempPickingRay || (rr._tempPickingRay = nr.Zero()), Er(rr, Wr, or, mr, rr._tempPickingRay, Zr || null), rr._tempPickingRay)), mr, Vr, !0);
      return Rr && (Rr.ray = Sr(rr, Wr, or, xr.b.Identity(), Zr || null)), Rr
    }

    function Fr(rr, Wr, or, mr, Vr, Zr, dr) {
      const Rr = Lr(rr, ((mr, xr) => (rr._tempPickingRay || (rr._tempPickingRay = nr.Zero()), Er(rr, Wr, or, mr, rr._tempPickingRay, Zr || null, !1, xr), rr._tempPickingRay)), mr, Vr, !1, dr);
      return Rr && (Rr.ray = Sr(rr, Wr, or, xr.b.Identity(), Zr || null)), Rr
    }

    function ar(rr, Wr, or, mr, Vr) {
      const Zr = Lr(rr, (or => (rr._pickWithRayInverseMatrix || (rr._pickWithRayInverseMatrix = xr.b.Identity()), or.invertToRef(rr._pickWithRayInverseMatrix), rr._cachedRayForTransform || (rr._cachedRayForTransform = nr.Zero()), nr.TransformToRef(Wr, rr._pickWithRayInverseMatrix, rr._cachedRayForTransform), rr._cachedRayForTransform)), or, mr, !1, Vr);
      return Zr && (Zr.ray = Wr), Zr
    }

    function Cr(rr, Wr, or, mr, xr, Vr) {
      return lr(rr, (mr => Sr(rr, Wr, or, mr, xr || null)), mr, Vr)
    }

    function Ar(rr, Wr, or, mr) {
      return lr(rr, (or => (rr._pickWithRayInverseMatrix || (rr._pickWithRayInverseMatrix = xr.b.Identity()), or.invertToRef(rr._pickWithRayInverseMatrix), rr._cachedRayForTransform || (rr._cachedRayForTransform = nr.Zero()), nr.TransformToRef(Wr, rr._pickWithRayInverseMatrix, rr._cachedRayForTransform), rr._cachedRayForTransform)), or, mr)
    }

    function fr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        mr = arguments.length > 3 ? arguments[3] : void 0,
        Vr = arguments.length > 4 ? arguments[4] : void 0;
      mr || (mr = rr.getWorldMatrix()), Wr.length = or, Vr ? Wr.origin.f4(Vr) : Wr.origin.f4(rr.position);
      const Zr = xr.h.uC[2];
      Zr.set(0, 0, rr._scene.useRightHandedSystem ? -1 : 1);
      const dr = xr.h.uC[3];
      return xr.j.TransformNormalToRef(Zr, mr, dr), xr.j.NormalizeToRef(dr, Wr.direction), Wr
    }

    function wr(rr, Wr) {
      Wr && (Wr.prototype.getForwardRay = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Wr = arguments.length > 1 ? arguments[1] : void 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        return fr(this, new nr(xr.j.Zero(), xr.j.Zero(), rr), rr, Wr, or)
      }, Wr.prototype.getForwardRayToRef = function(rr) {
        return fr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), rr && (gr.d._IsPickingAvailable = !0, rr.prototype.createPickingRay = function(rr, Wr, or, mr) {
        return Sr(this, rr, Wr, or, mr, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    nr._TmpVector3 = (0, Vr.e)(6, xr.j.Zero), nr._RayDistant = nr.Zero(), nr._Smallnum = 1e-8, nr._Rayl = 1e9
  },
  63797: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr.D
    });
    var mr = or(41510),
      xr = or(41630),
      Vr = or(63803);
    let Zr = !1;
    Zr || (Zr = !0, (0, Vr.d)(mr.g, xr.c), mr.g.prototype.createPickingRayToRef = function(rr, Wr, or, mr, xr) {
      let Zr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        dr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Vr.n)(this, rr, Wr, or, mr, xr, Zr, dr)
    }, mr.g.prototype.createPickingRayInCameraSpace = function(rr, Wr, or) {
      return (0, Vr.k)(this, rr, Wr, or)
    }, mr.g.prototype.createPickingRayInCameraSpaceToRef = function(rr, Wr, or, mr) {
      return (0, Vr.g)(this, rr, Wr, or, mr)
    }, mr.g.prototype.pickWithBoundingInfo = function(rr, Wr, or, mr, xr) {
      return (0, Vr.w)(this, rr, Wr, or, mr, xr)
    }, mr.g.prototype.OE = function(rr, Wr, or, mr, xr, Zr) {
      let dr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Vr.B)(this, rr, Wr, or, mr, xr, Zr, dr)
    }, mr.g.prototype.pickWithRay = function(rr, Wr, or, mr) {
      return (0, Vr.A)(this, rr, Wr, or, mr)
    }, mr.g.prototype.multiPick = function(rr, Wr, or, mr, xr) {
      return (0, Vr.t)(this, rr, Wr, or, mr, xr)
    }, mr.g.prototype.multiPickWithRay = function(rr, Wr, or) {
      return (0, Vr.q)(this, rr, Wr, or)
    })
  },
  63841: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    class mr {}
    mr.AUTOSAMPLERSUFFIX = "Sampler", mr.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", mr.ALPHA_DISABLE = 0, mr.ALPHA_ADD = 1, mr.ALPHA_COMBINE = 2, mr.ALPHA_SUBTRACT = 3, mr.ALPHA_MULTIPLY = 4, mr.ALPHA_MAXIMIZED = 5, mr.ALPHA_ONEONE = 6, mr.ALPHA_PREMULTIPLIED = 7, mr.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, mr.ALPHA_INTERPOLATE = 9, mr.ALPHA_SCREENMODE = 10, mr.ALPHA_ONEONE_ONEONE = 11, mr.ALPHA_ALPHATOCOLOR = 12, mr.ALPHA_REVERSEONEMINUS = 13, mr.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, mr.ALPHA_ONEONE_ONEZERO = 15, mr.ALPHA_EXCLUSION = 16, mr.ALPHA_LAYER_ACCUMULATE = 17, mr.ALPHA_MIN = 18, mr.ALPHA_MAX = 19, mr.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, mr.ALPHA_REPLACE_COLOR = 21, mr.ALPHA_EQUATION_ADD = 0, mr.ALPHA_EQUATION_SUBSTRACT = 1, mr.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, mr.ALPHA_EQUATION_MAX = 3, mr.ALPHA_EQUATION_MIN = 4, mr.ALPHA_EQUATION_DARKEN = 5, mr.DELAYLOADSTATE_NONE = 0, mr.DELAYLOADSTATE_LOADED = 1, mr.DELAYLOADSTATE_LOADING = 2, mr.DELAYLOADSTATE_NOTLOADED = 4, mr.NEVER = 512, mr.ALWAYS = 519, mr.LESS = 513, mr.EQUAL = 514, mr.LEQUAL = 515, mr.GREATER = 516, mr.GEQUAL = 518, mr.NOTEQUAL = 517, mr.KEEP = 7680, mr.ZERO = 0, mr.REPLACE = 7681, mr.INCR = 7682, mr.DECR = 7683, mr.INVERT = 5386, mr.INCR_WRAP = 34055, mr.DECR_WRAP = 34056, mr.TEXTURE_CLAMP_ADDRESSMODE = 0, mr.TEXTURE_WRAP_ADDRESSMODE = 1, mr.TEXTURE_MIRROR_ADDRESSMODE = 2, mr.TEXTURE_REPETITION_NONE = 0, mr.TEXTURE_REPETITION_NOISE_BLEND = 1, mr.TEXTURE_REPETITION_HEX_TILING = 2, mr.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, mr.TEXTURE_REPETITION_VORONOI_BOMBING = 4, mr.TEXTURE_CREATIONFLAG_STORAGE = 1, mr.TEXTUREFORMAT_ALPHA = 0, mr.TEXTUREFORMAT_LUMINANCE = 1, mr.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, mr.TEXTUREFORMAT_RGB = 4, mr.TEXTUREFORMAT_RGBA = 5, mr.TEXTUREFORMAT_RED = 6, mr.TEXTUREFORMAT_R = 6, mr.TEXTUREFORMAT_R16_UNORM = 33322, mr.TEXTUREFORMAT_RG16_UNORM = 33324, mr.TEXTUREFORMAT_RGB16_UNORM = 32852, mr.TEXTUREFORMAT_RGBA16_UNORM = 32859, mr.TEXTUREFORMAT_R16_SNORM = 36760, mr.TEXTUREFORMAT_RG16_SNORM = 36761, mr.TEXTUREFORMAT_RGB16_SNORM = 36762, mr.TEXTUREFORMAT_RGBA16_SNORM = 36763, mr.TEXTUREFORMAT_RG = 7, mr.TEXTUREFORMAT_RED_INTEGER = 8, mr.TEXTUREFORMAT_R_INTEGER = 8, mr.TEXTUREFORMAT_RG_INTEGER = 9, mr.TEXTUREFORMAT_RGB_INTEGER = 10, mr.TEXTUREFORMAT_RGBA_INTEGER = 11, mr.TEXTUREFORMAT_BGRA = 12, mr.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, mr.TEXTUREFORMAT_DEPTH32_FLOAT = 14, mr.TEXTUREFORMAT_DEPTH16 = 15, mr.TEXTUREFORMAT_DEPTH24 = 16, mr.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, mr.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, mr.TEXTUREFORMAT_STENCIL8 = 19, mr.TEXTUREFORMAT_UNDEFINED = 4294967295, mr.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, mr.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, mr.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, mr.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, mr.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, mr.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, mr.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, mr.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, mr.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, mr.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, mr.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, mr.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, mr.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, mr.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, mr.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, mr.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, mr.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, mr.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, mr.TEXTURETYPE_UNSIGNED_BYTE = 0, mr.TEXTURETYPE_UNSIGNED_INT = 0, mr.TEXTURETYPE_FLOAT = 1, mr.TEXTURETYPE_HALF_FLOAT = 2, mr.TEXTURETYPE_BYTE = 3, mr.TEXTURETYPE_SHORT = 4, mr.TEXTURETYPE_UNSIGNED_SHORT = 5, mr.TEXTURETYPE_INT = 6, mr.TEXTURETYPE_UNSIGNED_INTEGER = 7, mr.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, mr.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, mr.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, mr.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, mr.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, mr.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, mr.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, mr.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, mr.TEXTURETYPE_UNDEFINED = 16, mr.TEXTURE_2D = 3553, mr.TEXTURE_2D_ARRAY = 35866, mr.TEXTURE_CUBE_MAP = 34067, mr.TEXTURE_CUBE_MAP_ARRAY = 3735928559, mr.TEXTURE_3D = 32879, mr.TEXTURE_NEAREST_SAMPLINGMODE = 1, mr.TEXTURE_NEAREST_NEAREST = 1, mr.TEXTURE_BILINEAR_SAMPLINGMODE = 2, mr.TEXTURE_LINEAR_LINEAR = 2, mr.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, mr.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, mr.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, mr.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, mr.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, mr.TEXTURE_NEAREST_LINEAR = 7, mr.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, mr.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, mr.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, mr.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, mr.TEXTURE_LINEAR_NEAREST = 12, mr.TEXTURE_EXPLICIT_MODE = 0, mr.TEXTURE_SPHERICAL_MODE = 1, mr.TEXTURE_PLANAR_MODE = 2, mr.TEXTURE_CUBIC_MODE = 3, mr.TEXTURE_PROJECTION_MODE = 4, mr.TEXTURE_SKYBOX_MODE = 5, mr.TEXTURE_INVCUBIC_MODE = 6, mr.TEXTURE_EQUIRECTANGULAR_MODE = 7, mr.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, mr.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, mr.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, mr.TEXTURE_FILTERING_QUALITY_HIGH = 64, mr.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, mr.TEXTURE_FILTERING_QUALITY_LOW = 8, mr.SCALEMODE_FLOOR = 1, mr.SCALEMODE_NEAREST = 2, mr.SCALEMODE_CEILING = 3, mr.MATERIAL_TextureDirtyFlag = 1, mr.MATERIAL_LightDirtyFlag = 2, mr.MATERIAL_FresnelDirtyFlag = 4, mr.MATERIAL_AttributesDirtyFlag = 8, mr.MATERIAL_MiscDirtyFlag = 16, mr.MATERIAL_PrePassDirtyFlag = 32, mr.MATERIAL_ImageProcessingDirtyFlag = 64, mr.MATERIAL_AllDirtyFlag = 127, mr.MATERIAL_TriangleFillMode = 0, mr.MATERIAL_WireFrameFillMode = 1, mr.MATERIAL_PointFillMode = 2, mr.MATERIAL_PointListDrawMode = 3, mr.MATERIAL_LineListDrawMode = 4, mr.MATERIAL_LineLoopDrawMode = 5, mr.MATERIAL_LineStripDrawMode = 6, mr.MATERIAL_TriangleStripDrawMode = 7, mr.MATERIAL_TriangleFanDrawMode = 8, mr.MATERIAL_ClockWiseSideOrientation = 0, mr.MATERIAL_CounterClockWiseSideOrientation = 1, mr.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, mr.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, mr.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, mr.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, mr.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, mr.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, mr.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, mr.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, mr.ACTION_NothingTrigger = 0, mr.ACTION_OnPickTrigger = 1, mr.ACTION_OnLeftPickTrigger = 2, mr.ACTION_OnRightPickTrigger = 3, mr.ACTION_OnCenterPickTrigger = 4, mr.ACTION_OnPickDownTrigger = 5, mr.ACTION_OnDoublePickTrigger = 6, mr.ACTION_OnPickUpTrigger = 7, mr.ACTION_OnPickOutTrigger = 16, mr.ACTION_OnLongPressTrigger = 8, mr.ACTION_OnPointerOverTrigger = 9, mr.ACTION_OnPointerOutTrigger = 10, mr.ACTION_OnEveryFrameTrigger = 11, mr.ACTION_OnIntersectionEnterTrigger = 12, mr.ACTION_OnIntersectionExitTrigger = 13, mr.ACTION_OnKeyDownTrigger = 14, mr.ACTION_OnKeyUpTrigger = 15, mr.PARTICLES_BILLBOARDMODE_Y = 2, mr.PARTICLES_BILLBOARDMODE_ALL = 7, mr.PARTICLES_BILLBOARDMODE_STRETCHED = 8, mr.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, mr.MESHES_CULLINGSTRATEGY_STANDARD = 0, mr.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, mr.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, mr.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, mr.SCENELOADER_NO_LOGGING = 0, mr.SCENELOADER_MINIMAL_LOGGING = 1, mr.SCENELOADER_SUMMARY_LOGGING = 2, mr.SCENELOADER_DETAILED_LOGGING = 3, mr.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, mr.PREPASS_POSITION_TEXTURE_TYPE = 1, mr.PREPASS_VELOCITY_TEXTURE_TYPE = 2, mr.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, mr.PREPASS_COLOR_TEXTURE_TYPE = 4, mr.PREPASS_DEPTH_TEXTURE_TYPE = 5, mr.PREPASS_NORMAL_TEXTURE_TYPE = 6, mr.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, mr.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, mr.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, mr.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, mr.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, mr.PREPASS_ALBEDO_TEXTURE_TYPE = 12, mr.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, mr.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, mr.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, mr.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, mr.BUFFER_CREATIONFLAG_READ = 1, mr.BUFFER_CREATIONFLAG_WRITE = 2, mr.BUFFER_CREATIONFLAG_READWRITE = 3, mr.BUFFER_CREATIONFLAG_UNIFORM = 4, mr.BUFFER_CREATIONFLAG_VERTEX = 8, mr.BUFFER_CREATIONFLAG_INDEX = 16, mr.BUFFER_CREATIONFLAG_STORAGE = 32, mr.BUFFER_CREATIONFLAG_INDIRECT = 64, mr.RENDERPASS_MAIN = 0, mr.INPUT_ALT_KEY = 18, mr.INPUT_CTRL_KEY = 17, mr.INPUT_META_KEY1 = 91, mr.INPUT_META_KEY2 = 92, mr.INPUT_META_KEY3 = 93, mr.INPUT_SHIFT_KEY = 16, mr.SNAPSHOTRENDERING_STANDARD = 0, mr.SNAPSHOTRENDERING_FAST = 1, mr.PERSPECTIVE_CAMERA = 0, mr.ORTHOGRAPHIC_CAMERA = 1, mr.FOVMODE_VERTICAL_FIXED = 0, mr.FOVMODE_HORIZONTAL_FIXED = 1, mr.RIG_MODE_NONE = 0, mr.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, mr.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, mr.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, mr.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, mr.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, mr.RIG_MODE_VR = 20, mr.RIG_MODE_CUSTOM = 22, mr.MAX_SUPPORTED_UV_SETS = 6, mr.GL_ALPHA_EQUATION_ADD = 32774, mr.GL_ALPHA_EQUATION_MIN = 32775, mr.GL_ALPHA_EQUATION_MAX = 32776, mr.GL_ALPHA_EQUATION_SUBTRACT = 32778, mr.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, mr.GL_ALPHA_FUNCTION_SRC = 768, mr.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, mr.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, mr.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, mr.GL_ALPHA_FUNCTION_DST_ALPHA = 772, mr.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, mr.GL_ALPHA_FUNCTION_DST_COLOR = 774, mr.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, mr.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, mr.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, mr.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, mr.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, mr.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, mr.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, mr.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, mr.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, mr.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, mr.SnippetUrl = "https://snippet.babylonjs.com", mr.FOGMODE_NONE = 0, mr.FOGMODE_EXP = 1, mr.FOGMODE_EXP2 = 2, mr.FOGMODE_LINEAR = 3, mr.BYTE = 5120, mr.UNSIGNED_BYTE = 5121, mr.SHORT = 5122, mr.UNSIGNED_SHORT = 5123, mr.INT = 5124, mr.UNSIGNED_INT = 5125, mr.FLOAT = 5126, mr.HALF_FLOAT = 5131, mr.PositionKind = "position", mr.NormalKind = "normal", mr.TangentKind = "tangent", mr.UVKind = "uv", mr.UV2Kind = "uv2", mr.UV3Kind = "uv3", mr.UV4Kind = "uv4", mr.UV5Kind = "uv5", mr.UV6Kind = "uv6", mr.ColorKind = "color", mr.ColorInstanceKind = "instanceColor", mr.MatricesIndicesKind = "matricesIndices", mr.MatricesWeightsKind = "matricesWeights", mr.MatricesIndicesExtraKind = "matricesIndicesExtra", mr.MatricesWeightsExtraKind = "matricesWeightsExtra", mr.ANIMATIONTYPE_FLOAT = 0, mr.ANIMATIONTYPE_VECTOR3 = 1, mr.ANIMATIONTYPE_QUATERNION = 2, mr.ANIMATIONTYPE_MATRIX = 3, mr.ANIMATIONTYPE_COLOR3 = 4, mr.ANIMATIONTYPE_COLOR4 = 7, mr.ANIMATIONTYPE_VECTOR2 = 5, mr.ANIMATIONTYPE_SIZE = 6, mr.ShadowMinZ = 0, mr.ShadowMaxZ = 1e4, mr.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, mr.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  63810: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr
    });
    var mr = or(41414),
      xr = or(41421),
      Vr = or(41374),
      Zr = or(41664),
      dr = or(41640);
    let Rr = (() => {
      var rr;
      let Wr, or, Rr, gr, Xr = Zr.e,
        nr = [];
      return rr = class extends Xr {
        constructor() {
          super(...arguments), this._position = (0, mr.k)(this, nr), this._needProjectionMatrixCompute = !0, this._viewMatrix = Vr.b.Identity(), this._projectionMatrix = Vr.b.Identity()
        }
        _setPosition(rr) {
          this._position = rr
        }
        get position() {
          return this._position
        }
        set position(rr) {
          this._setPosition(rr)
        }
        _setDirection(rr) {
          this._direction = rr
        }
        get direction() {
          return this._direction
        }
        set direction(rr) {
          this._setDirection(rr)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(rr) {
          this._shadowMinZ = rr, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(rr) {
          this._shadowMaxZ = rr, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Vr.j.Zero()), Vr.j.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Vr.j.Zero()), Vr.j.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(rr) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(rr) {
          return this.direction = Vr.j.Normalize(rr.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const rr = Vr.j.Cross(this.direction, dr.c.Y),
            Wr = Vr.j.Cross(rr, this.direction);
          return Vr.j.RotationFromAxis(rr, Wr, this.direction)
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
          super._initCache(), this._cache.position = Vr.j.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(rr) {
          return !rr && this.isSynchronized() ? (this._currentRenderId = this.U_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.f4(this.position), this._worldMatrix || (this._worldMatrix = Vr.b.Identity()), Vr.b.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(rr) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : rr?.minZ || 0
        }
        getDepthMaxZ(rr) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : rr?.maxZ || 1e4
        }
        setShadowProjectionMatrix(rr, Wr, or) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Wr, or, rr) : this._setDefaultShadowProjectionMatrix(rr, Wr, or), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(rr) {
          const Wr = Vr.h.uC[0];
          let or = this.position;
          this.computeTransformedInformation() && (or = this.transformedPosition), Vr.j.NormalizeToRef(this.getShadowDirection(rr), Wr), 1 === Math.abs(Vr.j.Dot(Wr, Vr.j.Up())) && (Wr.z = 1e-13);
          const mr = Vr.h.uC[1];
          return or.addToRef(Wr, mr), Vr.b.LookAtLHToRef(or, mr, Vr.j.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(rr, Wr) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, rr ?? this._viewMatrix, Wr ?? []), this._projectionMatrix
        }
      }, (() => {
        const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xr[Symbol.metadata] ?? null) : void 0;
        Wr = [(0, xr.D)()], or = [(0, xr.D)()], Rr = [(0, xr.G)()], gr = [(0, xr.G)()], (0, mr.g)(rr, null, Wr, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: rr => "position" in rr,
            get: rr => rr.position
          },
          metadata: Vr
        }, null, nr), (0, mr.g)(rr, null, or, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: rr => "direction" in rr,
            get: rr => rr.direction
          },
          metadata: Vr
        }, null, nr), (0, mr.g)(rr, null, Rr, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "shadowMinZ" in rr,
            get: rr => rr.shadowMinZ
          },
          metadata: Vr
        }, null, nr), (0, mr.g)(rr, null, gr, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "shadowMaxZ" in rr,
            get: rr => rr.shadowMaxZ
          },
          metadata: Vr
        }, null, nr), Vr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vr
        })
      })(), rr
    })();
    var gr = or(41633),
      Xr = or(41402);
    let nr = (() => {
        var rr;
        let Wr, or, dr, gr, Xr, nr, Sr, Er, Br = Rr,
          Nr = [],
          Ur = [],
          zr = [],
          Dr = [],
          pr = [],
          Kr = [],
          Lr = [],
          lr = [],
          Qr = [],
          Fr = [],
          ar = [],
          Cr = [],
          Ar = [];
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
          constructor(rr, Wr, or, xr) {
            super(rr, or, xr), this._shadowFrustumSize = ((0, mr.k)(this, Nr), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, mr.k)(this, Ur, !0), this.autoCalcShadowZBounds = ((0, mr.k)(this, zr), (0, mr.k)(this, Dr, !1)), this._orthoLeft = ((0, mr.k)(this, pr), (0, mr.k)(this, Kr, Number.MAX_VALUE)), this._orthoRight = ((0, mr.k)(this, Lr), (0, mr.k)(this, lr, Number.MIN_VALUE)), this._orthoTop = ((0, mr.k)(this, Qr), (0, mr.k)(this, Fr, Number.MIN_VALUE)), this._orthoBottom = ((0, mr.k)(this, ar), (0, mr.k)(this, Cr, Number.MAX_VALUE)), (0, mr.k)(this, Ar), this.position = Wr.scale(-1), this.direction = Wr
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Zr.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(rr, Wr, or) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(rr) : this._setDefaultAutoExtendShadowProjectionMatrix(rr, Wr, or)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(rr) {
            const Wr = this.U_().activeCamera;
            Vr.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Wr ? Wr.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Wr ? Wr.maxZ : 1e4, rr, this.U_().pD().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(rr, Wr, or) {
            const mr = this.U_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const rr = Vr.j.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let mr = Number.MAX_VALUE,
                xr = -Number.MAX_VALUE;
              for (let Zr = 0; Zr < or.length; Zr++) {
                const dr = or[Zr];
                if (!dr) continue;
                const Rr = dr.p_().boundingBox;
                for (let or = 0; or < Rr.vectorsWorld.length; or++) Vr.j.TransformCoordinatesToRef(Rr.vectorsWorld[or], Wr, rr), rr.x < this._orthoLeft && (this._orthoLeft = rr.x), rr.y < this._orthoBottom && (this._orthoBottom = rr.y), rr.x > this._orthoRight && (this._orthoRight = rr.x), rr.y > this._orthoTop && (this._orthoTop = rr.y), this.autoCalcShadowZBounds && (rr.z < mr && (mr = rr.z), rr.z > xr && (xr = rr.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = mr, this._shadowMaxZ = xr)
            }
            const xr = this._orthoRight - this._orthoLeft,
              Zr = this._orthoTop - this._orthoBottom,
              dr = void 0 !== this.shadowMinZ ? this.shadowMinZ : mr?.minZ || 0,
              Rr = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : mr?.maxZ || 1e4,
              gr = this.U_().pD().K4;
            Vr.b.OrthoOffCenterLHToRef(this._orthoLeft - xr * this.shadowOrthoScale, this._orthoRight + xr * this.shadowOrthoScale, this._orthoBottom - Zr * this.shadowOrthoScale, this._orthoTop + Zr * this.shadowOrthoScale, gr ? Rr : dr, gr ? dr : Rr, rr, this.U_().pD().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(rr, Wr) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Wr), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Wr), this)
          }
          transferToNodeMaterialEffect(rr, Wr) {
            return this.computeTransformedInformation() ? (rr.setFloat3(Wr, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (rr.setFloat3(Wr, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(rr) {
            const Wr = this._scene.pD();
            return !Wr.K4 && Wr.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(rr) {
            const Wr = this._scene.pD();
            return Wr.K4 && Wr.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(rr, Wr) {
            rr["DIRLIGHT" + Wr] = !0
          }
        }, (() => {
          const Vr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Br[Symbol.metadata] ?? null) : void 0;
          Wr = [(0, xr.G)()], or = [(0, xr.G)()], dr = [(0, xr.G)()], gr = [(0, xr.G)()], Xr = [(0, xr.G)("orthoLeft")], nr = [(0, xr.G)("orthoRight")], Sr = [(0, xr.G)("orthoTop")], Er = [(0, xr.G)("orthoBottom")], (0, mr.g)(rr, null, Wr, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: rr => "shadowFrustumSize" in rr,
              get: rr => rr.shadowFrustumSize
            },
            metadata: Vr
          }, null, Nr), (0, mr.g)(rr, null, or, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: rr => "shadowOrthoScale" in rr,
              get: rr => rr.shadowOrthoScale
            },
            metadata: Vr
          }, null, Nr), (0, mr.g)(null, null, dr, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoUpdateExtends" in rr,
              get: rr => rr.autoUpdateExtends,
              set: (rr, Wr) => {
                rr.autoUpdateExtends = Wr
              }
            },
            metadata: Vr
          }, Ur, zr), (0, mr.g)(null, null, gr, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: rr => "autoCalcShadowZBounds" in rr,
              get: rr => rr.autoCalcShadowZBounds,
              set: (rr, Wr) => {
                rr.autoCalcShadowZBounds = Wr
              }
            },
            metadata: Vr
          }, Dr, pr), (0, mr.g)(null, null, Xr, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoLeft" in rr,
              get: rr => rr._orthoLeft,
              set: (rr, Wr) => {
                rr._orthoLeft = Wr
              }
            },
            metadata: Vr
          }, Kr, Lr), (0, mr.g)(null, null, nr, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoRight" in rr,
              get: rr => rr._orthoRight,
              set: (rr, Wr) => {
                rr._orthoRight = Wr
              }
            },
            metadata: Vr
          }, lr, Qr), (0, mr.g)(null, null, Sr, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoTop" in rr,
              get: rr => rr._orthoTop,
              set: (rr, Wr) => {
                rr._orthoTop = Wr
              }
            },
            metadata: Vr
          }, Fr, ar), (0, mr.g)(null, null, Er, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: rr => "_orthoBottom" in rr,
              get: rr => rr._orthoBottom,
              set: (rr, Wr) => {
                rr._orthoBottom = Wr
              }
            },
            metadata: Vr
          }, Cr, Ar), Vr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Vr
          })
        })(), rr
      })(),
      Sr = !1;
    Sr || (Sr = !0, gr.e.AddNodeConstructor("Light_Type_1", ((rr, Wr) => () => new nr(rr, Vr.j.Zero(), Wr))), (0, Xr.f)("BABYLON.DirectionalLight", nr))
  },
  63831: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    var mr = or(43383);
    class xr extends mr.h {
      constructor(rr, Wr, or, xr, Vr) {
        let Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          dr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          gr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Xr = arguments.length > 9 ? arguments[9] : void 0,
          nr = arguments.length > 10 ? arguments[10] : void 0,
          Sr = arguments.length > 11 ? arguments[11] : void 0,
          Er = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Vr, !Zr, dr, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Xr), this.format = xr, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== gr || (Rr = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== gr || (Rr = 1), this._texture = this._engine.createRawTexture(rr, Wr, or, xr, Zr, dr, Rr, null, gr, Xr ?? 0, nr ?? !1, Er), this.wrapU = mr.h.CLAMP_ADDRESSMODE, this.wrapV = mr.h.CLAMP_ADDRESSMODE, this._waitingForData = !!Sr && !rr)
      }
      update(rr) {
        this.updateMipLevel(rr, 0)
      }
      updateMipLevel(rr, Wr) {
        this._getEngine().updateRawTexture(this._texture, rr, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Wr), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const rr = new xr(null, this.getSize().width, this.getSize().height, this.format, this.U_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return rr._texture = this._texture, this._texture.incrementReferences(), rr
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 1, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 2, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 0, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 4, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 5, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(rr, Wr, or, mr) {
        return new xr(rr, Wr, or, 5, mr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(rr, Wr, or, Vr) {
        let Zr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Rr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mr.h.TRILINEAR_SAMPLINGMODE;
        return new xr(rr, Wr, or, 6, Vr, Zr, dr, Rr, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(rr, Wr, or, Vr) {
        let Zr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Rr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : mr.h.TRILINEAR_SAMPLINGMODE;
        return new xr(rr, Wr, or, 6, Vr, Zr, dr, Rr, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  63858: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr.e
    });
    var mr = or(41820);
    (0, mr.f)()
  },
  63817: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.e
    });
    var mr = or(41835);
    (0, mr.g)()
  },
  63828: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      g: () => Vr,
      i: () => Zr,
      j: () => dr
    });
    var mr = or(41457);
    class xr {
      constructor(rr, Wr, or) {
        this.gradient = rr, this.color1 = Wr, this.color2 = or
      }
      getColorToRef(rr) {
        this.color2 ? mr.e.LerpToRef(this.color1, this.color2, Math.random(), rr) : rr.f4(this.color1)
      }
    }
    class Vr {
      constructor(rr, Wr) {
        this.gradient = rr, this.color = Wr
      }
    }
    class Zr {
      constructor(rr, Wr, or) {
        this.gradient = rr, this.factor1 = Wr, this.factor2 = or
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class dr {
      static GetCurrentGradient(rr, Wr, or) {
        if (Wr[0].gradient > rr) return void or(Wr[0], Wr[0], 1);
        for (let xr = 0; xr < Wr.length - 1; xr++) {
          const mr = Wr[xr],
            Vr = Wr[xr + 1];
          if (rr >= mr.gradient && rr <= Vr.gradient) {
            return void or(mr, Vr, (rr - mr.gradient) / (Vr.gradient - mr.gradient))
          }
        }
        const mr = Wr.length - 1;
        or(Wr[mr], Wr[mr], 1)
      }
    }
  },
  63838: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(41374),
      xr = or(41396),
      Vr = or(41515);
    class Zr {
      constructor() {
        this.direction1 = new mr.j(0, 1, 0), this.direction2 = new mr.j(0, 1, 0), this.minEmitBox = new mr.j(-.5, -.5, -.5), this.maxEmitBox = new mr.j(.5, .5, .5)
      }
      startDirectionFunction(rr, Wr, or, Vr) {
        const Zr = (0, xr.q)(this.direction1.x, this.direction2.x),
          dr = (0, xr.q)(this.direction1.y, this.direction2.y),
          Rr = (0, xr.q)(this.direction1.z, this.direction2.z);
        if (Vr) return Wr.x = Zr, Wr.y = dr, void(Wr.z = Rr);
        mr.j.TransformNormalFromFloatsToRef(Zr, dr, Rr, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, Vr) {
        const Zr = (0, xr.q)(this.minEmitBox.x, this.maxEmitBox.x),
          dr = (0, xr.q)(this.minEmitBox.y, this.maxEmitBox.y),
          Rr = (0, xr.q)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Vr) return Wr.x = Zr, Wr.y = dr, void(Wr.z = Rr);
        mr.j.TransformCoordinatesFromFloatsToRef(Zr, dr, Rr, rr, Wr)
      }
      clone() {
        const rr = new Zr;
        return Vr.b.DeepCopy(this, rr), rr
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
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr.minEmitBox = this.minEmitBox.uor(), rr.maxEmitBox = this.maxEmitBox.uor(), rr
      }
      parse(rr) {
        mr.j.FromArrayToRef(rr.direction1, 0, this.direction1), mr.j.FromArrayToRef(rr.direction2, 0, this.direction2), mr.j.FromArrayToRef(rr.minEmitBox, 0, this.minEmitBox), mr.j.FromArrayToRef(rr.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  63821: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => TW
    });
    var mr = or(63828),
      xr = or(41203),
      Vr = or(41374),
      Zr = or(41544),
      dr = or(63831),
      Rr = or(41209),
      gr = or(41674),
      Xr = or(41457),
      nr = or(63838),
      Sr = or(41515),
      Er = or(41396);
    class Br {
      constructor() {
        this.direction1 = new Vr.j(0, 1, 0), this.direction2 = new Vr.j(0, 1, 0)
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(this.direction1.x, this.direction2.x),
          Zr = (0, Er.q)(this.direction1.y, this.direction2.y),
          dr = (0, Er.q)(this.direction1.z, this.direction2.z);
        mr ? Wr.ior(xr, Zr, dr) : Vr.j.TransformNormalFromFloatsToRef(xr, Zr, dr, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        mr ? Wr.ior(0, 0, 0) : Vr.j.TransformCoordinatesFromFloatsToRef(0, 0, 0, rr, Wr)
      }
      clone() {
        const rr = new Br;
        return Sr.b.DeepCopy(this, rr), rr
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
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr
      }
      parse(rr) {
        Vr.j.FromArrayToRef(rr.direction1, 0, this.direction1), Vr.j.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class Nr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = rr, this.radiusRange = Wr, this.directionRandomizer = or
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = or.position.subtract(rr.getTranslation()).normalize(),
          Zr = (0, Er.q)(0, this.directionRandomizer),
          dr = (0, Er.q)(0, this.directionRandomizer),
          Rr = (0, Er.q)(0, this.directionRandomizer);
        xr.x += Zr, xr.y += dr, xr.z += Rr, xr.normalize(), mr ? Wr.f4(xr) : Vr.j.TransformNormalFromFloatsToRef(xr.x, xr.y, xr.z, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        const xr = this.radius - (0, Er.q)(0, this.radius * this.radiusRange),
          Zr = (0, Er.q)(0, 1),
          dr = (0, Er.q)(0, 2 * Math.PI),
          Rr = Math.acos(2 * Zr - 1),
          gr = xr * Math.cos(dr) * Math.sin(Rr),
          Xr = xr * Math.cos(Rr),
          nr = xr * Math.sin(dr) * Math.sin(Rr);
        mr ? Wr.ior(gr, Math.abs(Xr), nr) : Vr.j.TransformCoordinatesFromFloatsToRef(gr, Math.abs(Xr), nr, rr, Wr)
      }
      clone() {
        const rr = new Nr(this.radius, this.directionRandomizer);
        return Sr.b.DeepCopy(this, rr), rr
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
    class Ur {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = rr, this.radiusRange = Wr, this.directionRandomizer = or
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = or.position.subtract(rr.getTranslation()).normalize(),
          Zr = (0, Er.q)(0, this.directionRandomizer),
          dr = (0, Er.q)(0, this.directionRandomizer),
          Rr = (0, Er.q)(0, this.directionRandomizer);
        xr.x += Zr, xr.y += dr, xr.z += Rr, xr.normalize(), mr ? Wr.f4(xr) : Vr.j.TransformNormalFromFloatsToRef(xr.x, xr.y, xr.z, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        const xr = this.radius - (0, Er.q)(0, this.radius * this.radiusRange),
          Zr = (0, Er.q)(0, 1),
          dr = (0, Er.q)(0, 2 * Math.PI),
          Rr = Math.acos(2 * Zr - 1),
          gr = xr * Math.cos(dr) * Math.sin(Rr),
          Xr = xr * Math.cos(Rr),
          nr = xr * Math.sin(dr) * Math.sin(Rr);
        mr ? Wr.ior(gr, Xr, nr) : Vr.j.TransformCoordinatesFromFloatsToRef(gr, Xr, nr, rr, Wr)
      }
      clone() {
        const rr = new Ur(this.radius, this.directionRandomizer);
        return Sr.b.DeepCopy(this, rr), rr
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
    class zr extends Ur {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Vr.j(0, 1, 0),
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0);
        super(rr), this.direction1 = Wr, this.direction2 = or
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(this.direction1.x, this.direction2.x),
          Zr = (0, Er.q)(this.direction1.y, this.direction2.y),
          dr = (0, Er.q)(this.direction1.z, this.direction2.z);
        mr ? Wr.ior(xr, Zr, dr) : Vr.j.TransformNormalFromFloatsToRef(xr, Zr, dr, rr, Wr)
      }
      clone() {
        const rr = new zr(this.radius, this.direction1, this.direction2);
        return Sr.b.DeepCopy(this, rr), rr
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
        return rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr
      }
      parse(rr) {
        super.parse(rr), Vr.j.FromArrayToRef(rr.direction1, 0, this.direction1), Vr.j.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class Dr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = rr, this.height = Wr, this.radiusRange = or, this.directionRandomizer = mr, this._tempVector = Vr.j.Zero()
      }
      startDirectionFunction(rr, Wr, or, mr, xr) {
        or.position.subtractToRef(rr.getTranslation(), this._tempVector), this._tempVector.normalize(), Vr.j.TransformNormalToRef(this._tempVector, xr, this._tempVector);
        const Zr = (0, Er.q)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let dr = Math.atan2(this._tempVector.x, this._tempVector.z);
        dr += (0, Er.q)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Zr, this._tempVector.x = Math.sin(dr), this._tempVector.z = Math.cos(dr), this._tempVector.normalize(), mr ? Wr.f4(this._tempVector) : Vr.j.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(-this.height / 2, this.height / 2),
          Zr = (0, Er.q)(0, 2 * Math.PI),
          dr = (0, Er.q)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Rr = Math.sqrt(dr) * this.radius,
          gr = Rr * Math.cos(Zr),
          Xr = Rr * Math.sin(Zr);
        mr ? Wr.ior(gr, xr, Xr) : Vr.j.TransformCoordinatesFromFloatsToRef(gr, xr, Xr, rr, Wr)
      }
      clone() {
        const rr = new Dr(this.radius, this.directionRandomizer);
        return Sr.b.DeepCopy(this, rr), rr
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
    class pr extends Dr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0),
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Vr.j(0, 1, 0);
        super(rr, Wr, or), this.direction1 = mr, this.direction2 = xr
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(this.direction1.x, this.direction2.x),
          Zr = (0, Er.q)(this.direction1.y, this.direction2.y),
          dr = (0, Er.q)(this.direction1.z, this.direction2.z);
        mr ? Wr.ior(xr, Zr, dr) : Vr.j.TransformNormalFromFloatsToRef(xr, Zr, dr, rr, Wr)
      }
      clone() {
        const rr = new pr(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Sr.b.DeepCopy(this, rr), rr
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
        return rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr
      }
      parse(rr) {
        super.parse(rr), Vr.j.FromArrayToRef(rr.direction1, 0, this.direction1), Vr.j.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class Kr {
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
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = or, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Wr, this.radius = rr
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = or.position.subtract(rr.getTranslation()).normalize(),
          Zr = (0, Er.q)(0, this.directionRandomizer),
          dr = (0, Er.q)(0, this.directionRandomizer),
          Rr = (0, Er.q)(0, this.directionRandomizer);
        xr.x += Zr, xr.y += dr, xr.z += Rr, xr.normalize(), mr ? Wr.f4(xr) : Vr.j.TransformNormalFromFloatsToRef(xr.x, xr.y, xr.z, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(0, 2 * Math.PI);
        let Zr;
        this.emitFromSpawnPointOnly ? Zr = 1e-4 : (Zr = (0, Er.q)(0, this.heightRange), Zr = 1 - Zr * Zr);
        let dr = this._radius - (0, Er.q)(0, this._radius * this.radiusRange);
        dr *= Zr;
        const Rr = dr * Math.sin(xr),
          gr = dr * Math.cos(xr),
          Xr = Zr * this._height;
        if (mr) return Wr.x = Rr, Wr.y = Xr, void(Wr.z = gr);
        Vr.j.TransformCoordinatesFromFloatsToRef(Rr, Xr, gr, rr, Wr)
      }
      clone() {
        const rr = new Kr(this._radius, this._angle, this.directionRandomizer);
        return Sr.b.DeepCopy(this, rr), rr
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
    class Lr extends Kr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0),
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0);
        super(rr, Wr), this.direction1 = or, this.direction2 = mr
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = (0, Er.q)(this.direction1.x, this.direction2.x),
          Zr = (0, Er.q)(this.direction1.y, this.direction2.y),
          dr = (0, Er.q)(this.direction1.z, this.direction2.z);
        mr ? Wr.ior(xr, Zr, dr) : Vr.j.TransformNormalFromFloatsToRef(xr, Zr, dr, rr, Wr)
      }
      clone() {
        const rr = new Lr(this.radius, this.angle, this.direction1, this.direction2);
        return Sr.b.DeepCopy(this, rr), rr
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
        return rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr
      }
      parse(rr) {
        super.parse(rr), Vr.j.FromArrayToRef(rr.direction1, 0, this.direction1), Vr.j.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
    class lr {
      get mesh() {
        return this._mesh
      }
      set mesh(rr) {
        this._mesh !== rr && (this._mesh = rr, rr ? (this._indices = rr.Lxr(), this._positions = rr.getVerticesData(Zr.p.PositionKind), this._normals = rr.getVerticesData(Zr.p.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Vr.j.Zero(), this._mesh = null, this.direction1 = new Vr.j(0, 1, 0), this.direction2 = new Vr.j(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = rr
      }
      startDirectionFunction(rr, Wr, or, mr) {
        if (this.useMeshNormalsForDirection && this._normals) return void Vr.j.TransformNormalToRef(this._storedNormal, rr, Wr);
        const xr = (0, Er.q)(this.direction1.x, this.direction2.x),
          Zr = (0, Er.q)(this.direction1.y, this.direction2.y),
          dr = (0, Er.q)(this.direction1.z, this.direction2.z);
        mr ? Wr.ior(xr, Zr, dr) : Vr.j.TransformNormalFromFloatsToRef(xr, Zr, dr, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        if (!this._indices || !this._positions) return;
        const xr = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Zr = Math.random(),
          dr = Math.random() * (1 - Zr),
          Rr = 1 - Zr - dr,
          gr = this._indices[xr],
          Xr = this._indices[xr + 1],
          nr = this._indices[xr + 2],
          Sr = Vr.h.uC[0],
          Er = Vr.h.uC[1],
          Br = Vr.h.uC[2],
          Nr = Vr.h.uC[3];
        Vr.j.FromArrayToRef(this._positions, 3 * gr, Sr), Vr.j.FromArrayToRef(this._positions, 3 * Xr, Er), Vr.j.FromArrayToRef(this._positions, 3 * nr, Br), Nr.x = Zr * Sr.x + dr * Er.x + Rr * Br.x, Nr.y = Zr * Sr.y + dr * Er.y + Rr * Br.y, Nr.z = Zr * Sr.z + dr * Er.z + Rr * Br.z, mr ? Wr.ior(Nr.x, Nr.y, Nr.z) : Vr.j.TransformCoordinatesFromFloatsToRef(Nr.x, Nr.y, Nr.z, rr, Wr), this.useMeshNormalsForDirection && this._normals && (Vr.j.FromArrayToRef(this._normals, 3 * gr, Sr), Vr.j.FromArrayToRef(this._normals, 3 * Xr, Er), Vr.j.FromArrayToRef(this._normals, 3 * nr, Br), this._storedNormal.x = Zr * Sr.x + dr * Er.x + Rr * Br.x, this._storedNormal.y = Zr * Sr.y + dr * Er.y + Rr * Br.y, this._storedNormal.z = Zr * Sr.z + dr * Er.z + Rr * Br.z)
      }
      clone() {
        const rr = new lr(this.mesh);
        return Sr.b.DeepCopy(this, rr), rr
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
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.uor(), rr.direction2 = this.direction2.uor(), rr.meshId = this.mesh?.id, rr.useMeshNormalsForDirection = this.useMeshNormalsForDirection, rr
      }
      parse(rr, Wr) {
        Vr.j.FromArrayToRef(rr.direction1, 0, this.direction1), Vr.j.FromArrayToRef(rr.direction2, 0, this.direction2), rr.meshId && Wr && (this.mesh = Wr.getLastMeshById(rr.meshId)), this.useMeshNormalsForDirection = rr.useMeshNormalsForDirection
      }
    }
    class Qr {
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
        const Wr = this._attractors.indexOf(rr); - 1 !== Wr && this._attractors.splice(Wr, 1)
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
        this._useLogarithmicDepth = rr && this.U_().pD().getCaps().fragmentDepthSupported
      }
      U_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(rr) {
        switch (rr) {
          case Qr.BLENDMODE_MULTIPLYADD:
            return;
          case Qr.BLENDMODE_ADD:
            rr = 1;
            break;
          case Qr.BLENDMODE_ONEONE:
            rr = 6;
            break;
          case Qr.BLENDMODE_STANDARD:
            rr = 2;
            break;
          case Qr.BLENDMODE_MULTIPLY:
            rr = 4;
            break;
          case Qr.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(rr, Wr, or) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, rr, Wr, or), this
      }
      removeEmitRateGradient(rr) {
        return this._removeFactorGradient(this._emitRateGradients, rr), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Vr.j.Zero()
      }
      set direction1(rr) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = rr)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Vr.j.Zero()
      }
      set direction2(rr) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = rr)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Vr.j.Zero()
      }
      set minEmitBox(rr) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = rr)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Vr.j.Zero()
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
      _addFactorGradient(rr, Wr, or, xr) {
        const Vr = new mr.i(Wr, or, xr);
        rr.push(Vr), rr.sort(((rr, Wr) => rr.gradient < Wr.gradient ? -1 : rr.gradient > Wr.gradient ? 1 : 0))
      }
      _removeFactorGradient(rr, Wr) {
        if (!rr) return;
        let or = 0;
        for (const mr of rr) {
          if (mr.gradient === Wr) {
            rr.splice(or, 1);
            break
          }
          or++
        }
      }
      _removeGradientAndTexture(rr, Wr, or) {
        if (!Wr) return this;
        let mr = 0;
        for (const xr of Wr) {
          if (xr.gradient === rr) {
            Wr.splice(mr, 1);
            break
          }
          mr++
        }
        return or && or.dispose(), this
      }
      constructor(rr) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Vr.j.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Vr.j(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Qr.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Vr.i(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Vr.j(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Vr.j.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Xr.e(1, 1, 1, 1), this.color2 = new Xr.e(1, 1, 1, 1), this.colorDead = new Xr.e(0, 0, 0, 1), this.textureMask = new Xr.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new gr.c, this.id = rr, this.name = rr
      }
      createPointEmitter(rr, Wr) {
        const or = function(rr, Wr) {
          const or = new Br;
          return or.direction1 = rr, or.direction2 = Wr, or
        }(rr, Wr);
        return this.particleEmitterType = or, or
      }
      createHemisphericEmitter() {
        const rr = function() {
          return new Nr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = rr, rr
      }
      createSphereEmitter() {
        const rr = function() {
          return new Ur(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = rr, rr
      }
      createDirectedSphereEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Vr.j(0, 1, 0),
            or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0);
          return new zr(rr, Wr, or)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Vr.j(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createCylinderEmitter() {
        const rr = function() {
          return new Dr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = rr, rr
      }
      createDirectedCylinderEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0),
            xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Vr.j(0, 1, 0);
          return new pr(rr, Wr, or, mr, xr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Vr.j(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createConeEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Kr(rr, Wr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = rr, rr
      }
      createDirectedConeEmitter() {
        const rr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0),
            mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0);
          return new Lr(rr, Wr, or, mr)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Vr.j(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vr.j(0, 1, 0));
        return this.particleEmitterType = rr, rr
      }
      createBoxEmitter(rr, Wr, or, mr) {
        const xr = new nr.d;
        return this.particleEmitterType = xr, this.direction1 = rr, this.direction2 = Wr, this.minEmitBox = or, this.maxEmitBox = mr, xr
      }
      createMeshEmitter() {
        const rr = function() {
          return new lr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = rr, rr
      }
    }
    Qr.BLENDMODE_ONEONE = 0, Qr.BLENDMODE_STANDARD = 1, Qr.BLENDMODE_ADD = 2, Qr.BLENDMODE_MULTIPLY = 3, Qr.BLENDMODE_MULTIPLYADD = 4, Qr.BLENDMODE_SUBTRACT = -1;
    class Fr {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Xr.e(0, 0, 0, 0), this.currentColor2 = new Xr.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Vr.j.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class ar {
      constructor(rr) {
        this.particleSystem = rr, this.position = Vr.j.Zero(), this.direction = Vr.j.Zero(), this.color = new Xr.e(0, 0, 0, 0), this.colorStep = new Xr.e(0, 0, 0, 0), this.initialColor = new Xr.e(0, 0, 0, 0), this.colorDead = new Xr.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Vr.i(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Fr, this.id = ar._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let rr = this.age,
          Wr = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Wr ? (Wr = 1, rr = this._properties.randomCellOffset) : rr += this._properties.randomCellOffset);
        const or = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let mr;
        mr = this._properties.initialSpriteCellLoop ? (0, Er.d)(rr * Wr % this.lifeTime / this.lifeTime) : (0, Er.d)(rr * Wr / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + mr * or | 0
      }
      _inheritParticleInfoToSubEmitter(rr) {
        if (rr.particleSystem.emitter.position) {
          const Wr = rr.particleSystem.emitter;
          if (Wr.position.f4(this.position), rr.inheritDirection) {
            const rr = Vr.h.uC[0];
            this.direction.normalizeToRef(rr), Wr.setDirection(rr, 0, Math.PI / 2)
          }
        } else {
          rr.particleSystem.emitter.f4(this.position)
        }
        this.direction.scaleToRef(rr.inheritedVelocityAmount / 2, Vr.h.uC[0]), rr.particleSystem._inheritedVelocityOffset.f4(Vr.h.uC[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const rr of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(rr)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = ar._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(rr) {
        rr.position.f4(this.position), this._properties.initialDirection ? rr._properties.initialDirection ? rr._properties.initialDirection.f4(this._properties.initialDirection) : rr._properties.initialDirection = this._properties.initialDirection.clone() : rr._properties.initialDirection = null, rr.direction.f4(this.direction), this._properties.localPosition && (rr._properties.localPosition ? rr._properties.localPosition.f4(this._properties.localPosition) : rr._properties.localPosition = this._properties.localPosition.clone()), rr.color.f4(this.color), rr.colorStep.f4(this.colorStep), rr.initialColor.f4(this.initialColor), rr.colorDead.f4(this.colorDead), rr.lifeTime = this.lifeTime, rr.age = this.age, rr._properties.randomCellOffset = this._properties.randomCellOffset, rr.size = this.size, rr.scale.f4(this.scale), rr.angle = this.angle, rr.angularSpeed = this.angularSpeed, rr.particleSystem = this.particleSystem, rr.cellIndex = this.cellIndex, rr.id = this.id, rr._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (rr._properties.currentColorGradient = this._properties.currentColorGradient, rr._properties.currentColor1.f4(this._properties.currentColor1), rr._properties.currentColor2.f4(this._properties.currentColor2)), this._properties.currentSizeGradient && (rr._properties.currentSizeGradient = this._properties.currentSizeGradient, rr._properties.currentSize1 = this._properties.currentSize1, rr._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (rr._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, rr._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, rr._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (rr._properties.currentVelocityGradient = this._properties.currentVelocityGradient, rr._properties.currentVelocity1 = this._properties.currentVelocity1, rr._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (rr._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, rr._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, rr._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (rr._properties.currentDragGradient = this._properties.currentDragGradient, rr._properties.currentDrag1 = this._properties.currentDrag1, rr._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (rr._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, rr._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, rr._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (rr.remapData && this.remapData ? rr.remapData.f4(this.remapData) : rr.remapData = new Vr.l(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2 ? (rr._properties.randomNoiseCoordinates1.f4(this._properties.randomNoiseCoordinates1), rr._properties.randomNoiseCoordinates2.f4(this._properties.randomNoiseCoordinates2)) : (rr._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), rr._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), rr.metadata = this.metadata
      }
    }
    ar._Count = 0;
    var Cr = or(42482);
    class Ar {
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
      constructor(rr, Wr, or, mr) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Wr, this.Pn = rr, this._scene = or, this._host = mr, this._activeTargets = [], Wr._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            gZ: this._getCorrectLoopMode()
          }, this._animation.dataType === Cr.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Vr.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const rr = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, rr)
        }
        if (this.Pn instanceof Array) {
          let rr = 0;
          for (const Wr of this.Pn) this._preparePath(Wr, rr), this._getOriginalValues(rr), rr++;
          this._targetIsArray = !0
        } else this._preparePath(this.Pn), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const xr = Wr.getEvents();
        if (xr && xr.length > 0)
          for (const Vr of xr) this._events.push(Vr._clone());
        this._enableBlending = rr && rr.animationPropertiesOverride ? rr.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const or = this._animation.targetPropertyPath;
        if (or.length > 1) {
          let mr = rr;
          for (let rr = 0; rr < or.length - 1; rr++) {
            const Wr = or[rr];
            if (mr = mr[Wr], void 0 === mr) throw new Error(`Invalid property (${Wr}) in property path (${or.join(".")})`)
          }
          this._targetPath = or[or.length - 1], this._activeTargets[Wr] = mr
        } else this._targetPath = or[0], this._activeTargets[Wr] = rr;
        if (void 0 === this._activeTargets[Wr][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${or.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Pn instanceof Array) {
            let rr = 0;
            for (const Wr of this.Pn) void 0 !== this._originalValue[rr] && this._setValue(Wr, this._activeTargets[rr], this._originalValue[rr], -1, rr), rr++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Pn, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(rr, Wr) {
        if (this._targetIsArray)
          for (let or = 0; or < this.Pn.length; or++) {
            const mr = this.Pn[or];
            this._setValue(mr, this._activeTargets[or], rr, Wr, or)
          } else this._setValue(this.Pn, this._directTarget, rr, Wr, 0)
      }
      _getOriginalValues() {
        let rr, Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const or = this._activeTargets[Wr];
        if (Cr.d.InheritOriginalValueFromActiveAnimations) {
          const rr = this._scene._activeAnimatables;
          for (let mr = 0; mr < rr.length; mr++) {
            const xr = rr[mr]._runtimeAnimations;
            for (let rr = 0; rr < xr.length; rr++) {
              const mr = xr[rr];
              if (mr !== this && mr._targetPath === this._targetPath)
                for (let rr = 0; rr < mr._activeTargets.length; rr++)
                  if (mr._activeTargets[rr] === or && void 0 !== mr._originalValue[rr]) return void(mr._originalValue[rr] && mr._originalValue[rr].clone ? this._originalValue[Wr] = mr._originalValue[rr].clone() : this._originalValue[Wr] = mr._originalValue[rr])
            }
          }
        }
        rr = or.getLocalMatrix && "_matrix" === this._targetPath ? or.getLocalMatrix() : or[this._targetPath], rr && rr.clone ? this._originalValue[Wr] = rr.clone() : this._originalValue[Wr] = rr
      }
      _registerTargetForLateAnimationBinding(rr, Wr) {
        const or = rr.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(or), or._lateAnimationHolders || (or._lateAnimationHolders = {}), or._lateAnimationHolders[rr.targetPath] || (or._lateAnimationHolders[rr.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Wr
        }), rr.isAdditive ? (or._lateAnimationHolders[rr.targetPath].additiveAnimations.push(rr), or._lateAnimationHolders[rr.targetPath].totalAdditiveWeight += rr.weight) : (or._lateAnimationHolders[rr.targetPath].animations.push(rr), or._lateAnimationHolders[rr.targetPath].totalWeight += rr.weight)
      }
      _setValue(rr, Wr, or, mr, xr) {
        const Zr = this._scene._animationWrites,
          dr = this._scene._animationWriteCount++;
        let Rr = Zr[dr];
        if (Rr || (Rr = Zr[dr] = {
            runtimeAnimation: this,
            target: rr,
            weight: mr,
            additive: !1,
            blendingFactor: 1,
            LE: !1
          }), Rr.runtimeAnimation = this, Rr.target = rr, Rr.weight = mr, Rr.additive = this.isAdditive, Rr.LE = !1, this._currentActiveTarget = Wr, this._weight = mr, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const rr = Wr[this._targetPath];
            rr.clone ? this._originalBlendValue = rr.clone() : this._originalBlendValue = rr
          }
          this._originalBlendValue.m ? Cr.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Vr.b.DecomposeLerpToRef(this._originalBlendValue, or, this._blendingFactor, this._currentValue) : this._currentValue = Vr.b.DecomposeLerp(this._originalBlendValue, or, this._blendingFactor) : this._currentValue ? Vr.b.LerpToRef(this._originalBlendValue, or, this._blendingFactor, this._currentValue) : this._currentValue = Vr.b.Lerp(this._originalBlendValue, or, this._blendingFactor) : this._currentValue = Cr.d._UniversalLerp(this._originalBlendValue, or, this._blendingFactor);
          const mr = rr && rr.animationPropertiesOverride ? rr.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Rr.blendingFactor = this._blendingFactor, this._blendingFactor += mr
        } else Rr.blendingFactor = 1, this._currentValue ? this._currentValue.f4 ? this._currentValue.f4(or) : this._currentValue = or : this._currentValue = or?.clone ? or.clone() : or; - 1 !== mr ? this._registerTargetForLateAnimationBinding(this, this._originalValue[xr]) : this._animationState.gZ === Cr.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[xr], Wr[this._targetPath]) : Wr[this._targetPath] = this._originalValue[xr] + this._currentValue : Wr[this._targetPath] = this._currentValue, rr.Uxr && rr.Uxr(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Pn && this.Pn.animationPropertiesOverride) {
          return "MorphTarget" === this.Pn.getClassName?.() && null == this.Pn._animationPropertiesOverride ? this._animation.gZ : this.Pn.animationPropertiesOverride.gZ
        }
        return this._animation.gZ
      }
      goToFrame(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const or = this._animation.getKeys();
        rr < or[0].frame ? rr = or[0].frame : rr > or[or.length - 1].frame && (rr = or[or.length - 1].frame);
        const mr = this._events;
        if (mr.length)
          for (let Vr = 0; Vr < mr.length; Vr++) mr[Vr].onlyOnce || (mr[Vr].isDone = mr[Vr].frame < rr);
        this._currentFrame = rr;
        const xr = this._animation._interpolate(rr, this._animationState);
        this.setValue(xr, Wr)
      }
      _prepareForSpeedRatioChange(rr) {
        const Wr = this._previousElapsedTime * (this._animation.framePerSecond * rr) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Wr
      }
      animate(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Zr = this._animation,
          dr = Zr.targetPropertyPath;
        if (!dr || dr.length < 1) return this._stopped = !0, !1;
        let Rr, gr = !0;
        const Xr = this._events;
        let nr;
        if (this._coreRuntimeAnimation) nr = or - Wr, Rr = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Rr, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Vr;
          (Wr < this._minFrame || Wr > this._maxFrame) && (Wr = this._minFrame), (or < this._minFrame || or > this._maxFrame) && (or = this._maxFrame), nr = or - Wr;
          let dr = rr * (Zr.framePerSecond * xr) / 1e3 + this._absoluteFrameOffset,
            Sr = 0,
            Er = !1;
          const Br = mr && this._animationState.gZ === Cr.d.ANIMATIONLOOPMODE_YOYO;
          if (Br) {
            const rr = (dr - Wr) / nr,
              or = Math.sin(rr * Math.PI);
            dr = Math.abs(or) * nr + Wr;
            const mr = or >= 0 ? 1 : -1;
            this._yoyoDirection !== mr && (Er = !0), this._yoyoDirection = mr
          }
          if (this._previousElapsedTime = rr, this._previousAbsoluteFrame = dr, !mr && or >= Wr && (dr >= nr && xr > 0 || dr <= 0 && xr < 0)) gr = !1, Sr = Zr.evaluate(or);
          else if (!mr && Wr >= or && (dr <= nr && xr < 0 || dr >= 0 && xr > 0)) gr = !1, Sr = Zr.evaluate(Wr);
          else if (this._animationState.gZ !== Cr.d.ANIMATIONLOOPMODE_CYCLE) {
            const rr = or.toString() + Wr.toString();
            if (!this._offsetsCache[rr]) {
              this._animationState.repeatCount = 0, this._animationState.gZ = Cr.d.ANIMATIONLOOPMODE_CYCLE;
              const mr = Zr._interpolate(Wr, this._animationState),
                xr = Zr._interpolate(or, this._animationState);
              switch (this._animationState.gZ = this._getCorrectLoopMode(), Zr.dataType) {
                case Cr.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[rr] = xr - mr;
                  break;
                case Cr.d.ANIMATIONTYPE_QUATERNION:
                case Cr.d.ANIMATIONTYPE_VECTOR3:
                case Cr.d.ANIMATIONTYPE_VECTOR2:
                case Cr.d.ANIMATIONTYPE_SIZE:
                case Cr.d.ANIMATIONTYPE_COLOR3:
                case Cr.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[rr] = xr.subtract(mr)
              }
              this._highLimitsCache[rr] = xr
            }
            Sr = this._highLimitsCache[rr], Vr = this._offsetsCache[rr]
          }
          if (void 0 === Vr) switch (Zr.dataType) {
            case Cr.d.ANIMATIONTYPE_FLOAT:
              Vr = 0;
              break;
            case Cr.d.ANIMATIONTYPE_QUATERNION:
              Vr = Cr.m;
              break;
            case Cr.d.ANIMATIONTYPE_VECTOR3:
              Vr = Cr.q;
              break;
            case Cr.d.ANIMATIONTYPE_VECTOR2:
              Vr = Cr.p;
              break;
            case Cr.d.ANIMATIONTYPE_SIZE:
              Vr = Cr.n;
              break;
            case Cr.d.ANIMATIONTYPE_COLOR3:
              Vr = Cr.f;
              break;
            case Cr.d.ANIMATIONTYPE_COLOR4:
              Vr = Cr.i
          }
          const Nr = this._host ? this._host.syncRoot : null;
          let Ur, zr = this._playbackFrames,
            Dr = !1;
          if (Nr) {
            const rr = Nr.toFrame - Nr.fromFrame,
              or = Nr.masterFrame,
              mr = (or - Nr.fromFrame) / rr;
            Rr = Wr + nr * mr;
            const xr = Nr.getAnimations()[0];
            if (xr && 0 !== rr) {
              const rr = nr * mr,
                Wr = xr._playbackTo - xr._playbackFrom;
              if (0 !== Wr && xr._playbackFrom <= Nr.fromFrame && xr._playbackTo >= Nr.toFrame) {
                zr = nr * Math.round((xr._playbackFrames - (xr._currentFrame - xr._playbackFrom)) / Wr) + rr
              } else Dr = (or - this._playbackSyncMasterFrame) * (xr._playbackFrames - this._playbackSyncMasterPlayed) < 0, zr = rr;
              Dr = Dr || xr._playbackJumped, this._playbackSyncMasterPlayed = xr._playbackFrames, this._playbackSyncMasterFrame = or
            }
          } else Rr = dr > 0 && Wr > or || dr < 0 && Wr < or ? gr && 0 !== nr ? or + dr % nr : Wr : gr && 0 !== nr ? Wr + dr % nr : or;
          if (!Br && (xr > 0 && this.currentFrame > Rr || xr < 0 && this.currentFrame < Rr) || Br && Er) {
            this._onLoop();
            for (let rr = 0; rr < Xr.length; rr++) Xr[rr].onlyOnce || (Xr[rr].isDone = !1);
            this._animationState.key = xr > 0 ? 0 : Zr.getKeys().length - 1
          }
          if (this._currentFrame = Rr, this._animationState.repeatCount = 0 === nr ? 0 : dr / nr | 0, this._animationState.highLimitValue = Sr, this._animationState.offsetValue = Vr, this._playbackFrom = Wr, this._playbackTo = or, this._playbackJumped = Dr, this._playbackSyncRoot = Nr, Nr) Ur = zr;
          else if (gr) Ur = Br ? Rr === Wr && dr === or ? nr : Rr - Wr : dr;
          else {
            const rr = 0 !== nr ? Math.floor(this._playbackFrames / nr) : 0;
            Ur = (Rr === or ? rr + 1 : rr) * nr
          }
          this._playbackFrames = Ur, this._playbackProgress = this._animationState.gZ === Cr.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? nr : Ur
        }
        const Sr = Zr._interpolate(Rr, this._animationState);
        if (this.setValue(Sr, Vr), Xr.length)
          for (let Er = 0; Er < Xr.length; Er++)
            if (nr >= 0 && Rr >= Xr[Er].frame && Xr[Er].frame >= Wr || nr < 0 && Rr <= Xr[Er].frame && Xr[Er].frame <= Wr) {
              const rr = Xr[Er];
              rr.isDone || (rr.onlyOnce && (Xr.splice(Er, 1), Er--), rr.isDone = !0, rr.action(Rr))
            } return gr || (this._stopped = !0), gr
      }
    }
    var fr = or(41291);
    class wr {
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
        for (let Wr = 0; Wr < this._runtimeAnimations.length; Wr++) {
          this._runtimeAnimations[Wr]._prepareForSpeedRatioChange(rr)
        }
        this._speedRatio = rr, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          dr = arguments.length > 6 ? arguments[6] : void 0,
          Rr = arguments.length > 7 ? arguments[7] : void 0,
          gr = arguments.length > 8 ? arguments[8] : void 0,
          Xr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Wr, this.fromFrame = or, this.toFrame = mr, this.loopAnimation = Vr, this.onAnimationEnd = dr, this.onAnimationLoop = gr, this.isAdditive = Xr, this.playOrder = nr, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.sn = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new xr.e, this.onAnimationLoopObservable = new xr.e, this._scene = rr, Rr && this.appendAnimations(Wr, Rr), this._speedRatio = Zr, rr._activeAnimatables.push(this)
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
      appendAnimations(rr, Wr) {
        for (let or = 0; or < Wr.length; or++) {
          const mr = Wr[or],
            xr = new Ar(rr, mr, this._scene, this);
          xr._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(xr)
        }
      }
      getAnimationByTargetProperty(rr) {
        const Wr = this._runtimeAnimations;
        for (let or = 0; or < Wr.length; or++)
          if (Wr[or].animation.targetProperty === rr) return Wr[or].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(rr) {
        const Wr = this._runtimeAnimations;
        for (let or = 0; or < Wr.length; or++)
          if (Wr[or].animation.targetProperty === rr) return Wr[or];
        return null
      }
      reset() {
        const rr = this._runtimeAnimations;
        for (let Wr = 0; Wr < rr.length; Wr++) rr[Wr].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(rr) {
        const Wr = this._runtimeAnimations;
        for (let or = 0; or < Wr.length; or++) Wr[or].animation.enableBlending = !0, Wr[or].animation.blendingSpeed = rr
      }
      disableBlending() {
        const rr = this._runtimeAnimations;
        for (let Wr = 0; Wr < rr.length; Wr++) rr[Wr].animation.enableBlending = !1
      }
      goToFrame(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this._runtimeAnimations;
        if (or[0]) {
          const Wr = or[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? or[0].currentFrame;
          const mr = 0 === this.speedRatio ? 0 : (rr - this._frameToSyncFromJump) / Wr * 1e3 / this.speedRatio;
          this._manualJumpDelay = -mr
        }
        for (let mr = 0; mr < or.length; mr++) or[mr].goToFrame(rr, Wr ? this._weight : -1);
        this._goToFrame = rr
      }
      get paused() {
        return this.sn
      }
      pause() {
        this.sn || (this.sn = !0)
      }
      restart() {
        this.sn = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (rr || Wr) {
          const xr = this._scene._activeAnimatables.indexOf(this);
          if (xr > -1) {
            const Vr = this._runtimeAnimations;
            for (let or = Vr.length - 1; or >= 0; or--) {
              const mr = Vr[or];
              rr && mr.animation.name != rr || (Wr && !Wr(mr.target) || (mr.dispose(), Vr.splice(or, 1)))
            }
            0 == Vr.length && (or || this._scene._activeAnimatables.splice(xr, 1), mr || this._raiseOnAnimationEnd())
          }
        } else {
          const rr = this._scene._activeAnimatables.indexOf(this);
          if (rr > -1) {
            or || this._scene._activeAnimatables.splice(rr, 1);
            const Wr = this._runtimeAnimations;
            for (let rr = 0; rr < Wr.length; rr++) Wr[rr].dispose();
            this._runtimeAnimations.length = 0, mr || this._raiseOnAnimationEnd()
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
        if (this.sn) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = rr), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = rr, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += rr - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !wr.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Wr = !1;
        const or = this._runtimeAnimations;
        let mr;
        for (mr = 0; mr < or.length; mr++) {
          const xr = or[mr].animate(rr - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Wr = Wr || xr
        }
        if (this.animationStarted = Wr, !Wr) {
          if (this.disposeOnEnd)
            for (mr = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(mr, 1), mr = 0; mr < or.length; mr++) or[mr].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Wr
      }
    }

    function Or(rr) {
      if (0 === rr.totalWeight && 0 === rr.totalAdditiveWeight) return rr.originalValue;
      let Wr = 1;
      const or = Vr.h.uC[0],
        mr = Vr.h.uC[1],
        xr = Vr.h.Quaternion[0];
      let Zr = 0;
      const dr = rr.animations[0],
        Rr = rr.originalValue;
      let gr, Xr = !1;
      if (rr.totalWeight < 1) gr = 1 - rr.totalWeight, Rr.decompose(mr, xr, or);
      else {
        if (Zr = 1, Wr = rr.totalWeight, gr = dr.weight / Wr, 1 == gr) {
          if (!rr.totalAdditiveWeight) return dr.currentValue;
          Xr = !0
        }
        dr.currentValue.decompose(mr, xr, or)
      }
      if (!Xr) {
        mr.scaleInPlace(gr), or.scaleInPlace(gr), xr.scaleInPlace(gr);
        for (let dr = Zr; dr < rr.animations.length; dr++) {
          const Zr = rr.animations[dr];
          if (0 === Zr.weight) continue;
          gr = Zr.weight / Wr;
          const Rr = Vr.h.uC[2],
            Xr = Vr.h.uC[3],
            nr = Vr.h.Quaternion[1];
          Zr.currentValue.decompose(Xr, nr, Rr), Xr.scaleAndAddToRef(gr, mr), nr.scaleAndAddToRef(Vr.e.Dot(xr, nr) > 0 ? gr : -gr, xr), Rr.scaleAndAddToRef(gr, or)
        }
        xr.normalize()
      }
      for (let Sr = 0; Sr < rr.additiveAnimations.length; Sr++) {
        const Wr = rr.additiveAnimations[Sr];
        if (0 === Wr.weight) continue;
        const Zr = Vr.h.uC[2],
          dr = Vr.h.uC[3],
          Rr = Vr.h.Quaternion[1];
        Wr.currentValue.decompose(dr, Rr, Zr), dr.multiplyToRef(mr, dr), Vr.j.LerpToRef(mr, dr, Wr.weight, mr), xr.multiplyToRef(Rr, Rr), Vr.e.SlerpToRef(xr, Rr, Wr.weight, xr), Zr.scaleAndAddToRef(Wr.weight, or)
      }
      const nr = dr ? dr._animationState.workValue : Vr.h.Matrix[0].clone();
      return Vr.b.ComposeToRef(mr, xr, or, nr), nr
    }

    function kr(rr, Wr) {
      if (0 === rr.totalWeight && 0 === rr.totalAdditiveWeight) return Wr;
      const or = rr.animations[0],
        mr = rr.originalValue;
      let xr = Wr;
      if (0 === rr.totalWeight && rr.totalAdditiveWeight > 0) xr.f4(mr);
      else if (1 === rr.animations.length) {
        if (Vr.e.SlerpToRef(mr, or.currentValue, Math.min(1, rr.totalWeight), xr), 0 === rr.totalAdditiveWeight) return xr
      } else if (rr.animations.length > 1) {
        let or, Zr, dr = 1;
        if (rr.totalWeight < 1) {
          const Wr = 1 - rr.totalWeight;
          or = [], Zr = [], or.push(mr), Zr.push(Wr)
        } else {
          if (2 === rr.animations.length && (Vr.e.SlerpToRef(rr.animations[0].currentValue, rr.animations[1].currentValue, rr.animations[1].weight / rr.totalWeight, Wr), 0 === rr.totalAdditiveWeight)) return Wr;
          or = [], Zr = [], dr = rr.totalWeight
        }
        for (let Wr = 0; Wr < rr.animations.length; Wr++) {
          const mr = rr.animations[Wr];
          or.push(mr.currentValue), Zr.push(mr.weight / dr)
        }
        let Rr = 0;
        for (let rr = 0; rr < or.length;) rr ? (Rr += Zr[rr], Vr.e.SlerpToRef(xr, or[rr], Zr[rr] / Rr, xr), rr++) : (Vr.e.SlerpToRef(or[rr], or[rr + 1], Zr[rr + 1] / (Zr[rr] + Zr[rr + 1]), Wr), xr = Wr, Rr = Zr[rr] + Zr[rr + 1], rr += 2)
      }
      for (let Zr = 0; Zr < rr.additiveAnimations.length; Zr++) {
        const Wr = rr.additiveAnimations[Zr];
        0 !== Wr.weight && (xr.multiplyToRef(Wr.currentValue, Vr.h.Quaternion[0]), Vr.e.SlerpToRef(xr, Vr.h.Quaternion[0], Wr.weight, xr))
      }
      return xr
    }

    function hr(rr, Wr) {
      Wr && (Wr.prototype.copyAnimationRange = function(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Cr.d(this.name, "_matrix", rr.animations[0].framePerSecond, Cr.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Vr = rr.animations[0].getRange(Wr);
        if (!Vr) return !1;
        const Zr = Vr.from,
          dr = Vr.to,
          Rr = rr.animations[0].getKeys(),
          gr = rr.length,
          Xr = rr.getParent(),
          nr = this.getParent(),
          Sr = mr && Xr && gr && this.length && gr !== this.length,
          Er = Sr && nr && Xr ? nr.length / Xr.length : 1,
          Br = mr && !nr && xr && (1 !== xr.x || 1 !== xr.y || 1 !== xr.z),
          Nr = this.animations[0].getKeys();
        let Ur, zr, Dr;
        for (let pr = 0, Kr = Rr.length; pr < Kr; pr++) Ur = Rr[pr], Ur.frame >= Zr && Ur.frame <= dr && (mr ? (Dr = Ur.value.clone(), Sr ? (zr = Dr.getTranslation(), Dr.setTranslation(zr.scaleInPlace(Er))) : Br && xr ? (zr = Dr.getTranslation(), Dr.setTranslation(zr.multiplyInPlace(xr))) : Dr = Ur.value) : Dr = Ur.value, Nr.push({
          frame: Ur.frame + or,
          value: Dr
        }));
        return this.animations[0].createRange(Wr, Zr + or, dr + or), !0
      }), rr && (rr.prototype._animate = function(rr) {
        const Wr = this._animationWrites,
          or = this._animationWriteCount;
        let mr = 0;
        for (let Vr = this._animationStepWriteCount; Vr < or; Vr++) {
          const rr = Wr[Vr];
          rr.LE && -1 === rr.weight || (rr.LE = !0, Wr[Vr] = Wr[mr], Wr[mr] = rr, mr++)
        }
        for (let Vr = mr; Vr < or; Vr++) {
          const rr = Wr[Vr];
          rr.runtimeAnimation = null, rr.target = null
        }
        if (this._animationWriteCount = mr, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const xr = fr.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = xr
        }
        this.deltaTime = void 0 !== rr ? rr : this.useConstantAnimationDeltaTime ? 16 : (xr - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = xr;
        const Zr = this._activeAnimatables;
        if (0 === Zr.length) return;
        this._animationTime += this.deltaTime;
        const dr = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Vr = 0; Vr < Zr.length; Vr++) {
          const rr = Zr[Vr];
          !rr._animate(dr) && rr.disposeOnEnd && Vr--
        }! function(rr) {
          if (rr._registeredForLateAnimationBindings.length) {
            for (let Wr = 0; Wr < rr._registeredForLateAnimationBindings.length; Wr++) {
              const or = rr._registeredForLateAnimationBindings.data[Wr];
              for (const rr in or._lateAnimationHolders) {
                const Wr = or._lateAnimationHolders[rr],
                  mr = Wr.animations[0],
                  xr = Wr.originalValue;
                if (void 0 === xr || null === xr) continue;
                const Zr = Cr.d.AllowMatrixDecomposeForInterpolation && xr.m;
                let dr = or[rr];
                if (Zr) dr = Or(Wr);
                else if (void 0 !== xr.w) dr = kr(Wr, dr || Vr.e.Identity());
                else {
                  let rr = 0,
                    or = 1;
                  const Vr = mr && mr._animationState.gZ === Cr.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Wr.totalWeight < 1) dr = Vr ? xr.clone ? xr.clone() : xr : mr && xr.scale ? xr.scale(1 - Wr.totalWeight) : mr ? xr * (1 - Wr.totalWeight) : xr.clone ? xr.clone() : xr;
                  else if (mr) {
                    or = Wr.totalWeight;
                    const Zr = mr.weight / or;
                    dr = 1 !== Zr ? mr.currentValue.scale ? mr.currentValue.scale(Zr) : mr.currentValue * Zr : (Wr.animations.length > 1 || Wr.additiveAnimations.length > 0) && mr.currentValue.clone ? mr.currentValue.clone() : mr.currentValue, Vr && (dr.addToRef ? dr.addToRef(xr, dr) : dr += xr), rr = 1
                  }
                  for (let mr = rr; mr < Wr.animations.length; mr++) {
                    const rr = Wr.animations[mr],
                      xr = rr.weight / or;
                    xr && (rr.currentValue.scaleAndAddToRef ? rr.currentValue.scaleAndAddToRef(xr, dr) : dr += rr.currentValue * xr)
                  }
                  for (let mr = 0; mr < Wr.additiveAnimations.length; mr++) {
                    const rr = Wr.additiveAnimations[mr],
                      or = rr.weight;
                    or && (rr.currentValue.scaleAndAddToRef ? rr.currentValue.scaleAndAddToRef(or, dr) : dr += rr.currentValue * or)
                  }
                }
                or[rr] = dr
              }
              or._lateAnimationHolders = {}
            }
            rr._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, rr.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((rr, Wr) => rr.playOrder - Wr.playOrder))
      }, rr.prototype.beginWeightedAnimation = function(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          xr = arguments.length > 4 ? arguments[4] : void 0,
          Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Zr = arguments.length > 6 ? arguments[6] : void 0,
          dr = arguments.length > 7 ? arguments[7] : void 0,
          Rr = arguments.length > 8 ? arguments[8] : void 0,
          gr = arguments.length > 9 ? arguments[9] : void 0,
          Xr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const nr = this.beginAnimation(rr, Wr, or, xr, Vr, Zr, dr, !1, Rr, gr, Xr);
        return nr.weight = mr, nr
      }, rr.prototype.beginAnimation = function(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Vr = arguments.length > 5 ? arguments[5] : void 0,
          Zr = arguments.length > 6 ? arguments[6] : void 0,
          dr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Rr = arguments.length > 8 ? arguments[8] : void 0,
          gr = arguments.length > 9 ? arguments[9] : void 0,
          Xr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (xr < 0) {
          const rr = Wr;
          Wr = or, or = rr, xr = -xr
        }
        Wr > or && (xr = -xr), dr && this.stopAnimation(rr, void 0, Rr), Zr || (Zr = new wr(this, rr, Wr, or, mr, xr, Vr, void 0, gr, Xr));
        const nr = !Rr || Rr(rr);
        if (rr.animations && nr && Zr.appendAnimations(rr, rr.animations), rr.getAnimatables) {
          const Xr = rr.getAnimatables();
          for (let rr = 0; rr < Xr.length; rr++) this.beginAnimation(Xr[rr], Wr, or, mr, xr, Vr, Zr, dr, Rr, gr)
        }
        return Zr.reset(), Zr
      }, rr.prototype.beginHierarchyAnimation = function(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Zr = arguments.length > 6 ? arguments[6] : void 0,
          dr = arguments.length > 7 ? arguments[7] : void 0,
          Rr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          gr = arguments.length > 9 ? arguments[9] : void 0,
          Xr = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const nr = rr.getDescendants(Wr),
          Sr = [];
        Sr.push(this.beginAnimation(rr, or, mr, xr, Vr, Zr, dr, Rr, gr, void 0, Xr));
        for (const Er of nr) Sr.push(this.beginAnimation(Er, or, mr, xr, Vr, Zr, dr, Rr, gr, void 0, Xr));
        return Sr
      }, rr.prototype.beginDirectAnimation = function(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Vr < 0) {
          const rr = or;
          or = mr, mr = rr, Vr = -Vr
        }
        or > mr && (Vr = -Vr);
        return new wr(this, rr, or, mr, xr, Vr, arguments.length > 6 ? arguments[6] : void 0, Wr, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, rr.prototype.beginDirectHierarchyAnimation = function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        let gr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Xr = rr.getDescendants(Wr),
          nr = [];
        nr.push(this.beginDirectAnimation(rr, or, mr, xr, Vr, Zr, dr, Rr, gr));
        for (const Sr of Xr) nr.push(this.beginDirectAnimation(Sr, or, mr, xr, Vr, Zr, dr, Rr, gr));
        return nr
      }, rr.prototype.getAnimatableByTarget = function(rr) {
        for (let Wr = 0; Wr < this._activeAnimatables.length; Wr++)
          if (this._activeAnimatables[Wr].target === rr) return this._activeAnimatables[Wr];
        return null
      }, rr.prototype.getAllAnimatablesByTarget = function(rr) {
        const Wr = [];
        for (let or = 0; or < this._activeAnimatables.length; or++) this._activeAnimatables[or].target === rr && Wr.push(this._activeAnimatables[or]);
        return Wr
      }, rr.prototype.stopAnimation = function(rr, Wr, or) {
        const mr = this.getAllAnimatablesByTarget(rr);
        for (const xr of mr) xr.stop(Wr, or)
      }, rr.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let rr = 0; rr < this._activeAnimatables.length; rr++) this._activeAnimatables[rr].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const rr of this.animationGroups) rr.stop()
      })
    }
    wr.ProcessPausedAnimatables = !1;
    var cr, br = or(41387),
      Gr = or(41633),
      tr = or(41263);
    class er extends Gr.e {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(rr) {
        (rr.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.f4(rr), this._markAsDirtyAndDecompose())
      }
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          dr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(rr, Wr.U_(), !1), this.name = rr, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Wr, this._localMatrix = mr?.clone() ?? Vr.b.Identity(), this._restMatrix = xr ?? this._localMatrix.clone(), this._bindMatrix = Zr ?? this._localMatrix.clone(), this._index = dr, this._absoluteMatrix = new Vr.b, this._absoluteBindMatrix = new Vr.b, this._absoluteInverseBindMatrix = new Vr.b, this._finalMatrix = new Vr.b, Wr.bones.push(this), this.setParent(or, !1), this._updateAbsoluteBindMatrices()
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
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== rr) {
          if (this.parent) {
            const rr = this.parent.children.indexOf(this); - 1 !== rr && this.parent.children.splice(rr, 1)
          }
          this._parentNode = rr, this.parent && this.parent.children.push(this), Wr && this._updateAbsoluteBindMatrices(), this.Uxr()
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
        this._restMatrix.f4(rr)
      }
      setRestPose(rr) {
        this.setRestMatrix(rr)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(rr) {
        this.Qxr(rr)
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
          const rr = Vr.h.uC[0],
            Wr = Vr.h.Quaternion[0],
            or = Vr.h.uC[1];
          this.getRestMatrix().decompose(rr, Wr, or), this._linkedTransformNode.position.f4(or), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Vr.e.Identity(), this._linkedTransformNode.rotationQuaternion.f4(Wr), this._linkedTransformNode.un.f4(rr)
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
        return this._decompose(), this.ixr
      }
      set position(rr) {
        this._decompose(), this.ixr.f4(rr), this._markAsDirtyAndCompose()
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
      get un() {
        return this.getScale()
      }
      set un(rr) {
        this.setScale(rr)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Vr.j.Zero(), this._localRotation = Vr.e.Zero(), this.ixr = Vr.j.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.ixr))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Vr.b.ComposeToRef(this._localScaling, this._localRotation, this.ixr, this._localMatrix)) : this._needToCompose = !1)
      }
      Qxr(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.f4(rr), Wr && this._updateAbsoluteBindMatrices(), or ? this._matrix = rr : this.Uxr()
      }
      _updateAbsoluteBindMatrices(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (rr || (rr = this._bindMatrix), this.parent ? rr.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.f4(rr), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Wr)
          for (let or = 0; or < this.children.length; or++) this.children[or]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      Uxr() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.Uxr(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.Uxr(), this._needToDecompose = !0
      }
      _updatePosition(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0,
          mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const xr = this.getLocalMatrix();
        if (0 == Wr) mr ? (xr.addAtIndex(12, rr.x), xr.addAtIndex(13, rr.y), xr.addAtIndex(14, rr.z)) : xr.setTranslationFromFloats(rr.x, rr.y, rr.z);
        else {
          const Wr = er._TmpMats[0],
            Zr = er._TmpVecs[0];
          this.parent ? (Wr.f4(this.parent.getAbsoluteMatrix()), or && Wr.multiplyToRef(or.getWorldMatrix(), Wr)) : Vr.b.IdentityToRef(Wr), mr && Wr.setTranslationFromFloats(0, 0, 0), Wr.invert(), Vr.j.TransformCoordinatesToRef(rr, Wr, Zr), mr ? (xr.addAtIndex(12, Zr.x), xr.addAtIndex(13, Zr.y), xr.addAtIndex(14, Zr.z)) : xr.setTranslationFromFloats(Zr.x, Zr.y, Zr.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(rr, Wr, or, !0)
      }
      setPosition(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(rr, Wr, or, !1)
      }
      setAbsolutePosition(rr, Wr) {
        this.setPosition(rr, 1, Wr)
      }
      scale(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xr = this.getLocalMatrix(),
          Zr = er._TmpMats[0];
        Vr.b.ScalingToRef(rr, Wr, or, Zr), Zr.multiplyToRef(xr, xr), Zr.invert();
        for (const Vr of this.children) {
          const mr = Vr.getLocalMatrix();
          mr.multiplyToRef(Zr, mr), mr.multiplyAtIndex(12, rr), mr.multiplyAtIndex(13, Wr), mr.multiplyAtIndex(14, or), Vr._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), mr)
          for (const Vr of this.children) Vr.scale(rr, Wr, or, mr)
      }
      setScale(rr) {
        this._decompose(), this._localScaling.f4(rr), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(rr) {
        this._decompose(), rr.f4(this._localScaling)
      }
      setYawPitchRoll(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xr = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === mr) {
          const Zr = er._TmpQuat;
          return Vr.e.RotationYawPitchRollToRef(rr, Wr, or, Zr), void this.setRotationQuaternion(Zr, mr, xr)
        }
        const Zr = er._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Zr, xr)) return;
        const dr = er._TmpMats[1];
        Vr.b.RotationYawPitchRollToRef(rr, Wr, or, dr), Zr.multiplyToRef(dr, dr), this._rotateWithMatrix(dr, mr, xr)
      }
      rotate(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 ? arguments[3] : void 0;
        const xr = er._TmpMats[0];
        xr.setTranslationFromFloats(0, 0, 0), Vr.b.RotationAxisToRef(rr, Wr, xr), this._rotateWithMatrix(xr, or, mr)
      }
      setAxisAngle(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === or) {
          const xr = er._TmpQuat;
          return Vr.e.RotationAxisToRef(rr, Wr, xr), void this.setRotationQuaternion(xr, or, mr)
        }
        const xr = er._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(xr, mr)) return;
        const Zr = er._TmpMats[1];
        Vr.b.RotationAxisToRef(rr, Wr, Zr), xr.multiplyToRef(Zr, Zr), this._rotateWithMatrix(Zr, or, mr)
      }
      setRotation(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(rr.y, rr.x, rr.z, Wr, or)
      }
      setRotationQuaternion(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Wr) return this._decompose(), this._localRotation.f4(rr), void this._markAsDirtyAndCompose();
        const mr = er._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(mr, or)) return;
        const xr = er._TmpMats[1];
        Vr.b.FromQuaternionToRef(rr, xr), mr.multiplyToRef(xr, xr), this._rotateWithMatrix(xr, Wr, or)
      }
      setRotationMatrix(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Wr) {
          const mr = er._TmpQuat;
          return Vr.e.FromRotationMatrixToRef(rr, mr), void this.setRotationQuaternion(mr, Wr, or)
        }
        const mr = er._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(mr, or)) return;
        const xr = er._TmpMats[1];
        xr.f4(rr), mr.multiplyToRef(rr, xr), this._rotateWithMatrix(xr, Wr, or)
      }
      _rotateWithMatrix(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = this.getLocalMatrix(),
          xr = mr.m[12],
          Vr = mr.m[13],
          Zr = mr.m[14],
          dr = this.getParent(),
          Rr = er._TmpMats[3],
          gr = er._TmpMats[4];
        dr && 1 == Wr ? (or ? (Rr.f4(or.getWorldMatrix()), dr.getAbsoluteMatrix().multiplyToRef(Rr, Rr)) : Rr.f4(dr.getAbsoluteMatrix()), gr.f4(Rr), gr.invert(), mr.multiplyToRef(Rr, mr), mr.multiplyToRef(rr, mr), mr.multiplyToRef(gr, mr)) : 1 == Wr && or ? (Rr.f4(or.getWorldMatrix()), gr.f4(Rr), gr.invert(), mr.multiplyToRef(Rr, mr), mr.multiplyToRef(rr, mr), mr.multiplyToRef(gr, mr)) : mr.multiplyToRef(rr, mr), mr.setTranslationFromFloats(xr, Vr, Zr), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(rr, Wr) {
        const or = er._TmpMats[2];
        return rr.f4(this.getAbsoluteMatrix()), Wr ? (rr.multiplyToRef(Wr.getWorldMatrix(), rr), Vr.b.ScalingToRef(Wr.un.x, Wr.un.y, Wr.un.z, or)) : Vr.b.IdentityToRef(or), rr.invert(), !isNaN(rr.m[0]) && (or.multiplyAtIndex(0, this._scalingDeterminant), rr.multiplyToRef(or, rr), !0)
      }
      GK() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.j.Zero();
        return this.getPositionToRef(rr, Wr, or), or
      }
      getPositionToRef() {
        let rr = arguments.length > 1 ? arguments[1] : void 0,
          Wr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const rr = this.getLocalMatrix();
          Wr.x = rr.m[12], Wr.y = rr.m[13], Wr.z = rr.m[14]
        } else {
          const or = er._TmpMats[0].f4(this.getAbsoluteMatrix());
          rr && or.multiplyToRef(rr.getWorldMatrix(), or), Wr.x = or.m[12], Wr.y = or.m[13], Wr.z = or.m[14]
        }
      }
      getAbsolutePosition() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Wr = Vr.j.Zero();
        return this.getPositionToRef(1, rr, Wr), Wr
      }
      getAbsolutePositionToRef(rr, Wr) {
        this.getPositionToRef(1, rr, Wr)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.f4(this._localMatrix);
          const rr = this._skeleton.getPoseMatrix();
          rr && this._absoluteMatrix.multiplyToRef(rr, this._absoluteMatrix)
        }
        const rr = this.children,
          Wr = rr.length;
        for (let or = 0; or < Wr; or++) rr[or].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      pxr(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.j.Zero();
        return this.getDirectionToRef(rr, Wr, or), or
      }
      getDirectionToRef(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = er._TmpMats[0].f4(this.getAbsoluteMatrix());
        Wr && mr.multiplyToRef(Wr.getWorldMatrix(), mr), Vr.j.TransformNormalToRef(rr, mr, or), or.normalize()
      }
      getRotation() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.j.Zero();
        return this.getRotationToRef(rr, Wr, or), or
      }
      getRotationToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = er._TmpQuat;
        this.getRotationQuaternionToRef(rr, Wr, mr), mr.toEulerAnglesToRef(or)
      }
      getRotationQuaternion() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.e.Identity();
        return this.getRotationQuaternionToRef(rr, Wr, or), or
      }
      getRotationQuaternionToRef() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Wr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Wr.f4(this._localRotation);
        else {
          const or = er._TmpMats[0],
            mr = this.getAbsoluteMatrix();
          rr ? mr.multiplyToRef(rr.getWorldMatrix(), or) : or.f4(mr), or.multiplyAtIndex(0, this._scalingDeterminant), or.multiplyAtIndex(1, this._scalingDeterminant), or.multiplyAtIndex(2, this._scalingDeterminant), or.decompose(void 0, Wr, void 0)
        }
      }
      getRotationMatrix() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 ? arguments[1] : void 0;
        const or = Vr.b.Identity();
        return this.getRotationMatrixToRef(rr, Wr, or), or
      }
      getRotationMatrixToRef() {
        let rr = arguments.length > 1 ? arguments[1] : void 0,
          Wr = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Wr);
        else {
          const or = er._TmpMats[0],
            mr = this.getAbsoluteMatrix();
          rr ? mr.multiplyToRef(rr.getWorldMatrix(), or) : or.f4(mr), or.multiplyAtIndex(0, this._scalingDeterminant), or.multiplyAtIndex(1, this._scalingDeterminant), or.multiplyAtIndex(2, this._scalingDeterminant), or.getRotationMatrixToRef(Wr)
        }
      }
      getAbsolutePositionFromLocal(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.j.Zero();
        return this.getAbsolutePositionFromLocalToRef(rr, Wr, or), or
      }
      getAbsolutePositionFromLocalToRef(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = er._TmpMats[0].f4(this.getAbsoluteMatrix());
        Wr && mr.multiplyToRef(Wr.getWorldMatrix(), mr), Vr.j.TransformCoordinatesToRef(rr, mr, or)
      }
      getLocalPositionFromAbsolute(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const or = Vr.j.Zero();
        return this.getLocalPositionFromAbsoluteToRef(rr, Wr, or), or
      }
      getLocalPositionFromAbsoluteToRef(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 ? arguments[2] : void 0;
        const mr = er._TmpMats[0].f4(this.getAbsoluteMatrix());
        Wr && mr.multiplyToRef(Wr.getWorldMatrix(), mr), mr.invert(), Vr.j.TransformCoordinatesToRef(rr, mr, or)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const rr = this._skeleton.bones.indexOf(this);
        if (-1 !== rr && this._skeleton.bones.splice(rr, 1), this._parentNode && this._parentNode.children) {
          const rr = this._parentNode.children,
            Wr = rr.indexOf(this); - 1 !== Wr && rr.splice(Wr, 1)
        }
        super.dispose()
      }
    }
    er._TmpVecs = (0, br.e)(2, Vr.j.Zero), er._TmpQuat = Vr.e.Identity(), er._TmpMats = (0, br.e)(5, Vr.b.Identity), (cr = er.prototype).copyAnimationRange ?? (cr.copyAnimationRange = (0, tr.f)("Bone", "copyAnimationRange"));
    var Ir = or(41510);
    let vr = !1;
    var Mr = or(41350),
      Jr = or(41724),
      qr = or(41740),
      Hr = or(41731),
      ur = or(41533);

    function Tr(rr, Wr) {
      const or = (0, Er.q)(0, 1);
      Xr.e.LerpToRef(Wr.color1, Wr.color2, or, rr.color)
    }

    function Yr(rr, Wr) {
      Wr.colorDead.subtractToRef(rr.color, Wr._colorDiff), Wr._colorDiff.scaleToRef(1 / rr.lifeTime, rr.colorStep)
    }

    function sr(rr, Wr) {
      rr._properties.currentColorGradient = Wr._colorGradients[0], rr._properties.currentColorGradient.getColorToRef(rr.color), rr._properties.currentColor1.f4(rr.color), Wr._colorGradients.length > 1 ? Wr._colorGradients[1].getColorToRef(rr._properties.currentColor2) : rr._properties.currentColor2.f4(rr.color)
    }

    function yr(rr, Wr) {
      const or = Wr._colorGradients;
      mr.j.GetCurrentGradient(Wr._ratio, or, ((Wr, or, mr) => {
        Wr !== rr._properties.currentColorGradient && (rr._properties.currentColor1.f4(rr._properties.currentColor2), or.getColorToRef(rr._properties.currentColor2), rr._properties.currentColorGradient = Wr), Xr.e.LerpToRef(rr._properties.currentColor1, rr._properties.currentColor2, mr, rr.color), rr.color.a < 0 && (rr.color.a = 0)
      }))
    }

    function ir(rr, Wr) {
      rr.colorStep.scaleToRef(Wr._scaledUpdateSpeed, Wr._scaledColorStep), rr.color.addInPlace(Wr._scaledColorStep), rr.color.a < 0 && (rr.color.a = 0)
    }

    function Pr(rr, Wr) {
      mr.j.GetCurrentGradient(Wr._ratio, Wr._angularSpeedGradients, ((Wr, or, mr) => {
        Wr !== rr._properties.currentAngularSpeedGradient && (rr._properties.currentAngularSpeed1 = rr._properties.currentAngularSpeed2, rr._properties.currentAngularSpeed2 = or.getFactor(), rr._properties.currentAngularSpeedGradient = Wr), rr.angularSpeed = (0, Er.k)(rr._properties.currentAngularSpeed1, rr._properties.currentAngularSpeed2, mr)
      }))
    }

    function jr(rr, Wr) {
      rr.angle += rr.angularSpeed * Wr._scaledUpdateSpeed
    }

    function rW(rr, Wr) {
      Wr.particleEmitterType.startDirectionFunction(Wr._emitterWorldMatrix, rr.direction, rr, Wr.isLocal, Wr._emitterInverseWorldMatrix)
    }

    function WW(rr, Wr) {
      Wr.startDirectionFunction(Wr._emitterWorldMatrix, rr.direction, rr, Wr.isLocal)
    }

    function oW(rr, Wr) {
      rr._properties.currentVelocityGradient = Wr._velocityGradients[0], rr._properties.currentVelocity1 = rr._properties.currentVelocityGradient.getFactor(), Wr._velocityGradients.length > 1 ? rr._properties.currentVelocity2 = Wr._velocityGradients[1].getFactor() : rr._properties.currentVelocity2 = rr._properties.currentVelocity1
    }

    function mW(rr, Wr) {
      rr._properties.currentLimitVelocityGradient = Wr._limitVelocityGradients[0], rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocityGradient.getFactor(), Wr._limitVelocityGradients.length > 1 ? rr._properties.currentLimitVelocity2 = Wr._limitVelocityGradients[1].getFactor() : rr._properties.currentLimitVelocity2 = rr._properties.currentLimitVelocity1
    }

    function xW(rr, Wr) {
      mr.j.GetCurrentGradient(Wr._ratio, Wr._velocityGradients, ((Wr, or, mr) => {
        Wr !== rr._properties.currentVelocityGradient && (rr._properties.currentVelocity1 = rr._properties.currentVelocity2, rr._properties.currentVelocity2 = or.getFactor(), rr._properties.currentVelocityGradient = Wr), rr._properties.directionScale *= (0, Er.k)(rr._properties.currentVelocity1, rr._properties.currentVelocity2, mr)
      }))
    }

    function VW(rr, Wr) {
      mr.j.GetCurrentGradient(Wr._ratio, Wr._limitVelocityGradients, ((or, mr, xr) => {
        or !== rr._properties.currentLimitVelocityGradient && (rr._properties.currentLimitVelocity1 = rr._properties.currentLimitVelocity2, rr._properties.currentLimitVelocity2 = mr.getFactor(), rr._properties.currentLimitVelocityGradient = or);
        const Vr = (0, Er.k)(rr._properties.currentLimitVelocity1, rr._properties.currentLimitVelocity2, xr);
        rr.direction.length() > Vr && rr.direction.scaleInPlace(Wr.limitVelocityDamping)
      }))
    }

    function ZW(rr) {
      rr.direction.scaleToRef(rr._properties.directionScale, rr._properties.scaledDirection)
    }

    function dW(rr, Wr) {
      Wr.particleEmitterType.startPositionFunction(Wr._emitterWorldMatrix, rr.position, rr, Wr.isLocal)
    }

    function RW(rr, Wr) {
      Wr.startPositionFunction(Wr._emitterWorldMatrix, rr.position, rr, Wr.isLocal)
    }

    function gW(rr, Wr) {
      rr._properties.localPosition ? rr._properties.localPosition.f4(rr.position) : rr._properties.localPosition = rr.position.clone(), Vr.j.TransformCoordinatesToRef(rr._properties.localPosition, Wr._emitterWorldMatrix, rr.position)
    }

    function XW(rr, Wr) {
      Wr.isLocal && rr._properties.localPosition ? (rr._properties.localPosition.addInPlace(rr._properties.scaledDirection), Vr.j.TransformCoordinatesToRef(rr._properties.localPosition, Wr._emitterWorldMatrix, rr.position)) : rr.position.addInPlace(rr._properties.scaledDirection)
    }

    function nW(rr, Wr) {
      rr._properties.currentDragGradient = Wr._dragGradients[0], rr._properties.currentDrag1 = rr._properties.currentDragGradient.getFactor(), Wr._dragGradients.length > 1 ? rr._properties.currentDrag2 = Wr._dragGradients[1].getFactor() : rr._properties.currentDrag2 = rr._properties.currentDrag1
    }

    function SW(rr, Wr) {
      mr.j.GetCurrentGradient(Wr._ratio, Wr._dragGradients, ((Wr, or, mr) => {
        Wr !== rr._properties.currentDragGradient && (rr._properties.currentDrag1 = rr._properties.currentDrag2, rr._properties.currentDrag2 = or.getFactor(), rr._properties.currentDragGradient = Wr);
        const xr = (0, Er.k)(rr._properties.currentDrag1, rr._properties.currentDrag2, mr);
        rr._properties.scaledDirection.scaleInPlace(1 - xr)
      }))
    }

    function EW(rr, Wr) {
      rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2 ? (rr._properties.randomNoiseCoordinates1.ior(Math.random(), Math.random(), Math.random()), rr._properties.randomNoiseCoordinates2.ior(Math.random(), Math.random(), Math.random())) : (rr._properties.randomNoiseCoordinates1 = new Vr.j(Math.random(), Math.random(), Math.random()), rr._properties.randomNoiseCoordinates2 = new Vr.j(Math.random(), Math.random(), Math.random()))
    }

    function BW(rr, Wr) {
      const or = Wr._noiseTextureData,
        mr = Wr._noiseTextureSize;
      if (or && mr && rr._properties.randomNoiseCoordinates1 && rr._properties.randomNoiseCoordinates2) {
        const xr = Wr._fetchR(rr._properties.randomNoiseCoordinates1.x, rr._properties.randomNoiseCoordinates1.y, mr.width, mr.height, or),
          Zr = Wr._fetchR(rr._properties.randomNoiseCoordinates1.z, rr._properties.randomNoiseCoordinates2.x, mr.width, mr.height, or),
          dr = Wr._fetchR(rr._properties.randomNoiseCoordinates2.y, rr._properties.randomNoiseCoordinates2.z, mr.width, mr.height, or),
          Rr = Vr.h.uC[0],
          gr = Vr.h.uC[1];
        Rr.ior((2 * xr - 1) * Wr.noiseStrength.x, (2 * Zr - 1) * Wr.noiseStrength.y, (2 * dr - 1) * Wr.noiseStrength.z), Rr.scaleToRef(Wr._tempScaledUpdateSpeed, gr), rr.direction.addInPlace(gr)
      }
    }

    function NW(rr, Wr) {
      Wr.gravity.scaleToRef(Wr._tempScaledUpdateSpeed, Wr._scaledGravity), rr.direction.addInPlace(Wr._scaledGravity)
    }

    function UW(rr, Wr) {
      rr.size = (0, Er.q)(Wr.minSize, Wr.maxSize), rr.scale.ior((0, Er.q)(Wr.minScaleX, Wr.maxScaleX), (0, Er.q)(Wr.minScaleY, Wr.maxScaleY))
    }

    function zW(rr, Wr) {
      rr._properties.currentSizeGradient = Wr._sizeGradients[0], rr._properties.currentSize1 = rr._properties.currentSizeGradient.getFactor(), rr.size = rr._properties.currentSize1, Wr._sizeGradients.length > 1 ? rr._properties.currentSize2 = Wr._sizeGradients[1].getFactor() : rr._properties.currentSize2 = rr._properties.currentSize1, rr.scale.ior((0, Er.q)(Wr.minScaleX, Wr.maxScaleX), (0, Er.q)(Wr.minScaleY, Wr.maxScaleY))
    }

    function DW(rr, Wr) {
      const or = Wr._actualFrame / Wr.targetStopDuration;
      mr.j.GetCurrentGradient(or, Wr._startSizeGradients, ((or, mr, xr) => {
        or !== Wr._currentStartSizeGradient && (Wr._currentStartSize1 = Wr._currentStartSize2, Wr._currentStartSize2 = mr.getFactor(), Wr._currentStartSizeGradient = or);
        const Vr = (0, Er.k)(Wr._currentStartSize1, Wr._currentStartSize2, xr);
        rr.scale.scaleInPlace(Vr)
      }))
    }

    function pW(rr, Wr) {
      mr.j.GetCurrentGradient(Wr._ratio, Wr._sizeGradients, ((Wr, or, mr) => {
        Wr !== rr._properties.currentSizeGradient && (rr._properties.currentSize1 = rr._properties.currentSize2, rr._properties.currentSize2 = or.getFactor(), rr._properties.currentSizeGradient = Wr), rr.size = (0, Er.k)(rr._properties.currentSize1, rr._properties.currentSize2, mr)
      }))
    }

    function KW(rr, Wr) {
      rr.remapData = new Vr.l(0, 1, 0, 1)
    }

    function LW(rr, Wr) {
      Wr._colorRemapGradients && Wr._colorRemapGradients.length > 0 && mr.j.GetCurrentGradient(Wr._ratio, Wr._colorRemapGradients, ((Wr, or, mr) => {
        const xr = (0, Er.k)(Wr.factor1, or.factor1, mr),
          Vr = (0, Er.k)(Wr.factor2, or.factor2, mr);
        rr.remapData.x = xr, rr.remapData.y = Vr - xr
      })), Wr._alphaRemapGradients && Wr._alphaRemapGradients.length > 0 && mr.j.GetCurrentGradient(Wr._ratio, Wr._alphaRemapGradients, ((Wr, or, mr) => {
        const xr = (0, Er.k)(Wr.factor1, or.factor1, mr),
          Vr = (0, Er.k)(Wr.factor2, or.factor2, mr);
        rr.remapData.z = xr, rr.remapData.w = Vr - xr
      }))
    }

    function lW(rr, Wr) {
      const or = (0, Er.d)(Wr._actualFrame / Wr.targetStopDuration);
      mr.j.GetCurrentGradient(or, Wr._lifeTimeGradients, ((Wr, mr) => {
        const xr = Wr,
          Vr = mr,
          Zr = xr.getFactor(),
          dr = Vr.getFactor(),
          Rr = (or - xr.gradient) / (Vr.gradient - xr.gradient);
        rr.lifeTime = (0, Er.k)(Zr, dr, Rr)
      })), Wr._emitPower = (0, Er.q)(Wr.minEmitPower, Wr.maxEmitPower)
    }

    function QW(rr, Wr) {
      rr.lifeTime = (0, Er.q)(Wr.minLifeTime, Wr.maxLifeTime), Wr._emitPower = (0, Er.q)(Wr.minEmitPower, Wr.maxEmitPower)
    }

    function FW(rr, Wr) {
      0 === Wr._emitPower ? (rr._properties.initialDirection ? rr._properties.initialDirection.f4(rr.direction) : rr._properties.initialDirection = rr.direction.clone(), rr.direction.set(0, 0, 0)) : (rr._properties.initialDirection = null, rr.direction.scaleInPlace(Wr._emitPower)), rr.direction.addInPlace(Wr._inheritedVelocityOffset)
    }

    function aW(rr, Wr) {
      rr.angularSpeed = (0, Er.q)(Wr.minAngularSpeed, Wr.maxAngularSpeed), rr.angle = (0, Er.q)(Wr.minInitialRotation, Wr.maxInitialRotation)
    }

    function CW(rr, Wr) {
      rr._properties.currentAngularSpeedGradient = Wr._angularSpeedGradients[0], rr.angularSpeed = rr._properties.currentAngularSpeedGradient.getFactor(), rr._properties.currentAngularSpeed1 = rr.angularSpeed, Wr._angularSpeedGradients.length > 1 ? rr._properties.currentAngularSpeed2 = Wr._angularSpeedGradients[1].getFactor() : rr._properties.currentAngularSpeed2 = rr._properties.currentAngularSpeed1, rr.angle = (0, Er.q)(Wr.minInitialRotation, Wr.maxInitialRotation)
    }

    function AW(rr, Wr) {
      rr._properties.initialStartSpriteCellId = Wr.startSpriteCellID, rr._properties.initialEndSpriteCellId = Wr.endSpriteCellID, rr._properties.initialSpriteCellLoop = Wr.spriteCellLoop
    }

    function fW(rr, Wr) {
      rr.previousItem = Wr.previousItem, rr.nextItem = Wr, Wr.previousItem && (Wr.previousItem.nextItem = rr), Wr.previousItem = rr
    }

    function wW(rr, Wr) {
      rr.previousItem = Wr, rr.nextItem = Wr.nextItem, Wr.nextItem && (Wr.nextItem.previousItem = rr), Wr.nextItem = rr
    }

    function OW(rr) {
      rr.previousItem && (rr.previousItem.nextItem = rr.nextItem), rr.nextItem && (rr.nextItem.previousItem = rr.previousItem)
    }
    var kW = or(41774);
    class hW extends Qr {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(rr) {
        this._startDirectionFunction !== rr && (this._startDirectionFunction = rr, this._directionCreation.process = rr ? WW : rW)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(rr) {
        this._startPositionFunction !== rr && (this._startPositionFunction = rr, this._positionCreation.process = rr ? RW : dW)
      }
      set onDispose(rr) {
        this._onDisposeObserver && this.k_.remove(this._onDisposeObserver), this._onDisposeObserver = this.k_.add(rr)
      }
      get i4() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(rr) {
        this._useRampGradients !== rr && (this._useRampGradients = rr, this._resetEffect(), rr ? (this._rampCreation = {
          process: KW,
          previousItem: null,
          nextItem: null
        }, wW(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: LW,
          previousItem: null,
          nextItem: null
        }, wW(this._remapGradientProcessing, this._gravityProcessing))) : (OW(this._rampCreation), OW(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(rr) {
        this._isLocal !== rr && (this._isLocal = rr, rr ? (this._isLocalCreation = {
          process: gW,
          previousItem: null,
          nextItem: null
        }, wW(this._isLocalCreation, this._positionCreation)) : OW(this._isLocalCreation))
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
          process: AW,
          previousItem: null,
          nextItem: null
        }, wW(this._sheetCreation, this._colorDeadCreation)) : OW(this._sheetCreation), this._reset())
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
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Wr] = new Jr.d(this._engine), this._customWrappers[Wr].effect = rr, this._customWrappers[Wr].drawContext && (this._customWrappers[Wr].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new xr.e), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = rr, !rr) return OW(this._noiseCreation), void OW(this._noiseProcessing);
          this._noiseCreation = {
            process: EW,
            previousItem: null,
            nextItem: null
          }, wW(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: BW,
            previousItem: null,
            nextItem: null
          }, wW(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Zr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          gr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        vr || (vr = !0, hr(Ir.g, er)), (0, Mr.e)(), super(rr), this._emitterInverseWorldMatrix = Vr.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Vr.j, this.k_ = new xr.e, this.onStoppedObservable = new xr.e, this.onStartedObservable = new xr.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Xr.e(0, 0, 0, 0), this._colorDiff = new Xr.e(0, 0, 0, 0), this._scaledGravity = Vr.j.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = rr => {}, this.recycleParticle = rr => {
          const Wr = this._particles.pop();
          Wr !== rr && Wr.copyTo(rr), Wr.metadata = null, this._stockParticles.push(Wr)
        }, this._createParticle = () => {
          let rr;
          return 0 !== this._stockParticles.length ? (rr = this._stockParticles.pop(), rr._reset()) : rr = new ar(this), this._prepareParticle(rr), rr
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Wr, this._epsilon = dr, or && "Scene" !== or.getClassName() ? (this._engine = or, this.defaultProjectionMatrix = Vr.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = or || Rr.d.LastCreatedScene, this._engine = this._scene.pD(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.Gw.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: QW,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: dW,
          previousItem: null,
          nextItem: null
        }, wW(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: rW,
          previousItem: null,
          nextItem: null
        }, wW(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: FW,
          previousItem: null,
          nextItem: null
        }, wW(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: UW,
          previousItem: null,
          nextItem: null
        }, wW(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: aW,
          previousItem: null,
          nextItem: null
        }, wW(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Tr,
          previousItem: null,
          nextItem: null
        }, wW(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Yr,
          previousItem: null,
          nextItem: null
        }, wW(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, gr || (this._colorProcessing = {
          process: ir,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: jr,
          previousItem: null,
          nextItem: null
        }, wW(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: ZW,
          previousItem: null,
          nextItem: null
        }, wW(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: XW,
          previousItem: null,
          nextItem: null
        }, wW(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: NW,
          previousItem: null,
          nextItem: null
        }, wW(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Zr, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Jr.d(this._engine)
        }, this._customWrappers[0].effect = mr, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new nr.d, this.updateFunction = rr => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((rr => {
            this._noiseTextureData = rr
          })));
          const Wr = rr === this._particles;
          for (let or = 0; or < rr.length; or++) {
            const mr = rr[or];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const xr = mr.age;
            if (mr.age += this._tempScaledUpdateSpeed, mr.age > mr.lifeTime) {
              const rr = mr.age - xr,
                Wr = mr.lifeTime - xr;
              this._tempScaledUpdateSpeed = Wr * this._tempScaledUpdateSpeed / rr, mr.age = mr.lifeTime
            }
            this._ratio = mr.age / mr.lifeTime, mr._properties.directionScale = this._tempScaledUpdateSpeed;
            let Vr = this._updateQueueStart;
            for (; Vr;) Vr.process(mr, this), Vr = Vr.nextItem;
            if (this._isAnimationSheetEnabled && !gr && mr.updateCellIndex(), mr._inheritParticleInfoToSubEmitters(), mr.age >= mr.lifeTime) {
              if (this._emitFromParticle(mr), mr._properties.attachedSubEmitters) {
                for (const rr of mr._properties.attachedSubEmitters) rr.particleSystem.disposeOnStop = !0, rr.particleSystem.stop();
                mr._properties.attachedSubEmitters = null
              }
              this.recycleParticle(mr), Wr && or--
            } else;
          }
        }
      }
      serialize(rr) {
        throw new Error("Method not implemented.")
      }
      clone(rr, Wr) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = lW : this._lifeTimeCreation.process = QW
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: DW,
          previousItem: null,
          nextItem: null
        }, wW(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (OW(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(rr) {
        this.targetStopDuration !== rr && (this._targetStopDuration = rr, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(rr, Wr, or) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, rr, Wr, or), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(rr) {
        return this._removeFactorGradient(this._lifeTimeGradients, rr), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(rr, Wr, or) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = zW, this._sizeGradientProcessing = {
          process: pW,
          previousItem: null,
          nextItem: null
        }, fW(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, rr, Wr, or), this
      }
      removeSizeGradient(rr) {
        return this._removeFactorGradient(this._sizeGradients, rr), 0 === this._sizeGradients?.length && (OW(this._sizeGradientProcessing), this._sizeCreation.process = UW), this
      }
      addColorRemapGradient(rr, Wr, or) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, rr, Wr, or), this
      }
      removeColorRemapGradient(rr) {
        return this._removeFactorGradient(this._colorRemapGradients, rr), this
      }
      addAlphaRemapGradient(rr, Wr, or) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, rr, Wr, or), this
      }
      removeAlphaRemapGradient(rr) {
        return this._removeFactorGradient(this._alphaRemapGradients, rr), this
      }
      addAngularSpeedGradient(rr, Wr, or) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = CW, this._angularSpeedGradientProcessing = {
          process: Pr,
          previousItem: null,
          nextItem: null
        }, fW(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, rr, Wr, or), this
      }
      removeAngularSpeedGradient(rr) {
        return this._removeFactorGradient(this._angularSpeedGradients, rr), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = aW, OW(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(rr, Wr, or) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: oW,
          previousItem: null,
          nextItem: null
        }, wW(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: xW,
          previousItem: null,
          nextItem: null
        }, fW(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, rr, Wr, or), this
      }
      removeVelocityGradient(rr) {
        return this._removeFactorGradient(this._velocityGradients, rr), 0 === this._velocityGradients?.length && (OW(this._velocityCreation), OW(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(rr, Wr, or) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: mW,
          previousItem: null,
          nextItem: null
        }, wW(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: VW,
          previousItem: null,
          nextItem: null
        }, wW(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, rr, Wr, or), this
      }
      removeLimitVelocityGradient(rr) {
        return this._removeFactorGradient(this._limitVelocityGradients, rr), 0 === this._limitVelocityGradients?.length && (OW(this._limitVelocityCreation), OW(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(rr, Wr, or) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: nW,
          previousItem: null,
          nextItem: null
        }, fW(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: SW,
          previousItem: null,
          nextItem: null
        }, fW(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, rr, Wr, or), this
      }
      removeDragGradient(rr) {
        return this._removeFactorGradient(this._dragGradients, rr), 0 === this._dragGradients?.length && (OW(this._dragCreation), OW(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(rr, Wr, or) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, rr, Wr, or), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(rr) {
        return this._removeFactorGradient(this._startSizeGradients, rr), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const rr = new Uint8Array(4 * this._rawTextureWidth),
          Wr = Xr.k.Color3[0];
        for (let or = 0; or < this._rawTextureWidth; or++) {
          const xr = or / this._rawTextureWidth;
          mr.j.GetCurrentGradient(xr, this._rampGradients, ((mr, xr, Vr) => {
            Xr.d.LerpToRef(mr.color, xr.color, Vr, Wr), rr[4 * or] = 255 * Wr.r, rr[4 * or + 1] = 255 * Wr.g, rr[4 * or + 2] = 255 * Wr.b, rr[4 * or + 3] = 255
          }))
        }
        this._rampGradientsTexture = dr.d.CreateRGBATexture(rr, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((rr, Wr) => rr.gradient < Wr.gradient ? -1 : rr.gradient > Wr.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(rr, Wr) {
        this._rampGradients || (this._rampGradients = []);
        const or = new mr.g(rr, Wr);
        return this._rampGradients.push(or), this._syncRampGradientTexture(), this
      }
      removeRampGradient(rr) {
        return this._removeGradientAndTexture(rr, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(rr, Wr, or) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = sr, this._colorProcessing.process = yr);
        const xr = new mr.d(rr, Wr, or);
        return this._colorGradients.push(xr), this._colorGradients.sort(((rr, Wr) => rr.gradient < Wr.gradient ? -1 : rr.gradient > Wr.gradient ? 1 : 0)), this
      }
      removeColorGradient(rr) {
        if (!this._colorGradients) return this;
        let Wr = 0;
        for (const or of this._colorGradients) {
          if (or.gradient === rr) {
            this._colorGradients.splice(Wr, 1);
            break
          }
          Wr++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Tr, this._colorProcessing.process = ir), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const rr of this._drawWrappers)
            if (rr)
              for (const Wr of rr) Wr?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(rr, Wr, or, mr, xr) {
        return xr[4 * (((rr = .5 * Math.abs(rr) + .5) * or % or | 0) + ((Wr = .5 * Math.abs(Wr) + .5) * mr % mr | 0) * or)] / 255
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
          Wr = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Wr), this._vertexBuffer = new Zr.d(rr, this._vertexData, !0, Wr);
        let or = 0;
        const mr = this._vertexBuffer.createVertexBuffer(Zr.p.PositionKind, or, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Zr.p.PositionKind] = mr, or += 3;
        const xr = this._vertexBuffer.createVertexBuffer(Zr.p.ColorKind, or, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Zr.p.ColorKind] = xr, or += 4;
        const Vr = this._vertexBuffer.createVertexBuffer("angle", or, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Vr, or += 1;
        const dr = this._vertexBuffer.createVertexBuffer("size", or, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = dr, or += 2, this._isAnimationSheetEnabled) {
          const rr = this._vertexBuffer.createVertexBuffer("cellIndex", or, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = rr, or += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const rr = this._vertexBuffer.createVertexBuffer("direction", or, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = rr, or += 3
        }
        if (this._useRampGradients) {
          const rr = this._vertexBuffer.createVertexBuffer("remapData", or, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = rr, or += 4
        }
        let Rr;
        if (this._useInstancing) {
          const Wr = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Zr.d(rr, Wr, !1, 2), Rr = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Rr = this._vertexBuffer.createVertexBuffer("offset", or, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Rr, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const rr = [],
          Wr = [];
        let or = 0;
        for (let mr = 0; mr < this._capacity; mr++) rr.push(or), rr.push(or + 1), rr.push(or + 2), rr.push(or), rr.push(or + 2), rr.push(or + 3), Wr.push(or, or + 1, or + 1, or + 2, or + 2, or + 3, or + 3, or, or, or + 3), or += 4;
        this._indexBuffer = this._engine.createIndexBuffer(rr), this._linesIndexBuffer = this._engine.createIndexBuffer(Wr)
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
              for (let Wr = 0; Wr < this.preWarmCycles; Wr++) this.animate(!0), rr.render()
            }))
          }));
          else
            for (let Wr = 0; Wr < this.preWarmCycles; Wr++) this.animate(!0)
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
      _appendParticleVertex(rr, Wr, or, mr) {
        let xr = rr * this._vertexBufferSize;
        const Zr = Vr.h.uC[0].f4(this._scene?.floatingOriginOffset || Vr.j.ZeroReadOnly);
        if (this._vertexData[xr++] = Wr.position.x + this.worldOffset.x - Zr.x, this._vertexData[xr++] = Wr.position.y + this.worldOffset.y - Zr.y, this._vertexData[xr++] = Wr.position.z + this.worldOffset.z - Zr.z, this._vertexData[xr++] = Wr.color.r, this._vertexData[xr++] = Wr.color.g, this._vertexData[xr++] = Wr.color.b, this._vertexData[xr++] = Wr.color.a, this._vertexData[xr++] = Wr.angle, this._vertexData[xr++] = Wr.scale.x * Wr.size, this._vertexData[xr++] = Wr.scale.y * Wr.size, this._isAnimationSheetEnabled && (this._vertexData[xr++] = Wr.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[xr++] = Wr.direction.x, this._vertexData[xr++] = Wr.direction.y, this._vertexData[xr++] = Wr.direction.z);
        else if (Wr._properties.initialDirection) {
          let rr = Wr._properties.initialDirection;
          this.isLocal && (Vr.j.TransformNormalToRef(rr, this._emitterWorldMatrix, Vr.h.uC[0]), rr = Vr.h.uC[0]), 0 === rr.x && 0 === rr.z && (rr.x = .001), this._vertexData[xr++] = rr.x, this._vertexData[xr++] = rr.y, this._vertexData[xr++] = rr.z
        } else {
          let rr = Wr.direction;
          this.isLocal && (Vr.j.TransformNormalToRef(rr, this._emitterWorldMatrix, Vr.h.uC[0]), rr = Vr.h.uC[0]), 0 === rr.x && 0 === rr.z && (rr.x = .001), this._vertexData[xr++] = rr.x, this._vertexData[xr++] = rr.y, this._vertexData[xr++] = rr.z
        }
        this._useRampGradients && Wr.remapData && (this._vertexData[xr++] = Wr.remapData.x, this._vertexData[xr++] = Wr.remapData.y, this._vertexData[xr++] = Wr.remapData.z, this._vertexData[xr++] = Wr.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === or ? or = this._epsilon : 1 === or && (or = 1 - this._epsilon), 0 === mr ? mr = this._epsilon : 1 === mr && (mr = 1 - this._epsilon)), this._vertexData[xr++] = or, this._vertexData[xr] = mr)
      }
      _prepareParticle(rr) {}
      _createNewOnes(rr) {
        let Wr;
        for (let or = 0; or < rr && this._particles.length !== this._capacity; or++) {
          Wr = this._createParticle(), this._particles.push(Wr);
          let rr = this._createQueueStart;
          for (; rr;) rr.process(Wr, this), rr = rr.nextItem;
          Wr._inheritParticleInfoToSubEmitters()
        }
      }
      _update(rr) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const rr = this.emitter;
          this._emitterWorldMatrix = rr.getWorldMatrix()
        } else {
          const rr = this.emitter;
          this._emitterWorldMatrix = Vr.b.Translation(rr.x, rr.y, rr.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(rr)
      }
      static _GetAttributeNamesOrOptions() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = [Zr.p.PositionKind, Zr.p.ColorKind, "angle", "offset", "size"];
        return rr && mr.push("cellIndex"), Wr || mr.push("direction"), or && mr.push("remapData"), mr
      }
      static _GetEffectCreationOptions() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, qr.d)(mr), rr && mr.push("particlesInfos"), Wr && mr.push("logarithmicDepthConstant"), or && (mr.push("vFogInfos"), mr.push("vFogColor")), mr
      }
      fillDefines(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, qr.l)(this, this._scene, rr), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && rr.push("#define FOG")), this._isAnimationSheetEnabled && rr.push("#define ANIMATESHEET"), this.useLogarithmicDepth && rr.push("#define LOGARITHMICDEPTH"), Wr === Qr.BLENDMODE_MULTIPLY && rr.push("#define BLENDMULTIPLYMODE"), this.isLocal && rr.push("#define LOCAL"), this._useRampGradients && rr.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (rr.push("#define BILLBOARD"), this.billboardMode) {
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
        or && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), rr.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(rr, Wr, or) {
        Wr.push(...hW._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), rr.push(...hW._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), or.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, ur.e)(rr, this._imageProcessingConfigurationDefines), (0, ur.c)(or, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(rr) {
        var Wr;
        const or = this._getCustomDrawWrapper(rr);
        if (or?.effect) return or;
        const mr = [];
        this.fillDefines(mr, rr);
        const Vr = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Zr = kW.c._PrepareStringDefines(Vr, mr),
          dr = Zr ? kW.c.GetConfiguration(Vr) : void 0;
        let Rr = this._drawWrappers[Vr];
        Rr || (Rr = this._drawWrappers[Vr] = [], 0 === Vr || this._renderPassObserver || (this._renderPassObserver = ((Wr = this._engine)._onReleaseRenderPassObservable ?? (Wr._onReleaseRenderPassObservable = new xr.e)).add((rr => {
          const Wr = this._drawWrappers[rr];
          if (Wr) {
            for (const rr of Wr) rr?.dispose();
            delete this._drawWrappers[rr]
          }
        }))));
        let gr = Rr[rr];
        gr || (gr = new Jr.d(this._engine), gr.drawContext && (gr.drawContext.useInstancing = this._useInstancing), Rr[rr] = gr);
        const Xr = mr.join("\n");
        if (gr.defines !== Xr) {
          const rr = [],
            Wr = [],
            or = [];
          this.fillUniformsAttributesAndSamplerNames(Wr, rr, or), Zr && (Wr.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== dr?.defines.PREPASS_LOCAL_POSITION_INDEX && Wr.push("inverseEmitterWM", "geometryWorldOffset")), gr.setEffect(this._engine.createEffect("particles", {
            attributes: rr,
            uniformsNames: Wr,
            samplers: or,
            defines: Xr,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Zr,
            indexParameters: Zr ? {
              buffersCount: dr?._mrtCount ?? 0
            } : void 0
          }, this._engine), Xr)
        }
        return gr
      }
      _bindGeometryRendering(rr) {
        const Wr = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          or = kW.c.GetConfiguration(Wr);
        if (!or?._defines) return;
        rr.setFloat("objectId", 0), rr.setInt("meshBlendTag", 0);
        const mr = this._scene?.activeCamera;
        if (rr.setFloat2("cameraInfo", mr?.minZ ?? 0, mr?.maxZ ?? 1), this.isLocal && void 0 !== or.defines.PREPASS_LOCAL_POSITION_INDEX) {
          rr.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Wr = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Vr.j.ZeroReadOnly, Vr.h.uC[0]);
          rr.setVector3("geometryWorldOffset", Wr)
        }
      }
      animate() {
        let rr, Wr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Wr && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Wr ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) rr = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Wr = this._calculateEmitRate();
            rr = Wr * this._scaledUpdateSpeed | 0, this._newPartsExcess += Wr * this._scaledUpdateSpeed - rr
          }
          if (this._newPartsExcess > 1 && (rr += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? rr = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(rr), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Wr) {
            let rr = 0;
            for (let Wr = 0; Wr < this._particles.length; Wr++) {
              const or = this._particles[Wr];
              this._appendParticleVertices(rr, or), rr += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const rr = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Wr = this._particles.length;
                Wr < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Wr * rr, this._fixedCapacityHighWaterMark * rr), this._fixedCapacityHighWaterMark = Wr, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Wr = this._actualFrame / this.targetStopDuration;
          mr.j.GetCurrentGradient(Wr, this._emitRateGradients, ((Wr, or, mr) => {
            Wr !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = or.getFactor(), this._currentEmitRateGradient = Wr), rr = (0, Er.k)(this._currentEmitRate1, this._currentEmitRate2, mr)
          }))
        }
        return rr
      }
      _appendParticleVertices(rr, Wr) {
        this._appendParticleVertex(rr++, Wr, 0, 0), this._useInstancing || (this._appendParticleVertex(rr++, Wr, 1, 0), this._appendParticleVertex(rr++, Wr, 1, 1), this._appendParticleVertex(rr, Wr, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !hW.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([or.e(358).then((() => or(66426))), or.e(353).then((() => or(66428)))])) : await Promise.all([or.e(348).then((() => or(66434))), Promise.all([or.e(343), or.e(680)]).then((() => or(66439)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Qr.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Qr.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Qr.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(rr) {
        const Wr = this._getWrapper(rr),
          or = Wr.effect,
          mr = this._engine;
        mr.enableEffect(Wr);
        const xr = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        or.setTexture("diffuseSampler", this.particleTexture), or.setMatrix("view", xr);
        const Zr = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (or.setMatrix("projection", Zr), this._isAnimationSheetEnabled && this.particleTexture) {
          const rr = this.particleTexture.getBaseSize();
          or.setFloat3("particlesInfos", this.spriteCellWidth / rr.width, this.spriteCellHeight / rr.height, this.spriteCellWidth / rr.width)
        }
        if (or.setVector2("translationPivot", this.translationPivot), or.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const rr = this._scene.activeCamera;
          or.setVector3("eyePosition", rr.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), or.setTexture("rampSampler", this._rampGradientsTexture));
        const dr = or.defines;
        this._scene && ((0, qr.f)(or, this, this._scene), this.applyFog && (0, Hr.g)(this._scene, void 0, or)), dr.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (xr.invertToRef(Vr.h.Matrix[0]), or.setMatrix("invView", Vr.h.Matrix[0])), or._multiTarget && this._bindGeometryRendering(or), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? mr.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, or) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, or)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? mr.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, or) : mr.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, or), this.useLogarithmicDepth && this._scene && (0, Hr.n)(dr, or, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(or), this._setEngineBasedOnBlendMode(rr), or._multiTarget && kW.c._BindZeroAlphaDiscard(mr, or);
        let Rr = !1;
        try {
          kW.c._BindAttachmentsForEffect(mr, or) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(or), this._useInstancing ? this._scene?.forceWireframe ? mr.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : mr.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? mr.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : mr.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Rr = !0)
        } finally {
          kW.c._RestoreAttachments(mr)
        }
        return Rr ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const rr = this._engine;
        let Wr;
        return rr.setState && (rr.setState(!1), this.forceDepthWrite && rr.setDepthWrite(!0)), Wr = this.blendMode === Qr.BLENDMODE_MULTIPLYADD ? this._render(Qr.BLENDMODE_MULTIPLY) + this._render(Qr.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Wr
      }
      _onDispose() {}
      dispose() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), rr && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), rr && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Wr, or), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const rr = this._scene.Gw.indexOf(this);
          rr > -1 && this._scene.Gw.splice(rr, 1), this._scene._activeParticleSystems.dispose()
        }
        this.k_.notifyObservers(this), this.k_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    hW.ForceGLSL = !1;
    var cW, bW = or(41402);
    ! function(rr) {
      rr[rr.ATTACHED = 0] = "ATTACHED", rr[rr.END = 1] = "END"
    }(cW || (cW = {}));
    class GW {
      constructor(rr) {
        if (this.particleSystem = rr, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !rr.emitter || !rr.emitter.dispose) {
          const Wr = (0, bW.d)("BABYLON.AbstractMesh");
          rr.emitter = new Wr("SubemitterSystemEmitter", rr.U_()), rr._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let rr = this.particleSystem.emitter;
        if (rr) {
          if (rr instanceof Vr.j) rr = rr.clone();
          else if (-1 !== rr.getClassName().indexOf("Mesh")) {
            rr = new((0, bW.d)("BABYLON.Mesh"))("", rr.U_()), rr.isVisible = !1
          }
        } else rr = new Vr.j;
        const Wr = new GW(this.particleSystem.clone(this.particleSystem.name, rr));
        return Wr.particleSystem.name += "Clone", Wr.type = this.type, Wr.inheritDirection = this.inheritDirection, Wr.inheritedVelocityAmount = this.inheritedVelocityAmount, Wr.particleSystem._disposeEmitterOnDispose = !0, Wr.particleSystem.disposeOnStop = !0, Wr
      }
      serialize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = {};
        return Wr.type = this.type, Wr.inheritDirection = this.inheritDirection, Wr.inheritedVelocityAmount = this.inheritedVelocityAmount, Wr.particleSystem = this.particleSystem.serialize(rr), Wr
      }
      static _ParseParticleSystem(rr, Wr, or) {
        throw (0, tr.j)("ParseParticle")
      }
      static Parse(rr, Wr, or) {
        const mr = rr.particleSystem,
          xr = new GW(GW._ParseParticleSystem(mr, Wr, or, !0));
        return xr.type = rr.type, xr.inheritDirection = rr.inheritDirection, xr.inheritedVelocityAmount = rr.inheritedVelocityAmount, xr.particleSystem._isSubEmitter = !0, xr
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var tW = or(41277),
      eW = or(41440);
    const IW = () => {};
    class vW {
      constructor() {
        this.particlePositionGenerator = IW, this.particleDestinationGenerator = IW, this.particleDirectionGenerator = IW
      }
      startDirectionFunction(rr, Wr, or, mr) {
        const xr = Vr.h.uC[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== IW) this.particleDirectionGenerator(-1, or, xr);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== IW) {
          this.particleDestinationGenerator(-1, or, xr);
          const rr = Vr.h.uC[1];
          xr.subtractToRef(or.position, rr), rr.scaleToRef(1 / or.lifeTime, xr)
        } else xr.set(0, 0, 0);
        mr ? Wr.f4(xr) : Vr.j.TransformNormalToRef(xr, rr, Wr)
      }
      startPositionFunction(rr, Wr, or, mr) {
        const xr = Vr.h.uC[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== IW ? this.particlePositionGenerator(-1, or, xr) : xr.set(0, 0, 0), mr ? Wr.f4(xr) : Vr.j.TransformCoordinatesToRef(xr, rr, Wr)
      }
      clone() {
        const rr = new vW;
        return Sr.b.DeepCopy(this, rr), rr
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
    const MW = Vr.j.Zero(),
      JW = Vr.j.Zero(),
      qW = Vr.j.Zero();
    class HW {
      constructor() {
        this.strength = 0, this.position = Vr.j.Zero()
      }
      _processParticle(rr, Wr) {
        this.position.subtractToRef(rr.position, MW);
        const or = MW.lengthSquared() + 1;
        MW.normalize().scaleToRef(this.strength / or, JW), JW.scaleToRef(Wr._tempScaledUpdateSpeed, qW), rr.direction.addInPlace(qW)
      }
      serialize() {
        return {
          position: this.position.uor(),
          strength: this.strength
        }
      }
    }
    const uW = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class TW extends hW {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = rr => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Wr = Math.floor(Math.random() * this._subEmitters.length);
          for (const or of this._subEmitters[Wr])
            if (1 === or.type) {
              const Wr = or.clone();
              rr._inheritParticleInfoToSubEmitter(Wr), Wr.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Wr.particleSystem), Wr.particleSystem.start()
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
        this._flowMap !== rr && (this._flowMap = rr, this._flowMapUpdate && (OW(this._flowMapUpdate), this._flowMapUpdate = null), rr && (this._flowMapUpdate = {
          process: rr => {
            const Wr = this.U_()?.getTransformMatrix();
            this._flowMap._processParticle(rr, this.flowMapStrength * this._tempScaledUpdateSpeed, Wr)
          },
          previousItem: null,
          nextItem: null
        }, wW(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(rr) {
        super.addAttractor(rr), 1 === this._attractors.length && (this._attractorUpdate = {
          process: rr => {
            for (const Wr of this._attractors) Wr._processParticle(rr, this)
          },
          previousItem: null,
          nextItem: null
        }, wW(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(rr) {
        super.removeAttractor(rr), 0 === this._attractors.length && this._attractorUpdate && OW(this._attractorUpdate)
      }
      start() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(rr)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const rr of this.subEmitters) rr instanceof TW ? this._subEmitters.push([new GW(rr)]) : rr instanceof GW ? this._subEmitters.push([rr]) : rr instanceof Array && this._subEmitters.push(rr)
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
          const Wr = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          rr._properties.attachedSubEmitters = [];
          for (const or of Wr)
            if (0 === or.type) {
              const Wr = or.clone();
              rr._properties.attachedSubEmitters.push(Wr), Wr.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), rr && this.particles)
          for (const or of this.particles)
            if (or._properties.attachedSubEmitters)
              for (let rr = or._properties.attachedSubEmitters.length - 1; rr >= 0; rr -= 1) or._properties.attachedSubEmitters[rr].dispose();
        if (Wr && this.activeSubSystems)
          for (let or = this.activeSubSystems.length - 1; or >= 0; or -= 1) this.activeSubSystems[or].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let rr = 0; rr < this._subEmitters.length; rr++)
            for (const Wr of this._subEmitters[rr]) Wr.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(rr, Wr, or, mr) {
        let xr;
        xr = or instanceof tW.b ? null : or;
        const Zr = (0, bW.d)("BABYLON.Texture");
        if (Zr && xr)
          if (rr.texture) Wr.particleTexture = Zr.Parse(rr.texture, xr, mr);
          else if (rr.textureName) {
          const or = rr.textureSettings;
          if (Wr.particleTexture = new Zr(mr + rr.textureName, xr, !1, void 0 === rr.invertY || rr.invertY, or ? or.samplingMode : void 0), Wr.particleTexture.name = rr.textureName, or) {
            const rr = Wr.particleTexture;
            for (const Wr of uW) void 0 !== or[Wr] && (rr[Wr] = or[Wr])
          }
        }
        if (rr.emitterId || 0 === rr.emitterId || void 0 !== rr.emitter ? (rr.emitterId || 0 === rr.emitterId) && xr ? (Wr.emitter = xr.getLastMeshById(rr.emitterId), Wr.emitter || (Wr.emitter = Vr.j.Zero())) : Wr.emitter = Vr.j.FromArray(rr.emitter) : Wr.emitter = Vr.j.Zero(), Wr.isLocal = !!rr.isLocal, void 0 !== rr.renderingGroupId && (Wr.renderingGroupId = rr.renderingGroupId), void 0 !== rr.isBillboardBased && (Wr.isBillboardBased = rr.isBillboardBased), void 0 !== rr.billboardMode && (Wr.billboardMode = rr.billboardMode), void 0 !== rr.useLogarithmicDepth && (Wr.useLogarithmicDepth = rr.useLogarithmicDepth), rr.animations) {
          for (let or = 0; or < rr.animations.length; or++) {
            const mr = rr.animations[or],
              xr = (0, bW.d)("BABYLON.Animation");
            xr && Wr.animations.push(xr.Parse(mr))
          }
          Wr.beginAnimationOnStart = rr.beginAnimationOnStart, Wr.beginAnimationFrom = rr.beginAnimationFrom, Wr.beginAnimationTo = rr.beginAnimationTo, Wr.beginAnimationLoop = rr.beginAnimationLoop
        }
        if (rr.autoAnimate && xr && xr.beginAnimation(Wr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), Wr.startDelay = 0 | rr.startDelay, Wr.minAngularSpeed = rr.minAngularSpeed, Wr.maxAngularSpeed = rr.maxAngularSpeed, Wr.minSize = rr.minSize, Wr.maxSize = rr.maxSize, rr.minScaleX && (Wr.minScaleX = rr.minScaleX, Wr.maxScaleX = rr.maxScaleX, Wr.minScaleY = rr.minScaleY, Wr.maxScaleY = rr.maxScaleY), void 0 !== rr.preWarmCycles && (Wr.preWarmCycles = rr.preWarmCycles, Wr.preWarmStepOffset = rr.preWarmStepOffset), void 0 !== rr.minInitialRotation && (Wr.minInitialRotation = rr.minInitialRotation, Wr.maxInitialRotation = rr.maxInitialRotation), Wr.minLifeTime = rr.minLifeTime, Wr.maxLifeTime = rr.maxLifeTime, Wr.minEmitPower = rr.minEmitPower, Wr.maxEmitPower = rr.maxEmitPower, Wr.emitRate = rr.emitRate, Wr.gravity = Vr.j.FromArray(rr.gravity), rr.noiseStrength && (Wr.noiseStrength = Vr.j.FromArray(rr.noiseStrength)), Wr.color1 = Xr.e.FromArray(rr.color1), Wr.color2 = Xr.e.FromArray(rr.color2), Wr.colorDead = Xr.e.FromArray(rr.colorDead), Wr.updateSpeed = rr.updateSpeed, Wr.targetStopDuration = rr.targetStopDuration, Wr.blendMode = rr.blendMode, rr.colorGradients)
          for (const Vr of rr.colorGradients) Wr.addColorGradient(Vr.gradient, Xr.e.FromArray(Vr.color1), Vr.color2 ? Xr.e.FromArray(Vr.color2) : void 0);
        if (rr.rampGradients) {
          for (const or of rr.rampGradients) Wr.addRampGradient(or.gradient, Xr.d.FromArray(or.color));
          Wr.useRampGradients = rr.useRampGradients
        }
        if (rr.colorRemapGradients)
          for (const Vr of rr.colorRemapGradients) Wr.addColorRemapGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.alphaRemapGradients)
          for (const Vr of rr.alphaRemapGradients) Wr.addAlphaRemapGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.sizeGradients)
          for (const Vr of rr.sizeGradients) Wr.addSizeGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.angularSpeedGradients)
          for (const Vr of rr.angularSpeedGradients) Wr.addAngularSpeedGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.velocityGradients)
          for (const Vr of rr.velocityGradients) Wr.addVelocityGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.dragGradients)
          for (const Vr of rr.dragGradients) Wr.addDragGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.emitRateGradients)
          for (const Vr of rr.emitRateGradients) Wr.addEmitRateGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.startSizeGradients)
          for (const Vr of rr.startSizeGradients) Wr.addStartSizeGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.lifeTimeGradients)
          for (const Vr of rr.lifeTimeGradients) Wr.addLifeTimeGradient(Vr.gradient, void 0 !== Vr.factor1 ? Vr.factor1 : Vr.factor, Vr.factor2);
        if (rr.limitVelocityGradients) {
          for (const or of rr.limitVelocityGradients) Wr.addLimitVelocityGradient(or.gradient, void 0 !== or.factor1 ? or.factor1 : or.factor, or.factor2);
          Wr.limitVelocityDamping = rr.limitVelocityDamping
        }
        if (rr.noiseTexture && xr) {
          const or = (0, bW.d)("BABYLON.ProceduralTexture");
          Wr.noiseTexture = or.Parse(rr.noiseTexture, xr, mr)
        }
        let dr;
        if (rr.particleEmitterType) {
          switch (rr.particleEmitterType.type) {
            case "SphereParticleEmitter":
              dr = new Ur;
              break;
            case "SphereDirectedParticleEmitter":
              dr = new zr;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              dr = new Kr;
              break;
            case "ConeDirectedParticleEmitter":
              dr = new Lr;
              break;
            case "CylinderParticleEmitter":
              dr = new Dr;
              break;
            case "CylinderDirectedParticleEmitter":
              dr = new pr;
              break;
            case "HemisphericParticleEmitter":
              dr = new Nr;
              break;
            case "PointParticleEmitter":
              dr = new Br;
              break;
            case "MeshParticleEmitter":
              dr = new lr;
              break;
            case "CustomParticleEmitter":
              dr = new vW;
              break;
            default:
              dr = new nr.d
          }
          dr.parse(rr.particleEmitterType, xr)
        } else dr = new nr.d, dr.parse(rr, xr);
        Wr.particleEmitterType = dr, Wr.startSpriteCellID = rr.startSpriteCellID, Wr.endSpriteCellID = rr.endSpriteCellID, Wr.spriteCellLoop = rr.spriteCellLoop ?? !0, Wr.spriteCellWidth = rr.spriteCellWidth, Wr.spriteCellHeight = rr.spriteCellHeight, Wr.spriteCellChangeSpeed = rr.spriteCellChangeSpeed, Wr.spriteRandomStartCell = rr.spriteRandomStartCell, Wr.disposeOnStop = rr.disposeOnStop ?? !1, Wr.manualEmitCount = rr.manualEmitCount ?? -1
      }
      static Parse(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          xr = arguments.length > 4 ? arguments[4] : void 0;
        const Zr = rr.name;
        let dr, Rr, gr = null,
          nr = null;
        if (Wr instanceof tW.b ? dr = Wr : (Rr = Wr, dr = Rr.pD()), rr.customShader && (0, tr.c)(dr.createEffectForParticles)) {
          nr = rr.customShader;
          const Wr = nr.shaderOptions.defines.length > 0 ? nr.shaderOptions.defines.join("\n") : "";
          gr = dr.createEffectForParticles(nr.shaderPath.fragmentElement, nr.shaderOptions.uniforms, nr.shaderOptions.samplers, Wr)
        }
        const Sr = new TW(Zr, xr || rr.capacity, Wr, gr, rr.isAnimationSheetEnabled);
        if (Sr.customShader = nr, Sr._rootUrl = or, rr.id && (Sr.id = rr.id), rr.subEmitters) {
          Sr.subEmitters = [];
          for (const mr of rr.subEmitters) {
            const rr = [];
            for (const xr of mr) rr.push(GW.Parse(xr, Wr, or));
            Sr.subEmitters.push(rr)
          }
        }
        if (rr.attractors)
          for (const Xr of rr.attractors) {
            const rr = new HW;
            rr.position = Vr.j.FromArray(Xr.position), rr.strength = Xr.strength, Sr.addAttractor(rr)
          }
        return TW._Parse(rr, Sr, Wr, or), rr.textureMask && (Sr.textureMask = Xr.e.FromArray(rr.textureMask)), rr.worldOffset && (Sr.worldOffset = Vr.j.FromArray(rr.worldOffset)), rr.preventAutoStart && (Sr.preventAutoStart = rr.preventAutoStart), rr.metadata && (Sr.metadata = rr.metadata), mr || Sr.preventAutoStart || Sr.start(), Sr
      }
      serialize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = {};
        if (TW._Serialize(Wr, this, rr), Wr.textureMask = this.textureMask.uor(), Wr.customShader = this.customShader, Wr.preventAutoStart = this.preventAutoStart, Wr.worldOffset = this.worldOffset.uor(), this.metadata && (Wr.metadata = this.metadata), this.subEmitters) {
          Wr.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const or of this._subEmitters) {
            const mr = [];
            for (const Wr of or) Wr.particleSystem.doNotSerialize || mr.push(Wr.serialize(rr));
            Wr.subEmitters.push(mr)
          }
        }
        if (this._attractors && this._attractors.length) {
          Wr.attractors = [];
          for (const rr of this._attractors) Wr.attractors.push(rr.serialize())
        }
        return Wr
      }
      static _Serialize(rr, Wr, or) {
        if (rr.name = Wr.name, rr.id = Wr.id, rr.capacity = Wr.getCapacity(), rr.disposeOnStop = Wr.disposeOnStop, rr.manualEmitCount = Wr.manualEmitCount, Wr.emitter.position) {
          const or = Wr.emitter;
          rr.emitterId = or.id
        } else {
          const or = Wr.emitter;
          rr.emitter = or.uor()
        }
        if (Wr.particleEmitterType && (rr.particleEmitterType = Wr.particleEmitterType.serialize()), Wr.particleTexture)
          if (or) rr.texture = Wr.particleTexture.serialize();
          else {
            const or = Wr.particleTexture;
            rr.textureName = Wr.particleTexture.name, rr.invertY = !!or._invertY;
            const mr = {};
            for (const rr of uW) mr[rr] = or[rr];
            mr.samplingMode = or.samplingMode, rr.textureSettings = mr
          } rr.isLocal = Wr.isLocal, eW.c.AppendSerializedAnimations(Wr, rr), rr.beginAnimationOnStart = Wr.beginAnimationOnStart, rr.beginAnimationFrom = Wr.beginAnimationFrom, rr.beginAnimationTo = Wr.beginAnimationTo, rr.beginAnimationLoop = Wr.beginAnimationLoop, rr.startDelay = Wr.startDelay, rr.renderingGroupId = Wr.renderingGroupId, rr.isBillboardBased = Wr.isBillboardBased, rr.billboardMode = Wr.billboardMode, rr.minAngularSpeed = Wr.minAngularSpeed, rr.maxAngularSpeed = Wr.maxAngularSpeed, rr.minSize = Wr.minSize, rr.maxSize = Wr.maxSize, rr.minScaleX = Wr.minScaleX, rr.maxScaleX = Wr.maxScaleX, rr.minScaleY = Wr.minScaleY, rr.maxScaleY = Wr.maxScaleY, rr.minEmitPower = Wr.minEmitPower, rr.maxEmitPower = Wr.maxEmitPower, rr.minLifeTime = Wr.minLifeTime, rr.maxLifeTime = Wr.maxLifeTime, rr.emitRate = Wr.emitRate, rr.gravity = Wr.gravity.uor(), rr.noiseStrength = Wr.noiseStrength.uor(), rr.color1 = Wr.color1.uor(), rr.color2 = Wr.color2.uor(), rr.colorDead = Wr.colorDead.uor(), rr.updateSpeed = Wr.updateSpeed, rr.targetStopDuration = Wr.targetStopDuration, rr.blendMode = Wr.blendMode, rr.preWarmCycles = Wr.preWarmCycles, rr.preWarmStepOffset = Wr.preWarmStepOffset, rr.minInitialRotation = Wr.minInitialRotation, rr.maxInitialRotation = Wr.maxInitialRotation, rr.startSpriteCellID = Wr.startSpriteCellID, rr.spriteCellLoop = Wr.spriteCellLoop, rr.endSpriteCellID = Wr.endSpriteCellID, rr.spriteCellChangeSpeed = Wr.spriteCellChangeSpeed, rr.spriteCellWidth = Wr.spriteCellWidth, rr.spriteCellHeight = Wr.spriteCellHeight, rr.spriteRandomStartCell = Wr.spriteRandomStartCell, rr.isAnimationSheetEnabled = Wr.isAnimationSheetEnabled, rr.useLogarithmicDepth = Wr.useLogarithmicDepth;
        const mr = Wr.getColorGradients();
        if (mr) {
          rr.colorGradients = [];
          for (const Wr of mr) {
            const or = {
              gradient: Wr.gradient,
              color1: Wr.color1.uor()
            };
            Wr.color2 ? or.color2 = Wr.color2.uor() : or.color2 = Wr.color1.uor(), rr.colorGradients.push(or)
          }
        }
        const xr = Wr.getRampGradients();
        if (xr) {
          rr.rampGradients = [];
          for (const Wr of xr) {
            const or = {
              gradient: Wr.gradient,
              color: Wr.color.uor()
            };
            rr.rampGradients.push(or)
          }
          rr.useRampGradients = Wr.useRampGradients
        }
        const Vr = Wr.getColorRemapGradients();
        if (Vr) {
          rr.colorRemapGradients = [];
          for (const Wr of Vr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.colorRemapGradients.push(or)
          }
        }
        const Zr = Wr.getAlphaRemapGradients();
        if (Zr) {
          rr.alphaRemapGradients = [];
          for (const Wr of Zr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.alphaRemapGradients.push(or)
          }
        }
        const dr = Wr.getSizeGradients();
        if (dr) {
          rr.sizeGradients = [];
          for (const Wr of dr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.sizeGradients.push(or)
          }
        }
        const Rr = Wr.getAngularSpeedGradients();
        if (Rr) {
          rr.angularSpeedGradients = [];
          for (const Wr of Rr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.angularSpeedGradients.push(or)
          }
        }
        const gr = Wr.getVelocityGradients();
        if (gr) {
          rr.velocityGradients = [];
          for (const Wr of gr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.velocityGradients.push(or)
          }
        }
        const Xr = Wr.getDragGradients();
        if (Xr) {
          rr.dragGradients = [];
          for (const Wr of Xr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.dragGradients.push(or)
          }
        }
        const nr = Wr.getEmitRateGradients();
        if (nr) {
          rr.emitRateGradients = [];
          for (const Wr of nr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.emitRateGradients.push(or)
          }
        }
        const Sr = Wr.getStartSizeGradients();
        if (Sr) {
          rr.startSizeGradients = [];
          for (const Wr of Sr) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.startSizeGradients.push(or)
          }
        }
        const Er = Wr.getLifeTimeGradients();
        if (Er) {
          rr.lifeTimeGradients = [];
          for (const Wr of Er) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.lifeTimeGradients.push(or)
          }
        }
        const Br = Wr.getLimitVelocityGradients();
        if (Br) {
          rr.limitVelocityGradients = [];
          for (const Wr of Br) {
            const or = {
              gradient: Wr.gradient,
              factor1: Wr.factor1
            };
            void 0 !== Wr.factor2 ? or.factor2 = Wr.factor2 : or.factor2 = Wr.factor1, rr.limitVelocityGradients.push(or)
          }
          rr.limitVelocityDamping = Wr.limitVelocityDamping
        }
        Wr.noiseTexture && (rr.noiseTexture = Wr.noiseTexture.serialize())
      }
      clone(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = {
          ...this._customWrappers
        };
        let xr = null;
        const Vr = this._engine;
        if ((0, tr.c)(Vr.createEffectForParticles) && null != this.customShader) {
          xr = this.customShader;
          const rr = xr.shaderOptions.defines.length > 0 ? xr.shaderOptions.defines.join("\n") : "",
            Wr = Vr.createEffectForParticles(xr.shaderPath.fragmentElement, xr.shaderOptions.uniforms, xr.shaderOptions.samplers, rr);
          mr[0] ? mr[0].effect = Wr : this.setCustomEffect(Wr, 0)
        }
        const Zr = this.serialize(or),
          dr = !1 === or && this.particleTexture ? this.particleTexture.clone() : null;
        dr && (Zr.textureName = void 0);
        const Rr = TW.Parse(Zr, this._scene || this._engine, this._rootUrl);
        return Rr.name = rr, Rr.customShader = xr, Rr._customWrappers = mr, dr && (Rr.particleTexture = dr), void 0 === Wr && (Wr = this.emitter), this.noiseTexture && (Rr.noiseTexture = this.noiseTexture.clone()), Rr.emitter = Wr, this.preventAutoStart || Rr.start(), Rr
      }
    }
    TW.BILLBOARDMODE_Y = 2, TW.BILLBOARDMODE_ALL = 7, TW.BILLBOARDMODE_STRETCHED = 8, TW.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let YW = !1;
    YW || (YW = !0, GW._ParseParticleSystem = TW.Parse)
  },
  63870: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SkyMaterial: () => pr,
      _MaxColorValueForRenderTarget: () => Dr
    });
    var mr = or(41414),
      xr = or(41421),
      Vr = or(41440),
      Zr = or(41790),
      dr = or(41681),
      Rr = or(41754),
      gr = or(63841),
      Xr = or(43404),
      nr = or(41502),
      Sr = or(41402),
      Er = or(41770),
      Br = or(41759),
      Nr = or(41740),
      Ur = or(41731);
    class zr extends dr.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Dr(rr) {
      switch (rr) {
        case gr.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case gr.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let pr = (() => {
      var rr;
      let Wr, dr, gr, Sr, pr, Kr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr, Or = Rr.d,
        kr = [],
        hr = [],
        cr = [],
        br = [],
        Gr = [],
        tr = [],
        er = [],
        Ir = [],
        vr = [],
        Mr = [],
        Jr = [],
        qr = [],
        Hr = [],
        ur = [],
        Tr = [],
        Yr = [],
        sr = [],
        yr = [],
        ir = [],
        Pr = [],
        jr = [],
        rW = [],
        WW = [],
        oW = [],
        mW = [],
        xW = [],
        VW = [],
        ZW = [],
        dW = [],
        RW = [];
      return rr = class extends Or {
        constructor(rr, Wr) {
          super(rr, Wr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, mr.k)(this, kr, 1), this.turbidity = ((0, mr.k)(this, hr), (0, mr.k)(this, cr, 10)), this.rayleigh = ((0, mr.k)(this, br), (0, mr.k)(this, Gr, 2)), this.mieCoefficient = ((0, mr.k)(this, tr), (0, mr.k)(this, er, .005)), this.mieDirectionalG = ((0, mr.k)(this, Ir), (0, mr.k)(this, vr, .8)), this.QS = ((0, mr.k)(this, Mr), (0, mr.k)(this, Jr, 500)), this.inclination = ((0, mr.k)(this, qr), (0, mr.k)(this, Hr, .49)), this.azimuth = ((0, mr.k)(this, ur), (0, mr.k)(this, Tr, .25)), this.sunPosition = ((0, mr.k)(this, Yr), (0, mr.k)(this, sr, new Zr.l(0, 100, 0))), this.useSunPosition = ((0, mr.k)(this, yr), (0, mr.k)(this, ir, !1)), this.cameraOffset = ((0, mr.k)(this, Pr), (0, mr.k)(this, jr, Zr.l.Zero())), this.up = ((0, mr.k)(this, rW), (0, mr.k)(this, WW, Zr.l.Up())), this.dithering = ((0, mr.k)(this, oW), (0, mr.k)(this, mW, !1)), this.rawHdrOutput = ((0, mr.k)(this, xW), (0, mr.k)(this, VW, !1)), this.cloudiness = ((0, mr.k)(this, ZW), (0, mr.k)(this, dW, 0)), this._cameraPosition = ((0, mr.k)(this, RW), Zr.l.Zero()), this._skyOrientation = new Zr.f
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
        isReadyForSubMesh(Wr, or) {
          const mr = or._drawWrapper;
          if (this.isFrozen && mr.effect && mr._wasPreviouslyReady) return !0;
          or.materialDefines || (or.materialDefines = new zr);
          const xr = or.materialDefines,
            Vr = this.U_();
          if (this._isReadyForSubMesh(or)) return !0;
          if ((0, Ur.S)(Wr, Vr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, xr, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ur.G)(Wr, xr, !0, !1), xr.IMAGEPROCESSINGPOSTPROCESS !== Vr.imageProcessingConfiguration.applyByPostProcess && xr.markAsMiscDirty(), xr.DITHER !== this.dithering && xr.markAsMiscDirty(), xr.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && xr.markAsMiscDirty(), xr.isDirty) {
            xr.markAsProcessed(), Vr.resetCachedMaterial();
            const Wr = new Br.d;
            xr.FOG && Wr.addFallback(1, "FOG"), xr.IMAGEPROCESSINGPOSTPROCESS = Vr.imageProcessingConfiguration.applyByPostProcess, xr.DITHER = this.dithering, xr.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const mr = [Xr.f.PositionKind];
            xr.VERTEXCOLOR && mr.push(Xr.f.ColorKind);
            const Zr = "sky",
              dr = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Nr.d)(dr);
            const Rr = xr.toString();
            or.setEffect(Vr.pD().createEffect(Zr, {
              attributes: mr,
              uniformsNames: dr,
              uniformBuffersNames: [],
              samplers: [],
              defines: Rr,
              fallbacks: Wr,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: rr._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Vr.pD()), xr, this._materialContext)
          }
          return !(!or.effect || !or.effect.isReady()) && (xr._renderId = Vr.getRenderId(), mr._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(rr, Wr, or) {
          const mr = this.U_(),
            xr = or.materialDefines;
          if (!xr) return;
          const Vr = or.effect;
          if (!Vr) return;
          this._activeEffect = Vr, this.bindOnlyWorldMatrix(rr), this._activeEffect.setMatrix("viewProjection", mr.getTransformMatrix()), this._mustRebind(mr, Vr, or) && ((0, Nr.f)(Vr, this, mr), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Ur.n)(xr, Vr, mr)), mr.fogEnabled && Wr.applyFog && mr.fogMode !== nr.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", mr.getViewMatrix()), (0, Ur.g)(mr, Wr, this._activeEffect, this.rawHdrOutput);
          const dr = mr.activeCamera;
          if (dr) {
            const rr = dr.getWorldMatrix();
            this._cameraPosition.x = rr.m[12], this._cameraPosition.y = rr.m[13], this._cameraPosition.z = rr.m[14], this._activeEffect.setVector3("cameraPosition", Zr.j.uC[0].f4(this._cameraPosition).Imr(mr.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const rr = mr.pD()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Dr(rr?.texture?.type))
          }
          if (!this.useSunPosition) {
            const rr = Math.PI * (this.inclination - .5),
              Wr = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.QS * Math.cos(Wr) * Math.cos(rr), this.sunPosition.y = this.QS * Math.sin(-rr), this.sunPosition.z = this.QS * Math.sin(Wr) * Math.cos(rr), Zr.f.FromUnitVectorsToRef(Zr.l.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Wr, this._activeEffect, or)
        }
        getAnimatables() {
          return []
        }
        dispose(rr) {
          super.dispose(rr)
        }
        clone(Wr) {
          return Vr.c.Clone((() => new rr(Wr, this.U_())), this)
        }
        serialize() {
          const rr = super.serialize();
          return rr.customType = "BABYLON.SkyMaterial", rr
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Wr, or, mr) {
          return Vr.c.Parse((() => new rr(Wr.name, or)), Wr, or, mr)
        }
      }, (() => {
        const or = "function" === typeof Symbol && Symbol.metadata ? Object.create(Or[Symbol.metadata] ?? null) : void 0;
        Wr = [(0, xr.G)()], dr = [(0, xr.G)()], gr = [(0, xr.G)()], Sr = [(0, xr.G)()], pr = [(0, xr.G)()], Kr = [(0, xr.G)()], Lr = [(0, xr.G)()], lr = [(0, xr.G)()], Qr = [(0, xr.D)()], Fr = [(0, xr.G)()], ar = [(0, xr.D)()], Cr = [(0, xr.D)()], Ar = [(0, xr.G)()], fr = [(0, xr.G)()], wr = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: rr => "luminance" in rr,
            get: rr => rr.luminance,
            set: (rr, Wr) => {
              rr.luminance = Wr
            }
          },
          metadata: or
        }, kr, hr), (0, mr.g)(null, null, dr, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: rr => "turbidity" in rr,
            get: rr => rr.turbidity,
            set: (rr, Wr) => {
              rr.turbidity = Wr
            }
          },
          metadata: or
        }, cr, br), (0, mr.g)(null, null, gr, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: rr => "rayleigh" in rr,
            get: rr => rr.rayleigh,
            set: (rr, Wr) => {
              rr.rayleigh = Wr
            }
          },
          metadata: or
        }, Gr, tr), (0, mr.g)(null, null, Sr, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: rr => "mieCoefficient" in rr,
            get: rr => rr.mieCoefficient,
            set: (rr, Wr) => {
              rr.mieCoefficient = Wr
            }
          },
          metadata: or
        }, er, Ir), (0, mr.g)(null, null, pr, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: rr => "mieDirectionalG" in rr,
            get: rr => rr.mieDirectionalG,
            set: (rr, Wr) => {
              rr.mieDirectionalG = Wr
            }
          },
          metadata: or
        }, vr, Mr), (0, mr.g)(null, null, Kr, {
          kind: "field",
          name: "QS",
          static: !1,
          private: !1,
          access: {
            has: rr => "QS" in rr,
            get: rr => rr.QS,
            set: (rr, Wr) => {
              rr.QS = Wr
            }
          },
          metadata: or
        }, Jr, qr), (0, mr.g)(null, null, Lr, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: rr => "inclination" in rr,
            get: rr => rr.inclination,
            set: (rr, Wr) => {
              rr.inclination = Wr
            }
          },
          metadata: or
        }, Hr, ur), (0, mr.g)(null, null, lr, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: rr => "azimuth" in rr,
            get: rr => rr.azimuth,
            set: (rr, Wr) => {
              rr.azimuth = Wr
            }
          },
          metadata: or
        }, Tr, Yr), (0, mr.g)(null, null, Qr, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: rr => "sunPosition" in rr,
            get: rr => rr.sunPosition,
            set: (rr, Wr) => {
              rr.sunPosition = Wr
            }
          },
          metadata: or
        }, sr, yr), (0, mr.g)(null, null, Fr, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: rr => "useSunPosition" in rr,
            get: rr => rr.useSunPosition,
            set: (rr, Wr) => {
              rr.useSunPosition = Wr
            }
          },
          metadata: or
        }, ir, Pr), (0, mr.g)(null, null, ar, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: rr => "cameraOffset" in rr,
            get: rr => rr.cameraOffset,
            set: (rr, Wr) => {
              rr.cameraOffset = Wr
            }
          },
          metadata: or
        }, jr, rW), (0, mr.g)(null, null, Cr, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: rr => "up" in rr,
            get: rr => rr.up,
            set: (rr, Wr) => {
              rr.up = Wr
            }
          },
          metadata: or
        }, WW, oW), (0, mr.g)(null, null, Ar, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: rr => "dithering" in rr,
            get: rr => rr.dithering,
            set: (rr, Wr) => {
              rr.dithering = Wr
            }
          },
          metadata: or
        }, mW, xW), (0, mr.g)(null, null, fr, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: rr => "rawHdrOutput" in rr,
            get: rr => rr.rawHdrOutput,
            set: (rr, Wr) => {
              rr.rawHdrOutput = Wr
            }
          },
          metadata: or
        }, VW, ZW), (0, mr.g)(null, null, wr, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: rr => "cloudiness" in rr,
            get: rr => rr.cloudiness,
            set: (rr, Wr) => {
              rr.cloudiness = Wr
            }
          },
          metadata: or
        }, dW, RW), or && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: or
        })
      })(), rr._ShaderLoader = new Er.c((() => [or.e(349).then((() => or(66445))), or.e(344).then((() => or(66453)))]), (() => [or.e(359).then((() => or(66459))), or.e(354).then((() => or(66466)))])), rr
    })();
    (0, Sr.f)("BABYLON.SkyMaterial", pr)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);