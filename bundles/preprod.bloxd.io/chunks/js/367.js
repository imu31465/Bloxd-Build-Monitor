export const id = 367;
export const ids = [367];
export const modules = {
  64095: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx
    });
    var Kx = Hx(41657),
      rx = Hx(64100);
    class vx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Hx, this.mHx = [], this._maxBlockCapacity = Ex || 64, this._selectionContent = new Kx.c(1024), this._creationFunc = xx
      }
      update(xx, Ex, Hx) {
        rx.b._CreateBlocks(xx, Ex, Hx, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      tHx(xx) {
        for (let Ex = 0; Ex < this.blocks.length; Ex++) {
          this.blocks[Ex].addEntry(xx)
        }
      }
      CHx(xx) {
        for (let Ex = 0; Ex < this.blocks.length; Ex++) {
          this.blocks[Ex].removeEntry(xx)
        }
      }
      select(xx, Ex) {
        this._selectionContent.reset();
        for (let Hx = 0; Hx < this.blocks.length; Hx++) {
          this.blocks[Hx].select(xx, this._selectionContent, Ex)
        }
        return Ex ? this._selectionContent.concat(this.mHx) : this._selectionContent.concatWithNoDuplicate(this.mHx), this._selectionContent
      }
      intersects(xx, Ex, Hx) {
        this._selectionContent.reset();
        for (let Kx = 0; Kx < this.blocks.length; Kx++) {
          this.blocks[Kx].intersects(xx, Ex, this._selectionContent, Hx)
        }
        return Hx ? this._selectionContent.concat(this.mHx) : this._selectionContent.concatWithNoDuplicate(this.mHx), this._selectionContent
      }
      intersectsRay(xx) {
        this._selectionContent.reset();
        for (let Ex = 0; Ex < this.blocks.length; Ex++) {
          this.blocks[Ex].intersectsRay(xx, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.mHx), this._selectionContent
      }
    }
    vx.CreationFuncForMeshes = (xx, Ex) => {
      const Hx = xx.v_();
      !xx.isBlocked && Hx.boundingBox.intersectsMinMax(Ex.hHx, Ex.pHx) && Ex.entries.push(xx)
    }, vx.CreationFuncForSubMeshes = (xx, Ex) => {
      xx.v_().boundingBox.intersectsMinMax(Ex.hHx, Ex.pHx) && Ex.entries.push(xx)
    }
  },
  64100: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(41527),
      rx = Hx(41870);
    class vx {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.entries = [], this.LHx = new Array, this._capacity = Hx, this._depth = Kx, this._maxDepth = rx, this._creationFunc = vx, this._minPoint = xx, this._maxPoint = Ex, this.LHx.push(xx.clone()), this.LHx.push(Ex.clone()), this.LHx.push(xx.clone()), this.LHx[2].x = Ex.x, this.LHx.push(xx.clone()), this.LHx[3].y = Ex.y, this.LHx.push(xx.clone()), this.LHx[4].z = Ex.z, this.LHx.push(Ex.clone()), this.LHx[5].z = xx.z, this.LHx.push(Ex.clone()), this.LHx[6].x = xx.x, this.LHx.push(Ex.clone()), this.LHx[7].y = xx.y
      }
      get capacity() {
        return this._capacity
      }
      get hHx() {
        return this._minPoint
      }
      get pHx() {
        return this._maxPoint
      }
      addEntry(xx) {
        if (this.blocks)
          for (let Ex = 0; Ex < this.blocks.length; Ex++) {
            this.blocks[Ex].addEntry(xx)
          } else this._creationFunc(xx, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(xx) {
        if (this.blocks) {
          for (let Ex = 0; Ex < this.blocks.length; Ex++) {
            this.blocks[Ex].removeEntry(xx)
          }
          return
        }
        const Ex = this.entries.indexOf(xx);
        Ex > -1 && this.entries.splice(Ex, 1)
      }
      addEntries(xx) {
        for (let Ex = 0; Ex < xx.length; Ex++) {
          const Hx = xx[Ex];
          this.addEntry(Hx)
        }
      }
      select(xx, Ex, Hx) {
        if (rx.e.IsInFrustum(this.LHx, xx)) {
          if (this.blocks) {
            for (let Kx = 0; Kx < this.blocks.length; Kx++) {
              this.blocks[Kx].select(xx, Ex, Hx)
            }
            return
          }
          Hx ? Ex.concat(this.entries) : Ex.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(xx, Ex, Hx, Kx) {
        if (rx.e.IntersectsSphere(this._minPoint, this._maxPoint, xx, Ex)) {
          if (this.blocks) {
            for (let rx = 0; rx < this.blocks.length; rx++) {
              this.blocks[rx].intersects(xx, Ex, Hx, Kx)
            }
            return
          }
          Kx ? Hx.concat(this.entries) : Hx.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(xx, Ex) {
        if (xx.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Hx = 0; Hx < this.blocks.length; Hx++) {
              this.blocks[Hx].intersectsRay(xx, Ex)
            }
            return
          }
          Ex.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        vx._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(xx, Ex, Hx, rx, Bx, ox, fx, cx) {
        fx.blocks = new Array;
        const Tx = new Kx.m((Ex.x - xx.x) / 2, (Ex.y - xx.y) / 2, (Ex.z - xx.z) / 2);
        for (let Kx = 0; Kx < 2; Kx++)
          for (let Ex = 0; Ex < 2; Ex++)
            for (let px = 0; px < 2; px++) {
              const hx = xx.add(Tx.multiplyByFloats(Kx, Ex, px)),
                Px = xx.add(Tx.multiplyByFloats(Kx + 1, Ex + 1, px + 1)),
                Zx = new vx(hx, Px, rx, Bx + 1, ox, cx);
              Zx.addEntries(Hx), fx.blocks.push(Zx)
            }
      }
    }
  },
  64105: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx
    });
    var Kx = Hx(41630),
      rx = Hx(41527),
      vx = Hx(41966),
      Bx = Hx(64052),
      ox = Hx(41719),
      fx = Hx(41368),
      cx = Hx(64095);
    class Tx {
      constructor(xx) {
        this.name = ox.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Bx.A(rx.m.Zero(), new rx.m(1, 1, 1)), (xx = xx || fx.c.LastCreatedScene) && (this.xx = xx, this.xx.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.xx.getActiveSubMeshCandidates = xx => this.getActiveSubMeshCandidates(xx), this.xx.getCollidingSubMeshCandidates = (xx, Ex) => this.getCollidingSubMeshCandidates(xx, Ex), this.xx.getIntersectingSubMeshCandidates = (xx, Ex) => this.getIntersectingSubMeshCandidates(xx, Ex))
      }
      register() {
        this.xx.onMeshRemovedObservable.add((xx => {
          const Ex = this.xx.selectionOctree;
          if (void 0 !== Ex && null !== Ex) {
            const Hx = Ex.mHx.indexOf(xx); - 1 !== Hx && Ex.mHx.splice(Hx, 1)
          }
        })), this.xx.onMeshImportedObservable.add((xx => {
          const Ex = this.xx.selectionOctree;
          void 0 !== Ex && null !== Ex && Ex.tHx(xx)
        }))
      }
      getActiveMeshCandidates() {
        return this.xx.KKx?.select(this.xx.frustumPlanes) || this.xx._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(xx) {
        if (xx._submeshesOctree && xx.useOctreeForRenderingSelection) {
          return xx._submeshesOctree.select(this.xx.frustumPlanes)
        }
        return this.xx._getDefaultSubMeshCandidates(xx)
      }
      getIntersectingSubMeshCandidates(xx, Ex) {
        if (xx._submeshesOctree && xx.useOctreeForPicking) {
          Bx.A.TransformToRef(Ex, xx.getWorldMatrix(), this._tempRay);
          return xx._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.xx._getDefaultSubMeshCandidates(xx)
      }
      getCollidingSubMeshCandidates(xx, Ex) {
        if (xx._submeshesOctree && xx.useOctreeForCollisions) {
          const Hx = Ex._velocityWorldLength + Math.max(Ex._radius.x, Ex._radius.y, Ex._radius.z);
          return xx._submeshesOctree.intersects(Ex._basePointWorld, Hx)
        }
        return this.xx._getDefaultSubMeshCandidates(xx)
      }
      rebuild() {}
      dispose() {}
    }
    let px = !1;
    px || (px = !0, Kx.g.prototype.createOrUpdateSelectionOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Hx = this._getComponent(ox.d.NAME_OCTREE);
      Hx || (Hx = new Tx(this), this.lL(Hx)), this.KKx || (this.KKx = new cx.e(cx.e.CreationFuncForMeshes, xx, Ex));
      const Kx = this.getWorldExtends();
      return this.KKx.update(Kx.min, Kx.max, this.meshes), this.KKx
    }, Object.defineProperty(Kx.g.prototype, "selectionOctree", {
      get: function() {
        return this.KKx
      },
      enumerable: !0,
      configurable: !0
    }), vx.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Hx = this.r_();
      let Kx = Hx._getComponent(ox.d.NAME_OCTREE);
      Kx || (Kx = new Tx(Hx), Hx.lL(Kx)), this._submeshesOctree || (this._submeshesOctree = new cx.e(cx.e.CreationFuncForSubMeshes, xx, Ex)), this.computeWorldMatrix(!0);
      const rx = this.v_().boundingBox;
      return this._submeshesOctree.update(rx.minimumWorld, rx.maximumWorld, this.lD), this._submeshesOctree
    })
  },
  64052: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => px,
      d: () => Dx,
      h: () => jx,
      j: () => Zx,
      l: () => Px,
      n: () => nx,
      q: () => Qx,
      r: () => tx,
      u: () => bx,
      w: () => Ax
    });
    var Kx = Hx(41529),
      rx = Hx(41527),
      vx = Hx(41536),
      Bx = Hx(41858),
      ox = Hx(41686),
      fx = Hx(41368),
      cx = Hx(41749);
    const Tx = {
      internalPickerForMesh: void 0
    };
    class px {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kx.e;
        this.origin = xx, this.direction = Ex, this.length = Hx, this.epsilon = rx
      }
      clone() {
        return new px(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Kx = px._TmpVector3[0].jHx(xx.x - Hx, xx.y - Hx, xx.z - Hx),
          rx = px._TmpVector3[1].jHx(Ex.x + Hx, Ex.y + Hx, Ex.z + Hx);
        let vx, Bx, ox, fx, cx = 0,
          Tx = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Kx.x || this.origin.x > rx.x) return !1
        } else if (vx = 1 / this.direction.x, Bx = (Kx.x - this.origin.x) * vx, ox = (rx.x - this.origin.x) * vx, ox === -1 / 0 && (ox = 1 / 0), Bx > ox && (fx = Bx, Bx = ox, ox = fx), cx = Math.max(Bx, cx), Tx = Math.min(ox, Tx), cx > Tx) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Kx.y || this.origin.y > rx.y) return !1
        } else if (vx = 1 / this.direction.y, Bx = (Kx.y - this.origin.y) * vx, ox = (rx.y - this.origin.y) * vx, ox === -1 / 0 && (ox = 1 / 0), Bx > ox && (fx = Bx, Bx = ox, ox = fx), cx = Math.max(Bx, cx), Tx = Math.min(ox, Tx), cx > Tx) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Kx.z || this.origin.z > rx.z) return !1
        } else if (vx = 1 / this.direction.z, Bx = (Kx.z - this.origin.z) * vx, ox = (rx.z - this.origin.z) * vx, ox === -1 / 0 && (ox = 1 / 0), Bx > ox && (fx = Bx, Bx = ox, ox = fx), cx = Math.max(Bx, cx), Tx = Math.min(ox, Tx), cx > Tx) return !1;
        return !0
      }
      intersectsBox(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(xx.minimum, xx.maximum, Ex)
      }
      intersectsSphere(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = xx.center.x - this.origin.x,
          Kx = xx.center.y - this.origin.y,
          rx = xx.center.z - this.origin.z,
          vx = Hx * Hx + Kx * Kx + rx * rx,
          Bx = xx.radius + Ex,
          ox = Bx * Bx;
        if (vx <= ox) return !0;
        const fx = Hx * this.direction.x + Kx * this.direction.y + rx * this.direction.z;
        if (fx < 0) return !1;
        return vx - fx * fx <= ox
      }
      intersectsTriangle(xx, Ex, Hx) {
        const Kx = px._TmpVector3[0],
          vx = px._TmpVector3[1],
          ox = px._TmpVector3[2],
          fx = px._TmpVector3[3],
          cx = px._TmpVector3[4];
        Ex.subtractToRef(xx, Kx), Hx.subtractToRef(xx, vx), rx.m.CrossToRef(this.direction, vx, ox);
        const Tx = rx.m.Dot(Kx, ox);
        if (0 === Tx) return null;
        const hx = 1 / Tx;
        this.origin.subtractToRef(xx, fx);
        const Px = rx.m.Dot(fx, ox) * hx;
        if (Px < -this.epsilon || Px > 1 + this.epsilon) return null;
        rx.m.CrossToRef(fx, Kx, cx);
        const Zx = rx.m.Dot(this.direction, cx) * hx;
        if (Zx < -this.epsilon || Px + Zx > 1 + this.epsilon) return null;
        const jx = rx.m.Dot(vx, cx) * hx;
        return jx > this.length || jx < 0 ? null : new Bx.b(1 - Px - Zx, Px, jx)
      }
      intersectsPlane(xx) {
        let Ex;
        const Hx = rx.m.Dot(xx.normal, this.direction);
        if (Math.abs(Hx) < 9.99999997475243e-7) return null;
        {
          const Kx = rx.m.Dot(xx.normal, this.origin);
          return Ex = (-xx.d - Kx) / Hx, Ex < 0 ? Ex < -9.99999997475243e-7 ? null : 0 : Ex
        }
      }
      intersectsAxis(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (xx) {
          case "y": {
            const xx = (this.origin.y - Ex) / this.direction.y;
            return xx > 0 ? null : new rx.m(this.origin.x + this.direction.x * -xx, Ex, this.origin.z + this.direction.z * -xx)
          }
          case "x": {
            const xx = (this.origin.x - Ex) / this.direction.x;
            return xx > 0 ? null : new rx.m(Ex, this.origin.y + this.direction.y * -xx, this.origin.z + this.direction.z * -xx)
          }
          case "z": {
            const xx = (this.origin.z - Ex) / this.direction.z;
            return xx > 0 ? null : new rx.m(this.origin.x + this.direction.x * -xx, this.origin.y + this.direction.y * -xx, Ex)
          }
          default:
            return null
        }
      }
      aKx(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vx = arguments.length > 4 ? arguments[4] : void 0,
          Bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const ox = rx.h.Matrix[0];
        return xx.getWorldMatrix().invertToRef(ox), this._tmpRay ? px.TransformToRef(this, ox, this._tmpRay) : this._tmpRay = px.Transform(this, ox), xx.intersects(this._tmpRay, Ex, Hx, Kx, vx, Bx)
      }
      intersectsMeshes(xx, Ex, Hx) {
        Hx ? Hx.length = 0 : Hx = [];
        for (let Kx = 0; Kx < xx.length; Kx++) {
          const rx = this.aKx(xx[Kx], Ex);
          rx.hit && Hx.push(rx)
        }
        return Hx.sort(this._comparePickingInfo), Hx
      }
      _comparePickingInfo(xx, Ex) {
        return xx.distance < Ex.distance ? -1 : xx.distance > Ex.distance ? 1 : 0
      }
      intersectionSegment(xx, Ex, Hx) {
        const Kx = this.origin,
          vx = rx.h.bD[0],
          Bx = rx.h.bD[1],
          ox = rx.h.bD[2],
          fx = rx.h.bD[3];
        Ex.subtractToRef(xx, vx), this.direction.scaleToRef(px._Rayl, ox), Kx.addToRef(ox, Bx), xx.subtractToRef(Kx, fx);
        const cx = rx.m.Dot(vx, vx),
          Tx = rx.m.Dot(vx, ox),
          hx = rx.m.Dot(ox, ox),
          Px = rx.m.Dot(vx, fx),
          Zx = rx.m.Dot(ox, fx),
          jx = cx * hx - Tx * Tx;
        let Yx, Sx, dx = jx,
          Gx = jx;
        jx < px._Smallnum ? (Yx = 0, dx = 1, Sx = Zx, Gx = hx) : (Yx = Tx * Zx - hx * Px, Sx = cx * Zx - Tx * Px, Yx < 0 ? (Yx = 0, Sx = Zx, Gx = hx) : Yx > dx && (Yx = dx, Sx = Zx + Tx, Gx = hx)), Sx < 0 ? (Sx = 0, -Px < 0 ? Yx = 0 : -Px > cx ? Yx = dx : (Yx = -Px, dx = cx)) : Sx > Gx && (Sx = Gx, -Px + Tx < 0 ? Yx = 0 : -Px + Tx > cx ? Yx = dx : (Yx = -Px + Tx, dx = cx));
        const ux = Math.abs(Yx) < px._Smallnum ? 0 : Yx / dx,
          ax = Math.abs(Sx) < px._Smallnum ? 0 : Sx / Gx,
          Rx = rx.h.bD[4];
        ox.scaleToRef(ax, Rx);
        const tx = rx.h.bD[5];
        vx.scaleToRef(ux, tx), tx.addInPlace(fx);
        const Ax = rx.h.bD[6];
        tx.subtractToRef(Rx, Ax);
        return ax > 0 && ax <= this.length && Ax.lengthSquared() < Hx * Hx ? tx.length() : -1
      }
      update(xx, Ex, Hx, Kx, vx, Bx, ox) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          px._RayDistant || (px._RayDistant = px.Zero()), px._RayDistant.unprojectRayToRef(xx, Ex, Hx, Kx, rx.c.IdentityReadOnly, Bx, ox);
          const fx = rx.h.Matrix[0];
          vx.invertToRef(fx), px.TransformToRef(px._RayDistant, fx, this)
        } else this.unprojectRayToRef(xx, Ex, Hx, Kx, vx, Bx, ox);
        return this
      }
      static Zero() {
        return new px(rx.m.Zero(), rx.m.Zero())
      }
      static CreateNew(xx, Ex, Hx, Kx, rx, vx, Bx) {
        return px.Zero().update(xx, Ex, Hx, Kx, rx, vx, Bx)
      }
      static CreateNewFromTo(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx.c.IdentityReadOnly;
        const Kx = new px(new rx.m(0, 0, 0), new rx.m(0, 0, 0));
        return px.CreateFromToToRef(xx, Ex, Kx, Hx)
      }
      static CreateFromToToRef(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rx.c.IdentityReadOnly;
        Hx.origin.bC(xx);
        const vx = Ex.subtractToRef(xx, Hx.direction),
          Bx = Math.sqrt(vx.x * vx.x + vx.y * vx.y + vx.z * vx.z);
        return Hx.length = Bx, Hx.direction.normalize(), px.TransformToRef(Hx, Kx, Hx)
      }
      static Transform(xx, Ex) {
        const Hx = new px(new rx.m(0, 0, 0), new rx.m(0, 0, 0));
        return px.TransformToRef(xx, Ex, Hx), Hx
      }
      static TransformToRef(xx, Ex, Hx) {
        rx.m.TransformCoordinatesToRef(xx.origin, Ex, Hx.origin), rx.m.TransformNormalToRef(xx.direction, Ex, Hx.direction), Hx.length = xx.length, Hx.epsilon = xx.epsilon;
        const Kx = Hx.direction,
          vx = Kx.length();
        if (0 !== vx && 1 !== vx) {
          const xx = 1 / vx;
          Kx.x *= xx, Kx.y *= xx, Kx.z *= xx, Hx.length *= vx
        }
        return Hx
      }
      unprojectRayToRef(xx, Ex, Hx, Kx, vx, Bx, ox) {
        const cx = rx.h.Matrix[0];
        vx.multiplyToRef(Bx, cx), cx.multiplyToRef(ox, cx), cx.invert();
        const Tx = fx.c.LastCreatedEngine,
          px = rx.h.bD[0];
        px.x = xx / Hx * 2 - 1, px.y = -(Ex / Kx * 2 - 1), px.z = Tx?.uC ? 1 : Tx?.isNDCHalfZRange ? 0 : -1;
        const hx = rx.h.bD[1].jHx(px.x, px.y, 1 - 1e-8),
          Px = rx.h.bD[2],
          Zx = rx.h.bD[3];
        rx.m.TransformCoordinatesToRef(px, cx, Px), rx.m.TransformCoordinatesToRef(hx, cx, Zx), this.origin.bC(Px), Zx.subtractToRef(Px, this.direction), this.direction.normalize()
      }
    }

    function hx(xx, Ex, Hx, Kx, rx) {
      let vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Bx = px.Zero();
      return Px(xx, Ex, Hx, Kx, Bx, rx, vx), Bx
    }

    function Px(xx, Ex, Hx, Kx, vx, Bx) {
      let ox = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        fx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const cx = xx.bS();
      if (!Bx && !(Bx = xx.activeCamera) && !(Bx = xx.cameraToUseForPointers)) return xx;
      const Tx = Bx.viewport,
        px = cx.getRenderHeight(),
        {
          x: hx,
          y: Px,
          width: Zx,
          height: jx
        } = Tx.toGlobal(cx.getRenderWidth(), px),
        Yx = 1 / cx.getHardwareScalingLevel();
      return Ex = Ex * Yx - hx, Hx = Hx * Yx - (px - Px - jx), vx.update(Ex, Hx, Zx, jx, Kx || rx.c.IdentityReadOnly, ox ? rx.c.IdentityReadOnly : Bx.getViewMatrix(), Bx.getProjectionMatrix(), fx), xx
    }

    function Zx(xx, Ex, Hx, Kx) {
      const rx = px.Zero();
      return jx(xx, Ex, Hx, rx, Kx), rx
    }

    function jx(xx, Ex, Hx, Kx, vx) {
      if (!ox.b) return xx;
      const Bx = xx.bS();
      if (!vx && !(vx = xx.activeCamera) && !(vx = xx.cameraToUseForPointers)) throw new Error("Active camera not set");
      const fx = vx.viewport,
        cx = Bx.getRenderHeight(),
        {
          x: Tx,
          y: px,
          width: hx,
          height: Px
        } = fx.toGlobal(Bx.getRenderWidth(), cx),
        Zx = rx.c.Identity(),
        jx = 1 / Bx.getHardwareScalingLevel();
      return Ex = Ex * jx - Tx, Hx = Hx * jx - (cx - px - Px), Kx.update(Ex, Hx, hx, Px, Zx, Zx, vx.getProjectionMatrix()), xx
    }

    function Yx(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
      return Sx(xx, Hx, Kx, Ex(Kx, Hx.enableDistantPicking), rx, vx, Bx, ox)
    }

    function Sx(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
      const fx = Ex.intersects(Kx, rx, Bx, vx, Hx, ox);
      return fx && fx.hit ? !rx && null != xx && fx.distance >= xx.distance ? null : fx : null
    }

    function dx(xx, Ex) {
      return "InstancedLinesMesh" === xx || "LinesMesh" === xx ? Ex.intersectionThreshold : 0
    }

    function Gx(xx) {
      const Ex = xx.getClassName();
      if ("GreasedLineMesh" === Ex) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Hx = xx.rawBoundingInfo;
      return {
        rawBoundingInfo: Hx,
        intersectionThreshold: Hx ? dx(Ex, xx) : 0
      }
    }

    function ux(xx, Ex, Hx, Kx, rx) {
      const vx = xx(Hx, Ex.enableDistantPicking);
      return vx.intersectsSphere(Kx.BKx, rx) && vx.intersectsBox(Kx.boundingBox, rx) ? vx : null
    }

    function ax(xx, Ex, Hx, Kx, vx, Bx) {
      let fx = null;
      const cx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        px = xx.cameraToUseForPointers || xx.activeCamera,
        hx = Tx.internalPickerForMesh || Yx,
        Px = hx === Yx;
      for (let ox = 0; ox < xx.meshes.length; ox++) {
        const Tx = xx.meshes[ox];
        if (Hx) {
          if (!Hx(Tx, -1)) continue
        } else if (!Tx.isEnabled() || !Tx.isVisible || !Tx.KJ) continue;
        const Zx = cx && Tx.isWorldMatrixCameraDependent(),
          jx = Tx.computeWorldMatrix(Zx, px);
        if (Tx.hasThinInstances && Tx.WKx) {
          const xx = hx(fx, Ex, Tx, jx, !0, !0, Bx);
          if (xx) {
            if (vx) return xx;
            const {
              rawBoundingInfo: ox,
              intersectionThreshold: cx
            } = Gx(Tx), px = Tx._thinInstanceDataStorage.matrixData;
            if (px) {
              const xx = rx.h.Matrix[0],
                Zx = rx.h.Matrix[1],
                Yx = Math.min(Tx.zKx, px.length >> 4);
              for (let dx = 0; dx < Yx; dx++) {
                if (Hx && !Hx(Tx, dx)) continue;
                rx.c.FromArrayToRef(px, dx << 4, xx), xx.multiplyToRef(jx, Zx);
                const Yx = Px && ox ? ux(Ex, Tx, Zx, ox, cx) : null;
                if (Px && ox && !Yx) continue;
                const Gx = Px && Yx ? Sx(fx, Tx, Zx, Yx, Kx, vx, Bx, !0) : hx(fx, Ex, Tx, Zx, Kx, vx, Bx, !0);
                if (Gx && (fx = Gx, fx.thinInstanceIndex = dx, Kx)) return fx
              }
            }
          }
        } else {
          const xx = hx(fx, Ex, Tx, jx, Kx, vx, Bx);
          if (xx && (fx = xx, Kx)) return fx
        }
      }
      return fx || new ox.b
    }

    function Rx(xx, Ex, Hx, Kx) {
      if (!ox.b) return null;
      const vx = [],
        Bx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        fx = xx.cameraToUseForPointers || xx.activeCamera,
        cx = Tx.internalPickerForMesh || Yx,
        px = cx === Yx;
      for (let ox = 0; ox < xx.meshes.length; ox++) {
        const Tx = xx.meshes[ox];
        if (Hx) {
          if (!Hx(Tx, -1)) continue
        } else if (!Tx.isEnabled() || !Tx.isVisible || !Tx.KJ) continue;
        const hx = Bx && Tx.isWorldMatrixCameraDependent(),
          Px = Tx.computeWorldMatrix(hx, fx);
        if (Tx.hasThinInstances && Tx.WKx) {
          if (cx(null, Ex, Tx, Px, !0, !0, Kx)) {
            const {
              rawBoundingInfo: xx,
              intersectionThreshold: Bx
            } = Gx(Tx), ox = Tx._thinInstanceDataStorage.matrixData;
            if (ox) {
              const fx = rx.h.Matrix[0],
                hx = rx.h.Matrix[1],
                Zx = Math.min(Tx.zKx, ox.length >> 4);
              for (let jx = 0; jx < Zx; jx++) {
                if (Hx && !Hx(Tx, jx)) continue;
                rx.c.FromArrayToRef(ox, jx << 4, fx), fx.multiplyToRef(Px, hx);
                const Zx = px && xx ? ux(Ex, Tx, hx, xx, Bx) : null;
                if (px && xx && !Zx) continue;
                const Yx = px && Zx ? Sx(null, Tx, hx, Zx, !1, !1, Kx, !0) : cx(null, Ex, Tx, hx, !1, !1, Kx, !0);
                Yx && (Yx.thinInstanceIndex = jx, vx.push(Yx))
              }
            }
          }
        } else {
          const xx = cx(null, Ex, Tx, Px, !1, !1, Kx);
          xx && vx.push(xx)
        }
      }
      return vx
    }

    function tx(xx, Ex, Hx, Kx, vx, Bx) {
      if (!ox.b) return null;
      const fx = ax(xx, (Kx => (xx._tempPickingRay || (xx._tempPickingRay = px.Zero()), Px(xx, Ex, Hx, Kx, xx._tempPickingRay, Bx || null), xx._tempPickingRay)), Kx, vx, !0);
      return fx && (fx.ray = hx(xx, Ex, Hx, rx.c.Identity(), Bx || null)), fx
    }

    function Ax(xx, Ex, Hx, Kx, vx, Bx, ox) {
      const fx = ax(xx, ((Kx, rx) => (xx._tempPickingRay || (xx._tempPickingRay = px.Zero()), Px(xx, Ex, Hx, Kx, xx._tempPickingRay, Bx || null, !1, rx), xx._tempPickingRay)), Kx, vx, !1, ox);
      return fx && (fx.ray = hx(xx, Ex, Hx, rx.c.Identity(), Bx || null)), fx
    }

    function bx(xx, Ex, Hx, Kx, vx) {
      const Bx = ax(xx, (Hx => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = rx.c.Identity()), Hx.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = px.Zero()), px.TransformToRef(Ex, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), Hx, Kx, !1, vx);
      return Bx && (Bx.ray = Ex), Bx
    }

    function Qx(xx, Ex, Hx, Kx, rx, vx) {
      return Rx(xx, (Kx => hx(xx, Ex, Hx, Kx, rx || null)), Kx, vx)
    }

    function nx(xx, Ex, Hx, Kx) {
      return Rx(xx, (Hx => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = rx.c.Identity()), Hx.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = px.Zero()), px.TransformToRef(Ex, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), Hx, Kx)
    }

    function wx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Kx = arguments.length > 3 ? arguments[3] : void 0,
        vx = arguments.length > 4 ? arguments[4] : void 0;
      Kx || (Kx = xx.getWorldMatrix()), Ex.length = Hx, vx ? Ex.origin.bC(vx) : Ex.origin.bC(xx.position);
      const Bx = rx.h.bD[2];
      Bx.set(0, 0, xx._scene.useRightHandedSystem ? -1 : 1);
      const ox = rx.h.bD[3];
      return rx.m.TransformNormalToRef(Bx, Kx, ox), rx.m.NormalizeToRef(ox, Ex.direction), Ex
    }

    function Dx(xx, Ex) {
      Ex && (Ex.prototype.getForwardRay = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Ex = arguments.length > 1 ? arguments[1] : void 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        return wx(this, new px(rx.m.Zero(), rx.m.Zero(), xx), xx, Ex, Hx)
      }, Ex.prototype.getForwardRayToRef = function(xx) {
        return wx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), xx && (cx.e._IsPickingAvailable = !0, xx.prototype.createPickingRay = function(xx, Ex, Hx, Kx) {
        return hx(this, xx, Ex, Hx, Kx, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    px._TmpVector3 = (0, vx.d)(6, rx.m.Zero), px._RayDistant = px.Zero(), px._Smallnum = 1e-8, px._Rayl = 1e9
  },
  64048: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx.A
    });
    var Kx = Hx(41630),
      rx = Hx(41782),
      vx = Hx(64052);
    let Bx = !1;
    Bx || (Bx = !0, (0, vx.d)(Kx.g, rx.e), Kx.g.prototype.createPickingRayToRef = function(xx, Ex, Hx, Kx, rx) {
      let Bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ox = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vx.l)(this, xx, Ex, Hx, Kx, rx, Bx, ox)
    }, Kx.g.prototype.createPickingRayInCameraSpace = function(xx, Ex, Hx) {
      return (0, vx.j)(this, xx, Ex, Hx)
    }, Kx.g.prototype.createPickingRayInCameraSpaceToRef = function(xx, Ex, Hx, Kx) {
      return (0, vx.h)(this, xx, Ex, Hx, Kx)
    }, Kx.g.prototype.pickWithBoundingInfo = function(xx, Ex, Hx, Kx, rx) {
      return (0, vx.r)(this, xx, Ex, Hx, Kx, rx)
    }, Kx.g.prototype.PP = function(xx, Ex, Hx, Kx, rx, Bx) {
      let ox = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, vx.w)(this, xx, Ex, Hx, Kx, rx, Bx, ox)
    }, Kx.g.prototype.pickWithRay = function(xx, Ex, Hx, Kx) {
      return (0, vx.u)(this, xx, Ex, Hx, Kx)
    }, Kx.g.prototype.multiPick = function(xx, Ex, Hx, Kx, rx) {
      return (0, vx.q)(this, xx, Ex, Hx, Kx, rx)
    }, Kx.g.prototype.multiPickWithRay = function(xx, Ex, Hx) {
      return (0, vx.n)(this, xx, Ex, Hx)
    })
  },
  64091: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    class Kx {}
    Kx.AUTOSAMPLERSUFFIX = "Sampler", Kx.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Kx.ALPHA_DISABLE = 0, Kx.ALPHA_ADD = 1, Kx.ALPHA_COMBINE = 2, Kx.ALPHA_SUBTRACT = 3, Kx.ALPHA_MULTIPLY = 4, Kx.ALPHA_MAXIMIZED = 5, Kx.ALPHA_ONEONE = 6, Kx.ALPHA_PREMULTIPLIED = 7, Kx.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Kx.ALPHA_INTERPOLATE = 9, Kx.ALPHA_SCREENMODE = 10, Kx.ALPHA_ONEONE_ONEONE = 11, Kx.ALPHA_ALPHATOCOLOR = 12, Kx.ALPHA_REVERSEONEMINUS = 13, Kx.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Kx.ALPHA_ONEONE_ONEZERO = 15, Kx.ALPHA_EXCLUSION = 16, Kx.ALPHA_LAYER_ACCUMULATE = 17, Kx.ALPHA_MIN = 18, Kx.ALPHA_MAX = 19, Kx.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Kx.ALPHA_REPLACE_COLOR = 21, Kx.ALPHA_EQUATION_ADD = 0, Kx.ALPHA_EQUATION_SUBSTRACT = 1, Kx.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Kx.ALPHA_EQUATION_MAX = 3, Kx.ALPHA_EQUATION_MIN = 4, Kx.ALPHA_EQUATION_DARKEN = 5, Kx.DELAYLOADSTATE_NONE = 0, Kx.DELAYLOADSTATE_LOADED = 1, Kx.DELAYLOADSTATE_LOADING = 2, Kx.DELAYLOADSTATE_NOTLOADED = 4, Kx.NEVER = 512, Kx.ALWAYS = 519, Kx.LESS = 513, Kx.EQUAL = 514, Kx.LEQUAL = 515, Kx.GREATER = 516, Kx.GEQUAL = 518, Kx.NOTEQUAL = 517, Kx.KEEP = 7680, Kx.ZERO = 0, Kx.REPLACE = 7681, Kx.INCR = 7682, Kx.DECR = 7683, Kx.INVERT = 5386, Kx.INCR_WRAP = 34055, Kx.DECR_WRAP = 34056, Kx.TEXTURE_CLAMP_ADDRESSMODE = 0, Kx.TEXTURE_WRAP_ADDRESSMODE = 1, Kx.TEXTURE_MIRROR_ADDRESSMODE = 2, Kx.TEXTURE_REPETITION_NONE = 0, Kx.TEXTURE_REPETITION_NOISE_BLEND = 1, Kx.TEXTURE_REPETITION_HEX_TILING = 2, Kx.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Kx.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Kx.TEXTURE_CREATIONFLAG_STORAGE = 1, Kx.TEXTUREFORMAT_ALPHA = 0, Kx.TEXTUREFORMAT_LUMINANCE = 1, Kx.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Kx.TEXTUREFORMAT_RGB = 4, Kx.TEXTUREFORMAT_RGBA = 5, Kx.TEXTUREFORMAT_RED = 6, Kx.TEXTUREFORMAT_R = 6, Kx.TEXTUREFORMAT_R16_UNORM = 33322, Kx.TEXTUREFORMAT_RG16_UNORM = 33324, Kx.TEXTUREFORMAT_RGB16_UNORM = 32852, Kx.TEXTUREFORMAT_RGBA16_UNORM = 32859, Kx.TEXTUREFORMAT_R16_SNORM = 36760, Kx.TEXTUREFORMAT_RG16_SNORM = 36761, Kx.TEXTUREFORMAT_RGB16_SNORM = 36762, Kx.TEXTUREFORMAT_RGBA16_SNORM = 36763, Kx.TEXTUREFORMAT_RG = 7, Kx.TEXTUREFORMAT_RED_INTEGER = 8, Kx.TEXTUREFORMAT_R_INTEGER = 8, Kx.TEXTUREFORMAT_RG_INTEGER = 9, Kx.TEXTUREFORMAT_RGB_INTEGER = 10, Kx.TEXTUREFORMAT_RGBA_INTEGER = 11, Kx.TEXTUREFORMAT_BGRA = 12, Kx.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Kx.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Kx.TEXTUREFORMAT_DEPTH16 = 15, Kx.TEXTUREFORMAT_DEPTH24 = 16, Kx.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Kx.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Kx.TEXTUREFORMAT_STENCIL8 = 19, Kx.TEXTUREFORMAT_UNDEFINED = 4294967295, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Kx.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Kx.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Kx.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Kx.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Kx.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Kx.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Kx.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Kx.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Kx.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Kx.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Kx.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Kx.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Kx.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Kx.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Kx.TEXTURETYPE_UNSIGNED_BYTE = 0, Kx.TEXTURETYPE_UNSIGNED_INT = 0, Kx.TEXTURETYPE_FLOAT = 1, Kx.TEXTURETYPE_HALF_FLOAT = 2, Kx.TEXTURETYPE_BYTE = 3, Kx.TEXTURETYPE_SHORT = 4, Kx.TEXTURETYPE_UNSIGNED_SHORT = 5, Kx.TEXTURETYPE_INT = 6, Kx.TEXTURETYPE_UNSIGNED_INTEGER = 7, Kx.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Kx.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Kx.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Kx.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Kx.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Kx.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Kx.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Kx.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Kx.TEXTURETYPE_UNDEFINED = 16, Kx.TEXTURE_2D = 3553, Kx.TEXTURE_2D_ARRAY = 35866, Kx.TEXTURE_CUBE_MAP = 34067, Kx.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Kx.TEXTURE_3D = 32879, Kx.TEXTURE_NEAREST_SAMPLINGMODE = 1, Kx.TEXTURE_NEAREST_NEAREST = 1, Kx.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Kx.TEXTURE_LINEAR_LINEAR = 2, Kx.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Kx.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Kx.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Kx.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Kx.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Kx.TEXTURE_NEAREST_LINEAR = 7, Kx.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Kx.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Kx.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Kx.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Kx.TEXTURE_LINEAR_NEAREST = 12, Kx.TEXTURE_EXPLICIT_MODE = 0, Kx.TEXTURE_SPHERICAL_MODE = 1, Kx.TEXTURE_PLANAR_MODE = 2, Kx.TEXTURE_CUBIC_MODE = 3, Kx.TEXTURE_PROJECTION_MODE = 4, Kx.TEXTURE_SKYBOX_MODE = 5, Kx.TEXTURE_INVCUBIC_MODE = 6, Kx.TEXTURE_EQUIRECTANGULAR_MODE = 7, Kx.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Kx.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Kx.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Kx.TEXTURE_FILTERING_QUALITY_HIGH = 64, Kx.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Kx.TEXTURE_FILTERING_QUALITY_LOW = 8, Kx.SCALEMODE_FLOOR = 1, Kx.SCALEMODE_NEAREST = 2, Kx.SCALEMODE_CEILING = 3, Kx.MATERIAL_TextureDirtyFlag = 1, Kx.MATERIAL_LightDirtyFlag = 2, Kx.MATERIAL_FresnelDirtyFlag = 4, Kx.MATERIAL_AttributesDirtyFlag = 8, Kx.MATERIAL_MiscDirtyFlag = 16, Kx.MATERIAL_PrePassDirtyFlag = 32, Kx.MATERIAL_ImageProcessingDirtyFlag = 64, Kx.MATERIAL_AllDirtyFlag = 127, Kx.MATERIAL_TriangleFillMode = 0, Kx.MATERIAL_WireFrameFillMode = 1, Kx.MATERIAL_PointFillMode = 2, Kx.MATERIAL_PointListDrawMode = 3, Kx.MATERIAL_LineListDrawMode = 4, Kx.MATERIAL_LineLoopDrawMode = 5, Kx.MATERIAL_LineStripDrawMode = 6, Kx.MATERIAL_TriangleStripDrawMode = 7, Kx.MATERIAL_TriangleFanDrawMode = 8, Kx.MATERIAL_ClockWiseSideOrientation = 0, Kx.MATERIAL_CounterClockWiseSideOrientation = 1, Kx.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Kx.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Kx.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Kx.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Kx.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Kx.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Kx.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Kx.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Kx.ACTION_NothingTrigger = 0, Kx.ACTION_OnPickTrigger = 1, Kx.ACTION_OnLeftPickTrigger = 2, Kx.ACTION_OnRightPickTrigger = 3, Kx.ACTION_OnCenterPickTrigger = 4, Kx.ACTION_OnPickDownTrigger = 5, Kx.ACTION_OnDoublePickTrigger = 6, Kx.ACTION_OnPickUpTrigger = 7, Kx.ACTION_OnPickOutTrigger = 16, Kx.ACTION_OnLongPressTrigger = 8, Kx.ACTION_OnPointerOverTrigger = 9, Kx.ACTION_OnPointerOutTrigger = 10, Kx.ACTION_OnEveryFrameTrigger = 11, Kx.ACTION_OnIntersectionEnterTrigger = 12, Kx.ACTION_OnIntersectionExitTrigger = 13, Kx.ACTION_OnKeyDownTrigger = 14, Kx.ACTION_OnKeyUpTrigger = 15, Kx.PARTICLES_BILLBOARDMODE_Y = 2, Kx.PARTICLES_BILLBOARDMODE_ALL = 7, Kx.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Kx.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Kx.MESHES_CULLINGSTRATEGY_STANDARD = 0, Kx.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Kx.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Kx.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Kx.SCENELOADER_NO_LOGGING = 0, Kx.SCENELOADER_MINIMAL_LOGGING = 1, Kx.SCENELOADER_SUMMARY_LOGGING = 2, Kx.SCENELOADER_DETAILED_LOGGING = 3, Kx.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Kx.PREPASS_POSITION_TEXTURE_TYPE = 1, Kx.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Kx.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Kx.PREPASS_COLOR_TEXTURE_TYPE = 4, Kx.PREPASS_DEPTH_TEXTURE_TYPE = 5, Kx.PREPASS_NORMAL_TEXTURE_TYPE = 6, Kx.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Kx.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Kx.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Kx.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Kx.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Kx.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Kx.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Kx.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Kx.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Kx.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Kx.BUFFER_CREATIONFLAG_READ = 1, Kx.BUFFER_CREATIONFLAG_WRITE = 2, Kx.BUFFER_CREATIONFLAG_READWRITE = 3, Kx.BUFFER_CREATIONFLAG_UNIFORM = 4, Kx.BUFFER_CREATIONFLAG_VERTEX = 8, Kx.BUFFER_CREATIONFLAG_INDEX = 16, Kx.BUFFER_CREATIONFLAG_STORAGE = 32, Kx.BUFFER_CREATIONFLAG_INDIRECT = 64, Kx.RENDERPASS_MAIN = 0, Kx.INPUT_ALT_KEY = 18, Kx.INPUT_CTRL_KEY = 17, Kx.INPUT_META_KEY1 = 91, Kx.INPUT_META_KEY2 = 92, Kx.INPUT_META_KEY3 = 93, Kx.INPUT_SHIFT_KEY = 16, Kx.SNAPSHOTRENDERING_STANDARD = 0, Kx.SNAPSHOTRENDERING_FAST = 1, Kx.PERSPECTIVE_CAMERA = 0, Kx.ORTHOGRAPHIC_CAMERA = 1, Kx.FOVMODE_VERTICAL_FIXED = 0, Kx.FOVMODE_HORIZONTAL_FIXED = 1, Kx.RIG_MODE_NONE = 0, Kx.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Kx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Kx.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Kx.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Kx.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Kx.RIG_MODE_VR = 20, Kx.RIG_MODE_CUSTOM = 22, Kx.MAX_SUPPORTED_UV_SETS = 6, Kx.GL_ALPHA_EQUATION_ADD = 32774, Kx.GL_ALPHA_EQUATION_MIN = 32775, Kx.GL_ALPHA_EQUATION_MAX = 32776, Kx.GL_ALPHA_EQUATION_SUBTRACT = 32778, Kx.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Kx.GL_ALPHA_FUNCTION_SRC = 768, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Kx.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Kx.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Kx.GL_ALPHA_FUNCTION_DST_COLOR = 774, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Kx.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Kx.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Kx.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Kx.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Kx.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Kx.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Kx.SnippetUrl = "https://snippet.babylonjs.com", Kx.FOGMODE_NONE = 0, Kx.FOGMODE_EXP = 1, Kx.FOGMODE_EXP2 = 2, Kx.FOGMODE_LINEAR = 3, Kx.BYTE = 5120, Kx.UNSIGNED_BYTE = 5121, Kx.SHORT = 5122, Kx.UNSIGNED_SHORT = 5123, Kx.INT = 5124, Kx.UNSIGNED_INT = 5125, Kx.FLOAT = 5126, Kx.HALF_FLOAT = 5131, Kx.PositionKind = "position", Kx.NormalKind = "normal", Kx.TangentKind = "tangent", Kx.UVKind = "uv", Kx.UV2Kind = "uv2", Kx.UV3Kind = "uv3", Kx.UV4Kind = "uv4", Kx.UV5Kind = "uv5", Kx.UV6Kind = "uv6", Kx.ColorKind = "color", Kx.ColorInstanceKind = "instanceColor", Kx.MatricesIndicesKind = "matricesIndices", Kx.MatricesWeightsKind = "matricesWeights", Kx.MatricesIndicesExtraKind = "matricesIndicesExtra", Kx.MatricesWeightsExtraKind = "matricesWeightsExtra", Kx.ANIMATIONTYPE_FLOAT = 0, Kx.ANIMATIONTYPE_VECTOR3 = 1, Kx.ANIMATIONTYPE_QUATERNION = 2, Kx.ANIMATIONTYPE_MATRIX = 3, Kx.ANIMATIONTYPE_COLOR3 = 4, Kx.ANIMATIONTYPE_COLOR4 = 7, Kx.ANIMATIONTYPE_VECTOR2 = 5, Kx.ANIMATIONTYPE_SIZE = 6, Kx.ShadowMinZ = 0, Kx.ShadowMaxZ = 1e4, Kx.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Kx.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  64056: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px
    });
    var Kx = Hx(41556),
      rx = Hx(41563),
      vx = Hx(41527),
      Bx = Hx(41828),
      ox = Hx(41801);
    let fx = (() => {
      var xx;
      let Ex, Hx, fx, cx, Tx = Bx.c,
        px = [];
      return xx = class extends Tx {
        constructor() {
          super(...arguments), this._position = (0, Kx.j)(this, px), this._needProjectionMatrixCompute = !0, this._viewMatrix = vx.c.Identity(), this._projectionMatrix = vx.c.Identity()
        }
        _setPosition(xx) {
          this._position = xx
        }
        get position() {
          return this._position
        }
        set position(xx) {
          this._setPosition(xx)
        }
        _setDirection(xx) {
          this._direction = xx
        }
        get direction() {
          return this._direction
        }
        set direction(xx) {
          this._setDirection(xx)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(xx) {
          this._shadowMinZ = xx, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(xx) {
          this._shadowMaxZ = xx, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = vx.m.Zero()), vx.m.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = vx.m.Zero()), vx.m.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(xx) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(xx) {
          return this.direction = vx.m.Normalize(xx.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const xx = vx.m.Cross(this.direction, ox.d.Y),
            Ex = vx.m.Cross(xx, this.direction);
          return vx.m.RotationFromAxis(xx, Ex, this.direction)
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
          super._initCache(), this._cache.position = vx.m.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(xx) {
          return !xx && this.isSynchronized() ? (this._currentRenderId = this.r_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.bC(this.position), this._worldMatrix || (this._worldMatrix = vx.c.Identity()), vx.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(xx) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : xx?.minZ || 0
        }
        getDepthMaxZ(xx) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : xx?.maxZ || 1e4
        }
        setShadowProjectionMatrix(xx, Ex, Hx) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Ex, Hx, xx) : this._setDefaultShadowProjectionMatrix(xx, Ex, Hx), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(xx) {
          const Ex = vx.h.bD[0];
          let Hx = this.position;
          this.computeTransformedInformation() && (Hx = this.transformedPosition), vx.m.NormalizeToRef(this.getShadowDirection(xx), Ex), 1 === Math.abs(vx.m.Dot(Ex, vx.m.Up())) && (Ex.z = 1e-13);
          const Kx = vx.h.bD[1];
          return Hx.addToRef(Ex, Kx), vx.c.LookAtLHToRef(Hx, Kx, vx.m.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(xx, Ex) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, xx ?? this._viewMatrix, Ex ?? []), this._projectionMatrix
        }
      }, (() => {
        const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tx[Symbol.metadata] ?? null) : void 0;
        Ex = [(0, rx.G)()], Hx = [(0, rx.G)()], fx = [(0, rx.H)()], cx = [(0, rx.H)()], (0, Kx.g)(xx, null, Ex, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: xx => "position" in xx,
            get: xx => xx.position
          },
          metadata: vx
        }, null, px), (0, Kx.g)(xx, null, Hx, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: xx => "direction" in xx,
            get: xx => xx.direction
          },
          metadata: vx
        }, null, px), (0, Kx.g)(xx, null, fx, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "shadowMinZ" in xx,
            get: xx => xx.shadowMinZ
          },
          metadata: vx
        }, null, px), (0, Kx.g)(xx, null, cx, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: xx => "shadowMaxZ" in xx,
            get: xx => xx.shadowMaxZ
          },
          metadata: vx
        }, null, px), vx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vx
        })
      })(), xx
    })();
    var cx = Hx(41790),
      Tx = Hx(41552);
    let px = (() => {
        var xx;
        let Ex, Hx, ox, cx, Tx, px, hx, Px, Zx = fx,
          jx = [],
          Yx = [],
          Sx = [],
          dx = [],
          Gx = [],
          ux = [],
          ax = [],
          Rx = [],
          tx = [],
          Ax = [],
          bx = [],
          Qx = [],
          nx = [];
        return xx = class extends Zx {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(xx) {
            this._shadowFrustumSize = xx, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(xx) {
            this._shadowOrthoScale = xx, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(xx) {
            this._orthoLeft = xx
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(xx) {
            this._orthoRight = xx
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(xx) {
            this._orthoTop = xx
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(xx) {
            this._orthoBottom = xx
          }
          constructor(xx, Ex, Hx, rx) {
            super(xx, Hx, rx), this._shadowFrustumSize = ((0, Kx.j)(this, jx), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Kx.j)(this, Yx, !0), this.autoCalcShadowZBounds = ((0, Kx.j)(this, Sx), (0, Kx.j)(this, dx, !1)), this._orthoLeft = ((0, Kx.j)(this, Gx), (0, Kx.j)(this, ux, Number.MAX_VALUE)), this._orthoRight = ((0, Kx.j)(this, ax), (0, Kx.j)(this, Rx, Number.MIN_VALUE)), this._orthoTop = ((0, Kx.j)(this, tx), (0, Kx.j)(this, Ax, Number.MIN_VALUE)), this._orthoBottom = ((0, Kx.j)(this, bx), (0, Kx.j)(this, Qx, Number.MAX_VALUE)), (0, Kx.j)(this, nx), this.position = Ex.scale(-1), this.direction = Ex
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Bx.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(xx, Ex, Hx) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(xx) : this._setDefaultAutoExtendShadowProjectionMatrix(xx, Ex, Hx)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(xx) {
            const Ex = this.r_().activeCamera;
            vx.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Ex ? Ex.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Ex ? Ex.maxZ : 1e4, xx, this.r_().bS().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(xx, Ex, Hx) {
            const Kx = this.r_().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const xx = vx.m.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Kx = Number.MAX_VALUE,
                rx = -Number.MAX_VALUE;
              for (let Bx = 0; Bx < Hx.length; Bx++) {
                const ox = Hx[Bx];
                if (!ox) continue;
                const fx = ox.v_().boundingBox;
                for (let Hx = 0; Hx < fx.vectorsWorld.length; Hx++) vx.m.TransformCoordinatesToRef(fx.vectorsWorld[Hx], Ex, xx), xx.x < this._orthoLeft && (this._orthoLeft = xx.x), xx.y < this._orthoBottom && (this._orthoBottom = xx.y), xx.x > this._orthoRight && (this._orthoRight = xx.x), xx.y > this._orthoTop && (this._orthoTop = xx.y), this.autoCalcShadowZBounds && (xx.z < Kx && (Kx = xx.z), xx.z > rx && (rx = xx.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Kx, this._shadowMaxZ = rx)
            }
            const rx = this._orthoRight - this._orthoLeft,
              Bx = this._orthoTop - this._orthoBottom,
              ox = void 0 !== this.shadowMinZ ? this.shadowMinZ : Kx?.minZ || 0,
              fx = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Kx?.maxZ || 1e4,
              cx = this.r_().bS().uC;
            vx.c.OrthoOffCenterLHToRef(this._orthoLeft - rx * this.shadowOrthoScale, this._orthoRight + rx * this.shadowOrthoScale, this._orthoBottom - Bx * this.shadowOrthoScale, this._orthoTop + Bx * this.shadowOrthoScale, cx ? fx : ox, cx ? ox : fx, xx, this.r_().bS().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(xx, Ex) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Ex), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Ex), this)
          }
          transferToNodeMaterialEffect(xx, Ex) {
            return this.computeTransformedInformation() ? (xx.setFloat3(Ex, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (xx.setFloat3(Ex, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(xx) {
            const Ex = this._scene.bS();
            return !Ex.uC && Ex.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(xx) {
            const Ex = this._scene.bS();
            return Ex.uC && Ex.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(xx, Ex) {
            xx["DIRLIGHT" + Ex] = !0
          }
        }, (() => {
          const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Zx[Symbol.metadata] ?? null) : void 0;
          Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], ox = [(0, rx.H)()], cx = [(0, rx.H)()], Tx = [(0, rx.H)("orthoLeft")], px = [(0, rx.H)("orthoRight")], hx = [(0, rx.H)("orthoTop")], Px = [(0, rx.H)("orthoBottom")], (0, Kx.g)(xx, null, Ex, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowFrustumSize" in xx,
              get: xx => xx.shadowFrustumSize
            },
            metadata: vx
          }, null, jx), (0, Kx.g)(xx, null, Hx, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowOrthoScale" in xx,
              get: xx => xx.shadowOrthoScale
            },
            metadata: vx
          }, null, jx), (0, Kx.g)(null, null, ox, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoUpdateExtends" in xx,
              get: xx => xx.autoUpdateExtends,
              set: (xx, Ex) => {
                xx.autoUpdateExtends = Ex
              }
            },
            metadata: vx
          }, Yx, Sx), (0, Kx.g)(null, null, cx, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoCalcShadowZBounds" in xx,
              get: xx => xx.autoCalcShadowZBounds,
              set: (xx, Ex) => {
                xx.autoCalcShadowZBounds = Ex
              }
            },
            metadata: vx
          }, dx, Gx), (0, Kx.g)(null, null, Tx, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoLeft" in xx,
              get: xx => xx._orthoLeft,
              set: (xx, Ex) => {
                xx._orthoLeft = Ex
              }
            },
            metadata: vx
          }, ux, ax), (0, Kx.g)(null, null, px, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoRight" in xx,
              get: xx => xx._orthoRight,
              set: (xx, Ex) => {
                xx._orthoRight = Ex
              }
            },
            metadata: vx
          }, Rx, tx), (0, Kx.g)(null, null, hx, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoTop" in xx,
              get: xx => xx._orthoTop,
              set: (xx, Ex) => {
                xx._orthoTop = Ex
              }
            },
            metadata: vx
          }, Ax, bx), (0, Kx.g)(null, null, Px, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoBottom" in xx,
              get: xx => xx._orthoBottom,
              set: (xx, Ex) => {
                xx._orthoBottom = Ex
              }
            },
            metadata: vx
          }, Qx, nx), vx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vx
          })
        })(), xx
      })(),
      hx = !1;
    hx || (hx = !0, cx.b.AddNodeConstructor("Light_Type_1", ((xx, Ex) => () => new px(xx, vx.m.Zero(), Ex))), (0, Tx.f)("BABYLON.DirectionalLight", px))
  },
  64083: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    var Kx = Hx(43572);
    class rx extends Kx.f {
      constructor(xx, Ex, Hx, rx, vx) {
        let Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ox = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          cx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Tx = arguments.length > 9 ? arguments[9] : void 0,
          px = arguments.length > 10 ? arguments[10] : void 0,
          hx = arguments.length > 11 ? arguments[11] : void 0,
          Px = arguments.length > 12 ? arguments[12] : void 0;
        super(null, vx, !Bx, ox, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Tx), this.format = rx, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== cx || (fx = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== cx || (fx = 1), this._texture = this._engine.createRawTexture(xx, Ex, Hx, rx, Bx, ox, fx, null, cx, Tx ?? 0, px ?? !1, Px), this.wrapU = Kx.f.CLAMP_ADDRESSMODE, this.wrapV = Kx.f.CLAMP_ADDRESSMODE, this._waitingForData = !!hx && !xx)
      }
      update(xx) {
        this.updateMipLevel(xx, 0)
      }
      updateMipLevel(xx, Ex) {
        this._getEngine().updateRawTexture(this._texture, xx, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Ex), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const xx = new rx(null, this.getSize().width, this.getSize().height, this.format, this.r_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return xx._texture = this._texture, this._texture.incrementReferences(), xx
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 1, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 2, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 0, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 4, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 5, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(xx, Ex, Hx, Kx) {
        return new rx(xx, Ex, Hx, 5, Kx, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(xx, Ex, Hx, vx) {
        let Bx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Kx.f.TRILINEAR_SAMPLINGMODE;
        return new rx(xx, Ex, Hx, 6, vx, Bx, ox, fx, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(xx, Ex, Hx, vx) {
        let Bx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Kx.f.TRILINEAR_SAMPLINGMODE;
        return new rx(xx, Ex, Hx, 6, vx, Bx, ox, fx, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  64113: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx.c
    });
    var Kx = Hx(41966);
    (0, Kx.f)()
  },
  64064: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx.d
    });
    var Kx = Hx(41978);
    (0, Kx.g)()
  },
  64079: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      e: () => vx,
      h: () => Bx,
      i: () => ox
    });
    var Kx = Hx(41593);
    class rx {
      constructor(xx, Ex, Hx) {
        this.gradient = xx, this.color1 = Ex, this.color2 = Hx
      }
      getColorToRef(xx) {
        this.color2 ? Kx.h.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.bC(this.color1)
      }
    }
    class vx {
      constructor(xx, Ex) {
        this.gradient = xx, this.color = Ex
      }
    }
    class Bx {
      constructor(xx, Ex, Hx) {
        this.gradient = xx, this.factor1 = Ex, this.factor2 = Hx
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class ox {
      static GetCurrentGradient(xx, Ex, Hx) {
        if (Ex[0].gradient > xx) return void Hx(Ex[0], Ex[0], 1);
        for (let rx = 0; rx < Ex.length - 1; rx++) {
          const Kx = Ex[rx],
            vx = Ex[rx + 1];
          if (xx >= Kx.gradient && xx <= vx.gradient) {
            return void Hx(Kx, vx, (xx - Kx.gradient) / (vx.gradient - Kx.gradient))
          }
        }
        const Kx = Ex.length - 1;
        Hx(Ex[Kx], Ex[Kx], 1)
      }
    }
  },
  64085: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(41527),
      rx = Hx(41544),
      vx = Hx(41644);
    class Bx {
      constructor() {
        this.direction1 = new Kx.m(0, 1, 0), this.direction2 = new Kx.m(0, 1, 0), this.minEmitBox = new Kx.m(-.5, -.5, -.5), this.maxEmitBox = new Kx.m(.5, .5, .5)
      }
      startDirectionFunction(xx, Ex, Hx, vx) {
        const Bx = (0, rx.p)(this.direction1.x, this.direction2.x),
          ox = (0, rx.p)(this.direction1.y, this.direction2.y),
          fx = (0, rx.p)(this.direction1.z, this.direction2.z);
        if (vx) return Ex.x = Bx, Ex.y = ox, void(Ex.z = fx);
        Kx.m.TransformNormalFromFloatsToRef(Bx, ox, fx, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, vx) {
        const Bx = (0, rx.p)(this.minEmitBox.x, this.maxEmitBox.x),
          ox = (0, rx.p)(this.minEmitBox.y, this.maxEmitBox.y),
          fx = (0, rx.p)(this.minEmitBox.z, this.maxEmitBox.z);
        if (vx) return Ex.x = Bx, Ex.y = ox, void(Ex.z = fx);
        Kx.m.TransformCoordinatesFromFloatsToRef(Bx, ox, fx, xx, Ex)
      }
      clone() {
        const xx = new Bx;
        return vx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2), xx.setVector3("minEmitBox", this.minEmitBox), xx.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3), xx.addUniform("minEmitBox", 3), xx.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx.minEmitBox = this.minEmitBox.THx(), xx.maxEmitBox = this.maxEmitBox.THx(), xx
      }
      parse(xx) {
        Kx.m.FromArrayToRef(xx.direction1, 0, this.direction1), Kx.m.FromArrayToRef(xx.direction2, 0, this.direction2), Kx.m.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), Kx.m.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  64073: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => OE
    });
    var Kx = Hx(64079),
      rx = Hx(41363),
      vx = Hx(41527),
      Bx = Hx(41691),
      ox = Hx(64083),
      fx = Hx(41368),
      cx = Hx(41841),
      Tx = Hx(41593),
      px = Hx(64085),
      hx = Hx(41644),
      Px = Hx(41544);
    class Zx {
      constructor() {
        this.direction1 = new vx.m(0, 1, 0), this.direction2 = new vx.m(0, 1, 0)
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(this.direction1.x, this.direction2.x),
          Bx = (0, Px.p)(this.direction1.y, this.direction2.y),
          ox = (0, Px.p)(this.direction1.z, this.direction2.z);
        Kx ? Ex.jHx(rx, Bx, ox) : vx.m.TransformNormalFromFloatsToRef(rx, Bx, ox, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        Kx ? Ex.jHx(0, 0, 0) : vx.m.TransformCoordinatesFromFloatsToRef(0, 0, 0, xx, Ex)
      }
      clone() {
        const xx = new Zx;
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx
      }
      parse(xx) {
        vx.m.FromArrayToRef(xx.direction1, 0, this.direction1), vx.m.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = Ex, this.directionRandomizer = Hx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = Hx.position.subtract(xx.getTranslation()).normalize(),
          Bx = (0, Px.p)(0, this.directionRandomizer),
          ox = (0, Px.p)(0, this.directionRandomizer),
          fx = (0, Px.p)(0, this.directionRandomizer);
        rx.x += Bx, rx.y += ox, rx.z += fx, rx.normalize(), Kx ? Ex.bC(rx) : vx.m.TransformNormalFromFloatsToRef(rx.x, rx.y, rx.z, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        const rx = this.radius - (0, Px.p)(0, this.radius * this.radiusRange),
          Bx = (0, Px.p)(0, 1),
          ox = (0, Px.p)(0, 2 * Math.PI),
          fx = Math.acos(2 * Bx - 1),
          cx = rx * Math.cos(ox) * Math.sin(fx),
          Tx = rx * Math.cos(fx),
          px = rx * Math.sin(ox) * Math.sin(fx);
        Kx ? Ex.jHx(cx, Math.abs(Tx), px) : vx.m.TransformCoordinatesFromFloatsToRef(cx, Math.abs(Tx), px, xx, Ex)
      }
      clone() {
        const xx = new jx(this.radius, this.directionRandomizer);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Yx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = Ex, this.directionRandomizer = Hx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = Hx.position.subtract(xx.getTranslation()).normalize(),
          Bx = (0, Px.p)(0, this.directionRandomizer),
          ox = (0, Px.p)(0, this.directionRandomizer),
          fx = (0, Px.p)(0, this.directionRandomizer);
        rx.x += Bx, rx.y += ox, rx.z += fx, rx.normalize(), Kx ? Ex.bC(rx) : vx.m.TransformNormalFromFloatsToRef(rx.x, rx.y, rx.z, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        const rx = this.radius - (0, Px.p)(0, this.radius * this.radiusRange),
          Bx = (0, Px.p)(0, 1),
          ox = (0, Px.p)(0, 2 * Math.PI),
          fx = Math.acos(2 * Bx - 1),
          cx = rx * Math.cos(ox) * Math.sin(fx),
          Tx = rx * Math.cos(fx),
          px = rx * Math.sin(ox) * Math.sin(fx);
        Kx ? Ex.jHx(cx, Tx, px) : vx.m.TransformCoordinatesFromFloatsToRef(cx, Tx, px, xx, Ex)
      }
      clone() {
        const xx = new Yx(this.radius, this.directionRandomizer);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Sx extends Yx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vx.m(0, 1, 0),
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0);
        super(xx), this.direction1 = Ex, this.direction2 = Hx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(this.direction1.x, this.direction2.x),
          Bx = (0, Px.p)(this.direction1.y, this.direction2.y),
          ox = (0, Px.p)(this.direction1.z, this.direction2.z);
        Kx ? Ex.jHx(rx, Bx, ox) : vx.m.TransformNormalFromFloatsToRef(rx, Bx, ox, xx, Ex)
      }
      clone() {
        const xx = new Sx(this.radius, this.direction1, this.direction2);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx
      }
      parse(xx) {
        super.parse(xx), vx.m.FromArrayToRef(xx.direction1, 0, this.direction1), vx.m.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class dx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = xx, this.height = Ex, this.radiusRange = Hx, this.directionRandomizer = Kx, this._tempVector = vx.m.Zero()
      }
      startDirectionFunction(xx, Ex, Hx, Kx, rx) {
        Hx.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), vx.m.TransformNormalToRef(this._tempVector, rx, this._tempVector);
        const Bx = (0, Px.p)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let ox = Math.atan2(this._tempVector.x, this._tempVector.z);
        ox += (0, Px.p)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Bx, this._tempVector.x = Math.sin(ox), this._tempVector.z = Math.cos(ox), this._tempVector.normalize(), Kx ? Ex.bC(this._tempVector) : vx.m.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(-this.height / 2, this.height / 2),
          Bx = (0, Px.p)(0, 2 * Math.PI),
          ox = (0, Px.p)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          fx = Math.sqrt(ox) * this.radius,
          cx = fx * Math.cos(Bx),
          Tx = fx * Math.sin(Bx);
        Kx ? Ex.jHx(cx, rx, Tx) : vx.m.TransformCoordinatesFromFloatsToRef(cx, rx, Tx, xx, Ex)
      }
      clone() {
        const xx = new dx(this.radius, this.directionRandomizer);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.height = this.height, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.height = xx.height, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Gx extends dx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0),
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vx.m(0, 1, 0);
        super(xx, Ex, Hx), this.direction1 = Kx, this.direction2 = rx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(this.direction1.x, this.direction2.x),
          Bx = (0, Px.p)(this.direction1.y, this.direction2.y),
          ox = (0, Px.p)(this.direction1.z, this.direction2.z);
        Kx ? Ex.jHx(rx, Bx, ox) : vx.m.TransformNormalFromFloatsToRef(rx, Bx, ox, xx, Ex)
      }
      clone() {
        const xx = new Gx(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx
      }
      parse(xx) {
        super.parse(xx), vx.m.FromArrayToRef(xx.direction1, 0, this.direction1), vx.m.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class ux {
      get radius() {
        return this._radius
      }
      set radius(xx) {
        this._radius = xx, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(xx) {
        this._angle = xx, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Hx, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Ex, this.radius = xx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = Hx.position.subtract(xx.getTranslation()).normalize(),
          Bx = (0, Px.p)(0, this.directionRandomizer),
          ox = (0, Px.p)(0, this.directionRandomizer),
          fx = (0, Px.p)(0, this.directionRandomizer);
        rx.x += Bx, rx.y += ox, rx.z += fx, rx.normalize(), Kx ? Ex.bC(rx) : vx.m.TransformNormalFromFloatsToRef(rx.x, rx.y, rx.z, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(0, 2 * Math.PI);
        let Bx;
        this.emitFromSpawnPointOnly ? Bx = 1e-4 : (Bx = (0, Px.p)(0, this.heightRange), Bx = 1 - Bx * Bx);
        let ox = this._radius - (0, Px.p)(0, this._radius * this.radiusRange);
        ox *= Bx;
        const fx = ox * Math.sin(rx),
          cx = ox * Math.cos(rx),
          Tx = Bx * this._height;
        if (Kx) return Ex.x = fx, Ex.y = Tx, void(Ex.z = cx);
        vx.m.TransformCoordinatesFromFloatsToRef(fx, Tx, cx, xx, Ex)
      }
      clone() {
        const xx = new ux(this._radius, this._angle, this.directionRandomizer);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat2("radius", this._radius, this.radiusRange), xx.setFloat("coneAngle", this._angle), xx.setFloat2("height", this._height, this.heightRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 2), xx.addUniform("coneAngle", 1), xx.addUniform("height", 2), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let xx = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (xx += "\n#define CONEEMITTERSPAWNPOINT"), xx
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this._radius, xx.angle = this._angle, xx.directionRandomizer = this.directionRandomizer, xx.radiusRange = this.radiusRange, xx.heightRange = this.heightRange, xx.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.angle = xx.angle, this.directionRandomizer = xx.directionRandomizer, this.radiusRange = void 0 !== xx.radiusRange ? xx.radiusRange : 1, this.heightRange = void 0 !== xx.heightRange ? xx.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== xx.emitFromSpawnPointOnly && xx.emitFromSpawnPointOnly
      }
    }
    class ax extends ux {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0),
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0);
        super(xx, Ex), this.direction1 = Hx, this.direction2 = Kx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = (0, Px.p)(this.direction1.x, this.direction2.x),
          Bx = (0, Px.p)(this.direction1.y, this.direction2.y),
          ox = (0, Px.p)(this.direction1.z, this.direction2.z);
        Kx ? Ex.jHx(rx, Bx, ox) : vx.m.TransformNormalFromFloatsToRef(rx, Bx, ox, xx, Ex)
      }
      clone() {
        const xx = new ax(this.radius, this.angle, this.direction1, this.direction2);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        super.applyToShader(xx), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        super.buildUniformLayout(xx), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx
      }
      parse(xx) {
        super.parse(xx), vx.m.FromArrayToRef(xx.direction1, 0, this.direction1), vx.m.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class Rx {
      get mesh() {
        return this._mesh
      }
      set mesh(xx) {
        this._mesh !== xx && (this._mesh = xx, xx ? (this._indices = xx.gKx(), this._positions = xx.getVerticesData(Bx.m.PositionKind), this._normals = xx.getVerticesData(Bx.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = vx.m.Zero(), this._mesh = null, this.direction1 = new vx.m(0, 1, 0), this.direction2 = new vx.m(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = xx
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        if (this.useMeshNormalsForDirection && this._normals) return void vx.m.TransformNormalToRef(this._storedNormal, xx, Ex);
        const rx = (0, Px.p)(this.direction1.x, this.direction2.x),
          Bx = (0, Px.p)(this.direction1.y, this.direction2.y),
          ox = (0, Px.p)(this.direction1.z, this.direction2.z);
        Kx ? Ex.jHx(rx, Bx, ox) : vx.m.TransformNormalFromFloatsToRef(rx, Bx, ox, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        if (!this._indices || !this._positions) return;
        const rx = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Bx = Math.random(),
          ox = Math.random() * (1 - Bx),
          fx = 1 - Bx - ox,
          cx = this._indices[rx],
          Tx = this._indices[rx + 1],
          px = this._indices[rx + 2],
          hx = vx.h.bD[0],
          Px = vx.h.bD[1],
          Zx = vx.h.bD[2],
          jx = vx.h.bD[3];
        vx.m.FromArrayToRef(this._positions, 3 * cx, hx), vx.m.FromArrayToRef(this._positions, 3 * Tx, Px), vx.m.FromArrayToRef(this._positions, 3 * px, Zx), jx.x = Bx * hx.x + ox * Px.x + fx * Zx.x, jx.y = Bx * hx.y + ox * Px.y + fx * Zx.y, jx.z = Bx * hx.z + ox * Px.z + fx * Zx.z, Kx ? Ex.jHx(jx.x, jx.y, jx.z) : vx.m.TransformCoordinatesFromFloatsToRef(jx.x, jx.y, jx.z, xx, Ex), this.useMeshNormalsForDirection && this._normals && (vx.m.FromArrayToRef(this._normals, 3 * cx, hx), vx.m.FromArrayToRef(this._normals, 3 * Tx, Px), vx.m.FromArrayToRef(this._normals, 3 * px, Zx), this._storedNormal.x = Bx * hx.x + ox * Px.x + fx * Zx.x, this._storedNormal.y = Bx * hx.y + ox * Px.y + fx * Zx.y, this._storedNormal.z = Bx * hx.z + ox * Px.z + fx * Zx.z)
      }
      clone() {
        const xx = new Rx(this.mesh);
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.THx(), xx.direction2 = this.direction2.THx(), xx.meshId = this.mesh?.id, xx.useMeshNormalsForDirection = this.useMeshNormalsForDirection, xx
      }
      parse(xx, Ex) {
        vx.m.FromArrayToRef(xx.direction1, 0, this.direction1), vx.m.FromArrayToRef(xx.direction2, 0, this.direction2), xx.meshId && Ex && (this.mesh = Ex.getLastMeshById(xx.meshId)), this.useMeshNormalsForDirection = xx.useMeshNormalsForDirection
      }
    }
    class tx {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this._targetStopDuration !== xx && (this._targetStopDuration = xx)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(xx) {
        this._noiseTexture !== xx && (this._noiseTexture = xx, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(xx) {
        this._attractors.push(xx)
      }
      removeAttractor(xx) {
        const Ex = this._attractors.indexOf(xx); - 1 !== Ex && this._attractors.splice(Ex, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(xx) {
        this._isAnimationSheetEnabled != xx && (this._isAnimationSheetEnabled = xx, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(xx) {
        this._useLogarithmicDepth = xx && this.r_().bS().getCaps().fragmentDepthSupported
      }
      r_() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(xx) {
        switch (xx) {
          case tx.BLENDMODE_MULTIPLYADD:
            return;
          case tx.BLENDMODE_ADD:
            xx = 1;
            break;
          case tx.BLENDMODE_ONEONE:
            xx = 6;
            break;
          case tx.BLENDMODE_STANDARD:
            xx = 2;
            break;
          case tx.BLENDMODE_MULTIPLY:
            xx = 4;
            break;
          case tx.BLENDMODE_SUBTRACT:
            xx = 3
        }
        this._engine.setAlphaMode(xx)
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
      addEmitRateGradient(xx, Ex, Hx) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, xx, Ex, Hx), this
      }
      removeEmitRateGradient(xx) {
        return this._removeFactorGradient(this._emitRateGradients, xx), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : vx.m.Zero()
      }
      set direction1(xx) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = xx)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : vx.m.Zero()
      }
      set direction2(xx) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = xx)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : vx.m.Zero()
      }
      set minEmitBox(xx) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = xx)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : vx.m.Zero()
      }
      set maxEmitBox(xx) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = xx)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(xx) {
        this._billboardMode !== xx && (this._billboardMode = xx, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(xx) {
        this._isBillboardBased !== xx && (this._isBillboardBased = xx, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(xx) {
        this._attachImageProcessingConfiguration(xx)
      }
      _attachImageProcessingConfiguration(xx) {
        xx !== this._imageProcessingConfiguration && (!xx && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = xx)
      }
      _reset() {}
      _addFactorGradient(xx, Ex, Hx, rx) {
        const vx = new Kx.h(Ex, Hx, rx);
        xx.push(vx), xx.sort(((xx, Ex) => xx.gradient < Ex.gradient ? -1 : xx.gradient > Ex.gradient ? 1 : 0))
      }
      _removeFactorGradient(xx, Ex) {
        if (!xx) return;
        let Hx = 0;
        for (const Kx of xx) {
          if (Kx.gradient === Ex) {
            xx.splice(Hx, 1);
            break
          }
          Hx++
        }
      }
      _removeGradientAndTexture(xx, Ex, Hx) {
        if (!Ex) return this;
        let Kx = 0;
        for (const rx of Ex) {
          if (rx.gradient === xx) {
            Ex.splice(Kx, 1);
            break
          }
          Kx++
        }
        return Hx && Hx.dispose(), this
      }
      constructor(xx) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = vx.m.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new vx.m(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = tx.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new vx.j(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new vx.m(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = vx.m.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Tx.h(1, 1, 1, 1), this.color2 = new Tx.h(1, 1, 1, 1), this.colorDead = new Tx.h(0, 0, 0, 1), this.textureMask = new Tx.h(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new cx.b, this.id = xx, this.name = xx
      }
      createPointEmitter(xx, Ex) {
        const Hx = function(xx, Ex) {
          const Hx = new Zx;
          return Hx.direction1 = xx, Hx.direction2 = Ex, Hx
        }(xx, Ex);
        return this.particleEmitterType = Hx, Hx
      }
      createHemisphericEmitter() {
        const xx = function() {
          return new jx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createSphereEmitter() {
        const xx = function() {
          return new Yx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createDirectedSphereEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vx.m(0, 1, 0),
            Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0);
          return new Sx(xx, Ex, Hx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vx.m(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createCylinderEmitter() {
        const xx = function() {
          return new dx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = xx, xx
      }
      createDirectedCylinderEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0),
            rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vx.m(0, 1, 0);
          return new Gx(xx, Ex, Hx, Kx, rx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new vx.m(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new ux(xx, Ex)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = xx, xx
      }
      createDirectedConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0),
            Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0);
          return new ax(xx, Ex, Hx, Kx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new vx.m(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vx.m(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createBoxEmitter(xx, Ex, Hx, Kx) {
        const rx = new px.e;
        return this.particleEmitterType = rx, this.direction1 = xx, this.direction2 = Ex, this.minEmitBox = Hx, this.maxEmitBox = Kx, rx
      }
      createMeshEmitter() {
        const xx = function() {
          return new Rx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = xx, xx
      }
    }
    tx.BLENDMODE_ONEONE = 0, tx.BLENDMODE_STANDARD = 1, tx.BLENDMODE_ADD = 2, tx.BLENDMODE_MULTIPLY = 3, tx.BLENDMODE_MULTIPLYADD = 4, tx.BLENDMODE_SUBTRACT = -1;
    class Ax {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Tx.h(0, 0, 0, 0), this.currentColor2 = new Tx.h(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = vx.m.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class bx {
      constructor(xx) {
        this.particleSystem = xx, this.position = vx.m.Zero(), this.direction = vx.m.Zero(), this.color = new Tx.h(0, 0, 0, 0), this.colorStep = new Tx.h(0, 0, 0, 0), this.initialColor = new Tx.h(0, 0, 0, 0), this.colorDead = new Tx.h(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new vx.j(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Ax, this.id = bx._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let xx = this.age,
          Ex = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Ex ? (Ex = 1, xx = this._properties.randomCellOffset) : xx += this._properties.randomCellOffset);
        const Hx = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Kx;
        Kx = this._properties.initialSpriteCellLoop ? (0, Px.b)(xx * Ex % this.lifeTime / this.lifeTime) : (0, Px.b)(xx * Ex / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Kx * Hx | 0
      }
      _inheritParticleInfoToSubEmitter(xx) {
        if (xx.particleSystem.emitter.position) {
          const Ex = xx.particleSystem.emitter;
          if (Ex.position.bC(this.position), xx.inheritDirection) {
            const xx = vx.h.bD[0];
            this.direction.normalizeToRef(xx), Ex.setDirection(xx, 0, Math.PI / 2)
          }
        } else {
          xx.particleSystem.emitter.bC(this.position)
        }
        this.direction.scaleToRef(xx.inheritedVelocityAmount / 2, vx.h.bD[0]), xx.particleSystem._inheritedVelocityOffset.bC(vx.h.bD[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const xx of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(xx)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = bx._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(xx) {
        xx.position.bC(this.position), this._properties.initialDirection ? xx._properties.initialDirection ? xx._properties.initialDirection.bC(this._properties.initialDirection) : xx._properties.initialDirection = this._properties.initialDirection.clone() : xx._properties.initialDirection = null, xx.direction.bC(this.direction), this._properties.localPosition && (xx._properties.localPosition ? xx._properties.localPosition.bC(this._properties.localPosition) : xx._properties.localPosition = this._properties.localPosition.clone()), xx.color.bC(this.color), xx.colorStep.bC(this.colorStep), xx.initialColor.bC(this.initialColor), xx.colorDead.bC(this.colorDead), xx.lifeTime = this.lifeTime, xx.age = this.age, xx._properties.randomCellOffset = this._properties.randomCellOffset, xx.size = this.size, xx.scale.bC(this.scale), xx.angle = this.angle, xx.angularSpeed = this.angularSpeed, xx.particleSystem = this.particleSystem, xx.cellIndex = this.cellIndex, xx.id = this.id, xx._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (xx._properties.currentColorGradient = this._properties.currentColorGradient, xx._properties.currentColor1.bC(this._properties.currentColor1), xx._properties.currentColor2.bC(this._properties.currentColor2)), this._properties.currentSizeGradient && (xx._properties.currentSizeGradient = this._properties.currentSizeGradient, xx._properties.currentSize1 = this._properties.currentSize1, xx._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, xx._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (xx._properties.currentVelocityGradient = this._properties.currentVelocityGradient, xx._properties.currentVelocity1 = this._properties.currentVelocity1, xx._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, xx._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (xx._properties.currentDragGradient = this._properties.currentDragGradient, xx._properties.currentDrag1 = this._properties.currentDrag1, xx._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (xx._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, xx._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, xx._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (xx.remapData && this.remapData ? xx.remapData.bC(this.remapData) : xx.remapData = new vx.o(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.bC(this._properties.randomNoiseCoordinates1), xx._properties.randomNoiseCoordinates2.bC(this._properties.randomNoiseCoordinates2)) : (xx._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), xx._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), xx.metadata = this.metadata
      }
    }
    bx._Count = 0;
    var Qx = Hx(42642);
    class nx {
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
      constructor(xx, Ex, Hx, Kx) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Ex, this.Np = xx, this._scene = Hx, this._host = Kx, this._activeTargets = [], Ex._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Ir: this._getCorrectLoopMode()
          }, this._animation.dataType === Qx.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = vx.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const xx = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, xx)
        }
        if (this.Np instanceof Array) {
          let xx = 0;
          for (const Ex of this.Np) this._preparePath(Ex, xx), this._getOriginalValues(xx), xx++;
          this._targetIsArray = !0
        } else this._preparePath(this.Np), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const rx = Ex.getEvents();
        if (rx && rx.length > 0)
          for (const vx of rx) this._events.push(vx._clone());
        this._enableBlending = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = this._animation.targetPropertyPath;
        if (Hx.length > 1) {
          let Kx = xx;
          for (let xx = 0; xx < Hx.length - 1; xx++) {
            const Ex = Hx[xx];
            if (Kx = Kx[Ex], void 0 === Kx) throw new Error(`Invalid property (${Ex}) in property path (${Hx.join(".")})`)
          }
          this._targetPath = Hx[Hx.length - 1], this._activeTargets[Ex] = Kx
        } else this._targetPath = Hx[0], this._activeTargets[Ex] = xx;
        if (void 0 === this._activeTargets[Ex][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Hx.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Np instanceof Array) {
            let xx = 0;
            for (const Ex of this.Np) void 0 !== this._originalValue[xx] && this._setValue(Ex, this._activeTargets[xx], this._originalValue[xx], -1, xx), xx++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Np, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let xx = 0; xx < this._events.length; xx++) this._events[xx].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const xx = this._animation.runtimeAnimations.indexOf(this);
        xx > -1 && this._animation.runtimeAnimations.splice(xx, 1)
      }
      setValue(xx, Ex) {
        if (this._targetIsArray)
          for (let Hx = 0; Hx < this.Np.length; Hx++) {
            const Kx = this.Np[Hx];
            this._setValue(Kx, this._activeTargets[Hx], xx, Ex, Hx)
          } else this._setValue(this.Np, this._directTarget, xx, Ex, 0)
      }
      _getOriginalValues() {
        let xx, Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Hx = this._activeTargets[Ex];
        if (Qx.c.InheritOriginalValueFromActiveAnimations) {
          const xx = this._scene._activeAnimatables;
          for (let Kx = 0; Kx < xx.length; Kx++) {
            const rx = xx[Kx]._runtimeAnimations;
            for (let xx = 0; xx < rx.length; xx++) {
              const Kx = rx[xx];
              if (Kx !== this && Kx._targetPath === this._targetPath)
                for (let xx = 0; xx < Kx._activeTargets.length; xx++)
                  if (Kx._activeTargets[xx] === Hx && void 0 !== Kx._originalValue[xx]) return void(Kx._originalValue[xx] && Kx._originalValue[xx].clone ? this._originalValue[Ex] = Kx._originalValue[xx].clone() : this._originalValue[Ex] = Kx._originalValue[xx])
            }
          }
        }
        xx = Hx.getLocalMatrix && "_matrix" === this._targetPath ? Hx.getLocalMatrix() : Hx[this._targetPath], xx && xx.clone ? this._originalValue[Ex] = xx.clone() : this._originalValue[Ex] = xx
      }
      _registerTargetForLateAnimationBinding(xx, Ex) {
        const Hx = xx.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Hx), Hx._lateAnimationHolders || (Hx._lateAnimationHolders = {}), Hx._lateAnimationHolders[xx.targetPath] || (Hx._lateAnimationHolders[xx.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Ex
        }), xx.isAdditive ? (Hx._lateAnimationHolders[xx.targetPath].additiveAnimations.push(xx), Hx._lateAnimationHolders[xx.targetPath].totalAdditiveWeight += xx.weight) : (Hx._lateAnimationHolders[xx.targetPath].animations.push(xx), Hx._lateAnimationHolders[xx.targetPath].totalWeight += xx.weight)
      }
      _setValue(xx, Ex, Hx, Kx, rx) {
        const Bx = this._scene._animationWrites,
          ox = this._scene._animationWriteCount++;
        let fx = Bx[ox];
        if (fx || (fx = Bx[ox] = {
            runtimeAnimation: this,
            target: xx,
            weight: Kx,
            additive: !1,
            blendingFactor: 1,
            vP: !1
          }), fx.runtimeAnimation = this, fx.target = xx, fx.weight = Kx, fx.additive = this.isAdditive, fx.vP = !1, this._currentActiveTarget = Ex, this._weight = Kx, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const xx = Ex[this._targetPath];
            xx.clone ? this._originalBlendValue = xx.clone() : this._originalBlendValue = xx
          }
          this._originalBlendValue.m ? Qx.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? vx.c.DecomposeLerpToRef(this._originalBlendValue, Hx, this._blendingFactor, this._currentValue) : this._currentValue = vx.c.DecomposeLerp(this._originalBlendValue, Hx, this._blendingFactor) : this._currentValue ? vx.c.LerpToRef(this._originalBlendValue, Hx, this._blendingFactor, this._currentValue) : this._currentValue = vx.c.Lerp(this._originalBlendValue, Hx, this._blendingFactor) : this._currentValue = Qx.c._UniversalLerp(this._originalBlendValue, Hx, this._blendingFactor);
          const Kx = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          fx.blendingFactor = this._blendingFactor, this._blendingFactor += Kx
        } else fx.blendingFactor = 1, this._currentValue ? this._currentValue.bC ? this._currentValue.bC(Hx) : this._currentValue = Hx : this._currentValue = Hx?.clone ? Hx.clone() : Hx; - 1 !== Kx ? this._registerTargetForLateAnimationBinding(this, this._originalValue[rx]) : this._animationState.Ir === Qx.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[rx], Ex[this._targetPath]) : Ex[this._targetPath] = this._originalValue[rx] + this._currentValue : Ex[this._targetPath] = this._currentValue, xx.wKx && xx.wKx(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Np && this.Np.animationPropertiesOverride) {
          return "MorphTarget" === this.Np.getClassName?.() && null == this.Np._animationPropertiesOverride ? this._animation.Ir : this.Np.animationPropertiesOverride.Ir
        }
        return this._animation.Ir
      }
      goToFrame(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Hx = this._animation.getKeys();
        xx < Hx[0].frame ? xx = Hx[0].frame : xx > Hx[Hx.length - 1].frame && (xx = Hx[Hx.length - 1].frame);
        const Kx = this._events;
        if (Kx.length)
          for (let vx = 0; vx < Kx.length; vx++) Kx[vx].onlyOnce || (Kx[vx].isDone = Kx[vx].frame < xx);
        this._currentFrame = xx;
        const rx = this._animation._interpolate(xx, this._animationState);
        this.setValue(rx, Ex)
      }
      _prepareForSpeedRatioChange(xx) {
        const Ex = this._previousElapsedTime * (this._animation.framePerSecond * xx) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Ex
      }
      animate(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Bx = this._animation,
          ox = Bx.targetPropertyPath;
        if (!ox || ox.length < 1) return this._stopped = !0, !1;
        let fx, cx = !0;
        const Tx = this._events;
        let px;
        if (this._coreRuntimeAnimation) px = Hx - Ex, fx = this._coreRuntimeAnimation.currentFrame, this._currentFrame = fx, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let vx;
          (Ex < this._minFrame || Ex > this._maxFrame) && (Ex = this._minFrame), (Hx < this._minFrame || Hx > this._maxFrame) && (Hx = this._maxFrame), px = Hx - Ex;
          let ox = xx * (Bx.framePerSecond * rx) / 1e3 + this._absoluteFrameOffset,
            hx = 0,
            Px = !1;
          const Zx = Kx && this._animationState.Ir === Qx.c.ANIMATIONLOOPMODE_YOYO;
          if (Zx) {
            const xx = (ox - Ex) / px,
              Hx = Math.sin(xx * Math.PI);
            ox = Math.abs(Hx) * px + Ex;
            const Kx = Hx >= 0 ? 1 : -1;
            this._yoyoDirection !== Kx && (Px = !0), this._yoyoDirection = Kx
          }
          if (this._previousElapsedTime = xx, this._previousAbsoluteFrame = ox, !Kx && Hx >= Ex && (ox >= px && rx > 0 || ox <= 0 && rx < 0)) cx = !1, hx = Bx.evaluate(Hx);
          else if (!Kx && Ex >= Hx && (ox <= px && rx < 0 || ox >= 0 && rx > 0)) cx = !1, hx = Bx.evaluate(Ex);
          else if (this._animationState.Ir !== Qx.c.ANIMATIONLOOPMODE_CYCLE) {
            const xx = Hx.toString() + Ex.toString();
            if (!this._offsetsCache[xx]) {
              this._animationState.repeatCount = 0, this._animationState.Ir = Qx.c.ANIMATIONLOOPMODE_CYCLE;
              const Kx = Bx._interpolate(Ex, this._animationState),
                rx = Bx._interpolate(Hx, this._animationState);
              switch (this._animationState.Ir = this._getCorrectLoopMode(), Bx.dataType) {
                case Qx.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[xx] = rx - Kx;
                  break;
                case Qx.c.ANIMATIONTYPE_QUATERNION:
                case Qx.c.ANIMATIONTYPE_VECTOR3:
                case Qx.c.ANIMATIONTYPE_VECTOR2:
                case Qx.c.ANIMATIONTYPE_SIZE:
                case Qx.c.ANIMATIONTYPE_COLOR3:
                case Qx.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[xx] = rx.subtract(Kx)
              }
              this._highLimitsCache[xx] = rx
            }
            hx = this._highLimitsCache[xx], vx = this._offsetsCache[xx]
          }
          if (void 0 === vx) switch (Bx.dataType) {
            case Qx.c.ANIMATIONTYPE_FLOAT:
              vx = 0;
              break;
            case Qx.c.ANIMATIONTYPE_QUATERNION:
              vx = Qx.k;
              break;
            case Qx.c.ANIMATIONTYPE_VECTOR3:
              vx = Qx.r;
              break;
            case Qx.c.ANIMATIONTYPE_VECTOR2:
              vx = Qx.p;
              break;
            case Qx.c.ANIMATIONTYPE_SIZE:
              vx = Qx.o;
              break;
            case Qx.c.ANIMATIONTYPE_COLOR3:
              vx = Qx.e;
              break;
            case Qx.c.ANIMATIONTYPE_COLOR4:
              vx = Qx.h
          }
          const jx = this._host ? this._host.syncRoot : null;
          let Yx, Sx = this._playbackFrames,
            dx = !1;
          if (jx) {
            const xx = jx.toFrame - jx.fromFrame,
              Hx = jx.masterFrame,
              Kx = (Hx - jx.fromFrame) / xx;
            fx = Ex + px * Kx;
            const rx = jx.getAnimations()[0];
            if (rx && 0 !== xx) {
              const xx = px * Kx,
                Ex = rx._playbackTo - rx._playbackFrom;
              if (0 !== Ex && rx._playbackFrom <= jx.fromFrame && rx._playbackTo >= jx.toFrame) {
                Sx = px * Math.round((rx._playbackFrames - (rx._currentFrame - rx._playbackFrom)) / Ex) + xx
              } else dx = (Hx - this._playbackSyncMasterFrame) * (rx._playbackFrames - this._playbackSyncMasterPlayed) < 0, Sx = xx;
              dx = dx || rx._playbackJumped, this._playbackSyncMasterPlayed = rx._playbackFrames, this._playbackSyncMasterFrame = Hx
            }
          } else fx = ox > 0 && Ex > Hx || ox < 0 && Ex < Hx ? cx && 0 !== px ? Hx + ox % px : Ex : cx && 0 !== px ? Ex + ox % px : Hx;
          if (!Zx && (rx > 0 && this.currentFrame > fx || rx < 0 && this.currentFrame < fx) || Zx && Px) {
            this._onLoop();
            for (let xx = 0; xx < Tx.length; xx++) Tx[xx].onlyOnce || (Tx[xx].isDone = !1);
            this._animationState.key = rx > 0 ? 0 : Bx.getKeys().length - 1
          }
          if (this._currentFrame = fx, this._animationState.repeatCount = 0 === px ? 0 : ox / px | 0, this._animationState.highLimitValue = hx, this._animationState.offsetValue = vx, this._playbackFrom = Ex, this._playbackTo = Hx, this._playbackJumped = dx, this._playbackSyncRoot = jx, jx) Yx = Sx;
          else if (cx) Yx = Zx ? fx === Ex && ox === Hx ? px : fx - Ex : ox;
          else {
            const xx = 0 !== px ? Math.floor(this._playbackFrames / px) : 0;
            Yx = (fx === Hx ? xx + 1 : xx) * px
          }
          this._playbackFrames = Yx, this._playbackProgress = this._animationState.Ir === Qx.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? px : Yx
        }
        const hx = Bx._interpolate(fx, this._animationState);
        if (this.setValue(hx, vx), Tx.length)
          for (let Px = 0; Px < Tx.length; Px++)
            if (px >= 0 && fx >= Tx[Px].frame && Tx[Px].frame >= Ex || px < 0 && fx <= Tx[Px].frame && Tx[Px].frame <= Ex) {
              const xx = Tx[Px];
              xx.isDone || (xx.onlyOnce && (Tx.splice(Px, 1), Px--), xx.isDone = !0, xx.action(fx))
            } return cx || (this._stopped = !0), cx
      }
    }
    var wx = Hx(41456);
    class Dx {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(xx) {
        this._weight = -1 !== xx ? Math.min(Math.max(xx, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(xx) {
        for (let Ex = 0; Ex < this._runtimeAnimations.length; Ex++) {
          this._runtimeAnimations[Ex]._prepareForSpeedRatioChange(xx)
        }
        this._speedRatio = xx, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          ox = arguments.length > 6 ? arguments[6] : void 0,
          fx = arguments.length > 7 ? arguments[7] : void 0,
          cx = arguments.length > 8 ? arguments[8] : void 0,
          Tx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          px = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Ex, this.fromFrame = Hx, this.toFrame = Kx, this.loopAnimation = vx, this.onAnimationEnd = ox, this.onAnimationLoop = cx, this.isAdditive = Tx, this.playOrder = px, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Wp = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new rx.b, this.onAnimationLoopObservable = new rx.b, this._scene = xx, fx && this.appendAnimations(Ex, fx), this._speedRatio = Bx, xx._activeAnimatables.push(this)
      }
      syncWith(xx) {
        if (this._syncRoot = xx, xx) {
          const xx = this._scene._activeAnimatables.indexOf(this);
          xx > -1 && (this._scene._activeAnimatables.splice(xx, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(xx, Ex) {
        for (let Hx = 0; Hx < Ex.length; Hx++) {
          const Kx = Ex[Hx],
            rx = new nx(xx, Kx, this._scene, this);
          rx._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(rx)
        }
      }
      getAnimationByTargetProperty(xx) {
        const Ex = this._runtimeAnimations;
        for (let Hx = 0; Hx < Ex.length; Hx++)
          if (Ex[Hx].animation.targetProperty === xx) return Ex[Hx].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(xx) {
        const Ex = this._runtimeAnimations;
        for (let Hx = 0; Hx < Ex.length; Hx++)
          if (Ex[Hx].animation.targetProperty === xx) return Ex[Hx];
        return null
      }
      reset() {
        const xx = this._runtimeAnimations;
        for (let Ex = 0; Ex < xx.length; Ex++) xx[Ex].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(xx) {
        const Ex = this._runtimeAnimations;
        for (let Hx = 0; Hx < Ex.length; Hx++) Ex[Hx].animation.enableBlending = !0, Ex[Hx].animation.blendingSpeed = xx
      }
      disableBlending() {
        const xx = this._runtimeAnimations;
        for (let Ex = 0; Ex < xx.length; Ex++) xx[Ex].animation.enableBlending = !1
      }
      goToFrame(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = this._runtimeAnimations;
        if (Hx[0]) {
          const Ex = Hx[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Hx[0].currentFrame;
          const Kx = 0 === this.speedRatio ? 0 : (xx - this._frameToSyncFromJump) / Ex * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Kx
        }
        for (let Kx = 0; Kx < Hx.length; Kx++) Hx[Kx].goToFrame(xx, Ex ? this._weight : -1);
        this._goToFrame = xx
      }
      get paused() {
        return this.Wp
      }
      pause() {
        this.Wp || (this.Wp = !0)
      }
      restart() {
        this.Wp = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (xx || Ex) {
          const rx = this._scene._activeAnimatables.indexOf(this);
          if (rx > -1) {
            const vx = this._runtimeAnimations;
            for (let Hx = vx.length - 1; Hx >= 0; Hx--) {
              const Kx = vx[Hx];
              xx && Kx.animation.name != xx || (Ex && !Ex(Kx.target) || (Kx.dispose(), vx.splice(Hx, 1)))
            }
            0 == vx.length && (Hx || this._scene._activeAnimatables.splice(rx, 1), Kx || this._raiseOnAnimationEnd())
          }
        } else {
          const xx = this._scene._activeAnimatables.indexOf(this);
          if (xx > -1) {
            Hx || this._scene._activeAnimatables.splice(xx, 1);
            const Ex = this._runtimeAnimations;
            for (let xx = 0; xx < Ex.length; xx++) Ex[xx].dispose();
            this._runtimeAnimations.length = 0, Kx || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((xx => {
          this.onAnimationEndObservable.add((() => {
            xx(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(xx) {
        if (this.Wp) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = xx), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = xx, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += xx - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Dx.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Ex = !1;
        const Hx = this._runtimeAnimations;
        let Kx;
        for (Kx = 0; Kx < Hx.length; Kx++) {
          const rx = Hx[Kx].animate(xx - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Ex = Ex || rx
        }
        if (this.animationStarted = Ex, !Ex) {
          if (this.disposeOnEnd)
            for (Kx = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Kx, 1), Kx = 0; Kx < Hx.length; Kx++) Hx[Kx].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Ex
      }
    }

    function Fx(xx) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return xx.originalValue;
      let Ex = 1;
      const Hx = vx.h.bD[0],
        Kx = vx.h.bD[1],
        rx = vx.h.Quaternion[0];
      let Bx = 0;
      const ox = xx.animations[0],
        fx = xx.originalValue;
      let cx, Tx = !1;
      if (xx.totalWeight < 1) cx = 1 - xx.totalWeight, fx.decompose(Kx, rx, Hx);
      else {
        if (Bx = 1, Ex = xx.totalWeight, cx = ox.weight / Ex, 1 == cx) {
          if (!xx.totalAdditiveWeight) return ox.currentValue;
          Tx = !0
        }
        ox.currentValue.decompose(Kx, rx, Hx)
      }
      if (!Tx) {
        Kx.scaleInPlace(cx), Hx.scaleInPlace(cx), rx.scaleInPlace(cx);
        for (let ox = Bx; ox < xx.animations.length; ox++) {
          const Bx = xx.animations[ox];
          if (0 === Bx.weight) continue;
          cx = Bx.weight / Ex;
          const fx = vx.h.bD[2],
            Tx = vx.h.bD[3],
            px = vx.h.Quaternion[1];
          Bx.currentValue.decompose(Tx, px, fx), Tx.scaleAndAddToRef(cx, Kx), px.scaleAndAddToRef(vx.d.Dot(rx, px) > 0 ? cx : -cx, rx), fx.scaleAndAddToRef(cx, Hx)
        }
        rx.normalize()
      }
      for (let hx = 0; hx < xx.additiveAnimations.length; hx++) {
        const Ex = xx.additiveAnimations[hx];
        if (0 === Ex.weight) continue;
        const Bx = vx.h.bD[2],
          ox = vx.h.bD[3],
          fx = vx.h.Quaternion[1];
        Ex.currentValue.decompose(ox, fx, Bx), ox.multiplyToRef(Kx, ox), vx.m.LerpToRef(Kx, ox, Ex.weight, Kx), rx.multiplyToRef(fx, fx), vx.d.SlerpToRef(rx, fx, Ex.weight, rx), Bx.scaleAndAddToRef(Ex.weight, Hx)
      }
      const px = ox ? ox._animationState.workValue : vx.h.Matrix[0].clone();
      return vx.c.ComposeToRef(Kx, rx, Hx, px), px
    }

    function Xx(xx, Ex) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return Ex;
      const Hx = xx.animations[0],
        Kx = xx.originalValue;
      let rx = Ex;
      if (0 === xx.totalWeight && xx.totalAdditiveWeight > 0) rx.bC(Kx);
      else if (1 === xx.animations.length) {
        if (vx.d.SlerpToRef(Kx, Hx.currentValue, Math.min(1, xx.totalWeight), rx), 0 === xx.totalAdditiveWeight) return rx
      } else if (xx.animations.length > 1) {
        let Hx, Bx, ox = 1;
        if (xx.totalWeight < 1) {
          const Ex = 1 - xx.totalWeight;
          Hx = [], Bx = [], Hx.push(Kx), Bx.push(Ex)
        } else {
          if (2 === xx.animations.length && (vx.d.SlerpToRef(xx.animations[0].currentValue, xx.animations[1].currentValue, xx.animations[1].weight / xx.totalWeight, Ex), 0 === xx.totalAdditiveWeight)) return Ex;
          Hx = [], Bx = [], ox = xx.totalWeight
        }
        for (let Ex = 0; Ex < xx.animations.length; Ex++) {
          const Kx = xx.animations[Ex];
          Hx.push(Kx.currentValue), Bx.push(Kx.weight / ox)
        }
        let fx = 0;
        for (let xx = 0; xx < Hx.length;) xx ? (fx += Bx[xx], vx.d.SlerpToRef(rx, Hx[xx], Bx[xx] / fx, rx), xx++) : (vx.d.SlerpToRef(Hx[xx], Hx[xx + 1], Bx[xx + 1] / (Bx[xx] + Bx[xx + 1]), Ex), rx = Ex, fx = Bx[xx] + Bx[xx + 1], xx += 2)
      }
      for (let Bx = 0; Bx < xx.additiveAnimations.length; Bx++) {
        const Ex = xx.additiveAnimations[Bx];
        0 !== Ex.weight && (rx.multiplyToRef(Ex.currentValue, vx.h.Quaternion[0]), vx.d.SlerpToRef(rx, vx.h.Quaternion[0], Ex.weight, rx))
      }
      return rx
    }

    function qx(xx, Ex) {
      Ex && (Ex.prototype.copyAnimationRange = function(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Qx.c(this.name, "_matrix", xx.animations[0].framePerSecond, Qx.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const vx = xx.animations[0].getRange(Ex);
        if (!vx) return !1;
        const Bx = vx.from,
          ox = vx.to,
          fx = xx.animations[0].getKeys(),
          cx = xx.length,
          Tx = xx.getParent(),
          px = this.getParent(),
          hx = Kx && Tx && cx && this.length && cx !== this.length,
          Px = hx && px && Tx ? px.length / Tx.length : 1,
          Zx = Kx && !px && rx && (1 !== rx.x || 1 !== rx.y || 1 !== rx.z),
          jx = this.animations[0].getKeys();
        let Yx, Sx, dx;
        for (let Gx = 0, ux = fx.length; Gx < ux; Gx++) Yx = fx[Gx], Yx.frame >= Bx && Yx.frame <= ox && (Kx ? (dx = Yx.value.clone(), hx ? (Sx = dx.getTranslation(), dx.setTranslation(Sx.scaleInPlace(Px))) : Zx && rx ? (Sx = dx.getTranslation(), dx.setTranslation(Sx.multiplyInPlace(rx))) : dx = Yx.value) : dx = Yx.value, jx.push({
          frame: Yx.frame + Hx,
          value: dx
        }));
        return this.animations[0].createRange(Ex, Bx + Hx, ox + Hx), !0
      }), xx && (xx.prototype._animate = function(xx) {
        const Ex = this._animationWrites,
          Hx = this._animationWriteCount;
        let Kx = 0;
        for (let vx = this._animationStepWriteCount; vx < Hx; vx++) {
          const xx = Ex[vx];
          xx.vP && -1 === xx.weight || (xx.vP = !0, Ex[vx] = Ex[Kx], Ex[Kx] = xx, Kx++)
        }
        for (let vx = Kx; vx < Hx; vx++) {
          const xx = Ex[vx];
          xx.runtimeAnimation = null, xx.target = null
        }
        if (this._animationWriteCount = Kx, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const rx = wx.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = rx
        }
        this.deltaTime = void 0 !== xx ? xx : this.useConstantAnimationDeltaTime ? 16 : (rx - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = rx;
        const Bx = this._activeAnimatables;
        if (0 === Bx.length) return;
        this._animationTime += this.deltaTime;
        const ox = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let vx = 0; vx < Bx.length; vx++) {
          const xx = Bx[vx];
          !xx._animate(ox) && xx.disposeOnEnd && vx--
        }! function(xx) {
          if (xx._registeredForLateAnimationBindings.length) {
            for (let Ex = 0; Ex < xx._registeredForLateAnimationBindings.length; Ex++) {
              const Hx = xx._registeredForLateAnimationBindings.data[Ex];
              for (const xx in Hx._lateAnimationHolders) {
                const Ex = Hx._lateAnimationHolders[xx],
                  Kx = Ex.animations[0],
                  rx = Ex.originalValue;
                if (void 0 === rx || null === rx) continue;
                const Bx = Qx.c.AllowMatrixDecomposeForInterpolation && rx.m;
                let ox = Hx[xx];
                if (Bx) ox = Fx(Ex);
                else if (void 0 !== rx.w) ox = Xx(Ex, ox || vx.d.Identity());
                else {
                  let xx = 0,
                    Hx = 1;
                  const vx = Kx && Kx._animationState.Ir === Qx.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Ex.totalWeight < 1) ox = vx ? rx.clone ? rx.clone() : rx : Kx && rx.scale ? rx.scale(1 - Ex.totalWeight) : Kx ? rx * (1 - Ex.totalWeight) : rx.clone ? rx.clone() : rx;
                  else if (Kx) {
                    Hx = Ex.totalWeight;
                    const Bx = Kx.weight / Hx;
                    ox = 1 !== Bx ? Kx.currentValue.scale ? Kx.currentValue.scale(Bx) : Kx.currentValue * Bx : (Ex.animations.length > 1 || Ex.additiveAnimations.length > 0) && Kx.currentValue.clone ? Kx.currentValue.clone() : Kx.currentValue, vx && (ox.addToRef ? ox.addToRef(rx, ox) : ox += rx), xx = 1
                  }
                  for (let Kx = xx; Kx < Ex.animations.length; Kx++) {
                    const xx = Ex.animations[Kx],
                      rx = xx.weight / Hx;
                    rx && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(rx, ox) : ox += xx.currentValue * rx)
                  }
                  for (let Kx = 0; Kx < Ex.additiveAnimations.length; Kx++) {
                    const xx = Ex.additiveAnimations[Kx],
                      Hx = xx.weight;
                    Hx && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(Hx, ox) : ox += xx.currentValue * Hx)
                  }
                }
                Hx[xx] = ox
              }
              Hx._lateAnimationHolders = {}
            }
            xx._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, xx.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((xx, Ex) => xx.playOrder - Ex.playOrder))
      }, xx.prototype.beginWeightedAnimation = function(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          rx = arguments.length > 4 ? arguments[4] : void 0,
          vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Bx = arguments.length > 6 ? arguments[6] : void 0,
          ox = arguments.length > 7 ? arguments[7] : void 0,
          fx = arguments.length > 8 ? arguments[8] : void 0,
          cx = arguments.length > 9 ? arguments[9] : void 0,
          Tx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const px = this.beginAnimation(xx, Ex, Hx, rx, vx, Bx, ox, !1, fx, cx, Tx);
        return px.weight = Kx, px
      }, xx.prototype.beginAnimation = function(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          vx = arguments.length > 5 ? arguments[5] : void 0,
          Bx = arguments.length > 6 ? arguments[6] : void 0,
          ox = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          fx = arguments.length > 8 ? arguments[8] : void 0,
          cx = arguments.length > 9 ? arguments[9] : void 0,
          Tx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (rx < 0) {
          const xx = Ex;
          Ex = Hx, Hx = xx, rx = -rx
        }
        Ex > Hx && (rx = -rx), ox && this.stopAnimation(xx, void 0, fx), Bx || (Bx = new Dx(this, xx, Ex, Hx, Kx, rx, vx, void 0, cx, Tx));
        const px = !fx || fx(xx);
        if (xx.animations && px && Bx.appendAnimations(xx, xx.animations), xx.getAnimatables) {
          const Tx = xx.getAnimatables();
          for (let xx = 0; xx < Tx.length; xx++) this.beginAnimation(Tx[xx], Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx)
        }
        return Bx.reset(), Bx
      }, xx.prototype.beginHierarchyAnimation = function(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Bx = arguments.length > 6 ? arguments[6] : void 0,
          ox = arguments.length > 7 ? arguments[7] : void 0,
          fx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          cx = arguments.length > 9 ? arguments[9] : void 0,
          Tx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const px = xx.getDescendants(Ex),
          hx = [];
        hx.push(this.beginAnimation(xx, Hx, Kx, rx, vx, Bx, ox, fx, cx, void 0, Tx));
        for (const Px of px) hx.push(this.beginAnimation(Px, Hx, Kx, rx, vx, Bx, ox, fx, cx, void 0, Tx));
        return hx
      }, xx.prototype.beginDirectAnimation = function(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (vx < 0) {
          const xx = Hx;
          Hx = Kx, Kx = xx, vx = -vx
        }
        Hx > Kx && (vx = -vx);
        return new Dx(this, xx, Hx, Kx, rx, vx, arguments.length > 6 ? arguments[6] : void 0, Ex, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, xx.prototype.beginDirectHierarchyAnimation = function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        let cx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Tx = xx.getDescendants(Ex),
          px = [];
        px.push(this.beginDirectAnimation(xx, Hx, Kx, rx, vx, Bx, ox, fx, cx));
        for (const hx of Tx) px.push(this.beginDirectAnimation(hx, Hx, Kx, rx, vx, Bx, ox, fx, cx));
        return px
      }, xx.prototype.getAnimatableByTarget = function(xx) {
        for (let Ex = 0; Ex < this._activeAnimatables.length; Ex++)
          if (this._activeAnimatables[Ex].target === xx) return this._activeAnimatables[Ex];
        return null
      }, xx.prototype.getAllAnimatablesByTarget = function(xx) {
        const Ex = [];
        for (let Hx = 0; Hx < this._activeAnimatables.length; Hx++) this._activeAnimatables[Hx].target === xx && Ex.push(this._activeAnimatables[Hx]);
        return Ex
      }, xx.prototype.stopAnimation = function(xx, Ex, Hx) {
        const Kx = this.getAllAnimatablesByTarget(xx);
        for (const rx of Kx) rx.stop(Ex, Hx)
      }, xx.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let xx = 0; xx < this._activeAnimatables.length; xx++) this._activeAnimatables[xx].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const xx of this.animationGroups) xx.stop()
      })
    }
    Dx.ProcessPausedAnimatables = !1;
    var gx, Vx = Hx(41536),
      Ix = Hx(41790),
      lx = Hx(41432);
    class yx extends Ix.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(xx) {
        (xx.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.bC(xx), this._markAsDirtyAndDecompose())
      }
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ox = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(xx, Ex.r_(), !1), this.name = xx, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Ex, this._localMatrix = Kx?.clone() ?? vx.c.Identity(), this._restMatrix = rx ?? this._localMatrix.clone(), this._bindMatrix = Bx ?? this._localMatrix.clone(), this._index = ox, this._absoluteMatrix = new vx.c, this._absoluteBindMatrix = new vx.c, this._absoluteInverseBindMatrix = new vx.c, this._finalMatrix = new vx.c, Ex.bones.push(this), this.setParent(Hx, !1), this._updateAbsoluteBindMatrices()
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
      set parent(xx) {
        this.setParent(xx)
      }
      setParent(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== xx) {
          if (this.parent) {
            const xx = this.parent.children.indexOf(this); - 1 !== xx && this.parent.children.splice(xx, 1)
          }
          this._parentNode = xx, this.parent && this.parent.children.push(this), Ex && this._updateAbsoluteBindMatrices(), this.wKx()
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
      setRestMatrix(xx) {
        this._restMatrix.bC(xx)
      }
      setRestPose(xx) {
        this.setRestMatrix(xx)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(xx) {
        this.IKx(xx)
      }
      setBindPose(xx) {
        this.setBindMatrix(xx)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const xx = vx.h.bD[0],
            Ex = vx.h.Quaternion[0],
            Hx = vx.h.bD[1];
          this.getRestMatrix().decompose(xx, Ex, Hx), this._linkedTransformNode.position.bC(Hx), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? vx.d.Identity(), this._linkedTransformNode.rotationQuaternion.bC(Ex), this._linkedTransformNode.mp.bC(xx)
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
      linkTransformNode(xx) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = xx, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.frx
      }
      set position(xx) {
        this._decompose(), this.frx.bC(xx), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(xx) {
        this.setRotation(xx)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(xx) {
        this.setRotationQuaternion(xx)
      }
      get mp() {
        return this.getScale()
      }
      set mp(xx) {
        this.setScale(xx)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = vx.m.Zero(), this._localRotation = vx.d.Zero(), this.frx = vx.m.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.frx))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, vx.c.ComposeToRef(this._localScaling, this._localRotation, this.frx, this._localMatrix)) : this._needToCompose = !1)
      }
      IKx(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.bC(xx), Ex && this._updateAbsoluteBindMatrices(), Hx ? this._matrix = xx : this.wKx()
      }
      _updateAbsoluteBindMatrices(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (xx || (xx = this._bindMatrix), this.parent ? xx.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.bC(xx), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Ex)
          for (let Hx = 0; Hx < this.children.length; Hx++) this.children[Hx]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      wKx() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.wKx(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.wKx(), this._needToDecompose = !0
      }
      _updatePosition(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const rx = this.getLocalMatrix();
        if (0 == Ex) Kx ? (rx.addAtIndex(12, xx.x), rx.addAtIndex(13, xx.y), rx.addAtIndex(14, xx.z)) : rx.setTranslationFromFloats(xx.x, xx.y, xx.z);
        else {
          const Ex = yx._TmpMats[0],
            Bx = yx._TmpVecs[0];
          this.parent ? (Ex.bC(this.parent.getAbsoluteMatrix()), Hx && Ex.multiplyToRef(Hx.getWorldMatrix(), Ex)) : vx.c.IdentityToRef(Ex), Kx && Ex.setTranslationFromFloats(0, 0, 0), Ex.invert(), vx.m.TransformCoordinatesToRef(xx, Ex, Bx), Kx ? (rx.addAtIndex(12, Bx.x), rx.addAtIndex(13, Bx.y), rx.addAtIndex(14, Bx.z)) : rx.setTranslationFromFloats(Bx.x, Bx.y, Bx.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, Ex, Hx, !0)
      }
      setPosition(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, Ex, Hx, !1)
      }
      setAbsolutePosition(xx, Ex) {
        this.setPosition(xx, 1, Ex)
      }
      scale(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const rx = this.getLocalMatrix(),
          Bx = yx._TmpMats[0];
        vx.c.ScalingToRef(xx, Ex, Hx, Bx), Bx.multiplyToRef(rx, rx), Bx.invert();
        for (const vx of this.children) {
          const Kx = vx.getLocalMatrix();
          Kx.multiplyToRef(Bx, Kx), Kx.multiplyAtIndex(12, xx), Kx.multiplyAtIndex(13, Ex), Kx.multiplyAtIndex(14, Hx), vx._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Kx)
          for (const vx of this.children) vx.scale(xx, Ex, Hx, Kx)
      }
      setScale(xx) {
        this._decompose(), this._localScaling.bC(xx), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(xx) {
        this._decompose(), xx.bC(this._localScaling)
      }
      setYawPitchRoll(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rx = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Kx) {
          const Bx = yx._TmpQuat;
          return vx.d.RotationYawPitchRollToRef(xx, Ex, Hx, Bx), void this.setRotationQuaternion(Bx, Kx, rx)
        }
        const Bx = yx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Bx, rx)) return;
        const ox = yx._TmpMats[1];
        vx.c.RotationYawPitchRollToRef(xx, Ex, Hx, ox), Bx.multiplyToRef(ox, ox), this._rotateWithMatrix(ox, Kx, rx)
      }
      rotate(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        const rx = yx._TmpMats[0];
        rx.setTranslationFromFloats(0, 0, 0), vx.c.RotationAxisToRef(xx, Ex, rx), this._rotateWithMatrix(rx, Hx, Kx)
      }
      setAxisAngle(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Hx) {
          const rx = yx._TmpQuat;
          return vx.d.RotationAxisToRef(xx, Ex, rx), void this.setRotationQuaternion(rx, Hx, Kx)
        }
        const rx = yx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rx, Kx)) return;
        const Bx = yx._TmpMats[1];
        vx.c.RotationAxisToRef(xx, Ex, Bx), rx.multiplyToRef(Bx, Bx), this._rotateWithMatrix(Bx, Hx, Kx)
      }
      setRotation(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(xx.y, xx.x, xx.z, Ex, Hx)
      }
      setRotationQuaternion(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Ex) return this._decompose(), this._localRotation.bC(xx), void this._markAsDirtyAndCompose();
        const Kx = yx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Kx, Hx)) return;
        const rx = yx._TmpMats[1];
        vx.c.FromQuaternionToRef(xx, rx), Kx.multiplyToRef(rx, rx), this._rotateWithMatrix(rx, Ex, Hx)
      }
      setRotationMatrix(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Ex) {
          const Kx = yx._TmpQuat;
          return vx.d.FromRotationMatrixToRef(xx, Kx), void this.setRotationQuaternion(Kx, Ex, Hx)
        }
        const Kx = yx._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Kx, Hx)) return;
        const rx = yx._TmpMats[1];
        rx.bC(xx), Kx.multiplyToRef(xx, rx), this._rotateWithMatrix(rx, Ex, Hx)
      }
      _rotateWithMatrix(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = this.getLocalMatrix(),
          rx = Kx.m[12],
          vx = Kx.m[13],
          Bx = Kx.m[14],
          ox = this.getParent(),
          fx = yx._TmpMats[3],
          cx = yx._TmpMats[4];
        ox && 1 == Ex ? (Hx ? (fx.bC(Hx.getWorldMatrix()), ox.getAbsoluteMatrix().multiplyToRef(fx, fx)) : fx.bC(ox.getAbsoluteMatrix()), cx.bC(fx), cx.invert(), Kx.multiplyToRef(fx, Kx), Kx.multiplyToRef(xx, Kx), Kx.multiplyToRef(cx, Kx)) : 1 == Ex && Hx ? (fx.bC(Hx.getWorldMatrix()), cx.bC(fx), cx.invert(), Kx.multiplyToRef(fx, Kx), Kx.multiplyToRef(xx, Kx), Kx.multiplyToRef(cx, Kx)) : Kx.multiplyToRef(xx, Kx), Kx.setTranslationFromFloats(rx, vx, Bx), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(xx, Ex) {
        const Hx = yx._TmpMats[2];
        return xx.bC(this.getAbsoluteMatrix()), Ex ? (xx.multiplyToRef(Ex.getWorldMatrix(), xx), vx.c.ScalingToRef(Ex.mp.x, Ex.mp.y, Ex.mp.z, Hx)) : vx.c.IdentityToRef(Hx), xx.invert(), !isNaN(xx.m[0]) && (Hx.multiplyAtIndex(0, this._scalingDeterminant), xx.multiplyToRef(Hx, xx), !0)
      }
      kG() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.m.Zero();
        return this.getPositionToRef(xx, Ex, Hx), Hx
      }
      getPositionToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          Ex = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const xx = this.getLocalMatrix();
          Ex.x = xx.m[12], Ex.y = xx.m[13], Ex.z = xx.m[14]
        } else {
          const Hx = yx._TmpMats[0].bC(this.getAbsoluteMatrix());
          xx && Hx.multiplyToRef(xx.getWorldMatrix(), Hx), Ex.x = Hx.m[12], Ex.y = Hx.m[13], Ex.z = Hx.m[14]
        }
      }
      getAbsolutePosition() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Ex = vx.m.Zero();
        return this.getPositionToRef(1, xx, Ex), Ex
      }
      getAbsolutePositionToRef(xx, Ex) {
        this.getPositionToRef(1, xx, Ex)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.bC(this._localMatrix);
          const xx = this._skeleton.getPoseMatrix();
          xx && this._absoluteMatrix.multiplyToRef(xx, this._absoluteMatrix)
        }
        const xx = this.children,
          Ex = xx.length;
        for (let Hx = 0; Hx < Ex; Hx++) xx[Hx].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      XKx(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.m.Zero();
        return this.getDirectionToRef(xx, Ex, Hx), Hx
      }
      getDirectionToRef(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = yx._TmpMats[0].bC(this.getAbsoluteMatrix());
        Ex && Kx.multiplyToRef(Ex.getWorldMatrix(), Kx), vx.m.TransformNormalToRef(xx, Kx, Hx), Hx.normalize()
      }
      getRotation() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.m.Zero();
        return this.getRotationToRef(xx, Ex, Hx), Hx
      }
      getRotationToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = yx._TmpQuat;
        this.getRotationQuaternionToRef(xx, Ex, Kx), Kx.toEulerAnglesToRef(Hx)
      }
      getRotationQuaternion() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.d.Identity();
        return this.getRotationQuaternionToRef(xx, Ex, Hx), Hx
      }
      getRotationQuaternionToRef() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ex = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Ex.bC(this._localRotation);
        else {
          const Hx = yx._TmpMats[0],
            Kx = this.getAbsoluteMatrix();
          xx ? Kx.multiplyToRef(xx.getWorldMatrix(), Hx) : Hx.bC(Kx), Hx.multiplyAtIndex(0, this._scalingDeterminant), Hx.multiplyAtIndex(1, this._scalingDeterminant), Hx.multiplyAtIndex(2, this._scalingDeterminant), Hx.decompose(void 0, Ex, void 0)
        }
      }
      getRotationMatrix() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 ? arguments[1] : void 0;
        const Hx = vx.c.Identity();
        return this.getRotationMatrixToRef(xx, Ex, Hx), Hx
      }
      getRotationMatrixToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          Ex = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Ex);
        else {
          const Hx = yx._TmpMats[0],
            Kx = this.getAbsoluteMatrix();
          xx ? Kx.multiplyToRef(xx.getWorldMatrix(), Hx) : Hx.bC(Kx), Hx.multiplyAtIndex(0, this._scalingDeterminant), Hx.multiplyAtIndex(1, this._scalingDeterminant), Hx.multiplyAtIndex(2, this._scalingDeterminant), Hx.getRotationMatrixToRef(Ex)
        }
      }
      getAbsolutePositionFromLocal(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.m.Zero();
        return this.getAbsolutePositionFromLocalToRef(xx, Ex, Hx), Hx
      }
      getAbsolutePositionFromLocalToRef(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = yx._TmpMats[0].bC(this.getAbsoluteMatrix());
        Ex && Kx.multiplyToRef(Ex.getWorldMatrix(), Kx), vx.m.TransformCoordinatesToRef(xx, Kx, Hx)
      }
      getLocalPositionFromAbsolute(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Hx = vx.m.Zero();
        return this.getLocalPositionFromAbsoluteToRef(xx, Ex, Hx), Hx
      }
      getLocalPositionFromAbsoluteToRef(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = yx._TmpMats[0].bC(this.getAbsoluteMatrix());
        Ex && Kx.multiplyToRef(Ex.getWorldMatrix(), Kx), Kx.invert(), vx.m.TransformCoordinatesToRef(xx, Kx, Hx)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const xx = this._skeleton.bones.indexOf(this);
        if (-1 !== xx && this._skeleton.bones.splice(xx, 1), this._parentNode && this._parentNode.children) {
          const xx = this._parentNode.children,
            Ex = xx.indexOf(this); - 1 !== Ex && xx.splice(Ex, 1)
        }
        super.dispose()
      }
    }
    yx._TmpVecs = (0, Vx.d)(2, vx.m.Zero), yx._TmpQuat = vx.d.Identity(), yx._TmpMats = (0, Vx.d)(5, vx.c.Identity), (gx = yx.prototype).copyAnimationRange ?? (gx.copyAnimationRange = (0, lx.h)("Bone", "copyAnimationRange"));
    var Ux = Hx(41630);
    let kx = !1;
    var Mx = Hx(41500),
      Jx = Hx(41882),
      ex = Hx(41892),
      mx = Hx(41886),
      Lx = Hx(41674);

    function Ox(xx, Ex) {
      const Hx = (0, Px.p)(0, 1);
      Tx.h.LerpToRef(Ex.color1, Ex.color2, Hx, xx.color)
    }

    function Wx(xx, Ex) {
      Ex.colorDead.subtractToRef(xx.color, Ex._colorDiff), Ex._colorDiff.scaleToRef(1 / xx.lifeTime, xx.colorStep)
    }

    function ix(xx, Ex) {
      xx._properties.currentColorGradient = Ex._colorGradients[0], xx._properties.currentColorGradient.getColorToRef(xx.color), xx._properties.currentColor1.bC(xx.color), Ex._colorGradients.length > 1 ? Ex._colorGradients[1].getColorToRef(xx._properties.currentColor2) : xx._properties.currentColor2.bC(xx.color)
    }

    function zx(xx, Ex) {
      const Hx = Ex._colorGradients;
      Kx.i.GetCurrentGradient(Ex._ratio, Hx, ((Ex, Hx, Kx) => {
        Ex !== xx._properties.currentColorGradient && (xx._properties.currentColor1.bC(xx._properties.currentColor2), Hx.getColorToRef(xx._properties.currentColor2), xx._properties.currentColorGradient = Ex), Tx.h.LerpToRef(xx._properties.currentColor1, xx._properties.currentColor2, Kx, xx.color), xx.color.a < 0 && (xx.color.a = 0)
      }))
    }

    function Nx(xx, Ex) {
      xx.colorStep.scaleToRef(Ex._scaledUpdateSpeed, Ex._scaledColorStep), xx.color.addInPlace(Ex._scaledColorStep), xx.color.a < 0 && (xx.color.a = 0)
    }

    function Cx(xx, Ex) {
      Kx.i.GetCurrentGradient(Ex._ratio, Ex._angularSpeedGradients, ((Ex, Hx, Kx) => {
        Ex !== xx._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeed1 = xx._properties.currentAngularSpeed2, xx._properties.currentAngularSpeed2 = Hx.getFactor(), xx._properties.currentAngularSpeedGradient = Ex), xx.angularSpeed = (0, Px.j)(xx._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2, Kx)
      }))
    }

    function sx(xx, Ex) {
      xx.angle += xx.angularSpeed * Ex._scaledUpdateSpeed
    }

    function xE(xx, Ex) {
      Ex.particleEmitterType.startDirectionFunction(Ex._emitterWorldMatrix, xx.direction, xx, Ex.isLocal, Ex._emitterInverseWorldMatrix)
    }

    function EE(xx, Ex) {
      Ex.startDirectionFunction(Ex._emitterWorldMatrix, xx.direction, xx, Ex.isLocal)
    }

    function HE(xx, Ex) {
      xx._properties.currentVelocityGradient = Ex._velocityGradients[0], xx._properties.currentVelocity1 = xx._properties.currentVelocityGradient.getFactor(), Ex._velocityGradients.length > 1 ? xx._properties.currentVelocity2 = Ex._velocityGradients[1].getFactor() : xx._properties.currentVelocity2 = xx._properties.currentVelocity1
    }

    function KE(xx, Ex) {
      xx._properties.currentLimitVelocityGradient = Ex._limitVelocityGradients[0], xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocityGradient.getFactor(), Ex._limitVelocityGradients.length > 1 ? xx._properties.currentLimitVelocity2 = Ex._limitVelocityGradients[1].getFactor() : xx._properties.currentLimitVelocity2 = xx._properties.currentLimitVelocity1
    }

    function rE(xx, Ex) {
      Kx.i.GetCurrentGradient(Ex._ratio, Ex._velocityGradients, ((Ex, Hx, Kx) => {
        Ex !== xx._properties.currentVelocityGradient && (xx._properties.currentVelocity1 = xx._properties.currentVelocity2, xx._properties.currentVelocity2 = Hx.getFactor(), xx._properties.currentVelocityGradient = Ex), xx._properties.directionScale *= (0, Px.j)(xx._properties.currentVelocity1, xx._properties.currentVelocity2, Kx)
      }))
    }

    function vE(xx, Ex) {
      Kx.i.GetCurrentGradient(Ex._ratio, Ex._limitVelocityGradients, ((Hx, Kx, rx) => {
        Hx !== xx._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocity2, xx._properties.currentLimitVelocity2 = Kx.getFactor(), xx._properties.currentLimitVelocityGradient = Hx);
        const vx = (0, Px.j)(xx._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2, rx);
        xx.direction.length() > vx && xx.direction.scaleInPlace(Ex.limitVelocityDamping)
      }))
    }

    function BE(xx) {
      xx.direction.scaleToRef(xx._properties.directionScale, xx._properties.scaledDirection)
    }

    function oE(xx, Ex) {
      Ex.particleEmitterType.startPositionFunction(Ex._emitterWorldMatrix, xx.position, xx, Ex.isLocal)
    }

    function fE(xx, Ex) {
      Ex.startPositionFunction(Ex._emitterWorldMatrix, xx.position, xx, Ex.isLocal)
    }

    function cE(xx, Ex) {
      xx._properties.localPosition ? xx._properties.localPosition.bC(xx.position) : xx._properties.localPosition = xx.position.clone(), vx.m.TransformCoordinatesToRef(xx._properties.localPosition, Ex._emitterWorldMatrix, xx.position)
    }

    function TE(xx, Ex) {
      Ex.isLocal && xx._properties.localPosition ? (xx._properties.localPosition.addInPlace(xx._properties.scaledDirection), vx.m.TransformCoordinatesToRef(xx._properties.localPosition, Ex._emitterWorldMatrix, xx.position)) : xx.position.addInPlace(xx._properties.scaledDirection)
    }

    function pE(xx, Ex) {
      xx._properties.currentDragGradient = Ex._dragGradients[0], xx._properties.currentDrag1 = xx._properties.currentDragGradient.getFactor(), Ex._dragGradients.length > 1 ? xx._properties.currentDrag2 = Ex._dragGradients[1].getFactor() : xx._properties.currentDrag2 = xx._properties.currentDrag1
    }

    function hE(xx, Ex) {
      Kx.i.GetCurrentGradient(Ex._ratio, Ex._dragGradients, ((Ex, Hx, Kx) => {
        Ex !== xx._properties.currentDragGradient && (xx._properties.currentDrag1 = xx._properties.currentDrag2, xx._properties.currentDrag2 = Hx.getFactor(), xx._properties.currentDragGradient = Ex);
        const rx = (0, Px.j)(xx._properties.currentDrag1, xx._properties.currentDrag2, Kx);
        xx._properties.scaledDirection.scaleInPlace(1 - rx)
      }))
    }

    function PE(xx, Ex) {
      xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.jHx(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2.jHx(Math.random(), Math.random(), Math.random())) : (xx._properties.randomNoiseCoordinates1 = new vx.m(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2 = new vx.m(Math.random(), Math.random(), Math.random()))
    }

    function ZE(xx, Ex) {
      const Hx = Ex._noiseTextureData,
        Kx = Ex._noiseTextureSize;
      if (Hx && Kx && xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2) {
        const rx = Ex._fetchR(xx._properties.randomNoiseCoordinates1.x, xx._properties.randomNoiseCoordinates1.y, Kx.width, Kx.height, Hx),
          Bx = Ex._fetchR(xx._properties.randomNoiseCoordinates1.z, xx._properties.randomNoiseCoordinates2.x, Kx.width, Kx.height, Hx),
          ox = Ex._fetchR(xx._properties.randomNoiseCoordinates2.y, xx._properties.randomNoiseCoordinates2.z, Kx.width, Kx.height, Hx),
          fx = vx.h.bD[0],
          cx = vx.h.bD[1];
        fx.jHx((2 * rx - 1) * Ex.noiseStrength.x, (2 * Bx - 1) * Ex.noiseStrength.y, (2 * ox - 1) * Ex.noiseStrength.z), fx.scaleToRef(Ex._tempScaledUpdateSpeed, cx), xx.direction.addInPlace(cx)
      }
    }

    function jE(xx, Ex) {
      Ex.gravity.scaleToRef(Ex._tempScaledUpdateSpeed, Ex._scaledGravity), xx.direction.addInPlace(Ex._scaledGravity)
    }

    function YE(xx, Ex) {
      xx.size = (0, Px.p)(Ex.minSize, Ex.maxSize), xx.scale.jHx((0, Px.p)(Ex.minScaleX, Ex.maxScaleX), (0, Px.p)(Ex.minScaleY, Ex.maxScaleY))
    }

    function SE(xx, Ex) {
      xx._properties.currentSizeGradient = Ex._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, Ex._sizeGradients.length > 1 ? xx._properties.currentSize2 = Ex._sizeGradients[1].getFactor() : xx._properties.currentSize2 = xx._properties.currentSize1, xx.scale.jHx((0, Px.p)(Ex.minScaleX, Ex.maxScaleX), (0, Px.p)(Ex.minScaleY, Ex.maxScaleY))
    }

    function dE(xx, Ex) {
      const Hx = Ex._actualFrame / Ex.targetStopDuration;
      Kx.i.GetCurrentGradient(Hx, Ex._startSizeGradients, ((Hx, Kx, rx) => {
        Hx !== Ex._currentStartSizeGradient && (Ex._currentStartSize1 = Ex._currentStartSize2, Ex._currentStartSize2 = Kx.getFactor(), Ex._currentStartSizeGradient = Hx);
        const vx = (0, Px.j)(Ex._currentStartSize1, Ex._currentStartSize2, rx);
        xx.scale.scaleInPlace(vx)
      }))
    }

    function GE(xx, Ex) {
      Kx.i.GetCurrentGradient(Ex._ratio, Ex._sizeGradients, ((Ex, Hx, Kx) => {
        Ex !== xx._properties.currentSizeGradient && (xx._properties.currentSize1 = xx._properties.currentSize2, xx._properties.currentSize2 = Hx.getFactor(), xx._properties.currentSizeGradient = Ex), xx.size = (0, Px.j)(xx._properties.currentSize1, xx._properties.currentSize2, Kx)
      }))
    }

    function uE(xx, Ex) {
      xx.remapData = new vx.o(0, 1, 0, 1)
    }

    function aE(xx, Ex) {
      Ex._colorRemapGradients && Ex._colorRemapGradients.length > 0 && Kx.i.GetCurrentGradient(Ex._ratio, Ex._colorRemapGradients, ((Ex, Hx, Kx) => {
        const rx = (0, Px.j)(Ex.factor1, Hx.factor1, Kx),
          vx = (0, Px.j)(Ex.factor2, Hx.factor2, Kx);
        xx.remapData.x = rx, xx.remapData.y = vx - rx
      })), Ex._alphaRemapGradients && Ex._alphaRemapGradients.length > 0 && Kx.i.GetCurrentGradient(Ex._ratio, Ex._alphaRemapGradients, ((Ex, Hx, Kx) => {
        const rx = (0, Px.j)(Ex.factor1, Hx.factor1, Kx),
          vx = (0, Px.j)(Ex.factor2, Hx.factor2, Kx);
        xx.remapData.z = rx, xx.remapData.w = vx - rx
      }))
    }

    function RE(xx, Ex) {
      const Hx = (0, Px.b)(Ex._actualFrame / Ex.targetStopDuration);
      Kx.i.GetCurrentGradient(Hx, Ex._lifeTimeGradients, ((Ex, Kx) => {
        const rx = Ex,
          vx = Kx,
          Bx = rx.getFactor(),
          ox = vx.getFactor(),
          fx = (Hx - rx.gradient) / (vx.gradient - rx.gradient);
        xx.lifeTime = (0, Px.j)(Bx, ox, fx)
      })), Ex._emitPower = (0, Px.p)(Ex.minEmitPower, Ex.maxEmitPower)
    }

    function tE(xx, Ex) {
      xx.lifeTime = (0, Px.p)(Ex.minLifeTime, Ex.maxLifeTime), Ex._emitPower = (0, Px.p)(Ex.minEmitPower, Ex.maxEmitPower)
    }

    function AE(xx, Ex) {
      0 === Ex._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.bC(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(Ex._emitPower)), xx.direction.addInPlace(Ex._inheritedVelocityOffset)
    }

    function bE(xx, Ex) {
      xx.angularSpeed = (0, Px.p)(Ex.minAngularSpeed, Ex.maxAngularSpeed), xx.angle = (0, Px.p)(Ex.minInitialRotation, Ex.maxInitialRotation)
    }

    function QE(xx, Ex) {
      xx._properties.currentAngularSpeedGradient = Ex._angularSpeedGradients[0], xx.angularSpeed = xx._properties.currentAngularSpeedGradient.getFactor(), xx._properties.currentAngularSpeed1 = xx.angularSpeed, Ex._angularSpeedGradients.length > 1 ? xx._properties.currentAngularSpeed2 = Ex._angularSpeedGradients[1].getFactor() : xx._properties.currentAngularSpeed2 = xx._properties.currentAngularSpeed1, xx.angle = (0, Px.p)(Ex.minInitialRotation, Ex.maxInitialRotation)
    }

    function nE(xx, Ex) {
      xx._properties.initialStartSpriteCellId = Ex.startSpriteCellID, xx._properties.initialEndSpriteCellId = Ex.endSpriteCellID, xx._properties.initialSpriteCellLoop = Ex.spriteCellLoop
    }

    function wE(xx, Ex) {
      xx.previousItem = Ex.previousItem, xx.nextItem = Ex, Ex.previousItem && (Ex.previousItem.nextItem = xx), Ex.previousItem = xx
    }

    function DE(xx, Ex) {
      xx.previousItem = Ex, xx.nextItem = Ex.nextItem, Ex.nextItem && (Ex.nextItem.previousItem = xx), Ex.nextItem = xx
    }

    function FE(xx) {
      xx.previousItem && (xx.previousItem.nextItem = xx.nextItem), xx.nextItem && (xx.nextItem.previousItem = xx.previousItem)
    }
    var XE = Hx(41930);
    class qE extends tx {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(xx) {
        this._startDirectionFunction !== xx && (this._startDirectionFunction = xx, this._directionCreation.process = xx ? EE : xE)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(xx) {
        this._startPositionFunction !== xx && (this._startPositionFunction = xx, this._positionCreation.process = xx ? fE : oE)
      }
      set onDispose(xx) {
        this._onDisposeObserver && this.h_.remove(this._onDisposeObserver), this._onDisposeObserver = this.h_.add(xx)
      }
      get JC() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(xx) {
        this._useRampGradients !== xx && (this._useRampGradients = xx, this._resetEffect(), xx ? (this._rampCreation = {
          process: uE,
          previousItem: null,
          nextItem: null
        }, DE(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: aE,
          previousItem: null,
          nextItem: null
        }, DE(this._remapGradientProcessing, this._gravityProcessing))) : (FE(this._rampCreation), FE(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(xx) {
        this._isLocal !== xx && (this._isLocal = xx, xx ? (this._isLocalCreation = {
          process: cE,
          previousItem: null,
          nextItem: null
        }, DE(this._isLocalCreation, this._positionCreation)) : FE(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx, xx ? (this._sheetCreation = {
          process: nE,
          previousItem: null,
          nextItem: null
        }, DE(this._sheetCreation, this._colorDeadCreation)) : FE(this._sheetCreation), this._reset())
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx] ?? this._customWrappers[0]
      }
      setCustomEffect(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Ex] = new Jx.c(this._engine), this._customWrappers[Ex].effect = xx, this._customWrappers[Ex].drawContext && (this._customWrappers[Ex].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new rx.b), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(xx) {
        if (this.noiseTexture !== xx) {
          if (this._noiseTexture = xx, !xx) return FE(this._noiseCreation), void FE(this._noiseProcessing);
          this._noiseCreation = {
            process: PE,
            previousItem: null,
            nextItem: null
          }, DE(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: ZE,
            previousItem: null,
            nextItem: null
          }, DE(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        kx || (kx = !0, qx(Ux.g, yx)), (0, Mx.b)(), super(xx), this._emitterInverseWorldMatrix = vx.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new vx.m, this.h_ = new rx.b, this.onStoppedObservable = new rx.b, this.onStartedObservable = new rx.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Tx.h(0, 0, 0, 0), this._colorDiff = new Tx.h(0, 0, 0, 0), this._scaledGravity = vx.m.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = xx => {}, this.recycleParticle = xx => {
          const Ex = this._particles.pop();
          Ex !== xx && Ex.copyTo(xx), Ex.metadata = null, this._stockParticles.push(Ex)
        }, this._createParticle = () => {
          let xx;
          return 0 !== this._stockParticles.length ? (xx = this._stockParticles.pop(), xx._reset()) : xx = new bx(this), this._prepareParticle(xx), xx
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Ex, this._epsilon = ox, Hx && "Scene" !== Hx.getClassName() ? (this._engine = Hx, this.defaultProjectionMatrix = vx.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Hx || fx.c.LastCreatedScene, this._engine = this._scene.bS(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.mD.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: tE,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: oE,
          previousItem: null,
          nextItem: null
        }, DE(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: xE,
          previousItem: null,
          nextItem: null
        }, DE(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: AE,
          previousItem: null,
          nextItem: null
        }, DE(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: YE,
          previousItem: null,
          nextItem: null
        }, DE(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: bE,
          previousItem: null,
          nextItem: null
        }, DE(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Ox,
          previousItem: null,
          nextItem: null
        }, DE(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Wx,
          previousItem: null,
          nextItem: null
        }, DE(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, cx || (this._colorProcessing = {
          process: Nx,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sx,
          previousItem: null,
          nextItem: null
        }, DE(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: BE,
          previousItem: null,
          nextItem: null
        }, DE(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: TE,
          previousItem: null,
          nextItem: null
        }, DE(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: jE,
          previousItem: null,
          nextItem: null
        }, DE(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Bx, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Jx.c(this._engine)
        }, this._customWrappers[0].effect = Kx, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new px.e, this.updateFunction = xx => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((xx => {
            this._noiseTextureData = xx
          })));
          const Ex = xx === this._particles;
          for (let Hx = 0; Hx < xx.length; Hx++) {
            const Kx = xx[Hx];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const rx = Kx.age;
            if (Kx.age += this._tempScaledUpdateSpeed, Kx.age > Kx.lifeTime) {
              const xx = Kx.age - rx,
                Ex = Kx.lifeTime - rx;
              this._tempScaledUpdateSpeed = Ex * this._tempScaledUpdateSpeed / xx, Kx.age = Kx.lifeTime
            }
            this._ratio = Kx.age / Kx.lifeTime, Kx._properties.directionScale = this._tempScaledUpdateSpeed;
            let vx = this._updateQueueStart;
            for (; vx;) vx.process(Kx, this), vx = vx.nextItem;
            if (this._isAnimationSheetEnabled && !cx && Kx.updateCellIndex(), Kx._inheritParticleInfoToSubEmitters(), Kx.age >= Kx.lifeTime) {
              if (this._emitFromParticle(Kx), Kx._properties.attachedSubEmitters) {
                for (const xx of Kx._properties.attachedSubEmitters) xx.particleSystem.disposeOnStop = !0, xx.particleSystem.stop();
                Kx._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Kx), Ex && Hx--
            } else;
          }
        }
      }
      serialize(xx) {
        throw new Error("Method not implemented.")
      }
      clone(xx, Ex) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = RE : this._lifeTimeCreation.process = tE
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: dE,
          previousItem: null,
          nextItem: null
        }, DE(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (FE(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this.targetStopDuration !== xx && (this._targetStopDuration = xx, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(xx, Ex, Hx) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, xx, Ex, Hx), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(xx) {
        return this._removeFactorGradient(this._lifeTimeGradients, xx), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(xx, Ex, Hx) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = SE, this._sizeGradientProcessing = {
          process: GE,
          previousItem: null,
          nextItem: null
        }, wE(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, xx, Ex, Hx), this
      }
      removeSizeGradient(xx) {
        return this._removeFactorGradient(this._sizeGradients, xx), 0 === this._sizeGradients?.length && (FE(this._sizeGradientProcessing), this._sizeCreation.process = YE), this
      }
      addColorRemapGradient(xx, Ex, Hx) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, xx, Ex, Hx), this
      }
      removeColorRemapGradient(xx) {
        return this._removeFactorGradient(this._colorRemapGradients, xx), this
      }
      addAlphaRemapGradient(xx, Ex, Hx) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, xx, Ex, Hx), this
      }
      removeAlphaRemapGradient(xx) {
        return this._removeFactorGradient(this._alphaRemapGradients, xx), this
      }
      addAngularSpeedGradient(xx, Ex, Hx) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = QE, this._angularSpeedGradientProcessing = {
          process: Cx,
          previousItem: null,
          nextItem: null
        }, wE(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, xx, Ex, Hx), this
      }
      removeAngularSpeedGradient(xx) {
        return this._removeFactorGradient(this._angularSpeedGradients, xx), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = bE, FE(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(xx, Ex, Hx) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: HE,
          previousItem: null,
          nextItem: null
        }, DE(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: rE,
          previousItem: null,
          nextItem: null
        }, wE(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, xx, Ex, Hx), this
      }
      removeVelocityGradient(xx) {
        return this._removeFactorGradient(this._velocityGradients, xx), 0 === this._velocityGradients?.length && (FE(this._velocityCreation), FE(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(xx, Ex, Hx) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: KE,
          previousItem: null,
          nextItem: null
        }, DE(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: vE,
          previousItem: null,
          nextItem: null
        }, DE(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, xx, Ex, Hx), this
      }
      removeLimitVelocityGradient(xx) {
        return this._removeFactorGradient(this._limitVelocityGradients, xx), 0 === this._limitVelocityGradients?.length && (FE(this._limitVelocityCreation), FE(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(xx, Ex, Hx) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: pE,
          previousItem: null,
          nextItem: null
        }, wE(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: hE,
          previousItem: null,
          nextItem: null
        }, wE(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, xx, Ex, Hx), this
      }
      removeDragGradient(xx) {
        return this._removeFactorGradient(this._dragGradients, xx), 0 === this._dragGradients?.length && (FE(this._dragCreation), FE(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(xx, Ex, Hx) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, xx, Ex, Hx), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(xx) {
        return this._removeFactorGradient(this._startSizeGradients, xx), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const xx = new Uint8Array(4 * this._rawTextureWidth),
          Ex = Tx.p.Color3[0];
        for (let Hx = 0; Hx < this._rawTextureWidth; Hx++) {
          const rx = Hx / this._rawTextureWidth;
          Kx.i.GetCurrentGradient(rx, this._rampGradients, ((Kx, rx, vx) => {
            Tx.e.LerpToRef(Kx.color, rx.color, vx, Ex), xx[4 * Hx] = 255 * Ex.r, xx[4 * Hx + 1] = 255 * Ex.g, xx[4 * Hx + 2] = 255 * Ex.b, xx[4 * Hx + 3] = 255
          }))
        }
        this._rampGradientsTexture = ox.c.CreateRGBATexture(xx, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((xx, Ex) => xx.gradient < Ex.gradient ? -1 : xx.gradient > Ex.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(xx, Ex) {
        this._rampGradients || (this._rampGradients = []);
        const Hx = new Kx.e(xx, Ex);
        return this._rampGradients.push(Hx), this._syncRampGradientTexture(), this
      }
      removeRampGradient(xx) {
        return this._removeGradientAndTexture(xx, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(xx, Ex, Hx) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ix, this._colorProcessing.process = zx);
        const rx = new Kx.d(xx, Ex, Hx);
        return this._colorGradients.push(rx), this._colorGradients.sort(((xx, Ex) => xx.gradient < Ex.gradient ? -1 : xx.gradient > Ex.gradient ? 1 : 0)), this
      }
      removeColorGradient(xx) {
        if (!this._colorGradients) return this;
        let Ex = 0;
        for (const Hx of this._colorGradients) {
          if (Hx.gradient === xx) {
            this._colorGradients.splice(Ex, 1);
            break
          }
          Ex++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Ox, this._colorProcessing.process = Nx), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const xx of this._drawWrappers)
            if (xx)
              for (const Ex of xx) Ex?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(xx, Ex, Hx, Kx, rx) {
        return rx[4 * (((xx = .5 * Math.abs(xx) + .5) * Hx % Hx | 0) + ((Ex = .5 * Math.abs(Ex) + .5) * Kx % Kx | 0) * Hx)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const xx = this._engine,
          Ex = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Ex), this._vertexBuffer = new Bx.d(xx, this._vertexData, !0, Ex);
        let Hx = 0;
        const Kx = this._vertexBuffer.createVertexBuffer(Bx.m.PositionKind, Hx, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Bx.m.PositionKind] = Kx, Hx += 3;
        const rx = this._vertexBuffer.createVertexBuffer(Bx.m.ColorKind, Hx, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Bx.m.ColorKind] = rx, Hx += 4;
        const vx = this._vertexBuffer.createVertexBuffer("angle", Hx, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = vx, Hx += 1;
        const ox = this._vertexBuffer.createVertexBuffer("size", Hx, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = ox, Hx += 2, this._isAnimationSheetEnabled) {
          const xx = this._vertexBuffer.createVertexBuffer("cellIndex", Hx, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = xx, Hx += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const xx = this._vertexBuffer.createVertexBuffer("direction", Hx, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = xx, Hx += 3
        }
        if (this._useRampGradients) {
          const xx = this._vertexBuffer.createVertexBuffer("remapData", Hx, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = xx, Hx += 4
        }
        let fx;
        if (this._useInstancing) {
          const Ex = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Bx.d(xx, Ex, !1, 2), fx = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else fx = this._vertexBuffer.createVertexBuffer("offset", Hx, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = fx, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const xx = [],
          Ex = [];
        let Hx = 0;
        for (let Kx = 0; Kx < this._capacity; Kx++) xx.push(Hx), xx.push(Hx + 1), xx.push(Hx + 2), xx.push(Hx), xx.push(Hx + 2), xx.push(Hx + 3), Ex.push(Hx, Hx + 1, Hx + 1, Hx + 2, Hx + 2, Hx + 3, Hx + 3, Hx, Hx, Hx + 3), Hx += 4;
        this._indexBuffer = this._engine.createIndexBuffer(xx), this._linesIndexBuffer = this._engine.createIndexBuffer(Ex)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (xx) return this.startDelay = xx, void setTimeout((() => {
          this.start(0)
        }), xx);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const xx = this.noiseTexture;
          if (xx && xx.onGeneratedObservable) xx.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Ex = 0; Ex < this.preWarmCycles; Ex++) this.animate(!0), xx.render()
            }))
          }));
          else
            for (let Ex = 0; Ex < this.preWarmCycles; Ex++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(xx))
      }
      _postStop(xx) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(xx, Ex, Hx, Kx) {
        let rx = xx * this._vertexBufferSize;
        const Bx = vx.h.bD[0].bC(this._scene?.floatingOriginOffset || vx.m.ZeroReadOnly);
        if (this._vertexData[rx++] = Ex.position.x + this.worldOffset.x - Bx.x, this._vertexData[rx++] = Ex.position.y + this.worldOffset.y - Bx.y, this._vertexData[rx++] = Ex.position.z + this.worldOffset.z - Bx.z, this._vertexData[rx++] = Ex.color.r, this._vertexData[rx++] = Ex.color.g, this._vertexData[rx++] = Ex.color.b, this._vertexData[rx++] = Ex.color.a, this._vertexData[rx++] = Ex.angle, this._vertexData[rx++] = Ex.scale.x * Ex.size, this._vertexData[rx++] = Ex.scale.y * Ex.size, this._isAnimationSheetEnabled && (this._vertexData[rx++] = Ex.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[rx++] = Ex.direction.x, this._vertexData[rx++] = Ex.direction.y, this._vertexData[rx++] = Ex.direction.z);
        else if (Ex._properties.initialDirection) {
          let xx = Ex._properties.initialDirection;
          this.isLocal && (vx.m.TransformNormalToRef(xx, this._emitterWorldMatrix, vx.h.bD[0]), xx = vx.h.bD[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[rx++] = xx.x, this._vertexData[rx++] = xx.y, this._vertexData[rx++] = xx.z
        } else {
          let xx = Ex.direction;
          this.isLocal && (vx.m.TransformNormalToRef(xx, this._emitterWorldMatrix, vx.h.bD[0]), xx = vx.h.bD[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[rx++] = xx.x, this._vertexData[rx++] = xx.y, this._vertexData[rx++] = xx.z
        }
        this._useRampGradients && Ex.remapData && (this._vertexData[rx++] = Ex.remapData.x, this._vertexData[rx++] = Ex.remapData.y, this._vertexData[rx++] = Ex.remapData.z, this._vertexData[rx++] = Ex.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Hx ? Hx = this._epsilon : 1 === Hx && (Hx = 1 - this._epsilon), 0 === Kx ? Kx = this._epsilon : 1 === Kx && (Kx = 1 - this._epsilon)), this._vertexData[rx++] = Hx, this._vertexData[rx] = Kx)
      }
      _prepareParticle(xx) {}
      _createNewOnes(xx) {
        let Ex;
        for (let Hx = 0; Hx < xx && this._particles.length !== this._capacity; Hx++) {
          Ex = this._createParticle(), this._particles.push(Ex);
          let xx = this._createQueueStart;
          for (; xx;) xx.process(Ex, this), xx = xx.nextItem;
          Ex._inheritParticleInfoToSubEmitters()
        }
      }
      _update(xx) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const xx = this.emitter;
          this._emitterWorldMatrix = xx.getWorldMatrix()
        } else {
          const xx = this.emitter;
          this._emitterWorldMatrix = vx.c.Translation(xx.x, xx.y, xx.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(xx)
      }
      static _GetAttributeNamesOrOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = [Bx.m.PositionKind, Bx.m.ColorKind, "angle", "offset", "size"];
        return xx && Kx.push("cellIndex"), Ex || Kx.push("direction"), Hx && Kx.push("remapData"), Kx
      }
      static _GetEffectCreationOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, ex.d)(Kx), xx && Kx.push("particlesInfos"), Ex && Kx.push("logarithmicDepthConstant"), Hx && (Kx.push("vFogInfos"), Kx.push("vFogColor")), Kx
      }
      fillDefines(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, ex.m)(this, this._scene, xx), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && xx.push("#define FOG")), this._isAnimationSheetEnabled && xx.push("#define ANIMATESHEET"), this.useLogarithmicDepth && xx.push("#define LOGARITHMICDEPTH"), Ex === tx.BLENDMODE_MULTIPLY && xx.push("#define BLENDMULTIPLYMODE"), this.isLocal && xx.push("#define LOCAL"), this._useRampGradients && xx.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (xx.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            xx.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            xx.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && xx.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            xx.push("#define BILLBOARDMODE_ALL")
        }
        Hx && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), xx.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(xx, Ex, Hx) {
        Ex.push(...qE._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), xx.push(...qE._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Hx.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Lx.f)(xx, this._imageProcessingConfigurationDefines), (0, Lx.c)(Hx, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(xx) {
        var Ex;
        const Hx = this._getCustomDrawWrapper(xx);
        if (Hx?.effect) return Hx;
        const Kx = [];
        this.fillDefines(Kx, xx);
        const vx = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Bx = XE.b._PrepareStringDefines(vx, Kx),
          ox = Bx ? XE.b.GetConfiguration(vx) : void 0;
        let fx = this._drawWrappers[vx];
        fx || (fx = this._drawWrappers[vx] = [], 0 === vx || this._renderPassObserver || (this._renderPassObserver = ((Ex = this._engine)._onReleaseRenderPassObservable ?? (Ex._onReleaseRenderPassObservable = new rx.b)).add((xx => {
          const Ex = this._drawWrappers[xx];
          if (Ex) {
            for (const xx of Ex) xx?.dispose();
            delete this._drawWrappers[xx]
          }
        }))));
        let cx = fx[xx];
        cx || (cx = new Jx.c(this._engine), cx.drawContext && (cx.drawContext.useInstancing = this._useInstancing), fx[xx] = cx);
        const Tx = Kx.join("\n");
        if (cx.defines !== Tx) {
          const xx = [],
            Ex = [],
            Hx = [];
          this.fillUniformsAttributesAndSamplerNames(Ex, xx, Hx), Bx && (Ex.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== ox?.defines.PREPASS_LOCAL_POSITION_INDEX && Ex.push("inverseEmitterWM", "geometryWorldOffset")), cx.setEffect(this._engine.createEffect("particles", {
            attributes: xx,
            uniformsNames: Ex,
            samplers: Hx,
            defines: Tx,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Bx,
            indexParameters: Bx ? {
              buffersCount: ox?._mrtCount ?? 0
            } : void 0
          }, this._engine), Tx)
        }
        return cx
      }
      _bindGeometryRendering(xx) {
        const Ex = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Hx = XE.b.GetConfiguration(Ex);
        if (!Hx?._defines) return;
        xx.setFloat("objectId", 0), xx.setInt("meshBlendTag", 0);
        const Kx = this._scene?.activeCamera;
        if (xx.setFloat2("cameraInfo", Kx?.minZ ?? 0, Kx?.maxZ ?? 1), this.isLocal && void 0 !== Hx.defines.PREPASS_LOCAL_POSITION_INDEX) {
          xx.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Ex = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || vx.m.ZeroReadOnly, vx.h.bD[0]);
          xx.setVector3("geometryWorldOffset", Ex)
        }
      }
      animate() {
        let xx, Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Ex && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Ex ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) xx = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Ex = this._calculateEmitRate();
            xx = Ex * this._scaledUpdateSpeed | 0, this._newPartsExcess += Ex * this._scaledUpdateSpeed - xx
          }
          if (this._newPartsExcess > 1 && (xx += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? xx = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(xx), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Ex) {
            let xx = 0;
            for (let Ex = 0; Ex < this._particles.length; Ex++) {
              const Hx = this._particles[Ex];
              this._appendParticleVertices(xx, Hx), xx += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Ex = this._particles.length;
                Ex < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Ex * xx, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = Ex, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let xx = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Ex = this._actualFrame / this.targetStopDuration;
          Kx.i.GetCurrentGradient(Ex, this._emitRateGradients, ((Ex, Hx, Kx) => {
            Ex !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Hx.getFactor(), this._currentEmitRateGradient = Ex), xx = (0, Px.j)(this._currentEmitRate1, this._currentEmitRate2, Kx)
          }))
        }
        return xx
      }
      _appendParticleVertices(xx, Ex) {
        this._appendParticleVertex(xx++, Ex, 0, 0), this._useInstancing || (this._appendParticleVertex(xx++, Ex, 1, 0), this._appendParticleVertex(xx++, Ex, 1, 1), this._appendParticleVertex(xx, Ex, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !qE.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Hx.e(363).then((() => Hx(66674))), Hx.e(358).then((() => Hx(66683)))])) : await Promise.all([Hx.e(353).then((() => Hx(66687))), Promise.all([Hx.e(348), Hx.e(685)]).then((() => Hx(66690)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== tx.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(tx.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(tx.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(xx) {
        const Ex = this._getWrapper(xx),
          Hx = Ex.effect,
          Kx = this._engine;
        Kx.enableEffect(Ex);
        const rx = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Hx.setTexture("diffuseSampler", this.particleTexture), Hx.setMatrix("view", rx);
        const Bx = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Hx.setMatrix("projection", Bx), this._isAnimationSheetEnabled && this.particleTexture) {
          const xx = this.particleTexture.getBaseSize();
          Hx.setFloat3("particlesInfos", this.spriteCellWidth / xx.width, this.spriteCellHeight / xx.height, this.spriteCellWidth / xx.width)
        }
        if (Hx.setVector2("translationPivot", this.translationPivot), Hx.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const xx = this._scene.activeCamera;
          Hx.setVector3("eyePosition", xx.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Hx.setTexture("rampSampler", this._rampGradientsTexture));
        const ox = Hx.defines;
        this._scene && ((0, ex.g)(Hx, this, this._scene), this.applyFog && (0, mx.j)(this._scene, void 0, Hx)), ox.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (rx.invertToRef(vx.h.Matrix[0]), Hx.setMatrix("invView", vx.h.Matrix[0])), Hx._multiTarget && this._bindGeometryRendering(Hx), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Kx.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Hx) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Hx)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Kx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Hx) : Kx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Hx), this.useLogarithmicDepth && this._scene && (0, mx.q)(ox, Hx, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Hx), this._setEngineBasedOnBlendMode(xx), Hx._multiTarget && XE.b._BindZeroAlphaDiscard(Kx, Hx);
        let fx = !1;
        try {
          XE.b._BindAttachmentsForEffect(Kx, Hx) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Hx), this._useInstancing ? this._scene?.forceWireframe ? Kx.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Kx.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Kx.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Kx.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), fx = !0)
        } finally {
          XE.b._RestoreAttachments(Kx)
        }
        return fx ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const xx = this._engine;
        let Ex;
        return xx.setState && (xx.setState(!1), this.forceDepthWrite && xx.setDepthWrite(!0)), Ex = this.blendMode === tx.BLENDMODE_MULTIPLYADD ? this._render(tx.BLENDMODE_MULTIPLY) + this._render(tx.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Ex
      }
      _onDispose() {}
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), xx && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), xx && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Ex, Hx), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const xx = this._scene.mD.indexOf(this);
          xx > -1 && this._scene.mD.splice(xx, 1), this._scene._activeParticleSystems.dispose()
        }
        this.h_.notifyObservers(this), this.h_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    qE.ForceGLSL = !1;
    var gE, VE = Hx(41552);
    ! function(xx) {
      xx[xx.ATTACHED = 0] = "ATTACHED", xx[xx.END = 1] = "END"
    }(gE || (gE = {}));
    class IE {
      constructor(xx) {
        if (this.particleSystem = xx, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !xx.emitter || !xx.emitter.dispose) {
          const Ex = (0, VE.d)("BABYLON.AbstractMesh");
          xx.emitter = new Ex("SubemitterSystemEmitter", xx.r_()), xx._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let xx = this.particleSystem.emitter;
        if (xx) {
          if (xx instanceof vx.m) xx = xx.clone();
          else if (-1 !== xx.getClassName().indexOf("Mesh")) {
            xx = new((0, VE.d)("BABYLON.Mesh"))("", xx.r_()), xx.isVisible = !1
          }
        } else xx = new vx.m;
        const Ex = new IE(this.particleSystem.clone(this.particleSystem.name, xx));
        return Ex.particleSystem.name += "Clone", Ex.type = this.type, Ex.inheritDirection = this.inheritDirection, Ex.inheritedVelocityAmount = this.inheritedVelocityAmount, Ex.particleSystem._disposeEmitterOnDispose = !0, Ex.particleSystem.disposeOnStop = !0, Ex
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = {};
        return Ex.type = this.type, Ex.inheritDirection = this.inheritDirection, Ex.inheritedVelocityAmount = this.inheritedVelocityAmount, Ex.particleSystem = this.particleSystem.serialize(xx), Ex
      }
      static _ParseParticleSystem(xx, Ex, Hx) {
        throw (0, lx.j)("ParseParticle")
      }
      static Parse(xx, Ex, Hx) {
        const Kx = xx.particleSystem,
          rx = new IE(IE._ParseParticleSystem(Kx, Ex, Hx, !0));
        return rx.type = xx.type, rx.inheritDirection = xx.inheritDirection, rx.inheritedVelocityAmount = xx.inheritedVelocityAmount, rx.particleSystem._isSubEmitter = !0, rx
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var lE = Hx(41448),
      yE = Hx(41586);
    const UE = () => {};
    class kE {
      constructor() {
        this.particlePositionGenerator = UE, this.particleDestinationGenerator = UE, this.particleDirectionGenerator = UE
      }
      startDirectionFunction(xx, Ex, Hx, Kx) {
        const rx = vx.h.bD[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== UE) this.particleDirectionGenerator(-1, Hx, rx);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== UE) {
          this.particleDestinationGenerator(-1, Hx, rx);
          const xx = vx.h.bD[1];
          rx.subtractToRef(Hx.position, xx), xx.scaleToRef(1 / Hx.lifeTime, rx)
        } else rx.set(0, 0, 0);
        Kx ? Ex.bC(rx) : vx.m.TransformNormalToRef(rx, xx, Ex)
      }
      startPositionFunction(xx, Ex, Hx, Kx) {
        const rx = vx.h.bD[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== UE ? this.particlePositionGenerator(-1, Hx, rx) : rx.set(0, 0, 0), Kx ? Ex.bC(rx) : vx.m.TransformCoordinatesToRef(rx, xx, Ex)
      }
      clone() {
        const xx = new kE;
        return hx.e.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {}
      buildUniformLayout(xx) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.particlePositionGenerator = this.particlePositionGenerator, xx.particleDestinationGenerator = this.particleDestinationGenerator, xx
      }
      parse(xx) {
        xx.particlePositionGenerator && (this.particlePositionGenerator = xx.particlePositionGenerator), xx.particleDestinationGenerator && (this.particleDestinationGenerator = xx.particleDestinationGenerator)
      }
    }
    const ME = vx.m.Zero(),
      JE = vx.m.Zero(),
      eE = vx.m.Zero();
    class mE {
      constructor() {
        this.strength = 0, this.position = vx.m.Zero()
      }
      _processParticle(xx, Ex) {
        this.position.subtractToRef(xx.position, ME);
        const Hx = ME.lengthSquared() + 1;
        ME.normalize().scaleToRef(this.strength / Hx, JE), JE.scaleToRef(Ex._tempScaledUpdateSpeed, eE), xx.direction.addInPlace(eE)
      }
      serialize() {
        return {
          position: this.position.THx(),
          strength: this.strength
        }
      }
    }
    const LE = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class OE extends qE {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = xx => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Ex = Math.floor(Math.random() * this._subEmitters.length);
          for (const Hx of this._subEmitters[Ex])
            if (1 === Hx.type) {
              const Ex = Hx.clone();
              xx._inheritParticleInfoToSubEmitter(Ex), Ex.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Ex.particleSystem), Ex.particleSystem.start()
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
      set flowMap(xx) {
        this._flowMap !== xx && (this._flowMap = xx, this._flowMapUpdate && (FE(this._flowMapUpdate), this._flowMapUpdate = null), xx && (this._flowMapUpdate = {
          process: xx => {
            const Ex = this.r_()?.getTransformMatrix();
            this._flowMap._processParticle(xx, this.flowMapStrength * this._tempScaledUpdateSpeed, Ex)
          },
          previousItem: null,
          nextItem: null
        }, DE(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(xx) {
        super.addAttractor(xx), 1 === this._attractors.length && (this._attractorUpdate = {
          process: xx => {
            for (const Ex of this._attractors) Ex._processParticle(xx, this)
          },
          previousItem: null,
          nextItem: null
        }, DE(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(xx) {
        super.removeAttractor(xx), 0 === this._attractors.length && this._attractorUpdate && FE(this._attractorUpdate)
      }
      start() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(xx)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const xx of this.subEmitters) xx instanceof OE ? this._subEmitters.push([new IE(xx)]) : xx instanceof IE ? this._subEmitters.push([xx]) : xx instanceof Array && this._subEmitters.push(xx)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const xx of this.activeSubSystems) xx.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const xx = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== xx && this._rootParticleSystem.activeSubSystems.splice(xx, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(xx) {
        xx && this._stopSubEmitters()
      }
      _prepareParticle(xx) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Ex = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          xx._properties.attachedSubEmitters = [];
          for (const Hx of Ex)
            if (0 === Hx.type) {
              const Ex = Hx.clone();
              xx._properties.attachedSubEmitters.push(Ex), Ex.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), xx && this.particles)
          for (const Hx of this.particles)
            if (Hx._properties.attachedSubEmitters)
              for (let xx = Hx._properties.attachedSubEmitters.length - 1; xx >= 0; xx -= 1) Hx._properties.attachedSubEmitters[xx].dispose();
        if (Ex && this.activeSubSystems)
          for (let Hx = this.activeSubSystems.length - 1; Hx >= 0; Hx -= 1) this.activeSubSystems[Hx].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let xx = 0; xx < this._subEmitters.length; xx++)
            for (const Ex of this._subEmitters[xx]) Ex.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(xx, Ex, Hx, Kx) {
        let rx;
        rx = Hx instanceof lE.d ? null : Hx;
        const Bx = (0, VE.d)("BABYLON.Texture");
        if (Bx && rx)
          if (xx.texture) Ex.particleTexture = Bx.Parse(xx.texture, rx, Kx);
          else if (xx.textureName) {
          const Hx = xx.textureSettings;
          if (Ex.particleTexture = new Bx(Kx + xx.textureName, rx, !1, void 0 === xx.invertY || xx.invertY, Hx ? Hx.samplingMode : void 0), Ex.particleTexture.name = xx.textureName, Hx) {
            const xx = Ex.particleTexture;
            for (const Ex of LE) void 0 !== Hx[Ex] && (xx[Ex] = Hx[Ex])
          }
        }
        if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && rx ? (Ex.emitter = rx.getLastMeshById(xx.emitterId), Ex.emitter || (Ex.emitter = vx.m.Zero())) : Ex.emitter = vx.m.FromArray(xx.emitter) : Ex.emitter = vx.m.Zero(), Ex.isLocal = !!xx.isLocal, void 0 !== xx.renderingGroupId && (Ex.renderingGroupId = xx.renderingGroupId), void 0 !== xx.isBillboardBased && (Ex.isBillboardBased = xx.isBillboardBased), void 0 !== xx.billboardMode && (Ex.billboardMode = xx.billboardMode), void 0 !== xx.useLogarithmicDepth && (Ex.useLogarithmicDepth = xx.useLogarithmicDepth), xx.animations) {
          for (let Hx = 0; Hx < xx.animations.length; Hx++) {
            const Kx = xx.animations[Hx],
              rx = (0, VE.d)("BABYLON.Animation");
            rx && Ex.animations.push(rx.Parse(Kx))
          }
          Ex.beginAnimationOnStart = xx.beginAnimationOnStart, Ex.beginAnimationFrom = xx.beginAnimationFrom, Ex.beginAnimationTo = xx.beginAnimationTo, Ex.beginAnimationLoop = xx.beginAnimationLoop
        }
        if (xx.autoAnimate && rx && rx.beginAnimation(Ex, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), Ex.startDelay = 0 | xx.startDelay, Ex.minAngularSpeed = xx.minAngularSpeed, Ex.maxAngularSpeed = xx.maxAngularSpeed, Ex.minSize = xx.minSize, Ex.maxSize = xx.maxSize, xx.minScaleX && (Ex.minScaleX = xx.minScaleX, Ex.maxScaleX = xx.maxScaleX, Ex.minScaleY = xx.minScaleY, Ex.maxScaleY = xx.maxScaleY), void 0 !== xx.preWarmCycles && (Ex.preWarmCycles = xx.preWarmCycles, Ex.preWarmStepOffset = xx.preWarmStepOffset), void 0 !== xx.minInitialRotation && (Ex.minInitialRotation = xx.minInitialRotation, Ex.maxInitialRotation = xx.maxInitialRotation), Ex.minLifeTime = xx.minLifeTime, Ex.maxLifeTime = xx.maxLifeTime, Ex.minEmitPower = xx.minEmitPower, Ex.maxEmitPower = xx.maxEmitPower, Ex.emitRate = xx.emitRate, Ex.gravity = vx.m.FromArray(xx.gravity), xx.noiseStrength && (Ex.noiseStrength = vx.m.FromArray(xx.noiseStrength)), Ex.color1 = Tx.h.FromArray(xx.color1), Ex.color2 = Tx.h.FromArray(xx.color2), Ex.colorDead = Tx.h.FromArray(xx.colorDead), Ex.updateSpeed = xx.updateSpeed, Ex.targetStopDuration = xx.targetStopDuration, Ex.blendMode = xx.blendMode, xx.colorGradients)
          for (const vx of xx.colorGradients) Ex.addColorGradient(vx.gradient, Tx.h.FromArray(vx.color1), vx.color2 ? Tx.h.FromArray(vx.color2) : void 0);
        if (xx.rampGradients) {
          for (const Hx of xx.rampGradients) Ex.addRampGradient(Hx.gradient, Tx.e.FromArray(Hx.color));
          Ex.useRampGradients = xx.useRampGradients
        }
        if (xx.colorRemapGradients)
          for (const vx of xx.colorRemapGradients) Ex.addColorRemapGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.alphaRemapGradients)
          for (const vx of xx.alphaRemapGradients) Ex.addAlphaRemapGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.sizeGradients)
          for (const vx of xx.sizeGradients) Ex.addSizeGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.angularSpeedGradients)
          for (const vx of xx.angularSpeedGradients) Ex.addAngularSpeedGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.velocityGradients)
          for (const vx of xx.velocityGradients) Ex.addVelocityGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.dragGradients)
          for (const vx of xx.dragGradients) Ex.addDragGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.emitRateGradients)
          for (const vx of xx.emitRateGradients) Ex.addEmitRateGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.startSizeGradients)
          for (const vx of xx.startSizeGradients) Ex.addStartSizeGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.lifeTimeGradients)
          for (const vx of xx.lifeTimeGradients) Ex.addLifeTimeGradient(vx.gradient, void 0 !== vx.factor1 ? vx.factor1 : vx.factor, vx.factor2);
        if (xx.limitVelocityGradients) {
          for (const Hx of xx.limitVelocityGradients) Ex.addLimitVelocityGradient(Hx.gradient, void 0 !== Hx.factor1 ? Hx.factor1 : Hx.factor, Hx.factor2);
          Ex.limitVelocityDamping = xx.limitVelocityDamping
        }
        if (xx.noiseTexture && rx) {
          const Hx = (0, VE.d)("BABYLON.ProceduralTexture");
          Ex.noiseTexture = Hx.Parse(xx.noiseTexture, rx, Kx)
        }
        let ox;
        if (xx.particleEmitterType) {
          switch (xx.particleEmitterType.type) {
            case "SphereParticleEmitter":
              ox = new Yx;
              break;
            case "SphereDirectedParticleEmitter":
              ox = new Sx;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              ox = new ux;
              break;
            case "ConeDirectedParticleEmitter":
              ox = new ax;
              break;
            case "CylinderParticleEmitter":
              ox = new dx;
              break;
            case "CylinderDirectedParticleEmitter":
              ox = new Gx;
              break;
            case "HemisphericParticleEmitter":
              ox = new jx;
              break;
            case "PointParticleEmitter":
              ox = new Zx;
              break;
            case "MeshParticleEmitter":
              ox = new Rx;
              break;
            case "CustomParticleEmitter":
              ox = new kE;
              break;
            default:
              ox = new px.e
          }
          ox.parse(xx.particleEmitterType, rx)
        } else ox = new px.e, ox.parse(xx, rx);
        Ex.particleEmitterType = ox, Ex.startSpriteCellID = xx.startSpriteCellID, Ex.endSpriteCellID = xx.endSpriteCellID, Ex.spriteCellLoop = xx.spriteCellLoop ?? !0, Ex.spriteCellWidth = xx.spriteCellWidth, Ex.spriteCellHeight = xx.spriteCellHeight, Ex.spriteCellChangeSpeed = xx.spriteCellChangeSpeed, Ex.spriteRandomStartCell = xx.spriteRandomStartCell, Ex.disposeOnStop = xx.disposeOnStop ?? !1, Ex.manualEmitCount = xx.manualEmitCount ?? -1
      }
      static Parse(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          rx = arguments.length > 4 ? arguments[4] : void 0;
        const Bx = xx.name;
        let ox, fx, cx = null,
          px = null;
        if (Ex instanceof lE.d ? ox = Ex : (fx = Ex, ox = fx.bS()), xx.customShader && (0, lx.d)(ox.createEffectForParticles)) {
          px = xx.customShader;
          const Ex = px.shaderOptions.defines.length > 0 ? px.shaderOptions.defines.join("\n") : "";
          cx = ox.createEffectForParticles(px.shaderPath.fragmentElement, px.shaderOptions.uniforms, px.shaderOptions.samplers, Ex)
        }
        const hx = new OE(Bx, rx || xx.capacity, Ex, cx, xx.isAnimationSheetEnabled);
        if (hx.customShader = px, hx._rootUrl = Hx, xx.id && (hx.id = xx.id), xx.subEmitters) {
          hx.subEmitters = [];
          for (const Kx of xx.subEmitters) {
            const xx = [];
            for (const rx of Kx) xx.push(IE.Parse(rx, Ex, Hx));
            hx.subEmitters.push(xx)
          }
        }
        if (xx.attractors)
          for (const Tx of xx.attractors) {
            const xx = new mE;
            xx.position = vx.m.FromArray(Tx.position), xx.strength = Tx.strength, hx.addAttractor(xx)
          }
        return OE._Parse(xx, hx, Ex, Hx), xx.textureMask && (hx.textureMask = Tx.h.FromArray(xx.textureMask)), xx.worldOffset && (hx.worldOffset = vx.m.FromArray(xx.worldOffset)), xx.preventAutoStart && (hx.preventAutoStart = xx.preventAutoStart), xx.metadata && (hx.metadata = xx.metadata), Kx || hx.preventAutoStart || hx.start(), hx
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = {};
        if (OE._Serialize(Ex, this, xx), Ex.textureMask = this.textureMask.THx(), Ex.customShader = this.customShader, Ex.preventAutoStart = this.preventAutoStart, Ex.worldOffset = this.worldOffset.THx(), this.metadata && (Ex.metadata = this.metadata), this.subEmitters) {
          Ex.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Hx of this._subEmitters) {
            const Kx = [];
            for (const Ex of Hx) Ex.particleSystem.doNotSerialize || Kx.push(Ex.serialize(xx));
            Ex.subEmitters.push(Kx)
          }
        }
        if (this._attractors && this._attractors.length) {
          Ex.attractors = [];
          for (const xx of this._attractors) Ex.attractors.push(xx.serialize())
        }
        return Ex
      }
      static _Serialize(xx, Ex, Hx) {
        if (xx.name = Ex.name, xx.id = Ex.id, xx.capacity = Ex.getCapacity(), xx.disposeOnStop = Ex.disposeOnStop, xx.manualEmitCount = Ex.manualEmitCount, Ex.emitter.position) {
          const Hx = Ex.emitter;
          xx.emitterId = Hx.id
        } else {
          const Hx = Ex.emitter;
          xx.emitter = Hx.THx()
        }
        if (Ex.particleEmitterType && (xx.particleEmitterType = Ex.particleEmitterType.serialize()), Ex.particleTexture)
          if (Hx) xx.texture = Ex.particleTexture.serialize();
          else {
            const Hx = Ex.particleTexture;
            xx.textureName = Ex.particleTexture.name, xx.invertY = !!Hx._invertY;
            const Kx = {};
            for (const xx of LE) Kx[xx] = Hx[xx];
            Kx.samplingMode = Hx.samplingMode, xx.textureSettings = Kx
          } xx.isLocal = Ex.isLocal, yE.b.AppendSerializedAnimations(Ex, xx), xx.beginAnimationOnStart = Ex.beginAnimationOnStart, xx.beginAnimationFrom = Ex.beginAnimationFrom, xx.beginAnimationTo = Ex.beginAnimationTo, xx.beginAnimationLoop = Ex.beginAnimationLoop, xx.startDelay = Ex.startDelay, xx.renderingGroupId = Ex.renderingGroupId, xx.isBillboardBased = Ex.isBillboardBased, xx.billboardMode = Ex.billboardMode, xx.minAngularSpeed = Ex.minAngularSpeed, xx.maxAngularSpeed = Ex.maxAngularSpeed, xx.minSize = Ex.minSize, xx.maxSize = Ex.maxSize, xx.minScaleX = Ex.minScaleX, xx.maxScaleX = Ex.maxScaleX, xx.minScaleY = Ex.minScaleY, xx.maxScaleY = Ex.maxScaleY, xx.minEmitPower = Ex.minEmitPower, xx.maxEmitPower = Ex.maxEmitPower, xx.minLifeTime = Ex.minLifeTime, xx.maxLifeTime = Ex.maxLifeTime, xx.emitRate = Ex.emitRate, xx.gravity = Ex.gravity.THx(), xx.noiseStrength = Ex.noiseStrength.THx(), xx.color1 = Ex.color1.THx(), xx.color2 = Ex.color2.THx(), xx.colorDead = Ex.colorDead.THx(), xx.updateSpeed = Ex.updateSpeed, xx.targetStopDuration = Ex.targetStopDuration, xx.blendMode = Ex.blendMode, xx.preWarmCycles = Ex.preWarmCycles, xx.preWarmStepOffset = Ex.preWarmStepOffset, xx.minInitialRotation = Ex.minInitialRotation, xx.maxInitialRotation = Ex.maxInitialRotation, xx.startSpriteCellID = Ex.startSpriteCellID, xx.spriteCellLoop = Ex.spriteCellLoop, xx.endSpriteCellID = Ex.endSpriteCellID, xx.spriteCellChangeSpeed = Ex.spriteCellChangeSpeed, xx.spriteCellWidth = Ex.spriteCellWidth, xx.spriteCellHeight = Ex.spriteCellHeight, xx.spriteRandomStartCell = Ex.spriteRandomStartCell, xx.isAnimationSheetEnabled = Ex.isAnimationSheetEnabled, xx.useLogarithmicDepth = Ex.useLogarithmicDepth;
        const Kx = Ex.getColorGradients();
        if (Kx) {
          xx.colorGradients = [];
          for (const Ex of Kx) {
            const Hx = {
              gradient: Ex.gradient,
              color1: Ex.color1.THx()
            };
            Ex.color2 ? Hx.color2 = Ex.color2.THx() : Hx.color2 = Ex.color1.THx(), xx.colorGradients.push(Hx)
          }
        }
        const rx = Ex.getRampGradients();
        if (rx) {
          xx.rampGradients = [];
          for (const Ex of rx) {
            const Hx = {
              gradient: Ex.gradient,
              color: Ex.color.THx()
            };
            xx.rampGradients.push(Hx)
          }
          xx.useRampGradients = Ex.useRampGradients
        }
        const vx = Ex.getColorRemapGradients();
        if (vx) {
          xx.colorRemapGradients = [];
          for (const Ex of vx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.colorRemapGradients.push(Hx)
          }
        }
        const Bx = Ex.getAlphaRemapGradients();
        if (Bx) {
          xx.alphaRemapGradients = [];
          for (const Ex of Bx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.alphaRemapGradients.push(Hx)
          }
        }
        const ox = Ex.getSizeGradients();
        if (ox) {
          xx.sizeGradients = [];
          for (const Ex of ox) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.sizeGradients.push(Hx)
          }
        }
        const fx = Ex.getAngularSpeedGradients();
        if (fx) {
          xx.angularSpeedGradients = [];
          for (const Ex of fx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.angularSpeedGradients.push(Hx)
          }
        }
        const cx = Ex.getVelocityGradients();
        if (cx) {
          xx.velocityGradients = [];
          for (const Ex of cx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.velocityGradients.push(Hx)
          }
        }
        const Tx = Ex.getDragGradients();
        if (Tx) {
          xx.dragGradients = [];
          for (const Ex of Tx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.dragGradients.push(Hx)
          }
        }
        const px = Ex.getEmitRateGradients();
        if (px) {
          xx.emitRateGradients = [];
          for (const Ex of px) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.emitRateGradients.push(Hx)
          }
        }
        const hx = Ex.getStartSizeGradients();
        if (hx) {
          xx.startSizeGradients = [];
          for (const Ex of hx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.startSizeGradients.push(Hx)
          }
        }
        const Px = Ex.getLifeTimeGradients();
        if (Px) {
          xx.lifeTimeGradients = [];
          for (const Ex of Px) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.lifeTimeGradients.push(Hx)
          }
        }
        const Zx = Ex.getLimitVelocityGradients();
        if (Zx) {
          xx.limitVelocityGradients = [];
          for (const Ex of Zx) {
            const Hx = {
              gradient: Ex.gradient,
              factor1: Ex.factor1
            };
            void 0 !== Ex.factor2 ? Hx.factor2 = Ex.factor2 : Hx.factor2 = Ex.factor1, xx.limitVelocityGradients.push(Hx)
          }
          xx.limitVelocityDamping = Ex.limitVelocityDamping
        }
        Ex.noiseTexture && (xx.noiseTexture = Ex.noiseTexture.serialize())
      }
      clone(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = {
          ...this._customWrappers
        };
        let rx = null;
        const vx = this._engine;
        if ((0, lx.d)(vx.createEffectForParticles) && null != this.customShader) {
          rx = this.customShader;
          const xx = rx.shaderOptions.defines.length > 0 ? rx.shaderOptions.defines.join("\n") : "",
            Ex = vx.createEffectForParticles(rx.shaderPath.fragmentElement, rx.shaderOptions.uniforms, rx.shaderOptions.samplers, xx);
          Kx[0] ? Kx[0].effect = Ex : this.setCustomEffect(Ex, 0)
        }
        const Bx = this.serialize(Hx),
          ox = !1 === Hx && this.particleTexture ? this.particleTexture.clone() : null;
        ox && (Bx.textureName = void 0);
        const fx = OE.Parse(Bx, this._scene || this._engine, this._rootUrl);
        return fx.name = xx, fx.customShader = rx, fx._customWrappers = Kx, ox && (fx.particleTexture = ox), void 0 === Ex && (Ex = this.emitter), this.noiseTexture && (fx.noiseTexture = this.noiseTexture.clone()), fx.emitter = Ex, this.preventAutoStart || fx.start(), fx
      }
    }
    OE.BILLBOARDMODE_Y = 2, OE.BILLBOARDMODE_ALL = 7, OE.BILLBOARDMODE_STRETCHED = 8, OE.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let WE = !1;
    WE || (WE = !0, IE._ParseParticleSystem = OE.Parse)
  },
  64123: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SkyMaterial: () => Gx,
      _MaxColorValueForRenderTarget: () => dx
    });
    var Kx = Hx(41556),
      rx = Hx(41563),
      vx = Hx(41586),
      Bx = Hx(41945),
      ox = Hx(41848),
      fx = Hx(41905),
      cx = Hx(64091),
      Tx = Hx(43594),
      px = Hx(41626),
      hx = Hx(41552),
      Px = Hx(41927),
      Zx = Hx(41911),
      jx = Hx(41892),
      Yx = Hx(41886);
    class Sx extends ox.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function dx(xx) {
      switch (xx) {
        case cx.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case cx.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Gx = (() => {
      var xx;
      let Ex, ox, cx, hx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx, Fx = fx.b,
        Xx = [],
        qx = [],
        gx = [],
        Vx = [],
        Ix = [],
        lx = [],
        yx = [],
        Ux = [],
        kx = [],
        Mx = [],
        Jx = [],
        ex = [],
        mx = [],
        Lx = [],
        Ox = [],
        Wx = [],
        ix = [],
        zx = [],
        Nx = [],
        Cx = [],
        sx = [],
        xE = [],
        EE = [],
        HE = [],
        KE = [],
        rE = [],
        vE = [],
        BE = [],
        oE = [],
        fE = [];
      return xx = class extends Fx {
        constructor(xx, Ex) {
          super(xx, Ex, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Kx.j)(this, Xx, 1), this.turbidity = ((0, Kx.j)(this, qx), (0, Kx.j)(this, gx, 10)), this.rayleigh = ((0, Kx.j)(this, Vx), (0, Kx.j)(this, Ix, 2)), this.mieCoefficient = ((0, Kx.j)(this, lx), (0, Kx.j)(this, yx, .005)), this.mieDirectionalG = ((0, Kx.j)(this, Ux), (0, Kx.j)(this, kx, .8)), this.distance = ((0, Kx.j)(this, Mx), (0, Kx.j)(this, Jx, 500)), this.inclination = ((0, Kx.j)(this, ex), (0, Kx.j)(this, mx, .49)), this.azimuth = ((0, Kx.j)(this, Lx), (0, Kx.j)(this, Ox, .25)), this.sunPosition = ((0, Kx.j)(this, Wx), (0, Kx.j)(this, ix, new Bx.l(0, 100, 0))), this.useSunPosition = ((0, Kx.j)(this, zx), (0, Kx.j)(this, Nx, !1)), this.cameraOffset = ((0, Kx.j)(this, Cx), (0, Kx.j)(this, sx, Bx.l.Zero())), this.up = ((0, Kx.j)(this, xE), (0, Kx.j)(this, EE, Bx.l.Up())), this.dithering = ((0, Kx.j)(this, HE), (0, Kx.j)(this, KE, !1)), this.rawHdrOutput = ((0, Kx.j)(this, rE), (0, Kx.j)(this, vE, !1)), this.cloudiness = ((0, Kx.j)(this, BE), (0, Kx.j)(this, oE, 0)), this._cameraPosition = ((0, Kx.j)(this, fE), Bx.l.Zero()), this._skyOrientation = new Bx.e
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
        isReadyForSubMesh(Ex, Hx) {
          const Kx = Hx._drawWrapper;
          if (this.isFrozen && Kx.effect && Kx._wasPreviouslyReady) return !0;
          Hx.materialDefines || (Hx.materialDefines = new Sx);
          const rx = Hx.materialDefines,
            vx = this.r_();
          if (this._isReadyForSubMesh(Hx)) return !0;
          if ((0, Yx.W)(Ex, vx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, rx, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Yx.N)(Ex, rx, !0, !1), rx.IMAGEPROCESSINGPOSTPROCESS !== vx.imageProcessingConfiguration.applyByPostProcess && rx.markAsMiscDirty(), rx.DITHER !== this.dithering && rx.markAsMiscDirty(), rx.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && rx.markAsMiscDirty(), rx.isDirty) {
            rx.markAsProcessed(), vx.resetCachedMaterial();
            const Ex = new Zx.d;
            rx.FOG && Ex.addFallback(1, "FOG"), rx.IMAGEPROCESSINGPOSTPROCESS = vx.imageProcessingConfiguration.applyByPostProcess, rx.DITHER = this.dithering, rx.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Kx = [Tx.e.PositionKind];
            rx.VERTEXCOLOR && Kx.push(Tx.e.ColorKind);
            const Bx = "sky",
              ox = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, jx.d)(ox);
            const fx = rx.toString();
            Hx.setEffect(vx.bS().createEffect(Bx, {
              attributes: Kx,
              uniformsNames: ox,
              uniformBuffersNames: [],
              samplers: [],
              defines: fx,
              fallbacks: Ex,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, vx.bS()), rx, this._materialContext)
          }
          return !(!Hx.effect || !Hx.effect.isReady()) && (rx._renderId = vx.getRenderId(), Kx._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(xx, Ex, Hx) {
          const Kx = this.r_(),
            rx = Hx.materialDefines;
          if (!rx) return;
          const vx = Hx.effect;
          if (!vx) return;
          this._activeEffect = vx, this.bindOnlyWorldMatrix(xx), this._activeEffect.setMatrix("viewProjection", Kx.getTransformMatrix()), this._mustRebind(Kx, vx, Hx) && ((0, jx.g)(vx, this, Kx), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Yx.q)(rx, vx, Kx)), Kx.fogEnabled && Ex.applyFog && Kx.fogMode !== px.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Kx.getViewMatrix()), (0, Yx.j)(Kx, Ex, this._activeEffect, this.rawHdrOutput);
          const ox = Kx.activeCamera;
          if (ox) {
            const xx = ox.getWorldMatrix();
            this._cameraPosition.x = xx.m[12], this._cameraPosition.y = xx.m[13], this._cameraPosition.z = xx.m[14], this._activeEffect.setVector3("cameraPosition", Bx.h.bD[0].bC(this._cameraPosition).xKx(Kx.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const xx = Kx.bS()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", dx(xx?.texture?.type))
          }
          if (!this.useSunPosition) {
            const xx = Math.PI * (this.inclination - .5),
              Ex = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Ex) * Math.cos(xx), this.sunPosition.y = this.distance * Math.sin(-xx), this.sunPosition.z = this.distance * Math.sin(Ex) * Math.cos(xx), Bx.e.FromUnitVectorsToRef(Bx.l.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Ex, this._activeEffect, Hx)
        }
        getAnimatables() {
          return []
        }
        dispose(xx) {
          super.dispose(xx)
        }
        clone(Ex) {
          return vx.b.Clone((() => new xx(Ex, this.r_())), this)
        }
        serialize() {
          const xx = super.serialize();
          return xx.customType = "BABYLON.SkyMaterial", xx
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Ex, Hx, Kx) {
          return vx.b.Parse((() => new xx(Ex.name, Hx)), Ex, Hx, Kx)
        }
      }, (() => {
        const Hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fx[Symbol.metadata] ?? null) : void 0;
        Ex = [(0, rx.H)()], ox = [(0, rx.H)()], cx = [(0, rx.H)()], hx = [(0, rx.H)()], Gx = [(0, rx.H)()], ux = [(0, rx.H)()], ax = [(0, rx.H)()], Rx = [(0, rx.H)()], tx = [(0, rx.G)()], Ax = [(0, rx.H)()], bx = [(0, rx.G)()], Qx = [(0, rx.G)()], nx = [(0, rx.H)()], wx = [(0, rx.H)()], Dx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: xx => "luminance" in xx,
            get: xx => xx.luminance,
            set: (xx, Ex) => {
              xx.luminance = Ex
            }
          },
          metadata: Hx
        }, Xx, qx), (0, Kx.g)(null, null, ox, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: xx => "turbidity" in xx,
            get: xx => xx.turbidity,
            set: (xx, Ex) => {
              xx.turbidity = Ex
            }
          },
          metadata: Hx
        }, gx, Vx), (0, Kx.g)(null, null, cx, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: xx => "rayleigh" in xx,
            get: xx => xx.rayleigh,
            set: (xx, Ex) => {
              xx.rayleigh = Ex
            }
          },
          metadata: Hx
        }, Ix, lx), (0, Kx.g)(null, null, hx, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieCoefficient" in xx,
            get: xx => xx.mieCoefficient,
            set: (xx, Ex) => {
              xx.mieCoefficient = Ex
            }
          },
          metadata: Hx
        }, yx, Ux), (0, Kx.g)(null, null, Gx, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieDirectionalG" in xx,
            get: xx => xx.mieDirectionalG,
            set: (xx, Ex) => {
              xx.mieDirectionalG = Ex
            }
          },
          metadata: Hx
        }, kx, Mx), (0, Kx.g)(null, null, ux, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: xx => "distance" in xx,
            get: xx => xx.distance,
            set: (xx, Ex) => {
              xx.distance = Ex
            }
          },
          metadata: Hx
        }, Jx, ex), (0, Kx.g)(null, null, ax, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: xx => "inclination" in xx,
            get: xx => xx.inclination,
            set: (xx, Ex) => {
              xx.inclination = Ex
            }
          },
          metadata: Hx
        }, mx, Lx), (0, Kx.g)(null, null, Rx, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: xx => "azimuth" in xx,
            get: xx => xx.azimuth,
            set: (xx, Ex) => {
              xx.azimuth = Ex
            }
          },
          metadata: Hx
        }, Ox, Wx), (0, Kx.g)(null, null, tx, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "sunPosition" in xx,
            get: xx => xx.sunPosition,
            set: (xx, Ex) => {
              xx.sunPosition = Ex
            }
          },
          metadata: Hx
        }, ix, zx), (0, Kx.g)(null, null, Ax, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSunPosition" in xx,
            get: xx => xx.useSunPosition,
            set: (xx, Ex) => {
              xx.useSunPosition = Ex
            }
          },
          metadata: Hx
        }, Nx, Cx), (0, Kx.g)(null, null, bx, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "cameraOffset" in xx,
            get: xx => xx.cameraOffset,
            set: (xx, Ex) => {
              xx.cameraOffset = Ex
            }
          },
          metadata: Hx
        }, sx, xE), (0, Kx.g)(null, null, Qx, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: xx => "up" in xx,
            get: xx => xx.up,
            set: (xx, Ex) => {
              xx.up = Ex
            }
          },
          metadata: Hx
        }, EE, HE), (0, Kx.g)(null, null, nx, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: xx => "dithering" in xx,
            get: xx => xx.dithering,
            set: (xx, Ex) => {
              xx.dithering = Ex
            }
          },
          metadata: Hx
        }, KE, rE), (0, Kx.g)(null, null, wx, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: xx => "rawHdrOutput" in xx,
            get: xx => xx.rawHdrOutput,
            set: (xx, Ex) => {
              xx.rawHdrOutput = Ex
            }
          },
          metadata: Hx
        }, vE, BE), (0, Kx.g)(null, null, Dx, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: xx => "cloudiness" in xx,
            get: xx => xx.cloudiness,
            set: (xx, Ex) => {
              xx.cloudiness = Ex
            }
          },
          metadata: Hx
        }, oE, fE), Hx && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hx
        })
      })(), xx._ShaderLoader = new Px.c((() => [Hx.e(354).then((() => Hx(66699))), Hx.e(349).then((() => Hx(66706)))]), (() => [Hx.e(364).then((() => Hx(66713))), Hx.e(359).then((() => Hx(66719)))])), xx
    })();
    (0, hx.f)("BABYLON.SkyMaterial", Gx)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);