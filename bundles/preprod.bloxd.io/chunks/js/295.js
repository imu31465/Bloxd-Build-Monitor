export const id = 295;
export const ids = [295, 301, 305];
export const modules = {
  44437: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      e: () => rb
    });
    var Yb = Qb(42366),
      Vb = Qb(44202),
      Hb = Qb(44413),
      Sb = {};
    class rb {
      constructor(bb) {
        this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
      }
      add(bb) {
        const Lb = bb.getSimpleName();
        this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(this.noPreventDefault))
      }
      remove(bb) {
        for (const Lb in this.attached) {
          const Qb = this.attached[Lb];
          if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
        }
      }
      removeByType(bb) {
        for (const Lb in this.attached) {
          const Qb = this.attached[Lb];
          Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(bb) {
        const Lb = this.checkInputs;
        return () => {
          Lb(), bb()
        }
      }
      attachInput(bb) {
        this.attachedToElement && bb.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
          for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
        }
      }
      detachElement() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const bb in this.attached) {
          const Lb = this.attached[bb];
          Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(bb) {
        const Lb = {};
        for (const Qb in this.attached) {
          const bb = this.attached[Qb],
            Yb = Vb.b.Serialize(bb);
          Lb[bb.getClassName()] = Yb
        }
        bb.inputsmgr = Lb
      }
      parse(bb) {
        const Lb = bb.inputsmgr;
        if (Lb) {
          this.clear();
          for (const bb in Lb) {
            const Qb = Sb[bb];
            if (Qb) {
              const Yb = Lb[bb],
                Hb = Vb.b.Parse((() => new Qb), Yb, null);
              this.add(Hb)
            }
          }
        } else
          for (const Qb in this.attached) {
            const Lb = Sb[this.attached[Qb].getClassName()];
            if (Lb) {
              const Yb = Vb.b.Parse((() => new Lb), bb, null);
              this.remove(this.attached[Qb]), this.add(Yb)
            }
          }
      }
    }
  },
  44442: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb.b
    });
    var Yb = Qb(44444);
    (0, Yb.e)()
  },
  44444: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      e: () => wb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(40628),
      Sb = Qb(40749),
      rb = Qb(44450),
      fb = Qb(44415),
      mb = Qb(40674);
    let Ab = (() => {
        var bb;
        let Lb, Qb, fb = rb.e,
          mb = [],
          Ab = [],
          Fb = [],
          wb = [];
        return bb = class extends fb {
          constructor(bb, Lb, Qb, Vb) {
            super(bb, Qb, Vb), this.groundColor = (0, Yb.l)(this, mb, new Sb.c(0, 0, 0)), this.direction = ((0, Yb.l)(this, Ab), (0, Yb.l)(this, Fb, void 0)), (0, Yb.l)(this, wb), this.direction = Lb || Hb.l.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(bb) {
            return this.direction = Hb.l.Normalize(bb.subtract(Hb.l.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", Qb.x, Qb.y, Qb.z, 0, Lb), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lb), this
          }
          transferToNodeMaterialEffect(bb, Lb) {
            const Qb = Hb.l.Normalize(this.direction);
            return bb.setFloat3(Lb, Qb.x, Qb.y, Qb.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Hb.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return rb.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(bb, Lb) {
            bb["HEMILIGHT" + Lb] = !0
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(fb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.k)()], Qb = [(0, Vb.A)()], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: bb => "groundColor" in bb,
              get: bb => bb.groundColor,
              set: (bb, Lb) => {
                bb.groundColor = Lb
              }
            },
            metadata: Hb
          }, mb, Ab), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: bb => "direction" in bb,
              get: bb => bb.direction,
              set: (bb, Lb) => {
                bb.direction = Lb
              }
            },
            metadata: Hb
          }, Fb, wb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb
      })(),
      Fb = !1;

    function wb() {
      Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
    }
  },
  40741: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      Color3: () => Yb.c,
      c: () => Yb.e
    });
    var Yb = Qb(40749);
    (0, Yb.h)()
  },
  41345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41349);
    class Vb {
      static GetPlanes(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
        return Vb.GetPlanesToRef(bb, Lb), Lb
      }
      static GetNearPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
      }
      static GetFarPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
      }
      static GetLeftPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
      }
      static GetRightPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
      }
      static GetTopPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
      }
      static GetBottomPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
      }
      static GetPlanesToRef(bb, Lb) {
        Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
      }
      static IsPointInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; Qb++)
          if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
        return !0
      }
    }
  },
  41349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb, Vb) {
        this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
      }
      hrb() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let bb = this.normal.getHashCode();
        return bb = 397 * bb ^ this.d, bb
      }
      normalize() {
        const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lb = 0;
        return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
      }
      transform(bb) {
        const Lb = Vb._TmpMatrix;
        bb.invertToRef(Lb);
        const Qb = Lb.m,
          Yb = this.normal.x,
          Hb = this.normal.y,
          Sb = this.normal.z,
          rb = this.d,
          fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
          mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
          Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
          Fb = Yb * Qb[12] + Hb * Qb[13] + Sb * Qb[14] + rb * Qb[15];
        return new Vb(fb, mb, Ab, Fb)
      }
      dotCoordinate(bb) {
        return this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z + this.d
      }
      copyFromPoints(bb, Lb, Qb) {
        const Yb = Lb.x - bb.x,
          Vb = Lb.y - bb.y,
          Hb = Lb.z - bb.z,
          Sb = Qb.x - bb.x,
          rb = Qb.y - bb.y,
          fb = Qb.z - bb.z,
          mb = Vb * fb - Hb * rb,
          Ab = Hb * Sb - Yb * fb,
          Fb = Yb * rb - Vb * Sb,
          wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
        let Xb;
        return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
      }
      isFrontFacingTo(bb, Lb) {
        return Yb.l.Dot(this.normal, bb) <= Lb
      }
      signedDistanceTo(bb) {
        return Yb.l.Dot(bb, this.normal) + this.d
      }
      static FromArray(bb) {
        return new Vb(bb[0], bb[1], bb[2], bb[3])
      }
      static FromPoints(bb, Lb, Qb) {
        const Yb = new Vb(0, 0, 0, 0);
        return Yb.copyFromPoints(bb, Lb, Qb), Yb
      }
      static FromPositionAndNormal(bb, Lb) {
        const Qb = new Vb(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(bb, Lb, Qb)
      }
      static FromPositionAndNormalToRef(bb, Lb, Qb) {
        return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
      }
      static SignedDistanceToPlaneFromPositionAndNormal(bb, Lb, Qb) {
        const Vb = -(Lb.x * bb.x + Lb.y * bb.y + Lb.z * bb.z);
        return Yb.l.Dot(Qb, Lb) + Vb
      }
    }
    Vb._TmpMatrix = Yb.c.Identity()
  },
  40620: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Matrix: () => Yb.c,
      Quaternion: () => Yb.d,
      RegisterMathVector: () => Yb.g,
      TmpVectors: () => Yb.h,
      Vector2: () => Yb.i,
      jG: () => Yb.l,
      Vector4: () => Yb.m
    });
    var Yb = Qb(40628);
    (0, Yb.g)()
  },
  41678: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb, Yb) {
        this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
      }
      toGlobal(bb, Lb) {
        return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
      }
      toGlobalToRef(bb, Lb, Qb) {
        return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
      }
      clone() {
        return new Yb(this.x, this.y, this.width, this.height)
      }
    }
  },
  44596: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb
    });
    var Yb = Qb(40628),
      Vb = Qb(40749),
      Hb = Qb(44600),
      Sb = Qb(44613),
      rb = Qb(44625);

    function fb(bb) {
      let Lb = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Qb = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Hb = [],
        fb = bb.width || bb.size || 1,
        mb = bb.height || bb.size || 1,
        Ab = bb.depth || bb.size || 1,
        Fb = bb.wrap || !1;
      let wb = void 0 === bb.topBaseAt ? 1 : bb.topBaseAt,
        Xb = void 0 === bb.bottomBaseAt ? 0 : bb.bottomBaseAt;
      wb = (wb + 4) % 4, Xb = (Xb + 4) % 4;
      let Gb = [2, 0, 3, 1][wb],
        Tb = [2, 0, 1, 3][Xb],
        kb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Fb) {
        Lb = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], kb = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let bb = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Qb = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Yb = [17, 18, 19, 16],
          Vb = [22, 23, 20, 21];
        for (; Gb > 0;) bb.unshift(bb.pop()), Yb.unshift(Yb.pop()), Gb--;
        for (; Tb > 0;) Qb.unshift(Qb.pop()), Vb.unshift(Vb.pop()), Tb--;
        bb = bb.flat(), Qb = Qb.flat(), kb = kb.concat(bb).concat(Qb), Lb.push(Yb[0], Yb[2], Yb[3], Yb[0], Yb[1], Yb[2]), Lb.push(Vb[0], Vb[2], Vb[3], Vb[0], Vb[1], Vb[2])
      }
      const ib = [fb / 2, mb / 2, Ab / 2],
        ab = kb.reduce(((bb, Lb, Qb) => bb.concat(Lb * ib[Qb % 3])), []),
        lb = 0 === bb.sideOrientation ? 0 : bb.sideOrientation || Sb.c.DEFAULTSIDE,
        Nb = bb.faceUV || new Array(6),
        sb = bb.faceColors,
        xb = [];
      for (let Sb = 0; Sb < 6; Sb++) void 0 === Nb[Sb] && (Nb[Sb] = new Yb.m(0, 0, 1, 1)), sb && void 0 === sb[Sb] && (sb[Sb] = new Vb.e(1, 1, 1, 1));
      for (let Yb = 0; Yb < 6; Yb++)
        if (Hb.push(Nb[Yb].z, rb.d ? 1 - Nb[Yb].w : Nb[Yb].w), Hb.push(Nb[Yb].x, rb.d ? 1 - Nb[Yb].w : Nb[Yb].w), Hb.push(Nb[Yb].x, rb.d ? 1 - Nb[Yb].y : Nb[Yb].y), Hb.push(Nb[Yb].z, rb.d ? 1 - Nb[Yb].y : Nb[Yb].y), sb)
          for (let bb = 0; bb < 4; bb++) xb.push(sb[Yb].r, sb[Yb].g, sb[Yb].b, sb[Yb].a);
      Sb.c._ComputeSides(lb, ab, Lb, Qb, Hb, bb.frontUVs, bb.backUVs);
      const zb = new Sb.c;
      if (zb.indices = Lb, zb.positions = ab, zb.normals = Qb, zb.uvs = Hb, sb) {
        const bb = lb === Sb.c.DOUBLESIDE ? xb.concat(xb) : xb;
        zb.colors = bb
      }
      return zb
    }

    function mb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Yb = new Hb.b(bb, Qb);
      Lb.sideOrientation = Hb.b._GetDefaultSideOrientation(Lb.sideOrientation), Yb._originalBuilderSideOrientation = Lb.sideOrientation;
      return fb(Lb).applyToMesh(Yb, Lb.updatable), Yb
    }
    let Ab = !1;
    Ab || (Ab = !0, Sb.c.CreateBox = fb, Hb.b.CreateBox = function(bb, Lb) {
      return mb(bb, {
        size: Lb,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44650: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Fb
    });
    var Yb = Qb(40628),
      Vb = Qb(44600),
      Hb = Qb(44613),
      Sb = Qb(44655),
      rb = Qb(44337),
      fb = Qb(42366);

    function mb(bb) {
      const Lb = [],
        Qb = [],
        Yb = bb.lines,
        Vb = bb.colors,
        Sb = [];
      let rb = 0;
      for (let Hb = 0; Hb < Yb.length; Hb++) {
        const bb = Yb[Hb];
        for (let Yb = 0; Yb < bb.length; Yb++) {
          const {
            x: fb,
            y: mb,
            z: Ab
          } = bb[Yb];
          if (Qb.push(fb, mb, Ab), Vb) {
            const bb = Vb[Hb],
              {
                r: Lb,
                g: Qb,
                b: rb,
                a: fb
              } = bb[Yb];
            Sb.push(Lb, Qb, rb, fb)
          }
          Yb > 0 && (Lb.push(rb - 1), Lb.push(rb)), rb++
        }
      }
      const fb = new Hb.c;
      return fb.indices = Lb, fb.positions = Qb, Vb && (fb.colors = Sb), fb
    }

    function Ab(bb) {
      const Lb = bb.dashSize || 3,
        Qb = bb.gapSize || 1,
        Vb = bb.dashNb || 200,
        Sb = bb.points,
        rb = [],
        fb = [],
        mb = Yb.l.Zero();
      let Ab, Fb, wb, Xb = 0,
        Gb = 0;
      for (wb = 0; wb < Sb.length - 1; wb++) Sb[wb + 1].subtractToRef(Sb[wb], mb), Xb += mb.length();
      const Tb = Xb / Vb,
        kb = Lb * Tb / (Lb + Qb);
      for (wb = 0; wb < Sb.length - 1; wb++) {
        Sb[wb + 1].subtractToRef(Sb[wb], mb), Ab = Math.floor(mb.length() / Tb), mb.normalize();
        for (let bb = 0; bb < Ab; bb++) Fb = Tb * bb, rb.push(Sb[wb].x + Fb * mb.x, Sb[wb].y + Fb * mb.y, Sb[wb].z + Fb * mb.z), rb.push(Sb[wb].x + (Fb + kb) * mb.x, Sb[wb].y + (Fb + kb) * mb.y, Sb[wb].z + (Fb + kb) * mb.z), fb.push(Gb, Gb + 1), Gb += 2
      }
      const ib = new Hb.c;
      return ib.positions = rb, ib.indices = fb, ib
    }

    function Fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Yb = Lb.instance,
        Vb = Lb.lines,
        Hb = Lb.colors;
      if (Yb) {
        const bb = Yb.getVerticesData(rb.j.PositionKind);
        let Lb, Qb;
        Hb && (Lb = Yb.getVerticesData(rb.j.ColorKind));
        let Sb = 0,
          fb = 0;
        for (let Yb = 0; Yb < Vb.length; Yb++) {
          const rb = Vb[Yb];
          for (let Vb = 0; Vb < rb.length; Vb++) bb[Sb] = rb[Vb].x, bb[Sb + 1] = rb[Vb].y, bb[Sb + 2] = rb[Vb].z, Hb && Lb && (Qb = Hb[Yb], Lb[fb] = Qb[Vb].r, Lb[fb + 1] = Qb[Vb].g, Lb[fb + 2] = Qb[Vb].b, Lb[fb + 3] = Qb[Vb].a, fb += 4), Sb += 3
        }
        return Yb.updateVerticesData(rb.j.PositionKind, bb, !1, !1), Hb && Lb && Yb.updateVerticesData(rb.j.ColorKind, Lb, !1, !1), Yb.refreshBoundingInfo(), Yb
      }
      const fb = !!Hb,
        Ab = new Sb.d(bb, Qb, null, void 0, void 0, fb, Lb.useVertexAlpha, Lb.material);
      return mb(Lb).applyToMesh(Ab, Lb.updatable), Ab
    }

    function wb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Yb = Lb.colors ? [Lb.colors] : null;
      return Fb(bb, {
        lines: [Lb.points],
        updatable: Lb.updatable,
        instance: Lb.instance,
        colors: Yb,
        useVertexAlpha: Lb.useVertexAlpha,
        material: Lb.material
      }, Qb)
    }

    function Xb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Hb = Lb.points,
        rb = Lb.instance,
        mb = Lb.gapSize || 1,
        Fb = Lb.dashSize || 3;
      if (rb) {
        const bb = bb => {
          const Lb = Yb.l.Zero(),
            Qb = bb.length / 6;
          let Vb, Sb, fb, mb, Ab = 0,
            Fb = 0;
          for (fb = 0; fb < Hb.length - 1; fb++) Hb[fb + 1].subtractToRef(Hb[fb], Lb), Ab += Lb.length();
          const wb = Ab / Qb,
            Xb = rb._creationDataStorage.dashSize,
            Gb = Xb * wb / (Xb + rb._creationDataStorage.gapSize);
          for (fb = 0; fb < Hb.length - 1; fb++)
            for (Hb[fb + 1].subtractToRef(Hb[fb], Lb), Vb = Math.floor(Lb.length() / wb), Lb.normalize(), mb = 0; mb < Vb && Fb < bb.length;) Sb = wb * mb, bb[Fb] = Hb[fb].x + Sb * Lb.x, bb[Fb + 1] = Hb[fb].y + Sb * Lb.y, bb[Fb + 2] = Hb[fb].z + Sb * Lb.z, bb[Fb + 3] = Hb[fb].x + (Sb + Gb) * Lb.x, bb[Fb + 4] = Hb[fb].y + (Sb + Gb) * Lb.y, bb[Fb + 5] = Hb[fb].z + (Sb + Gb) * Lb.z, Fb += 6, mb++;
          for (; Fb < bb.length;) bb[Fb] = Hb[fb].x, bb[Fb + 1] = Hb[fb].y, bb[Fb + 2] = Hb[fb].z, Fb += 3
        };
        return (Lb.dashNb || Lb.dashSize || Lb.gapSize || Lb.useVertexAlpha || Lb.material) && fb.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), rb.updateMeshPositions(bb, !1), rb
      }
      const wb = new Sb.d(bb, Qb, null, void 0, void 0, void 0, Lb.useVertexAlpha, Lb.material);
      return Ab(Lb).applyToMesh(wb, Lb.updatable), wb._creationDataStorage = new Vb.j, wb._creationDataStorage.dashSize = Fb, wb._creationDataStorage.gapSize = mb, wb
    }
    let Gb = !1;
    Gb || (Gb = !0, Hb.c.CreateLineSystem = mb, Hb.c.CreateDashedLines = Ab, Vb.b.CreateLines = function(bb, Lb) {
      return wb(bb, {
        points: Lb,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Vb.b.CreateDashedLines = function(bb, Lb, Qb, Yb, Vb) {
      return Xb(bb, {
        points: Lb,
        dashSize: Qb,
        gapSize: Yb,
        dashNb: Vb,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44655: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb,
      e: () => Tb
    });
    var Yb, Vb, Hb = Qb(40749),
      Sb = Qb(44337),
      rb = Qb(44600),
      fb = Qb(44661),
      mb = Qb(44475),
      Ab = Qb(44663),
      Fb = Qb(44066);
    class wb extends rb.b {
      _isShaderMaterial(bb) {
        return !!bb && "ShaderMaterial" === bb.getClassName()
      }
      constructor(bb) {
        let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Yb = arguments.length > 5 ? arguments[5] : void 0,
          Vb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 ? arguments[7] : void 0;
        super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lb, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Yb, this.useVertexAlpha = Vb, this.color = new Hb.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Lb && (this.color = Lb.color.clone(), this.alpha = Lb.alpha, this.useVertexColor = Lb.useVertexColor, this.useVertexAlpha = Lb.useVertexAlpha), this.intersectionThreshold = .1;
        const fb = {
          attributes: [Sb.j.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? fb.defines.push("#define VERTEXALPHA") : fb.needAlphaBlending = !1, this.useVertexColor ? (fb.defines.push("#define VERTEXCOLOR"), fb.attributes.push(Sb.j.ColorKind)) : (fb.uniforms.push("color"), this._color4 = new Hb.e), rb) this.material = rb;
        else {
          this.N_().MG().isWebGPU && !wb.ForceGLSL && (this._shaderLanguage = 1), fb.shaderLanguage = this._shaderLanguage, fb.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([Qb.e(704).then((() => Qb(58144))), Qb.e(710).then((() => Qb(58149)))]) : await Promise.all([Qb.e(686).then((() => Qb(58156))), Qb.e(692).then((() => Qb(58164)))])
          };
          const bb = new Ab.n("colorShader", this.N_(), "color", fb, !1);
          bb.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(bb)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(bb) {
        const Lb = this.material;
        if (Lb === bb) return;
        const Qb = Lb && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(bb), Qb && Lb?.dispose()
      }
      _setInternalMaterial(bb) {
        this._setMaterial(bb), this.material && (this.material.fillMode = mb.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(bb) {}
      _bind(bb, Lb) {
        if (!this._geometry) return this;
        const Qb = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lb, Qb) : this._geometry._bind(Lb, Qb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: bb,
            g: Lb,
            b: Qb
          } = this.color;
          this._color4.set(bb, Lb, Qb, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(bb, Lb, Qb) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Yb = this.N_().MG();
        return this._unIndexed ? Yb.drawArraysType(mb.c.LineListDrawMode, bb.verticesStart, bb.verticesCount, Qb) : Yb.drawElementsType(mb.c.LineListDrawMode, bb.indexStart, bb.indexCount, Qb), this
      }
      dispose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lb) && this.material?.dispose(!1, !1, !0), super.dispose(bb)
      }
      clone(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (Lb && void 0 === Lb._addToSceneRootNodes) {
          const Qb = Lb;
          return Qb.source = this, new wb(bb, this.N_(), Qb.parent, Qb.source, Qb.doNotCloneChildren)
        }
        return new wb(bb, this.N_(), Lb, this, Qb)
      }
      createInstance(bb) {
        const Lb = new Xb(bb, this);
        if (this.o9) {
          Lb.o9 = {};
          for (const bb in this.o9) Lb.o9[bb] = this.o9[bb]
        }
        return Lb
      }
      serialize(bb) {
        super.serialize(bb), bb.color = this.color.hrb(), bb.alpha = this.alpha
      }
      static Parse(bb, Lb) {
        const Qb = new wb(bb.name, Lb);
        return Qb.color = Hb.c.FromArray(bb.color), Qb.alpha = bb.alpha, Qb
      }
    }
    wb.ForceGLSL = !1;
    class Xb extends fb.e {
      constructor(bb, Lb) {
        super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Gb = !1;

    function Tb() {
      Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
    }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42366);
    const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
      ...bb
    } : null : bb.clone(Lb) : null;
    class Hb {
      static DeepCopy(bb, Lb, Qb, Hb) {
        let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rb = function(bb) {
          const Lb = [];
          do {
            const Qb = Object.getOwnPropertyNames(bb);
            for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
          } while (bb = Object.getPrototypeOf(bb));
          return Lb
        }(bb);
        for (const mb of rb) {
          if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
          if (mb.endsWith("Observable")) continue;
          if (Qb && -1 !== Qb.indexOf(mb)) continue;
          const rb = bb[mb],
            Ab = typeof rb;
          if ("function" !== Ab) try {
            if ("object" === Ab)
              if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
              else if (rb instanceof Array) {
              if (Lb[mb] = [], rb.length > 0)
                if ("object" == typeof rb[0])
                  for (let bb = 0; bb < rb.length; bb++) {
                    const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
                  } else Lb[mb] = rb.slice(0)
            } else Lb[mb] = Vb(rb, Lb, Sb);
            else Lb[mb] = rb
          } catch (fb) {
            Yb.d.Warn(fb.message)
          }
        }
      }
    }
  },
  41507: (bb, Lb, Qb) => {
    function Yb() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
        const Lb = 16 * Math.random() | 0;
        return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  42366: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static _CheckLimit(bb, Lb) {
        let Qb = Yb._LogLimitOutputs[bb];
        return Qb ? Qb.current++ : (Qb = {
          limit: Lb,
          current: 1
        }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
      }
      static _GenerateLimitMessage(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = Yb._LogLimitOutputs[bb];
        if (!Qb || !Yb.MessageLimitReached) return;
        const Vb = this._Levels[Lb];
        Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
      }
      static _AddLogEntry(bb) {
        Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
      }
      static _FormatMessage(bb) {
        const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
          Qb = new Date;
        return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
      }
      static _LogDisabled(bb, Lb) {}
      static _LogEnabled() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
        if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
        const Hb = Yb._FormatMessage(Vb),
          Sb = this._Levels[bb],
          rb = Array.isArray(Lb) ? Lb.slice(1) : [];
        Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
        const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
        Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
      }
      static get LogCache() {
        return Yb._LogCache
      }
      static ClearLogCache() {
        Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
      }
      static set LogLevels(bb) {
        Yb.Log = Yb._LogDisabled, Yb.Warn = Yb._LogDisabled, Yb.Error = Yb._LogDisabled;
        const Lb = [Yb.MessageLogLevel, Yb.WarningLogLevel, Yb.ErrorLogLevel];
        for (const Qb of Lb)
          if ((bb & Qb) === Qb) {
            const bb = this._Levels[Qb];
            Yb[bb.name] = Yb._LogEnabled.bind(Yb, Qb)
          }
      }
    }
    Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels = [{}, {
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
    }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
  },
  44275: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.g
    });
    var Yb = Qb(44283);
    (0, Yb.c)()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);