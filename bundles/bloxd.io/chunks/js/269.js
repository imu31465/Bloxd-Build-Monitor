export const id = 269;
export const ids = [269, 275, 279];
export const modules = {
  43003: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Jx
    });
    var rx = Ox(41066),
      Kx = Ox(42758),
      hx = Ox(42986),
      cx = {};
    class Jx {
      constructor(xx) {
        this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
      }
      add(xx) {
        const Hx = xx.getSimpleName();
        this.attached[Hx] ? rx.d.Warn("camera input of type " + Hx + " already exists on camera") : (this.attached[Hx] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(this.noPreventDefault))
      }
      remove(xx) {
        for (const Hx in this.attached) {
          const Ox = this.attached[Hx];
          if (Ox === xx) return Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], void this.rebuildInputCheck()
        }
      }
      removeByType(xx) {
        for (const Hx in this.attached) {
          const Ox = this.attached[Hx];
          Ox.getClassName() === xx && (Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(xx) {
        const Hx = this.checkInputs;
        return () => {
          Hx(), xx()
        }
      }
      attachInput(xx) {
        this.attachedToElement && xx.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          xx = !hx.d.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
          for (const Hx in this.attached) this.attached[Hx].attachControl(xx)
        }
      }
      detachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Hx in this.attached) this.attached[Hx].detachControl(), xx && (this.attached[Hx].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const xx in this.attached) {
          const Hx = this.attached[xx];
          Hx.checkInputs && (this.checkInputs = this._addCheckInputs(Hx.checkInputs.bind(Hx)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(xx) {
        const Hx = {};
        for (const Ox in this.attached) {
          const xx = this.attached[Ox],
            rx = Kx.c.Serialize(xx);
          Hx[xx.getClassName()] = rx
        }
        xx.inputsmgr = Hx
      }
      parse(xx) {
        const Hx = xx.inputsmgr;
        if (Hx) {
          this.clear();
          for (const xx in Hx) {
            const Ox = cx[xx];
            if (Ox) {
              const rx = Hx[xx],
                hx = Kx.c.Parse((() => new Ox), rx, null);
              this.add(hx)
            }
          }
        } else
          for (const Ox in this.attached) {
            const Hx = cx[this.attached[Ox].getClassName()];
            if (Hx) {
              const rx = Kx.c.Parse((() => new Hx), xx, null);
              this.remove(this.attached[Ox]), this.add(rx)
            }
          }
      }
    }
  },
  43009: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.c
    });
    var rx = Ox(43011);
    (0, rx.g)()
  },
  43011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => ix
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(39555),
      Jx = Ox(43013),
      tx = Ox(42989),
      Sx = Ox(39478);
    let Dx = (() => {
        var xx;
        let Hx, Ox, tx = Jx.e,
          Sx = [],
          Dx = [],
          ox = [],
          ix = [];
        return xx = class extends tx {
          constructor(xx, Hx, Ox, Kx) {
            super(xx, Ox, Kx), this.groundColor = (0, rx.k)(this, Sx, new cx.e(0, 0, 0)), this.direction = ((0, rx.k)(this, Dx), (0, rx.k)(this, ox, void 0)), (0, rx.k)(this, ix), this.direction = Hx || hx.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = hx.n.Normalize(xx.subtract(hx.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Ox.x, Ox.y, Ox.z, 0, Hx), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Hx), this
          }
          transferToNodeMaterialEffect(xx, Hx) {
            const Ox = hx.n.Normalize(this.direction);
            return xx.setFloat3(Hx, Ox.x, Ox.y, Ox.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = hx.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Jx.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, Hx) {
            xx["HEMILIGHT" + Hx] = !0
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(tx[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.p)()], Ox = [(0, Kx.J)()], (0, rx.h)(null, null, Hx, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, Hx) => {
                xx.groundColor = Hx
              }
            },
            metadata: hx
          }, Sx, Dx), (0, rx.h)(null, null, Ox, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, Hx) => {
                xx.direction = Hx
              }
            },
            metadata: hx
          }, ox, ix), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      ox = !1;

    function ix() {
      ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_3", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.HemisphericLight", Dx))
    }
  },
  39549: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      Color3: () => rx.e,
      e: () => rx.g
    });
    var rx = Ox(39555);
    (0, rx.h)()
  },
  40111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40114);
    class Kx {
      static GetPlanes(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
        return Kx.GetPlanesToRef(xx, Hx), Hx
      }
      static GetNearPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
      }
      static GetFarPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
      }
      static GetLeftPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
      }
      static GetRightPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
      }
      static GetTopPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
      }
      static GetBottomPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
      }
      static GetPlanesToRef(xx, Hx) {
        Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
      }
      static IsPointInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; Ox++)
          if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  40114: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox, Kx) {
        this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
      }
      Jhx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Hx = 0;
        return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
      }
      transform(xx) {
        const Hx = Kx._TmpMatrix;
        xx.invertToRef(Hx);
        const Ox = Hx.m,
          rx = this.normal.x,
          hx = this.normal.y,
          cx = this.normal.z,
          Jx = this.d,
          tx = rx * Ox[0] + hx * Ox[1] + cx * Ox[2] + Jx * Ox[3],
          Sx = rx * Ox[4] + hx * Ox[5] + cx * Ox[6] + Jx * Ox[7],
          Dx = rx * Ox[8] + hx * Ox[9] + cx * Ox[10] + Jx * Ox[11],
          ox = rx * Ox[12] + hx * Ox[13] + cx * Ox[14] + Jx * Ox[15];
        return new Kx(tx, Sx, Dx, ox)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, Hx, Ox) {
        const rx = Hx.x - xx.x,
          Kx = Hx.y - xx.y,
          hx = Hx.z - xx.z,
          cx = Ox.x - xx.x,
          Jx = Ox.y - xx.y,
          tx = Ox.z - xx.z,
          Sx = Kx * tx - hx * Jx,
          Dx = hx * cx - rx * tx,
          ox = rx * Jx - Kx * cx,
          ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
        let Xx;
        return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, Hx) {
        return rx.n.Dot(this.normal, xx) <= Hx
      }
      signedDistanceTo(xx) {
        return rx.n.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Kx(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, Hx, Ox) {
        const rx = new Kx(0, 0, 0, 0);
        return rx.copyFromPoints(xx, Hx, Ox), rx
      }
      static FromPositionAndNormal(xx, Hx) {
        const Ox = new Kx(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, Hx, Ox)
      }
      static FromPositionAndNormalToRef(xx, Hx, Ox) {
        return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
        const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
        return rx.n.Dot(Ox, Hx) + Kx
      }
    }
    Kx._TmpMatrix = rx.b.Identity()
  },
  39424: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Matrix: () => rx.b,
      Quaternion: () => rx.f,
      RegisterMathVector: () => rx.i,
      TmpVectors: () => rx.j,
      Vector2: () => rx.m,
      hj: () => rx.n,
      Vector4: () => rx.o
    });
    var rx = Ox(39428);
    (0, rx.i)()
  },
  40448: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox, rx) {
        this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
      }
      toGlobal(xx, Hx) {
        return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
      }
      toGlobalToRef(xx, Hx, Ox) {
        return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
      }
      clone() {
        return new rx(this.x, this.y, this.width, this.height)
      }
    }
  },
  43148: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx
    });
    var rx = Ox(39428),
      Kx = Ox(39555),
      hx = Ox(43156),
      cx = Ox(43165),
      Jx = Ox(43179);

    function tx(xx) {
      let Hx = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Ox = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        hx = [],
        tx = xx.width || xx.size || 1,
        Sx = xx.height || xx.size || 1,
        Dx = xx.depth || xx.size || 1,
        ox = xx.wrap || !1;
      let ix = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
        Xx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
      ix = (ix + 4) % 4, Xx = (Xx + 4) % 4;
      let Ix = [2, 0, 3, 1][ix],
        jx = [2, 0, 1, 3][Xx],
        Nx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (ox) {
        Hx = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Nx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let xx = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Ox = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const rx = [17, 18, 19, 16],
          Kx = [22, 23, 20, 21];
        for (; Ix > 0;) xx.unshift(xx.pop()), rx.unshift(rx.pop()), Ix--;
        for (; jx > 0;) Ox.unshift(Ox.pop()), Kx.unshift(Kx.pop()), jx--;
        xx = xx.flat(), Ox = Ox.flat(), Nx = Nx.concat(xx).concat(Ox), Hx.push(rx[0], rx[2], rx[3], rx[0], rx[1], rx[2]), Hx.push(Kx[0], Kx[2], Kx[3], Kx[0], Kx[1], Kx[2])
      }
      const Ax = [tx / 2, Sx / 2, Dx / 2],
        fx = Nx.reduce(((xx, Hx, Ox) => xx.concat(Hx * Ax[Ox % 3])), []),
        Tx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || cx.d.DEFAULTSIDE,
        ax = xx.faceUV || new Array(6),
        Px = xx.faceColors,
        zx = [];
      for (let cx = 0; cx < 6; cx++) void 0 === ax[cx] && (ax[cx] = new rx.o(0, 0, 1, 1)), Px && void 0 === Px[cx] && (Px[cx] = new Kx.g(1, 1, 1, 1));
      for (let rx = 0; rx < 6; rx++)
        if (hx.push(ax[rx].z, Jx.c ? 1 - ax[rx].w : ax[rx].w), hx.push(ax[rx].x, Jx.c ? 1 - ax[rx].w : ax[rx].w), hx.push(ax[rx].x, Jx.c ? 1 - ax[rx].y : ax[rx].y), hx.push(ax[rx].z, Jx.c ? 1 - ax[rx].y : ax[rx].y), Px)
          for (let xx = 0; xx < 4; xx++) zx.push(Px[rx].r, Px[rx].g, Px[rx].b, Px[rx].a);
      cx.d._ComputeSides(Tx, fx, Hx, Ox, hx, xx.frontUVs, xx.backUVs);
      const Wx = new cx.d;
      if (Wx.indices = Hx, Wx.positions = fx, Wx.normals = Ox, Wx.uvs = hx, Px) {
        const xx = Tx === cx.d.DOUBLESIDE ? zx.concat(zx) : zx;
        Wx.colors = xx
      }
      return Wx
    }

    function Sx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rx = new hx.c(xx, Ox);
      Hx.sideOrientation = hx.c._GetDefaultSideOrientation(Hx.sideOrientation), rx._originalBuilderSideOrientation = Hx.sideOrientation;
      return tx(Hx).applyToMesh(rx, Hx.updatable), rx
    }
    let Dx = !1;
    Dx || (Dx = !0, cx.d.CreateBox = tx, hx.c.CreateBox = function(xx, Hx) {
      return Sx(xx, {
        size: Hx,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43201: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox
    });
    var rx = Ox(39428),
      Kx = Ox(43156),
      hx = Ox(43165),
      cx = Ox(43206),
      Jx = Ox(42912),
      tx = Ox(41066);

    function Sx(xx) {
      const Hx = [],
        Ox = [],
        rx = xx.lines,
        Kx = xx.colors,
        cx = [];
      let Jx = 0;
      for (let hx = 0; hx < rx.length; hx++) {
        const xx = rx[hx];
        for (let rx = 0; rx < xx.length; rx++) {
          const {
            x: tx,
            y: Sx,
            z: Dx
          } = xx[rx];
          if (Ox.push(tx, Sx, Dx), Kx) {
            const xx = Kx[hx],
              {
                r: Hx,
                g: Ox,
                b: Jx,
                a: tx
              } = xx[rx];
            cx.push(Hx, Ox, Jx, tx)
          }
          rx > 0 && (Hx.push(Jx - 1), Hx.push(Jx)), Jx++
        }
      }
      const tx = new hx.d;
      return tx.indices = Hx, tx.positions = Ox, Kx && (tx.colors = cx), tx
    }

    function Dx(xx) {
      const Hx = xx.dashSize || 3,
        Ox = xx.gapSize || 1,
        Kx = xx.dashNb || 200,
        cx = xx.points,
        Jx = [],
        tx = [],
        Sx = rx.n.Zero();
      let Dx, ox, ix, Xx = 0,
        Ix = 0;
      for (ix = 0; ix < cx.length - 1; ix++) cx[ix + 1].subtractToRef(cx[ix], Sx), Xx += Sx.length();
      const jx = Xx / Kx,
        Nx = Hx * jx / (Hx + Ox);
      for (ix = 0; ix < cx.length - 1; ix++) {
        cx[ix + 1].subtractToRef(cx[ix], Sx), Dx = Math.floor(Sx.length() / jx), Sx.normalize();
        for (let xx = 0; xx < Dx; xx++) ox = jx * xx, Jx.push(cx[ix].x + ox * Sx.x, cx[ix].y + ox * Sx.y, cx[ix].z + ox * Sx.z), Jx.push(cx[ix].x + (ox + Nx) * Sx.x, cx[ix].y + (ox + Nx) * Sx.y, cx[ix].z + (ox + Nx) * Sx.z), tx.push(Ix, Ix + 1), Ix += 2
      }
      const Ax = new hx.d;
      return Ax.positions = Jx, Ax.indices = tx, Ax
    }

    function ox(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rx = Hx.instance,
        Kx = Hx.lines,
        hx = Hx.colors;
      if (rx) {
        const xx = rx.getVerticesData(Jx.k.PositionKind);
        let Hx, Ox;
        hx && (Hx = rx.getVerticesData(Jx.k.ColorKind));
        let cx = 0,
          tx = 0;
        for (let rx = 0; rx < Kx.length; rx++) {
          const Jx = Kx[rx];
          for (let Kx = 0; Kx < Jx.length; Kx++) xx[cx] = Jx[Kx].x, xx[cx + 1] = Jx[Kx].y, xx[cx + 2] = Jx[Kx].z, hx && Hx && (Ox = hx[rx], Hx[tx] = Ox[Kx].r, Hx[tx + 1] = Ox[Kx].g, Hx[tx + 2] = Ox[Kx].b, Hx[tx + 3] = Ox[Kx].a, tx += 4), cx += 3
        }
        return rx.updateVerticesData(Jx.k.PositionKind, xx, !1, !1), hx && Hx && rx.updateVerticesData(Jx.k.ColorKind, Hx, !1, !1), rx.refreshBoundingInfo(), rx
      }
      const tx = !!hx,
        Dx = new cx.c(xx, Ox, null, void 0, void 0, tx, Hx.useVertexAlpha, Hx.material);
      return Sx(Hx).applyToMesh(Dx, Hx.updatable), Dx
    }

    function ix(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const rx = Hx.colors ? [Hx.colors] : null;
      return ox(xx, {
        lines: [Hx.points],
        updatable: Hx.updatable,
        instance: Hx.instance,
        colors: rx,
        useVertexAlpha: Hx.useVertexAlpha,
        material: Hx.material
      }, Ox)
    }

    function Xx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const hx = Hx.points,
        Jx = Hx.instance,
        Sx = Hx.gapSize || 1,
        ox = Hx.dashSize || 3;
      if (Jx) {
        const xx = xx => {
          const Hx = rx.n.Zero(),
            Ox = xx.length / 6;
          let Kx, cx, tx, Sx, Dx = 0,
            ox = 0;
          for (tx = 0; tx < hx.length - 1; tx++) hx[tx + 1].subtractToRef(hx[tx], Hx), Dx += Hx.length();
          const ix = Dx / Ox,
            Xx = Jx._creationDataStorage.dashSize,
            Ix = Xx * ix / (Xx + Jx._creationDataStorage.gapSize);
          for (tx = 0; tx < hx.length - 1; tx++)
            for (hx[tx + 1].subtractToRef(hx[tx], Hx), Kx = Math.floor(Hx.length() / ix), Hx.normalize(), Sx = 0; Sx < Kx && ox < xx.length;) cx = ix * Sx, xx[ox] = hx[tx].x + cx * Hx.x, xx[ox + 1] = hx[tx].y + cx * Hx.y, xx[ox + 2] = hx[tx].z + cx * Hx.z, xx[ox + 3] = hx[tx].x + (cx + Ix) * Hx.x, xx[ox + 4] = hx[tx].y + (cx + Ix) * Hx.y, xx[ox + 5] = hx[tx].z + (cx + Ix) * Hx.z, ox += 6, Sx++;
          for (; ox < xx.length;) xx[ox] = hx[tx].x, xx[ox + 1] = hx[tx].y, xx[ox + 2] = hx[tx].z, ox += 3
        };
        return (Hx.dashNb || Hx.dashSize || Hx.gapSize || Hx.useVertexAlpha || Hx.material) && tx.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Jx.updateMeshPositions(xx, !1), Jx
      }
      const ix = new cx.c(xx, Ox, null, void 0, void 0, void 0, Hx.useVertexAlpha, Hx.material);
      return Dx(Hx).applyToMesh(ix, Hx.updatable), ix._creationDataStorage = new Kx.j, ix._creationDataStorage.dashSize = ox, ix._creationDataStorage.gapSize = Sx, ix
    }
    let Ix = !1;
    Ix || (Ix = !0, hx.d.CreateLineSystem = Sx, hx.d.CreateDashedLines = Dx, Kx.c.CreateLines = function(xx, Hx) {
      return ix(xx, {
        points: Hx,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Kx.c.CreateDashedLines = function(xx, Hx, Ox, rx, Kx) {
      return Xx(xx, {
        points: Hx,
        dashSize: Ox,
        gapSize: rx,
        dashNb: Kx,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43206: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ix,
      d: () => jx
    });
    var rx, Kx, hx = Ox(39555),
      cx = Ox(42912),
      Jx = Ox(43156),
      tx = Ox(43212),
      Sx = Ox(43039),
      Dx = Ox(43221),
      ox = Ox(42595);
    class ix extends Jx.c {
      _isShaderMaterial(xx) {
        return !!xx && "ShaderMaterial" === xx.getClassName()
      }
      constructor(xx) {
        let Hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rx = arguments.length > 5 ? arguments[5] : void 0,
          Kx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 ? arguments[7] : void 0;
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Hx, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = rx, this.useVertexAlpha = Kx, this.color = new hx.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Hx && (this.color = Hx.color.clone(), this.alpha = Hx.alpha, this.useVertexColor = Hx.useVertexColor, this.useVertexAlpha = Hx.useVertexAlpha), this.intersectionThreshold = .1;
        const tx = {
          attributes: [cx.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? tx.defines.push("#define VERTEXALPHA") : tx.needAlphaBlending = !1, this.useVertexColor ? (tx.defines.push("#define VERTEXCOLOR"), tx.attributes.push(cx.k.ColorKind)) : (tx.uniforms.push("color"), this._color4 = new hx.g), Jx) this.material = Jx;
        else {
          this.qL().rj().isWebGPU && !ix.ForceGLSL && (this._shaderLanguage = 1), tx.shaderLanguage = this._shaderLanguage, tx.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Ox.e(668).then((() => Ox(55959))), Ox.e(674).then((() => Ox(55964)))]) : await Promise.all([Ox.e(650).then((() => Ox(55969))), Ox.e(656).then((() => Ox(55974)))])
          };
          const xx = new Dx.u("colorShader", this.qL(), "color", tx, !1);
          xx.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(xx)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(xx) {
        const Hx = this.material;
        if (Hx === xx) return;
        const Ox = Hx && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(xx), Ox && Hx?.dispose()
      }
      _setInternalMaterial(xx) {
        this._setMaterial(xx), this.material && (this.material.fillMode = Sx.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(xx) {}
      _bind(xx, Hx) {
        if (!this._geometry) return this;
        const Ox = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Hx, Ox) : this._geometry._bind(Hx, Ox, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: xx,
            g: Hx,
            b: Ox
          } = this.color;
          this._color4.set(xx, Hx, Ox, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(xx, Hx, Ox) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const rx = this.qL().rj();
        return this._unIndexed ? rx.drawArraysType(Sx.b.LineListDrawMode, xx.verticesStart, xx.verticesCount, Ox) : rx.drawElementsType(Sx.b.LineListDrawMode, xx.indexStart, xx.indexCount, Ox), this
      }
      dispose(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Hx) && this.material?.dispose(!1, !1, !0), super.dispose(xx)
      }
      clone(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (Hx && void 0 === Hx._addToSceneRootNodes) {
          const Ox = Hx;
          return Ox.source = this, new ix(xx, this.qL(), Ox.parent, Ox.source, Ox.doNotCloneChildren)
        }
        return new ix(xx, this.qL(), Hx, this, Ox)
      }
      createInstance(xx) {
        const Hx = new Xx(xx, this);
        if (this.yV) {
          Hx.yV = {};
          for (const xx in this.yV) Hx.yV[xx] = this.yV[xx]
        }
        return Hx
      }
      serialize(xx) {
        super.serialize(xx), xx.color = this.color.Jhx(), xx.alpha = this.alpha
      }
      static Parse(xx, Hx) {
        const Ox = new ix(xx.name, Hx);
        return Ox.color = hx.e.FromArray(xx.color), Ox.alpha = xx.alpha, Ox
      }
    }
    ix.ForceGLSL = !1;
    class Xx extends tx.c {
      constructor(xx, Hx) {
        super(xx, Hx), this.intersectionThreshold = Hx.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Ix = !1;

    function jx() {
      Ix || (Ix = !0, Jx.c._LinesMeshParser = (xx, Hx) => ix.Parse(xx, Hx))
    }(rx = ix.prototype).enableEdgesRendering ?? (rx.enableEdgesRendering = (0, ox.j)("LinesMesh", "enableEdgesRendering")), (Kx = Xx.prototype).enableEdgesRendering ?? (Kx.enableEdgesRendering = (0, ox.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  },
  42841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx.i
    });
    var rx = Ox(42849);
    (0, rx.e)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);