export const id = 296;
export const ids = [296, 302, 306];
export const modules = {
  44792: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      e: () => GP
    });
    var AP = RP(42702),
      fP = RP(44574),
      sP = RP(44764),
      SP = {};
    class GP {
      constructor(PP) {
        this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
      }
      add(PP) {
        const JP = PP.getSimpleName();
        this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(this.noPreventDefault))
      }
      remove(PP) {
        for (const JP in this.attached) {
          const RP = this.attached[JP];
          if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
        }
      }
      removeByType(PP) {
        for (const JP in this.attached) {
          const RP = this.attached[JP];
          RP.getClassName() === PP && (RP.detachControl(), RP.camera = null, delete this.attached[JP], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(PP) {
        const JP = this.checkInputs;
        return () => {
          JP(), PP()
        }
      }
      attachInput(PP) {
        this.attachedToElement && PP.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          PP = !sP.e.ForceAttachControlToAlwaysPreventDefault && PP, this.attachedToElement = !0, this.noPreventDefault = PP;
          for (const JP in this.attached) this.attached[JP].attachControl(PP)
        }
      }
      detachElement() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const JP in this.attached) this.attached[JP].detachControl(), PP && (this.attached[JP].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const PP in this.attached) {
          const JP = this.attached[PP];
          JP.checkInputs && (this.checkInputs = this._addCheckInputs(JP.checkInputs.bind(JP)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(PP) {
        const JP = {};
        for (const RP in this.attached) {
          const PP = this.attached[RP],
            AP = fP.d.Serialize(PP);
          JP[PP.getClassName()] = AP
        }
        PP.inputsmgr = JP
      }
      parse(PP) {
        const JP = PP.inputsmgr;
        if (JP) {
          this.clear();
          for (const PP in JP) {
            const RP = SP[PP];
            if (RP) {
              const AP = JP[PP],
                sP = fP.d.Parse((() => new RP), AP, null);
              this.add(sP)
            }
          }
        } else
          for (const RP in this.attached) {
            const JP = SP[this.attached[RP].getClassName()];
            if (JP) {
              const AP = fP.d.Parse((() => new JP), PP, null);
              this.remove(this.attached[RP]), this.add(AP)
            }
          }
      }
    }
  },
  44799: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP.c
    });
    var AP = RP(44805);
    (0, AP.f)()
  },
  44805: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP
    });
    var AP = RP(44547),
      fP = RP(44553),
      sP = RP(40968),
      SP = RP(41088),
      GP = RP(44813),
      lP = RP(44769),
      wP = RP(41014);
    let IP = (() => {
        var PP;
        let JP, RP, lP = GP.d,
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        return PP = class extends lP {
          constructor(PP, JP, RP, fP) {
            super(PP, RP, fP), this.groundColor = (0, AP.l)(this, wP, new SP.c(0, 0, 0)), this.direction = ((0, AP.l)(this, IP), (0, AP.l)(this, gP, void 0)), (0, AP.l)(this, jP), this.direction = JP || sP.s.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(PP) {
            return this.direction = sP.s.Normalize(PP.subtract(sP.s.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", RP.x, RP.y, RP.z, 0, JP), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), JP), this
          }
          transferToNodeMaterialEffect(PP, JP) {
            const RP = sP.s.Normalize(this.direction);
            return PP.setFloat3(JP, RP.x, RP.y, RP.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = sP.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return GP.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(PP, JP) {
            PP["HEMILIGHT" + JP] = !0
          }
        }, (() => {
          const sP = "function" === typeof Symbol && Symbol.metadata ? Object.create(lP[Symbol.metadata] ?? null) : void 0;
          JP = [(0, fP.k)()], RP = [(0, fP.D)()], (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "groundColor" in PP,
              get: PP => PP.groundColor,
              set: (PP, JP) => {
                PP.groundColor = JP
              }
            },
            metadata: sP
          }, wP, IP), (0, AP.j)(null, null, RP, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: PP => "direction" in PP,
              get: PP => PP.direction,
              set: (PP, JP) => {
                PP.direction = JP
              }
            },
            metadata: sP
          }, gP, jP), sP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sP
          })
        })(), PP
      })(),
      gP = !1;

    function jP() {
      gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
    }
  },
  41084: (PP, JP, RP) => {
    RP.d(JP, {
      Color3: () => AP.c,
      c: () => AP.g
    });
    var AP = RP(41088);
    (0, AP.h)()
  },
  41681: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(41688);
    class fP {
      static GetPlanes(PP) {
        const JP = [];
        for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
        return fP.GetPlanesToRef(PP, JP), JP
      }
      static GetNearPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
      }
      static GetFarPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
      }
      static GetLeftPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
      }
      static GetRightPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
      }
      static GetTopPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
      }
      static GetBottomPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
      }
      static GetPlanesToRef(PP, JP) {
        fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
      }
      static IsPointInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; RP++)
          if (JP[RP].dotCoordinate(PP) < 0) return !1;
        return !0
      }
    }
  },
  41688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP, fP) {
        this.normal = new AP.s(PP, JP, RP), this.d = fP
      }
      sGP() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let PP = this.normal.getHashCode();
        return PP = 397 * PP ^ this.d, PP
      }
      normalize() {
        const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let JP = 0;
        return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
      }
      transform(PP) {
        const JP = fP._TmpMatrix;
        PP.invertToRef(JP);
        const RP = JP.m,
          AP = this.normal.x,
          sP = this.normal.y,
          SP = this.normal.z,
          GP = this.d,
          lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
          wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
          IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
          gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
        return new fP(lP, wP, IP, gP)
      }
      dotCoordinate(PP) {
        return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
      }
      copyFromPoints(PP, JP, RP) {
        const AP = JP.x - PP.x,
          fP = JP.y - PP.y,
          sP = JP.z - PP.z,
          SP = RP.x - PP.x,
          GP = RP.y - PP.y,
          lP = RP.z - PP.z,
          wP = fP * lP - sP * GP,
          IP = sP * SP - AP * lP,
          gP = AP * GP - fP * SP,
          jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
        let vP;
        return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
      }
      isFrontFacingTo(PP, JP) {
        return AP.s.Dot(this.normal, PP) <= JP
      }
      signedDistanceTo(PP) {
        return AP.s.Dot(PP, this.normal) + this.d
      }
      static FromArray(PP) {
        return new fP(PP[0], PP[1], PP[2], PP[3])
      }
      static FromPoints(PP, JP, RP) {
        const AP = new fP(0, 0, 0, 0);
        return AP.copyFromPoints(PP, JP, RP), AP
      }
      static FromPositionAndNormal(PP, JP) {
        const RP = new fP(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(PP, JP, RP)
      }
      static FromPositionAndNormalToRef(PP, JP, RP) {
        return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
      }
      static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
        const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
        return AP.s.Dot(RP, JP) + fP
      }
    }
    fP._TmpMatrix = AP.d.Identity()
  },
  40965: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Matrix: () => AP.d,
      Quaternion: () => AP.g,
      RegisterMathVector: () => AP.j,
      TmpVectors: () => AP.m,
      Vector2: () => AP.o,
      Cy: () => AP.s,
      Vector4: () => AP.v
    });
    var AP = RP(40968);
    (0, AP.j)()
  },
  42036: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP, AP) {
        this.x = PP, this.y = JP, this.width = RP, this.height = AP
      }
      toGlobal(PP, JP) {
        return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
      }
      toGlobalToRef(PP, JP, RP) {
        return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
      }
      clone() {
        return new AP(this.x, this.y, this.width, this.height)
      }
    }
  },
  44952: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(40968),
      fP = RP(41088),
      sP = RP(44955),
      SP = RP(44969),
      GP = RP(44984);

    function lP(PP) {
      let JP = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const RP = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        sP = [],
        lP = PP.width || PP.size || 1,
        wP = PP.height || PP.size || 1,
        IP = PP.depth || PP.size || 1,
        gP = PP.wrap || !1;
      let jP = void 0 === PP.topBaseAt ? 1 : PP.topBaseAt,
        vP = void 0 === PP.bottomBaseAt ? 0 : PP.bottomBaseAt;
      jP = (jP + 4) % 4, vP = (vP + 4) % 4;
      let yP = [2, 0, 3, 1][jP],
        zP = [2, 0, 1, 3][vP],
        pP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (gP) {
        JP = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], pP = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let PP = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          RP = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const AP = [17, 18, 19, 16],
          fP = [22, 23, 20, 21];
        for (; yP > 0;) PP.unshift(PP.pop()), AP.unshift(AP.pop()), yP--;
        for (; zP > 0;) RP.unshift(RP.pop()), fP.unshift(fP.pop()), zP--;
        PP = PP.flat(), RP = RP.flat(), pP = pP.concat(PP).concat(RP), JP.push(AP[0], AP[2], AP[3], AP[0], AP[1], AP[2]), JP.push(fP[0], fP[2], fP[3], fP[0], fP[1], fP[2])
      }
      const xP = [lP / 2, wP / 2, IP / 2],
        LP = pP.reduce(((PP, JP, RP) => PP.concat(JP * xP[RP % 3])), []),
        HP = 0 === PP.sideOrientation ? 0 : PP.sideOrientation || SP.b.DEFAULTSIDE,
        ZP = PP.faceUV || new Array(6),
        nP = PP.faceColors,
        DP = [];
      for (let SP = 0; SP < 6; SP++) void 0 === ZP[SP] && (ZP[SP] = new AP.v(0, 0, 1, 1)), nP && void 0 === nP[SP] && (nP[SP] = new fP.g(1, 1, 1, 1));
      for (let AP = 0; AP < 6; AP++)
        if (sP.push(ZP[AP].z, GP.d ? 1 - ZP[AP].w : ZP[AP].w), sP.push(ZP[AP].x, GP.d ? 1 - ZP[AP].w : ZP[AP].w), sP.push(ZP[AP].x, GP.d ? 1 - ZP[AP].y : ZP[AP].y), sP.push(ZP[AP].z, GP.d ? 1 - ZP[AP].y : ZP[AP].y), nP)
          for (let PP = 0; PP < 4; PP++) DP.push(nP[AP].r, nP[AP].g, nP[AP].b, nP[AP].a);
      SP.b._ComputeSides(HP, LP, JP, RP, sP, PP.frontUVs, PP.backUVs);
      const TP = new SP.b;
      if (TP.indices = JP, TP.positions = LP, TP.normals = RP, TP.uvs = sP, nP) {
        const PP = HP === SP.b.DOUBLESIDE ? DP.concat(DP) : DP;
        TP.colors = PP
      }
      return TP
    }

    function wP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AP = new sP.c(PP, RP);
      JP.sideOrientation = sP.c._GetDefaultSideOrientation(JP.sideOrientation), AP._originalBuilderSideOrientation = JP.sideOrientation;
      return lP(JP).applyToMesh(AP, JP.updatable), AP
    }
    let IP = !1;
    IP || (IP = !0, SP.b.CreateBox = lP, sP.c.CreateBox = function(PP, JP) {
      return wP(PP, {
        size: JP,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  45005: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP
    });
    var AP = RP(40968),
      fP = RP(44955),
      sP = RP(44969),
      SP = RP(45010),
      GP = RP(44680),
      lP = RP(42702);

    function wP(PP) {
      const JP = [],
        RP = [],
        AP = PP.lines,
        fP = PP.colors,
        SP = [];
      let GP = 0;
      for (let sP = 0; sP < AP.length; sP++) {
        const PP = AP[sP];
        for (let AP = 0; AP < PP.length; AP++) {
          const {
            x: lP,
            y: wP,
            z: IP
          } = PP[AP];
          if (RP.push(lP, wP, IP), fP) {
            const PP = fP[sP],
              {
                r: JP,
                g: RP,
                b: GP,
                a: lP
              } = PP[AP];
            SP.push(JP, RP, GP, lP)
          }
          AP > 0 && (JP.push(GP - 1), JP.push(GP)), GP++
        }
      }
      const lP = new sP.b;
      return lP.indices = JP, lP.positions = RP, fP && (lP.colors = SP), lP
    }

    function IP(PP) {
      const JP = PP.dashSize || 3,
        RP = PP.gapSize || 1,
        fP = PP.dashNb || 200,
        SP = PP.points,
        GP = [],
        lP = [],
        wP = AP.s.Zero();
      let IP, gP, jP, vP = 0,
        yP = 0;
      for (jP = 0; jP < SP.length - 1; jP++) SP[jP + 1].subtractToRef(SP[jP], wP), vP += wP.length();
      const zP = vP / fP,
        pP = JP * zP / (JP + RP);
      for (jP = 0; jP < SP.length - 1; jP++) {
        SP[jP + 1].subtractToRef(SP[jP], wP), IP = Math.floor(wP.length() / zP), wP.normalize();
        for (let PP = 0; PP < IP; PP++) gP = zP * PP, GP.push(SP[jP].x + gP * wP.x, SP[jP].y + gP * wP.y, SP[jP].z + gP * wP.z), GP.push(SP[jP].x + (gP + pP) * wP.x, SP[jP].y + (gP + pP) * wP.y, SP[jP].z + (gP + pP) * wP.z), lP.push(yP, yP + 1), yP += 2
      }
      const xP = new sP.b;
      return xP.positions = GP, xP.indices = lP, xP
    }

    function gP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AP = JP.instance,
        fP = JP.lines,
        sP = JP.colors;
      if (AP) {
        const PP = AP.getVerticesData(GP.k.PositionKind);
        let JP, RP;
        sP && (JP = AP.getVerticesData(GP.k.ColorKind));
        let SP = 0,
          lP = 0;
        for (let AP = 0; AP < fP.length; AP++) {
          const GP = fP[AP];
          for (let fP = 0; fP < GP.length; fP++) PP[SP] = GP[fP].x, PP[SP + 1] = GP[fP].y, PP[SP + 2] = GP[fP].z, sP && JP && (RP = sP[AP], JP[lP] = RP[fP].r, JP[lP + 1] = RP[fP].g, JP[lP + 2] = RP[fP].b, JP[lP + 3] = RP[fP].a, lP += 4), SP += 3
        }
        return AP.updateVerticesData(GP.k.PositionKind, PP, !1, !1), sP && JP && AP.updateVerticesData(GP.k.ColorKind, JP, !1, !1), AP.refreshBoundingInfo(), AP
      }
      const lP = !!sP,
        IP = new SP.b(PP, RP, null, void 0, void 0, lP, JP.useVertexAlpha, JP.material);
      return wP(JP).applyToMesh(IP, JP.updatable), IP
    }

    function jP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const AP = JP.colors ? [JP.colors] : null;
      return gP(PP, {
        lines: [JP.points],
        updatable: JP.updatable,
        instance: JP.instance,
        colors: AP,
        useVertexAlpha: JP.useVertexAlpha,
        material: JP.material
      }, RP)
    }

    function vP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const sP = JP.points,
        GP = JP.instance,
        wP = JP.gapSize || 1,
        gP = JP.dashSize || 3;
      if (GP) {
        const PP = PP => {
          const JP = AP.s.Zero(),
            RP = PP.length / 6;
          let fP, SP, lP, wP, IP = 0,
            gP = 0;
          for (lP = 0; lP < sP.length - 1; lP++) sP[lP + 1].subtractToRef(sP[lP], JP), IP += JP.length();
          const jP = IP / RP,
            vP = GP._creationDataStorage.dashSize,
            yP = vP * jP / (vP + GP._creationDataStorage.gapSize);
          for (lP = 0; lP < sP.length - 1; lP++)
            for (sP[lP + 1].subtractToRef(sP[lP], JP), fP = Math.floor(JP.length() / jP), JP.normalize(), wP = 0; wP < fP && gP < PP.length;) SP = jP * wP, PP[gP] = sP[lP].x + SP * JP.x, PP[gP + 1] = sP[lP].y + SP * JP.y, PP[gP + 2] = sP[lP].z + SP * JP.z, PP[gP + 3] = sP[lP].x + (SP + yP) * JP.x, PP[gP + 4] = sP[lP].y + (SP + yP) * JP.y, PP[gP + 5] = sP[lP].z + (SP + yP) * JP.z, gP += 6, wP++;
          for (; gP < PP.length;) PP[gP] = sP[lP].x, PP[gP + 1] = sP[lP].y, PP[gP + 2] = sP[lP].z, gP += 3
        };
        return (JP.dashNb || JP.dashSize || JP.gapSize || JP.useVertexAlpha || JP.material) && lP.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), GP.updateMeshPositions(PP, !1), GP
      }
      const jP = new SP.b(PP, RP, null, void 0, void 0, void 0, JP.useVertexAlpha, JP.material);
      return IP(JP).applyToMesh(jP, JP.updatable), jP._creationDataStorage = new fP.k, jP._creationDataStorage.dashSize = gP, jP._creationDataStorage.gapSize = wP, jP
    }
    let yP = !1;
    yP || (yP = !0, sP.b.CreateLineSystem = wP, sP.b.CreateDashedLines = IP, fP.c.CreateLines = function(PP, JP) {
      return jP(PP, {
        points: JP,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, fP.c.CreateDashedLines = function(PP, JP, RP, AP, fP) {
      return vP(PP, {
        points: JP,
        dashSize: RP,
        gapSize: AP,
        dashNb: fP,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  45010: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => zP
    });
    var AP, fP, sP = RP(41088),
      SP = RP(44680),
      GP = RP(44955),
      lP = RP(45013),
      wP = RP(44842),
      IP = RP(45017),
      gP = RP(44430);
    class jP extends GP.c {
      _isShaderMaterial(PP) {
        return !!PP && "ShaderMaterial" === PP.getClassName()
      }
      constructor(PP) {
        let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AP = arguments.length > 5 ? arguments[5] : void 0,
          fP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 ? arguments[7] : void 0;
        super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new sP.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, JP && (this.color = JP.color.clone(), this.alpha = JP.alpha, this.useVertexColor = JP.useVertexColor, this.useVertexAlpha = JP.useVertexAlpha), this.intersectionThreshold = .1;
        const lP = {
          attributes: [SP.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
        else {
          this.YM().Ky().isWebGPU && !jP.ForceGLSL && (this._shaderLanguage = 1), lP.shaderLanguage = this._shaderLanguage, lP.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([RP.e(706).then((() => RP(58584))), RP.e(712).then((() => RP(58589)))]) : await Promise.all([RP.e(688).then((() => RP(58594))), RP.e(694).then((() => RP(58601)))])
          };
          const PP = new IP.s("colorShader", this.YM(), "color", lP, !1);
          PP.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(PP)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(PP) {
        const JP = this.material;
        if (JP === PP) return;
        const RP = JP && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
      }
      _setInternalMaterial(PP) {
        this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(PP) {}
      _bind(PP, JP) {
        if (!this._geometry) return this;
        const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: PP,
            g: JP,
            b: RP
          } = this.color;
          this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(PP, JP, RP) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const AP = this.YM().Ky();
        return this._unIndexed ? AP.drawArraysType(wP.c.LineListDrawMode, PP.verticesStart, PP.verticesCount, RP) : AP.drawElementsType(wP.c.LineListDrawMode, PP.indexStart, PP.indexCount, RP), this
      }
      dispose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
      }
      clone(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (JP && void 0 === JP._addToSceneRootNodes) {
          const RP = JP;
          return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
        }
        return new jP(PP, this.YM(), JP, this, RP)
      }
      createInstance(PP) {
        const JP = new vP(PP, this);
        if (this.sE) {
          JP.sE = {};
          for (const PP in this.sE) JP.sE[PP] = this.sE[PP]
        }
        return JP
      }
      serialize(PP) {
        super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
      }
      static Parse(PP, JP) {
        const RP = new jP(PP.name, JP);
        return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
      }
    }
    jP.ForceGLSL = !1;
    class vP extends lP.e {
      constructor(PP, JP) {
        super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let yP = !1;

    function zP() {
      yP || (yP = !0, GP.c._LinesMeshParser = (PP, JP) => jP.Parse(PP, JP))
    }(AP = jP.prototype).enableEdgesRendering ?? (AP.enableEdgesRendering = (0, gP.j)("LinesMesh", "enableEdgesRendering")), (fP = vP.prototype).enableEdgesRendering ?? (fP.enableEdgesRendering = (0, gP.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  },
  44638: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP.f
    });
    var AP = RP(44646);
    (0, AP.b)()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);