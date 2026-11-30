export const id = 269;
export const ids = [269, 275, 279];
export const modules = {
  42781: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      d: () => KC
    });
    var oC = lC(40814),
      aC = lC(42557),
      PC = lC(42756),
      AC = {};
    class KC {
      constructor(CC) {
        this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
      }
      add(CC) {
        const DC = CC.getSimpleName();
        this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(this.noPreventDefault))
      }
      remove(CC) {
        for (const DC in this.attached) {
          const lC = this.attached[DC];
          if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
        }
      }
      removeByType(CC) {
        for (const DC in this.attached) {
          const lC = this.attached[DC];
          lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(CC) {
        const DC = this.checkInputs;
        return () => {
          DC(), CC()
        }
      }
      attachInput(CC) {
        this.attachedToElement && CC.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
          for (const DC in this.attached) this.attached[DC].attachControl(CC)
        }
      }
      detachElement() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const CC in this.attached) {
          const DC = this.attached[CC];
          DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(CC) {
        const DC = {};
        for (const lC in this.attached) {
          const CC = this.attached[lC],
            oC = aC.e.Serialize(CC);
          DC[CC.getClassName()] = oC
        }
        CC.inputsmgr = DC
      }
      parse(CC) {
        const DC = CC.inputsmgr;
        if (DC) {
          this.clear();
          for (const CC in DC) {
            const lC = AC[CC];
            if (lC) {
              const oC = DC[CC],
                PC = aC.e.Parse((() => new lC), oC, null);
              this.add(PC)
            }
          }
        } else
          for (const lC in this.attached) {
            const DC = AC[this.attached[lC].getClassName()];
            if (DC) {
              const oC = aC.e.Parse((() => new DC), CC, null);
              this.remove(this.attached[lC]), this.add(oC)
            }
          }
      }
    }
  },
  42788: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC.d
    });
    var oC = lC(42796);
    (0, oC.h)()
  },
  42796: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      h: () => hC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(39144),
      AC = lC(39268),
      KC = lC(42801),
      LC = lC(42763),
      vC = lC(39182);
    let bC = (() => {
        var CC;
        let DC, lC, LC = KC.e,
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        return CC = class extends LC {
          constructor(CC, DC, lC, aC) {
            super(CC, lC, aC), this.groundColor = (0, oC.k)(this, vC, new AC.e(0, 0, 0)), this.direction = ((0, oC.k)(this, bC), (0, oC.k)(this, cC, void 0)), (0, oC.k)(this, hC), this.direction = DC || PC.k.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(CC) {
            return this.direction = PC.k.Normalize(CC.subtract(PC.k.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", lC.x, lC.y, lC.z, 0, DC), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), DC), this
          }
          transferToNodeMaterialEffect(CC, DC) {
            const lC = PC.k.Normalize(this.direction);
            return CC.setFloat3(DC, lC.x, lC.y, lC.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = PC.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KC.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(CC, DC) {
            CC["HEMILIGHT" + DC] = !0
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.l)()], lC = [(0, aC.F)()], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "groundColor" in CC,
              get: CC => CC.groundColor,
              set: (CC, DC) => {
                CC.groundColor = DC
              }
            },
            metadata: PC
          }, vC, bC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: CC => "direction" in CC,
              get: CC => CC.direction,
              set: (CC, DC) => {
                CC.direction = DC
              }
            },
            metadata: PC
          }, cC, hC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      cC = !1;

    function hC() {
      cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
    }
  },
  39266: (CC, DC, lC) => {
    lC.d(DC, {
      Color3: () => oC.e,
      e: () => oC.f
    });
    var oC = lC(39268);
    (0, oC.g)()
  },
  39847: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39854);
    class aC {
      static GetPlanes(CC) {
        const DC = [];
        for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
        return aC.GetPlanesToRef(CC, DC), DC
      }
      static GetNearPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
      }
      static GetFarPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
      }
      static GetLeftPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
      }
      static GetRightPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
      }
      static GetTopPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
      }
      static GetBottomPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
      }
      static GetPlanesToRef(CC, DC) {
        aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
      }
      static IsPointInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; lC++)
          if (DC[lC].dotCoordinate(CC) < 0) return !1;
        return !0
      }
    }
  },
  39854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC, aC) {
        this.normal = new oC.k(CC, DC, lC), this.d = aC
      }
      OaC() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let CC = this.normal.getHashCode();
        return CC = 397 * CC ^ this.d, CC
      }
      normalize() {
        const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let DC = 0;
        return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
      }
      transform(CC) {
        const DC = aC._TmpMatrix;
        CC.invertToRef(DC);
        const lC = DC.m,
          oC = this.normal.x,
          PC = this.normal.y,
          AC = this.normal.z,
          KC = this.d,
          LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
          vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
          bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
          cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
        return new aC(LC, vC, bC, cC)
      }
      dotCoordinate(CC) {
        return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
      }
      copyFromPoints(CC, DC, lC) {
        const oC = DC.x - CC.x,
          aC = DC.y - CC.y,
          PC = DC.z - CC.z,
          AC = lC.x - CC.x,
          KC = lC.y - CC.y,
          LC = lC.z - CC.z,
          vC = aC * LC - PC * KC,
          bC = PC * AC - oC * LC,
          cC = oC * KC - aC * AC,
          hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
        let kC;
        return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
      }
      isFrontFacingTo(CC, DC) {
        return oC.k.Dot(this.normal, CC) <= DC
      }
      signedDistanceTo(CC) {
        return oC.k.Dot(CC, this.normal) + this.d
      }
      static FromArray(CC) {
        return new aC(CC[0], CC[1], CC[2], CC[3])
      }
      static FromPoints(CC, DC, lC) {
        const oC = new aC(0, 0, 0, 0);
        return oC.copyFromPoints(CC, DC, lC), oC
      }
      static FromPositionAndNormal(CC, DC) {
        const lC = new aC(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(CC, DC, lC)
      }
      static FromPositionAndNormalToRef(CC, DC, lC) {
        return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
      }
      static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
        const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
        return oC.k.Dot(lC, DC) + aC
      }
    }
    aC._TmpMatrix = oC.d.Identity()
  },
  39136: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Matrix: () => oC.d,
      Quaternion: () => oC.e,
      RegisterMathVector: () => oC.f,
      TmpVectors: () => oC.g,
      Vector2: () => oC.i,
      tQ: () => oC.k,
      Vector4: () => oC.l
    });
    var oC = lC(39144);
    (0, oC.f)()
  },
  40182: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC, lC, oC) {
        this.x = CC, this.y = DC, this.width = lC, this.height = oC
      }
      toGlobal(CC, DC) {
        return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
      }
      toGlobalToRef(CC, DC, lC) {
        return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
      }
      clone() {
        return new oC(this.x, this.y, this.width, this.height)
      }
    }
  },
  42937: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(39144),
      aC = lC(39268),
      PC = lC(42942),
      AC = lC(42951),
      KC = lC(42964);

    function LC(CC) {
      let DC = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const lC = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        PC = [],
        LC = CC.width || CC.size || 1,
        vC = CC.height || CC.size || 1,
        bC = CC.depth || CC.size || 1,
        cC = CC.wrap || !1;
      let hC = void 0 === CC.topBaseAt ? 1 : CC.topBaseAt,
        kC = void 0 === CC.bottomBaseAt ? 0 : CC.bottomBaseAt;
      hC = (hC + 4) % 4, kC = (kC + 4) % 4;
      let QC = [2, 0, 3, 1][hC],
        rC = [2, 0, 1, 3][kC],
        yC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (cC) {
        DC = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], yC = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let CC = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          lC = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const oC = [17, 18, 19, 16],
          aC = [22, 23, 20, 21];
        for (; QC > 0;) CC.unshift(CC.pop()), oC.unshift(oC.pop()), QC--;
        for (; rC > 0;) lC.unshift(lC.pop()), aC.unshift(aC.pop()), rC--;
        CC = CC.flat(), lC = lC.flat(), yC = yC.concat(CC).concat(lC), DC.push(oC[0], oC[2], oC[3], oC[0], oC[1], oC[2]), DC.push(aC[0], aC[2], aC[3], aC[0], aC[1], aC[2])
      }
      const iC = [LC / 2, vC / 2, bC / 2],
        XC = yC.reduce(((CC, DC, lC) => CC.concat(DC * iC[lC % 3])), []),
        RC = 0 === CC.sideOrientation ? 0 : CC.sideOrientation || AC.e.DEFAULTSIDE,
        EC = CC.faceUV || new Array(6),
        xC = CC.faceColors,
        nC = [];
      for (let AC = 0; AC < 6; AC++) void 0 === EC[AC] && (EC[AC] = new oC.l(0, 0, 1, 1)), xC && void 0 === xC[AC] && (xC[AC] = new aC.f(1, 1, 1, 1));
      for (let oC = 0; oC < 6; oC++)
        if (PC.push(EC[oC].z, KC.d ? 1 - EC[oC].w : EC[oC].w), PC.push(EC[oC].x, KC.d ? 1 - EC[oC].w : EC[oC].w), PC.push(EC[oC].x, KC.d ? 1 - EC[oC].y : EC[oC].y), PC.push(EC[oC].z, KC.d ? 1 - EC[oC].y : EC[oC].y), xC)
          for (let CC = 0; CC < 4; CC++) nC.push(xC[oC].r, xC[oC].g, xC[oC].b, xC[oC].a);
      AC.e._ComputeSides(RC, XC, DC, lC, PC, CC.frontUVs, CC.backUVs);
      const wC = new AC.e;
      if (wC.indices = DC, wC.positions = XC, wC.normals = lC, wC.uvs = PC, xC) {
        const CC = RC === AC.e.DOUBLESIDE ? nC.concat(nC) : nC;
        wC.colors = CC
      }
      return wC
    }

    function vC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const oC = new PC.b(CC, lC);
      DC.sideOrientation = PC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
      return LC(DC).applyToMesh(oC, DC.updatable), oC
    }
    let bC = !1;
    bC || (bC = !0, AC.e.CreateBox = LC, PC.b.CreateBox = function(CC, DC) {
      return vC(CC, {
        size: DC,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  42983: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => cC
    });
    var oC = lC(39144),
      aC = lC(42942),
      PC = lC(42951),
      AC = lC(42991),
      KC = lC(42704),
      LC = lC(40814);

    function vC(CC) {
      const DC = [],
        lC = [],
        oC = CC.lines,
        aC = CC.colors,
        AC = [];
      let KC = 0;
      for (let PC = 0; PC < oC.length; PC++) {
        const CC = oC[PC];
        for (let oC = 0; oC < CC.length; oC++) {
          const {
            x: LC,
            y: vC,
            z: bC
          } = CC[oC];
          if (lC.push(LC, vC, bC), aC) {
            const CC = aC[PC],
              {
                r: DC,
                g: lC,
                b: KC,
                a: LC
              } = CC[oC];
            AC.push(DC, lC, KC, LC)
          }
          oC > 0 && (DC.push(KC - 1), DC.push(KC)), KC++
        }
      }
      const LC = new PC.e;
      return LC.indices = DC, LC.positions = lC, aC && (LC.colors = AC), LC
    }

    function bC(CC) {
      const DC = CC.dashSize || 3,
        lC = CC.gapSize || 1,
        aC = CC.dashNb || 200,
        AC = CC.points,
        KC = [],
        LC = [],
        vC = oC.k.Zero();
      let bC, cC, hC, kC = 0,
        QC = 0;
      for (hC = 0; hC < AC.length - 1; hC++) AC[hC + 1].subtractToRef(AC[hC], vC), kC += vC.length();
      const rC = kC / aC,
        yC = DC * rC / (DC + lC);
      for (hC = 0; hC < AC.length - 1; hC++) {
        AC[hC + 1].subtractToRef(AC[hC], vC), bC = Math.floor(vC.length() / rC), vC.normalize();
        for (let CC = 0; CC < bC; CC++) cC = rC * CC, KC.push(AC[hC].x + cC * vC.x, AC[hC].y + cC * vC.y, AC[hC].z + cC * vC.z), KC.push(AC[hC].x + (cC + yC) * vC.x, AC[hC].y + (cC + yC) * vC.y, AC[hC].z + (cC + yC) * vC.z), LC.push(QC, QC + 1), QC += 2
      }
      const iC = new PC.e;
      return iC.positions = KC, iC.indices = LC, iC
    }

    function cC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const oC = DC.instance,
        aC = DC.lines,
        PC = DC.colors;
      if (oC) {
        const CC = oC.getVerticesData(KC.l.PositionKind);
        let DC, lC;
        PC && (DC = oC.getVerticesData(KC.l.ColorKind));
        let AC = 0,
          LC = 0;
        for (let oC = 0; oC < aC.length; oC++) {
          const KC = aC[oC];
          for (let aC = 0; aC < KC.length; aC++) CC[AC] = KC[aC].x, CC[AC + 1] = KC[aC].y, CC[AC + 2] = KC[aC].z, PC && DC && (lC = PC[oC], DC[LC] = lC[aC].r, DC[LC + 1] = lC[aC].g, DC[LC + 2] = lC[aC].b, DC[LC + 3] = lC[aC].a, LC += 4), AC += 3
        }
        return oC.updateVerticesData(KC.l.PositionKind, CC, !1, !1), PC && DC && oC.updateVerticesData(KC.l.ColorKind, DC, !1, !1), oC.refreshBoundingInfo(), oC
      }
      const LC = !!PC,
        bC = new AC.c(CC, lC, null, void 0, void 0, LC, DC.useVertexAlpha, DC.material);
      return vC(DC).applyToMesh(bC, DC.updatable), bC
    }

    function hC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const oC = DC.colors ? [DC.colors] : null;
      return cC(CC, {
        lines: [DC.points],
        updatable: DC.updatable,
        instance: DC.instance,
        colors: oC,
        useVertexAlpha: DC.useVertexAlpha,
        material: DC.material
      }, lC)
    }

    function kC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const PC = DC.points,
        KC = DC.instance,
        vC = DC.gapSize || 1,
        cC = DC.dashSize || 3;
      if (KC) {
        const CC = CC => {
          const DC = oC.k.Zero(),
            lC = CC.length / 6;
          let aC, AC, LC, vC, bC = 0,
            cC = 0;
          for (LC = 0; LC < PC.length - 1; LC++) PC[LC + 1].subtractToRef(PC[LC], DC), bC += DC.length();
          const hC = bC / lC,
            kC = KC._creationDataStorage.dashSize,
            QC = kC * hC / (kC + KC._creationDataStorage.gapSize);
          for (LC = 0; LC < PC.length - 1; LC++)
            for (PC[LC + 1].subtractToRef(PC[LC], DC), aC = Math.floor(DC.length() / hC), DC.normalize(), vC = 0; vC < aC && cC < CC.length;) AC = hC * vC, CC[cC] = PC[LC].x + AC * DC.x, CC[cC + 1] = PC[LC].y + AC * DC.y, CC[cC + 2] = PC[LC].z + AC * DC.z, CC[cC + 3] = PC[LC].x + (AC + QC) * DC.x, CC[cC + 4] = PC[LC].y + (AC + QC) * DC.y, CC[cC + 5] = PC[LC].z + (AC + QC) * DC.z, cC += 6, vC++;
          for (; cC < CC.length;) CC[cC] = PC[LC].x, CC[cC + 1] = PC[LC].y, CC[cC + 2] = PC[LC].z, cC += 3
        };
        return (DC.dashNb || DC.dashSize || DC.gapSize || DC.useVertexAlpha || DC.material) && LC.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), KC.updateMeshPositions(CC, !1), KC
      }
      const hC = new AC.c(CC, lC, null, void 0, void 0, void 0, DC.useVertexAlpha, DC.material);
      return bC(DC).applyToMesh(hC, DC.updatable), hC._creationDataStorage = new aC.j, hC._creationDataStorage.dashSize = cC, hC._creationDataStorage.gapSize = vC, hC
    }
    let QC = !1;
    QC || (QC = !0, PC.e.CreateLineSystem = vC, PC.e.CreateDashedLines = bC, aC.b.CreateLines = function(CC, DC) {
      return hC(CC, {
        points: DC,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, aC.b.CreateDashedLines = function(CC, DC, lC, oC, aC) {
      return kC(CC, {
        points: DC,
        dashSize: lC,
        gapSize: oC,
        dashNb: aC,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  42991: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => rC
    });
    var oC, aC, PC = lC(39268),
      AC = lC(42704),
      KC = lC(42942),
      LC = lC(42998),
      vC = lC(42843),
      bC = lC(43001),
      cC = lC(42405);
    class hC extends KC.b {
      _isShaderMaterial(CC) {
        return !!CC && "ShaderMaterial" === CC.getClassName()
      }
      constructor(CC) {
        let DC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          oC = arguments.length > 5 ? arguments[5] : void 0,
          aC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 ? arguments[7] : void 0;
        super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DC, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = oC, this.useVertexAlpha = aC, this.color = new PC.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, DC && (this.color = DC.color.clone(), this.alpha = DC.alpha, this.useVertexColor = DC.useVertexColor, this.useVertexAlpha = DC.useVertexAlpha), this.intersectionThreshold = .1;
        const LC = {
          attributes: [AC.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? LC.defines.push("#define VERTEXALPHA") : LC.needAlphaBlending = !1, this.useVertexColor ? (LC.defines.push("#define VERTEXCOLOR"), LC.attributes.push(AC.l.ColorKind)) : (LC.uniforms.push("color"), this._color4 = new PC.f), KC) this.material = KC;
        else {
          this.YV().eQ().isWebGPU && !hC.ForceGLSL && (this._shaderLanguage = 1), LC.shaderLanguage = this._shaderLanguage, LC.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([lC.e(668).then((() => lC(55406))), lC.e(674).then((() => lC(55415)))]) : await Promise.all([lC.e(650).then((() => lC(55424))), lC.e(656).then((() => lC(55432)))])
          };
          const CC = new bC.o("colorShader", this.YV(), "color", LC, !1);
          CC.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(CC)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(CC) {
        const DC = this.material;
        if (DC === CC) return;
        const lC = DC && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(CC), lC && DC?.dispose()
      }
      _setInternalMaterial(CC) {
        this._setMaterial(CC), this.material && (this.material.fillMode = vC.b.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(CC) {}
      _bind(CC, DC) {
        if (!this._geometry) return this;
        const lC = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DC, lC) : this._geometry._bind(DC, lC, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: CC,
            g: DC,
            b: lC
          } = this.color;
          this._color4.set(CC, DC, lC, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(CC, DC, lC) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const oC = this.YV().eQ();
        return this._unIndexed ? oC.drawArraysType(vC.b.LineListDrawMode, CC.verticesStart, CC.verticesCount, lC) : oC.drawElementsType(vC.b.LineListDrawMode, CC.indexStart, CC.indexCount, lC), this
      }
      dispose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DC) && this.material?.dispose(!1, !1, !0), super.dispose(CC)
      }
      clone(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (DC && void 0 === DC._addToSceneRootNodes) {
          const lC = DC;
          return lC.source = this, new hC(CC, this.YV(), lC.parent, lC.source, lC.doNotCloneChildren)
        }
        return new hC(CC, this.YV(), DC, this, lC)
      }
      createInstance(CC) {
        const DC = new kC(CC, this);
        if (this.vW) {
          DC.vW = {};
          for (const CC in this.vW) DC.vW[CC] = this.vW[CC]
        }
        return DC
      }
      serialize(CC) {
        super.serialize(CC), CC.color = this.color.OaC(), CC.alpha = this.alpha
      }
      static Parse(CC, DC) {
        const lC = new hC(CC.name, DC);
        return lC.color = PC.e.FromArray(CC.color), lC.alpha = CC.alpha, lC
      }
    }
    hC.ForceGLSL = !1;
    class kC extends LC.c {
      constructor(CC, DC) {
        super(CC, DC), this.intersectionThreshold = DC.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let QC = !1;

    function rC() {
      QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
    }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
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
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  },
  42639: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.e
    });
    var oC = lC(42644);
    (0, oC.b)()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);