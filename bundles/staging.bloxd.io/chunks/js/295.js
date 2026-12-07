export const id = 295;
export const ids = [295, 301, 305];
export const modules = {
  44347: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Fx
    });
    var Zx = gx(42401),
      Px = gx(44143),
      Ux = gx(44319),
      bx = {};
    class Fx {
      constructor(xx) {
        this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
      }
      add(xx) {
        const px = xx.getSimpleName();
        this.attached[px] ? Zx.c.Warn("camera input of type " + px + " already exists on camera") : (this.attached[px] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(this.noPreventDefault))
      }
      remove(xx) {
        for (const px in this.attached) {
          const gx = this.attached[px];
          if (gx === xx) return gx.detachControl(), gx.camera = null, delete this.attached[px], void this.rebuildInputCheck()
        }
      }
      removeByType(xx) {
        for (const px in this.attached) {
          const gx = this.attached[px];
          gx.getClassName() === xx && (gx.detachControl(), gx.camera = null, delete this.attached[px], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(xx) {
        const px = this.checkInputs;
        return () => {
          px(), xx()
        }
      }
      attachInput(xx) {
        this.attachedToElement && xx.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          xx = !Ux.b.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
          for (const px in this.attached) this.attached[px].attachControl(xx)
        }
      }
      detachElement() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const px in this.attached) this.attached[px].detachControl(), xx && (this.attached[px].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const xx in this.attached) {
          const px = this.attached[xx];
          px.checkInputs && (this.checkInputs = this._addCheckInputs(px.checkInputs.bind(px)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(xx) {
        const px = {};
        for (const gx in this.attached) {
          const xx = this.attached[gx],
            Zx = Px.e.Serialize(xx);
          px[xx.getClassName()] = Zx
        }
        xx.inputsmgr = px
      }
      parse(xx) {
        const px = xx.inputsmgr;
        if (px) {
          this.clear();
          for (const xx in px) {
            const gx = bx[xx];
            if (gx) {
              const Zx = px[xx],
                Ux = Px.e.Parse((() => new gx), Zx, null);
              this.add(Ux)
            }
          }
        } else
          for (const gx in this.attached) {
            const px = bx[this.attached[gx].getClassName()];
            if (px) {
              const Zx = Px.e.Parse((() => new px), xx, null);
              this.remove(this.attached[gx]), this.add(Zx)
            }
          }
      }
    }
  },
  44353: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.c
    });
    var Zx = gx(44358);
    (0, Zx.d)()
  },
  44358: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      d: () => ax
    });
    var Zx = gx(44117),
      Px = gx(44122),
      Ux = gx(40666),
      bx = gx(40779),
      Fx = gx(44362),
      fx = gx(44328),
      zx = gx(40711);
    let kx = (() => {
        var xx;
        let px, gx, fx = Fx.c,
          zx = [],
          kx = [],
          sx = [],
          ax = [];
        return xx = class extends fx {
          constructor(xx, px, gx, Px) {
            super(xx, gx, Px), this.groundColor = (0, Zx.l)(this, zx, new bx.b(0, 0, 0)), this.direction = ((0, Zx.l)(this, kx), (0, Zx.l)(this, sx, void 0)), (0, Zx.l)(this, ax), this.direction = px || Ux.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(xx) {
            return this.direction = Ux.o.Normalize(xx.subtract(Ux.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", gx.x, gx.y, gx.z, 0, px), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), px), this
          }
          transferToNodeMaterialEffect(xx, px) {
            const gx = Ux.o.Normalize(this.direction);
            return xx.setFloat3(px, gx.x, gx.y, gx.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Ux.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return Fx.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(xx, px) {
            xx["HEMILIGHT" + px] = !0
          }
        }, (() => {
          const Ux = "function" === typeof Symbol && Symbol.metadata ? Object.create(fx[Symbol.metadata] ?? null) : void 0;
          px = [(0, Px.p)()], gx = [(0, Px.H)()], (0, Zx.h)(null, null, px, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: xx => "groundColor" in xx,
              get: xx => xx.groundColor,
              set: (xx, px) => {
                xx.groundColor = px
              }
            },
            metadata: Ux
          }, zx, kx), (0, Zx.h)(null, null, gx, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: xx => "direction" in xx,
              get: xx => xx.direction,
              set: (xx, px) => {
                xx.direction = px
              }
            },
            metadata: Ux
          }, sx, ax), Ux && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ux
          })
        })(), xx
      })(),
      sx = !1;

    function ax() {
      sx || (sx = !0, fx.b.AddNodeConstructor("Light_Type_3", ((xx, px) => () => new kx(xx, Ux.o.Zero(), px))), (0, zx.f)("BABYLON.HemisphericLight", kx))
    }
  },
  40777: (xx, px, gx) => {
    gx.d(px, {
      Color3: () => Zx.b,
      b: () => Zx.c
    });
    var Zx = gx(40779);
    (0, Zx.d)()
  },
  41373: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41376);
    class Px {
      static GetPlanes(xx) {
        const px = [];
        for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
        return Px.GetPlanesToRef(xx, px), px
      }
      static GetNearPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
      }
      static GetFarPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[2], px.normal.y = gx[7] - gx[6], px.normal.z = gx[11] - gx[10], px.d = gx[15] - gx[14], px.normalize()
      }
      static GetLeftPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[0], px.normal.y = gx[7] + gx[4], px.normal.z = gx[11] + gx[8], px.d = gx[15] + gx[12], px.normalize()
      }
      static GetRightPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[0], px.normal.y = gx[7] - gx[4], px.normal.z = gx[11] - gx[8], px.d = gx[15] - gx[12], px.normalize()
      }
      static GetTopPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[1], px.normal.y = gx[7] - gx[5], px.normal.z = gx[11] - gx[9], px.d = gx[15] - gx[13], px.normalize()
      }
      static GetBottomPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[1], px.normal.y = gx[7] + gx[5], px.normal.z = gx[11] + gx[9], px.d = gx[15] + gx[13], px.normalize()
      }
      static GetPlanesToRef(xx, px) {
        Px.GetNearPlaneToRef(xx, px[0]), Px.GetFarPlaneToRef(xx, px[1]), Px.GetLeftPlaneToRef(xx, px[2]), Px.GetRightPlaneToRef(xx, px[3]), Px.GetTopPlaneToRef(xx, px[4]), Px.GetBottomPlaneToRef(xx, px[5])
      }
      static IsPointInFrustum(xx, px) {
        for (let gx = 0; gx < 6; gx++)
          if (px[gx].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  41376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx, Px) {
        this.normal = new Zx.o(xx, px, gx), this.d = Px
      }
      dbx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let px = 0;
        return 0 !== xx && (px = 1 / xx), this.normal.x *= px, this.normal.y *= px, this.normal.z *= px, this.d *= px, this
      }
      transform(xx) {
        const px = Px._TmpMatrix;
        xx.invertToRef(px);
        const gx = px.m,
          Zx = this.normal.x,
          Ux = this.normal.y,
          bx = this.normal.z,
          Fx = this.d,
          fx = Zx * gx[0] + Ux * gx[1] + bx * gx[2] + Fx * gx[3],
          zx = Zx * gx[4] + Ux * gx[5] + bx * gx[6] + Fx * gx[7],
          kx = Zx * gx[8] + Ux * gx[9] + bx * gx[10] + Fx * gx[11],
          sx = Zx * gx[12] + Ux * gx[13] + bx * gx[14] + Fx * gx[15];
        return new Px(fx, zx, kx, sx)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, px, gx) {
        const Zx = px.x - xx.x,
          Px = px.y - xx.y,
          Ux = px.z - xx.z,
          bx = gx.x - xx.x,
          Fx = gx.y - xx.y,
          fx = gx.z - xx.z,
          zx = Px * fx - Ux * Fx,
          kx = Ux * bx - Zx * fx,
          sx = Zx * Fx - Px * bx,
          ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
        let wx;
        return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, px) {
        return Zx.o.Dot(this.normal, xx) <= px
      }
      signedDistanceTo(xx) {
        return Zx.o.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Px(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, px, gx) {
        const Zx = new Px(0, 0, 0, 0);
        return Zx.copyFromPoints(xx, px, gx), Zx
      }
      static FromPositionAndNormal(xx, px) {
        const gx = new Px(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, px, gx)
      }
      static FromPositionAndNormalToRef(xx, px, gx) {
        return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, px, gx) {
        const Px = -(px.x * xx.x + px.y * xx.y + px.z * xx.z);
        return Zx.o.Dot(gx, px) + Px
      }
    }
    Px._TmpMatrix = Zx.b.Identity()
  },
  40660: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      Matrix: () => Zx.b,
      Quaternion: () => Zx.d,
      RegisterMathVector: () => Zx.g,
      TmpVectors: () => Zx.i,
      Vector2: () => Zx.m,
      rN: () => Zx.o,
      Vector4: () => Zx.s
    });
    var Zx = gx(40666);
    (0, Zx.g)()
  },
  41721: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx, Zx) {
        this.x = xx, this.y = px, this.width = gx, this.height = Zx
      }
      toGlobal(xx, px) {
        return new Zx(this.x * xx, this.y * px, this.width * xx, this.height * px)
      }
      toGlobalToRef(xx, px, gx) {
        return gx.x = this.x * xx, gx.y = this.y * px, gx.width = this.width * xx, gx.height = this.height * px, this
      }
      clone() {
        return new Zx(this.x, this.y, this.width, this.height)
      }
    }
  },
  44506: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx
    });
    var Zx = gx(40666),
      Px = gx(40779),
      Ux = gx(44508),
      bx = gx(44517),
      Fx = gx(44533);

    function fx(xx) {
      let px = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const gx = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Ux = [],
        fx = xx.width || xx.size || 1,
        zx = xx.height || xx.size || 1,
        kx = xx.depth || xx.size || 1,
        sx = xx.wrap || !1;
      let ax = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
        wx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
      ax = (ax + 4) % 4, wx = (wx + 4) % 4;
      let Nx = [2, 0, 3, 1][ax],
        lx = [2, 0, 1, 3][wx],
        Ix = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (sx) {
        px = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ix = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let xx = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          gx = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Zx = [17, 18, 19, 16],
          Px = [22, 23, 20, 21];
        for (; Nx > 0;) xx.unshift(xx.pop()), Zx.unshift(Zx.pop()), Nx--;
        for (; lx > 0;) gx.unshift(gx.pop()), Px.unshift(Px.pop()), lx--;
        xx = xx.flat(), gx = gx.flat(), Ix = Ix.concat(xx).concat(gx), px.push(Zx[0], Zx[2], Zx[3], Zx[0], Zx[1], Zx[2]), px.push(Px[0], Px[2], Px[3], Px[0], Px[1], Px[2])
      }
      const cx = [fx / 2, zx / 2, kx / 2],
        vx = Ix.reduce(((xx, px, gx) => xx.concat(px * cx[gx % 3])), []),
        dx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || bx.b.DEFAULTSIDE,
        Yx = xx.faceUV || new Array(6),
        qx = xx.faceColors,
        hx = [];
      for (let bx = 0; bx < 6; bx++) void 0 === Yx[bx] && (Yx[bx] = new Zx.s(0, 0, 1, 1)), qx && void 0 === qx[bx] && (qx[bx] = new Px.c(1, 1, 1, 1));
      for (let Zx = 0; Zx < 6; Zx++)
        if (Ux.push(Yx[Zx].z, Fx.e ? 1 - Yx[Zx].w : Yx[Zx].w), Ux.push(Yx[Zx].x, Fx.e ? 1 - Yx[Zx].w : Yx[Zx].w), Ux.push(Yx[Zx].x, Fx.e ? 1 - Yx[Zx].y : Yx[Zx].y), Ux.push(Yx[Zx].z, Fx.e ? 1 - Yx[Zx].y : Yx[Zx].y), qx)
          for (let xx = 0; xx < 4; xx++) hx.push(qx[Zx].r, qx[Zx].g, qx[Zx].b, qx[Zx].a);
      bx.b._ComputeSides(dx, vx, px, gx, Ux, xx.frontUVs, xx.backUVs);
      const nx = new bx.b;
      if (nx.indices = px, nx.positions = vx, nx.normals = gx, nx.uvs = Ux, qx) {
        const xx = dx === bx.b.DOUBLESIDE ? hx.concat(hx) : hx;
        nx.colors = xx
      }
      return nx
    }

    function zx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zx = new Ux.b(xx, gx);
      px.sideOrientation = Ux.b._GetDefaultSideOrientation(px.sideOrientation), Zx._originalBuilderSideOrientation = px.sideOrientation;
      return fx(px).applyToMesh(Zx, px.updatable), Zx
    }
    let kx = !1;
    kx || (kx = !0, bx.b.CreateBox = fx, Ux.b.CreateBox = function(xx, px) {
      return zx(xx, {
        size: px,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44557: (xx, px, gx) => {
    gx.d(px, {
      b: () => sx
    });
    var Zx = gx(40666),
      Px = gx(44508),
      Ux = gx(44517),
      bx = gx(44561),
      Fx = gx(44259),
      fx = gx(42401);

    function zx(xx) {
      const px = [],
        gx = [],
        Zx = xx.lines,
        Px = xx.colors,
        bx = [];
      let Fx = 0;
      for (let Ux = 0; Ux < Zx.length; Ux++) {
        const xx = Zx[Ux];
        for (let Zx = 0; Zx < xx.length; Zx++) {
          const {
            x: fx,
            y: zx,
            z: kx
          } = xx[Zx];
          if (gx.push(fx, zx, kx), Px) {
            const xx = Px[Ux],
              {
                r: px,
                g: gx,
                b: Fx,
                a: fx
              } = xx[Zx];
            bx.push(px, gx, Fx, fx)
          }
          Zx > 0 && (px.push(Fx - 1), px.push(Fx)), Fx++
        }
      }
      const fx = new Ux.b;
      return fx.indices = px, fx.positions = gx, Px && (fx.colors = bx), fx
    }

    function kx(xx) {
      const px = xx.dashSize || 3,
        gx = xx.gapSize || 1,
        Px = xx.dashNb || 200,
        bx = xx.points,
        Fx = [],
        fx = [],
        zx = Zx.o.Zero();
      let kx, sx, ax, wx = 0,
        Nx = 0;
      for (ax = 0; ax < bx.length - 1; ax++) bx[ax + 1].subtractToRef(bx[ax], zx), wx += zx.length();
      const lx = wx / Px,
        Ix = px * lx / (px + gx);
      for (ax = 0; ax < bx.length - 1; ax++) {
        bx[ax + 1].subtractToRef(bx[ax], zx), kx = Math.floor(zx.length() / lx), zx.normalize();
        for (let xx = 0; xx < kx; xx++) sx = lx * xx, Fx.push(bx[ax].x + sx * zx.x, bx[ax].y + sx * zx.y, bx[ax].z + sx * zx.z), Fx.push(bx[ax].x + (sx + Ix) * zx.x, bx[ax].y + (sx + Ix) * zx.y, bx[ax].z + (sx + Ix) * zx.z), fx.push(Nx, Nx + 1), Nx += 2
      }
      const cx = new Ux.b;
      return cx.positions = Fx, cx.indices = fx, cx
    }

    function sx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zx = px.instance,
        Px = px.lines,
        Ux = px.colors;
      if (Zx) {
        const xx = Zx.getVerticesData(Fx.h.PositionKind);
        let px, gx;
        Ux && (px = Zx.getVerticesData(Fx.h.ColorKind));
        let bx = 0,
          fx = 0;
        for (let Zx = 0; Zx < Px.length; Zx++) {
          const Fx = Px[Zx];
          for (let Px = 0; Px < Fx.length; Px++) xx[bx] = Fx[Px].x, xx[bx + 1] = Fx[Px].y, xx[bx + 2] = Fx[Px].z, Ux && px && (gx = Ux[Zx], px[fx] = gx[Px].r, px[fx + 1] = gx[Px].g, px[fx + 2] = gx[Px].b, px[fx + 3] = gx[Px].a, fx += 4), bx += 3
        }
        return Zx.updateVerticesData(Fx.h.PositionKind, xx, !1, !1), Ux && px && Zx.updateVerticesData(Fx.h.ColorKind, px, !1, !1), Zx.refreshBoundingInfo(), Zx
      }
      const fx = !!Ux,
        kx = new bx.d(xx, gx, null, void 0, void 0, fx, px.useVertexAlpha, px.material);
      return zx(px).applyToMesh(kx, px.updatable), kx
    }

    function ax(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Zx = px.colors ? [px.colors] : null;
      return sx(xx, {
        lines: [px.points],
        updatable: px.updatable,
        instance: px.instance,
        colors: Zx,
        useVertexAlpha: px.useVertexAlpha,
        material: px.material
      }, gx)
    }

    function wx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Ux = px.points,
        Fx = px.instance,
        zx = px.gapSize || 1,
        sx = px.dashSize || 3;
      if (Fx) {
        const xx = xx => {
          const px = Zx.o.Zero(),
            gx = xx.length / 6;
          let Px, bx, fx, zx, kx = 0,
            sx = 0;
          for (fx = 0; fx < Ux.length - 1; fx++) Ux[fx + 1].subtractToRef(Ux[fx], px), kx += px.length();
          const ax = kx / gx,
            wx = Fx._creationDataStorage.dashSize,
            Nx = wx * ax / (wx + Fx._creationDataStorage.gapSize);
          for (fx = 0; fx < Ux.length - 1; fx++)
            for (Ux[fx + 1].subtractToRef(Ux[fx], px), Px = Math.floor(px.length() / ax), px.normalize(), zx = 0; zx < Px && sx < xx.length;) bx = ax * zx, xx[sx] = Ux[fx].x + bx * px.x, xx[sx + 1] = Ux[fx].y + bx * px.y, xx[sx + 2] = Ux[fx].z + bx * px.z, xx[sx + 3] = Ux[fx].x + (bx + Nx) * px.x, xx[sx + 4] = Ux[fx].y + (bx + Nx) * px.y, xx[sx + 5] = Ux[fx].z + (bx + Nx) * px.z, sx += 6, zx++;
          for (; sx < xx.length;) xx[sx] = Ux[fx].x, xx[sx + 1] = Ux[fx].y, xx[sx + 2] = Ux[fx].z, sx += 3
        };
        return (px.dashNb || px.dashSize || px.gapSize || px.useVertexAlpha || px.material) && fx.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), Fx.updateMeshPositions(xx, !1), Fx
      }
      const ax = new bx.d(xx, gx, null, void 0, void 0, void 0, px.useVertexAlpha, px.material);
      return kx(px).applyToMesh(ax, px.updatable), ax._creationDataStorage = new Px.g, ax._creationDataStorage.dashSize = sx, ax._creationDataStorage.gapSize = zx, ax
    }
    let Nx = !1;
    Nx || (Nx = !0, Ux.b.CreateLineSystem = zx, Ux.b.CreateDashedLines = kx, Px.b.CreateLines = function(xx, px) {
      return ax(xx, {
        points: px,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Px.b.CreateDashedLines = function(xx, px, gx, Zx, Px) {
      return wx(xx, {
        points: px,
        dashSize: gx,
        gapSize: Zx,
        dashNb: Px,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44561: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      e: () => lx
    });
    var Zx, Px, Ux = gx(40779),
      bx = gx(44259),
      Fx = gx(44508),
      fx = gx(44564),
      zx = gx(44391),
      kx = gx(44567),
      sx = gx(44002);
    class ax extends Fx.b {
      _isShaderMaterial(xx) {
        return !!xx && "ShaderMaterial" === xx.getClassName()
      }
      constructor(xx) {
        let px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Zx = arguments.length > 5 ? arguments[5] : void 0,
          Px = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 ? arguments[7] : void 0;
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, px, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Zx, this.useVertexAlpha = Px, this.color = new Ux.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, px && (this.color = px.color.clone(), this.alpha = px.alpha, this.useVertexColor = px.useVertexColor, this.useVertexAlpha = px.useVertexAlpha), this.intersectionThreshold = .1;
        const fx = {
          attributes: [bx.h.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? fx.defines.push("#define VERTEXALPHA") : fx.needAlphaBlending = !1, this.useVertexColor ? (fx.defines.push("#define VERTEXCOLOR"), fx.attributes.push(bx.h.ColorKind)) : (fx.uniforms.push("color"), this._color4 = new Ux.c), Fx) this.material = Fx;
        else {
          this.pG().uN().isWebGPU && !ax.ForceGLSL && (this._shaderLanguage = 1), fx.shaderLanguage = this._shaderLanguage, fx.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([gx.e(704).then((() => gx(57973))), gx.e(710).then((() => gx(57981)))]) : await Promise.all([gx.e(686).then((() => gx(57983))), gx.e(692).then((() => gx(57992)))])
          };
          const xx = new kx.p("colorShader", this.pG(), "color", fx, !1);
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
        const px = this.material;
        if (px === xx) return;
        const gx = px && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(xx), gx && px?.dispose()
      }
      _setInternalMaterial(xx) {
        this._setMaterial(xx), this.material && (this.material.fillMode = zx.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(xx) {}
      _bind(xx, px) {
        if (!this._geometry) return this;
        const gx = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(px, gx) : this._geometry._bind(px, gx, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: xx,
            g: px,
            b: gx
          } = this.color;
          this._color4.set(xx, px, gx, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(xx, px, gx) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Zx = this.pG().uN();
        return this._unIndexed ? Zx.drawArraysType(zx.b.LineListDrawMode, xx.verticesStart, xx.verticesCount, gx) : Zx.drawElementsType(zx.b.LineListDrawMode, xx.indexStart, xx.indexCount, gx), this
      }
      dispose(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || px) && this.material?.dispose(!1, !1, !0), super.dispose(xx)
      }
      clone(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (px && void 0 === px._addToSceneRootNodes) {
          const gx = px;
          return gx.source = this, new ax(xx, this.pG(), gx.parent, gx.source, gx.doNotCloneChildren)
        }
        return new ax(xx, this.pG(), px, this, gx)
      }
      createInstance(xx) {
        const px = new wx(xx, this);
        if (this.Qm) {
          px.Qm = {};
          for (const xx in this.Qm) px.Qm[xx] = this.Qm[xx]
        }
        return px
      }
      serialize(xx) {
        super.serialize(xx), xx.color = this.color.dbx(), xx.alpha = this.alpha
      }
      static Parse(xx, px) {
        const gx = new ax(xx.name, px);
        return gx.color = Ux.b.FromArray(xx.color), gx.alpha = xx.alpha, gx
      }
    }
    ax.ForceGLSL = !1;
    class wx extends fx.e {
      constructor(xx, px) {
        super(xx, px), this.intersectionThreshold = px.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Nx = !1;

    function lx() {
      Nx || (Nx = !0, Fx.b._LinesMeshParser = (xx, px) => ax.Parse(xx, px))
    }(Zx = ax.prototype).enableEdgesRendering ?? (Zx.enableEdgesRendering = (0, sx.l)("LinesMesh", "enableEdgesRendering")), (Px = wx.prototype).enableEdgesRendering ?? (Px.enableEdgesRendering = (0, sx.l)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42396: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(42401);
    const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(px) : null;
    class Ux {
      static DeepCopy(xx, px, gx, Ux) {
        let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Fx = function(xx) {
          const px = [];
          do {
            const gx = Object.getOwnPropertyNames(xx);
            for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return px
        }(xx);
        for (const zx of Fx) {
          if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
          if (zx.endsWith("Observable")) continue;
          if (gx && -1 !== gx.indexOf(zx)) continue;
          const Fx = xx[zx],
            kx = typeof Fx;
          if ("function" !== kx) try {
            if ("object" === kx)
              if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
              else if (Fx instanceof Array) {
              if (px[zx] = [], Fx.length > 0)
                if ("object" == typeof Fx[0])
                  for (let xx = 0; xx < Fx.length; xx++) {
                    const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
                  } else px[zx] = Fx.slice(0)
            } else px[zx] = Px(Fx, px, bx);
            else px[zx] = Fx
          } catch (fx) {
            Zx.c.Warn(fx.message)
          }
        }
      }
    }
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42401: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      static _CheckLimit(xx, px) {
        let gx = Zx._LogLimitOutputs[xx];
        return gx ? gx.current++ : (gx = {
          limit: px,
          current: 1
        }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
      }
      static _GenerateLimitMessage(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = Zx._LogLimitOutputs[xx];
        if (!gx || !Zx.MessageLimitReached) return;
        const Px = this._Levels[px];
        gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
      }
      static _AddLogEntry(xx) {
        Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const px = xx => xx < 10 ? "0" + xx : "" + xx,
          gx = new Date;
        return "[" + px(gx.getHours()) + ":" + px(gx.getMinutes()) + ":" + px(gx.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, px) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Px = Array.isArray(px) ? px[0] : px;
        if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
        const Ux = Zx._FormatMessage(Px),
          bx = this._Levels[xx],
          Fx = Array.isArray(px) ? px.slice(1) : [];
        bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
        const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
        Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
      }
      static get LogCache() {
        return Zx._LogCache
      }
      static ClearLogCache() {
        Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
      }
      static set LogLevels(xx) {
        Zx.Log = Zx._LogDisabled, Zx.Warn = Zx._LogDisabled, Zx.Error = Zx._LogDisabled;
        const px = [Zx.MessageLogLevel, Zx.WarningLogLevel, Zx.ErrorLogLevel];
        for (const gx of px)
          if ((xx & gx) === gx) {
            const xx = this._Levels[gx];
            Zx[xx.name] = Zx._LogEnabled.bind(Zx, gx)
          }
      }
    }
    Zx.NoneLogLevel = 0, Zx.MessageLogLevel = 1, Zx.WarningLogLevel = 2, Zx.ErrorLogLevel = 4, Zx.AllLogLevel = 7, Zx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx._Levels = [{}, {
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
    }], Zx.errorsCount = 0, Zx.Log = Zx._LogEnabled.bind(Zx, Zx.MessageLogLevel), Zx.Warn = Zx._LogEnabled.bind(Zx, Zx.WarningLogLevel), Zx.Error = Zx._LogEnabled.bind(Zx, Zx.ErrorLogLevel)
  },
  44206: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx.d
    });
    var Zx = gx(44208);
    (0, Zx.b)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);