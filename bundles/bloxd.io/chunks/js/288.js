export const id = 288;
export const ids = [288, 294, 298];
export const modules = {
  43700: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => iF
    });
    var KF = IF(41720),
      sF = IF(43481),
      AF = IF(43672),
      uF = {};
    class iF {
      constructor(FF) {
        this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
      }
      add(FF) {
        const cF = FF.getSimpleName();
        this.attached[cF] ? KF.e.Warn("camera input of type " + cF + " already exists on camera") : (this.attached[cF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(this.noPreventDefault))
      }
      remove(FF) {
        for (const cF in this.attached) {
          const IF = this.attached[cF];
          if (IF === FF) return IF.detachControl(), IF.camera = null, delete this.attached[cF], void this.rebuildInputCheck()
        }
      }
      removeByType(FF) {
        for (const cF in this.attached) {
          const IF = this.attached[cF];
          IF.getClassName() === FF && (IF.detachControl(), IF.camera = null, delete this.attached[cF], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(FF) {
        const cF = this.checkInputs;
        return () => {
          cF(), FF()
        }
      }
      attachInput(FF) {
        this.attachedToElement && FF.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          FF = !AF.d.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
          for (const cF in this.attached) this.attached[cF].attachControl(FF)
        }
      }
      detachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const cF in this.attached) this.attached[cF].detachControl(), FF && (this.attached[cF].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const FF in this.attached) {
          const cF = this.attached[FF];
          cF.checkInputs && (this.checkInputs = this._addCheckInputs(cF.checkInputs.bind(cF)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(FF) {
        const cF = {};
        for (const IF in this.attached) {
          const FF = this.attached[IF],
            KF = sF.b.Serialize(FF);
          cF[FF.getClassName()] = KF
        }
        FF.inputsmgr = cF
      }
      parse(FF) {
        const cF = FF.inputsmgr;
        if (cF) {
          this.clear();
          for (const FF in cF) {
            const IF = uF[FF];
            if (IF) {
              const KF = cF[FF],
                AF = sF.b.Parse((() => new IF), KF, null);
              this.add(AF)
            }
          }
        } else
          for (const IF in this.attached) {
            const cF = uF[this.attached[IF].getClassName()];
            if (cF) {
              const KF = sF.b.Parse((() => new cF), FF, null);
              this.remove(this.attached[IF]), this.add(KF)
            }
          }
      }
    }
  },
  43705: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF.e
    });
    var KF = IF(43708);
    (0, KF.g)()
  },
  43708: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      g: () => kF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(40071),
      uF = IF(40184),
      iF = IF(43715),
      bF = IF(43675),
      oF = IF(40111);
    let rF = (() => {
        var FF;
        let cF, IF, bF = iF.c,
          oF = [],
          rF = [],
          GF = [],
          kF = [];
        return FF = class extends bF {
          constructor(FF, cF, IF, sF) {
            super(FF, IF, sF), this.groundColor = (0, KF.h)(this, oF, new uF.d(0, 0, 0)), this.direction = ((0, KF.h)(this, rF), (0, KF.h)(this, GF, void 0)), (0, KF.h)(this, kF), this.direction = cF || AF.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(FF) {
            return this.direction = AF.o.Normalize(FF.subtract(AF.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", IF.x, IF.y, IF.z, 0, cF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), cF), this
          }
          transferToNodeMaterialEffect(FF, cF) {
            const IF = AF.o.Normalize(this.direction);
            return FF.setFloat3(cF, IF.x, IF.y, IF.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = AF.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return iF.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(FF, cF) {
            FF["HEMILIGHT" + cF] = !0
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.k)()], IF = [(0, sF.I)()], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: FF => "groundColor" in FF,
              get: FF => FF.groundColor,
              set: (FF, cF) => {
                FF.groundColor = cF
              }
            },
            metadata: AF
          }, oF, rF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: FF => "direction" in FF,
              get: FF => FF.direction,
              set: (FF, cF) => {
                FF.direction = cF
              }
            },
            metadata: AF
          }, GF, kF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      GF = !1;

    function kF() {
      GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
    }
  },
  40175: (FF, cF, IF) => {
    IF.d(cF, {
      Color3: () => KF.d,
      c: () => KF.e
    });
    var KF = IF(40184);
    (0, KF.h)()
  },
  40754: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40762);
    class sF {
      static GetPlanes(FF) {
        const cF = [];
        for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
        return sF.GetPlanesToRef(FF, cF), cF
      }
      static GetNearPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
      }
      static GetFarPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
      }
      static GetLeftPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
      }
      static GetRightPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
      }
      static GetTopPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
      }
      static GetBottomPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
      }
      static GetPlanesToRef(FF, cF) {
        sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
      }
      static IsPointInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; IF++)
          if (cF[IF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40762: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF, sF) {
        this.normal = new KF.o(FF, cF, IF), this.d = sF
      }
      fuF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let cF = 0;
        return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
      }
      transform(FF) {
        const cF = sF._TmpMatrix;
        FF.invertToRef(cF);
        const IF = cF.m,
          KF = this.normal.x,
          AF = this.normal.y,
          uF = this.normal.z,
          iF = this.d,
          bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
          oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
          rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
          GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
        return new sF(bF, oF, rF, GF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, cF, IF) {
        const KF = cF.x - FF.x,
          sF = cF.y - FF.y,
          AF = cF.z - FF.z,
          uF = IF.x - FF.x,
          iF = IF.y - FF.y,
          bF = IF.z - FF.z,
          oF = sF * bF - AF * iF,
          rF = AF * uF - KF * bF,
          GF = KF * iF - sF * uF,
          kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
        let QF;
        return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, cF) {
        return KF.o.Dot(this.normal, FF) <= cF
      }
      signedDistanceTo(FF) {
        return KF.o.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new sF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, cF, IF) {
        const KF = new sF(0, 0, 0, 0);
        return KF.copyFromPoints(FF, cF, IF), KF
      }
      static FromPositionAndNormal(FF, cF) {
        const IF = new sF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, cF, IF)
      }
      static FromPositionAndNormalToRef(FF, cF, IF) {
        return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
        const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
        return KF.o.Dot(IF, cF) + sF
      }
    }
    sF._TmpMatrix = KF.e.Identity()
  },
  40068: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Matrix: () => KF.e,
      Quaternion: () => KF.h,
      RegisterMathVector: () => KF.i,
      TmpVectors: () => KF.l,
      Vector2: () => KF.n,
      vY: () => KF.o,
      Vector4: () => KF.r
    });
    var KF = IF(40071);
    (0, KF.i)()
  },
  41073: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF, KF) {
        this.x = FF, this.y = cF, this.width = IF, this.height = KF
      }
      toGlobal(FF, cF) {
        return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
      }
      toGlobalToRef(FF, cF, IF) {
        return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
      }
      clone() {
        return new KF(this.x, this.y, this.width, this.height)
      }
    }
  },
  43860: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(40071),
      sF = IF(40184),
      AF = IF(43865),
      uF = IF(43880),
      iF = IF(43894);

    function bF(FF) {
      let cF = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const IF = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        AF = [],
        bF = FF.width || FF.size || 1,
        oF = FF.height || FF.size || 1,
        rF = FF.depth || FF.size || 1,
        GF = FF.wrap || !1;
      let kF = void 0 === FF.topBaseAt ? 1 : FF.topBaseAt,
        QF = void 0 === FF.bottomBaseAt ? 0 : FF.bottomBaseAt;
      kF = (kF + 4) % 4, QF = (QF + 4) % 4;
      let YF = [2, 0, 3, 1][kF],
        zF = [2, 0, 1, 3][QF],
        BF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (GF) {
        cF = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], BF = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let FF = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          IF = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const KF = [17, 18, 19, 16],
          sF = [22, 23, 20, 21];
        for (; YF > 0;) FF.unshift(FF.pop()), KF.unshift(KF.pop()), YF--;
        for (; zF > 0;) IF.unshift(IF.pop()), sF.unshift(sF.pop()), zF--;
        FF = FF.flat(), IF = IF.flat(), BF = BF.concat(FF).concat(IF), cF.push(KF[0], KF[2], KF[3], KF[0], KF[1], KF[2]), cF.push(sF[0], sF[2], sF[3], sF[0], sF[1], sF[2])
      }
      const JF = [bF / 2, oF / 2, rF / 2],
        SF = BF.reduce(((FF, cF, IF) => FF.concat(cF * JF[IF % 3])), []),
        VF = 0 === FF.sideOrientation ? 0 : FF.sideOrientation || uF.d.DEFAULTSIDE,
        tF = FF.faceUV || new Array(6),
        RF = FF.faceColors,
        pF = [];
      for (let uF = 0; uF < 6; uF++) void 0 === tF[uF] && (tF[uF] = new KF.r(0, 0, 1, 1)), RF && void 0 === RF[uF] && (RF[uF] = new sF.e(1, 1, 1, 1));
      for (let KF = 0; KF < 6; KF++)
        if (AF.push(tF[KF].z, iF.e ? 1 - tF[KF].w : tF[KF].w), AF.push(tF[KF].x, iF.e ? 1 - tF[KF].w : tF[KF].w), AF.push(tF[KF].x, iF.e ? 1 - tF[KF].y : tF[KF].y), AF.push(tF[KF].z, iF.e ? 1 - tF[KF].y : tF[KF].y), RF)
          for (let FF = 0; FF < 4; FF++) pF.push(RF[KF].r, RF[KF].g, RF[KF].b, RF[KF].a);
      uF.d._ComputeSides(VF, SF, cF, IF, AF, FF.frontUVs, FF.backUVs);
      const fF = new uF.d;
      if (fF.indices = cF, fF.positions = SF, fF.normals = IF, fF.uvs = AF, RF) {
        const FF = VF === uF.d.DOUBLESIDE ? pF.concat(pF) : pF;
        fF.colors = FF
      }
      return fF
    }

    function oF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const KF = new AF.b(FF, IF);
      cF.sideOrientation = AF.b._GetDefaultSideOrientation(cF.sideOrientation), KF._originalBuilderSideOrientation = cF.sideOrientation;
      return bF(cF).applyToMesh(KF, cF.updatable), KF
    }
    let rF = !1;
    rF || (rF = !0, uF.d.CreateBox = bF, AF.b.CreateBox = function(FF, cF) {
      return oF(FF, {
        size: cF,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43912: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF
    });
    var KF = IF(40071),
      sF = IF(43865),
      AF = IF(43880),
      uF = IF(43914),
      iF = IF(43592),
      bF = IF(41720);

    function oF(FF) {
      const cF = [],
        IF = [],
        KF = FF.lines,
        sF = FF.colors,
        uF = [];
      let iF = 0;
      for (let AF = 0; AF < KF.length; AF++) {
        const FF = KF[AF];
        for (let KF = 0; KF < FF.length; KF++) {
          const {
            x: bF,
            y: oF,
            z: rF
          } = FF[KF];
          if (IF.push(bF, oF, rF), sF) {
            const FF = sF[AF],
              {
                r: cF,
                g: IF,
                b: iF,
                a: bF
              } = FF[KF];
            uF.push(cF, IF, iF, bF)
          }
          KF > 0 && (cF.push(iF - 1), cF.push(iF)), iF++
        }
      }
      const bF = new AF.d;
      return bF.indices = cF, bF.positions = IF, sF && (bF.colors = uF), bF
    }

    function rF(FF) {
      const cF = FF.dashSize || 3,
        IF = FF.gapSize || 1,
        sF = FF.dashNb || 200,
        uF = FF.points,
        iF = [],
        bF = [],
        oF = KF.o.Zero();
      let rF, GF, kF, QF = 0,
        YF = 0;
      for (kF = 0; kF < uF.length - 1; kF++) uF[kF + 1].subtractToRef(uF[kF], oF), QF += oF.length();
      const zF = QF / sF,
        BF = cF * zF / (cF + IF);
      for (kF = 0; kF < uF.length - 1; kF++) {
        uF[kF + 1].subtractToRef(uF[kF], oF), rF = Math.floor(oF.length() / zF), oF.normalize();
        for (let FF = 0; FF < rF; FF++) GF = zF * FF, iF.push(uF[kF].x + GF * oF.x, uF[kF].y + GF * oF.y, uF[kF].z + GF * oF.z), iF.push(uF[kF].x + (GF + BF) * oF.x, uF[kF].y + (GF + BF) * oF.y, uF[kF].z + (GF + BF) * oF.z), bF.push(YF, YF + 1), YF += 2
      }
      const JF = new AF.d;
      return JF.positions = iF, JF.indices = bF, JF
    }

    function GF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const KF = cF.instance,
        sF = cF.lines,
        AF = cF.colors;
      if (KF) {
        const FF = KF.getVerticesData(iF.o.PositionKind);
        let cF, IF;
        AF && (cF = KF.getVerticesData(iF.o.ColorKind));
        let uF = 0,
          bF = 0;
        for (let KF = 0; KF < sF.length; KF++) {
          const iF = sF[KF];
          for (let sF = 0; sF < iF.length; sF++) FF[uF] = iF[sF].x, FF[uF + 1] = iF[sF].y, FF[uF + 2] = iF[sF].z, AF && cF && (IF = AF[KF], cF[bF] = IF[sF].r, cF[bF + 1] = IF[sF].g, cF[bF + 2] = IF[sF].b, cF[bF + 3] = IF[sF].a, bF += 4), uF += 3
        }
        return KF.updateVerticesData(iF.o.PositionKind, FF, !1, !1), AF && cF && KF.updateVerticesData(iF.o.ColorKind, cF, !1, !1), KF.refreshBoundingInfo(), KF
      }
      const bF = !!AF,
        rF = new uF.b(FF, IF, null, void 0, void 0, bF, cF.useVertexAlpha, cF.material);
      return oF(cF).applyToMesh(rF, cF.updatable), rF
    }

    function kF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const KF = cF.colors ? [cF.colors] : null;
      return GF(FF, {
        lines: [cF.points],
        updatable: cF.updatable,
        instance: cF.instance,
        colors: KF,
        useVertexAlpha: cF.useVertexAlpha,
        material: cF.material
      }, IF)
    }

    function QF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AF = cF.points,
        iF = cF.instance,
        oF = cF.gapSize || 1,
        GF = cF.dashSize || 3;
      if (iF) {
        const FF = FF => {
          const cF = KF.o.Zero(),
            IF = FF.length / 6;
          let sF, uF, bF, oF, rF = 0,
            GF = 0;
          for (bF = 0; bF < AF.length - 1; bF++) AF[bF + 1].subtractToRef(AF[bF], cF), rF += cF.length();
          const kF = rF / IF,
            QF = iF._creationDataStorage.dashSize,
            YF = QF * kF / (QF + iF._creationDataStorage.gapSize);
          for (bF = 0; bF < AF.length - 1; bF++)
            for (AF[bF + 1].subtractToRef(AF[bF], cF), sF = Math.floor(cF.length() / kF), cF.normalize(), oF = 0; oF < sF && GF < FF.length;) uF = kF * oF, FF[GF] = AF[bF].x + uF * cF.x, FF[GF + 1] = AF[bF].y + uF * cF.y, FF[GF + 2] = AF[bF].z + uF * cF.z, FF[GF + 3] = AF[bF].x + (uF + YF) * cF.x, FF[GF + 4] = AF[bF].y + (uF + YF) * cF.y, FF[GF + 5] = AF[bF].z + (uF + YF) * cF.z, GF += 6, oF++;
          for (; GF < FF.length;) FF[GF] = AF[bF].x, FF[GF + 1] = AF[bF].y, FF[GF + 2] = AF[bF].z, GF += 3
        };
        return (cF.dashNb || cF.dashSize || cF.gapSize || cF.useVertexAlpha || cF.material) && bF.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), iF.updateMeshPositions(FF, !1), iF
      }
      const kF = new uF.b(FF, IF, null, void 0, void 0, void 0, cF.useVertexAlpha, cF.material);
      return rF(cF).applyToMesh(kF, cF.updatable), kF._creationDataStorage = new sF.g, kF._creationDataStorage.dashSize = GF, kF._creationDataStorage.gapSize = oF, kF
    }
    let YF = !1;
    YF || (YF = !0, AF.d.CreateLineSystem = oF, AF.d.CreateDashedLines = rF, sF.b.CreateLines = function(FF, cF) {
      return kF(FF, {
        points: cF,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, sF.b.CreateDashedLines = function(FF, cF, IF, KF, sF) {
      return QF(FF, {
        points: cF,
        dashSize: IF,
        gapSize: KF,
        dashNb: sF,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43914: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      c: () => zF
    });
    var KF, sF, AF = IF(40184),
      uF = IF(43592),
      iF = IF(43865),
      bF = IF(43922),
      oF = IF(43757),
      rF = IF(43926),
      GF = IF(43351);
    class kF extends iF.b {
      _isShaderMaterial(FF) {
        return !!FF && "ShaderMaterial" === FF.getClassName()
      }
      constructor(FF) {
        let cF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          KF = arguments.length > 5 ? arguments[5] : void 0,
          sF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 ? arguments[7] : void 0;
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, cF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = KF, this.useVertexAlpha = sF, this.color = new AF.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, cF && (this.color = cF.color.clone(), this.alpha = cF.alpha, this.useVertexColor = cF.useVertexColor, this.useVertexAlpha = cF.useVertexAlpha), this.intersectionThreshold = .1;
        const bF = {
          attributes: [uF.o.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? bF.defines.push("#define VERTEXALPHA") : bF.needAlphaBlending = !1, this.useVertexColor ? (bF.defines.push("#define VERTEXCOLOR"), bF.attributes.push(uF.o.ColorKind)) : (bF.uniforms.push("color"), this._color4 = new AF.e), iF) this.material = iF;
        else {
          this.vN().gY().isWebGPU && !kF.ForceGLSL && (this._shaderLanguage = 1), bF.shaderLanguage = this._shaderLanguage, bF.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([IF.e(696).then((() => IF(57394))), IF.e(702).then((() => IF(57400)))]) : await Promise.all([IF.e(678).then((() => IF(57408))), IF.e(684).then((() => IF(57414)))])
          };
          const FF = new rF.o("colorShader", this.vN(), "color", bF, !1);
          FF.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(FF)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(FF) {
        const cF = this.material;
        if (cF === FF) return;
        const IF = cF && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(FF), IF && cF?.dispose()
      }
      _setInternalMaterial(FF) {
        this._setMaterial(FF), this.material && (this.material.fillMode = oF.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(FF) {}
      _bind(FF, cF) {
        if (!this._geometry) return this;
        const IF = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(cF, IF) : this._geometry._bind(cF, IF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: FF,
            g: cF,
            b: IF
          } = this.color;
          this._color4.set(FF, cF, IF, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(FF, cF, IF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const KF = this.vN().gY();
        return this._unIndexed ? KF.drawArraysType(oF.c.LineListDrawMode, FF.verticesStart, FF.verticesCount, IF) : KF.drawElementsType(oF.c.LineListDrawMode, FF.indexStart, FF.indexCount, IF), this
      }
      dispose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || cF) && this.material?.dispose(!1, !1, !0), super.dispose(FF)
      }
      clone(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (cF && void 0 === cF._addToSceneRootNodes) {
          const IF = cF;
          return IF.source = this, new kF(FF, this.vN(), IF.parent, IF.source, IF.doNotCloneChildren)
        }
        return new kF(FF, this.vN(), cF, this, IF)
      }
      createInstance(FF) {
        const cF = new QF(FF, this);
        if (this.cW) {
          cF.cW = {};
          for (const FF in this.cW) cF.cW[FF] = this.cW[FF]
        }
        return cF
      }
      serialize(FF) {
        super.serialize(FF), FF.color = this.color.fuF(), FF.alpha = this.alpha
      }
      static Parse(FF, cF) {
        const IF = new kF(FF.name, cF);
        return IF.color = AF.d.FromArray(FF.color), IF.alpha = FF.alpha, IF
      }
    }
    kF.ForceGLSL = !1;
    class QF extends bF.b {
      constructor(FF, cF) {
        super(FF, cF), this.intersectionThreshold = cF.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let YF = !1;

    function zF() {
      YF || (YF = !0, iF.b._LinesMeshParser = (FF, cF) => kF.Parse(FF, cF))
    }(KF = kF.prototype).enableEdgesRendering ?? (KF.enableEdgesRendering = (0, GF.h)("LinesMesh", "enableEdgesRendering")), (sF = QF.prototype).enableEdgesRendering ?? (sF.enableEdgesRendering = (0, GF.h)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  },
  43543: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF.g
    });
    var KF = IF(43549);
    (0, KF.c)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);